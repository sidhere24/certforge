import fs from 'node:fs';
import { DatabaseSync } from 'node:sqlite';

const db = new DatabaseSync('data/lms.db');

export function syncCourseFile(filePath) {
  const courseData = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  const courseRow = db.prepare('SELECT id FROM courses WHERE slug = ?').get(courseData.slug);
  if (!courseRow) {
    console.log(`[WARN] Course ${courseData.slug} not found in DB!`);
    return;
  }
  const courseId = courseRow.id;

  // Clear existing modules, lessons, lesson_tasks, questions
  const existingMods = db.prepare('SELECT id FROM modules WHERE course_id = ?').all(courseId);
  for (const m of existingMods) {
    const existingLessons = db.prepare('SELECT id FROM lessons WHERE module_id = ?').all(m.id);
    for (const l of existingLessons) {
      db.prepare('DELETE FROM questions WHERE lesson_id = ?').run(l.id);
      db.prepare('DELETE FROM lesson_tasks WHERE lesson_id = ?').run(l.id);
    }
    db.prepare('DELETE FROM lessons WHERE module_id = ?').run(m.id);
  }
  db.prepare('DELETE FROM modules WHERE course_id = ?').run(courseId);

  // Update courses table
  db.prepare(`
    UPDATE courses SET title = ?, summary = ?, description = ? WHERE id = ?
  `).run(courseData.title, courseData.summary, courseData.description, courseId);

  // Re-insert
  let modPos = 0;
  for (const mod of courseData.modules || []) {
    modPos++;
    const modRes = db.prepare(`
      INSERT INTO modules(course_id, title, summary, position)
      VALUES(?, ?, ?, ?)
    `).run(courseId, mod.title, mod.summary || '', modPos);
    const moduleId = Number(modRes.lastInsertRowid);

    let lessPos = 0;
    for (const less of mod.lessons || []) {
      lessPos++;
      const lessRes = db.prepare(`
        INSERT INTO lessons(module_id, title, overview, content, doc_url, doc_label, est_minutes, position)
        VALUES(?, ?, ?, ?, ?, ?, ?, ?)
      `).run(
        moduleId, less.title, less.overview, less.content, less.doc_url, less.doc_label, less.est_minutes || 30, lessPos
      );
      const lessonId = Number(lessRes.lastInsertRowid);

      // Tasks
      if (Array.isArray(less.tasks)) {
        let tPos = 0;
        for (const t of less.tasks) {
          tPos++;
          db.prepare('INSERT INTO lesson_tasks(lesson_id, position, text) VALUES(?, ?, ?)').run(lessonId, tPos, t);
        }
      }

      // Questions
      if (Array.isArray(less.questions)) {
        let qPos = 0;
        for (const q of less.questions) {
          qPos++;
          db.prepare(`
            INSERT INTO questions(lesson_id, position, prompt, options, correct_index, correct_indices, difficulty, explanation, option_reasons, source)
            VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
          `).run(
            lessonId,
            qPos,
            q.prompt,
            JSON.stringify(q.options),
            q.correct,
            JSON.stringify(q.correctIndices || []),
            q.difficulty || 2,
            q.explanation || '',
            JSON.stringify(q.optionReasons || []),
            q.source || 'Vendor Documentation'
          );
        }
      }
    }
  }
  console.log(`[OK] Successfully synchronized ${courseData.slug} to data/lms.db!`);
}

syncCourseFile('seed/courses/dp-600.json');
syncCourseFile('seed/courses/gh-300.json');
syncCourseFile('seed/courses/gh-900.json');

db.close();
