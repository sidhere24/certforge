import fs from 'node:fs';
const p = 'scratch/next-exam.mjs';
let s = fs.readFileSync(p, 'utf8');
const slug = 'comptia-cybersecurity-analyst-plus';
if (!s.includes("'" + slug + "'")) {
  s = s.replace("'ai-200']);", "'ai-200','" + slug + "']);");
  fs.writeFileSync(p, s);
  console.log('updated');
} else console.log('present');