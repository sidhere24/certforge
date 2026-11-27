import fs from 'node:fs';
const p = 'scratch/next-exam.mjs';
let s = fs.readFileSync(p, 'utf8');
const slug = 'cyberark-defender-privileged-access-manager';
if (!s.includes(slug)) {
  s = s.replace("'sailpoint-certified-identity-security-engineer']);", "'sailpoint-certified-identity-security-engineer','" + slug + "']);");
  fs.writeFileSync(p, s);
  console.log('updated');
} else console.log('present');