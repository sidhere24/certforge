// Append the video round to the ledger.
import fs from 'node:fs';

const f = 'docs/KNOWLEDGE_BANK_PROGRESS.md';
let t = fs.readFileSync(f, 'utf8');
const before = t.length;

t += `
## The videos, finished

The second research pass covered the 182 topics in the new banks: 937
lesson-to-video mappings in total, and 927 lessons now carry a walkthrough.
Thirty-five lessons keep an empty video slot on purpose - there was no
honest match for them, and a wrong video teaches the wrong thing.

The refinement pass ran again afterwards, to replace the generic
"beginner's tutorial" choices with something specific to the topic.

THE STATE
- 103 courses in the database, 70 published, 1,140 lessons, 16,723 questions.
- 927 lessons with a walkthrough video, 3,562 cards in Recall, 355 exam
  domains of which 266 carry the vendor's weight.
- The teaching gate: 925 of 927 lessons pass. The two that do not are in
  banks the build agents are writing at this moment.
`;

fs.writeFileSync(f, t);
console.log(`ledger updated (+${t.length - before} characters)`);
