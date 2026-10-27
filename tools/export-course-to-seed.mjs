// Write a seed course file from the database, so the course can be rebuilt.
//
// WHY
//   A full `seed/build-seed.js --force` reproduces 147 of the 154 courses. The
//   seven that exist only as database rows are the AWS-ANS bank (12 questions)
//   and six signpost/notice courses (AZ-500 and the five CCIE disciplines).
//   Nothing in `seed/courses` described them, so a rebuild silently dropped
//   them and every inbound link to those pages died.
//
// WHAT IT WRITES
//   The same shape as the hand-written course files the builder already reads:
//   { exam, slug, source, title, summary, description, published?, modules },
//   modules -> lessons -> questions, plus lesson tasks, lab, video and doc
//   links. Question source is not copied per item because the importer sets it
//   from the course-level `source`; copying it would claim a provenance the
//   builder discards.
//
// SAFETY
//   - Dry run unless --apply.
//   - A slug that already has a seed file is never overwritten: the tool
//     reports it and stops. Hand-written content wins.
//   - The file is checked before it is written: 2+ options per question, the
//     keyed answer inside the option range, multi-answer sets valid, and the
//     per-option reason count either empty or equal to the option count.
//   - `published: 0` is written for a hidden course, and `seed/build-seed.js`
//     honours it, so a rebuild cannot publish a course that was taken down.
//
// Usage:
//   node tools/export-course-to-seed.mjs <slug> [<slug> ...]           # dry run
//   node tools/export-course-to-seed.mjs <slug> [<slug> ...] --apply
import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

const APPLY = process.argv.includes('--apply');
const slugs = process.argv.slice(2).filter((a) => !a.startsWith('--'));
if (!slugs.length) {
  console.error('usage: node tools/export-course-to-seed.mjs <slug> [<slug> ...] [--apply]');
  process.exit(2);
}

const DB_PATH = process.env.LMS_DB_PATH || path.resolve('data', 'lms.db');
const DIR = path.join('seed', 'courses');
const db = new DatabaseSync(DB_PATH, { readOnly: true });

const json = (s, fallback) => {
  try { return JSON.parse(s); } catch { return fallback; }
};

function buildCourse(slug) {
  const c = db.prepare('SELECT * FROM courses WHERE slug = ?').get(slug);
  if (!c) throw new Error(`no course with slug "${slug}" in ${DB_PATH}`);

  const sources = db.prepare(`
    SELECT DISTINCT q.source
      FROM questions q JOIN lessons l ON l.id = q.lesson_id
      JOIN modules m ON m.id = l.module_id
     WHERE m.course_id = ? AND q.source IS NOT NULL AND TRIM(q.source) <> ''
  `).all(c.id).map((r) => r.source);
  const source = sources.length === 1 ? sources[0] : 'authored';

  const modules = db.prepare('SELECT id, title, summary, position FROM modules WHERE course_id = ? ORDER BY position, id').all(c.id);
  const bank = {
    exam: c.exam_id || null,
    slug: c.slug,
    source,
    title: c.title,
    summary: c.summary || '',
    description: c.description || '',
    ...(c.published ? {} : { published: 0 }),
    modules: [],
  };

  const problems = [];
  let qTotal = 0;

  for (const mod of modules) {
    const lessons = [];
    const modLessons = db.prepare('SELECT * FROM lessons WHERE module_id = ? ORDER BY position, id').all(mod.id);
    for (const [li, l] of modLessons.entries()) {
      const tasks = db.prepare('SELECT text FROM lesson_tasks WHERE lesson_id = ? ORDER BY position, id').all(l.id).map((t) => t.text);
      const lab = db.prepare('SELECT title, shell_type, arch_flow, code, output FROM lesson_labs WHERE lesson_id = ? ORDER BY id LIMIT 1').get(l.id);
      const interview = json(l.interview, []);

      const questions = [];
      const rows = db.prepare('SELECT * FROM questions WHERE lesson_id = ? ORDER BY position, id').all(l.id);
      for (const q of rows) {
        const where = `${slug} / ${l.title}`;
        const options = json(q.options, []);
        const reasons = json(q.option_reasons, []);
        const set = json(q.correct_indices, []).filter((n) => Number.isInteger(n));
        if (!Array.isArray(options) || options.length < 2) problems.push(`${where}: ${options.length} option(s)`);
        if (!Number.isInteger(q.correct_index) || q.correct_index < 0 || q.correct_index >= options.length) {
          problems.push(`${where}: keyed answer ${q.correct_index} outside 0..${options.length - 1}`);
        }
        if (set.some((n) => n < 0 || n >= options.length)) problems.push(`${where}: multi-answer index outside the option range`);
        if (Array.isArray(reasons) && reasons.length && reasons.length !== options.length) {
          problems.push(`${where}: ${reasons.length} reasons for ${options.length} options`);
        }
        const item = {
          prompt: q.prompt,
          options,
          correct: q.correct_index,
          ...(set.length > 1 ? { correctIndices: set } : {}),
          difficulty: q.difficulty,
          explanation: q.explanation || '',
        };
        if (Array.isArray(reasons) && reasons.length) item.optionReasons = reasons;
        if (q.source) item.source = q.source;
        questions.push(item);
      }
      qTotal += questions.length;

      const lesson = {
        title: l.title,
        ...(l.position === li + 1 ? {} : { position: l.position }),
        overview: l.overview || '',
        content: l.content || '',
        ...(l.video_url ? { video_url: l.video_url } : {}),
        ...(l.doc_url ? { doc_url: l.doc_url } : {}),
        ...(l.doc_label ? { doc_label: l.doc_label } : {}),
        ...(l.est_minutes === null || l.est_minutes === undefined ? {} : { est_minutes: l.est_minutes }),
        tasks,
        ...(lab ? {
          lab: {
            title: lab.title || '',
            shell_type: lab.shell_type || null,
            arch_flow: json(lab.arch_flow, []),
            code: lab.code || null,
            output: lab.output || null,
          },
        } : {}),
        questions,
        ...(l.source_key ? { source_key: l.source_key } : {}),
        ...(Array.isArray(interview) && interview.length ? { interview } : {}),
      };
      lessons.push(lesson);
    }
    bank.modules.push({
      title: mod.title,
      summary: mod.summary || '',
      // Written only when it differs from the file order, so ordinary exports
      // stay uncluttered; the importer honours it either way.
      ...(mod.position === bank.modules.length + 1 ? {} : { position: mod.position }),
      lessons,
    });
  }

  return { bank, qTotal, problems };
}

let written = 0;
for (const slug of slugs) {
  const file = path.join(DIR, `${slug}.json`);
  if (fs.existsSync(file)) {
    console.log(`skip ${slug}: ${file} already exists (hand-written content wins)`);
    continue;
  }
  const { bank, qTotal, problems } = buildCourse(slug);
  console.log(`\n${slug}: ${bank.modules.length} module(s), ${bank.modules.reduce((n, m) => n + m.lessons.length, 0)} lesson(s), ${qTotal} question(s)`
    + `${bank.published === 0 ? ', published: 0' : ''}`);
  if (problems.length) {
    console.log(`  REFUSED: ${problems.length} structural problem(s)`);
    for (const p of problems.slice(0, 10)) console.log(`    ${p}`);
    continue;
  }
  if (!APPLY) {
    console.log(`  dry run: would write ${file} (${JSON.stringify(bank).length} bytes)`);
    continue;
  }
  fs.writeFileSync(file, JSON.stringify(bank, null, 2) + '\n', 'utf8');
  console.log(`  wrote ${file}`);
  written += 1;
}

db.close();
console.log(APPLY ? `\n${written} file(s) written.` : '\nDry run. Re-run with --apply to write the seed files.');
