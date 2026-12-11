// Apply one theme, then capture a full-page screenshot to eyeball contrast.
import { writeFileSync } from 'node:fs';

export default async function ({ send, evaluate, sleep, width, height }) {
  const theme = process.env.THEME || 'catppuccin-latte';

  await evaluate(`
    (() => {
      document.documentElement.setAttribute('data-theme', ${JSON.stringify(theme)});
      return document.documentElement.dataset.theme;
    })()
  `);
  await sleep(700);

  const metrics = await send('Page.getLayoutMetrics');
  const full = Math.min(metrics.cssContentSize?.height ?? height, 2600);
  await send('Emulation.setDeviceMetricsOverride', {
    width,
    height: full,
    deviceScaleFactor: 1,
    mobile: width < 600,
  });
  await sleep(500);

  const shot = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true });
  const file = process.env.SHOT_PATH || '.tmp-dev/theme-light.png';
  writeFileSync(file, Buffer.from(shot.data, 'base64'));

  return {
    file,
    theme,
    pageHeight: Math.round(full),
    vars: await evaluate(`
      (() => {
        const s = getComputedStyle(document.documentElement);
        return {
          fg: s.getPropertyValue('--theme-foreground').trim(),
          bg: s.getPropertyValue('--theme-background').trim(),
          accent: s.getPropertyValue('--theme-accent').trim(),
        };
      })()
    `),
  };
}
