import fs from 'node:fs';
const q = JSON.parse(fs.readFileSync('data/content-queue.json', 'utf8'));
const list = q.queue.concat(q._held || []);
for (const e of list) {
  if (['AZ-500', 'AZ-104', 'SC-400', 'AI-102', 'AZ-204'].includes(e.code)) {
    console.log(JSON.stringify(e));
  }
}
console.log('--- keys ---', Object.keys(q));
