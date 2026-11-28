import { DatabaseSync } from 'node:sqlite';
const fs = require('fs');
const path = require('path');

const db = new DatabaseSync('data/lms.db');
const courseSlug = 'usmle-step-1';

// Get course id from DB
const course = db.prepare('SELECT id, slug FROM courses WHERE slug = ?').get(courseSlug);
if (!course) { console.error('Course not found in DB'); process.exit(1); }

// Read the merged seed file
const d = JSON.parse(fs.readFileSync('seed/courses/usmle-step-1.json', 'utf8'));

// Get existing prompts in DB for this course
const dbPrompts = new Set(
  db.prepare(`SELECT q.prompt FROM questions q JOIN lessons l ON l.id=q.lesson_id JOIN modules m ON m.id=l.module_id WHERE m.course_id = ?`).all(course.id).map(r => r.prompt)
);

let added = 0, skipped = 0;

const tx = db.transaction(() => {
  for (const mod of d.modules) {
    let dbModule = db.prepare('SELECT id FROM modules WHERE course_id = ? AND title = ?').get(course.id, mod.title);
    if (!dbModule) {
      const info = db.prepare('INSERT INTO modules(course_id, position, title, summary) VALUES(?, ?, ?, ?)').run(course.id, 0, mod.title, mod.summary || '');
      dbModule = { id: info.lastInsertRowid };
    }
    let lessonPos = db.prepare('SELECT COALESCE(MAX(position), 0) as p FROM lessons WHERE module_id = ?').get(dbModule.id).p;
    for (const lesson of mod.lessons || []) {
      let dbLesson = db.prepare('SELECT id FROM lessons WHERE module_id = ? AND title = ?').get(dbModule.id, lesson.title);
      if (!dbLesson) {
        lessonPos++;
        const info = db.prepare('INSERT INTO lessons(module_id, source_key, position, title, overview, content, est_minutes) VALUES(?, ?, ?, ?, ?, ?, ?)').run(
          dbModule.id, null, lessonPos, lesson.title, lesson.overview || '', lesson.content || '', lesson.est_minutes ?? null
        );
        dbLesson = { id: info.lastInsertRowid };
      }
      let qPos = db.prepare('SELECT COALESCE(MAX(position), 0) as p FROM questions WHERE lesson_id = ?').get(dbLesson.id).p;
      for (const q of lesson.questions || []) {
        const prompt = q.prompt ?? q.q;
        if (!prompt) continue;
        if (dbPrompts.has(prompt)) { skipped++; continue; }
        qPos++;
        const options = JSON.stringify(Array.isArray(q.options) ? q.options : []);
        const correct = Number.isInteger(q.correct) ? q.correct : Number(q.correct_index);
        const reasons = Array.isArray(q.optionReasons) && q.optionReasons.length === (q.options || []).length
          ? JSON.stringify(q.optionReasons.map((r) => String(r).replace(/^(?:correct|incorrect|right|wrong|true|false)\s*[:.\-–—]\s*/i, '').trim()))
          : '[]';
        const difficulty = Number.isInteger(q.difficulty) ? q.difficulty : 3;
        const explanation = q.explanation || '';
        db.prepare('INSERT INTO questions(lesson_id, position, prompt, options, correct_index, correct_indices, difficulty, explanation, option_reasons, source) VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?, ?)').run(
          dbLesson.id, qPos, prompt, options, correct, '[]', difficulty, explanation, reasons, 'authored'
        );
        added++;
      }
    }
  }
});
tx();

console.log(`Applied: ${added} new question(s) added, ${skipped} skipped (already in DB)`);
db.close();
