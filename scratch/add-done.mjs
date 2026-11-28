import fs from 'node:fs';
const p = 'scratch/next-exam.mjs';
let s = fs.readFileSync(p, 'utf8');
const slug = 'az-400-devops-engineer-expert';
if (!s.includes("'" + slug + "'")) {
  s = s.replace("'sf-cert-adv-snowflake-certified-advanced']);", "'sf-cert-adv-snowflake-certified-advanced','" + slug + "']);");
  fs.writeFileSync(p, s);
  console.log('updated');
} else console.log('present');