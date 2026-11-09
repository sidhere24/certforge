import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

// Publish seed-file labs into the live DB: for every lesson in a seed file
// whose JSON carries a `lab`, insert or update the lesson_labs row by
// matching lessons on (course slug, lesson title). Additive and idempotent.
// Usage: node tools/publish-lab.mjs --file=seed/courses/sc-300.json [--dry]
const fileArg = process.argv.find((a) => a.startsWith('--file='))?.slice(7);
const dry = process.argv.includes('--dry');
if (!fileArg) { console.error('usage: node tools/publish-lab.mjs --file=<seed json>'); process.exit(1); }

const data = JSON.parse(fs.readFileSync(fileArg, 'utf8'));
const db = new DatabaseSync('data/lms.db');
db.exec('PRAGMA foreign_keys = ON');

const course = db.prepare('SELECT id FROM courses WHERE slug = ?').get(data.slug ?? '');
if (!course) { console.log('no live course for', fileArg); process.exit(1); }

let inserted = 0, updated = 0, skipped = 0;
for (const mod of data.modules || []) {
  for (const les of mod.lessons || []) {
    if (!les.lab) continue;
    const row = db.prepare(
      `SELECT l.id FROM lessons l JOIN modules mo ON mo.id = l.module_id WHERE mo.course_id = ? AND l.title = ? LIMIT 1`,
    ).get(course.id, les.title);
    if (!row) { skipped++; continue; }
    const lab = les.lab;
    const flow = JSON.stringify(lab.arch_flow || []);
    if (dry) { inserted++; continue; }
    const existing = db.prepare('SELECT id FROM lesson_labs WHERE lesson_id = ?').get(row.id);
    if (existing) {
      db.prepare(
        `UPDATE lesson_labs SET title = ?, shell_type = ?, arch_flow = ?, code = ?, output = ? WHERE lesson_id = ?`,
      ).run(lab.title || '', lab.shell_type || '', flow, String(lab.code || ''), String(lab.output || ''), row.id);
      updated++;
    } else {
      db.prepare(
        `INSERT INTO lesson_labs(lesson_id, title, shell_type, arch_flow, code, output) VALUES(?, ?, ?, ?, ?, ?)`,
      ).run(row.id, lab.title || '', lab.shell_type || '', flow, String(lab.code || ''), String(lab.output || ''));
      inserted++;
    }
  }
}
console.log(`${fileArg}: inserted=${inserted} updated=${updated} skipped(no live lesson)=${skipped}${dry ? ' (dry)' : ''}`);
