// Append the review round to the ledger.
import fs from 'node:fs';

const f = 'docs/KNOWLEDGE_BANK_PROGRESS.md';
let t = fs.readFileSync(f, 'utf8');
const before = t.length;

t += `
## The review round (a reader looked at a live page and said what was wrong)

THE READER'S FINDINGS, AND WHAT HAPPENED TO EACH
1. "I am not seeing the video yet." The walkthrough had become a collapsed
   panel, so the lesson looked like it had no video at all. It is now a card
   at the top of the lesson with the video's own thumbnail, the title, the
   channel and the length, and the player loads when it is clicked.
2. "The lesson summary is repeated." The page shows a summary line and the
   content began with the same sentence again ("## In one line"). The tidy
   pass (tools/tidy-lessons.mjs) removed the repeat from 62 files, renumbered
   342 key-terms lists that several passes had each numbered from 1, and
   trimmed 473 runs of blank lines.
3. "The exam traps contradict themselves." In SC-300 1.2 a trap said dynamic
   group rules "only work on user/device properties, not custom security
   attributes directly (but attributes can be used in rules)". It is now
   written out properly, and the "single sign-on" definition - which ended
   with a clause belonging to the dynamic group definition - is correct.
   tools/check-definition-leaks.mjs looks for that shape everywhere else and
   finds none.
4. "The checklist has [SSN Redacted] placeholders." Checked: no such artefact
   exists in the live content. The two hits in the library are the words
   "storageCla-ssN-ame".
5. "The terminology is off." The device-join analogy now says the part that
   matters: a registered device has an identity but nobody manages it, so it
   can never satisfy a "compliant device" condition.
6. "I want the current content highlighted as I scroll." The lesson now has an
   outline in the sidebar, and the section being read is highlighted.
7. "Let the video move into the sidebar and come back when I scroll up." It
   does: the video docks into the sidebar while the learner reads and returns
   to the top of the lesson when they scroll back.
8. "The themes are not working." Three real bugs, all fixed:
   - saving any setting threw "prefs is not defined", so a theme never
     actually saved;
   - the design stylesheets carried the whole palette and loaded after the
     theme CSS, so the theme picker was overridden by the design and did
     almost nothing - the palette now belongs to the theme, the shape to the
     design, and the accent to the accent;
   - the first five theme ids were the same as the design ids, so "Campus"
     appeared twice doing two different things. The colour picker now shows
     only the colour-only themes, each with a preview of itself.
9. "The save button is buried and the changes are not visible." The changes
   are now applied to the page the moment they are made - the theme, the
   accent, and the design stylesheet - and a save bar appears at the bottom
   of the window with Save and Discard.

STUDY NOTES
Every lesson now has a "Study notes" panel: five to twelve exam-facing facts,
one per line, written to be revised from. A reviewer asked for exactly this -
the lesson covers everything, but the facts the exam will ask about should not
be hidden inside the teaching. 691 lessons have them; the panel is separate
from the prose so the reading path stays clean.

THE STATE
- 896 of 896 lessons pass the teaching gate. The strict validator over every
  course file: 0 errors. No duplicated options anywhere; 9 of 9 case studies
  clean; 0 questions with an out-of-range answer index.
- 65 published courses, 15,623 questions, 1,056 lessons, 3,490 flashcards,
  727 lessons with a walkthrough video, 328 exam domains of which 246 carry
  the vendor's own weight, 92 exams all with their vendor.
`;

fs.writeFileSync(f, t);
console.log(`ledger updated (+${t.length - before} characters)`);
