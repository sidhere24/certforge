// Record the catalogue order in the seed files, so a rebuild keeps it.
//
// WHY
//   /courses is ordered by courses.position. The live database's positions were
//   curated across months of additions, so a rebuild that numbers courses by
//   file name shows the catalogue in a different order. Order is part of what
//   the site serves, so it belongs in the seed like the title does.
//
// WHAT IT WRITES
//   One integer, `position`, in each seed course file, copied from the live
//   database. It is placed directly after `slug` so the head of a course file
//   reads exam, slug, position, source, title.
//
// SAFETY
//   - Dry run unless --apply.
//   - A seed course with no live row is reported and left alone.
//   - A second --apply run changes nothing.
//
// Usage:
//   node tools/backport-course-order.mjs            # dry run
//   node tools/backport-course-order.mjs --apply
import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

const APPLY = process.argv.includes('--apply');
const DIR = path.join('seed', 'courses');
const db = new DatabaseSync(process.env.LMS_DB_PATH || path.resolve('data', 'lms.db'), { readOnly: true });
const live = new Map(db.prepare('SELECT slug, position FROM courses').all().map((r) => [r.slug, r.position]));

// Keep the head of the file readable instead of appending the field after
// `modules`, which is where object mutation would put it.
const ORDER = ['exam', 'slug', 'position', 'published', 'source', 'title', 'summary', 'description', 'modules'];

let changed = 0;
const unknown = [];
for (const f of fs.readdirSync(DIR).filter((x) => x.endsWith('.json')).sort()) {
  const file = path.join(DIR, f);
  const bank = JSON.parse(fs.readFileSync(file, 'utf8'));
  const slug = bank.slug || path.basename(f, '.json');
  if (!live.has(slug)) { unknown.push(slug); continue; }
  const position = live.get(slug);
  if (bank.position === position) continue;

  const next = {};
  for (const k of ORDER) if (Object.hasOwn(bank, k) && k !== 'position') next[k] = bank[k];
  next.position = position;
  for (const k of Object.keys(bank)) if (!Object.hasOwn(next, k)) next[k] = bank[k];

  changed += 1;
  if (!APPLY) { console.log(`  ${slug}: ${bank.position ?? '(none)'} -> ${position}`); continue; }
  fs.writeFileSync(file, JSON.stringify(next, null, 2) + '\n', 'utf8');
}

if (unknown.length) console.log(`no live row for: ${unknown.join(', ')}`);
if (!APPLY) {
  console.log(`\n${changed} file(s) would change. Dry run; re-run with --apply.`);
} else {
  console.log(`\n${changed} file(s) updated.`);
}
db.close();
