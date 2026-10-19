// Integrity check for the case studies.
//
// A case study is a scenario with its own questions, so it does not depend
// on the questions table - but it can still be wrong: an option missing, a
// correct index pointing past the end of the options, an empty explanation.
import { DatabaseSync } from 'node:sqlite';
const db = new DatabaseSync('data/lms.db');

const studies = db.prepare('SELECT id, exam_id, title, questions FROM case_studies').all();
let bad = 0;
for (const s of studies) {
  const problems = [];
  const list = JSON.parse(s.questions || '[]');
  if (!list.length) problems.push('no questions');
  for (const q of list) {
    const options = Array.isArray(q.options) ? q.options : [];
    if (options.length < 2) problems.push(`${q.id}: only ${options.length} option(s)`);
    if (!Number.isInteger(q.correct) || q.correct < 0 || q.correct >= options.length) {
      problems.push(`${q.id}: correct index ${q.correct} is out of range`);
    }
    if (!String(q.q || '').trim()) problems.push(`${q.id}: no question text`);
    if (!String(q.explanation || '').trim()) problems.push(`${q.id}: no explanation`);
    if (new Set(options.map((o) => String(o).trim().toLowerCase())).size !== options.length) {
      problems.push(`${q.id}: two identical options`);
    }
  }
  if (problems.length) {
    bad += 1;
    console.log(`case study ${s.id} (${s.exam_id}): ${problems.join('; ')}`);
  }
}
console.log(`\ncase studies: ${studies.length} | with problems: ${bad}`);
db.close();
