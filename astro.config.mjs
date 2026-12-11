import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import { existsSync, readFileSync } from 'node:fs';

// Local HTTPS: run `npm run cert` once to create .certs/dev-{key,cert}.pem.
// Without the certificate files the dev server keeps serving plain HTTP, so a
// fresh clone still works before any certificate exists.
const keyFile = new URL('./.certs/dev-key.pem', import.meta.url);
const certFile = new URL('./.certs/dev-cert.pem', import.meta.url);
const hasCert = existsSync(keyFile) && existsSync(certFile);

const vite = hasCert
  ? {
      server: {
        https: {
          key: readFileSync(keyFile, 'utf8'),
          cert: readFileSync(certFile, 'utf8'),
        },
      },
    }
  : undefined;

// Shiki resolves language names case-sensitively, so the old Hexo posts that
// write ```CSharp / ```Python / ```HTML lose their highlighting and fall back
// to plaintext. Map those spellings (plus common short aliases) here once so
// every post highlights without touching the Markdown.
const langAlias = {
  CSharp: 'csharp',
  CS: 'csharp',
  'C#': 'csharp',
  JavaScript: 'javascript',
  JS: 'javascript',
  TypeScript: 'typescript',
  TS: 'typescript',
  Python: 'python',
  PY: 'python',
  Html: 'html',
  HTML: 'html',
  CSS: 'css',
  Xml: 'xml',
  XML: 'xml',
  Json: 'json',
  JSON: 'json',
  SQL: 'sql',
  Sql: 'sql',
  YAML: 'yaml',
  Yaml: 'yaml',
  Bash: 'bash',
  Shell: 'shell',
  Markdown: 'markdown',
  Java: 'java',
  // Shiki ships no XAML grammar; XML is the closest match and beats plaintext.
  xaml: 'xml',
  Xaml: 'xml',
  LaTeX: 'latex',
};

// https://astro.build/config
export default defineConfig({
  adapter: cloudflare(),
  markdown: {
    shikiConfig: { langAlias },
  },
  ...(vite ? { vite } : {}),
});
