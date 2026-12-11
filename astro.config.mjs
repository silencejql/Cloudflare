// @ts-check
import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import { unified, rehypeHeadingIds } from '@astrojs/markdown-remark';
import rehypeAutolinkHeadings from 'rehype-autolink-headings';
import rehypeExternalLinks from 'rehype-external-links';
import rehypeUnwrapImages from 'rehype-unwrap-images';
import rehypeKatex from 'rehype-katex';
import remarkDirective from 'remark-directive';
import remarkMath from 'remark-math';
import expressiveCode from 'astro-expressive-code';
import { pluginLineNumbers } from '@expressive-code/plugin-line-numbers';
import { existsSync, readFileSync } from 'node:fs';

import siteConfig from './src/site.config';
import remarkDescription from './src/plugins/remark-description';
import remarkReadingTime from './src/plugins/remark-reading-time';
import remarkAdmonitions from './src/plugins/remark-admonitions';
import remarkGithubCard from './src/plugins/remark-github-card';
import remarkCharacterDialogue from './src/plugins/remark-character-dialogue';
import remarkUnknownDirectives from './src/plugins/remark-unknown-directives';
import remarkGemoji from './src/plugins/remark-gemoji';
import rehypeTitleFigure from './src/plugins/rehype-title-figure';
import rehypePixelated from './src/plugins/rehype-pixelated';
import rehypeDecodeImageSrc from './src/plugins/rehype-decode-image-src';

// Local HTTPS: run `npm run cert` once to create .certs/dev-{key,cert}.pem.
// Without the certificate files the dev server keeps serving plain HTTP, so a
// fresh clone still works before any certificate exists.
const keyFile = new URL('./.certs/dev-key.pem', import.meta.url);
const certFile = new URL('./.certs/dev-cert.pem', import.meta.url);
const hasCert = existsSync(keyFile) && existsSync(certFile);

const https = hasCert
  ? {
      key: readFileSync(keyFile, 'utf8'),
      cert: readFileSync(certFile, 'utf8'),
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
  site: siteConfig.site,
  trailingSlash: siteConfig.trailingSlashes ? 'always' : 'never',
  prefetch: true,
  adapter: cloudflare(),
  markdown: {
    processor: unified({
      remarkPlugins: [
        [remarkDescription, { maxChars: 200 }],
        remarkReadingTime,
        remarkDirective,
        remarkGithubCard,
        remarkAdmonitions,
        [remarkCharacterDialogue, { characters: siteConfig.characters }],
        remarkUnknownDirectives,
        remarkMath,
        remarkGemoji,
      ],
      rehypePlugins: [
        [rehypeHeadingIds, { headingIdCompat: true }],
        [rehypeAutolinkHeadings, { behavior: 'wrap' }],
        rehypeDecodeImageSrc,
        rehypeTitleFigure,
        [rehypeExternalLinks, { rel: ['noreferrer', 'noopener'], target: '_blank' }],
        rehypeUnwrapImages,
        rehypePixelated,
        rehypeKatex,
      ],
    }),
  },
  image: {
    responsiveStyles: true,
  },
  vite: {
    plugins: [tailwindcss()],
    // satori/resvg ship native Node binaries; they are only used while
    // prerendering social cards at build time, so keep them out of the Worker bundle.
    ssr: { external: ['@resvg/resvg-js', 'satori', 'satori-html'] },
    ...(https ? { server: { https } } : {}),
  },
  integrations: [
    sitemap(),
    expressiveCode({
      themes: siteConfig.themes.include,
      useDarkModeMediaQuery: false,
      shiki: { langAlias },
      defaultProps: {
        showLineNumbers: false,
        wrap: false,
      },
      plugins: [pluginLineNumbers()],
    }),
  ],
});
