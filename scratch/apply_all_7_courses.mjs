import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { courseData as part1 } from './populate_7_courses.mjs';
import { part2Courses as part2 } from './courses_data_part2.mjs';
import { part3Courses as part3 } from './courses_data_part3.mjs';

const allCourses = { ...part1, ...part2, ...part3 };
const COURSES_DIR = 'seed/courses';
const DB_PATH = 'data/lms.db';

console.log(`Loaded ${Object.keys(allCourses).length} courses to populate:`, Object.keys(allCourses));

// Helper: rebalance question so correct answer is at target slot
function rebalance(q, target) {
  const old = q.correct ?? q.correct_index ?? 0;
  if (old === target) return q;
  const opt = [...q.options];
  const r = q.optionReasons ? [...q.optionReasons] : [];
  [opt[old], opt[target]] = [opt[target], opt[old]];
  if (r.length >= 4) {
    [r[old], r[target]] = [r[target], r[old]];
  }
  return { ...q, options: opt, correct: target, optionReasons: r };
}

const db = new DatabaseSync(DB_PATH);

db.exec('BEGIN TRANSACTION');

try {
  for (const [slug, def] of Object.entries(allCourses)) {
    console.log(`\n========================================`);
    console.log(`Processing ${slug} (${def.exam})...`);

    // 1. Rebalance questions evenly across slots 0, 1, 2, 3
    let qIdx = 0;
    for (const mod of def.modules) {
      for (const lesson of mod.lessons) {
        if (lesson.questions && lesson.questions.length > 0) {
          lesson.questions = lesson.questions.map(q => {
            const targetSlot = qIdx % 4;
            qIdx++;
            return rebalance(q, targetSlot);
          });
        }
      }
    }
    console.log(`  Total questions in ${def.exam}: ${qIdx}`);

    // 2. Write to seed/courses/<file>
    const seedPath = path.join(COURSES_DIR, def.file);
    fs.writeFileSync(seedPath, JSON.stringify(def, null, 2) + '\n', 'utf8');
    console.log(`  Wrote updated seed file: ${def.file}`);

    // 3. Update database
    const courseRow = db.prepare('SELECT id, slug, title, published FROM courses WHERE slug = ?').get(slug);
    if (!courseRow) {
      console.warn(`  [WARN] Course ${slug} not found in DB!`);
      continue;
    }
    const courseId = courseRow.id;

    // Update published to 1 and summary / description
    db.prepare('UPDATE courses SET published = 1, title = ?, summary = ?, description = ? WHERE id = ?')
      .run(def.title, def.summary || '', def.description || '', courseId);

    // If existing modules have "What happened to this course", clear existing questions/lessons/modules for this course
    const existingModules = db.prepare('SELECT id, title FROM modules WHERE course_id = ?').all(courseId);
    const hasStub = existingModules.some(m => m.title.includes('What happened to this course'));

    if (hasStub) {
      console.log(`  Clearing old stub modules for ${slug}...`);
      for (const em of existingModules) {
        const lessons = db.prepare('SELECT id FROM lessons WHERE module_id = ?').all(em.id);
        for (const el of lessons) {
          db.prepare('DELETE FROM questions WHERE lesson_id = ?').run(el.id);
          db.prepare('DELETE FROM lesson_tasks WHERE lesson_id = ?').run(el.id);
        }
        db.prepare('DELETE FROM lessons WHERE module_id = ?').run(em.id);
      }
      db.prepare('DELETE FROM modules WHERE course_id = ?').run(courseId);
    }

    // Insert or update modules & lessons
    let modPos = 0;
    for (const mod of def.modules) {
      modPos++;
      let dbMod = db.prepare('SELECT id FROM modules WHERE course_id = ? AND title = ?').get(courseId, mod.title);
      let moduleId;
      if (!dbMod) {
        const res = db.prepare('INSERT INTO modules(course_id, position, title, summary) VALUES(?, ?, ?, ?)')
          .run(courseId, modPos, mod.title, mod.summary || '');
        moduleId = Number(res.lastInsertRowid);
      } else {
        moduleId = dbMod.id;
        db.prepare('UPDATE modules SET position = ?, summary = ? WHERE id = ?').run(modPos, mod.summary || '', moduleId);
      }

      let lesPos = 0;
      for (const les of mod.lessons) {
        lesPos++;
        let dbLes = db.prepare('SELECT id FROM lessons WHERE module_id = ? AND title = ?').get(moduleId, les.title);
        let lessonId;
        if (!dbLes) {
          const res = db.prepare(`
            INSERT INTO lessons(module_id, position, title, overview, content, est_minutes, source_key)
            VALUES(?, ?, ?, ?, ?, ?, ?)
          `).run(moduleId, lesPos, les.title, les.overview || '', les.content || '', les.est_minutes || 20, les.source_key || '');
          lessonId = Number(res.lastInsertRowid);
        } else {
          lessonId = dbLes.id;
          db.prepare(`
            UPDATE lessons
            SET position = ?, overview = ?, content = ?, est_minutes = ?, source_key = ?
            WHERE id = ?
          `).run(lesPos, les.overview || '', les.content || '', les.est_minutes || 20, les.source_key || '', lessonId);
        }

        // Tasks
        db.prepare('DELETE FROM lesson_tasks WHERE lesson_id = ?').run(lessonId);
        let taskPos = 0;
        for (const t of les.tasks || []) {
          taskPos++;
          db.prepare('INSERT INTO lesson_tasks(lesson_id, position, text) VALUES(?, ?, ?)').run(lessonId, taskPos, t);
        }

        // Questions
        db.prepare('DELETE FROM questions WHERE lesson_id = ?').run(lessonId);
        let qPos = 0;
        for (const q of les.questions || []) {
          qPos++;
          const optionsJson = JSON.stringify(q.options);
          const reasons = (q.optionReasons || []).map(r => String(r).replace(/^(correct|wrong|right|false)[:.\-\s]*/i, '').trim());
          const reasonsJson = JSON.stringify(reasons);
          db.prepare(`
            INSERT INTO questions(lesson_id, position, prompt, options, correct_index, correct_indices, explanation, option_reasons, difficulty, source)
            VALUES(?, ?, ?, ?, ?, '[]', ?, ?, ?, ?)
          `).run(lessonId, qPos, q.prompt, optionsJson, q.correct, q.explanation || '', reasonsJson, q.difficulty || 2, q.source || 'authored');
        }
      }
    }
    console.log(`  Synced modules, lessons, and questions to DB for ${slug}.`);
  }

  db.exec('COMMIT');
  console.log('\nAll 7 courses committed to database successfully!');
} catch (err) {
  db.exec('ROLLBACK');
  db.close();
  console.error('Failed to populate courses:', err);
  throw err;
}

db.close();
