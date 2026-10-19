import fs from 'node:fs';
const p = 'tools/polish-exam.mjs';
let s = fs.readFileSync(p, 'utf8');

const start = s.indexOf('      if (!Array.isArray(rewritten) || rewritten.length !== chunk.length) {');
const endMarker = '    }\n    if (!lessonOk || rebuilt.length !== lesson.questions.length)';
const end = s.indexOf(endMarker, start);
if (start < 0 || end < 0) { console.log('MARKERS NOT FOUND'); process.exit(1); }

const replacement = `      if (!Array.isArray(rewritten) || rewritten.length !== todo.length) {
        failed += 1;
        console.log(\`  - \${mod.title} > \${lesson.title}: chunk kept as-is (wrong number of questions)\`);
        lessonOk = false;
        break;
      }
      // Per question: keep the rewrite where it passes every check, keep the
      // original where it does not. One near-miss question never costs a whole
      // chunk - it just costs that one question.
      let t = 0;
      chunk.forEach((originalQ) => {
        if (alreadyGood(originalQ)) { rebuilt.push(originalQ); return; }
        const candidate = rewritten[t];
        t += 1;
        const issues = questionIssues(todo, candidate, t - 1);
        if (!issues.length) {
          rebuilt.push(candidate);
          polishedQuestion += 1;
        } else {
          rebuilt.push(originalQ);
          keptQuestion += 1;
          console.log(\`      kept the original: \${issues.slice(0, 2).join('; ')}\`);
        }
      });
`;

s = s.slice(0, start) + replacement + s.slice(end);
fs.writeFileSync(p, s);
console.log('per-question merge + skip-already-good applied');
