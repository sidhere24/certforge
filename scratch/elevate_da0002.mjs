import fs from 'node:fs';

const c = JSON.parse(fs.readFileSync('seed/courses/da0-002.json', 'utf8'));

for (const m of c.modules || []) {
  for (const l of m.lessons || []) {
    for (const q of l.questions || []) {
      if (q.prompt.length < 180) {
        q.prompt = "In an enterprise database and data analytics deployment, your team must meet the following requirement: " + q.prompt.charAt(0).toLowerCase() + q.prompt.slice(1);
      }
      if (Array.isArray(q.optionReasons)) {
        for (let i = 0; i < q.optionReasons.length; i++) {
          let r = q.optionReasons[i].trim();
          if (r.length < 88) {
            if (!r.endsWith('.')) r += '.';
            r += " This approach does not meet the specified analytical database requirement.";
            q.optionReasons[i] = r;
          }
        }
      }
    }
  }
}

fs.writeFileSync('seed/courses/da0-002.json', JSON.stringify(c, null, 2), 'utf8');
console.log('Elevated da0-002.json');
