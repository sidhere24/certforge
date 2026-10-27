// Publish an edited scenario booklet without rebuilding the database.
//
// A booklet is authored content, not learner data. It is matched to its row by
// exam + position (the stable identity), with an exact-title match tried first
// so renaming a booklet updates the row instead of adding a duplicate. Only
// after the seed passes the structural checks below is anything written.
//
// Usage:
//   node tools/sync-booklets.mjs            # dry run
//   node tools/sync-booklets.mjs --apply    # write the live database
import fs from 'node:fs';
import path from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import { DatabaseSync } from 'node:sqlite';

const APPLY = process.argv.includes('--apply');
const DB_PATH = process.env.LMS_DB_PATH || path.resolve('data/lms.db');
const file = 'seed/raw/SCENARIO_BOOKLETS.json';
const data = JSON.parse(fs.readFileSync(file, 'utf8'));
const booklets = Array.isArray(data.booklets) ? data.booklets : [];
const problems = [];

for (const [bi, b] of booklets.entries()) {
  const label = `booklet ${bi + 1}`;
  if (!b.exam) problems.push(`${label}: no exam`);
  if (!b.title) problems.push(`${label}: no title`);
  if (!b.intro) problems.push(`${label}: no intro`);
  if (!Array.isArray(b.tabs) || b.tabs.length < 2) problems.push(`${label}: fewer than two documents`);
  if (!Array.isArray(b.questions) || b.questions.length < 5) problems.push(`${label}: fewer than five questions`);
  for (const [qi, q] of (b.questions || []).entries()) {
    const where = `${label} Q${qi + 1}`;
    const key = Array.isArray(q.correctIndices) && q.correctIndices.length > 1 ? q.correctIndices : [q.correct];
    if (!Array.isArray(q.options) || q.options.length < 3) problems.push(`${where}: too few options`);
    if (!Array.isArray(q.optionReasons) || q.optionReasons.length !== q.options.length) problems.push(`${where}: reasons not aligned`);
    if (!key.every((k) => Number.isInteger(k) && k >= 0 && k < q.options.length)) problems.push(`${where}: key out of range`);
    if (!String(q.explanation || '').trim()) problems.push(`${where}: no explanation`);
  }
}
if (problems.length) {
  console.error(`refusing to publish: ${problems.length} structural problem(s)`);
  for (const p of problems) console.error(`  - ${p}`);
  process.exit(1);
}

const db = new DatabaseSync(DB_PATH);
const rows = db.prepare("SELECT id, exam_id, title, position, tabs, questions, intro, pass_pct, default_minutes FROM case_studies WHERE kind = 'booklet' ORDER BY position, id").all();
const byExam = new Map();
for (const r of rows) {
  if (!byExam.has(r.exam_id)) byExam.set(r.exam_id, []);
  byExam.get(r.exam_id).push(r);
}

const jsonOrNull = (s) => {
  try { return JSON.parse(s); } catch { return null; }
};

let changed = 0;
for (const [i, b] of booklets.entries()) {
  const siblings = byExam.get(b.exam) || [];
  const row = siblings.find((r) => r.title === b.title) || siblings[i];
  const pass = Number.isFinite(b.passPct) ? b.passPct : 60;
  const minutes = Number.isFinite(b.defaultMinutes) ? b.defaultMinutes : 45;

  // An unchanged booklet is not a change. Re-writing every row on each run made
  // the tool look non-idempotent and hid a real edit among routine noise.
  const same = row
    && row.exam_id === b.exam
    && row.title === b.title
    && row.position === i
    && row.intro === b.intro
    && row.pass_pct === pass
    && row.default_minutes === minutes
    && isDeepStrictEqual(jsonOrNull(row.tabs), b.tabs)
    && isDeepStrictEqual(jsonOrNull(row.questions), b.questions);
  if (same) {
    console.log(`= unchanged ${row.id} ${b.title}`);
    continue;
  }

  if (!row) {
    console.log(`+ insert ${b.title} (${b.exam})`);
    changed += 1;
    if (APPLY) {
      db.prepare(
        `INSERT INTO case_studies(exam_id, title, tabs, questions, position, kind, intro, pass_pct, default_minutes)
         VALUES(?, ?, ?, ?, ?, 'booklet', ?, ?, ?)`,
      ).run(
        b.exam, b.title, JSON.stringify(b.tabs), JSON.stringify(b.questions), i,
        b.intro, pass, minutes,
      );
    }
    continue;
  }
  console.log(`~ update ${row.id} ${b.title}`);
  changed += 1;
  if (APPLY) {
    db.prepare(
      `UPDATE case_studies SET exam_id = ?, title = ?, tabs = ?, questions = ?,
              position = ?, intro = ?, pass_pct = ?, default_minutes = ?
        WHERE id = ?`,
    ).run(
      b.exam, b.title, JSON.stringify(b.tabs), JSON.stringify(b.questions), i,
      b.intro, pass, minutes, row.id,
    );
  }
}
db.close();
console.log(APPLY ? `published ${changed} booklet change(s)` : `dry run: ${booklets.length} booklet(s), ${changed} would change, no writes`);
