import fs from 'node:fs';
const p = 'scratch/next-exam.mjs';
let s = fs.readFileSync(p, 'utf8');
const slug = 'aws-developer-associate-dva-c03';
if (!s.includes("'" + slug + "'")) {
  s = s.replace("'comptia-security-plus-v8']);", "'comptia-security-plus-v8','" + slug + "']);");
  fs.writeFileSync(p, s);
  console.log('updated');
} else console.log('present');