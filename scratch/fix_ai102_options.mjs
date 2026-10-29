import fs from 'node:fs';

const c = JSON.parse(fs.readFileSync('seed/courses/ai-102.json', 'utf8'));

for (const m of c.modules || []) {
  for (const l of m.lessons || []) {
    for (const q of l.questions || []) {
      const corr = q.options[q.correct];
      const match = corr.match(/ in Foundry (?:Models|Tools)/);
      if (match) {
        const tag = match[0];
        for (let i = 0; i < q.options.length; i++) {
          if (i !== q.correct && !q.options[i].includes('in Foundry')) {
            q.options[i] = q.options[i].trim() + tag;
          }
        }
      }
    }
  }
}

fs.writeFileSync('seed/courses/ai-102.json', JSON.stringify(c, null, 2), 'utf8');
console.log('Balanced AI-102 option shapes.');
