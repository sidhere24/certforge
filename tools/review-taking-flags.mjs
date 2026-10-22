// Review the flagged research: the numbers a page does not carry.
//
// The flag is coarse - a number in prose is often a date, a year or a count
// that the page states in a form the reader cannot see. This looks at the
// flags in detail, groups them by what kind of number they are, and shows
// the ones that are not obviously dates.
//
//   node tools/review-taking-flags.mjs
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';

const out = execFileSync(process.execPath, ['C:/CertForge/tools/verify-taking.mjs'], {
  encoding: 'utf8', maxBuffer: 32 * 1024 * 1024,
});

const lines = out.split('\n');
const flagged = [];
for (const line of lines) {
  const m = /^\s{2}(\S+)\s+these numbers are not on the pages it cites: (.+)$/.exec(line);
  if (m) flagged.push({ exam: m[1], numbers: m[2].split(',').map((s) => s.trim()) });
}

console.log(`${flagged.length} examinations flagged\n`);

// The kinds of number: a year, a count of questions, a time, a score.
const isYear = (n) => /^(19|20)\d{2}$/.test(n);
const groups = { year: 0, other: [] };
for (const f of flagged) {
  const years = f.numbers.filter(isYear);
  const rest = f.numbers.filter((n) => !isYear(n));
  if (rest.length) groups.other.push({ ...f, rest });
  groups.year += years.length;
}
console.log(`of the flagged numbers, ${groups.year} are years and ${groups.other.reduce((a, f) => a + f.rest.length, 0)} are something else`);
console.log(`so ${groups.other.length} examinations carry a number the pages do not show.\n`);

for (const f of groups.other.slice(0, 40)) {
  const contract = JSON.parse(fs.readFileSync('C:/CertForge/seed/raw/EXAM_CONTRACTS.json', 'utf8'))[f.exam];
  const taking = Object.entries(contract.taking || {}).filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join('\n');
  const hits = [];
  for (const n of f.rest) {
    for (const [k, v] of Object.entries(contract.taking || {})) {
      if (String(v).includes(n)) hits.push(`${k} (${n})`);
    }
  }
  console.log(`${f.exam}: ${f.rest.join(', ')}  in ${hits.slice(0, 3).join(', ')}`);
}
