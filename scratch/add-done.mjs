import fs from 'node:fs';
const p = 'scratch/next-exam.mjs';
let s = fs.readFileSync(p, 'utf8');
const slug = 'comptia-security-plus-v8';
if (!s.includes("'" + slug + "'")) {
  s = s.replace("'offensive-security-certified-professional']);", "'offensive-security-certified-professional','" + slug + "']);");
  fs.writeFileSync(p, s);
  console.log('updated');
} else console.log('present');