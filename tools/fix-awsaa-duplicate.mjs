// Repair the duplicated API Gateway question in aws-solutions-architect-associate.
//
// The bank shipped with two versions of the same question ("which service
// provides a managed API layer with throttling and caching"), and the second
// one sat in a lesson about elastic compute, where an API gateway does not
// belong. It is replaced with a question that actually tests that lesson,
// keeping the same correct index (2) and the same difficulty (5) so the
// answer key is untouched.
import fs from 'node:fs';

const file = 'seed/courses/aws-solutions-architect-associate.json';
const j = JSON.parse(fs.readFileSync(file, 'utf8'));
const flat = [];
for (const m of j.modules || []) for (const l of m.lessons || []) for (const q of l.questions || []) flat.push({ m: m.title, l: m.title, q, lesson: l.title });

const marker = '[removed duplicate of the question in';
let fixed = 0;
for (const entry of flat) {
  if (!String(entry.q.prompt || '').startsWith(marker)) continue;
  const q = entry.q;
  q.prompt = 'A streaming company runs containerised video-transcoding jobs in unpredictable bursts after each broadcast, and wants to pay only for the compute it uses, with no capacity planning and no servers to size. Which compute option fits this pattern?';
  q.options = [
    'Amazon EC2 in an Auto Scaling group with a fixed baseline of instances',
    'AWS Step Functions orchestrating a fleet of EC2 instances',
    'AWS Lambda functions invoked per job',
    'Amazon SQS acting as the compute layer for the jobs',
  ];
  q.correct = 2;
  q.difficulty = 5;
  q.explanation = 'Lambda runs the code in a serverless model: you pay per invocation and the service scales with the burst, so idle time costs nothing and no capacity has to be planned. EC2 with a fixed baseline keeps paying for idle instances, Step Functions orchestrates rather than computes, and SQS is a queue, not compute.';
  q.optionReasons = [
    'Wrong: an Auto Scaling group still keeps a baseline of instances running and bills for them.',
    'Wrong: Step Functions orchestrates workflows, it does not run the workload itself.',
    'Correct: Lambda bills per invocation and scales out with the burst, with nothing to size.',
    'Wrong: SQS buffers messages between services, it is not a compute layer.',
  ];
  fixed += 1;
  console.log(`replaced the duplicate in ${entry.lesson} (correct index ${q.correct}, difficulty ${q.difficulty})`);
}
if (fixed) fs.writeFileSync(file, `${JSON.stringify(j, null, 2)}\n`);
console.log(`\n${fixed} question(s) replaced`);
