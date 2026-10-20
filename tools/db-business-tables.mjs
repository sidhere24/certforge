import { DatabaseSync } from 'node:sqlite';
const db = new DatabaseSync('data/lms.db');
const rows = db.prepare("SELECT name FROM sqlite_master WHERE type = 'table'").all();
const interesting = rows.map((r) => r.name).filter((n) => /pay|order|refer|discount|entitle|licen|subscri|price|coupon/i.test(n));
console.log('business-ish tables:', interesting.join(', ') || '(none)');
for (const t of interesting) {
  const cols = db.prepare(`PRAGMA table_info(${t})`).all().map((c) => c.name);
  const n = db.prepare(`SELECT COUNT(*) n FROM ${t}`).get().n;
  console.log(`  ${t} (${n} rows): ${cols.join(', ')}`);
}
db.close();
