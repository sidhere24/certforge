# SAIL-ISE — SailPoint Certified Identity Security Engineer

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

- **Exam code:** SAIL-ISE
- **Course slug:** sailpoint-certified-identity-security-engineer
- **Examining body:** SailPoint
- **The bank has 169 questions and needs 1 more.**

## The published blueprint

Identity and Lifecycle Management
Provisioning
Access Management
Virtual Appliances
Sources
General knowledge for an Identity Security Engineer
Platforms
Supporting Governance
Architecture
Rules and Transforms

## Where the facts come from

- the examination page: https://university.sailpoint.com/sailpoint-certified-identity-security-engineer

Write questions that fit the blueprint above. If a question needs a fact the blueprint
does not cover, it does not belong in this bank.

## The lessons, and where the questions go

Put every question into one of these lessons using its source key in "k". Spread the
1 questions across the lessons in proportion to how much of the syllabus each
one covers, and give every lesson at least one question.

- SAIL-ISE-d1s1 — 1.1 Authoritative sources and identity profiles   (domain: Domain 1: Identity and Lifecycle Management)
- SAIL-ISE-d1s2 — 1.2 Identity attributes, mappings and the identity model   (domain: Domain 1: Identity and Lifecycle Management)
- SAIL-ISE-d1s3 — 1.3 Lifecycle states, joiner-mover-leaver work and manager correlation   (domain: Domain 1: Identity and Lifecycle Management)
- SAIL-ISE-d2s1 — 2.1 Creating accounts and the provisioning transaction   (domain: Domain 2: Provisioning)
- SAIL-ISE-d2s2 — 2.2 Attribute sync and the multi-account identity   (domain: Domain 2: Provisioning)
- SAIL-ISE-d2s3 — 2.3 Roles, role assignment and troubleshooting provisioning   (domain: Domain 2: Provisioning)
- SAIL-ISE-d3s1 — 3.1 The access model: entitlements, access profiles and roles   (domain: Domain 3: Access Management)
- SAIL-ISE-d3s2 — 3.2 Access requests, approvals, segments and reminders   (domain: Domain 3: Access Management)
- SAIL-ISE-d4s1 — 4.1 What a virtual appliance is and how it talks to the cloud   (domain: Domain 4: Virtual Appliances)
- SAIL-ISE-d4s2 — 4.2 Deploying and configuring the virtual appliance   (domain: Domain 4: Virtual Appliances)
- SAIL-ISE-d4s3 — 4.3 Updates, keys and the health of the appliance   (domain: Domain 4: Virtual Appliances)
- SAIL-ISE-d4s4 — 4.4 Clusters, availability and troubleshooting the appliance   (domain: Domain 4: Virtual Appliances)
- SAIL-ISE-d5s1 — 5.1 Sources, connectors and how they are configured   (domain: Domain 5: Sources)
- SAIL-ISE-d5s2 — 5.2 Aggregation: bringing accounts and entitlements in   (domain: Domain 5: Sources)
- SAIL-ISE-d5s3 — 5.3 Correlation, entitlements and service desk integration   (domain: Domain 5: Sources)
- SAIL-ISE-d6s1 — 6.1 Identity governance, compliance, authentication and authorization   (domain: Domain 6: General knowledge for an Identity Security Engineer)
- SAIL-ISE-d6s2 — 6.2 Federation, identity providers and microservices   (domain: Domain 6: General knowledge for an Identity Security Engineer)
- SAIL-ISE-d6s3 — 6.3 The REST API and the SailPoint developer platform   (domain: Domain 6: General knowledge for an Identity Security Engineer)
- SAIL-ISE-d7s1 — 7.1 The Admin Panel and the permission model   (domain: Domain 7: Platforms)
- SAIL-ISE-d7s2 — 7.2 Search and the activity records   (domain: Domain 7: Platforms)
- SAIL-ISE-d7s3 — 7.3 Workflows: triggers, actions and operators   (domain: Domain 7: Platforms)
- SAIL-ISE-d8s1 — 8.1 Certification campaigns: types, filters and reviewers   (domain: Domain 8: Supporting Governance)
- SAIL-ISE-d8s2 — 8.2 Separation of duties, approvals and what can be certified   (domain: Domain 8: Supporting Governance)
- SAIL-ISE-d9s1 — 9.1 Components, redundancy and how data is protected   (domain: Domain 9: Architecture)
- SAIL-ISE-d9s2 — 9.2 Tenants, URLs and granting support access   (domain: Domain 9: Architecture)
- SAIL-ISE-d10s1 — 10.1 Rules and transforms in identity processing   (domain: Domain 10: Rules and Transforms)
- SAIL-ISE-d10s2 — 10.2 Writing, testing and keeping rules safe   (domain: Domain 10: Rules and Transforms)

## What to hand back

The JSON object, exactly as specified above, with 1 questions in it. Nothing
else except the two short lines of self-check at the end.
