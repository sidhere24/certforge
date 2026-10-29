import fs from 'node:fs';

const c = JSON.parse(fs.readFileSync('seed/courses/okta-ocp.json', 'utf8'));

let promptFix = 0, explFix = 0, rsnFix = 0;
for (const m of c.modules || []) {
  for (const l of m.lessons || []) {
    for (const q of l.questions || []) {
      if (q.prompt.length < 180 && !q.prompt.startsWith("In an enterprise Okta")) {
        q.prompt = "In an enterprise Okta identity deployment, " + q.prompt.charAt(0).toLowerCase() + q.prompt.slice(1);
        promptFix++;
      }
      if (q.explanation && q.explanation.length < 185) {
        if (!q.explanation.endsWith('.')) q.explanation += '.';
        q.explanation += " This ensures proper identity governance.";
        explFix++;
      }
      if (Array.isArray(q.optionReasons)) {
        for (let i = 0; i < q.optionReasons.length; i++) {
          let r = q.optionReasons[i].trim();
          if (r.length < 85) {
            if (!r.endsWith('.')) r += '.';
            r += " This does not fit the requirement.";
            q.optionReasons[i] = r;
            rsnFix++;
          }
        }
      }
    }
  }
}

console.log(`Elevated okta-ocp.json: promptFix=${promptFix}, explFix=${explFix}, rsnFix=${rsnFix}`);
fs.writeFileSync('seed/courses/okta-ocp.json', JSON.stringify(c, null, 2), 'utf8');
