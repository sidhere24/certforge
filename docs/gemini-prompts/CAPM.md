# CAPM — Certified Associate in Project Management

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

- **Exam code:** CAPM
- **Course slug:** pmi-certified-associate-project-management
- **Examining body:** PMI
- **The bank has 150 questions and needs 20 more.**

## The published blueprint

Fundamentals and Core Concepts (36%)
Predictive Plan-Based Approaches (17%)
Agile Frameworks (20%)
Business Analysis (27%)

## Where the facts come from

- the examination page: https://www.pmi.org/certifications/certified-associate-capm

Write questions that fit the blueprint above. If a question needs a fact the blueprint
does not cover, it does not belong in this bank.

## The lessons, and where the questions go

Put every question into one of these lessons using its source key in "k". Spread the
20 questions across the lessons in proportion to how much of the syllabus each
one covers, and give every lesson at least one question.

- CAPM-d1s1 — 1.1 Project life cycles, approaches and the language of risk   (domain: Fundamentals and Core Concepts)
- CAPM-d1s2 — 1.2 Plan the work and use the registers   (domain: Fundamentals and Core Concepts)
- CAPM-d1s3 — 1.3 Roles, ethics, emotional intelligence and problem-solving tools   (domain: Fundamentals and Core Concepts)
- CAPM-d1s4 — 1.4 Execute the planned strategies and understand the lifecycle   (domain: Fundamentals and Core Concepts)
- CAPM-d2s1 — 2.1 When a plan-based approach suits the work   (domain: Predictive Plan-Based Approaches)
- CAPM-d2s2 — 2.2 Schedule, critical path, WBS and work packages   (domain: Predictive Plan-Based Approaches)
- CAPM-d2s3 — 2.3 Document the artefacts and read the variances   (domain: Predictive Plan-Based Approaches)
- CAPM-d3s1 — 3.1 When an adaptive approach suits the work   (domain: Agile Frameworks)
- CAPM-d3s2 — 3.2 Plan the iterations, the backlog and the tracking   (domain: Agile Frameworks)
- CAPM-d3s3 — 3.3 The adaptive frameworks and managing the tasks   (domain: Agile Frameworks)
- CAPM-d4s1 — 4.1 Business analysis roles and the stakeholders   (domain: Business Analysis)
- CAPM-d4s2 — 4.2 Communicate with stakeholders and gather the requirements   (domain: Business Analysis)
- CAPM-d4s3 — 4.3 Requirements artefacts and the analyst's role in each approach   (domain: Business Analysis)
- CAPM-d4s4 — 4.4 Roadmaps, methods and readiness for delivery   (domain: Business Analysis)

## What to hand back

The JSON object, exactly as specified above, with 20 questions in it. Nothing
else except the two short lines of self-check at the end.
