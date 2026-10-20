// Append the last round to the ledger.
import fs from 'node:fs';

const f = 'docs/KNOWLEDGE_BANK_PROGRESS.md';
let t = fs.readFileSync(f, 'utf8');
const before = t.length;

t += `
## Where the learner left off

The course page now says where they are: the first lesson that is not
finished is marked "you are here", and the Continue button goes straight to
it ("Continue: 1.2 Create, configure, and manage Microsoft Entra identities")
instead of to the top of the course.

THE STATE AFTER EVERYTHING
- The teaching gate: 927 lessons checked, 0 failures among the published
  courses. The 16 that fail are in three banks the build agents are still
  writing, and they are cleaned before they are published.
- The strict validator: clean apart from the bank that is being written right
  now.
- 65 published courses, 15,623 questions, 727 lessons with a walkthrough
  video, 3,490 Recall cards, 246 exam domains with the vendor's weight.
- The shutdown watcher is armed and reports 63 of 93 exams built, so it will
  not power the machine off while there is work left.
`;

fs.writeFileSync(f, t);
console.log(`ledger updated (+${t.length - before} characters)`);
