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

// https://astro.build/config
export default defineConfig({
  adapter: cloudflare(),
  ...(vite ? { vite } : {}),
});
