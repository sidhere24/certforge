import fs from 'node:fs';
const f = 'docs/KNOWLEDGE_BANK_PROGRESS.md';
let t = fs.readFileSync(f, 'utf8');
t += [
  '',
  '- KILO CHECK (aws-solutions-architect-associate): Kilo was 45% through the file (123 of 270 prompts rewritten) at 00:46, not finished. Answer key intact: 0 correct indices changed, 0 difficulty labels changed, question count 270 -> 270. It exposed a PRE-EXISTING build defect - the bank shipped with two versions of the same question ("which service provides a managed API layer with throttling and caching", correct index 3 in one lesson and 2 in another) - and the second one sat in a lesson about elastic compute. Repaired: the later copy is now a real elastic-compute question (Lambda vs Auto Scaling / Step Functions / SQS) with the same correct index (2) and difficulty (5). Validator: 0 errors, 0 warnings. Published.',
  '- Duplicate-option guard added to tools/polish-exam.mjs (a question with two identical options is now kept at its original wording instead of being written). The guard landed after a ccnp-cyb polish run had already started, so that file picked up 2 duplicated-option questions; they will be restored from the pre-polish snapshot and the file re-run under the new code.',
  '- tools/scan-duplicate-options.mjs scans every built file (11,344 questions) for repeated options - the one defect the validator calls "NOT SAFE TO SEED". tools/fix-duplicate-questions.mjs and tools/restore-duplicated-questions.mjs repair them from a pre-polish snapshot.',
  '- SF-ADM (Salesforce Certified Platform Administrator, 391 Q) and ITIL4-FDN (233 Q) built by the free minimax route came out GOLD on the first attempt - the build spec upstream is doing its job. Both published.',
  '',
].join('\n');
fs.writeFileSync(f, t);
console.log('ledger updated');
