import Database from 'better-sqlite3';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const dbPath = process.env.DB_PATH || join(__dirname, 'jpmotors.db');

export const db = new Database(dbPath);
db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

db.exec(`
  CREATE TABLE IF NOT EXISTS vehicles (
    slug         TEXT PRIMARY KEY,
    name         TEXT NOT NULL,
    category     TEXT NOT NULL,            -- 'motorcycle' | 'scooter' | 'ev'
    series       TEXT,                     -- 'r' | 'mt' | 'fz' | 'xsr' | null
    image        TEXT,
    price        TEXT,
    engine       TEXT,
    mileage      TEXT,
    fuel         TEXT,
    battery      TEXT,
    range_idc    TEXT,
    top_speed    TEXT,
    is_soon      INTEGER DEFAULT 0,
    sort_order   INTEGER DEFAULT 0,
    created_at   TEXT DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS specs (
    slug        TEXT PRIMARY KEY REFERENCES vehicles(slug) ON DELETE CASCADE,
    tagline     TEXT,
    highlights  TEXT,                      -- JSON array
    engine      TEXT,                      -- JSON object
    dimensions  TEXT,
    chassis     TEXT
  );

  CREATE TABLE IF NOT EXISTS enquiries (
    id              INTEGER PRIMARY KEY AUTOINCREMENT,
    name            TEXT NOT NULL,
    phone           TEXT NOT NULL,
    email           TEXT NOT NULL,
    interest        TEXT,
    bike            TEXT,
    message         TEXT,
    user_agent      TEXT,
    ip              TEXT,
    whatsapp_status TEXT,                  -- 'sent' | 'fallback' | 'failed' | 'disabled'
    whatsapp_sid    TEXT,
    created_at      TEXT DEFAULT (datetime('now'))
  );
`);
