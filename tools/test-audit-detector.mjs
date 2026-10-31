// Regression test for the explanation_points_elsewhere detector.
//
// WHY
//   The detector was tuned three times on 31 October 2026 to stop it flagging
//   correct keys. Each tightening risked silencing it entirely, and a silent
//   detector is worse than a noisy one: the AZ-700 bank answered 36 questions
//   wrongly and only this check found them. So the two shapes it must catch,
//   and the four shapes it must ignore, are pinned here.
//
//   Positive: the explanation and the keyed option's own rationale describe a
//   different option (the AZ-700 defect).
//   Negative: a comparative explanation that names every option in order to
//   dismiss the alternatives, labelled Correct/Wrong rationales that agree with
//   the key, and a multi-answer item whose explanation names both keyed
//   options.
//
// Usage:
//   node tools/test-audit-detector.mjs
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const ROOT = process.cwd();

const CASES = [
  {
    id: 'az700-service-endpoint',
    expect: 'flagged',
    question: {
      prompt: 'A virtual machine must reach a storage account through a service endpoint. What must exist first?',
      options: ['Dedicated delegated subnet', 'Public IP on the vm', 'Service tag route table', 'Private dns zone'],
      correct: 1,
      explanation: 'Service endpoints use a subnet delegated to the specific Azure service, which must be empty before delegation.',
      optionReasons: [
        'A delegated subnet is how service endpoints are applied.',
        'A public IP addresses the frontend, not the service data path.',
        'Service endpoints use service tags on delegated subnets.',
        'A private dns zone is for name resolution.',
      ],
    },
  },
  {
    id: 'az700-static-address',
    expect: 'flagged',
    question: {
      prompt: 'A public IP address must stay assigned to a frontend after the frontend is deleted. Which setting should be used?',
      options: ['Set assignment static', 'Leave default dynamic', 'Use Basic sku', 'Assign via service endpoint'],
      correct: 3,
      explanation: 'A static address is reserved and stays assigned when the frontend is deleted, while a dynamic address returns to the pool.',
      optionReasons: [
        'A static allocation is reserved and survives the frontend being deleted.',
        'A dynamic address returns to the pool when the frontend is deleted.',
        'The Basic SKU limits features rather than fixing the assignment.',
        'A service endpoint is a data-path construct and does not hold an address.',
      ],
    },
  },
  {
    id: 'comparative-explanation',
    expect: 'clean',
    question: {
      prompt: 'A repository stores large design files and clones have become slow. Which solution fits?',
      options: ['Git Large File Storage', 'A deeper commit history', 'More repository forks', 'A larger release tag'],
      correct: 0,
      explanation: 'Git LFS keeps large objects outside the main history and fetches them on demand; deeper history, more forks, or a larger tag does not reduce repository size.',
      optionReasons: [
        'LFS replaces large files with pointers to an object store.',
        'More history increases the clone size.',
        'Forks duplicate the repository rather than shrink it.',
        'A tag is a label, not a storage mechanism.',
      ],
    },
  },
  {
    id: 'labelled-reasons-agree',
    expect: 'clean',
    question: {
      prompt: 'When an IAM policy and an SCP both apply, and the SCP contains an explicit deny, what is the effective permission?',
      options: ['Denied', 'Allowed if the IAM policy allows'],
      correct: 0,
      explanation: 'An explicit deny in any applicable policy overrides any allow.',
      optionReasons: ['Correct: explicit deny always wins.', 'Wrong: an allow cannot override an explicit deny.'],
    },
  },
  {
    id: 'multi-answer-names-both',
    expect: 'clean',
    question: {
      prompt: 'Which two building blocks record prompts and orchestrate calls? Select two options.',
      options: [
        'Bedrock Agents, which orchestrate model calls with tools and steps',
        'Model invocation logging, which records the prompts and the responses',
        'A static prompt template with no logging',
        'A batch inference job with no logging',
      ],
      correct: 0,
      correctIndices: [0, 1],
      explanation: 'Bedrock Agents coordinate model calls, tools and knowledge, and invocation logging records prompts and responses so they can be reviewed.',
      optionReasons: [
        'Correct: agents orchestrate the interaction between models, data sources and APIs.',
        'Correct: invocation logging captures the requests and completions.',
        'Wrong: a template alone records nothing.',
        'Wrong: a batch job does not log the interactions.',
      ],
    },
  },
  {
    id: 'comparative-with-dismissal',
    expect: 'clean',
    question: {
      prompt: 'A bank has 12 numeric columns and 5,000 labelled transactions. Which approach is the most sensible first model?',
      options: ['Classical machine learning', 'Deep neural network model', 'Transformer based architecture', 'Recurrent neural network'],
      correct: 0,
      explanation: 'A small labelled table is the natural home of classical models; deep alternatives would need far more data to earn their keep.',
      optionReasons: [
        'Tidy tabular data with a few thousand rows is where classical algorithms start strongest.',
        'A deep network on twelve columns would have many parameters for very little signal.',
        'A Transformer expects sequences of tokens, not a fixed set of numeric columns.',
        'A recurrent network is designed for ordered sequences.',
      ],
    },
  },
];

const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'audit-detector-'));
const courses = path.join(dir, 'seed', 'courses');
fs.mkdirSync(courses, { recursive: true });
fs.writeFileSync(path.join(courses, 'fixture.json'), `${JSON.stringify({
  exam: 'FIXTURE',
  slug: 'fixture',
  source: 'authored',
  title: 'Detector fixture',
  summary: '',
  description: '',
  modules: [{
    title: 'Module 1',
    lessons: [{ title: 'Lesson 1', questions: CASES.map((c) => c.question) }],
  }],
}, null, 2)}\n`, 'utf8');

const reportPath = path.join(dir, 'report.json');
execFileSync(process.execPath, [path.join(ROOT, 'tools', 'audit-question-bank.mjs'), `--json=${reportPath}`], {
  cwd: dir,
  stdio: 'pipe',
});

const report = JSON.parse(fs.readFileSync(reportPath, 'utf8'));
const flagged = new Set(report.issues.filter((i) => i.code === 'explanation_points_elsewhere').map((i) => i.index));

let failures = 0;
for (const [i, c] of CASES.entries()) {
  const got = flagged.has(i) ? 'flagged' : 'clean';
  const ok = got === c.expect;
  if (!ok) failures += 1;
  console.log(`  ${ok ? 'PASS' : 'FAIL'}  ${c.id.padEnd(28)} expected ${c.expect}, got ${got}`);
}

fs.rmSync(dir, { recursive: true, force: true });
console.log(`\n${CASES.length - failures} passed, ${failures} failed`);
process.exit(failures ? 1 : 0);
