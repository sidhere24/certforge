import fs from 'node:fs';
const p = 'tools/polish-exam.mjs';
let s = fs.readFileSync(p, 'utf8');

const start = s.indexOf('      const problems = validate(chunk, rewritten);');
const endMarker = '      rebuilt.push(...rewritten);\n    }';
const end = s.indexOf(endMarker, start);
if (start < 0 || end < 0) { console.log('MARKERS NOT FOUND'); process.exit(1); }

const replacement = `      if (!Array.isArray(rewritten) || rewritten.length !== chunk.length) {
        failed += 1;
        console.log(\`  - \${mod.title} > \${lesson.title}: chunk kept as-is (wrong number of questions)\`);
        lessonOk = false;
        break;
      }
      // Per question: keep the rewrite where it passes every check, keep the
      // original where it does not. One near-miss question never costs a whole
      // chunk - it just costs that one question.
      chunk.forEach((originalQ, i) => {
        const candidate = rewritten[i];
        const issues = questionIssues(chunk, candidate, i);
        if (!issues.length) {
          rebuilt.push(candidate);
          polishedQuestion += 1;
        } else {
          rebuilt.push(originalQ);
          keptQuestion += 1;
          console.log(\`      · \${mod.title} > \${lesson.title} Q\${i + 1}: kept the original (\${issues.slice(0, 2).join('; ')})\`);
        }
      });
    }`;

s = s.slice(0, start) + replacement + s.slice(end + endMarker.length);
// counters
s = s.replace("let accepted = 0, kept = 0, failed = 0, touched = 0, restored = 0;",
  "let accepted = 0, kept = 0, failed = 0, touched = 0, restored = 0, polishedQuestion = 0, keptQuestion = 0;");
s = s.replace("console.log(`polished ${accepted} lesson(s), kept ${kept} untouched, ${failed} rejected, ${restored} correct option(s) restored for lost substance (${MODEL})`);",
  "console.log(`polished ${accepted} lesson(s): ${polishedQuestion} question(s) rewritten, ${keptQuestion} kept as they were, ${failed} chunk(s) failed, ${restored} correct option(s) restored (${MODEL})`);");
fs.writeFileSync(p, s);
console.log('patched to per-question merge');
