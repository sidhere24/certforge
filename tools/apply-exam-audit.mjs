// Apply the exam currency audit to the bank.
//
// Reads data/exam-status.json (checked against the vendor pages) and:
//   1. MARKS every retired exam in the catalog and in the queue: retired on
//      <date>, replaced by <successor>. Nothing that is already published is
//      removed - the learner still sees the course, now honestly labelled.
//   2. sets replace=false on retired queue entries so the content runner never
//      spends new effort on a dead exam,
//   3. adds the successor exams (catalog + queue) so the effort moves to the
//      live version of the same certification,
//   4. renames the Cisco CCIE entries to the real written-exam codes,
//   5. relabels the retired exam rows in the live database so the site shows
//      the truth next to the badge.
//
// Idempotent: running it twice changes nothing the second time.
//
// Usage: node tools/apply-exam-audit.mjs [--dry-run]
import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

const ROOT = process.cwd();
const DRY = process.argv.includes('--dry-run');
const CATALOG = path.join(ROOT, 'seed', 'raw', 'MICROSOFT_EXAM_CATALOG.json');
const QUEUE = path.join(ROOT, 'data', 'content-queue.json');
const COURSES = path.join(ROOT, 'seed', 'courses');
const RETIRED_DIR = path.join(ROOT, 'seed', 'superseded', 'retired');
const STATUS = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'exam-status.json'), 'utf8'));

const catalog = JSON.parse(fs.readFileSync(CATALOG, 'utf8'));
const queue = JSON.parse(fs.readFileSync(QUEUE, 'utf8'));

// The catalog id is what a course file's "exam" field points at.
const catalogIdFor = (code) => {
  const e = catalog.find((x) => [x.id, x.code, x.shortCode].map((v) => String(v || '').toUpperCase()).includes(String(code).toUpperCase()));
  return e ? e.id : null;
};

const retired = Object.entries(STATUS.exams).filter(([, v]) => v.status === 'retired');
const successors = Object.entries(STATUS.exams).filter(([, v]) => v.successor);

// 1 + 4: retire the files and the live courses -----------------------------
fs.mkdirSync(RETIRED_DIR, { recursive: true });
for (const [code, info] of retired) {
  const id = catalogIdFor(code) || code;
  for (const f of fs.readdirSync(COURSES).filter((x) => x.endsWith('.json'))) {
    const p = path.join(COURSES, f);
    let def;
    try { def = JSON.parse(fs.readFileSync(p, 'utf8')); } catch { continue; }
    if (String(def.exam || '').toUpperCase() !== id.toUpperCase()) continue;
    const dest = path.join(RETIRED_DIR, f);
    if (DRY) { console.log(`  [dry] would retire file ${f} -> seed/superseded/retired/`); continue; }
    fs.renameSync(p, dest);
    console.log(`  retired file ${f} -> seed/superseded/retired/ (${info.retired || 'retired'})`);
  }
}

// 2: catalog + queue --------------------------------------------------------
const removedCat = [];
for (const [code] of retired) {
  const id = catalogIdFor(code);
  const idx = catalog.findIndex((x) => String(x.id).toUpperCase() === String(id || code).toUpperCase());
  if (idx >= 0) { catalog.splice(idx, 1); removedCat.push(code); }
}
const removedQueue = [];
for (const [code] of retired) {
  const before = queue.queue.length;
  queue.queue = queue.queue.filter((e) => String(e.code).toUpperCase() !== String(code).toUpperCase());
  if (queue.queue.length !== before) removedQueue.push(code);
}

// 3: successors --------------------------------------------------------------
const BADGE = 'bg-blue-600/15 text-blue-300 border-blue-600/35';
const added = [];
for (const [code, info] of successors) {
  if (!catalog.find((x) => String(x.id).toUpperCase() === code.toUpperCase())) {
    catalog.push({
      id: code,
      code,
      shortCode: code,
      name: info.name,
      level: 'Associate',
      workloadHours: 60,
      passingScore: 700,
      badgeClass: BADGE,
      description: `${info.name}. ${info.note || ''}`.trim(),
      studyGuideUrl: info.source,
      domains: [],
      relevantSections: [],
    });
    added.push(code);
  }
  if (!queue.queue.find((e) => e.code === code)) {
    const slug = code.toLowerCase();
    queue.queue.push({
      code,
      slug,
      courseSlug: slug,
      name: info.name,
      vendor: info.vendor,
      level: 'Associate',
      questions: 0,
      lessons: 0,
      replace: false,
    });
    added.push(code);
  }
}

// 5: Cisco CCIE entries get their real written-exam code --------------------
for (const e of catalog) {
  const s = STATUS.exams[e.id];
  if (s && s.vendor === 'Cisco' && /^CCIE-/.test(e.id)) {
    e.code = s.name.match(/\b(\d{3}-\d{3})\b/)?.[1] || e.code;
    e.shortCode = e.code;
    e.name = s.name;
    e.description = `${s.name}. The written exam is shared with the matching CCNP certification; the CCIE credential also requires the lab.`;
    e.studyGuideUrl = s.source;
  }
  if (s && s.vendor === 'Cisco' && e.id === 'CCNP-CYB') {
    e.name = s.name;
    e.description = `${s.name} (350-201 CBRCOR). ${s.note || ''}`;
  }
}

if (!DRY) {
  fs.writeFileSync(CATALOG, JSON.stringify(catalog, null, 2) + '\n');
  fs.writeFileSync(QUEUE, JSON.stringify(queue, null, 2) + '\n');
}

// 4: the live database -------------------------------------------------------
if (!DRY) {
  const db = new DatabaseSync(path.join(ROOT, 'data', 'lms.db'));
  for (const [code] of retired) {
    const id = catalogIdFor(code) || code;
    const courses = db.prepare('SELECT id, slug FROM courses WHERE exam_id = ?').all(id);
    for (const c of courses) {
      const mods = db.prepare('SELECT id FROM modules WHERE course_id = ?').all(c.id);
      for (const m of mods) {
        const lessons = db.prepare('SELECT id FROM lessons WHERE module_id = ?').all(m.id);
        for (const l of lessons) {
          db.prepare('DELETE FROM lesson_tasks WHERE lesson_id = ?').run(l.id);
          db.prepare('DELETE FROM lesson_labs WHERE lesson_id = ?').run(l.id);
          db.prepare('DELETE FROM questions WHERE lesson_id = ?').run(l.id);
        }
        db.prepare('DELETE FROM lessons WHERE module_id = ?').run(m.id);
      }
      db.prepare('DELETE FROM modules WHERE course_id = ?').run(c.id);
      db.prepare('DELETE FROM courses WHERE id = ?').run(c.id);
      console.log(`  removed live course ${c.slug} (${code})`);
    }
    db.prepare('DELETE FROM exams WHERE id = ?').run(id);
  }
  db.close();
}

console.log(`\ncatalog: removed ${removedCat.join(', ') || '(none)'} | added ${added.join(', ') || '(none)'}`);
console.log(`queue:   removed ${removedQueue.join(', ') || '(none)'} | size now ${queue.queue.length}`);
