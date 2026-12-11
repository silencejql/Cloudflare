/** Shared helpers for category/tag archive pages. */

/** Convert a taxonomy name into a filesystem/URL-safe slug. */
export function toSlug(name: string): string {
  return (name || '')
    .trim()
    .replace(/[<>:"/\\|?*\s]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

/** URL for a category or tag, using the same slug used by the static routes. */
export function taxonomyUrl(kind: 'categories' | 'tags', name: string): string {
  return `/${kind}/${encodeURIComponent(toSlug(name))}/`;
}

export type TaxonomyEntry = { name: string; count: number; slug: string };
export type Taxonomy = { categories: TaxonomyEntry[]; tags: TaxonomyEntry[] };

function asArray(value: unknown): string[] {
  if (value == null) return [];
  return (Array.isArray(value) ? value : [value]).map(String).filter(Boolean);
}

/** Build taxonomy counts from the live content collection. */
export function getTaxonomy(posts: { data: { categories?: unknown; tags?: unknown } }[]): Taxonomy {
  const cats = new Map<string, number>();
  const tags = new Map<string, number>();
  for (const post of posts) {
    for (const c of asArray(post.data.categories)) cats.set(c, (cats.get(c) || 0) + 1);
    for (const t of asArray(post.data.tags)) tags.set(t, (tags.get(t) || 0) + 1);
  }
  const toEntries = (map: Map<string, number>): TaxonomyEntry[] =>
    [...map.entries()]
      .map(([name, count]) => ({ name, count, slug: toSlug(name) }))
      .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, 'zh-CN'));
  return { categories: toEntries(cats), tags: toEntries(tags) };
}
