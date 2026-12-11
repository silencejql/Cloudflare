-- Comments, page views and visitor bookkeeping for the blog.
-- Applied automatically at runtime (CREATE TABLE IF NOT EXISTS), and available
-- to Cloudflare with: npx wrangler d1 migrations apply myblog --remote

CREATE TABLE IF NOT EXISTS comments (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  slug TEXT NOT NULL,
  author TEXT NOT NULL,
  content TEXT NOT NULL,
  created_at TEXT NOT NULL,
  parent_id INTEGER,
  ip_hash TEXT
);
CREATE INDEX IF NOT EXISTS idx_comments_slug ON comments (slug, created_at);

CREATE TABLE IF NOT EXISTS page_views (
  path TEXT NOT NULL,
  day TEXT NOT NULL,
  views INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (path, day)
);

CREATE TABLE IF NOT EXISTS visitors (
  id TEXT PRIMARY KEY,
  first_seen TEXT NOT NULL,
  last_seen TEXT NOT NULL,
  hits INTEGER NOT NULL DEFAULT 1
);
