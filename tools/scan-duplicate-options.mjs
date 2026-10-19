// Scan every built course file for questions whose options repeat - the one
// defect the validator calls "NOT SAFE TO SEED". One report, whole bank.
import fs from 'node:fs';
import path from 'node:path';

const COURSES = path.join(process.cwd(), 'seed', 'courses');
let files = 0, questions = 0, problems = 0;

for (const f of fs.readdirSync(COURSES).filter((x) => x.endsWith('.json') && !x.includes('.baseline.')).sort()) {
  const j = JSON.parse(fs.readFileSync(path.join(COURSES, f), 'utf8'));
  files += 1;
  for (const m of j.modules || []) {
    for (const l of m.lessons || []) {
      for (const q of l.questions || []) {
        questions += 1;
        const seen = new Set();
        for (const o of q.options || []) {
          const key = String(o).trim().toLowerCase();
          if (seen.has(key)) {
            problems += 1;
            console.log(`  ${f} > ${m.title} > ${l.title}`);
            console.log(`     "${String(o).slice(0, 90)}" appears twice`);
            console.log(`     options: ${(q.options || []).map((x) => JSON.stringify(String(x).slice(0, 45))).join(' | ')}`);
            break;
          }
          seen.add(key);
        }
      }
    }
  }
}
console.log(`\nscanned ${questions} questions in ${files} course files`);
console.log(problems === 0 ? 'no duplicated options anywhere' : `${problems} question(s) with duplicated options`);
