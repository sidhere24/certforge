import fs from 'node:fs';
// A multiple-response question carries the first correct index in "correct"
// and the whole list in "correctIndices". A model that writes "correct" as
// an array is talking the same language a different dialect.
const file = process.argv[2];
const bank = JSON.parse(fs.readFileSync(file, 'utf8'));
let fixed = 0;
let single = 0;
for (const m of bank.modules || []) {
  for (const l of m.lessons || []) {
    for (const q of l.questions || []) {
      if (Array.isArray(q.correct)) {
        const indices = q.correct.map(Number);
        if (indices.length < 2) {
          // One right answer written as a list of one is a single-response
          // question, and "correctIndices" is for the multiple-response ones.
          delete q.correctIndices;
          q.correct = indices[0];
          single += 1;
        } else {
          q.correctIndices = indices;
          q.correct = indices[0];
        }
        fixed += 1;
      } else if (Array.isArray(q.correctIndices) && q.correctIndices.length < 2) {
        // The same mistake, already half-converted: a list of one.
        delete q.correctIndices;
        single += 1;
      }
    }
  }
}
fs.writeFileSync(file, `${JSON.stringify(bank, null, 2)}\n`);
console.log(`  ${fixed} question(s) converted in ${file.split(/[\\/]/).pop()} (${single} were a single answer written as a list of one)`);
