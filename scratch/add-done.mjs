import fs from 'node:fs';
const p = 'scratch/next-exam.mjs';
let s = fs.readFileSync(p, 'utf8');
const slug = 'comptia-project-plus';
if (!s.includes("'" + slug + "'")) {
  s = s.replace("'sf-appb-salesforce-certified-platform-app-builder']);", "'sf-appb-salesforce-certified-platform-app-builder','" + slug + "']);");
  fs.writeFileSync(p, s);
  console.log('updated');
} else console.log('present');