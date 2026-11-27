import fs from 'node:fs';
const path = 'incoming/teas-depth6.json';
const j = JSON.parse(fs.readFileSync(path, 'utf8'));
let fixed = 0;
for (const m of j.modules) for (const l of m.lessons) for (const q of l.questions || []) {
  const reasons = q.optionReasons || [];
  const correctReason = reasons.find((r) => r.startsWith('Correct:'));
  const incorrect = reasons.filter((r) => r.startsWith('Incorrect:'));
  if (!correctReason) continue;
  const rebuilt = [];
  let ii = 0;
  for (let pos = 0; pos < q.options.length; pos++) {
    if (pos === q.correct) rebuilt.push(correctReason);
    else rebuilt.push(incorrect[ii++]);
  }
  if (rebuilt.some((r) => r === undefined)) { console.log('NOT ENOUGH REASONS:', q.prompt.slice(0, 40)); continue; }
  if (JSON.stringify(rebuilt) !== JSON.stringify(reasons)) fixed++;
  q.optionReasons = rebuilt;
}
fs.writeFileSync(path, JSON.stringify(j, null, 2) + '\n');
console.log('reordered questions:', fixed);
// verify
let bad = 0;
for (const m of j.modules) for (const l of m.lessons) for (const q of l.questions || []) {
  const ci = q.optionReasons.findIndex((r) => r.startsWith('Correct:'));
  if (ci !== q.correct) bad++;
}
console.log('remaining mismatches:', bad);