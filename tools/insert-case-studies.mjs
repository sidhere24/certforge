// Insert case studies.
//
// A case study is a multi-part scenario: a set of tabs (the company, the
// environment, the complaint) and a set of questions that all hang off it.
// The questions live inside the case study rather than in the question bank,
// because they only make sense with the scenario in front of you.
//
// The file to read is seed/raw/case-studies.json, which is an array of:
//
//   { "exam_id": "AZ-104", "title": "...",
//     "tabs": { "overview": "<html>", "environment": "<html>", "...": "..." },
//     "questions": [ { "q": "...", "options": [...], "correct": 0,
//                      "explanation": "...",
//                      "optionReasons": ["...", "..."] } ] }
//
// Usage: node tools/insert-case-studies.mjs [--file=seed/raw/case-studies.json] [--dry-run]
import fs from 'node:fs';
import path from 'node:path';

import { all, get, run } from '../src/db.js';

const arg = (n, d = null) => {
  const f = `--${n}`;
  const i = process.argv.indexOf(f);
  if (i >= 0) return process.argv[i + 1] && !process.argv[i + 1].startsWith('--') ? process.argv[i + 1] : true;
  const j = process.argv.findIndex((a) => a.startsWith(`${f}=`));
  return j >= 0 ? process.argv[j].slice(f.length + 1) : d;
};
const FILE = arg('file', 'seed/raw/case-studies.json');
const DRY = process.argv.includes('--dry-run');

if (!fs.existsSync(FILE)) {
  console.log(`no ${FILE} to insert`);
  process.exit(0);
}
const studies = JSON.parse(fs.readFileSync(FILE, 'utf8'));
if (!Array.isArray(studies)) {
  console.log('the file must hold an array of case studies');
  process.exit(1);
}

let added = 0;
for (const s of studies) {
  const exam = get('SELECT id FROM exams WHERE id = ?', s.exam_id);
  if (!exam) { console.log(`  ! no exam row for ${s.exam_id}`); continue; }
  const existing = get('SELECT id FROM case_studies WHERE exam_id = ? AND title = ?', s.exam_id, s.title);
  if (existing) { console.log(`  = ${s.exam_id}: "${s.title}" is already there`); continue; }
  const questions = Array.isArray(s.questions) ? s.questions : [];
  if (!questions.length) { console.log(`  ! ${s.exam_id}: no questions`); continue; }
  // The shape the exam simulator expects.
  const qs = questions.map((q) => ({
    id: q.id || `cs_${s.exam_id.toLowerCase()}_${Math.random().toString(36).slice(2, 7)}`,
    q: q.q || q.prompt || '',
    options: Array.isArray(q.options) ? q.options : [],
    correct: Number.isInteger(q.correct) ? q.correct : 0,
    explanation: q.explanation || '',
    optionReasons: Array.isArray(q.optionReasons) ? q.optionReasons : [],
  }));
  if (!DRY) {
    const pos = get('SELECT COALESCE(MAX(position), 0) AS p FROM case_studies').p + 1;
    run(
      'INSERT INTO case_studies(exam_id, title, tabs, questions, position) VALUES(?, ?, ?, ?, ?)',
      s.exam_id, s.title, JSON.stringify(s.tabs || {}), JSON.stringify(qs), pos,
    );
  }
  added += 1;
  console.log(`  + ${s.exam_id}: "${s.title.slice(0, 60)}" (${qs.length} questions)`);
}
console.log(`\ncase studies added: ${added}${DRY ? ' (dry run)' : ''}`);
console.log('case studies in the library:', get('SELECT COUNT(*) n FROM case_studies').n);
