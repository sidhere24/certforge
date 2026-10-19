// Compare two versions of a course file and check that the polish did not
// change WHICH answer is correct: for every question, the text of the correct
// option must be the same before and after (the polish may reword the prompt
// and the distractors, but the correct answer itself must survive).
//
// Usage: node tools/verify-polish-answers.mjs <oldFile> <newFile>
import fs from 'node:fs';

function load(file) {
  const j = JSON.parse(fs.readFileSync(file, 'utf8'));
  const out = [];
  for (const m of j.modules || []) {
    for (const l of m.lessons || []) {
      for (const q of l.questions || []) out.push(q);
    }
  }
  return out;
}
const norm = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();

const a = load(process.argv[2]);
const b = load(process.argv[3]);
console.log(`old ${a.length} questions | new ${b.length} questions`);
if (a.length !== b.length) { console.log('!! question count changed'); }

let same = 0, changed = 0, missing = 0;
const changedExamples = [];
for (let i = 0; i < Math.min(a.length, b.length); i += 1) {
  const qa = a[i];
  const qb = b[i];
  const ta = (qa.options || [])[qa.correct];
  const tb = (qb.options || [])[qb.correct];
  if (ta === undefined || tb === undefined) { missing += 1; continue; }
  if (norm(ta) === norm(tb)) same += 1;
  else {
    changed += 1;
    if (changedExamples.length < 5) changedExamples.push({ i, before: String(ta).slice(0, 90), after: String(tb).slice(0, 90) });
  }
}
console.log(`correct answer preserved: ${same} | changed: ${changed} | missing: ${missing}`);
for (const e of changedExamples) {
  console.log(`  #${e.i}\n    before: ${e.before}\n    after : ${e.after}`);
}
// also compare the multiset of correct answers so a wholesale reordering still counts
const bag = (arr) => arr.map((q) => norm((q.options || [])[q.correct] || '')).sort().join('|');
console.log('same set of correct answers overall: ' + (bag(a) === bag(b) ? 'YES' : 'NO (some correct answers were reworded)'));
