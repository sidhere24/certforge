import fs from 'node:fs';
import path from 'node:path';

const DIR = 'seed/courses';
const files = ['okta-oca.json', 'okta-ocp.json'];

let refined = 0;
for (const file of files) {
  const filePath = path.join(DIR, file);
  const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  let changed = false;

  for (const m of data.modules || []) {
    for (const l of m.lessons || []) {
      for (const q of l.questions || []) {
        let p = q.prompt || '';
        if (/^Two statements about/i.test(p)) {
          p = p.replace(/^Two statements about/i, 'A candidate evaluates two statements about');
          q.prompt = p;
          changed = true;
          refined++;
        }
      }
    }
  }
  if (changed) fs.writeFileSync(filePath, JSON.stringify(data, null, 2) + '\n', 'utf8');
}
console.log('Refined okta prompts:', refined);
