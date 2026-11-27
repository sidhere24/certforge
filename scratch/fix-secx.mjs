import fs from 'node:fs';
const p = 'incoming/ct-securityx-depth2.json';
const j = JSON.parse(fs.readFileSync(p, 'utf8'));
const all = [];
for (const m of j.modules) for (const l of m.lessons) for (const q of l.questions) all.push(q);
function find(pre) { return all.find((x) => x.prompt.startsWith(pre)); }
let q = find('A host isolated at 3');
Object.assign(q, { options: ['Automated playbook response', 'Manual only', 'No action', 'A reboot'], correct: 0, optionReasons: ['Correct: Automated playbook.', 'Incorrect: Not manual only.', 'Incorrect: Action is taken.', 'Incorrect: Not only reboot.'] });
q = find('An alert with no prior alert');
Object.assign(q, { options: ['A detection gap to tune', 'No issue', 'A false alarm always', 'A new feature'], correct: 0, optionReasons: ['Correct: Detection gap.', 'Incorrect: It is an issue.', 'Incorrect: Not always false.', 'Incorrect: Not a feature.'] });
q = find('To detect an attack in progress');
Object.assign(q, { options: ['Behavioural/anomaly detection', 'Signature only', 'No detection', 'A log only'], correct: 0, optionReasons: ['Correct: Behavioural.', 'Incorrect: Not signature only.', 'Incorrect: Detection exists.', 'Incorrect: Not log only.'] });
fs.writeFileSync(p, JSON.stringify(j, null, 2) + '\n');
console.log('fixed 3');