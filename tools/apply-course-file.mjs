// ===========================================================================
//  Apply a seed-format course file to an existing course.
//
//  WHY THIS EXISTS: seed/build-seed.js only ever adds whole courses whose slug
//  is new (see topUp() in seed/build-seed.js). Nothing in the repo could add
//  lessons or questions to a course that already exists, so content produced for
//  an existing exam - by tools/generate-content.mjs, or handed over from another
//  agent - was merged into seed/courses/<exam>.json and then silently skipped on
//  import. That is the gap this tool closes.
//
//  WHAT IT DOES, in two independent steps:
//    1. FILE  merges a seed-format course definition into the matching
//       seed/courses/*.json, keeping the merged file valid. Only questions that
//       are genuinely new are added, and they are rebalanced first so the answer
//       positions stay spread (a bank where option 1 is always right teaches
//       nothing). The questions already in the file are never touched.
//    2. DB    (--db) applies the same new modules, lessons, tasks and questions
//       to the live database. Additive only: it never updates or deletes an
//       existing question, and never rewrites a learner's progress.
//
//  Usage:
//      node tools/apply-course-file.mjs --file=incoming/gemini/sc-300.incoming.json
//          dry run: says exactly what would change, writes nothing
//      ... --write
//          merges into seed/courses/<slug>.json
//      ... --write --db
//          merges the file AND applies the new content to the database
//      ... --db --update-content
//          also refresh a lesson's text when the incoming text is longer
//      ... --source=ai-gemini
//          question source tag (default: the file's own "source" field)
//
//  Every step is idempotent: running it twice adds nothing the second time.
// ===========================================================================

import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

import { all, get, getDb, run, tx } from '../src/db.js';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const COURSES_DIR = path.join(ROOT, 'seed', 'courses');

function arg(name, fallback = null) {
  const flag = `--${name}`;
  for (let i = 0; i < process.argv.length; i += 1) {
    if (process.argv[i] === flag) {
      const next = process.argv[i + 1];
      return next && !next.startsWith('--') ? next : true;
    }
    if (process.argv[i].startsWith(`${flag}=`)) return process.argv[i].slice(flag.length + 1);
  }
  return fallback;
}

const FILE_ARG = arg('file');
const WRITE = process.argv.includes('--write');
const DB = process.argv.includes('--db');
const UPDATE_CONTENT = process.argv.includes('--update-content');
const TARGET_ARG = arg('target');

if (!FILE_ARG || FILE_ARG === true) {
  console.error('Usage: node tools/apply-course-file.mjs --file=<seed-format course json>');
  console.error('       [--target=<slug>] [--write] [--db] [--update-content] [--source=<tag>]');
  process.exit(2);
}
if (DB && !WRITE) {
  console.error('--db writes to the database, so it requires --write as well. Nothing was changed.');
  process.exit(2);
}

// ---------------------------------------------------------------------------
// Load the incoming definition
// ---------------------------------------------------------------------------
const inPath = path.isAbsolute(FILE_ARG) ? FILE_ARG : path.join(ROOT, FILE_ARG);
if (!fs.existsSync(inPath)) {
  console.error(`No such file: ${inPath}`);
  process.exit(2);
}
const incoming = JSON.parse(fs.readFileSync(inPath, 'utf8'));
if (!incoming.slug || !Array.isArray(incoming.modules)) {
  console.error(`${inPath} is not a seed-format course definition (needs "slug" and "modules").`);
  process.exit(2);
}

const targetSlug = (TARGET_ARG && TARGET_ARG !== true) ? TARGET_ARG : incoming.slug;

// Find the seed file that owns the target slug; the file name does not have to
// match the slug, so the slug in the file is the authority.
let targetPath = null;
let targetDef = null;
for (const f of fs.readdirSync(COURSES_DIR).filter((n) => n.endsWith('.json'))) {
  const p = path.join(COURSES_DIR, f);
  const def = JSON.parse(fs.readFileSync(p, 'utf8'));
  if (def.slug === targetSlug) { targetPath = p; targetDef = def; break; }
}

const SOURCE = (arg('source') && arg('source') !== true) ? String(arg('source')) : (incoming.source || 'authored');

// ---------------------------------------------------------------------------
// Merge step 1: what is genuinely new
// ---------------------------------------------------------------------------
const promptsIn = (def) => {
  const set = new Set();
  for (const mod of def.modules || []) {
    for (const lesson of mod.lessons || []) {
      for (const q of lesson.questions || []) {
        const p = q.prompt ?? q.q;
        if (typeof p === 'string') set.add(p);
      }
    }
  }
  return set;
};

// The complete bank may not be one file, but duplicate prompts inside a file are
// what validate-content.mjs refuses, so the check is done per merged file.
const knownPrompts = targetDef ? promptsIn(targetDef) : new Set();
const usedPositions = {};
if (targetDef) {
  for (const mod of targetDef.modules || []) {
    for (const lesson of mod.lessons || []) {
      for (const q of lesson.questions || []) {
        const n = Array.isArray(q.options) ? q.options.length : 4;
        const c = Number.isInteger(q.correct) ? q.correct : Number(q.correct_index);
        usedPositions[n] = usedPositions[n] || Array(n).fill(0);
        if (c >= 0 && c < n) usedPositions[n][c] += 1;
      }
    }
  }
}

// Put the answer in whichever slot the target file uses least, then move the
// other options (and their matching reasons) around it, exactly the way
// tools/rebalance-answers.mjs does. The answer text itself never changes.
function moveCorrectTo(arr, correct, target) {
  const rest = arr.filter((_, i) => i !== correct);
  const out = [];
  let r = 0;
  for (let i = 0; i < arr.length; i += 1) out.push(i === target ? arr[correct] : rest[r++]);
  return out;
}

function balancedIndex(n) {
  const counts = usedPositions[n] || (usedPositions[n] = Array(n).fill(0));
  let best = 0;
  for (let i = 1; i < n; i += 1) if (counts[i] < counts[best]) best = i;
  counts[best] += 1;
  return best;
}

function rebalance(q) {
  const options = Array.isArray(q.options) ? q.options : null;
  if (!options) return q;
  const correct = Number.isInteger(q.correct) ? q.correct : Number(q.correct_index);
  if (!Number.isInteger(correct) || correct < 0 || correct >= options.length) return q;
  const target = balancedIndex(options.length);
  if (target === correct) return q;
  const answerText = options[correct];
  const moved = moveCorrectTo(options, correct, target);
  if (moved[target] !== answerText) throw new Error(`SAFETY: answer text changed while rebalancing "${String(q.prompt).slice(0, 60)}"`);
  if (JSON.stringify([...moved].sort()) !== JSON.stringify([...options].sort())) throw new Error('SAFETY: options changed as a set');
  const out = { ...q, options: moved, correct: target };
  if (Array.isArray(q.optionReasons) && q.optionReasons.length === options.length) {
    const answerReason = q.optionReasons[correct];
    const reasons = moveCorrectTo(q.optionReasons, correct, target);
    if (reasons[target] !== answerReason) throw new Error('SAFETY: option reasons lost alignment');
    out.optionReasons = reasons;
  }
  return out;
}

const merged = targetDef
  ? JSON.parse(JSON.stringify(targetDef))
  : { exam: incoming.exam, slug: targetSlug, source: SOURCE, title: incoming.title, summary: incoming.summary || '', description: incoming.description || '', modules: [] };

const plan = { modules: [], lessons: 0, questions: 0, duplicateQuestions: 0, contentRefreshes: 0, rebalanced: 0 };

for (const mod of incoming.modules) {
  if (!mod || typeof mod.title !== 'string') continue;
  let target = merged.modules.find((m) => m.title === mod.title);
  const moduleIsNew = !target;
  if (!target) {
    target = { title: mod.title, summary: mod.summary || '', lessons: [] };
    merged.modules.push(target);
  } else if (!target.summary && mod.summary) {
    target.summary = mod.summary;
  }

  for (const lesson of mod.lessons || []) {
    if (!lesson || typeof lesson.title !== 'string') continue;
    const existing = (target.lessons || []).find((l) => l.title === lesson.title);

    if (existing) {
      if (UPDATE_CONTENT && typeof lesson.content === 'string'
          && lesson.content.length > (existing.content || '').length) {
        plan.contentRefreshes += 1;
        plan.modules.push(`  ~ content  ${mod.title} > ${lesson.title} (${(existing.content || '').length} -> ${lesson.content.length} chars)`);
      }
      // Merge questions into a lesson that already exists, and pick up any task
      // the incoming lesson brings that the stored one is missing.
      const kept = [];
      for (const q of lesson.questions || []) {
        const p = q.prompt ?? q.q;
        if (typeof p !== 'string') continue;
        if (knownPrompts.has(p) || kept.some((k) => (k.prompt ?? k.q) === p)) { plan.duplicateQuestions += 1; continue; }
        knownPrompts.add(p);
        kept.push(q);
      }
      const existingTasks = Array.isArray(existing.tasks) ? existing.tasks : [];
      const newTasks = (lesson.tasks || []).filter((t) => typeof t === 'string' && !existingTasks.includes(t));
      if (newTasks.length) {
        existing.tasks = [...existingTasks, ...newTasks];
        plan.modules.push(`  + ${newTasks.length} task(s) into existing lesson ${mod.title} > ${lesson.title}`);
      }
      if (UPDATE_CONTENT && typeof lesson.content === 'string'
          && lesson.content.length > (existing.content || '').length) {
        existing.content = lesson.content;
      }
      if (UPDATE_CONTENT && lesson.overview && lesson.overview.length > (existing.overview || '').length) {
        existing.overview = lesson.overview;
      }
      if (kept.length) {
        plan.questions += kept.length;
        plan.modules.push(`  + ${kept.length} question(s) into existing lesson ${mod.title} > ${lesson.title}`);
        existing.questions = [...(existing.questions || []), ...kept.map(rebalance)];
      }
      continue;
    }

    const kept = [];
    for (const q of lesson.questions || []) {
      const p = q.prompt ?? q.q;
      if (typeof p !== 'string') continue;
      if (knownPrompts.has(p)) { plan.duplicateQuestions += 1; continue; }
      knownPrompts.add(p);
      kept.push(q);
    }
    if (!kept.length) continue;
    const balanced = kept.map(rebalance);
    plan.rebalanced += balanced.filter((q, i) => (q.correct ?? q.correct_index) !== (kept[i].correct ?? kept[i].correct_index)).length;
    target.lessons.push({ ...lesson, questions: balanced });
    plan.lessons += 1;
    plan.questions += balanced.length;
    plan.modules.push(`  + lesson   ${mod.title} > ${lesson.title} (${balanced.length} questions)`);
  }
  if (moduleIsNew && target.lessons.length) plan.modules.push(`  + module   ${mod.title}`);
}

// ---------------------------------------------------------------------------
// Report the file-side plan
// ---------------------------------------------------------------------------
console.log(`\napply-course-file: ${path.relative(ROOT, inPath)}`);
console.log(`  target course : ${targetSlug}`);
console.log(`  seed file     : ${targetPath ? path.relative(ROOT, targetPath) : '(none - a new file would be created)'}`);
console.log(`  question tag  : ${SOURCE}`);
console.log(`\n== file changes ${WRITE ? '' : '(dry run)'} ==`);
console.log(plan.modules.length ? plan.modules.join('\n') : '  nothing to add - the file already contains all of this');
console.log(`\n  ${plan.lessons} new lesson(s), ${plan.questions} new question(s), `
  + `${plan.duplicateQuestions} question(s) already in ${targetDef ? 'the file' : 'the bank'}, skipped, ${plan.contentRefreshes} content refresh(es), `
  + `${plan.rebalanced} answer position(s) rebalanced`);

if (!WRITE) {
  console.log('\nDRY RUN - nothing written. Add --write to merge the file, --write --db to also update the database.\n');
  process.exit(0);
}

// ---------------------------------------------------------------------------
// Write the merged seed file, then validate it before touching the database
// ---------------------------------------------------------------------------
if (targetPath) {
  fs.writeFileSync(targetPath, `${JSON.stringify(merged, null, 2)}\n`, 'utf8');
  console.log(`\nwrote ${path.relative(ROOT, targetPath)}`);
} else {
  // A brand-new course file belongs to seed/build-seed.js, which is the tool
  // that inserts new courses. Refusing keeps one owner per job.
  console.error(`\nNo seed file owns slug "${targetSlug}". Nothing to merge into.`);
  console.error('Use seed/build-seed.js to create a new course instead.');
  process.exit(3);
}

{
  const check = spawnSync(process.execPath, [path.join(ROOT, 'tools', 'validate-content.mjs'), path.relative(ROOT, targetPath)], { cwd: ROOT, encoding: 'utf8' });
  const out = `${check.stdout || ''}${check.stderr || ''}`;
  const tail = out.split('\n').filter((l) => /Result|blocking|FAIL/i.test(l)).slice(0, 6).join('\n');
  if (tail) console.log(tail);
  if (check.status !== 0) {
    console.error('\nvalidate-content.mjs reported blocking problems in the merged file. The database was NOT touched.');
    process.exit(4);
  }
}

if (!DB) {
  console.log('\nFile merged. Re-run with --db to apply it to the database.\n');
  process.exit(0);
}

// ---------------------------------------------------------------------------
// Apply to the database, additively
// ---------------------------------------------------------------------------
getDb();
const course = get('SELECT id, slug, title FROM courses WHERE slug = ?', targetSlug);
if (!course) {
  console.error(`\nCourse "${targetSlug}" is not in the database. Run seed/build-seed.js first.`);
  process.exit(5);
}

const dbPlan = { modules: 0, lessons: 0, tasks: 0, questions: 0, contentUpdated: 0, skipped: 0 };
const courseQuestions = all(
  `SELECT q.id FROM questions q
     JOIN lessons l ON l.id = q.lesson_id
     JOIN modules m ON m.id = l.module_id
    WHERE m.course_id = ?`, course.id);
const dbPrompts = new Set(all(
  `SELECT q.prompt FROM questions q
     JOIN lessons l ON l.id = q.lesson_id
     JOIN modules m ON m.id = l.module_id
    WHERE m.course_id = ?`, course.id).map((r) => r.prompt));

tx(() => {
  let modulePosition = get('SELECT COALESCE(MAX(position), 0) AS p FROM modules WHERE course_id = ?', course.id).p;
  for (const mod of merged.modules) {
    let dbModule = get('SELECT id FROM modules WHERE course_id = ? AND title = ?', course.id, mod.title);
    if (!dbModule) {
      modulePosition += 1;
      const info = run('INSERT INTO modules(course_id, position, title, summary) VALUES(?, ?, ?, ?)',
        course.id, modulePosition, mod.title, mod.summary || '');
      dbModule = { id: Number(info.lastInsertRowid) };
      dbPlan.modules += 1;
    }
    let lessonPosition = get('SELECT COALESCE(MAX(position), 0) AS p FROM lessons WHERE module_id = ?', dbModule.id).p;
    for (const lesson of mod.lessons || []) {
      let dbLesson = get('SELECT id, content FROM lessons WHERE module_id = ? AND title = ?', dbModule.id, lesson.title);
      if (dbLesson) {
        // A lesson that changed in the file still gets its new tasks and, with
        // --update-content, its longer text. Its questions are handled below.
        const haveTasks = new Set(all('SELECT text FROM lesson_tasks WHERE lesson_id = ?', dbLesson.id).map((r) => r.text));
        const taskPosition = get('SELECT COALESCE(MAX(position), 0) AS p FROM lesson_tasks WHERE lesson_id = ?', dbLesson.id).p;
        let ti = taskPosition;
        for (const text of lesson.tasks || []) {
          if (typeof text !== 'string' || haveTasks.has(text)) continue;
          ti += 1;
          run('INSERT INTO lesson_tasks(lesson_id, position, text) VALUES(?, ?, ?)', dbLesson.id, ti, text);
          dbPlan.tasks += 1;
        }
      }
      if (!dbLesson) {
        lessonPosition += 1;
        const info = run(
          `INSERT INTO lessons(module_id, source_key, position, title, overview, content, video_url, video_title, video_channel, video_duration, doc_url, doc_label, est_minutes, interview)
           VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          dbModule.id, lesson.source_key || null, lessonPosition, lesson.title,
          lesson.overview || '', lesson.content || '',
          lesson.video_url || lesson.video?.url || null,
          lesson.video_title || lesson.video?.title || null,
          lesson.video_channel || lesson.video?.channel || null,
          lesson.video_duration ?? lesson.video?.duration ?? null,
          lesson.doc_url || null, lesson.doc_label || null,
          lesson.est_minutes ?? null, JSON.stringify(Array.isArray(lesson.interview) ? lesson.interview : []),
        );
        dbLesson = { id: Number(info.lastInsertRowid), content: lesson.content || '' };
        dbPlan.lessons += 1;
        for (const [ti, text] of (lesson.tasks || []).entries()) {
          run('INSERT INTO lesson_tasks(lesson_id, position, text) VALUES(?, ?, ?)', dbLesson.id, ti + 1, text);
          dbPlan.tasks += 1;
        }
      } else if (UPDATE_CONTENT && typeof lesson.content === 'string'
          && lesson.content.length > (dbLesson.content || '').length) {
        run('UPDATE lessons SET content = ?, overview = ?, est_minutes = COALESCE(?, est_minutes) WHERE id = ?',
          lesson.content, lesson.overview || '', lesson.est_minutes ?? null, dbLesson.id);
        dbPlan.contentUpdated += 1;
      }

      let questionPosition = get('SELECT COALESCE(MAX(position), 0) AS p FROM questions WHERE lesson_id = ?', dbLesson.id).p;
      for (const q of lesson.questions || []) {
        const prompt = q.prompt ?? q.q;
        if (typeof prompt !== 'string') continue;
        if (dbPrompts.has(prompt)) { dbPlan.skipped += 1; continue; }
        const options = Array.isArray(q.options) ? q.options : [];
        const correct = Number.isInteger(q.correct) ? q.correct : Number(q.correct_index);
        if (options.length < 2 || !Number.isInteger(correct) || correct < 0 || correct >= options.length) {
          throw new Error(`refusing to insert a question with an out-of-range answer index: "${prompt.slice(0, 60)}"`);
        }
        const reasons = Array.isArray(q.optionReasons) && q.optionReasons.length === options.length
          // The review screen frames each reason under its own heading ("Why A is
          // correct" / "Why the other options are wrong"), so the stored text must
          // be plain prose. Strip EVERY label word - an earlier version stripped
          // only CORRECT/WRONG, which left distractors prefixed "Incorrect:" while
          // the answer kept none, and a learner could spot the key without thinking.
          ? JSON.stringify(q.optionReasons.map((r) => String(r)
            .replace(/^(?:correct|incorrect|right|wrong|true|false)\s*[:.\-–—]\s*/i, '').trim()))
          : '[]';
        // A multiple-response item ("select TWO") carries the whole set of
        // correct options; correct_index stays the first of them. Without
        // this, the item is published as a single-select question with the
        // second answer silently dropped.
        let correctSet = [];
        if (Array.isArray(q.correctIndices) && q.correctIndices.length > 1) {
          correctSet = q.correctIndices.map(Number)
            .filter((n) => Number.isInteger(n) && n >= 0 && n < options.length);
        }
        const correctIndex = correctSet.length ? correctSet[0] : correct;
        questionPosition += 1;
        run(
          `INSERT INTO questions(lesson_id, position, prompt, options, correct_index, correct_indices, difficulty, explanation, option_reasons, source)
           VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          dbLesson.id, questionPosition, prompt, JSON.stringify(options),
          // A multiple-response item ("select TWO") carries the whole set of
          // correct options; correct_index stays the first of them.
          correctIndex, JSON.stringify(correctSet),
          Number.isInteger(q.difficulty) ? q.difficulty : 3,
          q.explanation || '', reasons, SOURCE,
        );
        dbPrompts.add(prompt);
        dbPlan.questions += 1;
      }
    }
  }
});

console.log('\n== database changes ==');
console.log(`  modules ${dbPlan.modules} | lessons ${dbPlan.lessons} | tasks ${dbPlan.tasks} | questions ${dbPlan.questions}`);
console.log(`  lesson texts refreshed ${dbPlan.contentUpdated} | questions already present, skipped ${dbPlan.skipped}`);
const after = get(
  `SELECT (SELECT COUNT(*) FROM questions q JOIN lessons l ON l.id = q.lesson_id JOIN modules m ON m.id = l.module_id WHERE m.course_id = ?) AS questions,
          (SELECT COUNT(*) FROM lessons l JOIN modules m ON m.id = l.module_id WHERE m.course_id = ?) AS lessons`,
  course.id, course.id);
console.log(`  "${course.title}" now holds ${after.lessons} lesson(s) and ${after.questions} question(s)\n`);
void courseQuestions;
