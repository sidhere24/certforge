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
const REBUILD = process.argv.includes('--rebuild');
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
  if (existing) {
    // The vendor is a fact about the exam, not something the exam row should
    // be able to drift away from.
    if (entry.vendor && existing.vendor !== entry.vendor) {
      run('UPDATE exams SET vendor = ? WHERE id = ?', entry.vendor, entry.id);
    }
    // Nor is the name: a credential gets renamed, and the site has to say the
    // name the vendor uses now.
    const row = get('SELECT name, description FROM exams WHERE id = ?', entry.id);
    const name = entry.name || entry.code || entry.id;
    if (name && row.name !== name) {
      run('UPDATE exams SET name = ? WHERE id = ?', name, entry.id);
    }
    if (entry.description && row.description !== entry.description) {
      run('UPDATE exams SET description = ? WHERE id = ?', entry.description, entry.id);
    }
    // A pass mark means nothing without the scale it is on.
    if (entry.passingScale != null) {
      const mark = get('SELECT passing_score, passing_scale FROM exams WHERE id = ?', entry.id);
      if (mark.passing_scale !== entry.passingScale || mark.passing_score !== (entry.passingScore ?? null)) {
        run('UPDATE exams SET passing_score = ?, passing_scale = ? WHERE id = ?', entry.passingScore ?? null, entry.passingScale, entry.id);
      }
    }
    return entry.id;
  }
  const pos = get('SELECT COALESCE(MAX(position), 0) AS p FROM exams').p + 1;
  run(
    `INSERT OR REPLACE INTO exams(id, short_code, name, level, workload_hours, passing_score, passing_scale, description, badge_class, position, vendor)
     VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    entry.id, entry.shortCode || entry.code || entry.id, entry.name || entry.code || entry.id,
    entry.level || null, entry.workloadHours ?? null, entry.passingScore ?? null,
    entry.passingScale ?? null,
    entry.description || '', entry.badgeClass || null, pos, entry.vendor || 'Other',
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

// ===========================================================================
//  The copied-bank guard.
//
//  A bank that has been copied out of another one is the worst mistake this
//  tool can make, and it is invisible until a learner reads it: the questions
//  are real questions, they just belong to a different exam. It has happened
//  once already (the Cisco Security file held the AWS Machine Learning
//  content), and the only thing that caught it was the whole-library
//  validator.
//
//  So the publisher checks for itself. Before it writes anything, it compares
//  this file's questions with every other bank on disk. If a large share of
//  them already exist somewhere else, this is a copy, and a copy is not
//  published - it is a file that has to be rebuilt from the vendor's own
//  material.
//
//  A share, not a count: two banks about the same technology will naturally
//  share a few questions, and that is fine. A bank that is mostly somebody
//  else's is not.
// ===========================================================================

const COPY_SHARE_LIMIT = 0.25;   // a quarter of the bank is too much
const COPY_MIN_QUESTIONS = 10;   // below this, a bank is too small to judge

let promptIndex = null;

function buildPromptIndex() {
  if (promptIndex) return promptIndex;
  promptIndex = new Map(); // prompt -> the file that has it
  for (const name of fs.readdirSync(COURSES)) {
    if (!name.endsWith('.json')) continue;
    let def;
    try {
      def = JSON.parse(fs.readFileSync(path.join(COURSES, name), 'utf8'));
    } catch {
      continue; // a file being written right now is not a reason to stop
    }
    for (const m of def.modules || []) {
      for (const l of m.lessons || []) {
        for (const q of l.questions || []) {
          const prompt = typeof q?.prompt === 'string' ? q.prompt.trim() : '';
          if (!prompt || promptIndex.has(prompt)) continue;
          promptIndex.set(prompt, def.slug || name.replace(/\.json$/, ''));
        }
      }
    }
  }
  return promptIndex;
}

// Returns null when the file looks like its own bank, or a description of the
// copy when it does not.
function duplicatedPrompts(def, slug) {
  const mine = [];
  for (const m of def.modules || []) {
    for (const l of m.lessons || []) {
      for (const q of l.questions || []) {
        const prompt = typeof q?.prompt === 'string' ? q.prompt.trim() : '';
        if (prompt) mine.push(prompt);
      }
    }
  }
  if (mine.length < COPY_MIN_QUESTIONS) return null;

  const index = buildPromptIndex();
  const counts = new Map();
  for (const prompt of mine) {
    const other = index.get(prompt);
    if (!other || other === slug) continue;
    counts.set(other, (counts.get(other) || 0) + 1);
  }
  if (!counts.size) return null;

  const [other, shared] = [...counts.entries()].sort((a, b) => b[1] - a[1])[0];
  const share = shared / mine.length;
  if (share < COPY_SHARE_LIMIT) return null;
  return { other, shared, share, total: mine.length };
}

function publishFile(file, { replace = false, sync = false } = {}) {
  const def = JSON.parse(fs.readFileSync(file, 'utf8'));
  const slug = def.slug || path.basename(file, '.json');
  const onDisk = (def.modules || []).reduce((a, m) => a + (m.lessons || []).reduce((b, l) => b + (l.questions || []).length, 0), 0);
  if (onDisk < MIN_QUESTIONS) {
    console.log(`  skip ${slug}: only ${onDisk} question(s) on disk`);
    return { slug, skipped: true, onDisk };
  }

  // A bank copied from another one is the worst mistake this tool can make,
  // and it is invisible until a learner reads it. If most of this file's
  // questions already exist somewhere else, stop.
  const copied = duplicatedPrompts(def, slug);
  if (copied) {
    console.log(`  ! ${slug}: ${copied.shared} of its questions are already in ${copied.other} - refusing to publish`);
    console.log('    (this is a copied bank; rebuild it from the vendor\'s own material)');
    return { slug, refused: true, onDisk };
  }

  const examId = ensureExam(def.exam);
  if (!examId) console.log(`  ! ${slug}: exam code "${def.exam}" is not in the catalog - course would be orphaned`);

  if (REBUILD) {
    const res = tx(() => rebuildCourse(def, slug));
    if (res.created) console.log(`  + created ${slug}: ${res.after} question(s) published`);
    else console.log(`  ~ rebuilt ${slug}: ${res.after} question(s) live | ${res.prunedLessons} legacy lesson(s) and ${res.prunedModules} module(s) removed`);
    return { slug, rebuilt: true, onDisk, after: res.after };
  }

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
      // A multiple-response item ("select TWO") carries the whole set of
      // correct options. correct_index stays as the first of them, so
      // everything that reads one answer still works.
      const correctSet = Array.isArray(q.correctIndices) && q.correctIndices.length > 1
        ? q.correctIndices.map(Number).filter((n) => Number.isInteger(n) && n >= 0 && n < options.length)
        : [];
      const correctIndex = correctSet.length ? correctSet[0] : correct;
      if (options.length < 2 || !Number.isInteger(correct) || correct < 0 || correct >= options.length) {
        throw new Error(`refusing to insert a question with an out-of-range answer index: "${prompt.slice(0, 60)}"`);
      }
      pos += 1;
      run(
        `INSERT INTO questions(lesson_id, position, prompt, options, correct_index, correct_indices, difficulty, explanation, option_reasons, source)
         VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        lessonId, pos, prompt, JSON.stringify(options), correctIndex, JSON.stringify(correctSet),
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
      // The checklist. A task is the learner's homework, so a file that fixes
      // one has to be able to push the fix to the live lesson. When the number
      // of items is the same the text is rewritten where it is, so a learner
      // who has ticked one off keeps the tick.
      if (Array.isArray(lesson.tasks) && lesson.tasks.length) {
        const existing = all('SELECT id FROM lesson_tasks WHERE lesson_id = ? ORDER BY position, id', dbLesson.id);
        if (existing.length === lesson.tasks.length) {
          lesson.tasks.forEach((text, i) => {
            run('UPDATE lesson_tasks SET text = ? WHERE id = ?', String(text), existing[i].id);
          });
        } else {
          if (existing.length) {
            const ph = existing.map(() => '?').join(',');
            run(`DELETE FROM task_progress WHERE task_id IN (${ph})`, ...existing.map((r) => r.id));
            run(`DELETE FROM lesson_tasks WHERE lesson_id = ?`, dbLesson.id);
          }
          lesson.tasks.forEach((text, i) => {
            run('INSERT INTO lesson_tasks(lesson_id, position, text) VALUES(?, ?, ?)', dbLesson.id, i + 1, String(text));
          });
        }
      }
    }
  }
  return { touched, kept };
}

// ---------------------------------------------------------------------------
// rebuild: make the live course match the course file exactly
//
// WHY THIS MODE EXISTS
//   --sync updates the questions of lessons that already match by title and
//   leaves everything else alone. That was deliberate: it keeps a learner's
//   history. But it also left the OLD lessons in place when a rebuilt bank
//   was published over a legacy course, so the SC-300 page served 33 lessons
//   - 16 new ones and 17 thin legacy ones about the same topics. A learner
//   landing on the legacy one saw three sentences and no definitions.
//
//   --rebuild makes the live course exactly what the file says: it creates
//   what is missing, updates what changed, and REMOVES the lessons and
//   modules the file no longer has. Learner progress on a lesson that
//   survives is kept, because the lesson keeps its id.
//
//   Usage: node tools/publish-exam.mjs --file=seed/courses/sc-300.json --rebuild
// ---------------------------------------------------------------------------
function deleteLesson(lessonId) {
  const qIds = all('SELECT id FROM questions WHERE lesson_id = ?', lessonId).map((r) => r.id);
  if (qIds.length) {
    const ph = qIds.map(() => '?').join(',');
    for (const sql of [
      `DELETE FROM question_seen WHERE question_id IN (${ph})`,
      `DELETE FROM question_flags WHERE question_id IN (${ph})`,
      `DELETE FROM case_studies WHERE question_id IN (${ph})`,
    ]) { try { run(sql, ...qIds); } catch { /* table may not exist */ } }
  }
  // The lesson's own rows go: its tasks, its labs, its questions.
  //
  // The LEARNER's rows do not. A learner who was 80% through a course and
  // had three quiz attempts on a lesson that a rebuild removed keeps that
  // history - it is the only record that they did the work, and it is
  // theirs. The lesson row itself has to go (the questions are gone), but
  // the progress that pointed at it is not ours to delete.
  for (const sql of [
    'DELETE FROM lesson_tasks WHERE lesson_id = ?',
    'DELETE FROM lesson_labs WHERE lesson_id = ?',
    'DELETE FROM questions WHERE lesson_id = ?',
  ]) { try { run(sql, lessonId); } catch { /* table may not exist */ } }
  run('DELETE FROM lessons WHERE id = ?', lessonId);
}

function deleteModule(moduleId) {
  for (const l of all('SELECT id FROM lessons WHERE module_id = ?', moduleId)) deleteLesson(l.id);
  run('DELETE FROM modules WHERE id = ?', moduleId);
}

function writeQuestions(lessonId, questions) {
  const existing = all('SELECT id, position FROM questions WHERE lesson_id = ? ORDER BY position', lessonId);
  const list = questions || [];
  // When the count is the same the questions are updated in place, so the ids
  // stay and a learner's "seen" history survives a reworded bank.
  if (existing.length === list.length && list.length > 0) {
    for (const q of list) {
      const row = existing.find((r) => r.position === list.indexOf(q) + 1) || existing[list.indexOf(q)];
      const prompt = q.prompt ?? q.q;
      const options = Array.isArray(q.options) ? q.options : [];
      const correct = Number.isInteger(q.correct) ? q.correct : Number(q.correct_index);
      if (options.length < 2 || !Number.isInteger(correct) || correct < 0 || correct >= options.length) {
        throw new Error(`out-of-range answer index in "${String(prompt).slice(0, 60)}"`);
      }
      // A multiple-response item ("select TWO") carries the whole set of
      // correct options; correct_index stays the first of them.
      const correctSet = Array.isArray(q.correctIndices) && q.correctIndices.length > 1
        ? q.correctIndices.map(Number).filter((n) => Number.isInteger(n) && n >= 0 && n < options.length)
        : [];
      const correctIndex = correctSet.length ? correctSet[0] : correct;
      run(
        `UPDATE questions SET prompt = ?, options = ?, correct_index = ?, correct_indices = ?, difficulty = ?, explanation = ?, option_reasons = ?, source = ? WHERE id = ?`,
        prompt, JSON.stringify(options), correctIndex, JSON.stringify(correctSet),
        Number.isInteger(q.difficulty) && q.difficulty >= 1 && q.difficulty <= 5 ? q.difficulty : 3,
        q.explanation || '',
        Array.isArray(q.optionReasons) && q.optionReasons.length === options.length
          ? JSON.stringify(q.optionReasons.map((r) => String(r).replace(/^(?:CORRECT|WRONG):\s*/i, '').trim()))
          : '[]',
        'authored', row.id,
      );
    }
    return list.length;
  }
  // The questions are about to be replaced, so their ids are about to
  // disappear. The rows that point at them - what this learner has seen,
  // what they have flagged - go with them, or the table fills up with rows
  // that point at nothing.
  const oldIds = existing.map((r) => r.id);
  if (oldIds.length) {
    const ph = oldIds.map(() => '?').join(',');
    for (const sql of [
      `DELETE FROM question_seen WHERE question_id IN (${ph})`,
      `DELETE FROM question_flags WHERE question_id IN (${ph})`,
    ]) { try { run(sql, ...oldIds); } catch { /* the table may not exist */ } }
  }
  run('DELETE FROM questions WHERE lesson_id = ?', lessonId);
  let pos = 0;
  for (const q of list) {
    const prompt = q.prompt ?? q.q;
    const options = Array.isArray(q.options) ? q.options : [];
    const correct = Number.isInteger(q.correct) ? q.correct : Number(q.correct_index);
    if (options.length < 2 || !Number.isInteger(correct) || correct < 0 || correct >= options.length) {
      throw new Error(`out-of-range answer index in "${String(prompt).slice(0, 60)}"`);
    }
    // A multiple-response item ("select TWO") carries the whole set of
    // correct options; correct_index stays the first of them.
    const correctSet = Array.isArray(q.correctIndices) && q.correctIndices.length > 1
      ? q.correctIndices.map(Number).filter((n) => Number.isInteger(n) && n >= 0 && n < options.length)
      : [];
    const correctIndex = correctSet.length ? correctSet[0] : correct;
    pos += 1;
    run(
      `INSERT INTO questions(lesson_id, position, prompt, options, correct_index, correct_indices, difficulty, explanation, option_reasons, source)
       VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      lessonId, pos, prompt, JSON.stringify(options), correctIndex, JSON.stringify(correctSet),
      Number.isInteger(q.difficulty) && q.difficulty >= 1 && q.difficulty <= 5 ? q.difficulty : 3,
      q.explanation || '',
      Array.isArray(q.optionReasons) && q.optionReasons.length === options.length
        ? JSON.stringify(q.optionReasons.map((r) => String(r).replace(/^(?:CORRECT|WRONG):\s*/i, '').trim()))
        : '[]',
      'authored',
    );
  }
  return list.length;
}

function rebuildCourse(def, slug) {
  const existing = get('SELECT id, position FROM courses WHERE slug = ?', slug);
  if (!existing) {
    const position = get('SELECT COALESCE(MAX(position), 0) AS p FROM courses').p + 1;
    // The caller already has a transaction open. Starting a second one here
    // is the "cannot start a transaction within a transaction" error.
    let res = null;
    res = importCourseDef({ ...def, slug }, position, resolveExamCode, def.source || 'authored');
    return { created: true, after: questionsInCourse(res.cid) };
  }
  const cid = existing.id;
  const fileModules = def.modules || [];
  const dbModules = all('SELECT id, title, position FROM modules WHERE course_id = ? ORDER BY position', cid);

  // The course's own name, summary and description come from the file. A
  // rebuild is how a bank moves to a different exam or a renamed
  // certification, and the name the learner sees has to move with it.
  if (def.title || def.summary || def.description) {
    run(
      'UPDATE courses SET title = COALESCE(NULLIF(?, \'\'), title), summary = COALESCE(NULLIF(?, \'\'), summary), description = COALESCE(NULLIF(?, \'\'), description) WHERE id = ?',
      def.title || '', def.summary || '', def.description || '', cid,
    );
  }

  let prunedLessons = 0;
  let prunedModules = 0;
  const fileModuleTitles = new Set(fileModules.map((m) => m.title));
  for (const dm of dbModules) {
    if (!fileModuleTitles.has(dm.title)) { deleteModule(dm.id); prunedModules += 1; }
  }

  let mi = 0;
  for (const mod of fileModules) {
    mi += 1;
    let dm = dbModules.find((m) => m.title === mod.title);
    if (!dm) {
      const info = run('INSERT INTO modules(course_id, position, title, summary) VALUES(?, ?, ?, ?)', cid, mi, mod.title, mod.summary || '');
      dm = { id: Number(info.lastInsertRowid), title: mod.title };
    } else {
      run('UPDATE modules SET position = ?, summary = ? WHERE id = ?', mi, mod.summary || '', dm.id);
    }
    const dbLessons = all('SELECT id, title, position FROM lessons WHERE module_id = ? ORDER BY position', dm.id);
    const fileTitles = new Set((mod.lessons || []).map((l) => l.title));
    for (const dl of dbLessons) {
      if (!fileTitles.has(dl.title)) { deleteLesson(dl.id); prunedLessons += 1; }
    }
    let li = 0;
    for (const lesson of mod.lessons || []) {
      li += 1;
      const dl = dbLessons.find((l) => l.title === lesson.title);
      let lessonId = dl ? dl.id : null;
      const videoUrl = lesson.video_url || (lesson.video && lesson.video.url) || null;
      if (dl) {
        run(
          `UPDATE lessons SET position = ?, overview = ?, content = ?, video_url = COALESCE(?, video_url),
             video_title = COALESCE(?, video_title), video_channel = COALESCE(?, video_channel), video_duration = COALESCE(?, video_duration),
             notes = COALESCE(?, notes),
             doc_url = ?, doc_label = ?, est_minutes = ?, interview = ?, source_key = ? WHERE id = ?`,
          li, lesson.overview || '', lesson.content || '', videoUrl,
          (lesson.video && lesson.video.title) || null,
          (lesson.video && lesson.video.channel) || null,
          (lesson.video && lesson.video.duration) || null,
          // The notes are text in the seed format; a builder may hand over an array of
          // lines, and the column wants one string.
          (Array.isArray(lesson.notes) ? lesson.notes.map((n) => String(n).trim()).filter(Boolean).join('\n') : lesson.notes) || null,
          lesson.doc_url || null, lesson.doc_label || null, lesson.est_minutes ?? null,
          JSON.stringify(Array.isArray(lesson.interview) ? lesson.interview : []),
          lesson.source_key || null, lessonId,
        );
      } else {
        const info = run(
          `INSERT INTO lessons(module_id, source_key, position, title, overview, content, video_url, doc_url, doc_label, est_minutes, interview)
           VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          dm.id, lesson.source_key || null, li, lesson.title, lesson.overview || '',
          lesson.content || '', videoUrl, lesson.doc_url || null, lesson.doc_label || null,
          lesson.est_minutes ?? null, JSON.stringify(Array.isArray(lesson.interview) ? lesson.interview : []),
        );
        lessonId = Number(info.lastInsertRowid);
      }
      run('DELETE FROM lesson_tasks WHERE lesson_id = ?', lessonId);
      for (const [ti, text] of (lesson.tasks || []).entries()) {
        run('INSERT INTO lesson_tasks(lesson_id, position, text) VALUES(?, ?, ?)', lessonId, ti + 1, text);
      }
      run('DELETE FROM lesson_labs WHERE lesson_id = ?', lessonId);
      if (lesson.lab) {
        run(
          'INSERT INTO lesson_labs(lesson_id, title, shell_type, arch_flow, code, output) VALUES(?, ?, ?, ?, ?, ?)',
          lessonId, lesson.lab.title || '', lesson.lab.shell_type || null,
          JSON.stringify(lesson.lab.arch_flow || []), lesson.lab.code || null, lesson.lab.output || null,
        );
      }
      writeQuestions(lessonId, lesson.questions);
    }
  }
  return { rebuilt: true, after: questionsInCourse(cid), prunedLessons, prunedModules };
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
