// Remove a course from the library, for the two cases where that is the right
// answer.
//
//   --mode=notice  the exam is retired but people still land on the page from
//                  a search. The course keeps its place in the catalogue and
//                  its place in search, but all of the imported content goes
//                  and a single lesson says what happened and where to go
//                  instead.
//
//   --mode=delete  the course is a duplicate of another one, or the content
//                  cannot be kept. The course, its lessons and its questions
//                  are removed, and the seed file with it.
//
// Both modes are refused when learners have progress in the course, unless
// --force is passed: deleting a course under a learner's feet loses their
// history.
//
//   node tools/remove-course.mjs --slug=az-500-microsoft-azure-security-technologies --mode=notice --successor=SC-500
//   node tools/remove-course.mjs --slug=aif-c01-azure-ai-fundamentals --mode=delete

import fs from 'node:fs';
import path from 'node:path';

import { all, get, run, tx } from '../src/db.js';
import { publicBaseUrl } from '../src/mail.js';

const arg = (name, fallback = null) => {
  const flag = `--${name}`;
  const i = process.argv.indexOf(flag);
  if (i >= 0) return process.argv[i + 1] && !process.argv[i + 1].startsWith('--') ? process.argv[i + 1] : true;
  const j = process.argv.findIndex((a) => a.startsWith(`${flag}=`));
  return j >= 0 ? process.argv[j].slice(flag.length + 1) : fallback;
};

const SLUG = arg('slug');
const MODE = arg('mode', 'notice');
const SUCCESSOR = arg('successor', null);
const FORCE = process.argv.includes('--force');
const ALSO_DELETE_FILE = process.argv.includes('--delete-file');
// Why the bank is going, in one sentence the learner reads.
const REASON = arg('reason', 'The question bank that was published here has been removed: it was imported from a third-party document rather than written for this site, and a certification exam may only be sat by people who have not seen the real questions.');
// A custom opening line, when the exam is not retired but its content is
// covered elsewhere.
const NOTE = arg('note', null);

if (!SLUG) {
  console.error('usage: remove-course.mjs --slug=<slug> [--mode=notice|delete] [--successor=EXAM-ID] [--reason="..."] [--note="..."] [--delete-file] [--force]');
  process.exit(2);
}

const course = get('SELECT * FROM courses WHERE slug = ?', SLUG);
if (!course) {
  console.log(`no course with the slug ${SLUG}`);
  process.exit(1);
}

const lessonIds = all('SELECT l.id FROM lessons l JOIN modules m ON m.id = l.module_id WHERE m.course_id = ?', course.id)
  .map((r) => r.id);
const ph = lessonIds.length ? lessonIds.map(() => '?').join(',') : null;
const progress = ph
  ? ['lesson_progress', 'quiz_attempts'].reduce((n, t) => {
    try {
      return n + get(`SELECT COUNT(*) n FROM ${t} WHERE lesson_id IN (${ph})`, ...lessonIds).n;
    } catch { return n; }
  }, 0)
  : 0;

if (progress > 0 && !FORCE) {
  console.log(`refusing: ${progress} learner-progress row(s) in ${SLUG}. Pass --force if that is what you want.`);
  process.exit(1);
}

const exam = get('SELECT * FROM exams WHERE id = ?', course.exam_id);
const questions = get(
  `SELECT COUNT(*) n FROM questions q JOIN lessons l ON l.id = q.lesson_id
     JOIN modules m ON m.id = l.module_id WHERE m.course_id = ?`, course.id).n;

if (MODE === 'delete') {
  tx(() => {
    if (ph) {
      run(`DELETE FROM lesson_tasks WHERE lesson_id IN (${ph})`, ...lessonIds);
      run(`DELETE FROM lesson_labs WHERE lesson_id IN (${ph})`, ...lessonIds);
      run(`DELETE FROM questions WHERE lesson_id IN (${ph})`, ...lessonIds);
      run(`DELETE FROM question_seen WHERE question_id IN (SELECT id FROM questions WHERE lesson_id IN (${ph}))`, ...lessonIds);
    }
    run('DELETE FROM modules WHERE course_id = ?', course.id);
    run('DELETE FROM enrollments WHERE course_id = ?', course.id);
    run('DELETE FROM courses WHERE id = ?', course.id);
  });
  console.log(`deleted ${SLUG}: ${questions} question(s), ${lessonIds.length} lesson(s), ${course.id} course row gone`);

  if (ALSO_DELETE_FILE) {
    const dir = path.join(process.cwd(), 'seed', 'courses');
    for (const f of fs.readdirSync(dir)) {
      if (!f.endsWith('.json')) continue;
      const p = path.join(dir, f);
      let j;
      try { j = JSON.parse(fs.readFileSync(p, 'utf8')); } catch { continue; }
      if (j.slug === SLUG) {
        fs.unlinkSync(p);
        console.log(`removed the seed file ${f}`);
      }
    }
  }
  process.exit(0);
}

// --- notice -----------------------------------------------------------------
// The course keeps its place in the catalogue. The content goes, and one
// lesson says what happened.
const successorCourse = SUCCESSOR
  ? get('SELECT c.slug, c.title, e.short_code, e.name FROM courses c LEFT JOIN exams e ON e.id = c.exam_id WHERE c.exam_id = ?', SUCCESSOR)
  : null;
const successorExam = SUCCESSOR ? get('SELECT short_code, name, status, successor FROM exams WHERE id = ?', SUCCESSOR) : null;
const when = exam?.status === 'retired' ? (get('SELECT retires_on FROM exams WHERE id = ?', course.exam_id)?.retires_on || '') : '';

const link = successorCourse
  ? `The preparation for it is on this site: [${escapeText(successorCourse.title)}](${publicBaseUrl()}/courses/${encodeURIComponent(successorCourse.slug)}).`
  : 'The replacement exam is not on this site yet.';

// A custom opening, for the case where the exam is not retired but its
// content is covered elsewhere: the CCIE written exams are the same paper as
// their CCNP track, with a lab on top.
const opening = NOTE
  ? NOTE
  : exam?.status === 'scheduled'
    ? `${escapeText(exam?.name || course.title)} retires on ${escapeText(when || 'the last day it can be taken')} and cannot be taken after that. The preparation for it is the same as the current exam's preparation, which is on this site.`
    : `${escapeText(exam?.name || course.title)} ${when ? `was retired on ${escapeText(when)}` : 'has been retired'} and can no longer be taken. The exam provider no longer sells it, and no new certificate can be issued for it.`;

const content = [
  '## Where the preparation for this certification is now',
  '',
  opening,
  '',
  '## What to do instead',
  '',
  link,
  '',
  '## About the material that used to be here',
  '',
  REASON,
  ' Nothing is published here now except this notice.',
].join('\n');

tx(() => {
  if (ph) {    run(`DELETE FROM lesson_tasks WHERE lesson_id IN (${ph})`, ...lessonIds);
    run(`DELETE FROM lesson_labs WHERE lesson_id IN (${ph})`, ...lessonIds);
    run(`DELETE FROM questions WHERE lesson_id IN (${ph})`, ...lessonIds);
  }
  run('DELETE FROM modules WHERE course_id = ?', course.id);
  const mod = run(
    'INSERT INTO modules(course_id, position, title, summary) VALUES(?, 0, ?, ?)',
    course.id, 'What happened to this course', 'Where the preparation for this certification lives now.',
  );
  run(
    `INSERT INTO lessons(module_id, position, title, overview, content, est_minutes, source_key)
     VALUES(?, 0, ?, ?, ?, 3, ?)`,
    mod.lastInsertRowid,
    'What happened, and where to go instead',
    'What happened to this course, and where the preparation lives now.',
    content,
    `${course.exam_id}-notice`,
  );
  // The notice replaces a course that may have been an unpublished template.
  // It is a real page for a real exam, so it is published.
  run('UPDATE courses SET published = 1 WHERE id = ?', course.id);
});
console.log(`replaced ${SLUG}: ${questions} imported question(s) removed, one notice lesson added`);
console.log(successorCourse ? `points at ${successorCourse.slug}` : 'no successor course to point at');

function escapeText(value) {
  return String(value ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
