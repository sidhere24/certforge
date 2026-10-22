# RAPS-RAC-DRUGS — RAPS Regulatory Affairs Certification - Pharmaceuticals (RAC-Drugs)

You are writing **original practice questions** for CertForge, an exam-preparation
site. Your work goes into a live question bank that learners are marked against, so the
standard is higher than "plausible": every question must be answerable, every distractor
must be wrong for a reason that is worth learning, and every fact must be true.

## The rules that are not negotiable

1. **Original questions only.** Write new questions to the published syllabus. Never
   reproduce, quote or reconstruct a question from a real exam, a past paper, a dump, a
   brain dump, or a memory of someone else's questions. If a question feels like you have
   seen it before, write a different one.
2. **No claim the body does not publish.** Do not invent a pass mark, an exam duration, a
   weight, or a domain. If the blueprint does not state it, it does not go in the question.
3. **Every wrong option gets a reason that says why it is wrong *for this question*.**
   "Incorrect" is not a reason. "Wrong: the appliance requires a routed subnet, and this
   design has no layer-3 interface" is a reason.
4. **The right option's reason says why it is right**, and it may add the reasoning the
   learner needs.
5. **The explanation** says why the answer is right and gives the reasoning, in two or
   three sentences. It does not repeat the question.
6. **The answer key is spread across the four options.** No option may hold more than
   about 40% of the key. If you wrote four questions in a row with the answer in the same
   place, move them.
7. **The arithmetic is checked.** For any question with numbers, work out every option by
   hand, longhand, and confirm that exactly one is right. The reason for a numeric option
   shows the working that produces it. If you cannot do a calculation reliably, write a
   different question.
8. **At least three of the questions in each lesson are multiple-response** (more than one
   correct option). Mark them with an array for "c": [0, 2]. Every option in a
   multiple-response item needs a reason, and every option that is not correct needs a
   "Wrong:" reason.
9. **The difficulty is honest.** 1 is recall, 2 is a single step, 3 is a decision, 4 needs
   two domains at once, 5 needs the scenario worked through.
10. **No filler.** A question that any reader of the subject could answer without thinking
    is not worth a learner's time. If you cannot make it harder, make it different.

## The shape of the answer

Return **only** a JSON object, no prose before or after it, in exactly this shape:

```json
{
  "exam": "EXAM-ID",
  "slug": "the-course-slug",
  "questions": [
    {
      "k": "the lesson's source key, copied from the lesson list below",
      "p": "the question, as one string",
      "o": ["first option", "second option", "third option", "fourth option"],
      "c": 0,
      "d": 3,
      "e": "why the answer is right, and the reasoning behind it",
      "r": ["Correct: ...", "Wrong: ...", "Wrong: ...", "Wrong: ..."],
      "s": "the URL of the page you took the facts from"
    }
  ]
}
```

- "c" is the index of the correct option, counting from zero. Use an array like [0, 2]
  for a multiple-response question.
- "r" has one entry per option, in the same order as "o". The right option's entry
  starts with "Correct:" and the others start with "Wrong:".
- "s" is the page the facts came from, on the examining body's own site.

**Before you answer, check your own work:** every numeric option worked out longhand,
exactly one right answer in every single-response item, the key spread across the four
options, and every question in the lesson list below used at least once.

Then, after the JSON, add two short lines: how many questions you wrote, and how many
you hand-checked the arithmetic on.

---

# This examination

- **Exam code:** RAPS-RAC-DRUGS
- **Course slug:** raps-rac-drugs
- **Examining body:** RAPS (Regulatory Affairs Professionals Society)
- **The bank has 167 questions and needs 3 more.**

## The published blueprint

Regulatory Intelligence and Research (approximately 27%)
Submissions (approximately 27%)
Collaboration (approximately 13%)
Strategy (approximately 22%)
Project Management (approximately 11%)

## Where the facts come from

- candidateGuide: https://www.raps.org/static/7686c439-98ed-42d9-86f0bbe9be2db997/e6feeba3-f9cf-4cb3-a4342ec331223da4/2026-RAC-Drugs-Candidate-Guide.pdf
- contentOutline: https://media.raps.org/m/2836b2437094298d/original/2026-RAC-Drugs-Content-Outline.pdf
- examOverview: https://www.raps.org/certifications/rac/exam-overview
- sampleQuestions: null

Write questions that fit the blueprint above. If a question needs a fact the blueprint
does not cover, it does not belong in this bank.

## The lessons, and where the questions go

Put every question into one of these lessons using its source key in "k". Spread the
3 questions across the lessons in proportion to how much of the syllabus each
one covers, and give every lesson at least one question.

- RAPS-RAC-DRUGS-d1s1 — 1.1 Development Requirements and the Guidance That Applies   (domain: Domain 1: Regulatory Intelligence and Research)
- RAPS-RAC-DRUGS-d1s2 — 1.2 Regulatory Pathways, Timelines and Health Authority Systems   (domain: Domain 1: Regulatory Intelligence and Research)
- RAPS-RAC-DRUGS-d1s3 — 1.3 Reading Regulatory Decisions, Advising Through the Lifecycle and Global Scope   (domain: Domain 1: Regulatory Intelligence and Research)
- RAPS-RAC-DRUGS-d2s1 — 2.1 Analysing Submission Requirements   (domain: Domain 2: Submissions)
- RAPS-RAC-DRUGS-d2s2 — 2.2 Preparing Regulatory Submission Packages   (domain: Domain 2: Submissions)
- RAPS-RAC-DRUGS-d2s3 — 2.3 Managing the Regulatory Lifecycle and Reporting Notifiable Events   (domain: Domain 2: Submissions)
- RAPS-RAC-DRUGS-d3s1 — 3.1 Advising Research and Development Programmes   (domain: Domain 3: Collaboration)
- RAPS-RAC-DRUGS-d3s2 — 3.2 Participating in Cross-Functional Product Teams and Advising Stakeholders   (domain: Domain 3: Collaboration)
- RAPS-RAC-DRUGS-d3s3 — 3.3 Risk Management, Inspections and Legal Liability   (domain: Domain 3: Collaboration)
- RAPS-RAC-DRUGS-d4s1 — 4.1 Risk/Benefit and Gap Assessments Against Regulatory Requirements   (domain: Domain 4: Strategy)
- RAPS-RAC-DRUGS-d4s2 — 4.2 Responding to Regulatory Authority Queries and Actions   (domain: Domain 4: Strategy)
- RAPS-RAC-DRUGS-d4s3 — 4.3 Post-Marketing Commitments and Health Authority Meetings   (domain: Domain 4: Strategy)
- RAPS-RAC-DRUGS-d5s1 — 5.1 Regulatory Trackers, Databases and Timelines   (domain: Domain 5: Project Management)
- RAPS-RAC-DRUGS-d5s2 — 5.2 Regulatory Standard Operating Procedures and Work Instructions   (domain: Domain 5: Project Management)
- RAPS-RAC-DRUGS-d5s3 — 5.3 Regulatory Timelines, Vendors and External Contracts   (domain: Domain 5: Project Management)

## What to hand back

The JSON object, exactly as specified above, with 3 questions in it. Nothing
else except the two short lines of self-check at the end.
