import { DatabaseSync } from 'node:sqlite';
import fs from 'node:fs';

const db = new DatabaseSync('data/lms.db');
const c = db.prepare("SELECT id, slug FROM courses WHERE exam_id='SC-300'").get();
const keys = db.prepare(`SELECT l.source_key, l.title FROM lessons l JOIN modules m ON m.id=l.module_id WHERE m.course_id=?`).all(c.id);
console.log('live SC-300 lesson source_keys:', keys.map(k => k.source_key).join(', '));

const doms = db.prepare("SELECT label, sections FROM exam_domains WHERE exam_id='SC-300'").all();
for (const d of doms) console.log('  domain:', d.label, '->', d.sections);

const j = JSON.parse(fs.readFileSync('seed/courses/sc-300.json', 'utf8'));
console.log('\nseed file source_keys:', (j.modules || []).flatMap(m => (m.lessons || []).map(l => l.source_key)).join(', '));
db.close();
