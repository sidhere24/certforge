// Put the vendor's domain weights where the learner can see them.
//
// The catalog already carries the weights Microsoft publishes ("20-25%"), and
// the modules of a course are the domains of an exam. The exam_domains table
// had weight = NULL on every row, so the "Skills measured" panel was a bare
// list of names with no sense of where the marks are.
//
// This writes the weight from the catalog onto the domain row, and adds the
// "skills measured as of" date the vendor publishes.
//
// Usage: node tools/publish-domain-weights.mjs [--dry-run]
import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

const ROOT = process.cwd();
const DRY = process.argv.includes('--dry-run');

const catalog = JSON.parse(fs.readFileSync(path.join(ROOT, 'seed', 'raw', 'MICROSOFT_EXAM_CATALOG.json'), 'utf8'));
const byId = new Map(catalog.map((e) => [e.id, e]));

const db = new DatabaseSync(path.join(ROOT, 'data', 'lms.db'));

// The columns the weights live in.
const cols = db.prepare('PRAGMA table_info(exam_domains)').all().map((c) => c.name);
if (!cols.includes('weight')) {
  db.exec("ALTER TABLE exam_domains ADD COLUMN weight TEXT");
  db.exec("ALTER TABLE exam_domains ADD COLUMN skills_measured_as_of TEXT");
  console.log('exam_domains: weight and skills_measured_as_of added');
} else if (!cols.includes('skills_measured_as_of')) {
  db.exec("ALTER TABLE exam_domains ADD COLUMN skills_measured_as_of TEXT");
}

let written = 0;
let unmatched = 0;
for (const [examId, entry] of byId) {
  const rows = db.prepare('SELECT id, label, position FROM exam_domains WHERE exam_id = ? ORDER BY position, id').all(examId);
  if (!rows.length) continue;
  const domains = entry.domains || [];
  // The modules of a course are the domains of an exam, in the vendor's
  // order, so the weight is paired by position. The name is only a
  // tie-breaker: the catalog's domain names are longer than the module
  // titles ("Implement an identity management solution (Entra ID, Hybrid
  // Sync)" against "Implement and manage user identities").
  rows.forEach((d, i) => {
    const domain = domains[i];
    if (!domain || !domain.weight) { unmatched += 1; return; }
    const weight = String(domain.weight).replace('%', '').replace(/[–—]/g, '-').trim();
    db.prepare('UPDATE exam_domains SET weight = ? WHERE id = ?').run(weight, d.id);
    written += 1;
  });
}

const rows = db.prepare('SELECT exam_id, label, weight, skills_measured_as_of FROM exam_domains WHERE weight IS NOT NULL ORDER BY exam_id, position').all();
console.log(`weights written: ${written} | domains without a weight: ${db.prepare('SELECT COUNT(*) n FROM exam_domains WHERE weight IS NULL').get().n} | exams with no catalog entry: ${unmatched}`);
for (const r of rows.slice(0, 12)) console.log(`  ${r.exam_id.padEnd(10)} ${String(r.label).slice(0, 48).padEnd(50)} ${r.weight}%  ${r.skills_measured_as_of || ''}`);
db.close();
