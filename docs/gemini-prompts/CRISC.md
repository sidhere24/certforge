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

## How much to write

**Write 40 questions.** That is the most that fits in one answer without being cut
off. Write more if you can keep them good — but never at the cost of the checks below.
Spread them across the lessons: every lesson in the list below should get at least one, and
the lessons with more syllabus in them should get more.

## The shape of the answer

Return **only** a JSON object, no prose before it, in exactly this shape:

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
options, every lesson covered, and no question that repeats one of the questions already
in the bank (they are listed below, cut short — do not write the same question again).

Then, after the JSON, add two short lines: how many questions you wrote, and how many
you hand-checked the arithmetic on.

---

# This examination

- **Exam code:** CRISC
- **Course slug:** isaca-certified-risk-information-systems-control
- **Examining body:** ISACA
- **The bank has 155 questions. The floor is 300, so it needs 145 more — this round should bring 40.**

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
questions across the lessons in proportion to how much of the syllabus each one covers,
and give every lesson at least one.

- CRISC-d1s1 — 1.1 Organisational governance: strategy, structure, culture and resilience   (domain: Domain 1: Governance (26%); 11 questions already)
- CRISC-d1s2 — 1.2 Enterprise risk management and the lines of defence   (domain: Domain 1: Governance (26%); 11 questions already)
- CRISC-d1s3 — 1.3 Risk appetite, risk tolerance and the risk profile   (domain: Domain 1: Governance (26%); 10 questions already)
- CRISC-d1s4 — 1.4 Risk frameworks and the external requirements   (domain: Domain 1: Governance (26%); 10 questions already)
- CRISC-d2s1 — 2.1 Risk identification: events, threats, vulnerabilities and scenarios   (domain: Domain 2: Risk assessment (22%); 8 questions already)
- CRISC-d2s2 — 2.2 Risk analysis: methodologies, inherent and residual risk   (domain: Domain 2: Risk assessment (22%); 9 questions already)
- CRISC-d2s3 — 2.3 The business impact analysis and the risk register in practice   (domain: Domain 2: Risk assessment (22%); 9 questions already)
- CRISC-d2s4 — 2.4 Running the assessment and reporting the result   (domain: Domain 2: Risk assessment (22%); 7 questions already)
- CRISC-d3s1 — 3.1 Risk response options and ownership   (domain: Domain 3: Risk response and reporting (32%); 8 questions already)
- CRISC-d3s2 — 3.2 Supply chain risk, issues, findings and exceptions   (domain: Domain 3: Risk response and reporting (32%); 8 questions already)
- CRISC-d3s3 — 3.3 Control design, selection and implementation   (domain: Domain 3: Risk response and reporting (32%); 8 questions already)
- CRISC-d3s4 — 3.4 Control testing, monitoring and reporting   (domain: Domain 3: Risk response and reporting (32%); 8 questions already)
- CRISC-d3s5 — 3.5 Planning the treatment and reporting the position   (domain: Domain 3: Risk response and reporting (32%); 9 questions already)
- CRISC-d3s6 — 3.6 Monitoring the control environment and the data behind it   (domain: Domain 3: Risk response and reporting (32%); 8 questions already)
- CRISC-d4s1 — 4.1 Technology principles, roadmaps and enterprise architecture   (domain: Domain 4: Technology and security (20%); 8 questions already)
- CRISC-d4s2 — 4.2 Operations, the development life cycle, data and projects   (domain: Domain 4: Technology and security (20%); 8 questions already)
- CRISC-d4s3 — 4.3 Technology resilience, emerging technology and the security principles   (domain: Domain 4: Technology and security (20%); 8 questions already)
- CRISC-d4s4 — 4.4 Putting the domain together: technology, security and risk   (domain: Domain 4: Technology and security (20%); 7 questions already)

## The questions already in the bank

Do not write these again. They are cut short so you can see the angle each one takes.

- CRISC-d1s1: A risk professional finds a genuine weakness in the organisation's supplier onboarding process and cannot trac
- CRISC-d1s1: An organisation's policy states that supplier contracts are reviewed every year, while the operations team rev
- CRISC-d1s1: Which two statements correctly distinguish disaster recovery planning from business continuity planning in an 
- CRISC-d1s1: A risk professional is asked which document states what must be done and why, and which one tells an administr
- CRISC-d1s1: A risk owner and a control owner disagree about who should sign off a new control. The audit committee will re
- CRISC-d1s1: A board member asks why the organisation's risk appetite says it will not tolerate any unplanned downtime, giv
- CRISC-d1s1: Which two statements correctly describe how an organisation's culture affects the effectiveness of its risk co
- CRISC-d1s1: A risk professional is told by a manager to leave a control gap out of the assurance report because the projec
- CRISC-d1s1: An organisation has no record of the servers it owns, who is responsible for them, or what they cost. The find
- CRISC-d1s1: A risk professional is asked why a business objective should be measurable, and how measurability changes the 
- CRISC-d1s1: A risk committee cannot agree who should chair it, because every member is also part of the management team wh
- CRISC-d1s2: A risk professional reviews an organisation where the compliance team writes the privacy standard and also ope
- CRISC-d1s2: A card scheme's contract forbids storing card data after authorisation, while the organisation's own policy sa
- CRISC-d1s2: A risk professional is asked whether the stored data store or the enterprise risk register should be the basis
- CRISC-d1s2: Which two frameworks does ISACA name in Domain 1, and what is each one for?
- CRISC-d1s2: An organisation's supplier management is concentrated: one supplier provides components for every product line
- CRISC-d1s2: A risk professional is asked what enterprise risk management actually changes for a business unit manager. The
- CRISC-d1s2: Which two statements correctly describe what internal audit contributes in the three lines model, and what it 
- CRISC-d1s2: A risk professional reviews a governance framework and finds that the second line sets the standard but never 
- CRISC-d1s2: An organisation has no supplier contract review procedure, and the assessment finds contracts being signed wit
- CRISC-d1s2: A risk professional is asked how monitoring differs from assurance in the three lines model. The audit committ
- CRISC-d1s2: A risk professional finds that the organisation's key performance indicators are reported to the board without
- CRISC-d1s3: A business unit's service recovers from a regional outage in six hours, and the unit's agreed tolerance for th
- CRISC-d1s3: A risk professional assesses forty risks and finds every one inside its tolerance, yet the portfolio breaches 
- CRISC-d1s3: Who sets the organisation's risk appetite, who sets the tolerance for a particular risk, and who accepts a ris
- CRISC-d1s3: Which two statements correctly distinguish the organisation's risk appetite from the risk tolerance on a singl
- CRISC-d1s3: A residual risk sits inside its tolerance but above the appetite for the category. The finding has to go into 
- CRISC-d1s3: A risk professional is asked what a key risk indicator is for in the governance of an organisation's exposure.
- CRISC-d1s3: An organisation's risk profile shows that its exposure has risen steadily for four quarters while every risk r
- CRISC-d1s3: A new technology appears and the organisation has no control for it, so it is an emerging risk. The assessment
- CRISC-d1s3: A risk professional finds that the organisation's residual risk for a payment service is inside its tolerance,
- CRISC-d1s3: A risk professional is asked how a risk owner should treat a risk whose residual risk sits between the organis
- CRISC-d1s4: An organisation keeps customer contact data for five years because its own retention policy says so, but the d
- CRISC-d1s4: A cloud supplier does not hold a certification that a customer contract requires the organisation to have from
- CRISC-d1s4: Which two frameworks does the CRISC blueprint name in Domain 1, and what is each one used to measure?
- CRISC-d1s4: A risk professional must choose between ISO 31000 and a control catalogue for an assessment. The organisation'
- CRISC-d1s4: A regulation and a customer contract impose conflicting retention periods on the same data. The finding has to
- CRISC-d1s4: Why does a legal requirement act as a criterion in an assessment, while a target the organisation has set for 
- CRISC-d1s4: A risk professional is asked which of the following is a regulatory rather than a legal requirement. The risk 
- CRISC-d1s4: An organisation adopts a control baseline for its servers and wants to know how it differs from the risk frame
- CRISC-d1s4: A client asks the risk professional which obligation requires a personal data incident to be reported to the r
- CRISC-d1s4: Why does the CRISC domain treat a contractual requirement as a constraint on the organisation rather than as a
- CRISC-d2s1: An assessment lists an unpatched service on an internal host, but no scenario has been written for it. The aud
- CRISC-d2s1: A campaign is announced against organisations in the client's sector, using a technique the assessment did not
- CRISC-d2s1: Which two statements correctly distinguish a threat from a vulnerability in the vocabulary of this domain?
- CRISC-d2s1: An organisation's issue log has 140 entries and the risk register has been closed for the quarter. The board w
- CRISC-d2s1: A design team is running threat modelling six months after a new customer application has launched. The client
- CRISC-d2s1: Why does a risk scenario have to carry a consequence, and what happens to a scenario written without one?
- CRISC-d2s1: Which two statements correctly describe what vulnerability management contributes to an organisation's risk as
- CRISC-d2s1: A risk professional is asked how exposure differs from vulnerability when the assessment describes the estate.
- CRISC-d2s2: A register entry shows an inherent rating of severe and a residual rating of moderate for a payment service. T
- CRISC-d2s2: A client asks for a monetary figure for every risk in its portfolio so that finance can compare the spending. 
- CRISC-d2s2: An assessment rates a data breach at a large monetary figure, assuming the organisation holds two years of cus
- CRISC-d2s2: A risk register holds ratings for 200 risks but records no owner for any of them. The board will see the outco
- CRISC-d2s2: Two assessments of the same organisation reach different ratings for the same risk. The client's own review of
- CRISC-d2s2: A control in a register entry is documented, assigned and funded, but nobody has confirmed that it is performe
- CRISC-d2s2: A risk professional is asked why a recognised risk assessment standard matters to the organisation. The client
- CRISC-d2s2: Which two statements correctly describe what a Monte Carlo simulation contributes to a risk analysis?
- CRISC-d2s2: A risk professional is asked how a limitation in an assessment should be handled. The risk owner has to decide
- CRISC-d2s3: A BIA records that a claims service can be unavailable for no more than four hours without breaching a reporti
- CRISC-d2s3: A business impact analysis is produced and lists every server in the data centre with its hardware cost. The o
- CRISC-d2s3: A risk register is produced with 180 entries and no owner column, and six months later it is unchanged even th
- CRISC-d2s3: A risk professional is asked what the recovery point objective tells the business. The result has to appear in
- CRISC-d2s3: A client keeps its issues, control gaps and exceptions in three separate systems, so no one can see the whole 
- CRISC-d2s3: An assessment finds a control gap, and the client asks whether it should be recorded as an issue. The audit co
- CRISC-d2s3: A risk professional is asked how the business impact analysis supports the impact rating of a risk scenario. T
- CRISC-d2s3: A client's critical process is used by two other processes, and the impact analysis records that loss only onc
- CRISC-d2s3: A risk professional is asked what makes an entry in a risk register a managed risk rather than a recorded one.
- CRISC-d2s4: A control owner says the quarterly data deletion runs and produces a report. The assessor finds one report fro
- CRISC-d2s4: An assessment delivers forty findings and the client repeats most of them at the next assessment. The finding 
- CRISC-d2s4: A scoping note for an assessment lists the systems in scope but not the areas the assessment will not cover. T
- CRISC-d2s4: An assessor gathers evidence from interviews, system records and observation. The client's own review of the f
- CRISC-d2s4: A risk professional is asked how the assessment result should reach the organisation's existing risk register.
- CRISC-d2s4: An assessment report is delivered without a second reviewer having checked the findings, and the client later 
- CRISC-d2s4: A risk professional is asked what an executive summary has to achieve in a risk assessment report. The result 
- CRISC-d3s1: A client buys cyber insurance and records its credit card breach risk as transferred. The organisation's asses
- CRISC-d3s1: An organisation faces a warehouse fire that would stop fulfilment for a week. It installs fire detection and s
- CRISC-d3s1: A risk professional is asked why the framework keeps risk ownership and control ownership apart. The audit com
- CRISC-d3s1: A risk professional is asked which two items every treatment decision record has to contain, and why. The orga
- CRISC-d3s1: A business unit proposes to stop its legacy reporting service entirely because the risk in maintaining it has 
- CRISC-d3s1: A risk professional is asked why avoiding an activity is rarely the right treatment for a business process. Th
- CRISC-d3s1: A control owner proposes a treatment, and the risk owner agrees because the control owner built it. The risk o
- CRISC-d3s1: A risk professional is asked which two statements correctly describe what a decision to accept a risk has to r
- CRISC-d3s2: A critical supplier refuses an audit and offers a certification that covers a different set of services. The a
- CRISC-d3s2: A register shows a two-year-old exception to the quarterly access review for a system holding customer data, w
- CRISC-d3s2: Which two statements correctly distinguish an exception from an exemption in the governance of a requirement?
- CRISC-d3s2: A risk professional is asked why fourth-party suppliers belong in the organisation's supply chain risk assessm
- CRISC-d3s2: A supplier will not provide an assessment report, will not allow an audit, and will not answer the questionnai
- CRISC-d3s2: A supplier assessment finds that the supplier's data centre holds the organisation's customer records. The ass
- CRISC-d3s2: A risk professional is asked how the frequency of third-party reassessment should be set. The board will see t
- CRISC-d3s2: A risk professional is asked which two statements correctly distinguish an issue from a finding. The client's 
- CRISC-d3s3: A client's quarterly privileged account review is documented and the reports show it ran every quarter. Testin
- CRISC-d3s3: An organisation selects a strong detective control for a scenario whose real exposure is entirely in the impac
- CRISC-d3s3: A risk professional is asked which two statements correctly describe what a control framework contributes to a
- CRISC-d3s3: Which two statements correctly distinguish the four types of control the framework names?
- CRISC-d3s3: A risk professional is asked why segregation of duties appears in the framework's control design questions. Th
- CRISC-d3s3: A client implements a control that costs more to run than the annual loss it would prevent, but it satisfies t
- CRISC-d3s3: A risk professional is asked how a control is chosen for a specific risk scenario. The result has to appear in
- CRISC-d3s3: A control is well designed and an assessment confirms it operates for eleven months, then the person who perfo
- CRISC-d3s4: A division's order processing performance is on target, while the key risk indicator for the same process is r
- CRISC-d3s4: A risk register shows a treatment with an owner and a date eighteen months in the past, with the interim expos
- CRISC-d3s4: A tester examines a sample of reconciliations the control owner performs each month. The organisation's assess
- CRISC-d3s4: A risk professional is asked what distinguishes a key control indicator from a key risk indicator. The audit c
- CRISC-d3s4: A risk professional is asked which two statements correctly describe what makes a risk report useful to its re
- CRISC-d3s4: An organisation notices that a supplier's contract now requires a certification the supplier does not hold, af
- CRISC-d3s4: A tester re-performs a manual reconciliation on a sample of items and compares the result with the owner's rec
- CRISC-d3s4: A risk professional is asked how data used in a risk report has to be validated. The organisation's assessment
- CRISC-d3s5: A programme of twelve treatments is approved with overlapping dates, and two of the projects need the same pla
- CRISC-d3s5: A quarterly board pack contains forty findings, a chart of the risk profile and the decisions being asked for 
- CRISC-d3s5: A risk professional is asked how the organisation decides which treatments to fund first. The client's own rev
- CRISC-d3s5: A control has reduced the exposure to inside its tolerance and the treatment is complete. The assessment has t
- CRISC-d3s5: A risk professional is asked what benefit realisation means in the treatment process. The risk owner has to de
- CRISC-d3s5: A risk professional is asked what a board pack has to contain. The result has to appear in the register before
- CRISC-d3s5: A client has a risk inside tolerance and proposes to stop monitoring it because the treatment has worked. The 
- CRISC-d3s5: A risk professional is asked how the cost of running a control affects the treatment decision. The organisatio
- CRISC-d3s5: A risk professional is asked what a treatment portfolio has to avoid, and why. The finding has to go into the 
- CRISC-d3s6: A client monitors the number of failed logins across the estate with an alert when the count exceeds a thousan
- CRISC-d3s6: An estate's monitoring includes an endpoint agent that reports configuration drift, and the agent was retired 
- CRISC-d3s6: A risk professional is asked how continuous monitoring and a periodic control test should be used together. Th
- CRISC-d3s6: A risk professional is asked what validation of monitoring data involves and why it matters. The risk owner ha
- CRISC-d3s6: A client's monitoring programme has grown to thirty metrics and the board pack now shows all thirty, most of w
- CRISC-d3s6: A risk professional is asked what a monitoring metric needs before it can be relied on in a board pack. The au
- CRISC-d3s6: A client finds that its monitoring data covers only part of the estate, because two platforms send to a collec
- CRISC-d3s6: A risk professional is asked how the framework expects a monitoring programme to resist decline. The finding h
- CRISC-d4s1: An assessment finds that every application in a bank authenticates through one identity provider, so an outage
- CRISC-d4s1: A bank's technology roadmap lists a new payments platform, a new data lake and a new core system, and retires 
- CRISC-d4s1: A risk professional is asked what technology principles contribute that a policy does not. The board will see 
- CRISC-d4s1: An organisation is deciding whether to centralise identity across its whole estate or let each system hold its
- CRISC-d4s1: A risk professional is asked how an emerging technology should be handled in the assessment. The client's own 
- CRISC-d4s1: A risk professional is asked what an architecture decision record is for. The assessment has to state the answ
- CRISC-d4s1: A risk professional is asked how a target architecture differs from a reference architecture. The risk owner h
- CRISC-d4s1: A risk professional is asked why the assessment should be updated when a major platform migration happens. The
- CRISC-d4s2: An organisation's change process records the request, the risk assessment and the authorisation, but the backo
- CRISC-d4s2: A delivery pipeline deploys to production automatically whenever the tests pass, and no step requires a human 
- CRISC-d4s2: A client deletes customer records from its main database in response to a deletion request. The audit committe
- CRISC-d4s2: A risk professional is asked where security and risk activity should sit in the development life cycle. The or
- CRISC-d4s2: An organisation runs an agile programme and the risk professional is told there are no stage gates because the
- CRISC-d4s2: A risk professional is asked what portfolio management contributes that project management does not. The resul
- CRISC-d4s2: An organisation's incident and problem management processes are described as separate. The client's own review
- CRISC-d4s2: A risk professional is asked why asset management matters to the risk framework. The audit committee will read
- CRISC-d4s3: A business impact analysis sets a two-hour recovery objective for a payments service whose infrastructure take
- CRISC-d4s3: An organisation counts its security awareness training by attendance rate, and a risk professional asks what h
- CRISC-d4s3: An organisation stores personal data in a cloud platform and believes the provider is responsible for securing
- CRISC-d4s3: A risk professional is asked what the information security frameworks and standards contribute to an assessmen
- CRISC-d4s3: A client collects full date of birth, home address and payment card details for a service that only needs the 
- CRISC-d4s3: An organisation introduces an automated triage tool that decides which security alerts are escalated. The find
- CRISC-d4s3: A risk professional is asked what a privacy principle contributes to a design review that a legal review does 
- CRISC-d4s3: An organisation's resilience work includes a documented failover that has never been tested. The organisation'
- CRISC-d4s4: A client has moved a regulated customer application into a public cloud. Which two changes does the risk profe
- CRISC-d4s4: An organisation's principle says all administrative access goes through the identity provider, but a migrated 
- CRISC-d4s4: A client reports that privileged access reviews are completed every quarter and the metric looks healthy, but 
- CRISC-d4s4: A risk professional is asked where the risk function should contribute in the chain from a technology principl
- CRISC-d4s4: An organisation has moved a regulated customer application into a public cloud and the client is asking what h
- CRISC-d4s4: A risk professional is asked why a technology assessment that ignores the security principles produces finding
- CRISC-d4s4: A risk professional is asked how privacy duties fit into the technology work rather than into the legal review

## What to hand back

The JSON object, exactly as specified above, with 40 questions in
it. Nothing else except the two short lines of self-check at the end.
