import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

const db = new DatabaseSync('data/lms.db');
const DIR = 'seed/courses';
const files = fs.readdirSync(DIR).filter(f => f.endsWith('.json'));

const getLesson = db.prepare(`
  SELECT l.id, l.title, m.title as module_title, c.slug as course_slug
  FROM lessons l
  JOIN modules m ON m.id = l.module_id
  JOIN courses c ON c.id = m.course_id
  WHERE c.slug = ? AND l.title = ?
`);

const updateQ = db.prepare(`
  UPDATE questions
  SET prompt = ?, options = ?, correct_index = ?, explanation = ?, option_reasons = ?, correct_indices = ?
  WHERE lesson_id = ? AND position = ?
`);

let updated = 0;
let lessonsFound = 0;

for (const file of files) {
  const bank = JSON.parse(fs.readFileSync(path.join(DIR, file), 'utf8'));
  const slug = bank.slug || file.replace('.json', '');
  
  for (const m of bank.modules || []) {
    for (const l of m.lessons || []) {
      const lessonRow = getLesson.get(slug, l.title);
      if (!lessonRow) continue;
      lessonsFound++;
      
      const qs = l.questions || [];
      for (let qi = 0; qi < qs.length; qi++) {
        const q = qs[qi];
        const multi = q.correctIndices ? JSON.stringify(q.correctIndices) : '[]';
        const reasons = q.optionReasons ? JSON.stringify(q.optionReasons) : '[]';
        const opts = JSON.stringify(q.options);
        const correct = Number.isInteger(q.correct) ? q.correct : (q.key?.[0] ?? 0);
        
        updateQ.run(
          q.prompt,
          opts,
          correct,
          q.explanation || '',
          reasons,
          multi,
          lessonRow.id,
          qi + 1
        );
        updated++;
      }
    }
  }
}

console.log(`Updated ${updated} questions in DB across ${lessonsFound} lessons!`);
