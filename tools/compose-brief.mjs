// ===========================================================================
//  Compose the brief for a builder.
//
//  This is the task-level half of the harness.
//
//  A harness is the system around a model that enables it to act as an
//  agent. Harness² (Google Research) refines that system in two directions:
//  at the task level, for the job in hand, and at the harnessing level,
//  carrying lessons into the next job.
//
//  The harnessing level here is docs/BUILD_LESSONS.md - the things that are
//  true now, learned from failures. The task level is this file: the brief a
//  builder receives is composed from
//
//    1. the canonical harness (docs/BANK_BUILDER_HARNESS.md),
//    2. the lessons that bear on this exam's vendor and subject,
//    3. the probes - what builders had to work out for this family, which is
//       the part that is specific to a vendor and cannot be written down
//       until somebody has tried it.
//
//  A probe is a friction note: "the exam guide is a PDF, not a page", "the
//  vendor publishes weights as ranges", "the catalogue entry does not exist
//  yet". Once a builder hits the same thing twice, it belongs here, and the
//  next builder for that family is told before it starts.
//
//  Usage:
//    node tools/compose-brief.mjs ISC2-CISSP      the brief for one exam
//    node tools/compose-brief.mjs --exam=AWS-SAA
//    node tools/compose-brief.mjs --list           what has been probed
// ===========================================================================
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const PROBE_DIR = path.join(ROOT, 'docs', 'probes');
const LESSONS = path.join(ROOT, 'docs', 'BUILD_LESSONS.md');

const arg = (name) => process.argv.find((a) => a.startsWith(`--${name}=`))?.slice(name.length + 3);
const wanted = arg('exam') || (process.argv[2] && !process.argv[2].startsWith('--') ? process.argv[2] : null);

if (process.argv.includes('--list')) {
  if (!fs.existsSync(PROBE_DIR)) { console.log('  nothing has been probed yet'); process.exit(0); }
  for (const f of fs.readdirSync(PROBE_DIR).sort()) {
    const text = fs.readFileSync(path.join(PROBE_DIR, f), 'utf8');
    const heading = text.split('\n').find((l) => l.startsWith('#')) || f;
    const count = (text.match(/^## /gm) || []).length;
    console.log(`  ${f.padEnd(34)} ${count} note(s)  ${heading.replace(/^#+\s*/, '')}`);
  }
  process.exit(0);
}

if (!wanted) {
  console.error('usage: compose-brief.mjs <exam-code> | --exam=<code> | --list');
  process.exit(2);
}

// The exam, and everything we know about it.
const contracts = JSON.parse(fs.readFileSync('seed/raw/EXAM_CONTRACTS.json', 'utf8'));
const catalog = JSON.parse(fs.readFileSync('seed/raw/MICROSOFT_EXAM_CATALOG.json', 'utf8'));
const contract = contracts[wanted];
const entry = catalog.find((e) => e.id === wanted);

console.log('='.repeat(78));
console.log(`THE BRIEF FOR ${wanted}`);
console.log('='.repeat(78));

if (!contract) {
  console.log(`
THE EXAM HAS NO CONTRACT YET. That is the first job.

Read the vendor's own certification page and the exam outline it links to
(outline PDFs are usually the authority - the page is often a summary).
Record what the vendor publishes:

  - the exam code and the exact name
  - the domains, in the vendor's own words
  - the weight of each domain, and where the vendor publishes none, none
  - the item count, the time, and the item types
  - the pass mark, and the scale it is on, if the vendor publishes one

Then write the contract into seed/raw/EXAM_CONTRACTS.json in this shape:

  "${wanted}": {
    "vendor": "...",
    "examUrl": "...",
    "logistics": { "items": 0, "minutes": 0, "passMark": null, "scale": null, "itemTypes": ["multiple choice"] },
    "domains": [ { "name": "...", "weight": null } ],
    "style": { "scenarioShare": 40, "promptChars": [200, 280], "explanationChars": [200, 260], "reasonChars": [95, 120], "notes": "..." },
    "notes": "..."
  }

and the matching catalogue entry into seed/raw/MICROSOFT_EXAM_CATALOG.json, and
the queue entry into data/content-queue.json. Without all three the bank
cannot be published: the validator refuses a course whose exam is not in the
registry, and the site cannot link to an exam it has never heard of.
`);
} else {
  console.log(`
THE EXAM
  ${contract.vendor} - ${entry?.name || wanted}
  ${contract.examUrl}
  ${contract.logistics.items} items, ${contract.logistics.minutes} minutes${contract.logistics.passMark ? `, pass mark ${contract.logistics.passMark}${contract.logistics.scale ? ` of ${contract.logistics.scale}` : ''}` : ' - no published pass mark'}
  Item types: ${(contract.logistics.itemTypes || []).join(', ')}

THE DOMAINS AS THE VENDOR PUBLISHES THEM
${(contract.domains || []).map((d) => `  ${d.weight ? `${d.weight.padEnd(8)}` : '         '} ${d.name}`).join('\n')}

  Where the weight is blank the vendor publishes none, and the bank must not
  show a percentage. Where it is there, it is the vendor's number.
`);
}

// The probes for this family: what builders had to work out.
//
// The family is the vendor, because that is how the people who hit a problem
// file it: "the Linux Foundation's exam guide is a PDF" is a note about the
// Linux Foundation, not about one exam. Where a file is named after the
// vendor it is used; the code prefix is the fallback.
if (fs.existsSync(PROBE_DIR)) {
  const vendor = String(contract?.vendor || '').toLowerCase();
  const prefix = wanted.split('-')[0].toLowerCase();
  const files = fs.readdirSync(PROBE_DIR).filter((f) => {
    const name = f.toLowerCase();
    if (name === 'general.md') return true;
    if (vendor && name.includes(vendor.replace(/\s+/g, '').replace(/[^a-z0-9]/g, ''))) return true;
    return name.includes(prefix);
  });
  if (files.length) {
    console.log('WHAT THE LAST BUILDERS HAD TO WORK OUT FOR THIS FAMILY');
    for (const f of files) {
      console.log(`\n--- ${f} ---`);
      console.log(fs.readFileSync(path.join(PROBE_DIR, f), 'utf8').trim());
    }
    console.log('');
  } else {
    console.log('\nNo probes for this family yet. If you hit something a builder would hit\nagain, write it down in docs/probes/ and the next one will not.\n');
  }
}

// The lessons, in full: they are short and they are the memory.
if (fs.existsSync(LESSONS)) {
  console.log('WHAT THE LAST BUILDERS LEARNED');
  console.log(fs.readFileSync(LESSONS, 'utf8').trim());
}

console.log('\n' + '='.repeat(78));
console.log('The full brief, with the rules, is in docs/BANK_BUILDER_HARNESS.md.');
console.log('The gates are in docs/BUILD_GATES.md.');
console.log('The feedback you must read first is in tools/feedback-report.mjs.');
console.log('='.repeat(78));
