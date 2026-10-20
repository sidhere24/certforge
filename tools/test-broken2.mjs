// Run the repair tool's own broken() against a string that should pass.
import fs from 'node:fs';

const src = fs.readFileSync('tools/repair-truncated-reasons.mjs', 'utf8');
const fnSrc = src.slice(src.indexOf('const broken ='), src.indexOf('const files ='));
const COMPLETE = /[.!?:;)"']\s*$/;
// eslint-disable-next-line no-eval
const broken = eval(`(() => { ${fnSrc} return broken; })()`);

const samples = [
  'Wrong: chooses Storage for this workload, the wrong service or scope, so it fails the stated availability goal.',
  'Correct: selects Memory for this workload, which meets the stated availability, consistency, or cost goal for this.',
  'Wrong: chooses vCPU for this workload, the wrong service or scope, so it fails the stated availability and consistency goals.',
];
for (const s of samples) {
  console.log('broken =', broken(s), '|', JSON.stringify(s.slice(-40)));
}
