// Report what is published in the live LMS database versus what exists on disk.
// Usage: node tools/publish-status.mjs
import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

const ROOT = process.cwd();
const DB = path.join(ROOT, 'data', 'lms.db');
const COURSES = path.join(ROOT, 'seed', 'courses');

const db = new DatabaseSync(DB);
const tables = db.prepare("SELECT name FROM sqlite_master WHERE type='table'").all().map((r) => r.name);
const cols = (t) => db.prepare(`PRAGMA table_info(${t})`).all().map((c) => c.name);

// questions -> lessons -> modules -> courses (verified schema)
const perCourse = new Map();
if (tables.includes('questions') && tables.includes('lessons') && tables.includes('modules') && tables.includes('courses')) {
  const rows = db.prepare(`
    SELECT c.slug AS course, COUNT(q.id) AS n
    FROM questions q
    JOIN lessons l ON l.id = q.lesson_id
    JOIN modules m ON m.id = l.module_id
    JOIN courses c ON c.id = m.course_id
    GROUP BY c.slug`).all();
  for (const r of rows) perCourse.set(r.course, Number(r.n));
}

const examRows = tables.includes('exams') ? db.prepare('SELECT * FROM exams').all() : [];
const examCodes = new Set();
for (const e of examRows) {
  for (const k of ['id', 'code', 'short_code', 'shortCode']) {
    if (e[k]) examCodes.add(String(e[k]).toUpperCase());
  }
}

console.log('=== published in live DB (course -> questions) ===');
for (const [c, n] of [...perCourse].sort((a, b) => b[1] - a[1])) console.log('  ' + String(c).padEnd(36) + String(n).padStart(5) + ' Q');
console.log('  TOTAL published questions: ' + [...perCourse.values()].reduce((a, b) => a + b, 0));

console.log('\n=== exams table ===');
console.log('  exam records: ' + examRows.length);
console.log('  codes: ' + [...examCodes].sort().join(', '));

console.log('\n=== on disk vs published ===');
let missing = 0, partial = 0, ok = 0, missingExam = 0;
for (const f of fs.readdirSync(COURSES).filter((x) => x.endsWith('.json')).sort()) {
  const j = JSON.parse(fs.readFileSync(path.join(COURSES, f), 'utf8'));
  let n = 0;
  for (const m of j.modules || []) for (const l of m.lessons || []) for (const q of l.questions || []) n++;
  const slug = j.slug || f.replace(/\.json$/, '');
  const pub = perCourse.get(slug) || 0;
  const code = String(j.exam || '').toUpperCase();
  const examMissing = code && examCodes.size > 0 && !examCodes.has(code);
  if (pub === 0) { missing++; console.log('  ' + f.padEnd(36) + String(n).padStart(4) + ' Q | NOT PUBLISHED' + (examMissing ? ' | exam code ' + code + ' MISSING from exams table' : '')); }
  else if (pub < n) { partial++; console.log('  ' + f.padEnd(36) + String(n).padStart(4) + ' Q | PARTIAL ' + pub + '/' + n); }
  else { ok++; }
  if (examMissing) missingExam++;
}
console.log('\n  published-ok: ' + ok + ' | partial: ' + partial + ' | not published: ' + missing + ' | exams-table gaps: ' + missingExam);
