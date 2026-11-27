import fs from 'node:fs';
const p = 'scratch/next-exam.mjs';
let s = fs.readFileSync(p, 'utf8');
const slug = 'professional-cloud-security-operations-engineer';
if (!s.includes(slug)) {
  s = s.replace("'cyberark-defender-privileged-access-manager']);", "'cyberark-defender-privileged-access-manager','" + slug + "']);");
  fs.writeFileSync(p, s);
  console.log('updated');
} else console.log('present');