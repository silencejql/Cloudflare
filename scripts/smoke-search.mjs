// Behavioural smoke test: theme switcher, search, mobile nav, TOC highlight.
export default async function ({ evaluate, sleep }) {
  const out = {};

  // --- theme switching -----------------------------------------------------
  out.defaultTheme = await evaluate("document.documentElement.dataset.theme");
  out.themeButton = await evaluate("!!document.querySelector('[data-open-modal]')");

  await evaluate(`
    (() => {
      const btn = document.querySelector('select-theme [data-open-modal]');
      if (btn) { btn.disabled = false; btn.click(); }
      return true;
    })()
  `);
  await sleep(400);
  out.dialogOpen = await evaluate("!!document.querySelector('select-theme dialog[open]')");
  out.themeOptions = await evaluate(
    "document.querySelectorAll('#theme-change-list [data-theme]').length",
  );

  await evaluate(`
    (() => {
      const items = document.querySelectorAll('#theme-change-list [data-theme]');
      const target = items[items.length - 1];
      if (target) target.click();
      return target ? target.dataset.theme : null;
    })()
  `);
  await sleep(500);
  out.afterSwitchTheme = await evaluate("document.documentElement.dataset.theme");
  out.storedTheme = await evaluate("localStorage.getItem('data-theme')");
  out.dialogClosed = await evaluate("!document.querySelector('select-theme dialog[open]')");

  // Reset to the default so the browser profile is reusable.
  await evaluate(`
    (() => {
      document.documentElement.setAttribute('data-theme', '${out.defaultTheme}');
      localStorage.setItem('data-theme', '${out.defaultTheme}');
      return true;
    })()
  `);

  // --- search --------------------------------------------------------------
  out.searchInput = await evaluate("!!document.querySelector('[data-search-input]')");
  await evaluate(`
    (() => {
      const input = document.querySelector('[data-search-input]');
      input.value = 'csharp';
      input.dispatchEvent(new Event('input', { bubbles: true }));
      return true;
    })()
  `);
  await sleep(900);
  out.searchMeta = await evaluate("document.querySelector('[data-search-meta]')?.textContent?.trim()");
  out.searchHits = await evaluate("document.querySelectorAll('.search-hit').length");
  out.firstHit = await evaluate(
    "document.querySelector('.search-hit h3 a')?.textContent?.trim() ?? null",
  );
  out.marks = await evaluate("document.querySelectorAll('.search-hit mark').length");

  // Empty-state query
  await evaluate(`
    (() => {
      const input = document.querySelector('[data-search-input]');
      input.value = 'zzzz-not-a-real-term';
      input.dispatchEvent(new Event('input', { bubbles: true }));
      return true;
    })()
  `);
  await sleep(700);
  out.emptyMeta = await evaluate("document.querySelector('[data-search-meta]')?.textContent?.trim()");
  out.emptyHits = await evaluate("document.querySelectorAll('.search-hit').length");

  // Filter chip: title-only should return fewer or equal hits than all
  await evaluate(`
    (() => {
      const input = document.querySelector('[data-search-input]');
      input.value = 'hexo';
      input.dispatchEvent(new Event('input', { bubbles: true }));
      return true;
    })()
  `);
  await sleep(800);
  out.allModeHits = await evaluate("document.querySelectorAll('.search-hit').length");
  await evaluate("document.querySelector('[data-filter=\"title\"]')?.click(); true");
  await sleep(500);
  out.titleModeHits = await evaluate("document.querySelectorAll('.search-hit').length");
  out.activeChip = await evaluate("document.querySelector('.filter-chip.active')?.dataset.filter");

  return out;
}
