// Is every domain of every exam covered in proportion to its weight?
//
// The exam's domains are the vendor's own, and the vendor says what share of
// the marks each one carries. A practice set that gives 40% of its questions
// to a domain worth 15% of the exam is not a rehearsal: the learner spends
// their revision time where the marks are not.
//
// Usage: node tools/audit-domain-coverage.mjs [--min=8] [--verbose]
import { all } from '../src/db.js';

const arg = (n, d) => {
  const f = `--${n}`;
  const i = process.argv.indexOf(f);
  if (i >= 0) return process.argv[i + 1] && !process.argv[i + 1].startsWith('--') ? process.argv[i + 1] : true;
  const j = process.argv.findIndex((a) => a.startsWith(`${f}=`));
  return j >= 0 ? process.argv[j].slice(f.length + 1) : d;
};
const MIN = Number(arg('min', 8));
const VERBOSE = process.argv.includes('--verbose');

// The questions of each exam, and the domain each belongs to.
const exams = all(`SELECT id, short_code, vendor FROM exams ORDER BY vendor, short_code`);
const rows = [];

for (const exam of exams) {
  const domains = all('SELECT label, weight, sections FROM exam_domains WHERE exam_id = ? ORDER BY position', exam.id);
  if (!domains.length) continue;
  const questions = all(
    `SELECT q.id, l.source_key FROM questions q
       JOIN lessons l ON l.id = q.lesson_id
       JOIN modules m ON m.id = l.module_id
       JOIN courses c ON c.id = m.course_id
      WHERE c.exam_id = ? AND c.published = 1`, exam.id);
  if (!questions.length) continue;

  const perDomain = new Map();
  for (const d of domains) {
    perDomain.set(d.label, { label: d.label, weight: d.weight, count: 0, sections: new Set(JSON.parse(d.sections || '[]')) });
  }
  for (const q of questions) {
    for (const d of perDomain.values()) {
      if (d.sections.has(q.source_key)) { d.count += 1; break; }
    }
  }
  const total = questions.length;
  const gaps = [];
  for (const d of perDomain.values()) {
    const m = /(\d{1,2})\s*(?:[-–—]\s*(\d{1,2}))?\s*%/.exec(String(d.weight || ''));
    const want = m ? (Number(m[1]) + (m[2] ? Number(m[2]) : Number(m[1]))) / 2 / 100 : null;
    const have = d.count / total;
    if (d.count < MIN) {
      gaps.push({ ...d, kind: 'thin', detail: `${d.count} question(s) for a domain worth ${d.weight || 'an unknown share'}` });
    } else if (want && Math.abs(have - want) > 0.1) {
      gaps.push({
        ...d,
        kind: have < want ? 'under' : 'over',
        detail: `the domain is worth ${d.weight} of the exam; the bank gives it ${Math.round(have * 100)}% of its questions`,
      });
    }
  }
  if (gaps.length) rows.push({ exam, total, gaps });
}

rows.sort((a, b) => b.gaps.length - a.gaps.length);
console.log(`${rows.length} exam(s) have a domain that is thin or out of proportion:\n`);
for (const r of rows) {
  console.log(`${String(r.exam.short_code).padEnd(12)} ${r.total} questions`);
  for (const g of r.gaps) console.log(`   ${g.kind.padEnd(6)} ${g.detail} - ${g.label}`);
  if (VERBOSE) console.log('');
}
const thin = rows.reduce((n, r) => n + r.gaps.filter((g) => g.kind === 'thin').length, 0);
console.log(`\n${thin} domain(s) have fewer than ${MIN} questions; ${rows.reduce((n, r) => n + r.gaps.length, 0)} in total need attention.`);
