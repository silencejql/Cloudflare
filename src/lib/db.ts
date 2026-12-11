// D1 data access for comments, page views and visitor statistics.
// The schema is created on first use so a fresh local database (and a fresh
// remote one) works without a manual migration step.

export interface CommentRow {
  id: number;
  slug: string;
  author: string;
  content: string;
  created_at: string;
}

export interface StatsSummary {
  totalViews: number;
  todayViews: number;
  uniqueVisitors: number;
  pathViews: number;
}

interface D1Like {
  prepare(sql: string): {
    bind(...values: unknown[]): { run(): Promise<unknown>; first<T = unknown>(): Promise<T | null>; all<T = unknown>(): Promise<{ results?: T[] }> };
    run(): Promise<unknown>;
    first<T = unknown>(): Promise<T | null>;
    all<T = unknown>(): Promise<{ results?: T[] }>;
  };
}

let schemaReady: Promise<void> | null = null;

async function getDb(): Promise<D1Like | null> {
  try {
    const mod = await import('cloudflare:workers');
    const db = (mod as { env?: Record<string, unknown> }).env?.DB;
    return (db as D1Like) ?? null;
  } catch {
    return null;
  }
}

function today(): string {
  return new Date().toISOString().slice(0, 10);
}

// The site is built with trailingSlash: 'never', so "/posts/x/" is a 404 while
// "/posts/x" is the real page. Paths arrive from the browser (which may add a
// slash) and are stored verbatim, so normalise them both on write and on read
// to keep every stored path linkable.
export function normalizePath(path: string): string {
  if (!path) return '/';
  const [pathname, ...rest] = path.split(/(?=[?#])/);
  const trimmed = pathname.replace(/\/+$/, '') || '/';
  return trimmed + rest.join('');
}

async function ensureSchema(db: D1Like): Promise<void> {
  if (!schemaReady) {
    schemaReady = (async () => {
      await db
        .prepare(
          'CREATE TABLE IF NOT EXISTS comments (id INTEGER PRIMARY KEY AUTOINCREMENT, slug TEXT NOT NULL, author TEXT NOT NULL, content TEXT NOT NULL, created_at TEXT NOT NULL, parent_id INTEGER, ip_hash TEXT)',
        )
        .run();
      await db.prepare('CREATE INDEX IF NOT EXISTS idx_comments_slug ON comments (slug, created_at)').run();
      await db
        .prepare('CREATE TABLE IF NOT EXISTS page_views (path TEXT NOT NULL, day TEXT NOT NULL, views INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (path, day))')
        .run();
      await db
        .prepare('CREATE TABLE IF NOT EXISTS visitors (id TEXT PRIMARY KEY, first_seen TEXT NOT NULL, last_seen TEXT NOT NULL, hits INTEGER NOT NULL DEFAULT 1)')
        .run();
    })().catch((err) => {
      schemaReady = null;
      throw err;
    });
  }
  return schemaReady;
}

export async function dbAvailable(): Promise<boolean> {
  return (await getDb()) !== null;
}

export async function listComments(slug: string, limit = 100): Promise<CommentRow[]> {
  const db = await getDb();
  if (!db) return [];
  await ensureSchema(db);
  const res = await db
    .prepare('SELECT id, slug, author, content, created_at FROM comments WHERE slug = ? ORDER BY created_at ASC LIMIT ?')
    .bind(slug, limit)
    .all<CommentRow>();
  return res.results ?? [];
}

export async function addComment(input: {
  slug: string;
  author: string;
  content: string;
  ipHash: string;
}): Promise<{ ok: true; id: number } | { ok: false; error: string }> {
  const db = await getDb();
  if (!db) return { ok: false, error: 'database_unavailable' };
  await ensureSchema(db);

  const recent = await db
    .prepare("SELECT COUNT(*) AS n FROM comments WHERE ip_hash = ? AND created_at > ?")
    .bind(input.ipHash, new Date(Date.now() - 60_000).toISOString())
    .first<{ n: number }>();
  if ((recent?.n ?? 0) >= 3) return { ok: false, error: 'rate_limited' };

  const createdAt = new Date().toISOString();
  const res = (await db
    .prepare('INSERT INTO comments (slug, author, content, created_at, ip_hash) VALUES (?, ?, ?, ?, ?)')
    .bind(input.slug, input.author, input.content, createdAt, input.ipHash)
    .run()) as { meta?: { last_row_id?: number } };
  return { ok: true, id: res?.meta?.last_row_id ?? 0 };
}

export async function countComments(slug: string): Promise<number> {
  const db = await getDb();
  if (!db) return 0;
  await ensureSchema(db);
  const row = await db.prepare('SELECT COUNT(*) AS n FROM comments WHERE slug = ?').bind(slug).first<{ n: number }>();
  return row?.n ?? 0;
}

export async function recordVisit(rawPath: string, visitorId: string): Promise<StatsSummary> {
  const db = await getDb();
  if (!db) return emptyStats();
  await ensureSchema(db);

  const path = normalizePath(rawPath);
  const day = today();
  const now = new Date().toISOString();
  await db
    .prepare(
      'INSERT INTO page_views (path, day, views) VALUES (?, ?, 1) ON CONFLICT(path, day) DO UPDATE SET views = views + 1',
    )
    .bind(path, day)
    .run();

  if (visitorId) {
    await db
      .prepare(
        'INSERT INTO visitors (id, first_seen, last_seen, hits) VALUES (?, ?, ?, 1) ON CONFLICT(id) DO UPDATE SET last_seen = excluded.last_seen, hits = hits + 1',
      )
      .bind(visitorId, now, now)
      .run();
  }

  return readStats(path);
}

export async function readStats(rawPath?: string): Promise<StatsSummary> {
  const db = await getDb();
  if (!db) return emptyStats();
  await ensureSchema(db);

  const path = rawPath ? normalizePath(rawPath) : undefined;
  const day = today();
  const total = await db.prepare('SELECT COALESCE(SUM(views), 0) AS n FROM page_views').first<{ n: number }>();
  const todayRow = await db.prepare('SELECT COALESCE(SUM(views), 0) AS n FROM page_views WHERE day = ?').bind(day).first<{ n: number }>();
  const visitors = await db.prepare('SELECT COUNT(*) AS n FROM visitors').first<{ n: number }>();
  let pathViews = 0;
  if (path) {
    const row = await db.prepare('SELECT COALESCE(SUM(views), 0) AS n FROM page_views WHERE path = ?').bind(path).first<{ n: number }>();
    pathViews = row?.n ?? 0;
  }

  return {
    totalViews: total?.n ?? 0,
    todayViews: todayRow?.n ?? 0,
    uniqueVisitors: visitors?.n ?? 0,
    pathViews,
  };
}

function emptyStats(): StatsSummary {
  return { totalViews: 0, todayViews: 0, uniqueVisitors: 0, pathViews: 0 };
}

export interface TopPath {
  path: string;
  views: number;
}

export async function readTopPaths(limit = 20): Promise<TopPath[]> {
  const db = await getDb();
  if (!db) return [];
  await ensureSchema(db);
  // Group on the normalised path so a slash-suffixed row from an older visit
  // cannot surface as a separate, dead link.
  const res = await db
    .prepare(
      "SELECT RTRIM(path, '/') AS path, SUM(views) AS views FROM page_views GROUP BY RTRIM(path, '/') ORDER BY views DESC LIMIT ?",
    )
    .bind(limit)
    .all<TopPath>();
  return (res.results ?? []).map((row) => ({ path: row.path || '/', views: row.views }));
}

export interface DailyViews {
  day: string;
  views: number;
}

export async function readRecentDays(days = 14): Promise<DailyViews[]> {
  const db = await getDb();
  if (!db) return [];
  await ensureSchema(db);
  const res = await db
    .prepare('SELECT day, SUM(views) AS views FROM page_views GROUP BY day ORDER BY day DESC LIMIT ?')
    .bind(days)
    .all<DailyViews>();
  return (res.results ?? []).reverse();
}

// Comments and stats share the same origin, so a plain SHA-256 of the client
// address (plus a fixed salt) is enough to throttle spam without storing PII.
export async function hashIp(ip: string): Promise<string> {
  const data = new TextEncoder().encode('myblog:' + ip);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, '0')).join('').slice(0, 32);
}
