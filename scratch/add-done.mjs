import fs from 'node:fs';
const p = 'scratch/next-exam.mjs';
let s = fs.readFileSync(p, 'utf8');
const slug = 'ai-200';
if (!s.includes("'" + slug + "'")) {
  s = s.replace("'dp-420']);", "'dp-420','" + slug + "']);");
  fs.writeFileSync(p, s);
  console.log('updated');
} else console.log('present');