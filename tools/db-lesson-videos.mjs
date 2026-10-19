import { DatabaseSync } from 'node:sqlite';
const db = new DatabaseSync('data/lms.db');
const exam = process.argv[2] || 'SC-300';
for (const r of db.prepare(`SELECT l.title, l.video_url, l.video_title, l.video_channel, l.source_key, ROUND(LENGTH(l.content)) AS len
  FROM lessons l JOIN modules m ON m.id = l.module_id JOIN courses c ON c.id = m.course_id
  WHERE c.exam_id = ? ORDER BY m.position, l.position`).all(exam)) {
  console.log(`${(r.video_url ? '[video]' : '[     ]')} ${String(r.len).padStart(5)}c ${String(r.source_key || '').padEnd(6)} ${String(r.title).slice(0, 42).padEnd(44)} ${(r.video_title || '').slice(0, 40)}`);
}
db.close();
