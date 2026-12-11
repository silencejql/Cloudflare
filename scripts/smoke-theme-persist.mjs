// Verify theme persistence across a page load, and that Ctrl+K now belongs to
// site search while Ctrl+Shift+K opens the theme picker.
//
// Both checks run inside same-origin iframes: a top-level navigation (or the
// Ctrl+K navigation) tears down the inspected CDP target.
export default async function ({ evaluate, sleep }) {
  await sleep(600);

  const before = await evaluate('localStorage.getItem("data-theme")');

  // Pick a non-default theme through the real dialog.
  const picked = await evaluate(`
    (() => {
      const el = document.querySelector('select-theme');
      const btn = el?.querySelector('button[data-open-modal]');
      if (!btn) return { ok: false, why: 'open button missing' };
      btn.click();
      const dlg = el.querySelector('dialog');
      const opened = dlg?.open ?? false;
      const opt = [...el.querySelectorAll('#theme-change-list button')]
        .find((b) => b.dataset.theme === 'dracula');
      if (!opt) return { ok: false, why: 'dracula option missing', opened };
      opt.click();
      return {
        ok: true,
        opened,
        closedAfterPick: dlg?.open === false,
        active: document.documentElement.dataset.theme,
        stored: localStorage.getItem('data-theme'),
      };
    })()
  `);
  await sleep(400);

  // Load /about in an iframe: the stored theme must be applied on arrival.
  const persisted = await evaluate(`
    (async () => {
      const frame = document.createElement('iframe');
      frame.style.cssText = 'position:fixed;left:-9999px;width:1200px;height:900px';
      frame.src = '/about';
      const loaded = new Promise((resolve) => { frame.onload = resolve; });
      document.body.appendChild(frame);
      await loaded;
      await new Promise((r) => setTimeout(r, 700));
      const doc = frame.contentDocument;
      const result = {
        theme: doc.documentElement.dataset.theme,
        stored: frame.contentWindow.localStorage.getItem('data-theme'),
        title: doc.title,
      };
      frame.remove();
      return result;
    })()
  `);

  // Ctrl+K inside an iframe must land on /search, not open the theme dialog.
  const ctrlK = await evaluate(`
    (async () => {
      try {
        const frame = document.createElement('iframe');
        frame.style.cssText = 'position:fixed;left:-9999px;width:1200px;height:900px';
        frame.src = '/about';
        const loaded = new Promise((resolve) => { frame.onload = resolve; });
        document.body.appendChild(frame);
        await loaded;
        await new Promise((r) => setTimeout(r, 500));
        const win = frame.contentWindow;
        const doc = frame.contentDocument;
        const ev = new KeyboardEvent('keydown', {
          key: 'k', ctrlKey: true, bubbles: true, cancelable: true,
        });
        doc.dispatchEvent(ev);
        await new Promise((r) => setTimeout(r, 2500));
        const result = {
          path: win.location.pathname,
          dialogOpen: doc.querySelector('select-theme dialog')?.open ?? false,
          defaultPrevented: ev.defaultPrevented,
        };
        frame.remove();
        return result;
      } catch (err) {
        return { error: String(err && err.message || err) };
      }
    })()
  `);

  // Ctrl+Shift+K is the theme picker shortcut now (no navigation involved).
  const themeShortcut = await evaluate(`
    (() => {
      document.dispatchEvent(
        new KeyboardEvent('keydown', { key: 'K', ctrlKey: true, shiftKey: true, bubbles: true, cancelable: true })
      );
      const dlg = document.querySelector('select-theme dialog');
      const open = dlg?.open ?? false;
      if (open) dlg.close();
      return { dialogOpen: open, path: location.pathname };
    })()
  `);

  // Reset to the configured default so the site is left as authored.
  const reset = await evaluate(`
    (() => {
      localStorage.setItem('data-theme', 'catppuccin-mocha');
      localStorage.removeItem('data-theme-hash');
      document.documentElement.setAttribute('data-theme', 'catppuccin-mocha');
      return true;
    })()
  `);

  return { before, picked, persisted, ctrlK, themeShortcut, reset };
}
