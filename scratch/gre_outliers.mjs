import fs from 'node:fs';
const c = JSON.parse(fs.readFileSync('seed/courses/gre.json', 'utf8'));
let longP = 0, longR = 0;
for (const m of c.modules || []) {
  for (const l of m.lessons || []) {
    for (const q of l.questions || []) {
      if (q.prompt.length > 350) longP++;
      if (q.optionReasons && q.optionReasons.some(r => r.length > 150)) longR++;
    }
  }
}
console.log(`GRE: ${longP} prompts > 350c, ${longR} questions with reasons > 150c`);
