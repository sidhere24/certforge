import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

const DB_PATH = 'data/lms.db';
const COURSES_DIR = 'seed/courses';

const targetFiles = [
  'aws-advanced-networking-specialty.json',
  'az-500-microsoft-azure-security-technologies.json',
  'ccie-auto-ccie-auto.json',
  'ccie-col-ccie-col.json',
  'ccie-dc-ccie-dc.json',
  'ccie-sec-ccie-sec.json',
  'ccie-sp-ccie-sp.json'
];

const db = new DatabaseSync(DB_PATH);
db.exec('BEGIN TRANSACTION');

try {
  for (const filename of targetFiles) {
    const raw = fs.readFileSync(path.join(COURSES_DIR, filename), 'utf8');
    const def = JSON.parse(raw);
    const slug = def.slug;

    console.log(`Syncing ${slug}...`);
    const courseRow = db.prepare('SELECT id FROM courses WHERE slug = ?').get(slug);
    if (!courseRow) {
      console.error(`Course not found: ${slug}`);
      continue;
    }
    const courseId = courseRow.id;

    // Update course metadata
    db.prepare('UPDATE courses SET published = 1, title = ?, summary = ?, description = ? WHERE id = ?')
      .run(def.title, def.summary || '', def.description || '', courseId);

    // Delete existing questions, tasks, lessons, modules for this course
    const modules = db.prepare('SELECT id FROM modules WHERE course_id = ?').all(courseId);
    for (const m of modules) {
      const lessons = db.prepare('SELECT id FROM lessons WHERE module_id = ?').all(m.id);
      for (const l of lessons) {
        db.prepare('DELETE FROM questions WHERE lesson_id = ?').run(l.id);
        db.prepare('DELETE FROM lesson_tasks WHERE lesson_id = ?').run(l.id);
      }
      db.prepare('DELETE FROM lessons WHERE module_id = ?').run(m.id);
    }
    db.prepare('DELETE FROM modules WHERE course_id = ?').run(courseId);

    // Re-insert clean modules, lessons, tasks, and questions
    let modPos = 0;
    for (const mod of def.modules) {
      modPos++;
      const mRes = db.prepare('INSERT INTO modules(course_id, position, title, summary) VALUES(?, ?, ?, ?)')
        .run(courseId, modPos, mod.title, mod.summary || '');
      const moduleId = Number(mRes.lastInsertRowid);

      let lesPos = 0;
      for (const les of mod.lessons) {
        lesPos++;
        const lRes = db.prepare('INSERT INTO lessons(module_id, position, title, overview, content, est_minutes, source_key) VALUES(?, ?, ?, ?, ?, ?, ?)')
          .run(moduleId, lesPos, les.title, les.overview || '', les.content || '', les.est_minutes || 20, les.source_key || '');
        const lessonId = Number(lRes.lastInsertRowid);

        if (les.tasks && Array.isArray(les.tasks)) {
          let taskPos = 0;
          for (const task of les.tasks) {
            taskPos++;
            db.prepare('INSERT INTO lesson_tasks(lesson_id, position, text) VALUES(?, ?, ?)')
              .run(lessonId, taskPos, task);
          }
        }

        if (les.questions && Array.isArray(les.questions)) {
          for (const q of les.questions) {
            db.prepare(`
              INSERT INTO questions(lesson_id, prompt, options, correct_index, explanation, option_reasons, difficulty, source)
              VALUES(?, ?, ?, ?, ?, ?, ?, ?)
            `).run(
              lessonId,
              q.prompt,
              JSON.stringify(q.options),
              q.correct,
              q.explanation || '',
              JSON.stringify(q.optionReasons || []),
              q.difficulty || 3,
              q.source || ''
            );
          }
        }
      }
    }
    console.log(`  Clean sync complete for ${slug}`);
  }

  db.exec('COMMIT');
  console.log('All 7 courses clean-synced successfully!');
} catch (err) {
  db.exec('ROLLBACK');
  console.error('Error during sync:', err);
  process.exit(1);
}
