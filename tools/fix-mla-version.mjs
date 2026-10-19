// Point the AWS Machine Learning exam at the current version (MLA-C02) and make
// sure the queue builds it. MLA-C01's last day in English was 28 Sep 2026.
import fs from 'node:fs';

const catPath = 'seed/raw/MICROSOFT_EXAM_CATALOG.json';
const qPath = 'data/content-queue.json';
const cat = JSON.parse(fs.readFileSync(catPath, 'utf8'));
const q = JSON.parse(fs.readFileSync(qPath, 'utf8'));

const e = cat.find((x) => x.id === 'AWS-MLA');
if (e) {
  e.code = 'MLA-C02';
  e.shortCode = 'MLA-C02';
  e.name = 'AWS Certified Machine Learning Engineer – Associate (MLA-C02)';
  e.description = 'AWS Certified Machine Learning Engineer - Associate, exam version MLA-C02 (generative AI, agentic AI and foundation-model workloads). MLA-C01 was the previous version.';
  e.studyGuideUrl = 'https://aws.amazon.com/blogs/training-and-certification/september-2026-new-offerings/';
  console.log('catalog: AWS-MLA -> MLA-C02');
}
const qe = q.queue.find((x) => x.code === 'MLA-C01');
if (qe) {
  qe.code = 'MLA-C02';
  qe.name = 'AWS Certified Machine Learning Engineer – Associate (MLA-C02)';
  qe.replace = true; // nothing built for it yet - this one IS worth building
  console.log('queue: MLA-C01 -> MLA-C02 (replace=true, needs building)');
}
fs.writeFileSync(catPath, JSON.stringify(cat, null, 2) + '\n');
fs.writeFileSync(qPath, JSON.stringify(q, null, 2) + '\n');
