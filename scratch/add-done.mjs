import fs from 'node:fs';
const p = 'scratch/next-exam.mjs';
let s = fs.readFileSync(p, 'utf8');
const slug = 'dp-420';
if (!s.includes("'" + slug + "'")) {
  s = s.replace("'certified-kubernetes-security-specialist']);", "'certified-kubernetes-security-specialist','" + slug + "']);");
  fs.writeFileSync(p, s);
  console.log('updated');
} else console.log('present');