# ITIL4-FDN — ITIL 4 Foundation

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

- **Exam code:** ITIL4-FDN
- **Course slug:** itil-4-foundation
- **Examining body:** PeopleCert
- **The bank has 151 questions and needs 19 more.**

## The published blueprint

Understand the key concepts of service management (12.5%)
Understand how the ITIL guiding principles can help an organization adopt and adapt service management (15.0%)
Understand the four dimensions of service management (5.0%)
Understand the purpose and components of the ITIL service value system (2.5%)
Understand the activities of the service value chain, and how they interconnect (5.0%)
Know the purpose and key terms of 15 ITIL practices (17.5%)
Understand 7 ITIL practices (42.5%)

## Where the facts come from

- examGuide: https://www.peoplecert.org/browse-certifications/it-governance-and-service-management/ITIL-1/itil-4-foundation-2565
- syllabus: https://www.valueinsights.ch/wp-content/uploads/2025/06/ITIL4Foundation_Candidate-Syllabus_EN.pdf
- sampleQuestions: null
- mockExams: https://www.peoplecert.org/browse-mock-exams/it-governance-and-service-management/ITIL-1/itil-4-foundation-mock-exam

Write questions that fit the blueprint above. If a question needs a fact the blueprint
does not cover, it does not belong in this bank.

## The lessons, and where the questions go

Put every question into one of these lessons using its source key in "k". Spread the
19 questions across the lessons in proportion to how much of the syllabus each
one covers, and give every lesson at least one question.

- ITIL4-FDN-d1s1 — 1.1 Services, service management and the people around them   (domain: Domain 1: Understand the key concepts of service management)
- ITIL4-FDN-d1s2 — 1.2 Creating value with services: cost, value, outcome, output and risk   (domain: Domain 1: Understand the key concepts of service management)
- ITIL4-FDN-d1s3 — 1.3 Service relationships, service offerings and service consumption   (domain: Domain 1: Understand the key concepts of service management)
- ITIL4-FDN-d2s1 — 2.1 The seven guiding principles and how they interact   (domain: Domain 2: Understand how the ITIL guiding principles can help an organization adopt and adapt service management)
- ITIL4-FDN-d2s2 — 2.2 Focus on value, start where you are, and progress iteratively with feedback   (domain: Domain 2: Understand how the ITIL guiding principles can help an organization adopt and adapt service management)
- ITIL4-FDN-d2s3 — 2.3 Collaborate, think holistically, keep it simple, optimize and automate   (domain: Domain 2: Understand how the ITIL guiding principles can help an organization adopt and adapt service management)
- ITIL4-FDN-d3s1 — 3.1 Organisations and people   (domain: Domain 3: Understand the four dimensions of service management)
- ITIL4-FDN-d3s2 — 3.2 Partners and suppliers   (domain: Domain 3: Understand the four dimensions of service management)
- ITIL4-FDN-d3s3 — 3.3 Information and technology, and value streams and processes   (domain: Domain 3: Understand the four dimensions of service management)
- ITIL4-FDN-d4s1 — 4.1 What the service value system is and what it is made of   (domain: Domain 4: Understand the purpose and components of the ITIL service value system)
- ITIL4-FDN-d4s2 — 4.2 Opportunity, demand, value and governance in the system   (domain: Domain 4: Understand the purpose and components of the ITIL service value system)
- ITIL4-FDN-d4s3 — 4.3 Using the system: from the practices to the customer   (domain: Domain 4: Understand the purpose and components of the ITIL service value system)
- ITIL4-FDN-d5s1 — 5.1 The service value chain and how the activities interconnect   (domain: Domain 5: Understand the activities of the service value chain, and how they interconnect)
- ITIL4-FDN-d5s2 — 5.2 Plan, improve and engage   (domain: Domain 5: Understand the activities of the service value chain, and how they interconnect)
- ITIL4-FDN-d5s3 — 5.3 Design and transition, obtain/build, and deliver and support   (domain: Domain 5: Understand the activities of the service value chain, and how they interconnect)
- ITIL4-FDN-d6s1 — 6.1 The purposes of the practices, part one   (domain: Domain 6: Know the purpose and key terms of 15 ITIL practices)
- ITIL4-FDN-d6s2 — 6.2 The purposes of the practices, part two   (domain: Domain 6: Know the purpose and key terms of 15 ITIL practices)
- ITIL4-FDN-d6s3 — 6.3 The seven key terms and the distinctions between them   (domain: Domain 6: Know the purpose and key terms of 15 ITIL practices)
- ITIL4-FDN-d7s1 — 7.1 Continual improvement and change enablement   (domain: Domain 7: Understand 7 ITIL practices)
- ITIL4-FDN-d7s2 — 7.2 Incident management and problem management   (domain: Domain 7: Understand 7 ITIL practices)
- ITIL4-FDN-d7s3 — 7.3 Service request management, the service desk and service level management   (domain: Domain 7: Understand 7 ITIL practices)

## What to hand back

The JSON object, exactly as specified above, with 19 questions in it. Nothing
else except the two short lines of self-check at the end.
