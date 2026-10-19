import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

const db = new DatabaseSync('data/lms.db');
const COURSES = path.join(process.cwd(), 'seed', 'courses');

const seedInfo = new Map();
for (const f of fs.readdirSync(COURSES).filter((x) => x.endsWith('.json') && !x.includes('.baseline.') && !x.includes('.pristine.'))) {
  const j = JSON.parse(fs.readFileSync(path.join(COURSES, f), 'utf8'));
  let lessons = 0, questions = 0, sum = 0, thin = 0;
  for (const m of j.modules || []) for (const l of m.lessons || []) {
    lessons += 1;
    const c = String(l.content || '');
    sum += c.length;
    if (c.length < 600) thin += 1;
    questions += (l.questions || []).length;
  }
  seedInfo.set(j.exam, { file: f, lessons, questions, avg: lessons ? Math.round(sum / lessons) : 0, thin });
}

const rows = db.prepare(`SELECT c.id, c.slug, c.exam_id, c.published,
    COUNT(DISTINCT l.id) AS lessons, ROUND(AVG(LENGTH(l.content))) AS avg_content,
    ROUND(MIN(LENGTH(l.content))) AS min_content
  FROM courses c LEFT JOIN modules m ON m.course_id = c.id LEFT JOIN lessons l ON l.module_id = m.id
  GROUP BY c.id ORDER BY c.published DESC, c.exam_id`).all();

const lines = [];
for (const r of rows) {
  const s = seedInfo.get(r.exam_id);
  const dbQs = db.prepare(`SELECT COUNT(*) n FROM questions q JOIN lessons l ON l.id=q.lesson_id JOIN modules m ON m.id=l.module_id WHERE m.course_id=?`).get(r.id).n;
  const flag = r.published ? (r.avg_content < 1200 ? 'THIN' : '    ') : 'hid ';
  lines.push(`${flag} ${String(r.avg_content).padStart(5)}c min ${String(r.min_content).padStart(4)}c | ${String(r.lessons).padStart(3)}L ${String(dbQs).padStart(4)}Q | ${r.slug.padEnd(44)} | seed: ${s ? `${s.file} ${s.lessons}L ${s.questions}Q avg ${s.avg}c thin ${s.thin}` : 'NO SEED FILE'}`);
}
console.log(lines.join('\n'));

const published = rows.filter((r) => r.published);
const thinPub = published.filter((r) => r.avg_content < 1200);
console.log(`\npublished: ${published.length} | thin (avg < 1200c): ${thinPub.length}`);
console.log(`hidden: ${rows.length - published.length}`);
const noSeed = published.filter((r) => !seedInfo.has(r.exam_id));
console.log(`published courses with no seed bank (legacy only): ${noSeed.length}`);
