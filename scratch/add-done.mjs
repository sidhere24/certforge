import fs from 'node:fs';
const p = 'scratch/next-exam.mjs';
let s = fs.readFileSync(p, 'utf8');
const slug = 'sf-appb-salesforce-certified-platform-app-builder';
if (!s.includes("'" + slug + "'")) {
  s = s.replace("'comptia-a-plus']);", "'comptia-a-plus','" + slug + "']);");
  fs.writeFileSync(p, s);
  console.log('updated');
} else console.log('present');