// Copy lesson prose from a seed course file into the live database.
//
// WHY THIS EXISTS
//   Quizzes and lesson prose live in different places. tools/sync-seed-to-db.mjs
//   reconciles questions; nothing reconciled a corrected paragraph in a lesson's
//   `content`, `overview` or `est_minutes`. A prose fix therefore stayed in seed
//   and the learner kept reading the old text.
//
// WHAT IT DOES
//   For one course file, and only for lessons named on the command line, it
//   copies `content`, `overview` and `est_minutes` from seed into the matching
//   lesson row. Matching is exact on module title and lesson title, so a renamed
//   lesson is reported, not guessed.
//
//   Lesson tasks are a separate table (lesson_tasks) and are deliberately not
//   touched here: this tool publishes prose, not checklists.
//
// SAFETY
//   - Questions are never read or written. Progress, answers and quiz history
//     are untouched.
//   - At least one --lesson filter is required. Without one the tool refuses to
//     run, so a whole course cannot be republished by accident.
//   - Every changed lesson is printed with old and new character counts before
//     anything is written, and --apply is required to write.
//   - Idempotent: a second run reports zero updates.
//
// Usage:
//   node tools/sync-lesson-prose.mjs --file=seed/courses/prince2-prac.json \
//        --lesson="1.1 Business justification, learning from experience and defined roles, applied"
//   node tools/sync-lesson-prose.mjs --file=... --lesson="..." --apply
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DatabaseSync } from 'node:sqlite';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const DB_PATH = process.env.LMS_DB_PATH || path.join(ROOT, 'data', 'lms.db');
const APPLY = process.argv.includes('--apply');

const fileArg = (process.argv.find((a) => a.startsWith('--file=')) || '').slice('--file='.length);
const wanted = process.argv
  .filter((a) => a.startsWith('--lesson='))
  .map((a) => a.slice('--lesson='.length).trim())
  .filter(Boolean);

if (!fileArg) {
  console.error('Usage: node tools/sync-lesson-prose.mjs --file=<seed/courses/x.json> --lesson="<exact lesson title>" [--apply]');
  process.exit(2);
}
if (!wanted.length) {
  console.error('Refusing to run without at least one --lesson filter.');
  console.error('This tool publishes prose, and a whole-course run would overwrite lessons nobody reviewed.');
  process.exit(2);
}

const seedPath = path.isAbsolute(fileArg) ? fileArg : path.join(ROOT, fileArg);
const bank = JSON.parse(fs.readFileSync(seedPath, 'utf8'));
const slug = bank.slug;
if (!slug) {
  console.error(`No slug in ${fileArg}`);
  process.exit(2);
}

const db = new DatabaseSync(DB_PATH);
const findLesson = db.prepare(`
  SELECT l.id, l.content, l.overview, l.est_minutes
    FROM lessons l
    JOIN modules m ON m.id = l.module_id
    JOIN courses c ON c.id = m.course_id
   WHERE c.slug = ? AND m.title = ? AND l.title = ?
`);
const update = db.prepare(`
  UPDATE lessons
     SET content = ?, overview = ?, est_minutes = ?
   WHERE id = ?
`);

const plan = [];
const missing = [];
for (const mod of bank.modules || []) {
  for (const lesson of mod.lessons || []) {
    if (!wanted.includes(String(lesson.title).trim())) continue;
    const row = findLesson.get(slug, mod.title, lesson.title);
    if (!row) { missing.push({ module: mod.title, lesson: lesson.title }); continue; }
    const next = {
      content: lesson.content ?? null,
      overview: lesson.overview ?? null,
      est_minutes: lesson.est_minutes ?? null,
    };
    const changed =
      String(row.content ?? '') !== String(next.content ?? '') ||
      String(row.overview ?? '') !== String(next.overview ?? '') ||
      Number(row.est_minutes ?? 0) !== Number(next.est_minutes ?? 0);
    plan.push({ id: row.id, module: mod.title, lesson: lesson.title, row, next, changed });
  }
}

const matchedTitles = new Set(plan.map((p) => String(p.lesson).trim()));
for (const title of wanted) {
  if (!matchedTitles.has(title) && !missing.some((m) => m.lesson === title)) {
    missing.push({ module: '(not in seed)', lesson: title });
  }
}

console.log(`course: ${slug}`);
console.log(`lessons named: ${wanted.length}`);
for (const p of plan) {
  const before = String(p.row.content ?? '').length;
  const after = String(p.next.content ?? '').length;
  console.log(
    `  ${p.changed ? 'UPDATE' : 'same  '}  id ${String(p.id).padStart(4)}  ${before} -> ${after} chars  ${p.lesson}`,
  );
}
for (const m of missing) console.log(`  MISSING  ${m.module} > ${m.lesson}`);

const changed = plan.filter((p) => p.changed);
console.log(`\nlessons to update: ${changed.length}`);

if (!APPLY) {
  console.log('Dry run. Re-run with --apply to write the lesson prose.');
  db.close();
  process.exit(0);
}
if (!changed.length) {
  console.log('Nothing to write.');
  db.close();
  process.exit(0);
}

db.exec('BEGIN');
try {
  for (const p of changed) {
    update.run(p.next.content, p.next.overview, p.next.est_minutes, p.id);
  }
  db.exec('COMMIT');
} catch (error) {
  db.exec('ROLLBACK');
  throw error;
} finally {
  db.close();
}
console.log(`updated ${changed.length} lesson(s). Questions were not touched.`);
