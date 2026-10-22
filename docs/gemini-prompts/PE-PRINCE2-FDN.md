# PE-PRINCE2-FDN — PRINCE2 Project Management Foundation (Version 7)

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

- **Exam code:** PE-PRINCE2-FDN
- **Course slug:** peoplecert-prince2-foundation
- **Examining body:** PeopleCert
- **The bank has 153 questions and needs 17 more.**

## The published blueprint

Understand key concepts relating to projects and PRINCE2 Project Management (3%)
Understand how the PRINCE2 Project Management principles underpin the PRINCE2 Project Management method (8%)
Understand the importance of people in successful projects (14%)
Understand the PRINCE2 Project Management practices and how they are applied throughout the project (60%)
Understand the PRINCE2 Project Management processes and how they are carried out throughout the project (15%)

## Where the facts come from

- examGuide: https://www.peoplecert.org/browse-certifications/project-programme-and-portfolio-management/PRINCE2-2/PRINCE2-7-foundation-3579
- syllabus: https://info.metier.no/hubfs/Premiuminnhold/PRINCE2-syllabus.pdf
- sampleQuestions: null
- mockExams: https://www.peoplecert.org/browse-mock-exams/project-programme-and-portfolio-management/PRINCE2-2/PRINCE2%207%20Foundation%20Mock%20exam-3577

Write questions that fit the blueprint above. If a question needs a fact the blueprint
does not cover, it does not belong in this bank.

## The lessons, and where the questions go

Put every question into one of these lessons using its source key in "k". Spread the
17 questions across the lessons in proportion to how much of the syllabus each
one covers, and give every lesson at least one question.

- PE-PRINCE2-FDN-d1s1 — 1.1 What a project is, what project performance means, and the three delivery approaches   (domain: Domain 1: Understand key concepts relating to projects and PRINCE2 Project Management)
- PE-PRINCE2-FDN-d1s2 — 1.2 Why organisations use project management, and the challenges it addresses   (domain: Domain 1: Understand key concepts relating to projects and PRINCE2 Project Management)
- PE-PRINCE2-FDN-d1s3 — 1.3 The integrated elements of PRINCE2 and where the method fits   (domain: Domain 1: Understand key concepts relating to projects and PRINCE2 Project Management)
- PE-PRINCE2-FDN-d2s1 — 2.1 The seven principles and what each one demands of you   (domain: Domain 2: Understand how the PRINCE2 Project Management principles underpin the PRINCE2 Project Management method)
- PE-PRINCE2-FDN-d2s2 — 2.2 How the principles underpin the method, and how they connect to the practices   (domain: Domain 2: Understand how the PRINCE2 Project Management principles underpin the PRINCE2 Project Management method)
- PE-PRINCE2-FDN-d2s3 — 2.3 Tailoring: what changes, who decides, and how it is recorded   (domain: Domain 2: Understand how the PRINCE2 Project Management principles underpin the PRINCE2 Project Management method)
- PE-PRINCE2-FDN-d3s1 — 3.1 The two ecosystems, stakeholders, culture and change   (domain: Domain 3: Understand the importance of people in successful projects)
- PE-PRINCE2-FDN-d3s2 — 3.2 Leadership, management and effective teams   (domain: Domain 3: Understand the importance of people in successful projects)
- PE-PRINCE2-FDN-d3s3 — 3.3 Communication, the people products, and how people fit with the rest   (domain: Domain 3: Understand the importance of people in successful projects)
- PE-PRINCE2-FDN-d4s1 — 4.1 The business case and organizing practices   (domain: Domain 4: Understand the PRINCE2 Project Management practices and how they are applied throughout the project)
- PE-PRINCE2-FDN-d4s2 — 4.2 The plans practice: planning, products, horizons and tolerances   (domain: Domain 4: Understand the PRINCE2 Project Management practices and how they are applied throughout the project)
- PE-PRINCE2-FDN-d4s3 — 4.3 The quality and risk practices   (domain: Domain 4: Understand the PRINCE2 Project Management practices and how they are applied throughout the project)
- PE-PRINCE2-FDN-d4s4 — 4.4 The issues and progress practices   (domain: Domain 4: Understand the PRINCE2 Project Management practices and how they are applied throughout the project)
- PE-PRINCE2-FDN-d5s1 — 5.1 Starting up a project and directing a project   (domain: Domain 5: Understand the PRINCE2 Project Management processes and how they are carried out throughout the project)
- PE-PRINCE2-FDN-d5s2 — 5.2 Initiating a project and controlling a stage   (domain: Domain 5: Understand the PRINCE2 Project Management processes and how they are carried out throughout the project)
- PE-PRINCE2-FDN-d5s3 — 5.3 Managing product delivery, managing a stage boundary and closing a project   (domain: Domain 5: Understand the PRINCE2 Project Management processes and how they are carried out throughout the project)

## What to hand back

The JSON object, exactly as specified above, with 17 questions in it. Nothing
else except the two short lines of self-check at the end.
