import { DatabaseSync } from 'node:sqlite';
import fs from 'node:fs';
const db = new DatabaseSync('data/lms.db');
for (const slug of ['aws-solutions-architect-professional-c03', 'gcp-cdl', 'or-sql-071']) {
  const c = db.prepare('SELECT id, slug, exam_id, published FROM courses WHERE slug = ?').get(slug);
  const file = slug === 'gcp-cdl' ? 'gcp-cdl.json' : slug === 'or-sql-071' ? 'or-sql-071.json' : 'aws-solutions-architect-professional-c03.json';
  const exists = fs.existsSync(`seed/courses/${file}`);
  const n = c ? db.prepare('SELECT COUNT(*) n FROM questions q JOIN lessons l ON l.id=q.lesson_id JOIN modules m ON m.id=l.module_id WHERE m.course_id=?').get(c.id).n : 0;
  console.log(`${slug}: in db=${!!c} published=${c?.published} questions=${n} file=${exists}`);
}
console.log('\n--- how many published courses are below the gold band? ---');
const published = db.prepare('SELECT slug FROM courses WHERE published = 1').all().map((r) => r.slug);
const files = fs.readdirSync('seed/courses').filter((f) => f.endsWith('.json') && !f.includes('baseline'));
const below = [];
for (const f of files) {
  const j = JSON.parse(fs.readFileSync(`seed/courses/${f}`, 'utf8'));
  if (!published.includes(j.slug)) continue;
  const qs = (j.modules || []).flatMap((m) => (m.lessons || []).flatMap((l) => l.questions || []));
  if (qs.length < 100) continue;
  const avg = Math.round(qs.reduce((a, q) => a + String(q.prompt || '').length, 0) / qs.length);
  if (avg < 200) below.push(`${j.slug} (${qs.length} Q, prompt ${avg}c)`);
}
console.log(below.length ? below.join('\n') : '  none - every published bank is at or above the gold band');
db.close();
