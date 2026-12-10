// Start `astro dev` with a project-local temp directory.
// The native workerd binary fails with EACCES when creating its runtime
// directories under the default Windows %TEMP% path; keeping them inside
// the workspace makes local development work reliably on Windows.
import { mkdirSync } from 'node:fs';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const tmp = resolve(root, '.tmp-dev');
mkdirSync(tmp, { recursive: true });

const env = { ...process.env, TMPDIR: tmp, TEMP: tmp, TMP: tmp };
const astroEntry = resolve(root, 'node_modules', 'astro', 'bin', 'astro.mjs');

const child = spawn(process.execPath, [astroEntry, 'dev', ...process.argv.slice(2)], {
  cwd: root,
  env,
  stdio: 'inherit',
});

child.on('exit', (code, signal) => {
  if (signal) process.kill(process.pid, signal);
  else process.exit(code ?? 0);
});
