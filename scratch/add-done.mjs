import fs from 'node:fs';
const p = 'scratch/next-exam.mjs';
let s = fs.readFileSync(p, 'utf8');
const slug = 'sc-900-security-compliance-identity-fundamentals';
if (!s.includes("'" + slug + "'")) {
  s = s.replace("'ccna-automation']);", "'ccna-automation','" + slug + "']);");
  fs.writeFileSync(p, s);
  console.log('updated');
} else console.log('present');