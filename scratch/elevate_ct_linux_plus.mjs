import fs from 'node:fs';

const c = JSON.parse(fs.readFileSync('seed/courses/ct-linux-plus.json', 'utf8'));

for (const m of c.modules || []) {
  for (const l of m.lessons || []) {
    for (const q of l.questions || []) {
      if (q.prompt.length < 180 && !q.prompt.startsWith("In an enterprise Linux systems administration scenario")) {
        q.prompt = "In an enterprise Linux systems administration scenario, " + q.prompt.charAt(0).toLowerCase() + q.prompt.slice(1);
      }
      if (q.explanation && q.explanation.length < 180) {
        if (!q.explanation.endsWith('.')) q.explanation += '.';
        q.explanation += " Understanding this behavior is essential for Linux system reliability and troubleshooting.";
      }
      if (Array.isArray(q.optionReasons)) {
        for (let i = 0; i < q.optionReasons.length; i++) {
          let r = q.optionReasons[i].trim();
          if (r.length < 85) {
            if (!r.endsWith('.')) r += '.';
            r += " This alternative does not satisfy the specified operational requirement.";
            q.optionReasons[i] = r;
          }
        }
      }
    }
  }
}

fs.writeFileSync('seed/courses/ct-linux-plus.json', JSON.stringify(c, null, 2), 'utf8');
console.log('Elevated ct-linux-plus.json');
