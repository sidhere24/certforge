// Remove the leftover template courses.
//
// When a course was created for an exam that had no bank yet, the publisher
// cloned a handful of questions from another course to make the page exist.
// Those clones were never published, but they stayed in the database - and
// they are the reason one answer could be credited to seven exams.
//
// Where the exam now has a real bank, the template has no job left. This
// removes it, with its cloned questions.
//
// Usage: node tools/remove-template-courses.mjs [--dry-run]
import { all, get, run } from '../src/db.js';

const DRY = process.argv.includes('--dry-run');

const courses = all(`
  SELECT c.id, c.slug, c.exam_id, c.published,
    (SELECT COUNT(*) FROM questions q JOIN lessons l ON l.id=q.lesson_id JOIN modules m ON m.id=l.module_id
      WHERE m.course_id=c.id) AS n
  FROM courses c ORDER BY c.id`);

let removed = 0;
let questions = 0;
const kept = [];

for (const c of courses) {
  if (c.published) continue;
  // Does the exam have a real, published bank of its own? If it does, an
  // unpublished course for that exam is either a template or a duplicate of
  // the live one, and neither has a job.
  const real = c.exam_id
    ? get(`SELECT COUNT(*) n FROM questions q JOIN lessons l ON l.id=q.lesson_id JOIN modules m ON m.id=l.module_id
             JOIN courses c2 ON c2.id=m.course_id WHERE c2.exam_id = ? AND c2.published = 1`, c.exam_id)
    : null;
  if (!real || real.n < 150) { kept.push(`${c.slug} (${c.n} questions, no real bank for ${c.exam_id})`); continue; }

  const lessonIds = all('SELECT l.id FROM lessons l JOIN modules m ON m.id=l.module_id WHERE m.course_id = ?', c.id).map((r) => r.id);
  if (!DRY) {
    if (lessonIds.length) {
      const ph = lessonIds.map(() => '?').join(',');
      run(`DELETE FROM question_seen WHERE question_id IN (SELECT id FROM questions WHERE lesson_id IN (${ph}))`, ...lessonIds);
      run(`DELETE FROM task_progress WHERE task_id IN (SELECT id FROM lesson_tasks WHERE lesson_id IN (${ph}))`, ...lessonIds);
      run(`DELETE FROM question_flags WHERE lesson_id IN (${ph})`, ...lessonIds);
      run(`DELETE FROM lesson_tasks WHERE lesson_id IN (${ph})`, ...lessonIds);
      run(`DELETE FROM lesson_labs WHERE lesson_id IN (${ph})`, ...lessonIds);
      run(`DELETE FROM questions WHERE lesson_id IN (${ph})`, ...lessonIds);
    }
    run('DELETE FROM modules WHERE course_id = ?', c.id);
    run('DELETE FROM enrollments WHERE course_id = ?', c.id);
    run('DELETE FROM courses WHERE id = ?', c.id);
  }
  removed += 1;
  questions += c.n;
  console.log(`removed ${c.slug}: ${c.n} cloned question(s) (${c.exam_id})`);
}

console.log(`\n${removed} template course(s) removed, ${questions} cloned question(s) deleted${DRY ? ' (dry run)' : ''}`);
for (const k of kept) console.log(`  kept: ${k}`);
