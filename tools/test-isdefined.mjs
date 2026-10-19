// Does the definition matcher recognise the shapes a definition actually
// takes? A matcher that misses real definitions makes the gate lie.
import { isDefined } from './check-teaching-content.mjs';

const CASES = [
  ['- **RTO** - the maximum time to restore service', true],
  ['- **RTO** (Recovery Time Objective) - the maximum time to restore service', true],
  ['- **RTO**: the maximum time to restore service', true],
  ['- **Recovery Time Objective (RTO)** - the maximum time to restore service', true],
  ['- **Recovery Time Objective** (RTO) - the maximum time to restore service', true],
  ['- RTO - the maximum time to restore service', true],
  ['- RTO is the maximum time to restore service', true],
  ['- **RTO** is the maximum time to restore service', true],
  ['- **RTO** means the maximum time to restore service', true],
  ['- **RTO** (Recovery Time Objective): the maximum time to restore service', true],
  ['- A **RTO** is the maximum time to restore service', true],
  ['**RTO** - the maximum time to restore service', true],
  ['- The RTO (Recovery Time Objective) is the maximum time to restore service', true],
  // these must NOT count as a definition
  ['- RTO applies to disaster recovery planning', false],
  ['- Check the RTO before the exam', false],
  ['- **RTO** and **RPO** are recovery objectives', false],
  ['The exam covers RTO, RPO and SLA.', false],
];

let failures = 0;
for (const [text, should] of CASES) {
  const got = isDefined(text, 'RTO');
  const ok = got === should;
  if (!ok) failures += 1;
  console.log(`${ok ? 'ok  ' : 'FAIL'}  expected ${should ? 'defined' : 'not defined'}, got ${got ? 'defined' : 'not defined'}  | ${text.slice(0, 74)}`);
}
console.log(`\n${CASES.length - failures}/${CASES.length} shapes handled correctly`);
