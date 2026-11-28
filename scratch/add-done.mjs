import fs from 'node:fs';
const p = 'scratch/next-exam.mjs';
let s = fs.readFileSync(p, 'utf8');
const slug = 'sf-cert-adv-snowflake-certified-advanced';
if (!s.includes("'" + slug + "'")) {
  s = s.replace("'ct-net-plus']);", "'ct-net-plus','" + slug + "']);");
  fs.writeFileSync(p, s);
  console.log('updated');
} else console.log('present');