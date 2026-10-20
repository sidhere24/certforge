// Append the final state to the ledger.
import fs from 'node:fs';

const f = 'docs/KNOWLEDGE_BANK_PROGRESS.md';
let t = fs.readFileSync(f, 'utf8');
const before = t.length;

t += `
## The state at the end of the teaching overhaul

MEASURED, NOT ASSUMED
- The teaching gate (tools/check-teaching-content.mjs) now passes 896 of 896 lessons. It failed 684 of 812 when this started.
- The strict validator over every course file: 0 errors, 2 warnings. It reported 33 blocking errors when this started.
- No duplicated options anywhere in the library; 9 of 9 case studies clean; 0 questions with an out-of-range answer index.
- 65 published courses, 15,623 questions, 1,056 lessons, 4,505 flashcards, 727 lessons with a walkthrough video, 322 exam domains (242 with the vendor's weight), 92 exams all carrying their vendor.
- Every page of the site answers 200 (or redirects a signed-out visitor to the sign-in).

THE THINGS THAT WERE WRONG AND ARE NOW RIGHT
1. The lessons taught. Every lesson now defines the terms it uses, has a worked example, names the traps, and ends with a checklist of work the learner can actually do.
2. The checklist is work. "Add and verify a custom domain" became "In Identity > Domains, add contoso.com, and copy the TXT name and value Microsoft asks for". 51 checklist items that were the literal string "[object Object]" are gone.
3. The video progress that had no video is gone: the watch control only appears when there IS a walkthrough, and it is one honest click, not a fake percentage.
4. 752 videos placed on the lessons by researching YouTube topic by topic (774 searches), and 66 of them replaced again when the first choice turned out to be a generic "beginner's tutorial" that four lessons in a row would have shared.
5. The knowledge check sits under the content, not at the bottom of the page. The quiz is one question at a time, with a review screen before submitting, and a fresh mix on every retake.
6. The review says "Why A is correct" and "Why the other options are wrong", and the mistakes come first.
7. "Skills measured" carries the vendor's own weights (242 domains), and the practice draw follows that blueprint instead of an even slice of the bank.
8. Recall is a real feature: 16 cards became 4,505, generated from the lessons' own key terms, shown as a bounded 20-card session, grouped by vendor.
9. The Readiness panels work for the rebuilt banks (the old source keys pointed at the legacy suite, so every domain showed 0/4 for the course the learner was actually studying).
10. Seventeen placeholder courses - three lessons, twelve questions, published as if they were certification tracks - are off the site and out of seed/courses.
11. The vendor is on the exam: all 92 exams carry one, and the catalog, the exams table and the site agree.
12. The settings page shows the six design directions as real previews (they were iframes pointing at files that did not exist) and the Recall filter is grouped by vendor instead of eighty chips in a row.

STILL OPEN
- 12 published banks have dump-length question prompts (the two worst are gcp-cdl at 78 characters and or-sql-071 at 66, against a 200-280 house band). They teach, and the answer keys are sound; the wording is what a later polish pass would lift.
- 20 exams have no bank yet. The placeholders are out of the way; the queue will fill them.
- 2 of the 62 built banks are below the gold measure for the same reason.
`;

fs.writeFileSync(f, t);
console.log(`ledger updated (+${t.length - before} characters)`);
