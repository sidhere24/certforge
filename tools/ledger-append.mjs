import fs from 'node:fs';
const f = 'docs/KNOWLEDGE_BANK_PROGRESS.md';
let t = fs.readFileSync(f, 'utf8');
t += [
  '',
  '- FEATURE (user request): a wrong answer now sends the learner to the topic. src/queries.js gains questionTopic()/questionTopics() (question -> lesson -> exam domain label), src/routes/quiz.js and src/routes/practice.js render a "Review this topic" link per missed question plus a "Topics to review" panel and a primary CTA, src/routes/learn.js gained id="content" on the content section so the link lands on the material. New regression test tools/test-review-links.mjs (14 checks, all pass).',
  '- Also fixed a pre-existing bug: exam_domains.sections holds section keys, not question ids, so the quiz domain breakdown never matched anything. It now resolves through the lesson that teaches the question.',
  '- Smoke test: 106 passed / 0 failed. One brittle assertion replaced (it needed a lesson whose interview answer happens to contain markdown bullets; 0 of 461 lessons do now) - the rendering rule is tested on renderText directly instead.',
  '- AZ-500 note: Microsoft retired the AZ-500 exam on 2026-08-31. The bank was built from the last official domain set (Jan 2026) and stays as study material, but the queue should carry a current exam next (AZ-305 etc).',
  '',
].join('\n');
fs.writeFileSync(f, t);
console.log('ledger updated');
