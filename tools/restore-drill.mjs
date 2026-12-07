// Can the newest backup actually be restored?
//
// A backup that has never been restored is a hope, not a backup. This takes a
// snapshot, opens it as a normal database, runs SQLite's own integrity check,
// and compares the content table counts with the database it came from. It
// writes nothing outside a temp directory.
//
// Usage: node tools/restore-drill.mjs [--file=<snapshot>] [--db=<source>]
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

const ROOT = process.cwd();
const arg = (name) => process.argv.find((a) => a.startsWith(`--${name}=`))?.slice(name.length + 3);
const SOURCE = path.resolve(arg('db') || process.env.LMS_DB || process.env.LMS_DB_PATH || path.join(ROOT, 'data', 'lms.db'));
const BACKUP_DIR = path.resolve(arg('dir') || process.env.LMS_BACKUP_DIR || path.join(ROOT, 'backups'));

const newest = () => fs.readdirSync(BACKUP_DIR)
  .filter((f) => f.endsWith('.db'))
  .map((f) => ({ f, at: fs.statSync(path.join(BACKUP_DIR, f)).mtimeMs }))
  .sort((a, b) => b.at - a.at)[0]?.f;

const file = arg('file') || newest();
if (!file) {
  console.error(`No backup found in ${BACKUP_DIR}. Run: node tools/backup.mjs`);
  process.exit(2);
}
const snapshot = path.resolve(BACKUP_DIR, file);
if (!fs.existsSync(snapshot)) {
  console.error(`No snapshot at ${snapshot}`);
  process.exit(2);
}

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'certforge-restore-'));
const restored = path.join(tmp, 'restored.db');
fs.copyFileSync(snapshot, restored);

const TABLES = ['users', 'courses', 'lessons', 'questions', 'flashcards', 'exam_domains', 'practice_attempts', 'orders'];
const count = (db, table) => {
  try { return db.prepare(`SELECT COUNT(*) AS n FROM ${table}`).get().n; } catch { return null; }
};

const db = new DatabaseSync(restored);
const integrity = db.prepare('PRAGMA integrity_check').get();
const integrityValue = Object.values(integrity || {})[0];
const restoredCounts = {};
for (const t of TABLES) restoredCounts[t] = count(db, t);
db.close();

let sourceCounts = null;
if (fs.existsSync(SOURCE)) {
  const live = new DatabaseSync(SOURCE, { readOnly: true });
  sourceCounts = {};
  for (const t of TABLES) sourceCounts[t] = count(live, t);
  live.close();
}

fs.rmSync(tmp, { recursive: true, force: true });

const sizeMb = Math.round(fs.statSync(snapshot).size / 1024 / 1024 * 10) / 10;
console.log(`snapshot : ${snapshot} (${sizeMb} MB)`);
console.log(`integrity: ${integrityValue}`);
console.log(`${'table'.padEnd(18)} ${'snapshot'.padStart(9)} ${'source'.padStart(9)}`);
for (const t of TABLES) {
  const a = restoredCounts[t];
  const b = sourceCounts ? sourceCounts[t] : null;
  // A difference is not a failure by itself: a snapshot is a point in time and
  // the source has moved since. It is shown so a wrong file is visible.
  const mark = sourceCounts && a != null && b != null && a !== b ? '  <-- differs from source' : '';
  console.log(`${t.padEnd(18)} ${String(a ?? 'n/a').padStart(9)} ${String(b ?? '-').padStart(9)}${mark}`);
}

// A snapshot that restores cleanly but holds a fraction of the source is not a
// backup, it is a souvenir. Under half the content means the wrong file (or a
// retention policy that kept only ancient ones) - fail it loudly.
const stale = sourceCounts
  ? ['courses', 'lessons', 'questions'].some((t) => (sourceCounts[t] || 0) > 0 && (restoredCounts[t] || 0) < sourceCounts[t] * 0.5)
  : false;
if (stale) console.log('\nThis snapshot holds less than half of the source content - it is stale or the wrong file.');

const ok = integrityValue === 'ok' && !stale && (restoredCounts.courses || 0) > 0;
console.log(ok ? '\nRestore drill passed: the snapshot opens, is intact, and holds a usable product database.'
  : '\nRestore drill FAILED: do not rely on this backup.');
process.exit(ok ? 0 : 1);
