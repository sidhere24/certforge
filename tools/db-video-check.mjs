import { DatabaseSync } from 'node:sqlite';
const db = new DatabaseSync('data/lms.db');
const rows = db.prepare(`SELECT l.id, l.title, l.video_url, c.slug, c.exam_id
  FROM lessons l JOIN modules m ON m.id=l.module_id JOIN courses c ON c.id=m.course_id
  WHERE l.video_url IS NOT NULL AND l.video_url <> ''`).all();
console.log(`lessons in the live DB with a video_url: ${rows.length}`);
const byHost = {};
for (const r of rows) {
  let host = 'n/a';
  try { host = new URL(r.video_url).host; } catch { host = r.video_url.slice(0, 40); }
  byHost[host] = (byHost[host] || 0) + 1;
}
console.log('by host:', JSON.stringify(byHost, null, 1));
console.log('\nsample:');
for (const r of rows.slice(0, 6)) console.log(`  [${r.exam_id}] ${r.title.slice(0, 40)} -> ${String(r.video_url).slice(0, 90)}`);
// what the SC-300 lesson 1 actually has
const sc = db.prepare(`SELECT l.id, l.title, l.video_url, l.est_minutes, l.content, l.overview
  FROM lessons l JOIN modules m ON m.id=l.module_id JOIN courses c ON c.id=m.course_id
  WHERE c.exam_id='SC-300' AND l.title LIKE 'Entra ID tenant%' OR (c.exam_id='SC-300' AND l.title LIKE '%core objects%')`).all();
for (const s of sc) {
  console.log(`\nSC-300 lesson ${s.id}: ${s.title}`);
  console.log(`  video_url: ${s.video_url === null ? '(none)' : s.video_url}`);
  console.log(`  content  : ${String(s.content || '').slice(0, 400)}`);
}
