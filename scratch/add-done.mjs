import fs from 'node:fs';
const p = 'scratch/next-exam.mjs';
let s = fs.readFileSync(p, 'utf8');
const slug = 'offensive-security-certified-professional';
if (!s.includes("'" + slug + "'")) {
  s = s.replace("'comptia-cybersecurity-analyst-plus']);", "'comptia-cybersecurity-analyst-plus','" + slug + "']);");
  fs.writeFileSync(p, s);
  console.log('updated');
} else console.log('present');