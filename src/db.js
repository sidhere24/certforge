// SQLite access layer. Uses the built-in node:sqlite module (Node >= 22.5),
// so the project has zero npm dependencies.

import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

import { MIGRATIONS } from './migrations.js';

const DATA_DIR = process.env.LMS_DATA_DIR || path.resolve(process.cwd(), 'data');
// LMS_DB is the name tools/smoke.mjs documents for pointing assertions at a
// disposable copy; LMS_DB_PATH is the name the deployment uses. Both mean the
// same thing, and accepting both is what makes the documented command work.
export const DB_PATH = process.env.LMS_DB_PATH || process.env.LMS_DB || path.join(DATA_DIR, 'lms.db');

let db;
// Nesting depth of tx() calls on this process, so an inner tx() joins the
// outer one instead of issuing a second BEGIN (which SQLite rejects).
let txDepth = 0;

export function getDb() {
  if (db) return db;
  fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
  db = new DatabaseSync(DB_PATH);
  db.exec('PRAGMA journal_mode = WAL;');
  db.exec('PRAGMA foreign_keys = ON;');
  // The web server and the content tools share this file, so a publish that
  // lands while a page is loading used to answer the page with
  // "database is locked". Ten seconds of patience is plenty.
  db.exec('PRAGMA busy_timeout = 10000;');
  db.exec('PRAGMA synchronous = NORMAL;');
  migrate(db);
  return db;
}

const SCHEMA = `
CREATE TABLE IF NOT EXISTS users (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  email         TEXT NOT NULL UNIQUE COLLATE NOCASE,
  name          TEXT NOT NULL DEFAULT '',
  password_hash TEXT,
  google_sub    TEXT UNIQUE,
  avatar_url    TEXT,
  role          TEXT NOT NULL DEFAULT 'learner' CHECK (role IN ('admin','learner')),
  status        TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('pending','active','suspended')),
  approved_at   TEXT,
  approved_by   INTEGER,
  created_at    TEXT NOT NULL DEFAULT (datetime('now')),
  last_seen_at  TEXT
);

CREATE TABLE IF NOT EXISTS sessions (
  id           TEXT PRIMARY KEY,
  user_id      INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  created_at   TEXT NOT NULL DEFAULT (datetime('now')),
  expires_at   TEXT NOT NULL,
  user_agent   TEXT,
  last_seen_at TEXT
);
CREATE INDEX IF NOT EXISTS idx_sessions_user ON sessions(user_id);

CREATE TABLE IF NOT EXISTS exams (
  id             TEXT PRIMARY KEY,
  short_code     TEXT NOT NULL,
  name           TEXT NOT NULL,
  level          TEXT,
  workload_hours REAL,
  passing_score  INTEGER,
  description    TEXT,
  badge_class    TEXT,
  position       INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS courses (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  slug        TEXT NOT NULL UNIQUE,
  exam_id     TEXT REFERENCES exams(id) ON DELETE SET NULL,
  title       TEXT NOT NULL,
  summary     TEXT NOT NULL DEFAULT '',
  description TEXT NOT NULL DEFAULT '',
  position    INTEGER NOT NULL DEFAULT 0,
  published   INTEGER NOT NULL DEFAULT 1,
  created_by  INTEGER REFERENCES users(id) ON DELETE SET NULL,
  created_at  TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS modules (
  id        INTEGER PRIMARY KEY AUTOINCREMENT,
  course_id INTEGER NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
  position  INTEGER NOT NULL DEFAULT 0,
  title     TEXT NOT NULL,
  summary   TEXT NOT NULL DEFAULT ''
);
CREATE INDEX IF NOT EXISTS idx_modules_course ON modules(course_id, position);

CREATE TABLE IF NOT EXISTS lessons (
  id           INTEGER PRIMARY KEY AUTOINCREMENT,
  module_id    INTEGER NOT NULL REFERENCES modules(id) ON DELETE CASCADE,
  source_key   TEXT,
  position     INTEGER NOT NULL DEFAULT 0,
  title        TEXT NOT NULL,
  overview     TEXT NOT NULL DEFAULT '',
  content      TEXT NOT NULL DEFAULT '',
  video_url    TEXT,
  doc_url      TEXT,
  doc_label    TEXT,
  est_minutes  INTEGER,
  -- Interview-preparation Q&A for this subdomain: JSON array of
  -- { "q": "...", "a": "...", "why": "..." }. Lost-nothing default for old content.
  interview    TEXT NOT NULL DEFAULT '[]',
  created_at   TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_lessons_module ON lessons(module_id, position);

CREATE TABLE IF NOT EXISTS lesson_tasks (
  id        INTEGER PRIMARY KEY AUTOINCREMENT,
  lesson_id INTEGER NOT NULL REFERENCES lessons(id) ON DELETE CASCADE,
  position  INTEGER NOT NULL DEFAULT 0,
  text      TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_tasks_lesson ON lesson_tasks(lesson_id, position);

CREATE TABLE IF NOT EXISTS lesson_labs (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  lesson_id  INTEGER NOT NULL REFERENCES lessons(id) ON DELETE CASCADE,
  title      TEXT NOT NULL DEFAULT '',
  shell_type TEXT,
  arch_flow  TEXT,
  code       TEXT,
  output     TEXT
);

CREATE TABLE IF NOT EXISTS questions (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  lesson_id     INTEGER NOT NULL REFERENCES lessons(id) ON DELETE CASCADE,
  position      INTEGER NOT NULL DEFAULT 0,
  prompt        TEXT NOT NULL,
  options       TEXT NOT NULL,
  correct_index INTEGER NOT NULL DEFAULT 0,
  difficulty    INTEGER NOT NULL DEFAULT 3,
  explanation   TEXT NOT NULL DEFAULT '',
  option_reasons TEXT NOT NULL DEFAULT '[]',
  source        TEXT NOT NULL DEFAULT 'core'
);
CREATE INDEX IF NOT EXISTS idx_questions_lesson ON questions(lesson_id, position);

CREATE TABLE IF NOT EXISTS flashcards (
  id       INTEGER PRIMARY KEY AUTOINCREMENT,
  exam_id  TEXT REFERENCES exams(id) ON DELETE SET NULL,
  category TEXT NOT NULL DEFAULT '',
  front    TEXT NOT NULL,
  back     TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS case_studies (
  id        INTEGER PRIMARY KEY AUTOINCREMENT,
  exam_id   TEXT REFERENCES exams(id) ON DELETE SET NULL,
  title     TEXT NOT NULL,
  tabs      TEXT NOT NULL DEFAULT '[]',
  questions TEXT NOT NULL DEFAULT '[]',
  position  INTEGER NOT NULL DEFAULT 0,
  -- 'case' is a short timed case study; 'booklet' is a long shared project
  -- pack with one set of questions, the shape some live exams use.
  kind              TEXT NOT NULL DEFAULT 'case',
  intro             TEXT NOT NULL DEFAULT '',
  pass_pct          INTEGER NOT NULL DEFAULT 70,
  default_minutes   INTEGER NOT NULL DEFAULT 30
);

CREATE TABLE IF NOT EXISTS enrollments (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id    INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  course_id  INTEGER NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  UNIQUE (user_id, course_id)
);

CREATE TABLE IF NOT EXISTS lesson_progress (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id     INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  lesson_id   INTEGER NOT NULL REFERENCES lessons(id) ON DELETE CASCADE,
  completed   INTEGER NOT NULL DEFAULT 0,
  watched_pct INTEGER NOT NULL DEFAULT 0,
  notes       TEXT NOT NULL DEFAULT '',
  updated_at  TEXT NOT NULL DEFAULT (datetime('now')),
  UNIQUE (user_id, lesson_id)
);

CREATE TABLE IF NOT EXISTS quiz_attempts (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id     INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  lesson_id   INTEGER NOT NULL REFERENCES lessons(id) ON DELETE CASCADE,
  score       INTEGER NOT NULL,
  total       INTEGER NOT NULL,
  answers     TEXT NOT NULL DEFAULT '[]',
  created_at  TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_attempts_user ON quiz_attempts(user_id, lesson_id);

-- Which questions a learner has already been shown, so two learners get
-- different draws from the same pool and a repeat is avoided where possible.
CREATE TABLE IF NOT EXISTS question_seen (
  user_id      INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  question_id  INTEGER NOT NULL REFERENCES questions(id) ON DELETE CASCADE,
  seen_count   INTEGER NOT NULL DEFAULT 0,
  last_seen_at TEXT,
  last_correct INTEGER,
  PRIMARY KEY (user_id, question_id)
);
CREATE INDEX IF NOT EXISTS idx_question_seen_user ON question_seen(user_id);

-- Missed-question spaced repetition: one row per (user, question) the learner
-- has ever missed. Due dates advance with a minimal SM-2-ish schedule so the
-- review surface can answer "what is due now?" with one index scan.
CREATE TABLE IF NOT EXISTS sr_quiz_queue (
  user_id     INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  question_id INTEGER NOT NULL REFERENCES questions(id) ON DELETE CASCADE,
  due_at      TEXT NOT NULL DEFAULT (datetime('now')),
  interval_days REAL NOT NULL DEFAULT 0.5,
  ease        REAL NOT NULL DEFAULT 2.5,
  lapses      INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (user_id, question_id)
);
CREATE INDEX IF NOT EXISTS idx_sr_quiz_queue_due ON sr_quiz_queue(user_id, due_at);

-- One practice run: the drawn question set is stored, so a page reload shows the
-- same questions instead of quietly reshuffling them.
CREATE TABLE IF NOT EXISTS practice_sessions (
  id           INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id      INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  exam_id      TEXT NOT NULL,
  question_ids TEXT NOT NULL DEFAULT '[]',
  created_at   TEXT NOT NULL DEFAULT (datetime('now')),
  completed    INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX IF NOT EXISTS idx_practice_sessions_user ON practice_sessions(user_id, exam_id, completed);

-- The onboarding diagnostic. The drawn question set is stored with the score,
-- so "your plan is based on your diagnostic" is a true sentence: the graded
-- set is the rendered set, and the result outlives the wizard.
CREATE TABLE IF NOT EXISTS onboarding_diagnostics (
  id        INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id   INTEGER NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
  exam_id   TEXT NOT NULL,
  drawn_ids TEXT NOT NULL DEFAULT '[]',
  answers   TEXT NOT NULL DEFAULT '[]',
  score     INTEGER NOT NULL DEFAULT 0,
  total     INTEGER NOT NULL DEFAULT 0,
  taken_at  TEXT NOT NULL DEFAULT (datetime('now'))
);

-- A graded practice run. Kept apart from quiz_attempts because a practice set
-- spans many lessons, and quiz_attempts.lesson_id is required.
-- The kind column says what the run was: an untimed 'practice' set, or a 'mock' - a
-- timed, blueprint-weighted set whose score is measured against the vendor's
-- pass mark. Only a mock can produce a readiness verdict.
CREATE TABLE IF NOT EXISTS practice_attempts (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id    INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  exam_id    TEXT NOT NULL,
  session_id INTEGER REFERENCES practice_sessions(id) ON DELETE SET NULL,
  score      INTEGER NOT NULL,
  total      INTEGER NOT NULL,
  answers    TEXT NOT NULL DEFAULT '[]',
  kind       TEXT NOT NULL DEFAULT 'practice',
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_practice_attempts_user ON practice_attempts(user_id, exam_id);

CREATE TABLE IF NOT EXISTS task_progress (
  user_id  INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  task_id  INTEGER NOT NULL REFERENCES lesson_tasks(id) ON DELETE CASCADE,
  done     INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (user_id, task_id)
);

CREATE TABLE IF NOT EXISTS flashcard_reviews (
  user_id     INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  flashcard_id INTEGER NOT NULL REFERENCES flashcards(id) ON DELETE CASCADE,
  known       INTEGER NOT NULL DEFAULT 0,
  level       INTEGER NOT NULL DEFAULT 0,
  reps        INTEGER NOT NULL DEFAULT 0,
  due_at      TEXT,
  reviewed_at TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (user_id, flashcard_id)
);

CREATE TABLE IF NOT EXISTS exam_domains (
  id       INTEGER PRIMARY KEY AUTOINCREMENT,
  exam_id  TEXT REFERENCES exams(id) ON DELETE CASCADE,
  label    TEXT NOT NULL,
  weight   TEXT,
  sections TEXT NOT NULL DEFAULT '[]',
  position INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX IF NOT EXISTS idx_exam_domains_exam ON exam_domains(exam_id, position);

CREATE TABLE IF NOT EXISTS habits (
  id          TEXT PRIMARY KEY,
  name        TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  position    INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS habit_logs (
  user_id  INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  habit_id TEXT NOT NULL REFERENCES habits(id) ON DELETE CASCADE,
  day      TEXT NOT NULL,
  done     INTEGER NOT NULL DEFAULT 1,
  PRIMARY KEY (user_id, habit_id, day)
);
CREATE INDEX IF NOT EXISTS idx_habit_logs_user_day ON habit_logs(user_id, day);

CREATE TABLE IF NOT EXISTS user_prefs (
  user_id       INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  theme         TEXT NOT NULL DEFAULT 'studio-light',
  accent        TEXT NOT NULL DEFAULT 'default',
  avatar_id     TEXT NOT NULL DEFAULT 'initials',
  target_days   INTEGER NOT NULL DEFAULT 7,
  exam_date     TEXT,
  plan_started_at TEXT,
  auto_complete INTEGER NOT NULL DEFAULT 0,
  created_at    TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at         TEXT NOT NULL DEFAULT (datetime('now')),
  dashboard_widgets  TEXT
);
 
CREATE TABLE IF NOT EXISTS activity (
  id      INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  day     TEXT NOT NULL,
  minutes INTEGER NOT NULL DEFAULT 0,
  UNIQUE (user_id, day)
);

-- The streak freezes. One row for a freeze the learner has earned and one for
-- a day a freeze has been used on. The activity table has one row per user per
-- day, so it cannot hold both.
CREATE TABLE IF NOT EXISTS streak_freezes (
  id      INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  day     TEXT NOT NULL,
  kind    TEXT NOT NULL DEFAULT 'used'
);

CREATE TABLE IF NOT EXISTS meta (
  key   TEXT PRIMARY KEY,
  value TEXT NOT NULL
);

-- Which numbered migrations this database has already applied. A database can
-- now say what version it is, and a migration runs once even across restarts.
CREATE TABLE IF NOT EXISTS schema_migrations (
  id         TEXT PRIMARY KEY,
  applied_at TEXT NOT NULL DEFAULT (datetime('now'))
);

-- Single-use tokens for password resets and email verification. Only the
-- SHA-256 of the token is stored, so a database leak cannot be replayed.
CREATE TABLE IF NOT EXISTS auth_tokens (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id    INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  kind       TEXT NOT NULL CHECK (kind IN ('reset','verify')),
  token_hash TEXT NOT NULL UNIQUE,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  expires_at TEXT NOT NULL,
  used_at    TEXT
);
CREATE INDEX IF NOT EXISTS idx_auth_tokens_user ON auth_tokens(user_id, kind);

-- Persistent fixed-window rate-limit counters. Survives a process restart so
-- bouncing the server does not hand an attacker a fresh budget.
CREATE TABLE IF NOT EXISTS rate_counters (
  key      TEXT PRIMARY KEY,
  hits     INTEGER NOT NULL DEFAULT 0,
  reset_at INTEGER NOT NULL
);

-- Append-only record of security- and content-relevant events.
CREATE TABLE IF NOT EXISTS audit_log (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  at          TEXT NOT NULL DEFAULT (datetime('now')),
  actor_id    INTEGER REFERENCES users(id) ON DELETE SET NULL,
  actor_email TEXT,
  action      TEXT NOT NULL,
  target      TEXT,
  meta        TEXT,
  ip          TEXT
);
CREATE INDEX IF NOT EXISTS idx_audit_at ON audit_log(at DESC);
CREATE INDEX IF NOT EXISTS idx_audit_actor ON audit_log(actor_id, at DESC);

-- First-party product event stream (see logEvent). Product analytics that
-- belong to the operator: funnel steps that must exist before ads, without
-- any third-party tracker. Append-only; pruned to 13 months by housekeeping.
CREATE TABLE IF NOT EXISTS events (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id     INTEGER REFERENCES users(id) ON DELETE SET NULL,
  type        TEXT NOT NULL,
  meta        TEXT NOT NULL DEFAULT '{}',
  created_at  TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_events_type_at ON events(type, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_events_user_at ON events(user_id, created_at DESC);

-- Append-only financial ledger for orders. The status column on orders says
-- where an order is now; this table is the history of how it got there, so
-- a refund or a chargeback has context even after the status moved on.
CREATE TABLE IF NOT EXISTS order_events (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  order_id    INTEGER NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  type        TEXT NOT NULL,
  meta        TEXT NOT NULL DEFAULT '{}',
  created_at  TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_order_events_order ON order_events(order_id, created_at);

-- Questions flagged for review during a quiz
CREATE TABLE IF NOT EXISTS question_flags (
  user_id    INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  lesson_id  INTEGER NOT NULL REFERENCES lessons(id) ON DELETE CASCADE,
  question_id INTEGER NOT NULL REFERENCES questions(id) ON DELETE CASCADE,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (user_id, question_id)
);
-- Referral codes generated by users, and their usage tracking.
CREATE TABLE IF NOT EXISTS referral_codes (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id     INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  code        TEXT NOT NULL UNIQUE,
  usage_count INTEGER NOT NULL DEFAULT 0,
  used_by     INTEGER REFERENCES users(id) ON DELETE SET NULL,
  used_at     TEXT,
  expires_at  TEXT NOT NULL DEFAULT (datetime('now', '+365 days')),
  created_at  TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE UNIQUE INDEX IF NOT EXISTS idx_referral_codes_code ON referral_codes(code);
CREATE INDEX IF NOT EXISTS idx_referral_codes_user ON referral_codes(user_id);

-- What a referral earns, and what it costs us.
--
-- A referral is two-sided: the friend gets their first order cheaper, and the
-- person who shared the link earns a credit towards their next order. The
-- credit is money we have already given away, so it is stored as a row and
-- consumed once - a learner cannot use the same credit twice, and the
-- referrer's rewards are counted from PAID orders, not from orders that were
-- created and never settled.
--
-- kind: 'discount' - money off a future order.
--       'mock'    - one extra exam mock on an exam.
CREATE TABLE IF NOT EXISTS referral_credits (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id     INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  kind        TEXT NOT NULL,
  exam_id     TEXT,
  minor       INTEGER NOT NULL DEFAULT 0,
  source_code TEXT,
  order_id    INTEGER,
  created_at  TEXT NOT NULL DEFAULT (datetime('now')),
  consumed_at TEXT
);
CREATE INDEX IF NOT EXISTS idx_referral_credits_user ON referral_credits(user_id, consumed_at);

-- Where a learner books the real exam.
--
-- One row per exam. book_url is the vendor's own booking page and is always
-- present; affiliate_url is where a voucher reseller or testing centre takes
-- the registration instead, and is null until an affiliate account exists.
-- The pair is what makes the panel honest: the site works before there is any
-- affiliate relationship, and the disclosure next to the link is true either way.
CREATE TABLE IF NOT EXISTS exam_links (
  exam_id       TEXT PRIMARY KEY REFERENCES exams(id) ON DELETE CASCADE,
  vendor        TEXT,
  book_url      TEXT NOT NULL,
  voucher_url   TEXT,
  affiliate_url TEXT,
  network       TEXT,
  affiliate_id  TEXT,
  price_usd     INTEGER,
  note          TEXT,
  updated_at    TEXT NOT NULL DEFAULT (datetime('now'))
);

-- Every click on a booking link, so the pages can be ranked by what actually
-- sends a learner to a registration rather than by guesswork.
CREATE TABLE IF NOT EXISTS exam_link_clicks (
  id      INTEGER PRIMARY KEY AUTOINCREMENT,
  exam_id TEXT,
  kind    TEXT NOT NULL DEFAULT 'book',    -- book | voucher
  via     TEXT NOT NULL DEFAULT 'direct',  -- direct | affiliate
  user_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
  at      TEXT NOT NULL DEFAULT (datetime('now')),
  referer TEXT,
  ip      TEXT
);
CREATE INDEX IF NOT EXISTS idx_exam_link_clicks_exam ON exam_link_clicks(exam_id, at DESC);

-- A purchase. An order is recorded when the learner asks for a plan, and it
-- is marked paid by the payment provider's webhook or by an administrator.
-- No provider is connected yet, so the admin grant is the path that works
-- today; both paths end in the same place.
CREATE TABLE IF NOT EXISTS orders (
  id           INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id      INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  plan         TEXT NOT NULL,
  exam_id      TEXT,
  band         TEXT NOT NULL DEFAULT 'A',
  amount_minor INTEGER NOT NULL,
  currency     TEXT NOT NULL,
  status       TEXT NOT NULL DEFAULT 'pending',
  source       TEXT NOT NULL DEFAULT 'manual',
  external_id  TEXT,
  created_at   TEXT NOT NULL DEFAULT (datetime('now')),
  paid_at      TEXT
);
CREATE INDEX IF NOT EXISTS idx_orders_user ON orders(user_id, id);
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status, id);

-- What a learner has paid for. The scope is 'exam' (one exam), 'all' (every
-- exam) or 'licence' (a self-hosted install).
CREATE TABLE IF NOT EXISTS entitlements (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id     INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  order_id    INTEGER REFERENCES orders(id) ON DELETE SET NULL,
  scope       TEXT NOT NULL,
  exam_id     TEXT,
  source      TEXT NOT NULL DEFAULT 'manual',
  external_id TEXT,
  starts_at   TEXT NOT NULL DEFAULT (datetime('now')),
  ends_at     TEXT,
  created_at  TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_entitlements_user ON entitlements(user_id, scope, exam_id);

-- A shareable readiness certificate.
--
-- The verdict itself is private. A certificate is a separate, deliberate act:
-- the learner asks for one, chooses whether it carries their name, and gets a
-- token they can send to somebody. It records what happened on this site, and
-- it says so.
CREATE TABLE IF NOT EXISTS certificates (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  token      TEXT NOT NULL UNIQUE,
  user_id    INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  attempt_id INTEGER REFERENCES practice_attempts(id) ON DELETE SET NULL,
  exam_id    TEXT NOT NULL,
  display_name TEXT NOT NULL DEFAULT '',
  score      INTEGER NOT NULL,
  total      INTEGER NOT NULL,
  pass_mark  INTEGER,
  published  INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_certificates_user ON certificates(user_id, id);
CREATE INDEX IF NOT EXISTS idx_certificates_exam ON certificates(exam_id, id);

-- Discount applications per user per exam, tracking the discount amount and reason.
CREATE TABLE IF NOT EXISTS discount_applications (
  id              INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id         INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  exam_id         TEXT NOT NULL,
  discount_minor  INTEGER NOT NULL DEFAULT 0, -- discount in smallest currency unit
  band            TEXT NOT NULL DEFAULT 'A', -- price band A, B, or C
  reason          TEXT NOT NULL DEFAULT 'referral', -- referral, engagement, urgency, etc.
  applied_at      TEXT NOT NULL DEFAULT (datetime('now')),
  consumed_at     TEXT,
  UNIQUE (user_id, exam_id)
);
CREATE INDEX IF NOT EXISTS idx_discount_applications_user ON discount_applications(user_id);
CREATE INDEX IF NOT EXISTS idx_discount_applications_exam ON discount_applications(exam_id);

-- Question of the Day: one question per user per day, drawn from the learner's
-- primary course. Answering it counts as study activity and feeds a QOD streak
-- separate from the main streak (showing up is the habit; correctness is
-- feedback).
CREATE TABLE IF NOT EXISTS qod_answers (
  user_id     INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  day         TEXT NOT NULL,
  question_id INTEGER NOT NULL REFERENCES questions(id) ON DELETE CASCADE,
  correct     INTEGER NOT NULL DEFAULT 0,
  answered_at TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (user_id, day)
);
CREATE INDEX IF NOT EXISTS idx_qod_answers_user_day ON qod_answers(user_id, day);

-- QOD streak: consecutive days the learner answered the question of the day.
CREATE TABLE IF NOT EXISTS qod_streak (
  user_id     INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  current     INTEGER NOT NULL DEFAULT 0,
  best        INTEGER NOT NULL DEFAULT 0,
  last_day    TEXT,
  updated_at  TEXT NOT NULL DEFAULT (datetime('now'))
);
`;

function migrate(database) {
  database.exec(SCHEMA);
  // Apply each migration once, in order, and record it. BEGIN IMMEDIATE takes
  // the write lock up front: a deferred BEGIN that reads first can fail with
  // SQLITE_BUSY_SNAPSHOT when another process writes in between.
  for (const migration of MIGRATIONS) {
    const applied = database.prepare('SELECT 1 AS x FROM schema_migrations WHERE id = ?').get(migration.id);
    if (applied) continue;
    database.exec('BEGIN IMMEDIATE');
    try {
      migration.up(database, { addColumnIfMissing });
      database.prepare('INSERT INTO schema_migrations(id) VALUES(?)').run(migration.id);
      database.exec('COMMIT');
    } catch (error) {
      database.exec('ROLLBACK');
      throw new Error(`migration ${migration.id} failed: ${error.message}`);
    }
  }
}

function addColumnIfMissing(database, table, column, definition) {
  const columns = database.prepare(`PRAGMA table_info(${table})`).all();
  if (!columns.some((c) => c.name === column)) {
    database.exec(`ALTER TABLE ${table} ADD COLUMN ${definition};`);
  }
}

export function closeDb() {
  if (!db) return;
  try { db.exec('PRAGMA wal_checkpoint(TRUNCATE);'); } catch { /* best effort */ }
  try { db.close(); } catch { /* best effort */ }
  db = undefined;
}


// ---- convenience query helpers -------------------------------------------------

export function all(sql, ...params) {
  return getDb().prepare(sql).all(...params);
}
export function get(sql, ...params) {
  return getDb().prepare(sql).get(...params);
}
export function run(sql, ...params) {
  return getDb().prepare(sql).run(...params);
}
export function tx(fn) {
  const database = getDb();
  // A nested call joins the transaction already open rather than starting a
  // second one - SQLite has no nested transactions, so BEGIN inside BEGIN threw
  // "cannot start a transaction within a transaction". That blocked any caller
  // that wrapped a helper which opens its own tx (submitMock -> recordQuestionsSeen).
  // The outermost call owns the COMMIT/ROLLBACK; inner calls just run.
  if (txDepth > 0) {
    txDepth += 1;
    try { return fn(); } finally { txDepth -= 1; }
  }
  database.exec('BEGIN IMMEDIATE');
  txDepth = 1;
  try {
    const result = fn();
    database.exec('COMMIT');
    txDepth = 0;
    return result;
  } catch (err) {
    try { database.exec('ROLLBACK'); } catch { /* the transaction was already gone */ }
    txDepth = 0;
    throw err;
  }
}
export function meta(key) {
  const row = get('SELECT value FROM meta WHERE key = ?', key);
  return row ? row.value : null;
}
export function setMeta(key, value) {
  run('INSERT INTO meta(key, value) VALUES(?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value', key, String(value));
}
export function isSeeded() {
  const row = get('SELECT COUNT(*) AS n FROM courses');
  return row && row.n > 0;
}
// ---- first-party event stream ------------------------------------------------------
// Product analytics that belong to the operator, not to a third-party tracker:
// signup, lesson completion, quiz/mock runs, paywall hits, checkout steps and
// order outcomes. Written at the same call sites as the actions themselves, so
// the digest can answer funnel questions months later without any vendor
// pixels. Never throws — an event failure must not fail the action it records.
export function logEvent(userId, type, meta = {}) {
  try {
    run(
      `INSERT INTO events(user_id, type, meta, created_at)
       VALUES(?, ?, ?, datetime('now'))`,
      userId ?? null, String(type).slice(0, 60), JSON.stringify(meta ?? {}),
    );
  } catch { /* metrics are not the product */ }
}

export function logActivity(userId, minutes = 0) {
  const day = new Date().toISOString().slice(0, 10);
  if (userId == null) return;
  run(
    `INSERT INTO activity(user_id, day, minutes) VALUES(?, ?, ?)
     ON CONFLICT(user_id, day) DO UPDATE SET minutes = minutes + excluded.minutes`,
    userId, day, minutes,
  );
}

// ---- audit log -------------------------------------------------------------------
// Never throws: an audit failure must not take down the request being audited.
export function logAudit({ actorId = null, actorEmail = null, action, target = null, meta: detail = null, ip = null } = {}) {
  try {
    run(
      `INSERT INTO audit_log(actor_id, actor_email, action, target, meta, ip)
       VALUES(?, ?, ?, ?, ?, ?)`,
      actorId, actorEmail, String(action || '').slice(0, 80),
      target == null ? null : String(target).slice(0, 200),
      detail == null ? null : JSON.stringify(detail).slice(0, 2000),
      ip == null ? null : String(ip).slice(0, 64),
    );
  } catch {
    /* auditing is best-effort */
  }
}

export function recentAudit({ limit = 100, action = null } = {}) {
  const n = Math.max(1, Math.min(500, Number(limit) || 100));
  return action
    ? all('SELECT * FROM audit_log WHERE action = ? ORDER BY id DESC LIMIT ?', String(action), n)
    : all('SELECT * FROM audit_log ORDER BY id DESC LIMIT ?', n);
}

// Periodic housekeeping for the long-lived deployment path.
export function pruneExpired() {
  try {
    run("DELETE FROM auth_tokens WHERE expires_at < datetime('now') OR used_at IS NOT NULL");
    run('DELETE FROM rate_counters WHERE reset_at < ?', Date.now());
    run("DELETE FROM sessions WHERE expires_at < datetime('now')");
    // The append-only tables need retention too, or they are the thing that
    // eventually fills the volume. audit_log is a security record, so it keeps
    // a year by default (operator-overridable, clamped); events are product
    // telemetry and keep the 13 months the schema comment has always promised.
    const auditDays = Math.max(30, Math.min(3650, Number(process.env.LMS_AUDIT_RETENTION_DAYS) || 365));
    run(`DELETE FROM audit_log WHERE at < datetime('now', '-${auditDays} days')`);
    run("DELETE FROM events WHERE created_at < datetime('now', '-13 months')");
  } catch {
    /* best effort */
  }
}
