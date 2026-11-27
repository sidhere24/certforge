import fs from 'node:fs';
const p = 'scratch/next-exam.mjs';
let s = fs.readFileSync(p, 'utf8');
const slug = 'sat';
if (!s.includes("'" + slug + "'")) {
  s = s.replace("'ms-azure-ai-fundamentals']);", "'ms-azure-ai-fundamentals','" + slug + "']);");
  fs.writeFileSync(p, s);
  console.log('updated');
} else console.log('present');