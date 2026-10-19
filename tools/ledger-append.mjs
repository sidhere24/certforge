import fs from 'node:fs';
const f = 'docs/KNOWLEDGE_BANK_PROGRESS.md';
let t = fs.readFileSync(f, 'utf8');
t += [
  '',
  '- FIX 1 (user reported): catalogue search only matched exact codes. "SC - 300" now finds SC-300, as do "SC 300", "sc300", "SAA C03" and "ccnp ent" - both the query and each row are reduced to letters+digits before comparison. The server puts a normalised data-search key on every row; the browser matches on it.',
  '- FIX 2 (user reported): the Microsoft vendor chip looked blank and selecting it emptied the list. Root cause: the browser was running a CACHED app.js (the old filter) against a freshly rendered page. Fixed three ways: (a) assets now send an ETag and are served cache-control: public, max-age=0, must-revalidate, (b) every asset URL is versioned (/assets/app.js?v=<hash of the file>) so a stale bundle can never be reused, (c) the filter refuses to empty the list for a chip that matches no row, and a "no course matches" message appears instead of a blank page.',
  '- New regression test tools/test-catalog-search.mjs (24 checks: every chip has a label and a count, every chip matches rows, six search spellings, the empty state, the ETag and the revalidate header). Browser-verified end to end. Smoke 106/106.',
  '- AI-200 built to GOLD on the first attempt (179 Q, 244c prompts, 100% scenario, 231c explanations, ratio 0.96) - the gold build spec is working. OR-SQL-071 built (219 Q, 16 official Oracle topic groups) and published; it is on the polish backlog.',
  '',
].join('\n');
fs.writeFileSync(f, t);
console.log('ledger updated');
