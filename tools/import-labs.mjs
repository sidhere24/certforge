// Import the authored lab playbooks into the lessons they were written for.
//
// seed/raw/MODULE_LAB_PLAYBOOKS.json holds 28 real labs - a shell type, a
// command sequence, the expected output - keyed by the section key of the
// lesson they belong to (d1s1, d2s3, ...). They were authored but never
// imported, so the lesson pages showed a "Lab playbook" panel with nothing
// in it for 29 lessons in the whole library.
//
// The lesson_labs table is the home for them.
import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

const ROOT = process.cwd();
const playbooks = JSON.parse(fs.readFileSync(path.join(ROOT, 'seed', 'raw', 'MODULE_LAB_PLAYBOOKS.json'), 'utf8'));
const db = new DatabaseSync(path.join(ROOT, 'data', 'lms.db'));

const lessons = db.prepare(`SELECT l.id, l.title, l.source_key, c.exam_id, c.slug
  FROM lessons l JOIN modules m ON m.id = l.module_id JOIN courses c ON c.id = m.course_id
  WHERE l.source_key IS NOT NULL AND l.source_key <> ''`).all();

let imported = 0;
let matched = 0;
const byKey = new Map(lessons.map((l) => [String(l.source_key), l]));
for (const [key, lab] of Object.entries(playbooks)) {
  const lesson = byKey.get(key);
  if (!lesson) continue;
  matched += 1;
  const exists = db.prepare('SELECT id FROM lesson_labs WHERE lesson_id = ?').get(lesson.id);
  if (exists) continue;
  db.prepare(`INSERT INTO lesson_labs(lesson_id, title, shell_type, arch_flow, code, output)
              VALUES(?, ?, ?, ?, ?, ?)`).run(
    lesson.id,
    lab.labTitle || lab.title || `Lab ${key}`,
    lab.shellType || null,
    JSON.stringify(lab.archFlow || []),
    lab.code || null,
    lab.output || null,
  );
  imported += 1;
}

const total = db.prepare('SELECT COUNT(*) n FROM lesson_labs').get().n;
console.log(`playbooks: ${Object.keys(playbooks).length} | lessons matched: ${matched} | labs imported: ${imported} | lesson_labs rows now: ${total}`);
db.close();
