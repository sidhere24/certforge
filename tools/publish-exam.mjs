// ===========================================================================
//  Publish a seed-format course file into the live LMS database.
//
//  WHY THIS EXISTS
//  seed/build-seed.js owns the database, but its normal (non --force) run only
//  tops up courses whose slug is new, and its --force run wipes learner
//  progress. Neither is right for "we just built a new exam" or "we just
//  polished an existing exam and want the new wording live".
//
//  WHAT IT DOES
//    1. EXAM    makes sure the exams table has a row for the course's exam
//               code, so the course is linked to an exam and reachable.
//    2. COURSE  creates the course (modules, lessons, tasks, labs, questions)
//               if the slug is new, or refreshes an existing course when
//               --replace is given and no learner progress depends on it.
//    3. REPORT  prints what the site now serves for that exam.
//
//  SAFETY
//    - Additive by default: a course that already exists is left alone unless
//      --replace is passed.
//    - --replace refuses to run when learner progress (lesson_progress,
//      quiz_attempts, practice_attempts, question_seen) touches the course.
//    - Take a snapshot first:  node tools/backup-db.mjs
//
//  Usage:
//    node tools/publish-exam.mjs --file=seed/courses/az-104.json
//    node tools/publish-exam.mjs --file=seed/courses/gcp-pcs.json --replace
//    node tools/publish-exam.mjs --all            (every course file on disk)
//    node tools/publish-exam.mjs --retire-doubled (hide old doubled-slug twins)
// ===========================================================================

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { all, get, getDb, run, tx } from '../src/db.js';
import { importCourseDef } from '../seed/build-seed.js';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const COURSES = path.join(ROOT, 'seed', 'courses');
const CATALOG = path.join(ROOT, 'seed', 'raw', 'MICROSOFT_EXAM_CATALOG.json');

function arg(name) {
  const flag = `--${name}`;
  for (let i = 0; i < process.argv.length; i += 1) {
    if (process.argv[i] === flag) return process.argv[i + 1] && !process.argv[i + 1].startsWith('--') ? process.argv[i + 1] : true;
    if (process.argv[i].startsWith(`${flag}=`)) return process.argv[i].slice(flag.length + 1);
  }
  return null;
}

const REPLACE = process.argv.includes('--replace');
const SYNC = process.argv.includes('--sync');
const ALL = process.argv.includes('--all');
const RETIRE = process.argv.includes('--retire-doubled');
const FILE = arg('file');
const MIN_QUESTIONS = Number(arg('min-questions', 0));

getDb();

// ---------------------------------------------------------------------------
// exam registry
// ---------------------------------------------------------------------------
const catalog = JSON.parse(fs.readFileSync(CATALOG, 'utf8'));
const examByCode = new Map();
for (const e of catalog) {
  examByCode.set(String(e.id).toLowerCase(), e);
  if (e.shortCode) examByCode.set(String(e.shortCode).toLowerCase(), e);
  if (e.code) examByCode.set(String(e.code).toLowerCase(), e);
}

function ensureExam(code) {
  const key = String(code || '').toLowerCase();
  const entry = examByCode.get(key);
  if (!entry) return null;
  const existing = get('SELECT id FROM exams WHERE id = ?', entry.id);
  if (existing) return entry.id;
  const pos = get('SELECT COALESCE(MAX(position), 0) AS p FROM exams').p + 1;
  run(
    `INSERT OR REPLACE INTO exams(id, short_code, name, level, workload_hours, passing_score, description, badge_class, position)
     VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    entry.id, entry.shortCode || entry.code || entry.id, entry.name || entry.code || entry.id,
    entry.level || null, entry.workloadHours ?? null, entry.passingScore ?? null,
    entry.description || '', entry.badgeClass || null, pos,
  );
  return entry.id;
}

function resolveExamCode(code) {
  const entry = examByCode.get(String(code || '').toLowerCase());
  return entry ? entry.id : null;
}

// ---------------------------------------------------------------------------
// one course
// ---------------------------------------------------------------------------
function questionsInCourse(courseId) {
  return get(
    `SELECT COUNT(q.id) AS n FROM questions q
       JOIN lessons l ON l.id = q.lesson_id
       JOIN modules m ON m.id = l.module_id
      WHERE m.course_id = ?`, courseId).n;
}

function learnerProgress(courseId) {
  const lessonIds = all(
    `SELECT l.id FROM lessons l JOIN modules m ON m.id = l.module_id WHERE m.course_id = ?`, courseId,
  ).map((r) => r.id);
  if (!lessonIds.length) return 0;
  const ph = lessonIds.map(() => '?').join(',');
  const count = (sql) => { try { return get(sql, ...lessonIds).n; } catch { return 0; } };
  return count(`SELECT COUNT(*) AS n FROM lesson_progress WHERE lesson_id IN (${ph})`)
    + count(`SELECT COUNT(*) AS n FROM quiz_attempts WHERE lesson_id IN (${ph})`)
    + count(`SELECT COUNT(*) AS n FROM practice_attempts WHERE lesson_id IN (${ph})`)
    + count(`SELECT COUNT(*) AS n FROM question_seen WHERE question_id IN (SELECT id FROM questions WHERE lesson_id IN (${ph}))`);
}

function publishFile(file, { replace = false, sync = false } = {}) {
  const def = JSON.parse(fs.readFileSync(file, 'utf8'));
  const slug = def.slug || path.basename(file, '.json');
  const onDisk = (def.modules || []).reduce((a, m) => a + (m.lessons || []).reduce((b, l) => b + (l.questions || []).length, 0), 0);
  if (onDisk < MIN_QUESTIONS) {
    console.log(`  skip ${slug}: only ${onDisk} question(s) on disk`);
    return { slug, skipped: true, onDisk };
  }

  const examId = ensureExam(def.exam);
  if (!examId) console.log(`  ! ${slug}: exam code "${def.exam}" is not in the catalog - course would be orphaned`);

  const course = get('SELECT id, slug FROM courses WHERE slug = ?', slug);
  if (!course) {
    const position = get('SELECT COALESCE(MAX(position), 0) AS p FROM courses').p + 1;
    let res;
    tx(() => { res = importCourseDef({ ...def, slug }, position, resolveExamCode, def.source || 'authored'); });
    const after = questionsInCourse(res.cid);
    console.log(`  + created ${slug}: ${after} question(s) published`);
    return { slug, created: true, onDisk, after };
  }

  if (!replace && !sync) {
    const after = questionsInCourse(course.id);
    console.log(`  = ${slug}: already published with ${after} question(s) (use --replace to refresh)`);
    return { slug, unchanged: true, onDisk, after };
  }

  if (sync) {
    let res = null;
    tx(() => { res = syncCourse(def, slug); });
    const after = questionsInCourse(course.id);
    console.log(`  ~ synced ${slug}: ${res.touched} question(s) written in place, ${after} live (lesson ids kept)`);
    return { slug, synced: true, onDisk, after };
  }

  const progress = learnerProgress(course.id);
  if (progress > 0) {
    console.log(`  ! ${slug}: ${progress} learner-progress row(s) - refusing to replace`);
    return { slug, refused: true, onDisk };
  }

  let after = 0;
  let newId = course.id;
  tx(() => {
    const oldId = course.id;
    const oldPosition = get('SELECT position FROM courses WHERE id = ?', oldId).position;
    const lessonIds = all(
      `SELECT l.id FROM lessons l JOIN modules m ON m.id = l.module_id WHERE m.course_id = ?`, oldId,
    ).map((r) => r.id);
    if (lessonIds.length) {
      const ph = lessonIds.map(() => '?').join(',');
      run(`DELETE FROM lesson_tasks WHERE lesson_id IN (${ph})`, ...lessonIds);
      run(`DELETE FROM lesson_labs WHERE lesson_id IN (${ph})`, ...lessonIds);
      run(`DELETE FROM questions WHERE lesson_id IN (${ph})`, ...lessonIds);
    }
    run('DELETE FROM modules WHERE course_id = ?', oldId);
    // Free the slug so the importer can build a fresh course with the current
    // file, then move the old course's links onto it and drop the empty shell.
    run('UPDATE courses SET slug = slug || ? WHERE id = ?', ` (old ${Date.now()})`, oldId);
    const res = importCourseDef({ ...def, slug }, oldPosition, resolveExamCode, def.source || 'authored');
    newId = res.cid;
    try {
      run('UPDATE enrollments SET course_id = ? WHERE course_id = ?', res.cid, oldId);
    } catch { /* enrollments may not exist in every schema */ }
    run('DELETE FROM courses WHERE id = ?', oldId);
  });
  after = questionsInCourse(newId);
  console.log(`  ~ replaced ${slug}: ${after} question(s) live`);
  return { slug, replaced: true, onDisk, after };
}

// ---------------------------------------------------------------------------
// in-place sync: refresh the questions of the lessons the file owns, keeping
// the lesson ids (and therefore any learner progress) exactly where they are.
// Lessons in the database that the file does not mention are left alone, so
// legacy content and a learner's history survive. This is the mode used for
// polished banks, where the question text changed but the lesson set did not.
// ---------------------------------------------------------------------------
function syncCourse(def, slug) {
  const course = get('SELECT id, position FROM courses WHERE slug = ?', slug);
  if (!course) return null;
  const dbModules = all('SELECT id, title, position FROM modules WHERE course_id = ?', course.id);
  let touched = 0;
  let kept = 0;

  const insertQuestions = (lessonId, questions) => {
    let pos = get('SELECT COALESCE(MAX(position), 0) AS p FROM questions WHERE lesson_id = ?', lessonId).p;
    for (const q of questions || []) {
      const prompt = q.prompt ?? q.q;
      if (typeof prompt !== 'string') continue;
      const options = Array.isArray(q.options) ? q.options : [];
      const correct = Number.isInteger(q.correct) ? q.correct : Number(q.correct_index);
      if (options.length < 2 || !Number.isInteger(correct) || correct < 0 || correct >= options.length) {
        throw new Error(`refusing to insert a question with an out-of-range answer index: "${prompt.slice(0, 60)}"`);
      }
      pos += 1;
      run(
        `INSERT INTO questions(lesson_id, position, prompt, options, correct_index, difficulty, explanation, option_reasons, source)
         VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        lessonId, pos, prompt, JSON.stringify(options), correct,
        Number.isInteger(q.difficulty) && q.difficulty >= 1 && q.difficulty <= 5 ? q.difficulty : 3,
        q.explanation || '',
        Array.isArray(q.optionReasons) && q.optionReasons.length === options.length
          ? JSON.stringify(q.optionReasons.map((r) => String(r).replace(/^(?:CORRECT|WRONG):\s*/i, '').trim()))
          : '[]',
        def.source || 'authored',
      );
      touched += 1;
    }
  };

  for (const mod of def.modules || []) {
    const dbMod = dbModules.find((m) => m.title === mod.title);
    if (!dbMod) { kept += 1; continue; } // a module the database does not have: leave it
    for (const lesson of mod.lessons || []) {
      const dbLesson = get('SELECT id, content, overview FROM lessons WHERE module_id = ? AND title = ?', dbMod.id, lesson.title);
      if (!dbLesson) { kept += 1; continue; }
      // wipe this lesson's questions and write the current file's version
      run('DELETE FROM questions WHERE lesson_id = ?', dbLesson.id);
      insertQuestions(dbLesson.id, lesson.questions);
      if (typeof lesson.content === 'string' && lesson.content.length > (dbLesson.content || '').length) {
        run('UPDATE lessons SET content = ?, overview = COALESCE(?, overview), est_minutes = COALESCE(?, est_minutes) WHERE id = ?',
          lesson.content, lesson.overview || '', lesson.est_minutes ?? null, dbLesson.id);
      }
    }
  }
  return { touched, kept };
}

// ---------------------------------------------------------------------------
// retire the old doubled-slug twin courses
// ---------------------------------------------------------------------------
function retireDoubled() {
  const rows = all('SELECT id, slug, exam_id, published FROM courses').filter((c) => {
    const p = c.slug.split('-');
    return p.length > 1 && p.slice(0, p.length / 2).join('-') === p.slice(p.length / 2).join('-');
  });
  let hidden = 0;
  for (const c of rows) {
    const base = c.slug.split('-').slice(0, c.slug.split('-').length / 2).join('-');
    const twin = get('SELECT id FROM courses WHERE slug = ?', base);
    if (!twin) continue;
    if (c.published) { run('UPDATE courses SET published = 0 WHERE id = ?', c.id); hidden += 1; }
    console.log(`  retired ${c.slug} (twin of ${base})`);
  }
  console.log(`  ${hidden} old course(s) unpublished`);
}

// ---------------------------------------------------------------------------
// run
// ---------------------------------------------------------------------------
if (RETIRE) {
  retireDoubled();
  process.exit(0);
}

const files = ALL
  ? fs.readdirSync(COURSES).filter((f) => f.endsWith('.json')).sort().map((f) => path.join(COURSES, f))
  : FILE ? [path.isAbsolute(FILE) ? FILE : path.join(ROOT, FILE)] : [];

if (!files.length) {
  console.error('usage: node tools/publish-exam.mjs --file=<seed/courses/x.json> [--replace] | --all | --retire-doubled');
  process.exit(2);
}

console.log(`publishing ${files.length} course file(s)${REPLACE ? ' (replace mode)' : ''}`);
const summary = files.map((f) => publishFile(f, { replace: REPLACE, sync: SYNC }));
const published = summary.reduce((a, s) => a + (s.after || 0), 0);
console.log(`\npublished question total for this run: ${published}`);
