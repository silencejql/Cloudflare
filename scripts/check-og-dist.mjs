// Verify every emitted page's og:image resolves, using the built client output
// so no dev server is needed.
import { readdir, readFile, stat } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join, relative } from 'node:path';

const client = 'dist/client';

async function walk(dir, filter) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const full = join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(full, filter)));
    else if (filter(e.name)) out.push(full);
  }
  return out;
}

const pages = await walk(client, (n) => n.endsWith('.html'));
const missing = new Map();
let checked = 0;

for (const page of pages) {
  const html = await readFile(page, 'utf8');
  for (const m of html.matchAll(/<meta (?:property|name)="(og:image|twitter:image)" content="([^"]+)"/g)) {
    const url = m[2];
    const path = decodeURIComponent(new URL(url).pathname);
    const file = join(client, path);
    checked++;
    if (!existsSync(file)) {
      const key = path;
      if (!missing.has(key)) missing.set(key, []);
      missing.get(key).push(relative(client, page).replace(/\\/g, '/'));
    }
  }
}

console.log(`pages: ${pages.length}, image refs checked: ${checked}`);
console.log(`broken refs: ${missing.size}`);
for (const [path, from] of [...missing].slice(0, 10)) {
  console.log(`  ${path}  <- ${from[0]} (${from.length} page(s))`);
}
