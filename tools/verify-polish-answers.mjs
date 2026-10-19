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

const STOP = new Set(['a', 'an', 'the', 'to', 'of', 'and', 'or', 'in', 'on', 'for', 'with', 'is', 'are', 'that', 'this', 'it', 'as', 'be', 'by', 'at', 'from', 'which', 'when', 'you', 'your']);
const tokens = (s) => new Set(String(s).toLowerCase().replace(/[^a-z0-9.+#-]+/g, ' ').split(/\s+/).filter((w) => w && !STOP.has(w)));
// How much of the original answer survives in the new one. A polish may reword
// it ("A router to forward traffic" -> "A router that forwards traffic"), but
// the substance - the service names, verbs, numbers, the actual claim - has to
// still be there.
const overlap = (before, after) => {
  const a = tokens(before);
  const b = tokens(after);
  if (!a.size) return 1;
  let hit = 0;
  for (const w of a) if (b.has(w)) hit += 1;
  return hit / a.size;
};

let same = 0, reworded = 0, changed = 0, missing = 0;
const changedExamples = [];
const rewordedExamples = [];
for (let i = 0; i < Math.min(a.length, b.length); i += 1) {
  const qa = a[i];
  const qb = b[i];
  const ta = (qa.options || [])[qa.correct];
  const tb = (qb.options || [])[qb.correct];
  if (ta === undefined || tb === undefined) { missing += 1; continue; }
  if (qa.correct !== qb.correct) {
    changed += 1;
    if (changedExamples.length < 5) changedExamples.push({ i, before: `index ${qa.correct}: ${String(ta).slice(0, 90)}`, after: `index ${qb.correct}: ${String(tb).slice(0, 90)}` });
    continue;
  }
  if (norm(ta) === norm(tb)) { same += 1; continue; }
  const ov = overlap(ta, tb);
  if (ov >= 0.5) {
    reworded += 1;
    if (rewordedExamples.length < 3) rewordedExamples.push({ i, before: String(ta).slice(0, 80), after: String(tb).slice(0, 80), overlap: Math.round(ov * 100) / 100 });
  } else {
    changed += 1;
    if (changedExamples.length < 5) changedExamples.push({ i, before: String(ta).slice(0, 90), after: String(tb).slice(0, 90), overlap: Math.round(ov * 100) / 100 });
  }
}
console.log(`correct index held on ${same + reworded}/${a.length} (identical ${same}, reworded ${reworded}) | answer moved or lost substance: ${changed} | missing: ${missing}`);
for (const e of rewordedExamples) {
  console.log(`  reworded #${e.i} (substance overlap ${e.overlap})\n    before: ${e.before}\n    after : ${e.after}`);
}
for (const e of changedExamples) {
  console.log(`  CHANGED #${e.i}\n    before: ${e.before}\n    after : ${e.after}`);
}
console.log(changed === 0
  ? 'PASS: no correct answer moved and no answer lost its substance.'
  : `FAIL: ${changed} correct answer(s) moved or lost their substance.`);
