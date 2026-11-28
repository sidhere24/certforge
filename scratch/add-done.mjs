import fs from 'node:fs';
const p = 'scratch/next-exam.mjs';
let s = fs.readFileSync(p, 'utf8');
const slug = 'ccna-automation';
if (!s.includes("'" + slug + "'")) {
  s = s.replace("'az-400-devops-engineer-expert']);", "'az-400-devops-engineer-expert','" + slug + "']);");
  fs.writeFileSync(p, s);
  console.log('updated');
} else console.log('present');