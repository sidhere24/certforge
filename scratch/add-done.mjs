import fs from 'node:fs';
const p = 'scratch/next-exam.mjs';
let s = fs.readFileSync(p, 'utf8');
const slug = 'sap-fin-sap-s4hana-financial-accounting';
if (!s.includes("'" + slug + "'")) {
  s = s.replace("'aws-developer-associate-dva-c03']);", "'aws-developer-associate-dva-c03','" + slug + "']);");
  fs.writeFileSync(p, s);
  console.log('updated');
} else console.log('present');