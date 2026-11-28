import fs from 'node:fs';
const p = 'scratch/next-exam.mjs';
let s = fs.readFileSync(p, 'utf8');
const slug = 'ms-203-microsoft-365-messaging-administrator';
if (!s.includes("'" + slug + "'")) {
  s = s.replace("'comptia-project-plus']);", "'comptia-project-plus','" + slug + "']);");
  fs.writeFileSync(p, s);
  console.log('updated');
} else console.log('present');