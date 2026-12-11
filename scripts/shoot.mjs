// Capture a full-page screenshot through CDP with real viewport emulation,
// so the image matches the emulated width (headless --window-size has a
// minimum window width on Windows and crops instead).
import { writeFileSync } from 'node:fs';

export default async function ({ send, evaluate, sleep, width, height }) {
  const metrics = await send('Page.getLayoutMetrics');
  const full = Math.min(metrics.cssContentSize?.height ?? height, 4000);
  await send('Emulation.setDeviceMetricsOverride', {
    width,
    height: full,
    deviceScaleFactor: 1,
    mobile: width < 600,
  });
  await sleep(400);
  const shot = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true });
  const file = process.env.SHOT_PATH || '.tmp-dev/shot.png';
  writeFileSync(file, Buffer.from(shot.data, 'base64'));
  return {
    file,
    viewport: width,
    pageHeight: Math.round(full),
    overflow: await evaluate('document.documentElement.scrollWidth - document.documentElement.clientWidth'),
  };
}
