import fs from 'node:fs';
const f = 'docs/KNOWLEDGE_BANK_PROGRESS.md';
let t = fs.readFileSync(f, 'utf8');
t += [
  '',
  '- EXAM CURRENCY AUDIT (user rule: no effort on retired exams, but keep them on the site for legacy users and SEO):',
  '  * data/exam-status.json is the registry: status current | scheduled | retired, the date, the successor and the vendor source it was checked against (2026-10-19).',
  '  * tools/apply-exam-audit.mjs marks the catalog, the queue and the live exams table. Nothing is deleted: retired exams stay published and indexable, now labelled.',
  '  * RETIRED: AZ-204 (31 Jul 2026 -> AI-200), AZ-500 (31 Aug 2026 -> SC-500), AI-102 (30 Jun 2026 -> AI-103), ANS-C01 (AWS Advanced Networking).',
  '  * SCHEDULED: MS-102 (LAST DAY 30 Nov 2026 - the user intends to sit it), SAP-C02 (16 Nov 2026 -> SAP-C03), DVA-C02 (30 Nov 2026 -> DVA-C03).',
  '  * MLA-C01 -> MLA-C02 (English last day was 28 Sep 2026).',
  '  * Successors registered for building: AI-200, AI-103, AWS-SAP3 (SAP-C03), AWS-DVA3 (DVA-C03), MLA-C02.',
  '  * Retired queue entries get replace=false so the runner never spends new effort on them; they are still polished, but only after every live exam is polished.',
  '  * Site: exams table gained status/retires_on/successor; the catalog row and the course page now show a RETIRED / RETIRES <date> marker and a banner. Smoke 106/106.',
  '- sc-300 polished to GOLD (443 Q, prompt 246c, 100% scenario, explanations 224c, reasons 115c, ratio 1.05). verify-polish-scope: only quiz text changed; all 443 correct answers preserved. Published with --sync (lesson ids kept, learner progress intact).',
  '',
].join('\n');
fs.writeFileSync(f, t);
console.log('ledger updated');
