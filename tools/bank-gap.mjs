// Which exams still have no real bank?
//
// "Real" means a published course with at least 100 questions. The legacy
// placeholders (3 lessons, 12 questions) are not banks, and the exams that
// were retired are not built at all.
import fs from 'node:fs';
import { DatabaseSync } from 'node:sqlite';

const db = new DatabaseSync('data/lms.db');
const status = JSON.parse(fs.readFileSync('data/exam-status.json', 'utf8')).exams || {};
const catalog = JSON.parse(fs.readFileSync('seed/raw/MICROSOFT_EXAM_CATALOG.json', 'utf8'));

const built = new Map();
for (const r of db.prepare(`SELECT c.exam_id, c.slug, c.published,
    (SELECT COUNT(*) FROM questions q JOIN lessons l ON l.id=q.lesson_id JOIN modules m ON m.id=l.module_id WHERE m.course_id=c.id) AS n
    FROM courses c`).all()) {
  if (!r.exam_id) continue;
  const prev = built.get(r.exam_id);
  if (!prev || r.n > prev.n) built.set(r.exam_id, r);
}

const missing = [];
const retired = [];
const thin = [];
for (const e of catalog) {
  const st = status[e.id]?.status;
  if (st === 'retired') { retired.push(e.id); continue; }
  const c = built.get(e.id);
  if (!c) missing.push(e.id);
  else if (c.n < 100) thin.push(`${e.id} (${c.n}Q, ${c.published ? 'published' : 'hidden'})`);
}

console.log(`catalog: ${catalog.length} | with a real bank (100+ questions): ${catalog.length - missing.length - thin.length - retired.length}`);
console.log(`\nNO BANK (${missing.length}):\n  ${missing.join(' ')}`);
console.log(`\nTHIN (${thin.length}):\n  ${thin.join('\n  ')}`);
console.log(`\nretired, not built on purpose (${retired.length}):\n  ${retired.join(' ')}`);
db.close();
