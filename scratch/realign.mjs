import fs from 'node:fs';
const path = process.argv[2];
if (!path) { console.error('usage: node scratch/realign.mjs <file.json>'); process.exit(2); }
const j = JSON.parse(fs.readFileSync(path, 'utf8'));
let fixed = 0;
for (const m of j.modules || []) for (const l of m.lessons || []) for (const q of l.questions || []) {
  const reasons = q.optionReasons || [];
  const correctReason = reasons.find((r) => r.startsWith('Correct:'));
  const incorrect = reasons.filter((r) => r.startsWith('Incorrect:'));
  if (!correctReason) { console.log('NO Correct: reason ::', q.prompt.slice(0, 50)); continue; }
  const rebuilt = [];
  let ii = 0;
  for (let pos = 0; pos < q.options.length; pos++) {
    if (pos === q.correct) rebuilt.push(correctReason);
    else rebuilt.push(incorrect[ii++]);
  }
  if (rebuilt.some((r) => r === undefined)) { console.log('NOT ENOUGH REASONS ::', q.prompt.slice(0, 50)); continue; }
  if (JSON.stringify(rebuilt) !== JSON.stringify(reasons)) fixed++;
  q.optionReasons = rebuilt;
}
fs.writeFileSync(path, JSON.stringify(j, null, 2) + '\n');
let bad = 0;
for (const m of j.modules || []) for (const l of m.lessons || []) for (const q of l.questions || []) {
  if (q.optionReasons.findIndex((r) => r.startsWith('Correct:')) !== q.correct) bad++;
}
console.log('reordered:', fixed, '| remaining mismatches:', bad);