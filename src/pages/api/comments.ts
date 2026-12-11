import type { APIRoute } from 'astro';
import { addComment, hashIp, listComments } from '../../lib/db';

export const prerender = false;

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
  });

const MAX_AUTHOR = 40;
const MAX_CONTENT = 2000;

export const GET: APIRoute = async ({ url }) => {
  const slug = url.searchParams.get('slug');
  if (!slug) return json({ ok: false, error: 'missing_slug' }, 400);
  const comments = await listComments(slug);
  return json({ ok: true, comments });
};

export const POST: APIRoute = async ({ request }) => {
  let payload: { slug?: unknown; author?: unknown; content?: unknown; honeypot?: unknown };
  try {
    payload = await request.json();
  } catch {
    return json({ ok: false, error: 'invalid_json' }, 400);
  }

  // Hidden field: real visitors never fill it in.
  if (typeof payload.honeypot === 'string' && payload.honeypot.trim()) {
    return json({ ok: true, id: 0, skipped: true });
  }

  const slug = typeof payload.slug === 'string' ? payload.slug.trim() : '';
  const author = typeof payload.author === 'string' ? payload.author.trim() : '';
  const content = typeof payload.content === 'string' ? payload.content.trim() : '';

  if (!slug) return json({ ok: false, error: 'missing_slug' }, 400);
  if (!author) return json({ ok: false, error: 'missing_author' }, 400);
  if (!content) return json({ ok: false, error: 'missing_content' }, 400);
  if (author.length > MAX_AUTHOR) return json({ ok: false, error: 'author_too_long' }, 400);
  if (content.length > MAX_CONTENT) return json({ ok: false, error: 'content_too_long' }, 400);

  const ip = request.headers.get('CF-Connecting-IP') || request.headers.get('x-forwarded-for') || 'local';
  const ipHash = await hashIp(ip.split(',')[0].trim());

  const result = await addComment({ slug, author, content, ipHash });
  if (!result.ok) {
    const status = result.error === 'rate_limited' ? 429 : 500;
    return json({ ok: false, error: result.error }, status);
  }
  return json({ ok: true, id: result.id }, 201);
};
