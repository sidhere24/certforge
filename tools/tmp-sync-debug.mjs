import fs from 'node:fs';
import { all, get } from '../src/db.js';
const def = JSON.parse(fs.readFileSync('seed/courses/aws-solutions-architect-professional.json', 'utf8'));
const course = get('SELECT id FROM courses WHERE slug = ?', def.slug);
console.log('course row:', course, 'file slug:', def.slug);
const dbModules = all('SELECT id, title FROM modules WHERE course_id = ?', course.id);
for (const mod of def.modules) {
  const dbMod = dbModules.find((m) => m.title === mod.title);
  if (!dbMod) { console.log('MODULE NOT MATCHED:', mod.title); continue; }
  for (const lesson of mod.lessons) {
    const dbLesson = get('SELECT id, title FROM lessons WHERE module_id = ? AND title = ?', dbMod.id, lesson.title);
    if (!dbLesson) { console.log('  LESSON NOT MATCHED:', lesson.title); continue; }
    const dbTasks = all('SELECT id, text FROM lesson_tasks WHERE lesson_id = ? ORDER BY position, id', dbLesson.id);
    const same = dbTasks.length === (lesson.tasks || []).length
      && dbTasks.every((t, i) => t.text.trim() === String(lesson.tasks[i]).trim());
    if (!same) {
      console.log(`  TASKS DIFFER: ${lesson.title}`);
      console.log('    db   :', dbTasks.map((t) => t.text.slice(0, 50)));
      console.log('    file :', (lesson.tasks || []).map((t) => String(t).slice(0, 50)));
    }
  }
}
console.log('done');
