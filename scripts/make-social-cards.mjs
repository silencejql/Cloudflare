// Pre-build step: render one Open Graph card per post into public/social-cards/.
// Uses sharp (already a dependency) instead of resvg/satori so nothing native
// ends up inside the Cloudflare Worker bundle.
import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import GithubSlugger from 'github-slugger';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const blogDir = join(root, 'src', 'content', 'blog');
const outDir = join(root, 'public', 'social-cards');
const siteTitle = 'SilenceJql 的博客';

const WIDTH = 1200;
const HEIGHT = 630;

async function walk(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await walk(full)));
    else if (entry.name.endsWith('.md')) out.push(full);
  }
  return out;
}

function parseFrontmatter(raw) {
  const match = /^---\r?\n([\s\S]*?)\r?\n---/.exec(raw);
  if (!match) return {};
  const data = {};
  for (const line of match[1].split(/\r?\n/)) {
    const kv = /^([A-Za-z_][\w-]*):\s*(.*)$/.exec(line);
    if (!kv) continue;
    let value = kv[2].trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    data[kv[1]] = value;
  }
  return data;
}

function escapeXml(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

// Rough visual width: CJK glyphs are about twice as wide as latin ones.
function visualLength(text) {
  let n = 0;
  for (const ch of text) n += /[\u3000-\u9fff\uff00-\uffef]/.test(ch) ? 2 : 1;
  return n;
}

function wrap(text, maxVisual, maxLines) {
  const lines = [];
  let current = '';
  for (const ch of text) {
    if (visualLength(current + ch) > maxVisual) {
      lines.push(current);
      current = ch;
      if (lines.length === maxLines) return lines;
    } else {
      current += ch;
    }
  }
  if (current && lines.length < maxLines) lines.push(current);
  return lines;
}

function card({ title, subtitle, tag, meta }) {
  const titleLines = wrap(title, 34, 3);
  const titleSize = titleLines.length > 2 ? 56 : 68;
  const blockHeight = titleLines.length * (titleSize + 12);
  const startY = 330 - blockHeight / 2 + titleSize;

  const titleTspans = titleLines
    .map(
      (line, i) =>
        `<tspan x="80" y="${Math.round(startY + i * (titleSize + 12))}">${escapeXml(line)}</tspan>`,
    )
    .join('');

  const metaLine = [meta, subtitle].filter(Boolean).join('  ·  ');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}" viewBox="0 0 ${WIDTH} ${HEIGHT}">
  <defs>
    <linearGradient id="bar" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#f5c2e7"/>
      <stop offset="100%" stop-color="#cba6f7"/>
    </linearGradient>
  </defs>
  <rect width="${WIDTH}" height="${HEIGHT}" fill="#181825"/>
  <rect x="0" y="0" width="${WIDTH}" height="10" fill="url(#bar)"/>
  <text x="80" y="150" font-family="Segoe UI, Microsoft YaHei, sans-serif" font-size="32" font-weight="700" fill="#f5c2e7">${escapeXml(tag || siteTitle)}</text>
  <text font-family="Segoe UI, Microsoft YaHei, sans-serif" font-size="${titleSize}" font-weight="700" fill="#cdd6f4">${titleTspans}</text>
  <rect x="80" y="${HEIGHT - 150}" width="90" height="6" rx="3" fill="url(#bar)" opacity="0.8"/>
  <text x="80" y="${HEIGHT - 90}" font-family="Segoe UI, Microsoft YaHei, sans-serif" font-size="28" fill="#a6adc8">${escapeXml(metaLine || siteTitle)}</text>
  <circle cx="${WIDTH - 120}" cy="${HEIGHT - 110}" r="46" fill="#f5c2e7" opacity="0.15"/>
  <text x="${WIDTH - 120}" y="${HEIGHT - 96}" text-anchor="middle" font-family="Segoe UI, sans-serif" font-size="46" font-weight="700" fill="#f5c2e7">S</text>
</svg>`;
}

const PNG_OPTS = { compressionLevel: 9, palette: true, quality: 90, effort: 7 };

const files = await walk(blogDir);
if (existsSync(outDir)) await rm(outDir, { recursive: true, force: true });
await mkdir(outDir, { recursive: true });

let made = 0;
for (const file of files) {
  const raw = await readFile(file, 'utf8');
  const fm = parseFrontmatter(raw);
  if (!fm.title) continue;
  // Astro routes posts by the github-slug of each path segment (lowercased,
  // punctuation stripped), so the card path must be slugged the same way.
  const slug = relative(blogDir, file)
    .replace(/\\/g, '/')
    .replace(/\.md$/, '')
    .split('/')
    .map((segment) => new GithubSlugger().slug(segment))
    .join('/');
  const date = (fm.date || '').slice(0, 10);
  const svg = card({
    title: fm.title,
    subtitle: fm.description,
    tag: fm.categories ? fm.categories.replace(/^\[|\]$/g, '').split(',')[0].trim() : siteTitle,
    meta: date,
  });
  const target = join(outDir, slug + '.png');
  await mkdir(dirname(target), { recursive: true });
  await sharp(Buffer.from(svg)).png(PNG_OPTS).toFile(target);
  made++;
}

// Default card used for non-article pages.
await sharp(
  Buffer.from(
    card({
      title: siteTitle,
      subtitle: '记录 .NET / C# / 网络协议与生活',
      meta: 'MyBlog',
    }),
  ),
)
  .png(PNG_OPTS)
  .toFile(join(outDir, '__default.png'));

console.log(`[social-cards] generated ${made} post cards + __default.png`);
