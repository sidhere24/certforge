// Create a notice page for an exam that has no course of its own.
//
// The CCIE written exams are the same paper as their CCNP track with a lab
// on top. A learner searching for the CCIE should land on a page that says
// so and takes them to the preparation that exists, rather than on nothing.
//
// Usage: node tools/notice-page.mjs --exam=CCIE-ENT --successor=CCNP-ENT --note="..."
import { get, run, tx } from '../src/db.js';

const arg = (n, d = null) => {
  const f = `--${n}`;
  const i = process.argv.indexOf(f);
  if (i >= 0) return process.argv[i + 1] && !process.argv[i + 1].startsWith('--') ? process.argv[i + 1] : true;
  const j = process.argv.findIndex((a) => a.startsWith(`${f}=`));
  return j >= 0 ? process.argv[j].slice(f.length + 1) : d;
};

const EXAM = arg('exam');
const SUCCESSOR = arg('successor');
const NOTE = arg('note', 'The written exam for this certification is the same paper as the track below, with a practical lab on top of it.');
const TITLE = arg('title', null);

if (!EXAM || !SUCCESSOR) {
  console.error('usage: notice-page.mjs --exam=EXAM-ID --successor=EXAM-ID [--note="..."] [--title="..."]');
  process.exit(2);
}

const exam = get('SELECT * FROM exams WHERE id = ?', EXAM);
if (!exam) { console.log(`no exam row for ${EXAM}`); process.exit(1); }
const successorExam = get('SELECT * FROM exams WHERE id = ?', SUCCESSOR);
if (!successorExam) { console.log(`no exam row for ${SUCCESSOR}`); process.exit(1); }
const successorCourse = get(
  'SELECT c.slug, c.title FROM courses c WHERE c.exam_id = ? AND c.published = 1 ORDER BY c.id LIMIT 1', SUCCESSOR);
if (!successorCourse) { console.log(`no published course for ${SUCCESSOR}`); process.exit(1); }

const existing = get('SELECT id FROM courses WHERE exam_id = ?', EXAM);
if (existing) { console.log(`${EXAM} already has a course (id ${existing.id})`); process.exit(0); }

const title = TITLE || `${exam.short_code}: ${exam.name}`;
const content = [
  '## Where the preparation for this certification is now',
  '',
  NOTE,
  '',
  '## What to do instead',
  '',
  `The preparation for the written exam is on this site: [${successorCourse.title}](/courses/${successorCourse.slug}).`,
  '',
  '## About the material that used to be here',
  '',
  'The question bank that used to be here was a copy of another course\'s questions, which is not preparation for anything. Nothing is published here now except this notice.',
].join('\n');

tx(() => {
  const position = get('SELECT COALESCE(MAX(position), 0) AS p FROM courses').p + 1;
  const course = run(
    'INSERT INTO courses(slug, exam_id, title, summary, description, position, published, created_at) VALUES(?, ?, ?, ?, ?, ?, 1, datetime(\'now\'))',
    `${String(exam.short_code || EXAM).toLowerCase()}-${String(EXAM).toLowerCase()}`,
    EXAM,
    title,
    `${exam.name} - the written exam is the same paper as the track below.`,
    'This certification is covered by the preparation for the track it shares its written exam with.',
    position,
  );
  const mod = run(
    'INSERT INTO modules(course_id, position, title, summary) VALUES(?, 0, ?, ?)',
    course.lastInsertRowid, 'What happened to this course', 'Where the preparation for this certification lives now.',
  );
  run(
    `INSERT INTO lessons(module_id, position, title, overview, content, est_minutes, source_key)
     VALUES(?, 0, ?, ?, ?, 3, ?)`,
    mod.lastInsertRowid, 'What happened, and where to go instead', 'What happened to this course, and where the preparation lives now.',
    content, `${EXAM}-notice`,
  );
});
console.log(`created the notice page for ${EXAM} -> /courses/${String(exam.short_code || EXAM).toLowerCase()}-${String(EXAM).toLowerCase()}`);
console.log(`points at ${successorCourse.title} (/courses/${successorCourse.slug})`);
