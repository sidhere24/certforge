import { DatabaseSync } from 'node:sqlite';
const db = new DatabaseSync('data/lms.db');
const tables = db.prepare("SELECT name FROM sqlite_master WHERE type='table'").all().map((r) => r.name);
for (const t of tables) {
  const cols = db.prepare(`PRAGMA table_info(${t})`).all().map((c) => c.name);
  const hits = cols.filter((c) => /lesson|question|course|module/.test(c));
  if (hits.length) console.log(t.padEnd(24) + hits.join(', '));
}
