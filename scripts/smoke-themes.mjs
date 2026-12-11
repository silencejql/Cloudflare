// Exercise the theme picker: open it, cycle through every configured theme,
// and confirm data-theme plus the resolved --theme-* variables actually change.
export default async function ({ evaluate, sleep }) {
  await sleep(600);

  const total = await evaluate(`
    (() => {
      const el = document.querySelector('select-theme');
      return el ? Number(el.dataset.themeCount || 0) : -1;
    })()
  `);

  // The picker renders its options lazily; open it first.
  const opened = await evaluate(`
    (() => {
      const el = document.querySelector('select-theme');
      if (!el) return false;
      const btn = el.querySelector('button') || el.shadowRoot?.querySelector('button');
      if (btn) { btn.click(); return true; }
      el.click();
      return true;
    })()
  `);
  await sleep(500);

  const names = await evaluate(`
    (() => {
      const el = document.querySelector('select-theme');
      const root = el.shadowRoot || el;
      const opts = [...root.querySelectorAll('[data-theme-option], button[data-theme], li[data-theme]')];
      return opts.map((o) => o.dataset.themeOption || o.dataset.theme).filter(Boolean);
    })()
  `);

  const applied = [];
  const failures = [];

  for (const name of names) {
    const result = await evaluate(`
      (async () => {
        const name = ${JSON.stringify(name)};
        const el = document.querySelector('select-theme');
        const root = el.shadowRoot || el;
        const opt = [...root.querySelectorAll('[data-theme-option], button[data-theme], li[data-theme]')]
          .find((o) => (o.dataset.themeOption || o.dataset.theme) === name);
        if (!opt) return { name, ok: false, why: 'option missing' };
        opt.click();
        await new Promise((r) => setTimeout(r, 220));
        const html = document.documentElement;
        const style = getComputedStyle(html);
        const fg = style.getPropertyValue('--theme-foreground').trim();
        const bg = style.getPropertyValue('--theme-background').trim();
        const accent = style.getPropertyValue('--theme-accent').trim();
        const stored = localStorage.getItem('theme');
        return {
          name,
          ok: html.dataset.theme === name && !!fg && !!bg && !!accent,
          active: html.dataset.theme,
          fg, bg, accent, stored,
        };
      })()
    `);
    applied.push(result);
    if (!result?.ok) failures.push(result);
  }

  // Leave the site on its configured default.
  await evaluate(`
    (() => {
      const el = document.querySelector('select-theme');
      const root = el?.shadowRoot || el;
      const opt = [...(root?.querySelectorAll('[data-theme-option], button[data-theme], li[data-theme]') || [])]
        .find((o) => (o.dataset.themeOption || o.dataset.theme) === 'catppuccin-mocha');
      if (opt) opt.click();
      return true;
    })()
  `);
  await sleep(300);

  const finalTheme = await evaluate('document.documentElement.dataset.theme');

  return {
    pickerFound: total !== -1,
    opened,
    optionCount: names.length,
    themes: names,
    appliedCount: applied.filter((a) => a.ok).length,
    failures,
    finalTheme,
    sample: applied.slice(0, 3),
  };
}
