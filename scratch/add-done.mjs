import fs from 'node:fs';
const p = 'scratch/next-exam.mjs';
let s = fs.readFileSync(p, 'utf8');
const slug = 'ct-net-plus';
if (!s.includes("'" + slug + "'")) {
  s = s.replace("'rhcsa-red-hat-certified-system-administrator']);", "'rhcsa-red-hat-certified-system-administrator','" + slug + "']);");
  fs.writeFileSync(p, s);
  console.log('updated');
} else console.log('present');