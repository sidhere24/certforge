# ISC2-CGRC — Certified in Governance, Risk and Compliance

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

- **Exam code:** ISC2-CGRC
- **Course slug:** isc2-certified-in-governance-risk-and-compliance
- **Examining body:** ISC2
- **The bank has 180 questions. The floor is 300, so it needs 120 more — this round should bring 40.**

## The published blueprint

Security and Privacy Governance, Risk Management, and Compliance Program (16%)
Scope of the System (10%)
Selection and Approval of Framework, Security, and Privacy Controls (14%)
Implementation of Security and Privacy Controls (17%)
Assessment/Audit of Security and Privacy Controls (16%)
System Compliance (14%)
Compliance Maintenance (13%)

## Where the facts come from

- the examination page: https://www.isc2.org/certifications/cgrc

Write questions that fit the blueprint above. If a question needs a fact the blueprint
does not cover, it does not belong in this bank.

## The lessons, and where the questions go

Put every question into one of these lessons using its source key in "k". Spread the
questions across the lessons in proportion to how much of the syllabus each one covers,
and give every lesson at least one.

- ISC2-CGRC-d1s1 — 1.1 Governance, risk and compliance principles   (domain: Domain 1: Security and Privacy Governance, Risk Management, and Compliance Program (16%); 10 questions already)
- ISC2-CGRC-d1s2 — 1.2 Frameworks and standards   (domain: Domain 1: Security and Privacy Governance, Risk Management, and Compliance Program (16%); 9 questions already)
- ISC2-CGRC-d1s3 — 1.3 Privacy principles   (domain: Domain 1: Security and Privacy Governance, Risk Management, and Compliance Program (16%); 9 questions already)
- ISC2-CGRC-d2s1 — 2.1 System description and boundary   (domain: Domain 2: Scope of the System (10%); 19 questions already)
- ISC2-CGRC-d3s1 — 3.1 Selecting frameworks and controls   (domain: Domain 3: Selection and Approval of Framework, Security, and Privacy Controls (14%); 25 questions already)
- ISC2-CGRC-d4s1 — 4.1 Implementation strategy   (domain: Domain 4: Implementation of Security and Privacy Controls (17%); 29 questions already)
- ISC2-CGRC-d5s1 — 5.1 Assessment and audit   (domain: Domain 5: Assessment/Audit of Security and Privacy Controls (16%); 28 questions already)
- ISC2-CGRC-d6s1 — 6.1 System compliance decision   (domain: Domain 6: System Compliance (14%); 25 questions already)
- ISC2-CGRC-d7s1 — 7.1 Compliance maintenance   (domain: Domain 7: Compliance Maintenance (13%); 26 questions already)

## The questions already in the bank

Do not write these again. They are cut short so you can see the angle each one takes.

- ISC2-CGRC-d1s1: A council's grant management system holds donor records, and the board wants a compliance programme built for 
- ISC2-CGRC-d1s1: A pharmaceutical company is documenting the lifecycle of the patient data its trial system processes, from the
- ISC2-CGRC-d1s1: A hospital's compliance officer is asked which properties the programme must protect across the medical record
- ISC2-CGRC-d1s1: An organisation has two systems that both handle customer records, and the compliance manager must describe ea
- ISC2-CGRC-d1s1: A council wants to build a compliance programme for its grant system and asks which framework to start from. T
- ISC2-CGRC-d1s1: An audit asks who is accountable for each compliance activity in a new programme, and the manager points at a 
- ISC2-CGRC-d1s1: A university is writing the requirements for a new student records system and wants the security and privacy r
- ISC2-CGRC-d1s1: A charity's compliance programme must survive a change of cloud provider without losing its evidence trail. Th
- ISC2-CGRC-d1s1: A manufacturing group reports that its risk register, its control evidence and its privacy records live in thr
- ISC2-CGRC-d1s1: A council's officer is asked which two of the following the CGRC outline names as the sources of a risk and co
- ISC2-CGRC-d1s2: A public sector body must show that its risk programme meets a recognised standard, and the auditor asks which
- ISC2-CGRC-d1s2: A council is establishing its compliance programme for a new statutory requirement and has to decide which fra
- ISC2-CGRC-d1s2: A regulator asks how the organisation decided which controls its new payment service needs, and the compliance
- ISC2-CGRC-d1s2: A retailer's privacy programme is reviewed and the reviewer asks how the organisation decided that a new analy
- ISC2-CGRC-d1s2: A system is described as being in scope for a national security scheme, and the manager wants to know what the
- ISC2-CGRC-d1s2: A programme manager is asked how a new regulation affects a system that was already authorised. In this case, 
- ISC2-CGRC-d1s2: A compliance officer is told the organisation must document its control selection so that an assessor can foll
- ISC2-CGRC-d1s2: A bank must show that the controls protecting its payment platform are still effective after the platform move
- ISC2-CGRC-d1s2: A reviewer asks which two of the following the CGRC outline names among the laws and regulations a candidate h
- ISC2-CGRC-d1s3: A US federal agency must show that its cloud service meets a specific authorisation scheme before a customer w
- ISC2-CGRC-d1s3: A clinic's legal team asks which national law governs the health records the practice holds. Here, The complia
- ISC2-CGRC-d1s3: A charity operating in two European countries asks which data protection law governs the personal data of the 
- ISC2-CGRC-d1s3: A finance team is told that the organisation must comply with a scheme that measures how mature its security p
- ISC2-CGRC-d1s3: A legal adviser asks how the organisation should determine which laws and regulations apply to a new service t
- ISC2-CGRC-d1s3: A committee wants a written record of the legal and regulatory requirements that apply to the organisation, so
- ISC2-CGRC-d1s3: An organisation operates in a jurisdiction that has issued a rule with a different reporting deadline from the
- ISC2-CGRC-d1s3: A professional body asks a candidate which personal data regulation the CGRC outline treats as the internation
- ISC2-CGRC-d1s3: An assessor asks which two of the following the CGRC outline names among the compliance frameworks a candidate
- ISC2-CGRC-d2s1: A council must scope a new grants system for its compliance assessment, and the assessor asks for the system d
- ISC2-CGRC-d2s1: An assessor finds that a charity's system description stops at the application and does not say where the data
- ISC2-CGRC-d2s1: A clinic stores three kinds of data: consultation notes, billing records and research extracts. The framework 
- ISC2-CGRC-d2s1: A bank has to decide the security objectives for the payment messages it exchanges with another bank. In pract
- ISC2-CGRC-d2s1: A university runs a data protection impact assessment on its new student analytics platform and is asked what 
- ISC2-CGRC-d2s1: An assessor asks which level of risk impact the organisation assigned to its new system, and why. In this case
- ISC2-CGRC-d2s1: A manufacturer finds that the machine monitoring its production line sends data to a supplier's platform in an
- ISC2-CGRC-d2s1: Two systems at a hospital share the same database, and the assessor finds that only one of them was described 
- ISC2-CGRC-d2s1: A manufacturer wants the risk impact level of its new system set before the assessor arrives. For the assessme
- ISC2-CGRC-d2s1: A charity's assessment asks how the system handles the paper records that arrive by post each morning. In prac
- ISC2-CGRC-d2s1: An assessor asks whether a system that processes health data was scoped with the privacy requirements in mind,
- ISC2-CGRC-d2s1: A reviewer says the organisation's system description is accurate but says nothing about the information it ho
- ISC2-CGRC-d2s1: A bank asks whether the risk impact level for a new trading platform should match the level already assigned t
- ISC2-CGRC-d2s1: A scope is drawn for a service that runs in the organisation's own data centre and also connects to a partner'
- ISC2-CGRC-d2s1: An organisation is told its system description must also serve as the boundary description the assessor relies
- ISC2-CGRC-d2s1: A reviewer points out that the scoping document lists the data the system holds but never says what the system
- ISC2-CGRC-d2s1: An assessor asks which two of the following the CGRC outline asks the practitioner to determine when scoping a
- ISC2-CGRC-d2s1: A reviewer asks which two of the following the CGRC outline asks the practitioner to determine when describing
- ISC2-CGRC-d2s1: A reviewer asks which two of the following the CGRC outline names among the inputs to the security objectives 
- ISC2-CGRC-d3s1: A charity runs its grant system on a platform that already provides encryption, logging and role-based access.
- ISC2-CGRC-d3s1: A bank's payment platform inherits encryption from its cloud provider but inherits no audit logging. In this c
- ISC2-CGRC-d3s1: A framework gives a baseline, and the organisation's data needs more than the baseline requires for the fields
- ISC2-CGRC-d3s1: An assessor asks how the organisation decided which data handling and marking requirements apply to the inform
- ISC2-CGRC-d3s1: A reviewer cannot tell why a particular control was selected for a system, and the answer is that it was in th
- ISC2-CGRC-d3s1: An organisation's controls are selected and signed off, and six months later nobody can say whether they are s
- ISC2-CGRC-d3s1: A cloud provider supplies the encryption control for a data-at-rest requirement, and the organisation must sup
- ISC2-CGRC-d3s1: A stakeholder group disagrees about which controls a shared service should have, and the assessment cannot sta
- ISC2-CGRC-d3s1: A hospital must mark the records it holds so that clinical staff and finance staff see different things. In pr
- ISC2-CGRC-d3s1: A financial services firm has to show that its continuous monitoring is part of the control selection rather t
- ISC2-CGRC-d3s1: A council has selected its controls and the assessor asks which requirements the controls were selected agains
- ISC2-CGRC-d3s1: A manufacturer applies the same control set to a research system and to a public web service, and the assessor
- ISC2-CGRC-d3s1: An organisation's baseline demands monitoring of its payment platform, and the team wants to leave that out be
- ISC2-CGRC-d3s1: A reviewer asks why a control was tailored rather than implemented as the baseline describes it. The evidence 
- ISC2-CGRC-d3s1: An assessor wants to know who agreed to take responsibility for each control in a shared service. The board's 
- ISC2-CGRC-d3s1: A bank's payment platform is supplied by a consortium of three providers, each offering part of the control se
- ISC2-CGRC-d3s1: An organisation reviews its controls and finds that one of them can only be evidenced for the past year, while
- ISC2-CGRC-d3s1: A reviewer says the organisation's control selection is defensible but that the assessor will not be able to t
- ISC2-CGRC-d3s1: A council adds a public Wi-Fi service for visitors and must decide which controls apply. Here, The evidence fo
- ISC2-CGRC-d3s1: An assessor finds controls marked as implemented, but the evidence comes from the provider's marketing materia
- ISC2-CGRC-d3s1: A charity has to decide whether to adopt a new framework because a funder requires it. For the assessment, The
- ISC2-CGRC-d3s1: A reviewer asks why a particular mitigation was chosen rather than the control the baseline names. In practice
- ISC2-CGRC-d3s1: A reviewer asks which two of the following the CGRC outline lists among the outputs of identifying and documen
- ISC2-CGRC-d3s1: A reviewer asks which two of the following the CGRC outline places among the outputs of selecting and tailorin
- ISC2-CGRC-d3s1: A reviewer asks which two of the following the CGRC outline asks the practitioner to identify when determining
- ISC2-CGRC-d4s1: A council has approved the controls for a new grants system and must now decide how to implement them. At this
- ISC2-CGRC-d4s1: A manager asks which kinds of control a team should identify when planning the implementation of a compliance 
- ISC2-CGRC-d4s1: A programme has to decide how often compliance documentation is reviewed and how often staff are trained. This
- ISC2-CGRC-d4s1: A charity's controls are implemented and one is still not finished, with a named owner and a date. The managem
- ISC2-CGRC-d4s1: An organisation has implemented its controls but written no documentation of them. In this case, The audit tea
- ISC2-CGRC-d4s1: A bank cannot deploy the access control the baseline requires before the system goes live. Here, Two teams dis
- ISC2-CGRC-d4s1: A reviewer asks how the organisation decided that its implementation was aligned with the national and interna
- ISC2-CGRC-d4s1: A manufacturer has to fund the controls for a new system and the finance director asks what the CGRC outline s
- ISC2-CGRC-d4s1: An assessor asks how the organisation decided that a control was working after it was implemented. At this sta
- ISC2-CGRC-d4s1: A council's policy on supplier data is written as a policy, a standard and a procedure. The compliance manager
- ISC2-CGRC-d4s1: A reviewer finds that the risk register has no entry for a control the organisation decided not to implement. 
- ISC2-CGRC-d4s1: A hospital has implemented a new control that will cost money to run each year, and the compliance manager is 
- ISC2-CGRC-d4s1: An assessor samples the evidence for a control and finds a manual checklist with no record of who performed it
- ISC2-CGRC-d4s1: A council must implement controls for a system that will process data in three countries. Here, The answer goe
- ISC2-CGRC-d4s1: A project team implements a control that works, but nobody wrote down what it is supposed to achieve. For the 
- ISC2-CGRC-d4s1: A manufacturer implements the selected controls in the order that suits its project plan, and the assessor ask
- ISC2-CGRC-d4s1: A bank's controls are in place and the residual risk is small but not zero, and the board asks where that risk
- ISC2-CGRC-d4s1: A charity cannot implement the encryption the baseline requires, and the board accepts a manual process in its
- ISC2-CGRC-d4s1: A reviewer asks to see the evidence that the implementation met the requirements, and the team shows a diagram
- ISC2-CGRC-d4s1: A manufacturer identifies the controls it must implement and finds that one is common to every system in the e
- ISC2-CGRC-d4s1: An assessor asks which operational controls the organisation implements to protect its payment platform from b
- ISC2-CGRC-d4s1: A supplier's platform supplies a control the organisation has not implemented, and the organisation records it
- ISC2-CGRC-d4s1: A reviewer says the organisation's implementation documentation is thorough but that it describes a system the
- ISC2-CGRC-d4s1: A council's implementation plan has a budget and a date for each control, and the assessor asks what is missin
- ISC2-CGRC-d4s1: A reviewer finds that the organisation implemented a control only on the production environment and not on the
- ISC2-CGRC-d4s1: An organisation has implemented its controls and the compliance manager must show the assessor where each one 
- ISC2-CGRC-d4s1: A reviewer asks which two of the following the CGRC outline lists as the types of control to be identified whe
- ISC2-CGRC-d4s1: A reviewer asks which two of the following the CGRC outline places in the implementation strategy of Domain 4.
- ISC2-CGRC-d4s1: A reviewer asks which two of the following the CGRC outline names among the ways a gap in the controls can be 
- ISC2-CGRC-d5s1: An assessor arrives on the first day of a compliance audit and asks who is responsible for each area being aud
- ISC2-CGRC-d5s1: A charity must plan an audit that will take two weeks across four systems, and the plan has to state what is b
- ISC2-CGRC-d5s1: An audit team must decide how much effort to spend on a system that holds low-value data on an isolated networ
- ISC2-CGRC-d5s1: An organisation has three years of previous audit reports and a large document library, and the audit team wan
- ISC2-CGRC-d5s1: A reviewer says the audit plan was never finalised, so two teams turned up on the same day. The assessor arriv
- ISC2-CGRC-d5s1: An audit team is checking whether a control actually works on a live system. This is what the stakeholders ask
- ISC2-CGRC-d5s1: An auditor interviews a manager, reads a policy and then runs a vulnerability scan to see whether the control 
- ISC2-CGRC-d5s1: A bank finds that an access control is documented and that staff know the procedure, but the control does not 
- ISC2-CGRC-d5s1: An audit team receives a set of log exports from a supplier and is told they are the evidence for a control. F
- ISC2-CGRC-d5s1: A first-round audit found three weaknesses, and the organisation has since applied corrections. In practice, T
- ISC2-CGRC-d5s1: An audit team has identified a vulnerability and the system owner wants to transfer the risk to an insurer. At
- ISC2-CGRC-d5s1: An organisation has a finding it cannot fix in the current release cycle. This has to be settled before the sy
- ISC2-CGRC-d5s1: A charity has finished its audit and the report says the system is compliant, non-compliant or not applicable.
- ISC2-CGRC-d5s1: An assessor has finished the fieldwork and asks the organisation to write the initial report. The evidence for
- ISC2-CGRC-d5s1: A bank's audit produced two reports and the reader cannot tell which one is binding. In this case, A reviewer 
- ISC2-CGRC-d5s1: An assessor finds a non-compliant control, the organisation corrects it the same week, and the assessor wants 
- ISC2-CGRC-d5s1: A reviewer wants to know who is accountable for the assessment and who owns each risk that is raised. For the 
- ISC2-CGRC-d5s1: An audit team has three weeks and four systems, and one system has a newly discovered vulnerability that nobod
- ISC2-CGRC-d5s1: An assessor samples the training records and finds that half the staff who operate a control have never been t
- ISC2-CGRC-d5s1: A bank's system was assessed as compliant, and six months later the bank's own monitoring finds a control that
- ISC2-CGRC-d5s1: An assessor is asked to confirm that a control works on a system that the supplier operates in its own cloud. 
- ISC2-CGRC-d5s1: A reviewer asks why the organisation's risk response plan lists the people and the money needed to fix a findi
- ISC2-CGRC-d5s1: An auditor has tested a control and it failed once, and the organisation asks for the finding to be recorded a
- ISC2-CGRC-d5s1: An organisation's audit found a weakness it can mitigate and one it can transfer. Here, The organisation's own
- ISC2-CGRC-d5s1: A compliance manager is asked which artefacts the assessment produces, in order. For the assessment, This one 
- ISC2-CGRC-d5s1: An assessor asks which two of the following the CGRC outline names among the methods used to verify compliance
- ISC2-CGRC-d5s1: A reviewer asks which two of the following the CGRC outline names among the risk responses that may be assigne
- ISC2-CGRC-d5s1: A reviewer asks which two of the following the CGRC outline places in the documentation of the final assessmen
- ISC2-CGRC-d6s1: A council's system is ready for the compliance decision and the paperwork has to go to the right party. At thi
- ISC2-CGRC-d6s1: A reviewer asks why a system needs formal documentation of its residual risk before the compliance decision. T
- ISC2-CGRC-d6s1: A bank has accepted a risk that exceeds the level its board approved six months ago. The decision belongs to t
- ISC2-CGRC-d6s1: An assessor asks how the organisation decided which risk treatment options to put forward for a system. The au
- ISC2-CGRC-d6s1: A charity has been told its system is compliant and asks what it must now do with that answer. In this case, T
- ISC2-CGRC-d6s1: A reviewer asks how the organisation knows the decision letter it sent is the right one. Here, The programme h
- ISC2-CGRC-d6s1: An organisation's compliance decision package has no risk acceptance criteria in it. For the assessment, The a
- ISC2-CGRC-d6s1: A third-party assessment organisation has been engaged to make the compliance decision for a system. The decis
- ISC2-CGRC-d6s1: A reviewer asks who reviews the documentation before it is submitted for the compliance decision. In practice,
- ISC2-CGRC-d6s1: A charity must decide whether to accept a risk or to fund a control that removes it, and the board is divided.
- ISC2-CGRC-d6s1: An assessor wants to know what the organisation's risk acceptance criteria are for a new system. The assessor'
- ISC2-CGRC-d6s1: A bank's payments system is authorised, and the notification has to reach the people who run the service. The 
- ISC2-CGRC-d6s1: A reviewer asks how the organisation decided which documents the decision package needed. A reviewer challenge
- ISC2-CGRC-d6s1: An organisation submits its package and is asked to supply a document it had left out. In this case, The risk 
- ISC2-CGRC-d6s1: A bank's board has approved a risk and the system owner has not yet accepted it in writing. Here, This is the 
- ISC2-CGRC-d6s1: Which two things does the CGRC outline put into the system compliance record in Domain 6. For the assessment, 
- ISC2-CGRC-d6s1: A system is ready for authorisation and its documentation includes the privacy impact assessment as well as th
- ISC2-CGRC-d6s1: A reviewer asks why the organisation's residual risk document names the treatment options as well as the risk.
- ISC2-CGRC-d6s1: A manufacturer's authorisation lapses because nobody told the stakeholders that the review date had passed. Th
- ISC2-CGRC-d6s1: Which two documents does the CGRC outline expect to be submitted to the party making the compliance decision. 
- ISC2-CGRC-d6s1: A charity's system was authorised with a residual risk, and the charity now wants to know what it must do when
- ISC2-CGRC-d6s1: An assessor finds that a bank's system has been authorised but the notification was never sent to the operatio
- ISC2-CGRC-d6s1: A manufacturer's compliance decision is due and the documentation has to go to a third-party assessment organi
- ISC2-CGRC-d6s1: A reviewer asks why the organisation's compliance record does not simply reuse the record from the previous ye
- ISC2-CGRC-d6s1: A reviewer asks which two of the following the CGRC outline places in the system compliance decision in Domain
- ISC2-CGRC-d7s1: A council wants to upgrade the platform that holds its grant records, and the compliance manager must weigh th
- ISC2-CGRC-d7s1: A proposed change to a payment platform needs a decision, and the compliance manager asks who takes it. For th
- ISC2-CGRC-d7s1: A change to a customer-facing system is approved and the plan says it will be deployed on Friday evening. In p
- ISC2-CGRC-d7s1: A reviewer asks how the organisation keeps track of the changes made to an authorised system. At this stage, T
- ISC2-CGRC-d7s1: A manufacturer changes a control without going through the change control board, and the assessor finds it dur
- ISC2-CGRC-d7s1: A charity has to decide how often it will review its ongoing compliance activities with its stakeholders. The 
- ISC2-CGRC-d7s1: A reviewer asks what the organisation does about its assets as part of the ongoing compliance activities. The 
- ISC2-CGRC-d7s1: An organisation discovers that a patch for a known weakness has been available for three weeks and has not bee
- ISC2-CGRC-d7s1: A law that applies to the organisation's data has changed, and the compliance manager reviews what the organis
- ISC2-CGRC-d7s1: A bank must collect evidence, run the required tests and update its documentation as part of its ongoing compl
- ISC2-CGRC-d7s1: A charity's compliance programme requires annual security and privacy awareness training, and the evidence has
- ISC2-CGRC-d7s1: An organisation must prepare for an audit of its compliance requirements. For the assessment, The assessor arr
- ISC2-CGRC-d7s1: A charity retires a system that held donor records and the compliance manager asks what has to happen. In prac
- ISC2-CGRC-d7s1: A reviewer asks why the decommissioning requirements of a retired system are reviewed with the stakeholders. A
- ISC2-CGRC-d7s1: A bank has decommissioned a legacy platform, and the auditor asks to see the documentation of the retired syst
- ISC2-CGRC-d7s1: A manufacturer's service level agreement refers to a control that the organisation has retired, and the compli
- ISC2-CGRC-d7s1: A charity's compliance evidence has to be gathered through the year as well as at the audit. The risk register
- ISC2-CGRC-d7s1: A reviewer asks what happens to the baseline of a system when a control is changed through the change control 
- ISC2-CGRC-d7s1: A bank has to perform its own audit activity because its framework requires it. Here, The assessor will want t
- ISC2-CGRC-d7s1: A charity retires its grant system but keeps the donor data in an archive for the retention period. For the as
- ISC2-CGRC-d7s1: A reviewer finds that an organisation's incident response and contingency activities are not part of its ongoi
- ISC2-CGRC-d7s1: A bank must show that the controls in its production system still match the ones that were authorised. At this
- ISC2-CGRC-d7s1: A manufacturer updates its monitoring after a supplier changed its security posture, and the assessor asks why
- ISC2-CGRC-d7s1: A charity's stakeholders want to know how often the ongoing compliance activities will be reviewed with them. 
- ISC2-CGRC-d7s1: An organisation has applied a corrective action to a non-compliant finding and the assessor wants to close it.
- ISC2-CGRC-d7s1: A reviewer asks which two of the following the CGRC outline places in the system compliance maintenance activi

## What to hand back

The JSON object, exactly as specified above, with 40 questions in
it. Nothing else except the two short lines of self-check at the end.
