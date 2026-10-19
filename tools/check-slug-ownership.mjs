import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

const ROOT = process.cwd();
const COURSES = path.join(ROOT, 'seed', 'courses');
const db = new DatabaseSync(path.join(ROOT, 'data', 'lms.db'));

const files = fs.readdirSync(COURSES).filter((f) => f.endsWith('.json') && !f.includes('.baseline.') && !f.includes('.pristine.'));
const slugOwner = new Map();
for (const f of files) {
  const j = JSON.parse(fs.readFileSync(path.join(COURSES, f), 'utf8'));
  const slug = j.slug || path.basename(f, '.json');
  if (slugOwner.has(slug)) console.log(`SLUG CLASH: "${slug}" is used by both ${slugOwner.get(slug)} and ${f}`);
  slugOwner.set(slug, f);
}

console.log('\n--- file name vs the slug inside it ---');
for (const f of files) {
  const j = JSON.parse(fs.readFileSync(path.join(COURSES, f), 'utf8'));
  const slug = j.slug || path.basename(f, '.json');
  const name = path.basename(f, '.json');
  if (slug !== name) console.log(`  ${f}  ->  slug "${slug}"  exam ${j.exam}`);
}

console.log('\n--- published courses whose file has a different exam code ---');
for (const c of db.prepare('SELECT id, slug, exam_id, published FROM courses WHERE published = 1 ORDER BY slug').all()) {
  const f = slugOwner.get(c.slug);
  if (!f) { console.log(`  ${c.slug.padEnd(46)} exam ${String(c.exam_id).padEnd(10)} NO FILE`); continue; }
  const j = JSON.parse(fs.readFileSync(path.join(COURSES, f), 'utf8'));
  if (String(j.exam) !== String(c.exam_id)) {
    console.log(`  ${c.slug.padEnd(46)} db exam ${String(c.exam_id).padEnd(10)} file ${f} exam ${j.exam}  <-- MISMATCH`);
  }
}
db.close();
