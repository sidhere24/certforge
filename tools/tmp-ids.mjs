import { DatabaseSync } from 'node:sqlite';
const db = new DatabaseSync('data/lms.db');
const rows = db.prepare(`SELECT id, short_code, vendor, name FROM exams ORDER BY vendor, short_code`).all();
for (const r of rows) console.log(`${r.id.padEnd(16)} | ${String(r.short_code).padEnd(14)} | ${String(r.vendor).padEnd(13)} | ${String(r.name).slice(0, 50)}`);
