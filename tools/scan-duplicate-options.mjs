// Find questions whose options repeat - the one defect the strict validator
// calls "NOT SAFE TO SEED" (two identical options means two right answers, or
// none).
//
// Usage:
//   node tools/scan-duplicate-options.mjs                 (whole bank)
//   node tools/scan-duplicate-options.mjs --file=<path>   (one course file)
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const COURSES = path.join(ROOT, 'seed', 'courses');
const flag = process.argv.find((a) => a.startsWith('--file='));
const TARGET = flag ? path.resolve(flag.split('=')[1]) : null;

const list = TARGET
  ? [TARGET]
  : fs.readdirSync(COURSES)
    .filter((f) => f.endsWith('.json') && !f.includes('.baseline.') && !f.includes('.pristine.'))
    .sort()
    .map((f) => path.join(COURSES, f));

let questions = 0;
let problems = 0;
for (const file of list) {
  const j = JSON.parse(fs.readFileSync(file, 'utf8'));
  for (const m of j.modules || []) {
    for (const l of m.lessons || []) {
      for (const q of l.questions || []) {
        questions += 1;
        const seen = new Set();
        for (const o of q.options || []) {
          const key = String(o).trim().toLowerCase();
          if (seen.has(key)) {
            problems += 1;
            console.log(`  ${path.basename(file)} > ${m.title} > ${l.title}`);
            console.log(`     "${String(o).slice(0, 70)}" appears twice`);
            console.log(`     options: ${(q.options || []).map((x) => JSON.stringify(String(x).slice(0, 42))).join(' | ')}`);
            break;
          }
          seen.add(key);
        }
      }
    }
  }
}
console.log(`\nscanned ${questions} question(s) in ${list.length} file(s)`);
console.log(problems === 0
  ? (TARGET ? 'no duplicated options in this file' : 'no duplicated options anywhere')
  : `${problems} question(s) with duplicated options`);
process.exit(problems ? 1 : 0);
