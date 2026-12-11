// Build once, then deploy the same output to both Cloudflare targets:
//   - Worker `myblog`            (wrangler deploy, assets = dist/client)
//   - Pages project `silencejql` (wrangler pages deploy, assets = dist/pages)
//
// `node scripts/deploy.mjs`            -> build + deploy both
// `node scripts/deploy.mjs --no-build` -> deploy the existing dist/ as-is
// `node scripts/deploy.mjs worker`     -> only the Worker
// `node scripts/deploy.mjs pages`      -> only Pages
import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const wrangler = join(root, 'node_modules', 'wrangler', 'bin', 'wrangler.js');
const pagesDir = join(root, 'dist', 'pages');

const args = process.argv.slice(2);
const flags = new Set(args.filter((a) => a.startsWith('--')));
const targets = args.filter((a) => !a.startsWith('--'));
const wantWorker = targets.length === 0 || targets.includes('worker');
const wantPages = targets.length === 0 || targets.includes('pages');

// wrangler must not pick up the repo's wrangler.jsonc when deploying Pages,
// so it runs from a scratch cwd (mirrors what the docs recommend).
const scratch = join(root, '.tmp-deploy');

function run(cmd, cmdArgs, cwd = root) {
  return new Promise((resolveRun, rejectRun) => {
    const child = spawn(cmd, cmdArgs, { cwd, stdio: 'inherit', shell: false });
    child.on('exit', (code) =>
      code === 0 ? resolveRun() : rejectRun(new Error(`${cmd} ${cmdArgs.join(' ')} exited with ${code}`)),
    );
    child.on('error', rejectRun);
  });
}

const node = process.execPath;

async function build() {
  console.log('\n==> astro build');
  await run(node, [join(root, 'node_modules', 'astro', 'bin', 'astro.mjs'), 'build']);
  console.log('\n==> assemble dist/pages');
  await run(node, [join(root, 'scripts', 'build-pages.mjs')]);
}

async function deployWorker() {
  console.log('\n==> deploy Worker (myblog)');
  await run(node, [wrangler, 'deploy'], root);
}

async function deployPages() {
  if (!existsSync(pagesDir)) {
    throw new Error(`dist/pages is missing — run without --no-build first.`);
  }
  console.log('\n==> deploy Pages (silencejql)');
  await run(node, [wrangler, 'pages', 'deploy', pagesDir, '--project-name', 'silencejql', '--branch', 'main', '--commit-dirty=true'], scratch);
}

if (!flags.has('--no-build')) await build();
if (wantWorker) await deployWorker();
if (wantPages) await deployPages();

console.log('\nDone. Worker: https://myblog.silencejql.workers.dev');
if (wantPages) console.log('      Pages : https://silencejql.pages.dev');
