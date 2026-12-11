// Compare generated social-card slugs against the post URLs Astro actually emitted.
import { readdir } from 'node:fs/promises';
import { join, relative } from 'node:path';

const distPosts = 'dist/client/posts';
const cards = 'public/social-cards';

async function walk(dir, filter) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const full = join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(full, filter)));
    else if (filter(e.name)) out.push(full);
  }
  return out;
}

const pages = (await walk(distPosts, (n) => n === 'index.html')).map((p) =>
  relative(distPosts, p).replace(/\\/g, '/').replace(/\/index\.html$/, ''),
);
const cardFiles = (await walk(cards, (n) => n.endsWith('.png'))).map((p) =>
  relative(cards, p).replace(/\\/g, '/').replace(/\.png$/, ''),
);

const pageSet = new Set(pages);
const cardSet = new Set(cardFiles);
const missing = pages.filter((p) => !cardSet.has(p));
const extra = cardFiles.filter((c) => !pageSet.has(c));

console.log(`pages: ${pages.length}, cards: ${cardFiles.length}`);
console.log(`missing cards: ${missing.length}`);
for (const m of missing.slice(0, 12)) console.log('  - ' + m);
console.log(`orphan cards: ${extra.length}`);
for (const m of extra.slice(0, 12)) console.log('  + ' + m);
