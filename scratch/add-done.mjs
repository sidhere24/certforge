import fs from 'node:fs';
const p = 'scratch/next-exam.mjs';
let s = fs.readFileSync(p, 'utf8');
if (!s.includes('sailpoint-certified-identity-security-engineer')) {
  s = s.replace("'gate-computer-science-and-information-technology']);", "'gate-computer-science-and-information-technology','sailpoint-certified-identity-security-engineer']);");
  fs.writeFileSync(p, s);
  console.log('updated');
} else {
  console.log('already present');
}