// Open the theme picker and capture it, to confirm the dialog renders correctly.
import { writeFileSync } from 'node:fs';

export default async function ({ send, evaluate, sleep, width, height }) {
  await evaluate(`
    (() => {
      const el = document.querySelector('select-theme');
      el.querySelector('button[data-open-modal]').click();
      return true;
    })()
  `);
  await sleep(700);

  const shot = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false });
  const file = process.env.SHOT_PATH || '.tmp-dev/theme-dialog.png';
  writeFileSync(file, Buffer.from(shot.data, 'base64'));

  const info = await evaluate(`
    (() => {
      const dlg = document.querySelector('select-theme dialog');
      const rect = dlg.getBoundingClientRect();
      const buttons = [...dlg.querySelectorAll('#theme-change-list button')];
      const current = buttons.find((b) => b.classList.contains('current-theme'));
      return {
        open: dlg.open,
        width: Math.round(rect.width),
        height: Math.round(rect.height),
        options: buttons.length,
        currentHighlighted: current?.dataset.theme ?? null,
        overflowsViewport: rect.bottom > window.innerHeight || rect.right > window.innerWidth,
      };
    })()
  `);

  return { file, ...info };
}
