// Keep seed/raw/case-studies.json in step with edits made to the live bank.
//
// WHY
//   Four case studies were edited in the live database after the raw file was
//   written: option wording and one explanation were sharpened. The raw file is
//   what a rebuild reads, so without this those four improvements are reverted
//   by the next rebuild, silently. The same applies to Case Study 2's exam id.
//
// WHAT IT WRITES
//   Only the fields a rebuild reads: exam_id, tabs and questions. A question is
//   stored in the raw file's own shape (q, options, correct, explanation,
//   optionReasons) with the generated database id dropped, because the id is not
//   part of the case study's content.
//
// SAFETY
//   - Dry run unless --apply.
//   - A case study is matched by exact title. A title that is not in the raw
//     file is reported, not added: a new case study belongs in the raw file by
//     hand, with its source.
//   - A question count mismatch is reported and that case study is skipped,
//     because a partial copy would corrupt the scenario.
//   - A second --apply run changes nothing.
//
// Usage:
//   node tools/sync-case-studies.mjs            # dry run
//   node tools/sync-case-studies.mjs --apply
import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

const APPLY = process.argv.includes('--apply');
const FILE = path.join('seed', 'raw', 'case-studies.json');
const raw = JSON.parse(fs.readFileSync(FILE, 'utf8'));
if (!Array.isArray(raw)) throw new Error('case-studies.json is expected to be an array');

const db = new DatabaseSync(process.env.LMS_DB_PATH || path.resolve('data', 'lms.db'), { readOnly: true });

const QUESTION_KEYS = ['q', 'options', 'correct', 'explanation', 'optionReasons'];
const toRawQuestion = (q) => {
  const out = {};
  for (const k of QUESTION_KEYS) if (q[k] !== undefined) out[k] = q[k];
  return out;
};
const parse = (s) => {
  try { return JSON.parse(s); } catch { return null; }
};

let changed = 0;
const report = [];
for (const entry of raw) {
  const row = db.prepare('SELECT exam_id, tabs, questions FROM case_studies WHERE title = ?').get(entry.title);
  if (!row) { report.push(`NOT IN LIVE ${entry.title}`); continue; }

  const liveQuestions = parse(row.questions);
  if (!Array.isArray(liveQuestions) || liveQuestions.length !== entry.questions.length) {
    report.push(`SKIPPED ${entry.title}: ${entry.questions.length} question(s) in the file, ${liveQuestions ? liveQuestions.length : 'unreadable'} live`);
    continue;
  }
  const liveTabs = parse(row.tabs);

  const next = {
    exam_id: row.exam_id || '',
    tabs: liveTabs || entry.tabs,
    questions: liveQuestions.map(toRawQuestion),
  };
  const diffs = [];
  if (entry.exam_id !== next.exam_id) diffs.push(`exam_id ${JSON.stringify(entry.exam_id)} -> ${JSON.stringify(next.exam_id)}`);
  if (JSON.stringify(entry.tabs) !== JSON.stringify(next.tabs)) diffs.push('tabs');
  if (JSON.stringify(entry.questions.map(toRawQuestion)) !== JSON.stringify(next.questions)) diffs.push('questions');

  if (!diffs.length) continue;
  report.push(`~ ${entry.title}: ${diffs.join(', ')}`);
  entry.exam_id = next.exam_id;
  entry.tabs = next.tabs;
  entry.questions = next.questions;
  changed += 1;
}

console.log(report.length ? report.join('\n') : 'seed/raw/case-studies.json already matches the live bank');
if (!APPLY) {
  console.log(`\n${changed} case study/case studies would change. Dry run; re-run with --apply.`);
  db.close();
  process.exit(0);
}
if (changed) fs.writeFileSync(FILE, JSON.stringify(raw, null, 2) + '\n', 'utf8');
console.log(`\nwrote ${changed} case study/case studies to ${FILE}`);
db.close();
