# PE-PRINCE2-PRAC — PRINCE2 Project Management Practitioner (Version 7)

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

- **Exam code:** PE-PRINCE2-PRAC
- **Course slug:** peoplecert-prince2-practitioner
- **Examining body:** PeopleCert
- **The bank has 153 questions and needs 17 more.**

## The published blueprint

Understand how to apply the PRINCE2 principles in context (10%)
Understand how to apply effective people management in successful projects (9%)
Understand how to apply and tailor relevant aspects of PRINCE2 practices in context (51%)
Understand how to apply (and tailor) relevant aspects of PRINCE2 processes in context (30%)

## Where the facts come from

- examGuide: https://www.peoplecert.org/browse-certifications/project-programme-and-portfolio-management/PRINCE2-2/PRINCE2-7-practitioner-3581
- syllabus: https://info.metier.no/hubfs/Premiuminnhold/PRINCE2-syllabus.pdf
- sampleQuestions: null
- mockExams: https://www.peoplecert.org/browse-mock-exams/project-programme-and-portfolio-management/PRINCE2-2/PRINCE2%207%20Practitioner%20Mock%20exam-3582

Write questions that fit the blueprint above. If a question needs a fact the blueprint
does not cover, it does not belong in this bank.

## The lessons, and where the questions go

Put every question into one of these lessons using its source key in "k". Spread the
17 questions across the lessons in proportion to how much of the syllabus each
one covers, and give every lesson at least one question.

- PE-PRINCE2-PRAC-d1s1 — 1.1 Business justification, learning from experience and defined roles, applied   (domain: Domain 1: Understand how to apply the PRINCE2 principles in context)
- PE-PRINCE2-PRAC-d1s2 — 1.2 Managing by stages, by exception, and focusing on products, applied   (domain: Domain 1: Understand how to apply the PRINCE2 principles in context)
- PE-PRINCE2-PRAC-d1s3 — 1.3 Tailoring the method in context, and the principles applied together   (domain: Domain 1: Understand how to apply the PRINCE2 principles in context)
- PE-PRINCE2-PRAC-d1s4 — 1.4 The principles applied to a board decision and to a stage extension   (domain: Domain 1: Understand how to apply the PRINCE2 principles in context)
- PE-PRINCE2-PRAC-d2s1 — 2.1 Leading and managing teams in context   (domain: Domain 2: Understand how to apply effective people management in successful projects)
- PE-PRINCE2-PRAC-d2s2 — 2.2 Managing change and the people affected by the project, in context   (domain: Domain 2: Understand how to apply effective people management in successful projects)
- PE-PRINCE2-PRAC-d2s3 — 2.3 Communication and the people management products, in context   (domain: Domain 2: Understand how to apply effective people management in successful projects)
- PE-PRINCE2-PRAC-d2s4 — 2.5 Building capability, distributed teams and unplanned change   (domain: Domain 2: Understand how to apply effective people management in successful projects)
- PE-PRINCE2-PRAC-d3s1 — 3.1 The business case and organizing practices in context   (domain: Domain 3: Understand how to apply and tailor relevant aspects of PRINCE2 practices in context)
- PE-PRINCE2-PRAC-d3s2 — 3.2 The plans and quality practices in context   (domain: Domain 3: Understand how to apply and tailor relevant aspects of PRINCE2 practices in context)
- PE-PRINCE2-PRAC-d3s3 — 3.3 The risk, issues and progress practices in context   (domain: Domain 3: Understand how to apply and tailor relevant aspects of PRINCE2 practices in context)
- PE-PRINCE2-PRAC-d3s4 — 3.4 Applying the practices together in a scenario   (domain: Domain 3: Understand how to apply and tailor relevant aspects of PRINCE2 practices in context)
- PE-PRINCE2-PRAC-d4s1 — 4.1 Starting up a project, directing a project and initiating a project in context   (domain: Domain 4: Understand how to apply (and tailor) relevant aspects of PRINCE2 processes in context)
- PE-PRINCE2-PRAC-d4s2 — 4.2 Controlling a stage and managing product delivery in context   (domain: Domain 4: Understand how to apply (and tailor) relevant aspects of PRINCE2 processes in context)
- PE-PRINCE2-PRAC-d4s3 — 4.3 Managing a stage boundary and closing a project in context   (domain: Domain 4: Understand how to apply (and tailor) relevant aspects of PRINCE2 processes in context)
- PE-PRINCE2-PRAC-d4s4 — 4.4 Judging whether the processes are fit for purpose   (domain: Domain 4: Understand how to apply (and tailor) relevant aspects of PRINCE2 processes in context)

## What to hand back

The JSON object, exactly as specified above, with 17 questions in it. Nothing
else except the two short lines of self-check at the end.
