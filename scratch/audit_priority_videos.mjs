import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

const db = new DatabaseSync('data/lms.db');
const COURSES_DIR = 'seed/courses';

const priorityExams = ['MS-102', 'MD-102', 'SC-300', 'OKTA-OCA', 'OKTA-OCP', 'ITIL-4-FOUNDATION', 'ITIL5-FDN'];

console.log('=== PRIORITY TRACKS AUDIT ===');
const rows = db.prepare(`
  SELECT c.slug, c.title as course_title, c.exam_id, m.title as module_title, l.id as lesson_id,
         l.title as lesson_title, l.video_url, l.video_title, l.video_channel, l.video_duration
  FROM lessons l
  JOIN modules m ON m.id = l.module_id
  JOIN courses c ON c.id = m.course_id
  ORDER BY c.exam_id, m.position, l.position
`).all();

const byExam = {};
for (const r of rows) {
  const code = (r.exam_id || r.slug || '').toUpperCase();
  if (!byExam[code]) byExam[code] = [];
  byExam[code].push(r);
}

for (const code of Object.keys(byExam)) {
  const isPriority = priorityExams.some(p => code.includes(p) || p.includes(code));
  if (isPriority) {
    const list = byExam[code];
    const withVid = list.filter(l => l.video_url && l.video_url.trim() !== '');
    const placeholders = list.filter(l => l.video_url && l.video_url.includes('search_query='));
    const missing = list.filter(l => !l.video_url || l.video_url.trim() === '');
    console.log(`\nExam: ${code} (${list[0].course_title})`);
    console.log(`  Total lessons: ${list.length}`);
    console.log(`  With real video: ${withVid.length - placeholders.length}`);
    console.log(`  With placeholder search_query: ${placeholders.length}`);
    console.log(`  Missing video: ${missing.length}`);
    
    for (const l of list) {
      const status = !l.video_url ? '[MISSING]' : l.video_url.includes('search_query=') ? '[SEARCH_PLACEHOLDER]' : '[OK]';
      console.log(`    ${status.padEnd(21)} L${l.lesson_id} ${l.lesson_title.slice(0, 40).padEnd(42)} -> ${(l.video_title || l.video_url || 'none').slice(0, 50)}`);
    }
  }
}
