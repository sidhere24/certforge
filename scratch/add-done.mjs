import fs from 'node:fs';
const p = 'scratch/next-exam.mjs';
let s = fs.readFileSync(p, 'utf8');
const slug = 'rhcsa-red-hat-certified-system-administrator';
if (!s.includes("'" + slug + "'")) {
  s = s.replace("'sap-ababd-sap-certified-associate-abap-developer']);", "'sap-ababd-sap-certified-associate-abap-developer','" + slug + "']);");
  fs.writeFileSync(p, s);
  console.log('updated');
} else console.log('present');