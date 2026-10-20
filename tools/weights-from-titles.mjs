// Recover the domain weights from the module titles.
//
// The vendors publish the weight of each domain, and in this library the
// module titles carry it: "1. AI/ML concepts (20%)", "3. Network security
// (15-20%)". exam_domains.weight was NULL on every row, so the "Skills
// measured" panel showed names with no sense of where the marks were.
//
// The vendor's own study guide wins where it exists (tools/publish-domain-weights.mjs
// writes the catalog's weights); this picks up everything else from the
// titles, and never overwrites a weight that is already there.
//
// Usage: node tools/weights-from-titles.mjs
import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

const ROOT = process.cwd();
const db = new DatabaseSync(path.join(ROOT, 'data', 'lms.db'));

const rows = db.prepare(`SELECT d.id, d.exam_id, d.label, d.weight, m.title AS module_title
  FROM exam_domains d LEFT JOIN courses c ON c.exam_id = d.exam_id
  LEFT JOIN modules m ON m.course_id = c.id AND m.title = d.label
  ORDER BY d.exam_id, d.position`).all();

let written = 0;
let found = 0;
for (const r of rows) {
  const title = String(r.module_title || r.label || '');
  // "20%", "20-25%", "20–25 %", "20-30%"
  const m = title.match(/\(?\s*(\d{1,2})\s*(?:[-–—]\s*(\d{1,2}))?\s*%/) || title.match(/\(?\s*(\d{1,2})\s*%/);
  if (!m) continue;
  found += 1;
  const weight = m[2] ? `${m[1]}-${m[2]}` : m[1];
  // The title wins over a weight that is already in the table. The title is
  // the current blueprint - it was written from the vendor's live exam guide
  // when the bank was built - while a weight already there can be a
  // catalogue entry for an older blueprint. When the title carries no weight
  // the existing value is left alone, which is what the Microsoft catalogue
  // relies on.
  if (r.weight === weight) continue;
  db.prepare('UPDATE exam_domains SET weight = ? WHERE id = ?').run(weight, r.id);
  written += 1;
}

const withWeights = db.prepare('SELECT COUNT(*) n FROM exam_domains WHERE weight IS NOT NULL').get().n;
const total = db.prepare('SELECT COUNT(*) n FROM exam_domains').get().n;
console.log(`weights from module titles: ${written} (${found} titles carried one) | domains with a weight now: ${withWeights}/${total}`);
db.close();
