import fs from 'node:fs';
const p = 'seed/raw/MICROSOFT_EXAM_CATALOG.json';
const c = JSON.parse(fs.readFileSync(p, 'utf8'));
for (const e of c) {
  if (['AWS-AIF', 'SC-500', 'AZ-900'].includes(e.id)) console.log(JSON.stringify(e, null, 2));
}
