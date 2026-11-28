import fs from 'node:fs';
const p = 'scratch/next-exam.mjs';
let s = fs.readFileSync(p, 'utf8');
const slug = 'certified-kubernetes-security-specialist';
if (!s.includes("'" + slug + "'")) {
  s = s.replace("'ms-203-microsoft-365-messaging-administrator']);", "'ms-203-microsoft-365-messaging-administrator','" + slug + "']);");
  fs.writeFileSync(p, s);
  console.log('updated');
} else console.log('present');