// Register AZ-104 in the content queue and the build-state ledger, the two files
// tools/generate-content.mjs and the progress docs read. AZ-104 was not part of
// the original 52-exam queue; it was imported from the AZ-104 PDF bank.
import fs from 'node:fs';

const Q = 'C:/CertForge/data/content-queue.json';
const S = 'C:/CertForge/data/content-queue-state.json';

const queue = JSON.parse(fs.readFileSync(Q, 'utf8'));
if (!queue.queue.some((e) => e.code === 'AZ-104')) {
  const at = queue.queue.findIndex((e) => e.code === 'SC-300');
  queue.queue.splice(at === -1 ? queue.queue.length : at + 1, 0, {
    code: 'AZ-104',
    slug: 'az-104',
    courseSlug: 'az-104-microsoft-azure-administrator',
    name: 'Microsoft Certified: Azure Administrator Associate',
    vendor: 'Microsoft',
    level: 'Associate',
    questions: 0,
    lessons: 0,
    replace: false,
  });
  fs.writeFileSync(Q, `${JSON.stringify(queue, null, 2)}\n`, 'utf8');
  console.log('queue: added AZ-104 (now', queue.queue.length, 'exams)');
} else {
  console.log('queue: AZ-104 already present');
}

const state = JSON.parse(fs.readFileSync(S, 'utf8'));
state.updatedAt = new Date().toISOString();
state.exams['AZ-104'] = { status: 'done', attempts: 0, batches: 0, slug: 'az-104', questionsAtStart: 0, lessonsAtStart: 0, questions: 300, lessons: 14 };
state.exams['SC-300'] = { ...(state.exams['SC-300'] || {}), status: 'done', slug: 'sc-300', questions: 443, lessons: 16 };
fs.writeFileSync(S, `${JSON.stringify(state, null, 2)}\n`, 'utf8');
console.log('state: recorded AZ-104 and SC-300');
