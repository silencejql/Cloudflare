// Compare layout widths at the current viewport to find clipped containers.
export default async function ({ evaluate }) {
  return await evaluate(`
    (() => {
      const vw = document.documentElement.clientWidth;
      const pick = (sel) => {
        const el = document.querySelector(sel);
        if (!el) return null;
        const r = el.getBoundingClientRect();
        return { sel, left: Math.round(r.left), width: Math.round(r.width), right: Math.round(r.right) };
      };
      const styles = getComputedStyle(document.documentElement);
      const bodyStyles = getComputedStyle(document.body);
      return {
        vw,
        innerWidth: window.innerWidth,
        dpr: window.devicePixelRatio,
        htmlOverflowX: styles.overflowX,
        bodyOverflowX: bodyStyles.overflowX,
        bodyMinWidth: bodyStyles.minWidth,
        main: pick('main'),
        article: pick('article'),
        firstP: pick('main p'),
        header: pick('header'),
        nav: pick('nav'),
        footer: pick('footer'),
      };
    })()
  `);
}
