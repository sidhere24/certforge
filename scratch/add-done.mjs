import fs from 'node:fs';
const p = 'scratch/next-exam.mjs';
let s = fs.readFileSync(p, 'utf8');
const slug = 'okta-certified-administrator';
if (!s.includes("'" + slug + "'")) {
  s = s.replace("'sat']);", "'sat','" + slug + "']);");
  fs.writeFileSync(p, s);
  console.log('updated');
} else console.log('present');