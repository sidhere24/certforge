import fs from 'node:fs';
const p = 'scratch/next-exam.mjs';
let s = fs.readFileSync(p, 'utf8');
const slug = 'isc2-cc';
if (!s.includes("'" + slug + "'")) {
  s = s.replace("'gcp-wsa']);", "'gcp-wsa','" + slug + "']);");
  fs.writeFileSync(p, s);
  console.log('updated');
} else console.log('present');