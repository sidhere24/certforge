import fs from 'node:fs';
const p = 'scratch/next-exam.mjs';
let s = fs.readFileSync(p, 'utf8');
const slug = 'sap-ababd-sap-certified-associate-abap-developer';
if (!s.includes("'" + slug + "'")) {
  s = s.replace("'sap-fin-sap-s4hana-financial-accounting']);", "'sap-fin-sap-s4hana-financial-accounting','" + slug + "']);");
  fs.writeFileSync(p, s);
  console.log('updated');
} else console.log('present');