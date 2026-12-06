CREATE TABLE IF NOT EXISTS source_health (
  feed_url TEXT PRIMARY KEY,
  failures INTEGER NOT NULL DEFAULT 0,
  checked_at INTEGER NOT NULL,
  reason TEXT,
  replacement TEXT UNIQUE
);

CREATE TABLE IF NOT EXISTS headline_batches (
  id INTEGER PRIMARY KEY CHECK(id=1), slot INTEGER NOT NULL, attempts INTEGER NOT NULL DEFAULT 0,
  lease_until INTEGER NOT NULL DEFAULT 0, completed INTEGER NOT NULL DEFAULT 0,
  payload TEXT, error TEXT
);

CREATE TABLE IF NOT EXISTS article_explanations (
  cache_key TEXT PRIMARY KEY,
  explanation TEXT,
  generated_at INTEGER NOT NULL DEFAULT 0,
  lease_until INTEGER NOT NULL DEFAULT 0
);
CREATE TABLE IF NOT EXISTS explanation_budget (
  day INTEGER PRIMARY KEY,
  used INTEGER NOT NULL DEFAULT 0
);
