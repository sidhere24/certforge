// Append the expert-panel round to the ledger.
import fs from 'node:fs';

const f = 'docs/KNOWLEDGE_BANK_PROGRESS.md';
let t = fs.readFileSync(f, 'utf8');
const before = t.length;

t += `
## The expert panel (five audits, and what they changed)

Five reviewers were put on the live product - as CEO, as a learning
scientist, as a product designer, as a growth lead, and as the engineer who
has to keep it up. Their reports are in docs/audit/. The findings that were
real have been fixed; the ones that were taste have been left.

THEY FOUND, AND I FIXED
1. The quiz could not be finished. "Review answers" called .map() on a
   NodeList, which threw a TypeError, so the review screen never opened on
   any lesson quiz or practice drill. One word: Array.from().
2. The lesson's "next action" lied. It read attempt.score, but
   attemptSummary() returns { attempts, best, total } - so the "you missed
   N, retake" branch was dead code and a learner who had failed 27 of 28
   was told to carry on to the next lesson.
3. The notes were never saved. The autosave posted FormData, which the
   server cannot parse, so every save came back 403 - and the note said
   "Saved" anyway. Every note a learner typed was thrown away, silently.
4. 2,649 of 66,754 option notes were cut off mid-sentence ("...This follows
   official"). The cause was the content contract: the writer was told to
   fit a character budget and obeyed it by stopping mid-sentence. The
   contract now says a complete sentence; the damage is repaired; and the
   checker fails a truncated note.
5. One SC-300 answer was being credited to seven exams. The lesson keys
   (d1s1) were only unique inside a file, so the readiness panel matched
   the same key across every exam. The keys now carry the exam code
   (SC-300-d1s1) and the collisions are zero.
6. The mastery mixed attempts: MAX(score) and MAX(total) came from
   different attempts, so a learner who improved was shown a mastery lower
   than the one they had already earned. It is now the best attempt.
7. The "behind by 12.8 hours a day" verdict was built on the cross-track
   sampler, whose lessons are 180 minutes each. The sampler is unpublished
   and no longer the dashboard's idea of "your course".
8. The Recall vendor filter did not filter. Asking for AWS gave back
   Microsoft cards.
9. The warm-up promised the term would come back in Recall, and in 43% of
   cases it quietly did not - the card did not exist. The card is now
   created on the spot, from the definition the lesson already carries.
10. The checklist sent the learner into a console they do not have. 13% of
    the 4,200 items were click-paths through a tenant. They are being
    rewritten as work the learner can do from the documentation, a free
    trial, or by comparing two documented options.
11. The page weight. 128KB of uncompressed CSS and JS, re-downloaded on
    every navigation. Now gzipped (29KB) and cached for a year, because the
    URLs already carry a version stamp.
12. The Insights page shipped 4,400 DOM nodes and 228KB. The course tables
    and the domain list are fetched when they are wanted: 173KB -> 9KB.
13. Every page view wrote to the database, on a file the content tools are
    also writing - "database is locked" was in the log. A busy timeout, and
    one write a minute instead of one a request.
14. Seven missing indexes, all on queries every page runs.
15. The supervisor cleared stale processes ONCE, then restarted into the
    same EADDRINUSE every five seconds - 713 crashes in the log. It now
    clears before every start.
16. The flashcard tool deleted and re-inserted the cards, and the reviews
    cascade from the cards: rebuilding the deck wiped every learner's
    schedule. It upserts now.
17. The mobile bottom nav could not reach Recall or Vendors at all, and on
    a phone the left rail does not exist. There is a More page now, with
    everything on it.
18. The public sample questions showed the answer at A on 26 of 75 exam
    pages. The options are rotated for the public sample, so the six
    samples on a page show the answer in six different places.
19. The muted text failed contrast in four of the six skins, and the habit
    and mastery cells were 20x20 and 14x14 - too small to tap.
20. The top bar had no title on any page without a breadcrumb, and the
    brand was printed twice on every page.

WHAT THEY FOUND THAT IS STILL OPEN
- The business is not a business yet: there is no pricing page, no way to
  pay, no lead capture and no email. The report's recommendation is to sell
  the VERDICT - a blueprint-weighted mock exam scored against the vendor's
  own pass mark, with a readiness certificate - rather than the questions,
  because the questions are the free part.
- Every registration lands on an approval wall, because the setting
  defaults to "approval". With 261 signups and no real users, that wall is
  the reason nobody has ever finished.
- The content is good but thin in places: one lesson in four is a real
  lesson and three are summaries wearing lesson headings. The contract now
  says what a lesson must contain; the next content pass works to it.
- AZ-104, the bank every other bank is measured against, is exam-dump
  derived. It is the most load-bearing content in the library and the least
  defensible.
- There is no analytics of any kind, so none of this can be measured.
`;

fs.writeFileSync(f, t);
console.log(`ledger updated (+${t.length - before} characters)`);
