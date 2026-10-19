// Append today's work to the running ledger.
import fs from 'node:fs';

const f = 'docs/KNOWLEDGE_BANK_PROGRESS.md';
let t = fs.readFileSync(f, 'utf8');
const before = t.length;

t += `
## 2026-10-20 - the teaching-content overhaul (the user found the lessons unusable)

THE PROBLEM, IN THE USER'S WORDS: studying SC-300, "Microsoft Entra ID is not properly defined", "what are TXT/MX DNS records", "security groups and Microsoft 365 groups differ", "the check boxes tick out, but they dont do anything", "the page shows video progress, but there is no video here", and: "ARE ALL MODULES LIKE THIS, then our efforts are in vain ... we need to assume that our users are coming to our website as if they are coming to learn this for the first time."

MEASURED BEFORE ANYTHING CHANGED
- 812 lessons, median 1,737c of content; 76 under 500c; 2 empty; 14% with no structure.
- 64% of the 2,414 checklist items were actions the learner cannot perform on the site.
- 0 lessons had a video. 28 lessons in the whole database had a video_url, all of them on the legacy suite.
- The video-watched slider and the checklist rendered on lessons that had neither a video nor a real task.
- 51 checklist items were the literal string "[object Object]" (a build script stringified an object).
- The published SC-300 course had 33 lessons: 16 new ones and 17 thin legacy ones about the same topics. Publishing a new bank with --sync ADDED the new lessons and left the old ones, so the site served a mix.

THE FIXES
1. The exemplar (docs/EXEMPLAR_LESSON.md, tools/write-exemplar-lesson.mjs): SC-300 lesson 1.1 rewritten by hand to the teaching contract - Entra ID defined, TXT and MX records defined, security group vs Microsoft 365 group explained, a real walkthrough, real checklist items. It is the example every automatic rewrite is shown.
2. The contract (docs/CONTENT_TEACHING_SPEC.md): the shape of a lesson, the rules, the lengths, the checklist rules.
3. The gate (tools/check-teaching-content.mjs + data/key-terms.json): length, structure, undefined key terms, broken checklists, leaked answers. 833 lessons checked; 684 failed.
4. The engine (tools/rewrite-lesson-content.mjs): rewrites a lesson, injects a Key terms section, or repairs a checklist - with a baseline, a trim retry, and "keep the original" on any failure. Four workers run it in parallel over buckets of the library.
5. The publisher (tools/publish-exam.mjs --rebuild): makes the live course match the file exactly, so the legacy lessons are gone. 59 courses rebuilt, 16 legacy modules removed from SC-300 alone.
6. The source keys and domains (tools/build-exam-domains.mjs, tools/publish-domain-weights.mjs): the readiness panels are driven by exam_domains, which pointed at the legacy section keys, so they were empty for every rebuilt bank. Now one domain per module, with the vendor's published weights.
7. The labs (tools/import-labs.mjs): 28 authored lab playbooks were never imported; 19 are now on their lessons.
8. The Recall deck (tools/build-flashcards.mjs): every key term becomes a flashcard, so "Recall" stops being a nav item with 16 cards in it.

THE VIDEOS (tools/research-videos.mjs)
- 774 topics researched with yt-dlp, 752 videos placed on lessons, 25 lessons deliberately left with no video.
- A video is only accepted if its title actually contains the topic's distinctive words: an Entra ID tutorial is not an answer for a lesson on Foundry agents. Trust in the channel and a good length are not enough.
- The chosen video's title, channel and length are stored on the lesson and shown before the player.

THE UX (docs/UX_RESEARCH.md - 981 lines, docs/LEARNING_SCIENCE.md - 14,400 words)
Researched top LMS platforms and the learning science, then implemented:
- The lesson opens with "Try it first": two key terms, the learner's own guess, then the definition. What the learner answers decides when that term comes back in Recall (the spaced-repetition schedule is now written from the lesson page).
- The knowledge check sits directly under the content, not at the bottom of the page.
- "In this lesson you will" - the contract, from the real checklist, above the reading.
- The walkthrough, lab, interview and reference panels are collapsed with a size preview, so the page's signal is not buried.
- The quiz is one question at a time, with a palette, a review screen before submitting, and a fresh mix of questions on every retake (the same 28 questions in the same order taught the wording, not the objective).
- The review is framed: "Why A is correct" and "Why the other options are wrong", with the mistakes first.
- The progress counter said "Question 21 of 20" - it counted answers, not position.
- The lesson body ran to 105-115 characters a line; it is now capped at 72ch and the base font is 16px.
- The invented 09:00 countdown on Today is gone; the video-watched slider is one honest click.
- "Related practice questions" now link somewhere.
`;

fs.writeFileSync(f, t);
console.log(`ledger updated (+${t.length - before} characters)`);
