// How many lessons fail for each reason, and how much work each fix is.
import fs from 'node:fs';
import path from 'node:path';
import { checkLesson, termsFor, LIMITS } from './check-teaching-content.mjs';

const ROOT = process.cwd();
const COURSES = path.join(ROOT, 'seed', 'courses');
const termsFile = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'key-terms.json'), 'utf8'));

const buckets = {
  empty: [], tooShort: [], tooLong: [], noHeadings: [], undefinedTerms: [],
  brokenTasks: [], longTasks: [], noTasks: [], leaks: [], overview: [],
};
let total = 0;
for (const f of fs.readdirSync(COURSES).filter((x) => x.endsWith('.json') && !x.includes('.baseline.') && !x.includes('.pristine.')).sort()) {
  const j = JSON.parse(fs.readFileSync(path.join(COURSES, f), 'utf8'));
  const terms = termsFor(String(j.exam || '').toUpperCase(), termsFile);
  for (const m of j.modules || []) {
    for (const l of m.lessons || []) {
      total += 1;
      const problems = checkLesson(l, { exam: String(j.exam || '').toUpperCase(), terms });
      const push = (bucket, p) => buckets[bucket].push({ file: f, lesson: l.title, p });
      for (const p of problems) {
        if (/content is empty/.test(p)) push('empty', p);
        else if (/under the \d+c floor/.test(p)) push('tooShort', p);
        else if (/over the \d+c ceiling/.test(p)) push('tooLong', p);
        else if (/section heading/.test(p)) push('noHeadings', p);
        else if (/without defining it/.test(p)) push('undefinedTerms', p);
        else if (/literal string "\[object Object\]"/.test(p)) push('brokenTasks', p);
        else if (/checklist item is \d+c long/.test(p)) push('longTasks', p);
        else if (/checklist is empty/.test(p)) push('noTasks', p);
        else if (/leaks an answer/.test(p)) push('leaks', p);
        else push('overview', p);
      }
    }
  }
}

console.log(`lessons: ${total}\n`);
for (const [k, v] of Object.entries(buckets)) {
  const lessons = new Set(v.map((x) => `${x.file}::${x.lesson}`));
  console.log(`  ${k.padEnd(16)} ${String(v.length).padStart(4)} issue(s) across ${lessons.size} lesson(s)`);
}

// The three work packages, cheapest safe edit first.
const need = {
  'A - full rewrite (empty / too short / no headings)':
    new Set([...buckets.empty, ...buckets.tooShort, ...buckets.noHeadings].map((x) => `${x.file}::${x.lesson}`)),
  'B - key-terms injection (undefined terms only)':
    new Set(buckets.undefinedTerms.map((x) => `${x.file}::${x.lesson}`)),
  'C - checklist repair (broken / long / missing)':
    new Set([...buckets.brokenTasks, ...buckets.longTasks, ...buckets.noTasks].map((x) => `${x.file}::${x.lesson}`)),
};
console.log('\nwork packages:');
for (const [k, v] of Object.entries(need)) console.log(`  ${k.padEnd(52)} ${v.size} lesson(s)`);

// How many lessons need nothing at all?
const all = new Set();
for (const v of Object.values(buckets)) for (const x of v) all.add(`${x.file}::${x.lesson}`);
console.log(`\nlessons needing no work: ${total - all.size}`);
