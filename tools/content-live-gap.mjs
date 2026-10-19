// Which lessons still fail, and does it matter?
//
// A lesson in an unpublished course is not on the site. It still needs
// fixing before that course is published, but it is not what a learner sees
// today.
import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { checkLesson, termsFor } from './check-teaching-content.mjs';

const ROOT = process.cwd();
const COURSES = path.join(ROOT, 'seed', 'courses');
const db = new DatabaseSync(path.join(ROOT, 'data', 'lms.db'));
const published = new Set(db.prepare('SELECT slug FROM courses WHERE published = 1').all().map((r) => r.slug));
const termsFile = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'key-terms.json'), 'utf8'));

const buckets = { live: { rewrite: [], terms: [], tasks: [] }, hidden: { rewrite: [], terms: [], tasks: [] } };
for (const f of fs.readdirSync(COURSES).filter((x) => x.endsWith('.json') && !x.includes('.baseline.') && !x.includes('.pristine.')).sort()) {
  const j = JSON.parse(fs.readFileSync(path.join(COURSES, f), 'utf8'));
  const exam = String(j.exam || '').toUpperCase();
  const terms = termsFor(exam, termsFile);
  const where = published.has(j.slug) ? 'live' : 'hidden';
  for (const m of j.modules || []) {
    for (const l of m.lessons || []) {
      const problems = checkLesson(l, { exam, terms });
      if (problems.some((p) => /under the \d+c floor|over the \d+c ceiling|section heading|content is empty/.test(p))) {
        buckets[where].rewrite.push(`${f.replace('.json', '')} > ${l.title.slice(0, 44)}`);
      }
      if (problems.some((p) => /without defining it/.test(p))) {
        buckets[where].terms.push(`${f.replace('.json', '')} > ${l.title.slice(0, 44)}`);
      }
      if (problems.some((p) => /checklist|overview/.test(p))) {
        buckets[where].tasks.push(`${f.replace('.json', '')} > ${l.title.slice(0, 44)}`);
      }
    }
  }
}

console.log(`ON THE SITE (published courses)`);
console.log(`  lessons needing a rewrite : ${buckets.live.rewrite.length}`);
console.log(`  lessons missing a term   : ${buckets.live.terms.length}`);
console.log(`  lessons with a bad list  : ${buckets.live.tasks.length}`);
console.log(`\nNOT ON THE SITE (unpublished)`);
console.log(`  lessons needing a rewrite : ${buckets.hidden.rewrite.length}`);
console.log(`  lessons missing a term   : ${buckets.hidden.terms.length}`);
console.log(`  lessons with a bad list  : ${buckets.hidden.tasks.length}`);
if (process.argv[2] === '-v') {
  for (const k of ['rewrite', 'terms', 'tasks']) {
    console.log(`\nlive ${k}:`);
    for (const x of buckets.live[k].slice(0, 20)) console.log('  ' + x);
  }
}
db.close();
