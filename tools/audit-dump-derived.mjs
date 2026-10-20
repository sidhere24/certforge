import fs from 'node:fs';
import path from 'node:path';

const COURSES = path.join(process.cwd(), 'seed', 'courses');
const files = fs.readdirSync(COURSES).filter((f) => f.endsWith('.json') && !f.includes('.baseline.') && !f.includes('.pristine.')).sort();
const dump = [];
const clean = [];
for (const f of files) {
  const j = JSON.parse(fs.readFileSync(path.join(COURSES, f), 'utf8'));
  const src = String(j.source || '');
  const n = (j.modules || []).flatMap((m) => (m.lessons || []).flatMap((l) => l.questions || [])).length;
  const line = `${f.replace('.json', '').padEnd(34)} ${String(n).padStart(4)}Q  ${src.slice(0, 90)}`;
  // A source that names an import, a dump or somebody else's document is a
// bank that was copied rather than written. The pattern has to catch the
// shapes this library has actually used - "az104-pdf-import",
// "az500-study-guide-import" - and not just the word "dump".
if (/dump|import|stud(y|ies)[\s-]guide[\s-]import|pdf[\s-]question|real exam|copied|extracted/i.test(src)) dump.push(line);
  else clean.push(line);
}
console.log(`BANKS THAT DECLARE A DUMP OR IMPORTED SOURCE (${dump.length}):`);
for (const d of dump) console.log('  ' + d);
console.log(`\nBANKS WITH NO SUCH DECLARATION (${clean.length}):`);
for (const c of clean.slice(0, 60)) console.log('  ' + c);
