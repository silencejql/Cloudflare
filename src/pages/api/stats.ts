import type { APIRoute } from 'astro';
import { readStats, recordVisit } from '../../lib/db';

export const prerender = false;

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
  });

export const GET: APIRoute = async ({ url }) => {
  const path = url.searchParams.get('path') ?? undefined;
  return json({ ok: true, stats: await readStats(path) });
};

export const POST: APIRoute = async ({ request }) => {
  let payload: { path?: unknown; visitorId?: unknown };
  try {
    payload = await request.json();
  } catch {
    return json({ ok: false, error: 'invalid_json' }, 400);
  }
  const path = typeof payload.path === 'string' ? payload.path.trim() : '';
  const visitorId = typeof payload.visitorId === 'string' ? payload.visitorId.trim().slice(0, 64) : '';
  if (!path) return json({ ok: false, error: 'missing_path' }, 400);
  return json({ ok: true, stats: await recordVisit(path, visitorId) });
};
