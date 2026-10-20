// A definition that carries a clause belonging to a DIFFERENT term.
//
// The reviewer of the live page found this in SC-300 1.2:
//
//   single sign-on - A feature that lets users sign in once and access
//   multiple applications without entering credentials again, RATHER THAN
//   MANAGING GROUP MEMBERSHIP AUTOMATICALLY.
//
// The second half is the dynamic group's definition. It happens when the
// writer reuses a phrase, and it misleads the learner.
//
// This finds that shape anywhere in the library: a definition whose
// "rather than ..." clause restates another definition in the same list.
//
// Usage: node tools/check-definition-leaks.mjs [--file=seed/courses/x.json]
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const COURSES = path.join(ROOT, 'seed', 'courses');
const fileArg = process.argv.find((a) => a.startsWith('--file='));

const files = fileArg
  ? [fileArg.split('=')[1].replace(/^seed\/courses\//, '')]
  : fs.readdirSync(COURSES).filter((f) => f.endsWith('.json') && !f.includes('.baseline.') && !f.includes('.pristine.')).sort();

const stop = new Set(['the', 'a', 'an', 'and', 'or', 'of', 'to', 'in', 'for', 'with', 'by', 'is', 'are', 'as', 'on', 'it', 'its', 'that', 'this', 'not', 'manually', 'each', 'other', 'than', 'rather', 'instead', 'automatically', 'directly', 'separately', 'them', 'their', 'itself', 'used', 'using', 'one', 'any', 'all', 'both', 'same', 'different', 'another', 'such', 'most', 'more', 'less', 'only', 'also', 'then', 'so', 'if', 'when', 'while', 'because', 'without', 'within', 'from', 'into', 'over', 'under', 'up', 'down', 'out', 'about', 'across', 'after', 'before', 'between', 'through', 'during', 'per']);

function keywords(s) {
  return String(s).toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length > 3 && !stop.has(w));
}

let leaks = 0;
const rows = [];
for (const f of files) {
  const p = path.join(COURSES, f);
  if (!fs.existsSync(p)) continue;
  const j = JSON.parse(fs.readFileSync(p, 'utf8'));
  for (const m of j.modules || []) {
    for (const l of m.lessons || []) {
      const content = String(l.content || '');
      const section = content.match(/##\s*key terms[\s\S]*?(?=\n##\s|\n*$)/i);
      if (!section) continue;
      const defs = [];
      for (const line of section[0].split('\n')) {
        const mm = line.match(/^\s*\d+\.\s*\*\*(.+?)\*\*\s*[-–—:]\s*(.+)$/);
        if (mm) defs.push({ term: mm[1].trim(), def: mm[2].trim() });
      }
      for (const d of defs) {
        const m2 = d.def.match(/,\s*rather than\s+(.+)$/i);
        if (!m2) continue;
        const clause = keywords(m2[1]);
        if (!clause.length) continue;
        for (const other of defs) {
          if (other.term === d.term) continue;
          const otherWords = new Set(keywords(other.def));
          const shared = clause.filter((w) => otherWords.has(w));
          // A clause that repeats most of another definition is a leak.
          if (shared.length >= 3 && shared.length >= clause.length * 0.6) {
            leaks += 1;
            rows.push(`${f.replace('.json', '')} > ${l.title.slice(0, 40)}\n     "${d.term}" repeats the definition of "${other.term}"`);
            break;
          }
        }
      }
    }
  }
}

for (const r of rows) console.log('  ' + r);
console.log(`\ndefinition leaks found: ${leaks}`);
