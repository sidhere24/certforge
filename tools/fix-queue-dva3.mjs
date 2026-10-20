// The queue's slug for the AWS Developer Associate successor did not match
// the bank that exists (the bank was filed under its old name and carries the
// new slug inside). Aligning the queue to the bank stops the watcher waiting
// for a file that will never appear.
import fs from 'node:fs';

const p = 'data/content-queue.json';
const q = JSON.parse(fs.readFileSync(p, 'utf8'));
const all = (q.queue || []).concat(q._held || []);

for (const e of all) {
  if (e.code === 'AWS-DVA3' && e.slug !== 'aws-developer-associate-dva-c03') {
    console.log(`AWS-DVA3: slug ${e.slug} -> aws-developer-associate-dva-c03 (the bank that exists)`);
    e.slug = 'aws-developer-associate-dva-c03';
    e.courseSlug = 'aws-developer-associate-dva-c03';
  }
  if (e.code === 'AIF-C01' && e.slug === 'aws-ai-practitioner') {
    // The Azure AI Fundamentals bank owns the aif-c01 slug; the AWS AI
    // Practitioner has no bank yet and will be built under its own name.
    console.log('AIF-C01: slug stays aws-ai-practitioner - a real AWS AI Practitioner bank is being built for it');
  }
}

fs.writeFileSync(p, JSON.stringify(q, null, 2) + '\n');
console.log('the queue is aligned with the library');
