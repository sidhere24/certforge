// What kind of work is left?
import fs from 'node:fs';
import path from 'node:path';
import { checkLesson, termsFor } from './check-teaching-content.mjs';

const ROOT = process.cwd();
const COURSES = path.join(ROOT, 'seed', 'courses');
const termsFile = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'key-terms.json'), 'utf8'));

let onlyLong = 0, needsRewrite = 0, other = 0;
const longList = [];
for (const f of fs.readdirSync(COURSES).filter((x) => x.endsWith('.json') && !x.includes('.baseline.') && !x.includes('.pristine.')).sort()) {
  const j = JSON.parse(fs.readFileSync(path.join(COURSES, f), 'utf8'));
  const exam = String(j.exam || '').toUpperCase();
  const terms = termsFor(exam, termsFile);
  for (const m of j.modules || []) {
    for (const l of m.lessons || []) {
      const content = String(l.content || '');
      const problems = checkLesson(l, { exam, terms });
      if (!problems.length) continue;
      const structural = problems.filter((p) => /under the \d+c floor|over the \d+c ceiling|section heading|content is empty/.test(p));
      if (structural.length === 1 && /over the \d+c ceiling/.test(structural[0])) {
        onlyLong += 1;
        longList.push({ file: f, title: l.title, len: content.length });
      } else if (structural.length) {
        needsRewrite += 1;
      } else {
        other += 1;
      }
    }
  }
}
console.log(`lessons that are only too long (a trim will do): ${onlyLong}`);
console.log(`lessons that need a real rewrite: ${needsRewrite}`);
console.log(`lessons that only need terms/tasks: ${other}`);
console.log('\nthe longest:');
longList.sort((a, b) => b.len - a.len);
for (const l of longList.slice(0, 8)) console.log(`  ${String(l.len).padStart(6)}c  ${l.file.replace('.json','')} > ${l.title.slice(0, 50)}`);
