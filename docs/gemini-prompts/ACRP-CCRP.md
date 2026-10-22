# ACRP-CCRP — ACRP Certified Professional (ACRP-CP)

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

- **Exam code:** ACRP-CCRP
- **Course slug:** acrp-certified-clinical-research-professional
- **Examining body:** ACRP
- **The bank has 165 questions and needs 5 more.**

## The published blueprint

Ethical and Participant Safety Considerations (18%)
Clinical Research Standards and Guidelines (17%)
Clinical Trial Operations (GCPs) (25%)
Study and Site Management (21%)
Research Design and Data Management (19%)

## Where the facts come from

- the examination page: https://www.acrpnet.org/certification/

Write questions that fit the blueprint above. If a question needs a fact the blueprint
does not cover, it does not belong in this bank.

## The lessons, and where the questions go

Put every question into one of these lessons using its source key in "k". Spread the
5 questions across the lessons in proportion to how much of the syllabus each
one covers, and give every lesson at least one question.

- ACRP-CCRP-d1s1 — 1.1 Standard of care, equipoise and the therapeutic misconception   (domain: Domain 1: Ethical and Participant Safety Considerations (18%))
- ACRP-CCRP-d1s2 — 1.2 Informed consent, assent and additional safeguards for vulnerable participants   (domain: Domain 1: Ethical and Participant Safety Considerations (18%))
- ACRP-CCRP-d1s3 — 1.3 Unblinding, safety monitoring, subject discontinuation and protocol deviations   (domain: Domain 1: Ethical and Participant Safety Considerations (18%))
- ACRP-CCRP-d1s4 — 1.4 Conflicts of interest, fraud and misconduct, recruitment and retention   (domain: Domain 1: Ethical and Participant Safety Considerations (18%))
- ACRP-CCRP-d2s1 — 2.1 Stakeholders, institutions, frameworks and the phases of research   (domain: Domain 2: Clinical Research Standards and Guidelines (17%))
- ACRP-CCRP-d2s2 — 2.2 Regulatory reporting, hazardous materials and safety evaluation milestones   (domain: Domain 2: Clinical Research Standards and Guidelines (17%))
- ACRP-CCRP-d2s3 — 2.3 The IRB or IEC: role, composition, review and protocol approval   (domain: Domain 2: Clinical Research Standards and Guidelines (17%))
- ACRP-CCRP-d2s4 — 2.4 Audits and inspections: preparation, participation, documentation and follow-up   (domain: Domain 2: Clinical Research Standards and Guidelines (17%))
- ACRP-CCRP-d3s1 — 3.1 Trial conduct, staff roles, training and delegation of responsibilities   (domain: Domain 3: Clinical Trial Operations (GCPs) (25%))
- ACRP-CCRP-d3s2 — 3.2 Investigational product, accountability and adverse event management   (domain: Domain 3: Clinical Trial Operations (GCPs) (25%))
- ACRP-CCRP-d3s3 — 3.3 Monitoring, audits, noncompliance, CAPA and source data verification   (domain: Domain 3: Clinical Trial Operations (GCPs) (25%))
- ACRP-CCRP-d3s4 — 3.4 Trial entities, site selection, initiation, closeout and essential records   (domain: Domain 3: Clinical Trial Operations (GCPs) (25%))
- ACRP-CCRP-d4s1 — 4.1 Quality management, risk-based oversight and the obligations of each party   (domain: Domain 4: Study and Site Management (21%))
- ACRP-CCRP-d4s2 — 4.2 Agreements, budgets, contracts and vendor oversight   (domain: Domain 4: Study and Site Management (21%))
- ACRP-CCRP-d4s3 — 4.3 Equipment, supplies, investigational product and specimens   (domain: Domain 4: Study and Site Management (21%))
- ACRP-CCRP-d4s4 — 4.4 Feasibility, timelines, budgets, retention and non-compliance management   (domain: Domain 4: Study and Site Management (21%))
- ACRP-CCRP-d5s1 — 5.1 Trial design: randomisation, blinding, endpoints and eligibility   (domain: Domain 5: Research Design and Data Management (19%))
- ACRP-CCRP-d5s2 — 5.2 Protocol, brochure, biostatistics, estimands and analysis sets   (domain: Domain 5: Research Design and Data Management (19%))
- ACRP-CCRP-d5s3 — 5.3 The flow of data, capture, corrections, queries and ALCOA-C   (domain: Domain 5: Research Design and Data Management (19%))
- ACRP-CCRP-d5s4 — 5.4 Data quality, privacy, computerised systems and data governance   (domain: Domain 5: Research Design and Data Management (19%))

## What to hand back

The JSON object, exactly as specified above, with 5 questions in it. Nothing
else except the two short lines of self-check at the end.
