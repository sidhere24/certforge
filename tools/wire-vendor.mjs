import fs from 'node:fs';
import path from 'node:path';
const ROOT = process.cwd();

// 1. the exams table learns the vendor
let db = fs.readFileSync('src/db.js', 'utf8');
if (!db.includes("addColumnIfMissing(database, 'exams', 'vendor'")) {
  db = db.replace(
    "    addColumnIfMissing(database, 'exams', 'successor', 'successor TEXT');",
    "    addColumnIfMissing(database, 'exams', 'successor', 'successor TEXT');\n" +
    "    // The vendor an exam belongs to. The pages group by it, so it is a fact on\n" +
    "    // the exam rather than a guess made from the exam code.\n" +
    "    addColumnIfMissing(database, 'exams', 'vendor', \"vendor TEXT NOT NULL DEFAULT 'Other'\");");
  fs.writeFileSync('src/db.js', db);
  console.log('db.js: exams.vendor column added');
}

// 2. the seeder writes it
let seed = fs.readFileSync('seed/build-seed.js', 'utf8');
if (!seed.includes('e.vendor')) {
  seed = seed.replace(
    "        `INSERT OR REPLACE INTO exams(id, short_code, name, level, workload_hours, passing_score, description, badge_class, position, status, retires_on, successor)\n         VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,",
    "        `INSERT OR REPLACE INTO exams(id, short_code, name, level, workload_hours, passing_score, description, badge_class, position, status, retires_on, successor, vendor)\n         VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,");
  seed = seed.replace(
    "        e.status || 'current', e.retiresOn || null, e.successor || null,",
    "        e.status || 'current', e.retiresOn || null, e.successor || null, e.vendor || 'Other',");
  fs.writeFileSync('seed/build-seed.js', seed);
  console.log('build-seed.js: vendor written on import');
}

// 3. the course list carries the exam's vendor
let q = fs.readFileSync('src/queries.js', 'utf8');
if (!q.includes('e.vendor AS exam_vendor')) {
  q = q.replace(
    "            e.status AS exam_status, e.retires_on AS exam_retires_on, e.successor AS exam_successor,",
    "            e.status AS exam_status, e.retires_on AS exam_retires_on, e.successor AS exam_successor,\n            e.vendor AS exam_vendor,");
  fs.writeFileSync('src/queries.js', q);
  console.log('queries.js: courses carry the exam vendor');
}

// 4. backfill the vendor on the rows already in the live database
const { DatabaseSync } = await import('node:sqlite');
const cat = JSON.parse(fs.readFileSync('seed/raw/MICROSOFT_EXAM_CATALOG.json', 'utf8'));
const vendorById = Object.fromEntries(cat.map((e) => [e.id, e.vendor || 'Other']));
const live = new DatabaseSync(path.join(ROOT, 'data', 'lms.db'));
try { live.exec("ALTER TABLE exams ADD COLUMN vendor TEXT NOT NULL DEFAULT 'Other'"); } catch { /* already there */ }
const rows = live.prepare('SELECT id FROM exams').all();
let n = 0;
for (const r of rows) {
  const v = vendorById[r.id];
  if (!v) continue;
  live.prepare('UPDATE exams SET vendor = ? WHERE id = ?').run(v, r.id);
  n += 1;
}
console.log(`live database: ${n} exam row(s) given their vendor`);
live.close();
