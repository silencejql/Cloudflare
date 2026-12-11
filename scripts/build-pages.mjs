// Assemble a Cloudflare Pages deployment directory from the Astro build.
//
// Astro's Cloudflare adapter emits:
//   dist/client  -> static assets
//   dist/server  -> the Worker module graph (entry.mjs + chunks/)
//
// Pages wants one output directory where static files sit at the root and the
// Worker lives in `_worker.js/` (advanced mode, directory form). This script
// builds `dist/pages` with exactly that layout so the same build can be served
// by both the Worker (`wrangler deploy`) and Pages (`wrangler pages deploy`).
import { cp, mkdir, readdir, readFile, rename, rm, stat, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const clientDir = join(root, 'dist', 'client');
const serverDir = join(root, 'dist', 'server');
const outDir = join(root, 'dist', 'pages');
const workerDir = join(outDir, '_worker.js');

function assertDir(path, label) {
  if (!existsSync(path)) {
    throw new Error(`${label} not found at ${path} — run \`astro build\` first.`);
  }
}

async function removeSourceMaps(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) await removeSourceMaps(full);
    else if (entry.name.endsWith('.map')) await rm(full, { force: true });
  }
}

async function dirSize(dir) {
  let total = 0;
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    total += entry.isDirectory() ? await dirSize(full) : (await stat(full)).size;
  }
  return total;
}

const mb = (bytes) => `${(bytes / 1024 / 1024).toFixed(2)} MB`;

async function main() {
  assertDir(clientDir, 'Static output (dist/client)');
  assertDir(serverDir, 'Worker output (dist/server)');

  await rm(outDir, { recursive: true, force: true });
  await mkdir(outDir, { recursive: true });

  // 1. Static assets at the Pages site root.
  await cp(clientDir, outDir, { recursive: true });

  // 2. Worker module graph under _worker.js/ (Pages advanced mode).
  await cp(serverDir, workerDir, { recursive: true });

  const entry = join(workerDir, 'entry.mjs');
  if (!existsSync(entry)) throw new Error(`Worker entry not found at ${entry}`);
  await rename(entry, join(workerDir, 'index.js'));

  // Source maps and the adapter's own wrangler config are runtime noise.
  await removeSourceMaps(workerDir);
  await rm(join(workerDir, 'wrangler.json'), { force: true });

  // 3. Never serve the Worker bundle as a static asset.
  const assetsIgnore = join(outDir, '.assetsignore');
  const lines = existsSync(assetsIgnore)
    ? (await readFile(assetsIgnore, 'utf8')).split(/\r?\n/).filter(Boolean)
    : [];
  if (!lines.includes('_worker.js')) lines.push('_worker.js');
  await writeFile(assetsIgnore, `${lines.join('\n')}\n`, 'utf8');

  // No _routes.json: every request goes through the Worker, which is the same
  // path the Worker deployment uses. Keeps both targets byte-for-byte equal.
  await rm(join(outDir, '_routes.json'), { force: true });

  console.log(`[build-pages] static : ${mb(await dirSize(outDir))}`);
  console.log(`[build-pages] worker : ${mb(await dirSize(workerDir))} (_worker.js)`);
  console.log(`[build-pages] output : ${outDir}`);
}

await main();
