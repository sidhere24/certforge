// Append the UX work to the ledger.
import fs from 'node:fs';

const f = 'docs/KNOWLEDGE_BANK_PROGRESS.md';
let t = fs.readFileSync(f, 'utf8');
const before = t.length;

t += `
## The UX pass (docs/UX_RESEARCH.md, docs/LEARNING_SCIENCE.md)

RESEARCH. Two agents, both reading the real platforms (Coursera, Udemy, LinkedIn Learning, Pluralsight, Acloud Guru, KodeKloud, TryHackMe, Codecademy, Duolingo, GitHub Skills, Anki, ExamTopics, Pearson VUE CBT) and the learning science (Roediger & Karpicke, Sweller, Mayer, Bjork, Dunlosky, the Learning Scientists, Duolingo's own DAU data). 981 lines of UX findings, 14,400 words of learning science with ~90 sources. The learning-science agent's most useful finding: the testing effect SHRINKS as the material gets more complex, so a hard certification lesson should not be followed only by an exam-style quiz - it needs a low-complexity check first. That is what the warm-up is.

WHAT WAS BUILT FROM IT
- "Try it first" at the top of every lesson: two key terms, the learner's own guess in a box, then the definition. The learner's answer writes into the spaced-repetition schedule, so a term they did not know comes back in Recall in minutes and one they knew comes back tomorrow. The lesson page is now the only place that writes to the schedule.
- "In this lesson you will" - the contract, derived from the real checklist, above the reading.
- The knowledge check moved directly under the content (it was last, after 2,000px of panels).
- The walkthrough, lab, interview and reference panels are collapsed with a size preview in the label.
- The quiz is one question at a time, with a palette, a review screen that names what is still unanswered, and a fresh 70% mix on every retake - the same 28 questions in the same order was teaching the wording, not the objective.
- The review is framed as "Why A is correct" and "Why the other options are wrong", and the mistakes are listed first.
- The practice draw follows the vendor's blueprint: the weights are in exam_domains (181 from the catalog, 68 more from the module titles), and the draw allocates its slots per domain.
- A timed mock exam: the practice drill on the clock, at 1.5 minutes a question, auto-submitting when the time is up.
- The progress counter said "Question 21 of 20" (it counted answers, not position).
- The lesson body ran to 105-115 characters a line; it is capped at 72ch and the base font is 16px.
- The invented 09:00 countdown on Today is gone; the video-watched slider is one honest click instead of a fake percentage.
- "Related practice questions" now link to the quiz.
- A mastery matrix: one cell per lesson, dark when the material is read and the check is passed at 80%. A score can be bad on a bad day; mastery does not move. With it, a "Do this next" panel that names one action and says why.
- The catalog and the landing page are ordered and grouped by vendor, and the exams table now carries the vendor for all 92 exams.
- Recall: 16 cards became 1,843, generated from the lessons' own key terms, shown as a bounded 20-card session with the due ones first.
- 28 authored lab playbooks that were never imported are now on their lessons (48 labs in total).
- The exam table and the exam registry agree: 92 rows, no exam without a vendor, every catalog exam has a row so its flashcards can attach.

CHECKS RUN, NOT ASSUMED
- A DOM audit on the lesson page (names, labels, heading order, landmarks, duplicate ids): clean.
- The single-question mode, the review framing, the timed mock, the warm-up's write to the schedule: all exercised in the browser, not assumed.
- Every case study checked for a missing option, an out-of-range answer or two identical options: 9 of 9 clean.
`;

fs.writeFileSync(f, t);
console.log(`ledger updated (+${t.length - before} characters)`);
