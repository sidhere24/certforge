// Retire seed/courses/200-301.json.
//
// The file is named for Cisco CCNA 200-301 but its slug is
// `az-900-azure-fundamentals` and every question is AZ-900. The live catalogue
// already carries `az-900-microsoft-azure-fundamentals` (seed/courses/az-900.json,
// 341 questions, gold standard, all three contract domains). Keeping both would
// publish two AZ-900 courses under two slugs, and the blueprint of record flags
// this file for module titles that do not match the AZ-900 contract.
//
// The questions are not deleted: twelve of them are ambiguous or malformed
// (options that name a category such as "Azure compute" instead of a service,
// keys with two defensible answers, and reasons carrying junk tokens such as
// "NRDBS" and "CACH"), and the rest duplicate concepts the 341-question bank
// already teaches at gold standard. They are recorded here so a later rewrite
// can lift any item worth keeping.
//
// Usage: node tools/retire-duplicate-bank.mjs [--apply]
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const FILE = 'seed/courses/200-301.json';
const OUT = 'data/question-review/retired-duplicate-banks.json';
const APPLY = process.argv.includes('--apply');

if (!fs.existsSync(path.join(ROOT, FILE))) {
  console.log(`${FILE} is already gone; nothing to do.`);
  process.exit(0);
}

const bank = JSON.parse(fs.readFileSync(path.join(ROOT, FILE), 'utf8'));

// Per-question defects found by reading every item against the AZ-900 skills
// outline. A question with no entry here is accurate but duplicates a concept
// already covered by the live bank.
const defects = {
  'Which cloud deployment model describes resources exclusively used by a single organization?': null,
  'Which cloud deployment model describes resources available to the general public?': null,
  'Which cloud deployment model combines private and public resources while maintaining data integration?': null,
  'Which cloud deployment model is shared among multiple organizations with a common purpose, such as an industry consortium?': null,
  'Which Azure service provides on-demand, scalable compute resources?': 'Option A is "Azure compute", a category rather than a service, so the item cannot be answered as written.',
  'Which Azure service is used to store unstructured data such as blobs?': 'Every distractor names a service category ("Azure compute", "Azure networking"), and the wording "such as blobs" gives the answer away.',
  'Which Azure networking service provides a virtual network isolation for resources?': null,
  'Which Azure service manages user identities and access to cloud resources?': 'Distractors again name categories rather than services.',
  'Which of the following best describes the pay-as-you-go pricing model in cloud services?': null,
  'Which benefit describes the ability of cloud services to automatically add or remove resources based on demand?': null,
  'Which cloud benefit reduces capital expenditure by eliminating the need for on-premises hardware?': 'Two options are defensible: "Operational cost model" is the capex-to-opex shift, and "Pay-as-you-go" is one instance of it.',
  'Which of the following is a key advantage of cloud services for businesses needing rapid innovation?': 'Soft judgement call with no published criterion; "Managed services" is not the only defensible answer.',
  'Which cloud characteristic ensures that data is protected against accidental loss or corruption?': '"Redundancy" also protects against loss, so the key of "Durability" is not the only defensible answer.',
  'Which security principle ensures that data is accessible only to authorized users?': null,
  'Which security principle ensures that data remains unchanged and accurate?': null,
  'Which Azure service helps ensure data confidentiality by encrypting data at rest?': 'Azure Key Vault stores and manages keys; it does not itself encrypt data at rest, so the stem and key disagree. Option D is a concept, not a service.',
  'Which security principle ensures that systems and data are available when needed?': null,
  'Which Azure compute service is best suited for running a traditional Windows Server application with full control over the operating system?': null,
  'Which service provides a fully managed platform for building and hosting web apps without managing infrastructure?': null,
  'Which Azure compute offering is ideal for executing event-driven code in response to events such as HTTP requests?': null,
  'Which service would you choose to run a large-scale batch processing workload, such as rendering images?': null,
  'Which Azure compute service provides serverless container orchestration without managing virtual machines or Kubernetes clusters?': 'Azure Container Instances runs containers but does not orchestrate them, so "orchestration" in the stem is wrong.',
  'Which Azure storage service is best suited for storing large amounts of unstructured data, such as images and videos?': null,
  'Which storage service provides persistent block-level storage for Azure Virtual Machines?': null,
  'Which Azure storage service offers shared file shares accessible via SMB and NFS protocols?': null,
  'Which redundancy option replicates data within a single region and ensures zero latency for read operations?': 'ZRS also replicates within a single region, and "zero latency" is not a published guarantee, so LRS is not the only defensible key.',
  'Which storage tier is most cost-effective for data that is accessed less frequently and for at least 30 days?': null,
  'Which type of database does Azure Cosmos DB primarily provide?': 'Mixes a service name with the database type it asks for, and repeats the next question.',
  'Which Azure database offering is best described as a multi-model, globally distributed NoSQL database?': 'Same mixed option set as the previous item, so the key depends on reading the stem very literally.',
  'Which Azure database service is best suited for traditional relational, transactional workloads?': 'Key and options are sound, but the reasons carry junk tokens ("NRDBS", "CACH", "BLOB") that would need rewriting.',
  'Which Azure database service would you choose for a scenario requiring massive scale-out and low-latency reads across multiple regions?': 'Key and options are sound, but the reasons carry junk tokens ("NRDBS", "SQLD", "CACH", "BLOB") that would need rewriting.',
  'Which Azure database category is best suited for big data analytics and data warehousing?': null,
  'Which Azure networking service provides an isolated IP space for Azure resources?': null,
  'Which service distributes traffic across multiple VMs at the transport layer (TCP/UDP)?': null,
  'Which Azure service provides a web application firewall and HTTP/HTTPS routing?': null,
  'Which service offers global traffic routing and CDN capabilities for web applications?': null,
  'Which Azure service provides site-to-site encrypted connectivity over the public internet?': null,
};

const records = [];
const normalise = (s) => String(s || '')
  .replace(/[\u2010\u2011\u2012\u2013\u2014]/g, '-')
  .replace(/\s+/g, ' ')
  .trim();
const defectsByNorm = new Map(Object.entries(defects).map(([k, v]) => [normalise(k), v]));
for (const m of bank.modules || []) {
  for (const l of m.lessons || []) {
    for (const q of l.questions || []) {
      const prompt = normalise(q.prompt);
      const known = defectsByNorm.has(prompt);
      const note = known ? defectsByNorm.get(prompt) : 'not reviewed';
      records.push({
        file: FILE,
        slug: bank.slug,
        moduleTitle: m.title,
        lessonTitle: l.title,
        question: {
          prompt: q.prompt,
          options: q.options,
          correct: q.correct,
          correctIndices: q.correctIndices,
          explanation: q.explanation,
          optionReasons: q.optionReasons || q.r || [],
        },
        disposition: note === null ? 'accurate_but_duplicate' : 'needs_rewrite',
        note: note === null
          ? 'Accurate, but the live az-900 bank already teaches this concept at gold standard; keep only if it is rewritten to that standard.'
          : note,
        retiredAt: new Date().toISOString(),
        retiredBecause: 'duplicate AZ-900 bank under a CCNA filename and a second slug; module titles do not match the AZ-900 contract',
      });
    }
  }
}

const unresolved = records.filter((r) => r.note === 'not reviewed');
if (unresolved.length) {
  console.error(`Refusing to retire: ${unresolved.length} question(s) have no review verdict.`);
  for (const r of unresolved) console.error(`  ${String(r.question.prompt).slice(0, 100)}`);
  process.exit(1);
}

const needsRewrite = records.filter((r) => r.disposition === 'needs_rewrite').length;
console.log(`questions recorded: ${records.length}`);
console.log(`  needs a rewrite: ${needsRewrite}`);
console.log(`  accurate but duplicate: ${records.length - needsRewrite}`);

if (!APPLY) {
  console.log('\nDry run. Re-run with --apply to write the review record and remove the seed file.');
  process.exit(0);
}

let existing = [];
if (fs.existsSync(path.join(ROOT, OUT))) {
  try { existing = JSON.parse(fs.readFileSync(path.join(ROOT, OUT), 'utf8')); } catch { existing = []; }
  if (!Array.isArray(existing)) existing = [];
}
// Keep the file idempotent: replace any earlier record for this bank.
const kept = existing.filter((r) => r.file !== FILE && r.slug !== bank.slug);
fs.mkdirSync(path.dirname(path.join(ROOT, OUT)), { recursive: true });
fs.writeFileSync(path.join(ROOT, OUT), JSON.stringify([...kept, ...records], null, 2) + '\n', 'utf8');
console.log(`review record: ${OUT} (${kept.length + records.length} item(s))`);

fs.unlinkSync(path.join(ROOT, FILE));
console.log(`removed: ${FILE}`);
