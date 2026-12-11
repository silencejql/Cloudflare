// Report horizontal overflow at the current viewport.
export default async function ({ evaluate }) {
  return await evaluate(`
    (() => {
      const docW = document.documentElement.clientWidth;
      const wide = [];
      for (const el of document.querySelectorAll('body *')) {
        const r = el.getBoundingClientRect();
        if (r.width === 0) continue;
        if (r.right > docW + 1) {
          wide.push({
            tag: el.tagName.toLowerCase(),
            cls: (el.className || '').toString().slice(0, 60),
            right: Math.round(r.right),
            width: Math.round(r.width),
          });
        }
      }
      // keep the outermost offenders only
      return {
        viewport: docW,
        scrollWidth: document.documentElement.scrollWidth,
        bodyScrollWidth: document.body.scrollWidth,
        overflowCount: wide.length,
        worst: wide.slice(0, 12),
      };
    })()
  `);
}
