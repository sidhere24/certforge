import fs from 'node:fs';
const p = 'scratch/next-exam.mjs';
let s = fs.readFileSync(p, 'utf8');
const slug = 'comptia-a-plus';
if (!s.includes("'" + slug + "'")) {
  s = s.replace("'okta-certified-administrator']);", "'okta-certified-administrator','" + slug + "']);");
  fs.writeFileSync(p, s);
  console.log('updated');
} else console.log('present');