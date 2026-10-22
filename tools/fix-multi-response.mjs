import fs from 'node:fs';
// A multiple-response question carries the first correct index in "correct"
// and the whole list in "correctIndices". A model that writes "correct" as
// an array is talking the same language a different dialect.
const file = process.argv[2];
const bank = JSON.parse(fs.readFileSync(file, 'utf8'));
let fixed = 0;
for (const m of bank.modules || []) {
  for (const l of m.lessons || []) {
    for (const q of l.questions || []) {
      if (Array.isArray(q.correct)) {
        q.correctIndices = q.correct.map(Number);
        q.correct = q.correctIndices[0];
        fixed += 1;
      }
    }
  }
}
fs.writeFileSync(file, `${JSON.stringify(bank, null, 2)}\n`);
console.log(`  ${fixed} multiple-response question(s) converted in ${file.split(/[\\/]/).pop()}`);
