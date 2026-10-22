# CEH — Certified Ethical Hacker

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

- **Exam code:** CEH
- **Course slug:** ec-council-certified-ethical-hacker
- **Examining body:** EC-Council
- **The bank has 152 questions and needs 18 more.**

## The published blueprint

Information Security and Ethical Hacking Overview (6%)
Reconnaissance techniques (17%)
System hacking phases and attack techniques (15%)
Network and perimeter hacking (24%)
Web application hacking (14%)
Wireless network hacking (5%)
Mobile platform, IoT, and OT hacking (10%)
Cloud computing (5%)
Cryptography (5%)

## Where the facts come from

- the examination page: https://www.eccouncil.org/certifications/ethical-hacker/

Write questions that fit the blueprint above. If a question needs a fact the blueprint
does not cover, it does not belong in this bank.

## The lessons, and where the questions go

Put every question into one of these lessons using its source key in "k". Spread the
18 questions across the lessons in proportion to how much of the syllabus each
one covers, and give every lesson at least one question.

- CEH-d1s1 — 1.1 Ethical hacking, the hacking process and the frameworks   (domain: Domain 1: Information Security and Ethical Hacking Overview (6%))
- CEH-d2s1 — 2.1 Footprinting and passive reconnaissance   (domain: Domain 2: Reconnaissance techniques (17%))
- CEH-d2s2 — 2.2 Scanning networks and identifying services   (domain: Domain 2: Reconnaissance techniques (17%))
- CEH-d2s3 — 2.3 Enumeration: services, directories and accounts   (domain: Domain 2: Reconnaissance techniques (17%))
- CEH-d3s1 — 3.1 System hacking: gaining access, escalation and malware   (domain: Domain 3: System hacking phases and attack techniques (15%))
- CEH-d3s2 — 3.2 Gaining access, escalation and hiding in practice   (domain: Domain 3: System hacking phases and attack techniques (15%))
- CEH-d4s1 — 4.3 Evading the perimeter controls, in practice   (domain: Domain 4: Network and perimeter hacking (24%))
- CEH-d4s2 — 4.1 Sniffing, social engineering and denial of service   (domain: Domain 4: Network and perimeter hacking (24%))
- CEH-d4s3 — 4.2 Session hijacking and evading the perimeter controls   (domain: Domain 4: Network and perimeter hacking (24%))
- CEH-d5s1 — 5.1 Hacking web servers and web applications   (domain: Domain 5: Web application hacking (14%))
- CEH-d5s2 — 5.2 SQL injection, session attacks and the API surface   (domain: Domain 5: Web application hacking (14%))
- CEH-d6s1 — 6.1 Wireless concepts, encryption and the radio attacks   (domain: Domain 6: Wireless network hacking (5%))
- CEH-d7s1 — 7.1 Mobile platforms and the internet of things   (domain: Domain 7: Mobile platform, IoT, and OT hacking (10%))
- CEH-d7s2 — 7.2 Operational technology and the industrial estate   (domain: Domain 7: Mobile platform, IoT, and OT hacking (10%))
- CEH-d8s1 — 8.1 Cloud models, threats and cloud security   (domain: Domain 8: Cloud computing (5%))
- CEH-d9s1 — 9.1 Cryptography concepts, algorithms, PKI and cryptanalysis   (domain: Domain 9: Cryptography (5%))

## What to hand back

The JSON object, exactly as specified above, with 18 questions in it. Nothing
else except the two short lines of self-check at the end.
