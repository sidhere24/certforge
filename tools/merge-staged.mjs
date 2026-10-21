// Merge what the builders staged.
//
// A builder that is working in the same repository as another builder must
// not write to the shared registry files: one reads, one writes, and the
// second write loses the first. So a builder writes its additions to
// seed/raw/staged/ and the orchestrator merges them.
//
//   <name>.contract.json   one exam entry per exam, in the shape used by
//                           seed/raw/EXAM_CONTRACTS.json
//   <name>.catalog.json    one entry per exam, in the shape used by
//                           seed/raw/MICROSOFT_EXAM_CATALOG.json
//   <name>.queue.json      one entry per exam, in the shape used by
//                           data/content-queue.json
//
// Usage:
//   node tools/merge-staged.mjs            (report)
//   node tools/merge-staged.mjs --apply

import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const STAGED = path.join(ROOT, 'seed', 'raw', 'staged');
const APPLY = process.argv.includes('--apply');

if (!fs.existsSync(STAGED)) {
  console.log('  nothing is staged');
  process.exit(0);
}

const files = fs.readdirSync(STAGED).filter((f) => f.endsWith('.json')).sort();
if (!files.length) { console.log('  nothing is staged'); process.exit(0); }

const contractsFile = path.join(ROOT, 'seed', 'raw', 'EXAM_CONTRACTS.json');
const catalogFile = path.join(ROOT, 'seed', 'raw', 'MICROSOFT_EXAM_CATALOG.json');
const queueFile = path.join(ROOT, 'data', 'content-queue.json');

const contracts = JSON.parse(fs.readFileSync(contractsFile, 'utf8'));
const catalog = JSON.parse(fs.readFileSync(catalogFile, 'utf8'));
const queue = JSON.parse(fs.readFileSync(queueFile, 'utf8'));
const queueList = Array.isArray(queue) ? queue : (queue.exams || queue.queue || []);

const added = { contracts: [], catalog: [], queue: [] };
const clashes = [];

for (const file of files) {
  let data;
  try { data = JSON.parse(fs.readFileSync(path.join(STAGED, file), 'utf8')); }
  catch (err) { console.log(`  ! ${file} is not valid JSON: ${err.message}`); continue; }

  if (file.includes('.contract.')) {
    for (const [id, c] of Object.entries(data)) {
      if (contracts[id]) {
        clashes.push(`${id}: a contract already exists (the staged one is not applied)`);
        continue;
      }
      contracts[id] = c;
      added.contracts.push(id);
    }
  } else if (file.includes('.catalog.')) {
    // One entry, or a list of them, or a map of them - all three shapes have
    // been used by builders, so all three are read.
    const entries = Array.isArray(data) ? data
      : (data?.id ? [data] : Object.values(data));
    for (const e of entries) {
      if (!e?.id) continue;
      const existing = catalog.findIndex((x) => x.id === e.id);
      if (existing >= 0) {
        clashes.push(`${e.id}: a registry entry already exists (the staged one is not applied)`);
        continue;
      }
      catalog.push(e);
      added.catalog.push(e.id);
    }
  } else if (file.includes('.queue.')) {
    const entries = Array.isArray(data) ? data
      : (data?.code || data?.id ? [data] : Object.values(data));
    for (const e of entries) {
      const code = e.code || e.id;
      if (!code) continue;
      if (queueList.some((q) => (q.code || q.id) === code)) {
        clashes.push(`${code}: a queue entry already exists (the staged one is not applied)`);
        continue;
      }
      queueList.push(e);
      added.queue.push(code);
    }
  } else {
    console.log(`  ! ${file} is not a staged contract, catalogue or queue file - skipped`);
  }
}

if (clashes.length) {
  console.log('  not applied, because the registry already has them:');
  for (const c of clashes) console.log(`    ${c}`);
}

for (const [what, list] of Object.entries(added)) {
  if (!list.length) continue;
  console.log(`  ${what}: ${list.join(', ')}`);
}

if (APPLY && (added.contracts.length || added.catalog.length || added.queue.length)) {
  fs.writeFileSync(contractsFile, `${JSON.stringify(contracts, null, 2)}\n`);
  fs.writeFileSync(catalogFile, `${JSON.stringify(catalog, null, 2)}\n`);
  fs.writeFileSync(queueFile, `${JSON.stringify(queue, null, 2)}\n`);
  console.log('\n  the registry now carries what the builders staged');
} else {
  console.log('\n  (dry run - nothing was written)');
}
