# SF-LS-AGENTFORCE — Salesforce Certified Agentforce Life Sciences Consultant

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

- **Exam code:** SF-LS-AGENTFORCE
- **Course slug:** salesforce-agentforce-life-sciences-consultant
- **Examining body:** Salesforce
- **The bank has 164 questions and needs 6 more.**

## The published blueprint

Foundations and Administration (36%)
Engagement Planning (21%)
Engagement Execution (28%)
Sampling Inventory Management (15%)

## Where the facts come from

- examGuide: https://help.salesforce.com/s/articleView?id=005305357&language=en_US&type=1
- certificationPage: https://trailhead.salesforce.com/credentials/agentforcelifesciences
- trailheadAcademy: https://trailheadacademy.salesforce.com/certificate/exam-agentforce-life-sciences-consultant---Als-Con-201
- vendorBlog: https://www.salesforce.com/blog/agentforce-life-sciences-consultant-certification/
- studyTrail: https://trailhead.salesforce.com/content/learn/trails/prepare-for-your-salesforce-agentforce-life-sciences-consultant-exam
- sampleQuestions: null

Write questions that fit the blueprint above. If a question needs a fact the blueprint
does not cover, it does not belong in this bank.

## The lessons, and where the questions go

Put every question into one of these lessons using its source key in "k". Spread the
6 questions across the lessons in proportion to how much of the syllabus each
one covers, and give every lesson at least one question.

- SF-LS-AGENTFORCE-d1s1 — NaN 1.1 Account and Relationship Master Data for HCPs and HCOs   (domain: Domain 1: Foundations and Administration)
- SF-LS-AGENTFORCE-d1s2 — NaN 1.2 Setting Up and Troubleshooting the Agentforce Life Sciences Mobile App   (domain: Domain 1: Foundations and Administration)
- SF-LS-AGENTFORCE-d1s3 — NaN 1.3 Security, Consent and Subscription Management   (domain: Domain 1: Foundations and Administration)
- SF-LS-AGENTFORCE-d1s4 — NaN 1.4 Territories, Agentforce Configuration, Content and Reporting   (domain: Domain 1: Foundations and Administration)
- SF-LS-AGENTFORCE-d2s1 — NaN 2.1 Activity Plans, Territory Targets and Progress Tracking   (domain: Domain 2: Engagement Planning)
- SF-LS-AGENTFORCE-d2s2 — NaN 2.2 HCP and HCO Visit Calendars and Time Off Territory Rules   (domain: Domain 2: Engagement Planning)
- SF-LS-AGENTFORCE-d2s3 — NaN 2.3 Key Account Management Plans for Strategic Accounts   (domain: Domain 2: Engagement Planning)
- SF-LS-AGENTFORCE-d2s4 — NaN 2.4 Out-of-the-Box Agentforce Features and Next Best   (domain: Domain 2: Engagement Planning)
- SF-LS-AGENTFORCE-d3s1 — NaN 3.1 Configuring Remote Engagement Capabilities   (domain: Domain 3: Engagement Execution)
- SF-LS-AGENTFORCE-d3s2 — NaN 3.2 The End-to-End Visit Lifecycle   (domain: Domain 3: Engagement Execution)
- SF-LS-AGENTFORCE-d3s3 — NaN 3.3 Medical Insights: Capture and Sharing   (domain: Domain 3: Engagement Execution)
- SF-LS-AGENTFORCE-d3s4 — NaN 3.4 Creating and Managing Formal Medical Inquiries   (domain: Domain 3: Engagement Execution)
- SF-LS-AGENTFORCE-d4s1 — NaN 4.1 Sample Limits and Allocations   (domain: Domain 4: Sampling Inventory Management)
- SF-LS-AGENTFORCE-d4s2 — NaN 4.2 GxP Standards and the Sample Disbursement Process   (domain: Domain 4: Sampling Inventory Management)
- SF-LS-AGENTFORCE-d4s3 — NaN 4.3 Inventory Counting, Adjustment and Audits   (domain: Domain 4: Sampling Inventory Management)

## What to hand back

The JSON object, exactly as specified above, with 6 questions in it. Nothing
else except the two short lines of self-check at the end.
