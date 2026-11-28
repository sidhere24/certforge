import fs from 'node:fs';
const p = 'scratch/next-exam.mjs';
let s = fs.readFileSync(p, 'utf8');
const slug = 'gcp-pcmle';
if (!s.includes("'" + slug + "'")) {
  s = s.replace("'sc-900-security-compliance-identity-fundamentals']);", "'sc-900-security-compliance-identity-fundamentals','" + slug + "']);");
  fs.writeFileSync(p, s);
  console.log('updated');
} else console.log('present');