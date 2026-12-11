import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { clip, markdownToText } from '../lib/search-text';

export const prerender = true;

const asArray = (v: unknown): string[] =>
  v == null ? [] : (Array.isArray(v) ? v : [v]).map(String).filter(Boolean);

export const GET: APIRoute = async () => {
  const posts = await getCollection('blog');

  const docs = posts
    .map((post) => {
      const locked = typeof post.data.password === 'string' && post.data.password.trim() !== '';
      // Never index the body of a password-protected post.
      const body = locked ? '' : clip(markdownToText((post as { body?: string }).body ?? ''), 6000);
      return {
        url: `/posts/${post.id}/`,
        title: post.data.title,
        description: post.data.description || '',
        categories: asArray(post.data.categories),
        tags: asArray(post.data.tags),
        date: post.data.date.toISOString().slice(0, 10),
        locked,
        text: body,
      };
    })
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));

  return new Response(JSON.stringify({ generated: new Date().toISOString(), docs }), {
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'public, max-age=3600',
    },
  });
};
