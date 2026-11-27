import fs from 'node:fs';
const p = 'scratch/next-exam.mjs';
let s = fs.readFileSync(p, 'utf8');
const slug = 'sn-csa';
if (!s.includes("'" + slug + "'")) {
  s = s.replace("'professional-cloud-security-operations-engineer']);", "'professional-cloud-security-operations-engineer','" + slug + "']);");
  fs.writeFileSync(p, s);
  console.log('updated');
} else console.log('present');