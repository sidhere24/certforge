import { all } from '../src/db.js';
// Which exams in the registry have no real bank behind them?
const exams = all('SELECT id, short_code, name, vendor, status, successor FROM exams ORDER BY vendor, short_code');
const rows = [];
for (const e of exams) {
  const n = all(
    `SELECT COUNT(*) n FROM questions q JOIN lessons l ON l.id=q.lesson_id JOIN modules m ON m.id=l.module_id
       JOIN courses c ON c.id=m.course_id WHERE c.exam_id = ? AND c.published = 1`, e.id,
  )[0].n;
  rows.push({ ...e, n });
}
const missing = rows.filter((r) => r.n < 150);
console.log(`exams: ${rows.length} | with a real bank: ${rows.length - missing.length} | without: ${missing.length}`);
for (const r of missing) {
  console.log(`  ${String(r.short_code).padEnd(12)} ${String(r.vendor).padEnd(13)} ${String(r.n).padStart(4)}Q  ${r.status.padEnd(9)} ${r.name.slice(0, 60)}`);
}
