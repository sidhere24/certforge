// The AWS successor exams.
//
// AWS replaced two of its exam codes: SAP-C02 becomes SAP-C03 (live 17 Nov
// 2026) and DVA-C02 becomes DVA-C03 (live 1 Dec 2026). The banks we built
// cover the same exam - the domains and the weights are the same - so they
// are relabelled to the current code rather than built twice.
//
// The catalog's successor entries had no domains, which is why their weights
// could never be published; they are filled in from the exam they replace.
//
// AWS-DOP (DOP-C02) is still current, so that bank is left alone.
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const catPath = path.join(ROOT, 'seed', 'raw', 'MICROSOFT_EXAM_CATALOG.json');
const cat = JSON.parse(fs.readFileSync(catPath, 'utf8'));
const byId = new Map(cat.map((e) => [e.id, e]));

for (const [oldId, newId] of [['AWS-SAP', 'AWS-SAP3'], ['AWS-DVA', 'AWS-DVA3']]) {
  const oldE = byId.get(oldId);
  const newE = byId.get(newId);
  if (!oldE || !newE) continue;
  if (!newE.domains || !newE.domains.length) {
    newE.domains = oldE.domains;
    newE.passingScore = oldE.passingScore;
    newE.workloadHours = oldE.workloadHours;
    console.log(`${newId}: domains and weights copied from ${oldId} (${newE.domains.length} domains)`);
  }
  newE.level = oldE.level;
  newE.badgeClass = oldE.badgeClass;
}
fs.writeFileSync(catPath, JSON.stringify(cat, null, 2) + '\n');

const FILES = [
  { file: 'aws-solutions-architect-professional.json', exam: 'AWS-SAP3', old: 'AWS-SAP', slug: 'aws-solutions-architect-professional-c03' },
  { file: 'aws-developer-associate.json', exam: 'AWS-DVA3', old: 'AWS-DVA', slug: 'aws-developer-associate-dva-c03' },
];

for (const f of FILES) {
  const p = path.join(ROOT, 'seed', 'courses', f.file);
  if (!fs.existsSync(p)) { console.log(`${f.file}: not there`); continue; }
  const j = JSON.parse(fs.readFileSync(p, 'utf8'));
  if (j.exam === f.exam) { console.log(`${f.file}: already ${f.exam}`); continue; }
  j.exam = f.exam;
  j.slug = f.slug;
  fs.writeFileSync(p, JSON.stringify(j, null, 2) + '\n');
  console.log(`${f.file}: exam ${f.old} -> ${f.exam}, slug -> ${f.slug}`);
}
