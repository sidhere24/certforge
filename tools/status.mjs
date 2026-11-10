// `npm run status` — prints the live numbers that drift. Read-only.
import { DatabaseSync } from 'node:sqlite';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
const dbPath = process.env.LMS_DB_PATH || path.join(process.env.LMS_DATA_DIR || path.join(root, 'data'), 'lms.db');

if (!fs.existsSync(dbPath)) {
  console.log(`No database at ${dbPath} — is the server configured with LMS_DATA_DIR?`);
  process.exit(0);
}

const db = new DatabaseSync(dbPath, { readOnly: true });
const one = (sql, ...a) => db.prepare(sql).get(...a);

const labs = one('SELECT COUNT(*) AS n FROM lesson_labs').n;
const videos = one("SELECT COUNT(*) AS n FROM lessons WHERE video_url IS NOT NULL AND video_url <> ''").n;
const stats = {
  'Courses (published)': `${one('SELECT COUNT(*) AS n FROM courses').n} (${one('SELECT COUNT(*) AS n FROM courses WHERE published = 1').n})`,
  Lessons: one('SELECT COUNT(*) AS n FROM lessons').n,
  Questions: one('SELECT COUNT(*) AS n FROM questions').n,
  'Hands-on labs': labs,
  'Lessons with video': videos,
  Users: one('SELECT COUNT(*) AS n FROM users').n,
  Enrollments: one('SELECT COUNT(*) AS n FROM enrollments').n,
  'Quiz attempts': one('SELECT COUNT(*) AS n FROM quiz_attempts').n,
  'Practice runs': one('SELECT COUNT(*) AS n FROM practice_attempts').n,
  'Paid orders': one("SELECT COUNT(*) AS n FROM orders WHERE status = 'paid'").n,
  'Revenue (major units)': ((one("SELECT COALESCE(SUM(amount_minor), 0) AS s FROM orders WHERE status = 'paid'").s || 0) / 100).toFixed(2),
};

console.log('\nCertForge — live numbers (' + new Date().toISOString().slice(0, 10) + ')');
console.table(stats);
console.log('Re-run with: npm run status');
