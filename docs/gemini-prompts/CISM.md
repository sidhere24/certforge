# CISM — Certified Information Systems Manager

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

- **Exam code:** CISM
- **Course slug:** isaca-certified-information-systems-manager
- **Examining body:** ISACA
- **The bank has 170 questions. The floor is 300, so it needs 130 more — this round should bring 40.**

## The published blueprint

Information Security Governance (17%)
Information Security Risk Management (20%)
Information Security Program Development and Management (33%)
Information Security Incident Management (30%)

## Where the facts come from

- the examination page: https://www.isaca.org/credentials/cism

Write questions that fit the blueprint above. If a question needs a fact the blueprint
does not cover, it does not belong in this bank.

## The lessons, and where the questions go

Put every question into one of these lessons using its source key in "k". Spread the
questions across the lessons in proportion to how much of the syllabus each one covers,
and give every lesson at least one.

- CISM-d1s1 — 1.1 Enterprise Governance and the Information Security Strategy   (domain: 1. Information Security Governance (17%): Enterprise Governance, Information Security Strategy, Governance Frameworks and Reporting; 10 questions already)
- CISM-d1s2 — 1.2 Roles, Business Case, Stakeholder Commitment and Ethics   (domain: 1. Information Security Governance (17%): Enterprise Governance, Information Security Strategy, Governance Frameworks and Reporting; 10 questions already)
- CISM-d1s3 — 1.3 Governance Frameworks, Metrics and Reporting   (domain: 1. Information Security Governance (17%): Enterprise Governance, Information Security Strategy, Governance Frameworks and Reporting; 9 questions already)
- CISM-d2s1 — 2.1 Risk Assessment and Analysis   (domain: 2. Information Security Risk Management (20%): Risk Assessment, Risk Response and Risk Treatment, Risk Ownership, Monitoring and Reporting; 12 questions already)
- CISM-d2s2 — 2.2 Risk Treatment and the Treatment Cycle   (domain: 2. Information Security Risk Management (20%): Risk Assessment, Risk Response and Risk Treatment, Risk Ownership, Monitoring and Reporting; 11 questions already)
- CISM-d2s3 — 2.3 Risk Ownership, Monitoring and Reporting   (domain: 2. Information Security Risk Management (20%): Risk Assessment, Risk Response and Risk Treatment, Risk Ownership, Monitoring and Reporting; 11 questions already)
- CISM-d3s1 — 3.1 Program Development: Resources, Assets, Classification and Policy   (domain: 3. Information Security Program (33%): Program Development, Control Design and Selection, Control Implementation and Testing, Awareness, External Services, Metrics and Reporting; 15 questions already)
- CISM-d3s2 — 3.2 Control Design and Selection: Access Control, Cryptography and Key Management   (domain: 3. Information Security Program (33%): Program Development, Control Design and Selection, Control Implementation and Testing, Awareness, External Services, Metrics and Reporting; 14 questions already)
- CISM-d3s3 — 3.3 Control Implementation, Testing and Change Management   (domain: 3. Information Security Program (33%): Program Development, Control Design and Selection, Control Implementation and Testing, Awareness, External Services, Metrics and Reporting; 13 questions already)
- CISM-d3s4 — 3.4 Awareness, External Services, Program Metrics and Reporting   (domain: 3. Information Security Program (33%): Program Development, Control Design and Selection, Control Implementation and Testing, Awareness, External Services, Metrics and Reporting; 14 questions already)
- CISM-d4s1 — 4.1 Incident Management Readiness   (domain: 4. Incident Management (30%): Incident Management Readiness, Detection and Analysis, Containment, Eradication and Recovery, Post-Incident Review; 14 questions already)
- CISM-d4s2 — 4.2 Detection and Analysis   (domain: 4. Incident Management (30%): Incident Management Readiness, Detection and Analysis, Containment, Eradication and Recovery, Post-Incident Review; 14 questions already)
- CISM-d4s3 — 4.3 Containment, Eradication, Recovery and Communications   (domain: 4. Incident Management (30%): Incident Management Readiness, Detection and Analysis, Containment, Eradication and Recovery, Post-Incident Review; 13 questions already)
- CISM-d4s4 — 4.4 Post-Incident Review, Lessons Learned and Readiness Testing   (domain: 4. Incident Management (30%): Incident Management Readiness, Detection and Analysis, Containment, Eradication and Recovery, Post-Incident Review; 10 questions already)

## The questions already in the bank

Do not write these again. They are cut short so you can see the angle each one takes.

- CISM-d1s1: A retail group has appointed its first chief information security officer, and the board wants a security stra
- CISM-d1s1: The CISO at Fairhaven Group has to answer a customer who demands evidence of a specific certification, and a r
- CISM-d1s1: Meridian Systems has a security function that reports to the chief technology officer and can only escalate te
- CISM-d1s1: Calder Foods is opening a marketplace in two new countries, and the chief information security officer has to 
- CISM-d1s1: Sable Logistics has asked the chief information security officer to produce the investment case for a security
- CISM-d1s1: The board at Pinewell Energy wants one framework for everything, and the CISO has to choose between COBIT 2019
- CISM-d1s1: Westmoor Group has a board that asks what the security programme is achieving, and the security team produces 
- CISM-d1s1: Calder Group has no security strategy and no framework in place at all, and the board has asked the CISO to pr
- CISM-d1s1: A group has appointed its first chief information security officer, and the board has asked for a plan for the
- CISM-d1s1: The board at Pinewell Systems has approved a security strategy, and the CISO now needs the money and the suppo
- CISM-d1s2: A financial services group asks its CISO to show the board that security is part of how the organisation is go
- CISM-d1s2: The CISO at Halcyon Group has written the security responsibilities for access, data, change, incident respons
- CISM-d1s2: Calder Foods asks for funding for a data-loss-prevention tool, and the CISO has to present a case to the finan
- CISM-d1s2: Sable Logistics has one document called the Information Security Policy that contains requirements, technical 
- CISM-d1s2: The executive sponsor at Pinewell Energy agrees with the CISO in the meeting and then reverts to the old pract
- CISM-d1s2: A CISO is asked to approve a control exception that the general counsel believes would be unlawful in the coun
- CISM-d1s2: Larkspur Energy has three thousand staff, and the CISO has to define who is accountable for information securi
- CISM-d1s2: Calder Media has a CISO who is trusted by the board but whose programme has no independent assurance, and the 
- CISM-d1s2: Ridgeway Energy must write the first information security policy for the group, and the CISO has to decide wha
- CISM-d1s2: Pinewell Systems has asked the CISO to evaluate a business case that another function has written for a securi
- CISM-d1s3: A manufacturing group has a control list, a compliance score of 94% and a board pack of activity, and the risk
- CISM-d1s3: Sable Logistics has adopted COBIT 2019 and the security team now has a large objective structure. The CISO's n
- CISM-d1s3: Calder Group's board pack lists the number of security incidents, the number of controls tested and the number
- CISM-d1s3: Pinewell Systems has to report to a board that owns no technology, on a programme that is three years old. Whi
- CISM-d1s3: Westmoor Group has a metric for the number of security alerts triaged each month, and the board has never acte
- CISM-d1s3: Ridgeway Energy runs its security programme and its enterprise risk register as two separate systems, and the 
- CISM-d1s3: Calder Media has to report to its board on the overall effectiveness of the information security programme, an
- CISM-d1s3: Pinewell Group has adopted a governance framework and a set of metrics, and the CISO wants the two to reinforc
- CISM-d1s3: The CISO at Calder Group has to choose the frameworks the programme reports against and the measures it report
- CISM-d2s1: A logistics group re-runs its annual risk assessment and the ranking has not changed in four years, and the CI
- CISM-d2s1: The security team at Fairhaven Group receives an external scan finding and an internal audit finding that poin
- CISM-d2s1: Calder Foods has to rank ninety risks and only fund treatment for ten of them, and the CISO has been asked to 
- CISM-d2s1: Westmoor Group has never stated how much risk it is prepared to accept, and the CISO has been asked to run the
- CISM-d2s1: The CISO at Pinewell Systems has found that the group outsourced its customs filing to a provider the organisa
- CISM-d2s1: Calder Media values a warehouse automation platform at 4 million, estimates that a ransomware event would dama
- CISM-d2s1: Sable Logistics has a risk register with three years of entries and no review dates, and the CISO asks the own
- CISM-d2s1: The board at Ridgeway Energy asks the CISO to show which of the organisation risks have increased during the y
- CISM-d2s1: Larkspur Media moved its media archive to a cloud provider, and the CISO is asked how the risk assessment shou
- CISM-d2s1: The CISO at Harlow Group is preparing the annual assessment and has to decide how to handle a risk that the bu
- CISM-d2s1: The risk analyst at Fairhaven Group has produced a ranked list of ninety risks, and the CISO has to present it
- CISM-d2s1: Calder Foods has to assess ninety risks, and the CISO has to produce one page for the board that shows which r
- CISM-d2s2: The CISO at Fairhaven Group has a risk register of ninety entries and a budget that will treat six of them, an
- CISM-d2s2: A financial group keeps a set of on-site backup tapes for a system that is also backed up in a tested cloud se
- CISM-d2s2: Calder Foods has cyber insurance that pays out if the group meets the policy conditions, and the CISO is writi
- CISM-d2s2: A risk at Pinewell Energy has been carried for two years with no treatment, no formal acceptance and no review
- CISM-d2s2: Westmoor Group has implemented a new control for a risk it is treating, and the CISO has to show the board tha
- CISM-d2s2: Sable Logistics has a risk that the business carries on purpose, and the CISO has been asked to confirm who th
- CISM-d2s2: The CISO at Halcyon Group has to report the risk position to the board, and two risks have moved above the tol
- CISM-d2s2: Calder Media cannot implement the primary control for a risk before a system replacement in two years, and the
- CISM-d2s2: Larkspur Energy has a risk that is well understood and the organisation has decided to carry it, and the CISO 
- CISM-d2s2: The CISO at Ridgeway Energy has to write a treatment plan for a risk that will be mitigated with a new control
- CISM-d2s2: Pinewell Systems has completed a treatment for a risk, and the CISO has to report the outcome of that work to 
- CISM-d2s3: A group has a mature risk register that is reported quarterly, and the CISO has noticed that the reports are l
- CISM-d2s3: The CISO at Fairhaven Group has replaced the annual re-scoring of the register with a small set of key risk in
- CISM-d2s3: Calder Foods has to report the risk position to the board, and the CISO is choosing what to put on the page fo
- CISM-d2s3: The CISO at Sable Logistics has found that a supplier of a payroll service has started storing the client data
- CISM-d2s3: Westmoor Group has a risk owner who has accepted a risk, and a control owner who runs the control that reduces
- CISM-d2s3: The board at Pinewell Energy wants a single number that shows whether the organisation is inside its risk tole
- CISM-d2s3: Calder Media has two hundred risks on the register and the CISO must report them to the board without swamping
- CISM-d2s3: The CISO at Halcyon Group has found that a requirement the organisation is bound by is not being met, and the 
- CISM-d2s3: Larkspur Energy has to set up the ongoing monitoring of its risk position between the annual assessment cycles
- CISM-d2s3: Ridgeway Energy has to report the risk position to its stakeholders, and the CISO has two audiences with very 
- CISM-d2s3: The CISO at Harlow Group has set the tolerance for the loss of customer data and wants to know the moment it i
- CISM-d3s1: A consumer goods group has appointed its first chief information security officer, and the group sells to two 
- CISM-d3s1: The CISO at Fairhaven Group has a scanner that nobody runs, a compliance officer and a network engineer, and a
- CISM-d3s1: Calder Foods has one document called the Information Security Policy that mixes what the organisation requires
- CISM-d3s1: Sable Logistics has to choose the frameworks its security programme aligns to, and the board has asked why it 
- CISM-d3s1: Westmoor Group classifies its information at three levels, and every document in the business carries a label,
- CISM-d3s1: The CISO at Pinewell Energy reports to the board on the security programme, and the board keeps asking what ha
- CISM-d3s1: Calder Media has classified its data and written the policy, and the CISO has to show the auditors where the c
- CISM-d3s1: Ridgeway Energy has a new business unit and a new data set, and the CISO has to decide how the assets are brou
- CISM-d3s1: Larkspur Media has finished identifying its assets, and the CISO is writing the programme documentation that f
- CISM-d3s1: The CISO at Harlow Group has one piece of software that the business uses to price jobs, and nobody in the sec
- CISM-d3s1: Calder Media has classified its data, and the board has asked for a list of every information asset the group 
- CISM-d3s1: At Pinewell Systems a manager wants to run a recruitment system that has not been through the security review,
- CISM-d3s1: Ridgeway Energy is required by its card processor to meet a published payment standard, and the CISO has to sh
- CISM-d3s1: The board at Larkspur Media has asked the CISO to justify the three people she is asking to hire. What does th
- CISM-d3s1: Harlow Group has classified a new data set, and the business wants somebody in the marketing team to be able t
- CISM-d3s2: A financial services group is designing access to a new payments system, and the business wants every supervis
- CISM-d3s2: Calder Media has a monthly report of failed login attempts, and the board has been told that the risk of accou
- CISM-d3s2: The CISO at Pinewell Energy is choosing how to protect a large archive of customer records that is copied to b
- CISM-d3s2: Westmoor Group has to give access to a repository of legal documents, and the requirement is that access depen
- CISM-d3s2: Ridgeway Energy encrypts its data with strong keys and then stores the keys in the same folder as the data. Th
- CISM-d3s2: Calder Foods has a shared administrator account for its servers, and the CISO has been asked to keep it becaus
- CISM-d3s2: The CISO at Harlow Group must protect data that moves between its systems and over the public internet, and ha
- CISM-d3s2: Sable Logistics has a new design that stores the encryption key for each customer record next to the record, a
- CISM-d3s2: The CISO at Juniper Stores has to recommend an access model for three different systems, and the board has ask
- CISM-d3s2: At Sable Logistics a manager asks for read access to the whole customer database because one of her team may n
- CISM-d3s2: Calder Media grants administrators permanent elevated rights because the systems run overnight, and the CISO h
- CISM-d3s2: The CISO at Westmoor Energy needs each service to know the identity of the organisation talking to it, and the
- CISM-d3s2: A group has to let staff in a call centre read a customer record without printing it, and the data protection 
- CISM-d3s2: Ridgeway Energy protects its domain controllers with a second factor, and the CISO has to describe the control
- CISM-d3s3: A group's access review is performed every quarter and signed off as complete, but the auditor finds that the 
- CISM-d3s3: Calder Media has designed a strong vendor security questionnaire, but the security team signs it after the sup
- CISM-d3s3: A production change is needed tonight because a data feed has failed, and the release removes the peer review 
- CISM-d3s3: Ridgeway Energy writes security requirements after the functional requirements have been approved, and the bui
- CISM-d3s3: Calder Media has implemented five controls and the auditors find that three are performed on paper and two not
- CISM-d3s3: At Pinewell Energy the access review is performed every quarter and passed, and the CISO now wants to know whe
- CISM-d3s3: The CISO at Sable Logistics must show the board that the programme's controls are working, and the board wants
- CISM-d3s3: Harlow Group has a control that is performed every month and produces a report nobody reads, and the CISO beli
- CISM-d3s3: Calder Media has a change advisory board that meets monthly, and the changes that need approval in between are
- CISM-d3s3: The CISO at Larkspur Energy finds that a server no longer matches the configuration standard it was built to, 
- CISM-d3s3: Pinewell Systems wants to know whether an attacker could reach a given system, and a consultant is proposing a
- CISM-d3s3: A control at Harlow Group has failed its effectiveness test for the second time, and the business says the fix
- CISM-d3s3: The build team at Fairhaven Group can ship a new service into production on a Friday afternoon, and the CISO h
- CISM-d3s4: Calder Media runs an annual security awareness module and a quiz, and the CISO has been asked to prove that th
- CISM-d3s4: A group has outsourced its payroll processing, and the CISO has been asked to explain the residual risk of tha
- CISM-d3s4: The CISO at Sable Logistics has written security requirements into a supplier contract, and the supplier has s
- CISM-d3s4: Ridgeway Energy has to report on its security programme to the board and to the customers who audit it, and th
- CISM-d3s4: Calder Media's security programme has been running for two years and the CISO has to report whether it is effe
- CISM-d3s4: Pinewell Systems has outsourced its customer contact centre, and the board asks what happens at the end of the
- CISM-d3s4: The CISO at Harlow Group has to explain to the board why a control that is tested and passed every quarter is 
- CISM-d3s4: Larkspur Energy must report on the security programme to a customer who audits its suppliers, and to the board
- CISM-d3s4: The CISO at Ridgeway Energy has found that the group has outsourced a process it could not run itself, and the
- CISM-d3s4: Calder Media has 400 temporary staff on the customer service desk, and the CISO has to include them in the awa
- CISM-d3s4: The CISO at Pinewell Systems has to assess a new managed service provider and has been offered its service org
- CISM-d3s4: Sable Logistics has outsourced its monitoring to a managed provider and the board has asked what the organisat
- CISM-d3s4: The CISO at Westmoor Group wants one measure that shows whether the programme is actually removing access when
- CISM-d3s4: A regulator has asked a group to explain how it identifies and manages its information security risks. What do
- CISM-d4s1: A hospital group has one 40-page document that the IT team uses for any system fault and that the board believ
- CISM-d4s1: Calder Media has never run a business impact analysis, and the CISO has been asked for a recovery time objecti
- CISM-d4s1: The CISO at Sable Logistics has a three-level incident classification, and the board has asked what each level
- CISM-d4s1: Pinewell Systems has run a table-top exercise for the incident response plan and has fixed nothing afterwards.
- CISM-d4s1: The CISO at Harlow Group has to equip the incident response team, and the team has never been able to reach an
- CISM-d4s1: Calder Media has a business continuity plan and a disaster recovery plan, and the board has asked which one th
- CISM-d4s1: Ridgeway Energy has a business impact analysis, and the CISO has to turn it into a continuity commitment. Whic
- CISM-d4s1: The CISO at Westmoor Group has to categorise the incidents the organisation has actually seen, so that each on
- CISM-d4s1: Sable Logistics has never tested its incident response plan, and the CISO has been asked what testing the orga
- CISM-d4s1: Larkspur Media has an incident response plan and a business continuity plan, and the CISO notices that the two
- CISM-d4s1: Ridgeway Energy has decided that any incident affecting customer data is a major incident, and the CISO has to
- CISM-d4s1: The CISO at Pinewell Systems has the business impact analysis finished and the recovery objectives agreed, and
- CISM-d4s1: Westmoor Group has an incident response plan that names a team of nine people, and the CISO has been asked wha
- CISM-d4s1: Calder Media has an incident response plan, a continuity plan and a recovery plan, and the auditors have asked
- CISM-d4s2: A manufacturer discovers, from a customer complaint rather than from a monitoring tool, that a contractor lapt
- CISM-d4s2: Calder Media has been rebuilding the affected servers as soon as an intrusion is confirmed, and the legal team
- CISM-d4s2: Sable Logistics has an incident, and the response team has three hours before the system must be returned to s
- CISM-d4s2: The team at Pinewell Systems has confirmed that a workstation is compromised, and the immediate question is ho
- CISM-d4s2: Ridgeway Energy has a monitoring platform that collects events from every system, and the analysts say it is t
- CISM-d4s2: Harlow Group has found that a member of staff reported an unusual request by email, and the security team was 
- CISM-d4s2: Larkspur Media has to document an incident for a regulator, and the legal team has asked how the record should
- CISM-d4s2: Calder Media has been hit by the same false alarm three times in a week, and the responders now ignore that pa
- CISM-d4s2: The CISO at Pinewell Systems is preparing the detection section of the incident response plan, and the board h
- CISM-d4s2: Sable Logistics has been asked to explain to a customer how the group detected a year-old compromise. The CISO
- CISM-d4s2: The CISO at Fairhaven Group has to choose the detection tools for the new response centre. Which set of tools 
- CISM-d4s2: Larkspur Energy has completed the analysis of an intrusion and knows the scope, but has not yet decided what t
- CISM-d4s2: The response team at Harlow Group has to decide whether to take a compromised server offline, and the business
- CISM-d4s2: The CISO at Westmoor Group has to write the analysis section of the incident response plan, and the team has n
- CISM-d4s3: A group has confirmed a ransomware infection on a file server, and the infrastructure team wants to restore it
- CISM-d4s3: Calder Media has isolated the affected file server and the business is losing money, and the CISO has to choos
- CISM-d4s3: The team at Sable Logistics has removed the malware but has not yet found how the attacker first got in. What 
- CISM-d4s3: Pinewell Systems restores a server from a backup and puts it back into production, and three weeks later the s
- CISM-d4s3: Harlow Group has had a breach affecting customer data in two of its markets, and the legal team has to advise 
- CISM-d4s3: The incident at Ridgeway Energy is bigger than the on-call engineers authority, and the business is asking for
- CISM-d4s3: Calder Media has to rebuild a server after a compromise, and the infrastructure team has three candidate resto
- CISM-d4s3: The response team at Larkspur Energy has been working for six hours and the CISO asks what should be happening
- CISM-d4s3: Sable Logistics has to show an insurer what happened after a ransomware incident, and the insurer has asked fo
- CISM-d4s3: The CISO at Pinewell Systems has to describe the difference between the containment decision and the eradicati
- CISM-d4s3: Ridgeway Energy has a contractual obligation to tell a customer within 24 hours of an incident affecting their
- CISM-d4s3: Calder Media has recovered its systems and the service is working, and the business wants the incident closed 
- CISM-d4s3: The team at Westmoor Group has contained a compromised server, and the CISO has to choose between isolating it
- CISM-d4s4: A payments group has had an incident in which a compromised account moved money, and the executive team wants 
- CISM-d4s4: The review at Pinewell Systems produces the lesson that the team was stretched during the incident. Which stat
- CISM-d4s4: The CISO at Fairhaven Group has to report the incident review to the board, and the business wants to know whe
- CISM-d4s4: After an incident, the response team isolated a production system for six hours, and the plant lost a shift. W
- CISM-d4s4: Larkspur Energy has finished the review of a serious incident, and the corrective actions are listed. The CISO
- CISM-d4s4: The CISO at Ridgeway Energy has to write the corrective actions from the last review, and the board has asked 
- CISM-d4s4: Calder Medias last incident review found that the on-call list had never been tested, and the corrective actio
- CISM-d4s4: The CISO at Harlow Group is asked why the incident review should be blameless, and the executive team wants na
- CISM-d4s4: Pinewell Systems has to decide whether to publish the incident response times, and the CISO wants to use them 
- CISM-d4s4: Westmoor Group has finished its post-incident review, and the CISO has to report to the board. Which two eleme

## What to hand back

The JSON object, exactly as specified above, with 40 questions in
it. Nothing else except the two short lines of self-check at the end.
