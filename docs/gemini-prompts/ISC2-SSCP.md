# ISC2-SSCP — Systems Security Certified Practitioner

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

- **Exam code:** ISC2-SSCP
- **Course slug:** isc2-systems-security-certified-practitioner
- **Examining body:** ISC2
- **The bank has 160 questions and needs 10 more.**

## The published blueprint

Security Concepts and Practices (16%)
Access Controls (15%)
Risk Identification, Monitoring and Analysis (15%)
Incident Response and Recovery (14%)
Cryptography (9%)
Network and Communications Security (16%)
Systems and Application Security (15%)

## Where the facts come from

- the examination page: https://www.isc2.org/certifications/sscp

Write questions that fit the blueprint above. If a question needs a fact the blueprint
does not cover, it does not belong in this bank.

## The lessons, and where the questions go

Put every question into one of these lessons using its source key in "k". Spread the
10 questions across the lessons in proportion to how much of the syllabus each
one covers, and give every lesson at least one question.

- ISC2-SSCP-d1s1 — 1.1 Ethics, security concepts and the properties you protect   (domain: Domain 1: Security Concepts and Practices (16%))
- ISC2-SSCP-d1s2 — 1.2 Security controls: what they are, how they are categorised and how they are documented   (domain: Domain 1: Security Concepts and Practices (16%))
- ISC2-SSCP-d1s3 — 1.3 The asset lifecycle and change management   (domain: Domain 1: Security Concepts and Practices (16%))
- ISC2-SSCP-d1s4 — 1.4 Security awareness, training and working with physical security   (domain: Domain 1: Security Concepts and Practices (16%))
- ISC2-SSCP-d2s1 — 2.1 Authentication: proving who is asking   (domain: Domain 2: Access Controls (15%))
- ISC2-SSCP-d2s2 — 2.2 Trust architectures: the internet, the intranet, the extranet and the DMZ   (domain: Domain 2: Access Controls (15%))
- ISC2-SSCP-d2s3 — 2.3 The identity lifecycle and the access control models   (domain: Domain 2: Access Controls (15%))
- ISC2-SSCP-d3s1 — 3.1 Risk management: making risk visible, then treating it   (domain: Domain 3: Risk Identification, Monitoring and Analysis (15%))
- ISC2-SSCP-d3s2 — 3.2 Law, assessments and the vulnerability management lifecycle   (domain: Domain 3: Risk Identification, Monitoring and Analysis (15%))
- ISC2-SSCP-d3s3 — 3.3 Operating security platforms: logs, SIEM and analysing the results   (domain: Domain 3: Risk Identification, Monitoring and Analysis (15%))
- ISC2-SSCP-d4s1 — 4.1 The incident response lifecycle   (domain: Domain 4: Incident Response and Recovery (14%))
- ISC2-SSCP-d4s2 — 4.2 Forensic investigations and handling evidence   (domain: Domain 4: Incident Response and Recovery (14%))
- ISC2-SSCP-d4s3 — 4.3 Business continuity, disaster recovery and testing   (domain: Domain 4: Incident Response and Recovery (14%))
- ISC2-SSCP-d5s1 — 5.1 Why cryptography is needed and what it must protect   (domain: Domain 5: Cryptography (9%))
- ISC2-SSCP-d5s2 — 5.2 Cryptography concepts: hashing, salting, symmetric, asymmetric and elliptic curve   (domain: Domain 5: Cryptography (9%))
- ISC2-SSCP-d5s3 — 5.3 Secure protocols and 5.4 public key infrastructure   (domain: Domain 5: Cryptography (9%))
- ISC2-SSCP-d6s1 — 6.1 Networking fundamentals and 6.2 the attacks that ride on them   (domain: Domain 6: Network and Communications Security (16%))
- ISC2-SSCP-d6s2 — 6.3 Network access controls and 6.4 managing network security   (domain: Domain 6: Network and Communications Security (16%))
- ISC2-SSCP-d6s3 — 6.5 Network appliances, 6.6 wireless and 6.7 the internet of things   (domain: Domain 6: Network and Communications Security (16%))
- ISC2-SSCP-d7s1 — 7.1 Malicious code and malicious activity   (domain: Domain 7: Systems and Application Security (15%))
- ISC2-SSCP-d7s2 — 7.2 Endpoint device security and 7.3 mobile devices   (domain: Domain 7: Systems and Application Security (15%))
- ISC2-SSCP-d7s3 — 7.4 Cloud security and 7.5 secure virtual environments   (domain: Domain 7: Systems and Application Security (15%))

## What to hand back

The JSON object, exactly as specified above, with 10 questions in it. Nothing
else except the two short lines of self-check at the end.
