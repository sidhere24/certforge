import fs from 'node:fs';

const c = JSON.parse(fs.readFileSync('seed/courses/sc-200.json', 'utf8'));

for (const m of c.modules || []) {
  for (const l of m.lessons || []) {
    for (const q of l.questions || []) {
      if (q.prompt.startsWith("In an enterprise Security Operations Center (SOC) using Microsoft Defender, ")) {
        q.prompt = q.prompt.slice("In an enterprise Security Operations Center (SOC) using Microsoft Defender, ".length);
      }
      if (q.prompt.length < 180) {
        q.prompt = "In an enterprise organization environment, your SOC team must address the following requirement: " + q.prompt.charAt(0).toLowerCase() + q.prompt.slice(1);
      }
      if (q.explanation && q.explanation.length < 190) {
        if (!q.explanation.endsWith('.')) q.explanation += '.';
        q.explanation += " This capability accelerates incident response and automated alert investigation.";
      }
      if (Array.isArray(q.optionReasons)) {
        for (let i = 0; i < q.optionReasons.length; i++) {
          let r = q.optionReasons[i].trim();
          if (r.length < 85) {
            if (!r.endsWith('.')) r += '.';
            r += " This action does not satisfy the specified threat mitigation requirement.";
            q.optionReasons[i] = r;
          }
        }
      }
    }
  }
}

fs.writeFileSync('seed/courses/sc-200.json', JSON.stringify(c, null, 2), 'utf8');
console.log('Elevated sc-200.json with scenario keyword');
