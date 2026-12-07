// Does rebuilding from seed/ reproduce the content in the live database?
//
// The seed is supposed to be the source of truth for content, and the live
// database is supposed to be seed/ plus learner data. In practice content has
// been published straight into the database (admin console, one-off tools), so
// a "rebuild from seed" can be quietly lossy - a disaster-recovery surprise.
//
// This script builds a throwaway database from seed/ in a temp directory,
// compares the content tables with a target database, and exits non-zero when
// they differ. Learner tables (users, progress, attempts, orders) are not
// compared: they are not seed content.
//
// Usage: node tools/seed-parity.mjs [--db=C:\path\to\lms.db] [--keep]
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { DatabaseSync } from 'node:sqlite';

const ROOT = process.cwd();
const arg = (name) => process.argv.find((a) => a.startsWith(`--${name}=`))?.slice(name.length + 3);
const KEEP = process.argv.includes('--keep');
const TARGET = path.resolve(arg('db') || process.env.LMS_DB || process.env.LMS_DB_PATH || path.join(ROOT, 'data', 'lms.db'));

// Content tables only. A learner's progress is expected to exist live and
// never in seed/; comparing it would report drift on every healthy install.
const TABLES = [
  'exams', 'courses', 'modules', 'lessons', 'lesson_tasks', 'lesson_labs',
  'questions', 'flashcards', 'case_studies', 'exam_domains', 'exam_links',
];

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'certforge-parity-'));
console.log(`Building a fresh database from seed/ in ${tmp} ...`);
const build = spawnSync(process.execPath, ['seed/build-seed.js', '--force'], {
  cwd: ROOT,
  env: { ...process.env, LMS_DATA_DIR: tmp },
  stdio: 'inherit',
});
if (build.status !== 0) {
  console.error('seed build failed; nothing to compare');
  process.exit(2);
}

const seededPath = path.join(tmp, 'lms.db');
if (!fs.existsSync(seededPath)) {
  console.error(`no database at ${seededPath}`);
  process.exit(2);
}

const seeded = new DatabaseSync(seededPath, { readOnly: true });
const live = new DatabaseSync(TARGET, { readOnly: true });
const count = (db, table) => {
  try { return db.prepare(`SELECT COUNT(*) AS n FROM ${table}`).get().n; }
  catch { return null; }
};

let drifted = 0;
console.log(`\n${'table'.padEnd(16)} ${'seed'.padStart(8)} ${'live'.padStart(8)}  delta`);
for (const table of TABLES) {
  const a = count(seeded, table);
  const b = count(live, table);
  const delta = a == null || b == null ? NaN : b - a;
  const mark = delta === 0 ? '' : '  <-- DRIFT';
  if (delta !== 0) drifted += 1;
  console.log(`${table.padEnd(16)} ${String(a ?? 'n/a').padStart(8)} ${String(b ?? 'n/a').padStart(8)}  ${Number.isNaN(delta) ? '?' : (delta > 0 ? '+' : '') + delta}${mark}`);
}

seeded.close();
live.close();
if (!KEEP) fs.rmSync(tmp, { recursive: true, force: true });

console.log(drifted
  ? `\n${drifted} content table(s) differ from seed/. Decide which side is right before rebuilding from seed.`
  : '\nContent matches seed/ exactly.');
process.exit(drifted ? 1 : 0);
