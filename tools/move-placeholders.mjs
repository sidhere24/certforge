// Move the placeholder course files out of the library.
//
// Each of these is a stub: three lessons, twelve questions, a page that
// looks like a certification track and is not one. None of them is published
// (the site does not serve them), but they sat in seed/courses, so the
// validator reported them as broken banks and the library never came out
// clean.
//
// They move to incoming/work/placeholders/ - recoverable, and out of the way.
// The build queue recreates each one properly when its exam is built.
import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

const ROOT = process.cwd();
const COURSES = path.join(ROOT, 'seed', 'courses');
const OUT = path.join(ROOT, 'incoming', 'work', 'placeholders');
const db = new DatabaseSync(path.join(ROOT, 'data', 'lms.db'));
const published = new Set(db.prepare('SELECT slug FROM courses WHERE published = 1').all().map((r) => r.slug));

let moved = 0;
for (const f of fs.readdirSync(COURSES).filter((x) => x.endsWith('.json') && !x.includes('.baseline.') && !x.includes('.pristine.')).sort()) {
  const j = JSON.parse(fs.readFileSync(path.join(COURSES, f), 'utf8'));
  if (!Array.isArray(j.modules) || !j.modules.length) continue;   // a stub already
  const q = j.modules.flatMap((m) => (m.lessons || []).flatMap((l) => l.questions || []));
  if (q.length >= 100) continue;
  if (published.has(j.slug)) continue;                              // on the site: leave it
  fs.mkdirSync(OUT, { recursive: true });
  fs.renameSync(path.join(COURSES, f), path.join(OUT, f));
  moved += 1;
  console.log(`moved ${f} (${q.length} questions, not published) -> incoming/work/placeholders/`);
}
console.log(`\n${moved} placeholder file(s) moved`);
db.close();
