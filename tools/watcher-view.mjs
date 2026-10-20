// The watcher's own view of the queue: which exams does it still consider
// unbuilt?
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const COURSES = path.join(ROOT, 'seed', 'courses');

function questionCount(slug) {
  const f = path.join(COURSES, `${slug}.json`);
  const alt = fs.existsSync(f) ? null : fs.readdirSync(COURSES)
    .filter((x) => x.endsWith('.json'))
    .find((x) => {
      try { return JSON.parse(fs.readFileSync(path.join(COURSES, x), 'utf8')).slug === slug; } catch { return false; }
    });
  const file = alt ? path.join(COURSES, alt) : f;
  if (!fs.existsSync(file)) return 0;
  try {
    const j = JSON.parse(fs.readFileSync(file, 'utf8'));
    let n = 0;
    for (const m of j.modules || []) for (const le of m.lessons || []) n += (le.questions || []).length;
    return n;
  } catch { return -1; }
}

const q = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'content-queue.json'), 'utf8'));
const all = (q.queue || []).concat(q._held || []);
const unbuilt = [];
for (const e of all) {
  // A retired exam is never built - it has a successor, and the successor's
  // course carries the preparation. The registry spells that "status":
  // "retired", so both spellings are honoured here.
  if (e.sharedWith || e.retired || e.status === 'retired') continue;
  const n = questionCount(e.slug);
  if (n < 150) unbuilt.push(`${e.code} (${n}) slug=${e.slug}`);
}
console.log(`queue: ${all.length} | the watcher sees ${unbuilt.length} unbuilt:`);
for (const u of unbuilt) console.log('  ' + u);
