// Fix the duplicated option in sc-401 question 115.
//
// The polish produced two identical options where the second one's reason
// describes a different distractor entirely ("the number of published
// retention labels"). The explanation also names three distractors:
// retention label totals, mailbox size, document age. So the duplicated
// option is restored to the distractor its own reason describes.
import fs from 'node:fs';

const file = 'seed/courses/sc-401.json';
const j = JSON.parse(fs.readFileSync(file, 'utf8'));
const flat = [];
for (const m of j.modules || []) for (const l of m.lessons || []) for (const q of l.questions || []) flat.push(q);

const q = flat[114];
if (!q) { console.log('question 115 not found'); process.exit(2); }
const before = q.options.slice();
q.options[1] = 'The number of published retention labels';

const seen = new Set();
const dupes = q.options.filter((o) => { const k = String(o).trim().toLowerCase(); if (seen.has(k)) return true; seen.add(k); return false; });
if (dupes.length) { console.log('still duplicated:', dupes); process.exit(1); }

fs.writeFileSync(file, `${JSON.stringify(j, null, 2)}\n`);
console.log('option 2:', JSON.stringify(before[1]));
console.log('option 2 is now:', JSON.stringify(q.options[1]));
console.log('options are now distinct, and the distractor matches its own reason.');
