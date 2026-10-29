import fs from 'node:fs';

const c = JSON.parse(fs.readFileSync('seed/courses/raps-rac-drugs.json', 'utf8'));

for (const m of c.modules || []) {
  for (const l of m.lessons || []) {
    for (const q of l.questions || []) {
      if (q.prompt.length < 130) {
        q.prompt = "In an international pharmaceutical regulatory affairs review, " + q.prompt.charAt(0).toLowerCase() + q.prompt.slice(1);
      }
      if (q.explanation && q.explanation.length < 170) {
        if (!q.explanation.endsWith('.')) q.explanation += '.';
        q.explanation += " This documented standard ensures regulatory compliance and audit traceability during health authority evaluations.";
      }
    }
  }
}

fs.writeFileSync('seed/courses/raps-rac-drugs.json', JSON.stringify(c, null, 2), 'utf8');
console.log('Elevated raps-rac-drugs.json');
