// Compare the answer key of two versions of a course file, matched by prompt
// rather than by position.
//
// The index-based diff is the right check for a polished bank (same
// questions, reworded). It is the wrong check for a rebuilt bank, where the
// question set itself changed: a question inserted in the middle shifts
// every index after it and the diff reports that the whole answer key
// moved, when nothing did.
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';

const file = process.argv[2] || 'seed/courses/ct-cloud-plus.json';
let before = null;
try {
  before = JSON.parse(execFileSync('git', ['show', `HEAD:${file}`], { encoding: 'utf8', maxBuffer: 1e9 }));
} catch {
  console.log('no git version of this file - nothing to compare');
  process.exit(0);
}
const after = JSON.parse(fs.readFileSync(file, 'utf8'));

const flat = (j) => {
  const out = [];
  for (const m of j.modules || []) for (const l of m.lessons || []) for (const q of l.questions || []) {
    out.push({ prompt: String(q.prompt || q.q || '').trim(), correct: q.correct, options: q.options });
  }
  return out;
};
const a = flat(before);
const b = flat(after);
const byPrompt = new Map(a.map((q) => [q.prompt, q]));

let common = 0, moved = 0, changed = 0, same = 0;
const movedList = [];
for (const q of b) {
  const old = byPrompt.get(q.prompt);
  if (!old) continue;
  common += 1;
  if (old.correct !== q.correct) {
    moved += 1;
    if (movedList.length < 4) {
      movedList.push(`   "${q.prompt.slice(0, 70)}" was ${old.correct} now ${q.correct}`);
    }
    continue;
  }
  // The correct option must still be the same TEXT, not just the same slot.
  const oldText = String((old.options || [])[old.correct] || '').trim();
  const newText = String((q.options || [])[q.correct] || '').trim();
  if (oldText !== newText) {
    changed += 1;
    continue;
  }
  same += 1;
}

console.log(`file: ${file}`);
console.log(`before: ${a.length} questions | after: ${b.length} questions`);
console.log(`common questions (matched by prompt): ${common}`);
console.log(`  same answer, same option text : ${same}`);
console.log(`  answer index moved             : ${moved}`);
console.log(`  same slot, different text      : ${changed}`);
for (const l of movedList) console.log(l);
const verdict = moved === 0 && changed === 0 ? 'SAFE - the answer key is intact' : 'CHECK - something moved';
console.log(`\n${verdict}`);
process.exit(moved === 0 && changed === 0 ? 0 : 1);
