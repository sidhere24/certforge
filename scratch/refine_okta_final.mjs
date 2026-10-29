import fs from 'node:fs';

const file = 'seed/courses/okta-ocp.json';
const data = JSON.parse(fs.readFileSync(file, 'utf8'));
let refined = 0;
for (const m of data.modules || []) {
  for (const l of m.lessons || []) {
    for (const q of l.questions || []) {
      let p = q.prompt || '';
      if (/two statements about.*are corr/i.test(p)) {
        p = p.replace(/two statements about (.*?) are correct/i, 'a candidate examines two statements about $1');
        q.prompt = p;
        refined++;
      }
    }
  }
}
fs.writeFileSync(file, JSON.stringify(data, null, 2) + '\n', 'utf8');
console.log('Refined final 14:', refined);
