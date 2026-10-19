// Hold an exam out of the runner's queue while an agent is building it.
// The runner builds any queued exam whose file does not exist yet, so an exam
// with a live agent must be held back or the two would write the same file.
//
//   node tools/hold-exam.mjs hold OR-OCAA-1072 ITIL4-FDN ...
//   node tools/hold-exam.mjs release OR-OCAA-1072 ...
import fs from 'node:fs';

const Q = 'data/content-queue.json';
const mode = process.argv[2];
const codes = process.argv.slice(3);
const q = JSON.parse(fs.readFileSync(Q, 'utf8'));
q._held = q._held || [];

if (mode === 'hold') {
  for (const code of codes) {
    const entry = q.queue.find((e) => e.code === code);
    if (!entry) { console.log(`  ${code}: not in the queue`); continue; }
    q.queue = q.queue.filter((e) => e.code !== code);
    if (!q._held.some((h) => h.code === code)) q._held.push(entry);
    console.log(`  held ${code}`);
  }
} else if (mode === 'release') {
  for (const code of codes) {
    const entry = q._held.find((h) => h.code === code);
    if (!entry) { console.log(`  ${code}: not held`); continue; }
    q._held = q._held.filter((h) => h.code !== code);
    if (!q.queue.some((e) => e.code === code)) q.queue.push(entry);
    console.log(`  released ${code}`);
  }
} else {
  console.log('usage: hold-exam.mjs hold|release <CODE...>');
  process.exit(2);
}
fs.writeFileSync(Q, JSON.stringify(q, null, 2) + '\n');
console.log(`queue now ${q.queue.length} exams, ${q._held.length} held`);
