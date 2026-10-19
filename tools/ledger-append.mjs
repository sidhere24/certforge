import fs from 'node:fs';
const f = 'docs/KNOWLEDGE_BANK_PROGRESS.md';
let t = fs.readFileSync(f, 'utf8');
t += [
  '',
  '- VENDOR GROUPING (user request): every exam now carries a canonical vendor. The site used to GUESS the vendor from the exam code prefix, which only knew Microsoft, AWS, Cisco and Google Cloud - so 30+ exams from Oracle, SAP, Salesforce, ServiceNow, CompTIA, Red Hat, Kubernetes, HashiCorp, Snowflake, Databricks and PeopleCert all collapsed into one "Other" bucket, and the Vendors page listed only three names.',
  '    Now: seed/raw/MICROSOFT_EXAM_CATALOG.json carries `vendor` on all 92 exams; seed/raw/VENDOR_GROUPS.json is the generated manifest; the exams table gained a vendor column; the catalog filter chips and the /vendors page both group by the real vendor. 10 vendors have courses today: Microsoft 22, Cisco 17, AWS 12, Google Cloud 12, CompTIA 2, Oracle 2, Salesforce 2, PeopleCert 2, SAP 1, and the rest appear as their banks land.',
  '    Also fixed: 8 exams whose numeric code could not be confirmed were showing a sentence where the badge code belongs - they now show their own id, with the "confirm the code" note moved into the description.',
  '- Batch publisher: tools/verify-publish-batch.mjs runs the strict validator, gold check, duplicate-option scan and answer-key diff over a list of files and publishes only the ones that pass. It published 6 banks in one pass (pl-300, ms-203, ccie-ent, ct-linux-plus, or-ocaa-1072, aws-ai-practitioner) with 0 answer-key movements.',
  '- AZ-305: the build agent found our catalog still had the pre-April-2026 three-domain outline; the current guide has four domains (identity/governance/monitoring 25-30%, data storage 20-25%, business continuity 15-20%, infrastructure 30-35%). The catalog now matches the live guide.',
  '',
].join('\n');
fs.writeFileSync(f, t);
console.log('ledger updated');
