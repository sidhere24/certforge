# CRISC — Certified Risk Information Systems Auditor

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

- **Exam code:** CRISC
- **Course slug:** isaca-certified-risk-information-systems-control
- **Examining body:** ISACA
- **The bank has 155 questions and needs 15 more.**

## The published blueprint

Governance (26%)
Risk assessment (22%)
Risk response and reporting (32%)
Technology and security (20%)

## Where the facts come from

- the examination page: https://www.isaca.org/credentials/crisc

Write questions that fit the blueprint above. If a question needs a fact the blueprint
does not cover, it does not belong in this bank.

## The lessons, and where the questions go

Put every question into one of these lessons using its source key in "k". Spread the
15 questions across the lessons in proportion to how much of the syllabus each
one covers, and give every lesson at least one question.

- CRISC-d1s1 — 1.1 Organisational governance: strategy, structure, culture and resilience   (domain: Domain 1: Governance (26%))
- CRISC-d1s2 — 1.2 Enterprise risk management and the lines of defence   (domain: Domain 1: Governance (26%))
- CRISC-d1s3 — 1.3 Risk appetite, risk tolerance and the risk profile   (domain: Domain 1: Governance (26%))
- CRISC-d1s4 — 1.4 Risk frameworks and the external requirements   (domain: Domain 1: Governance (26%))
- CRISC-d2s1 — 2.1 Risk identification: events, threats, vulnerabilities and scenarios   (domain: Domain 2: Risk assessment (22%))
- CRISC-d2s2 — 2.2 Risk analysis: methodologies, inherent and residual risk   (domain: Domain 2: Risk assessment (22%))
- CRISC-d2s3 — 2.3 The business impact analysis and the risk register in practice   (domain: Domain 2: Risk assessment (22%))
- CRISC-d2s4 — 2.4 Running the assessment and reporting the result   (domain: Domain 2: Risk assessment (22%))
- CRISC-d3s1 — 3.1 Risk response options and ownership   (domain: Domain 3: Risk response and reporting (32%))
- CRISC-d3s2 — 3.2 Supply chain risk, issues, findings and exceptions   (domain: Domain 3: Risk response and reporting (32%))
- CRISC-d3s3 — 3.3 Control design, selection and implementation   (domain: Domain 3: Risk response and reporting (32%))
- CRISC-d3s4 — 3.4 Control testing, monitoring and reporting   (domain: Domain 3: Risk response and reporting (32%))
- CRISC-d3s5 — 3.5 Planning the treatment and reporting the position   (domain: Domain 3: Risk response and reporting (32%))
- CRISC-d3s6 — 3.6 Monitoring the control environment and the data behind it   (domain: Domain 3: Risk response and reporting (32%))
- CRISC-d4s1 — 4.1 Technology principles, roadmaps and enterprise architecture   (domain: Domain 4: Technology and security (20%))
- CRISC-d4s2 — 4.2 Operations, the development life cycle, data and projects   (domain: Domain 4: Technology and security (20%))
- CRISC-d4s3 — 4.3 Technology resilience, emerging technology and the security principles   (domain: Domain 4: Technology and security (20%))
- CRISC-d4s4 — 4.4 Putting the domain together: technology, security and risk   (domain: Domain 4: Technology and security (20%))

## What to hand back

The JSON object, exactly as specified above, with 15 questions in it. Nothing
else except the two short lines of self-check at the end.
