# ISC2-ISSMP — Information Systems Security Management Professional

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

- **Exam code:** ISC2-ISSMP
- **Course slug:** isc2-information-systems-security-management-professional
- **Examining body:** ISC2
- **The bank has 179 questions. The floor is 300, so it needs 121 more — this round should bring 40.**

## The published blueprint

Leadership and Operational Management (21%)
Systems Lifecycle Management (15%)
Risk Management (20%)
Security Operations (18%)
Contingency Management (12%)
Law, Ethics and Security Compliance Management (14%)

## Where the facts come from

- the examination page: https://www.isc2.org/certifications/issmp

Write questions that fit the blueprint above. If a question needs a fact the blueprint
does not cover, it does not belong in this bank.

## The lessons, and where the questions go

Put every question into one of these lessons using its source key in "k". Spread the
questions across the lessons in proportion to how much of the syllabus each one covers,
and give every lesson at least one.

- ISC2-ISSMP-d1s1 — 1.1 Establish security's role in the organisation   (domain: Domain 1: Leadership and Operational Management (21%); 17 questions already)
- ISC2-ISSMP-d1s2 — 1.7 Awareness, metrics and the security budget   (domain: Domain 1: Leadership and Operational Management (21%); 10 questions already)
- ISC2-ISSMP-d1s3 — 1.3 Strategy, policy framework, contracts and security programmes   (domain: Domain 1: Leadership and Operational Management (21%); 9 questions already)
- ISC2-ISSMP-d2s1 — 2.1 Security in the SDLC   (domain: Domain 2: Systems Lifecycle Management (15%); 26 questions already)
- ISC2-ISSMP-d3s1 — 3.1 Risk assessment and treatment   (domain: Domain 3: Risk Management (20%); 19 questions already)
- ISC2-ISSMP-d3s2 — 3.2 Supply chain risk, risk assessments and risk controls   (domain: Domain 3: Risk Management (20%); 15 questions already)
- ISC2-ISSMP-d4s1 — 4.1 Security operations centre and monitoring   (domain: Domain 4: Security Operations (18%); 22 questions already)
- ISC2-ISSMP-d4s2 — 4.3 The incident management programme   (domain: Domain 4: Security Operations (18%); 13 questions already)
- ISC2-ISSMP-d5s1 — 5.1 Business continuity and disaster recovery   (domain: Domain 5: Contingency Management (12%); 23 questions already)
- ISC2-ISSMP-d6s1 — 6.1 Legal and regulatory compliance   (domain: Domain 6: Law, Ethics and Security Compliance Management (14%); 15 questions already)
- ISC2-ISSMP-d6s2 — 6.2 Professional ethics   (domain: Domain 6: Law, Ethics and Security Compliance Management (14%); 10 questions already)

## The questions already in the bank

Do not write these again. They are cut short so you can see the angle each one takes.

- ISC2-ISSMP-d1s1: A security manager is asked to write the security programme's vision and mission and finds the organisation's 
- ISC2-ISSMP-d1s1: A reviewer asks how the security programme relates to the organisation's own processes rather than sitting bes
- ISC2-ISSMP-d1s1: A security manager is finding their way through the organisation's governance and needs to know what the outli
- ISC2-ISSMP-d1s1: A manager has to obtain organisational support for a security initiative that the business currently sees as a
- ISC2-ISSMP-d1s1: A reviewer asks how the security manager confirmed that the authority they are acting under is genuine and bou
- ISC2-ISSMP-d1s1: An organisation's culture rewards speed above everything and a new security control is being resisted. For the
- ISC2-ISSMP-d1s1: A reviewer asks how the manager has established that the stakeholders in the programme are the right ones and 
- ISC2-ISSMP-d1s1: A bank has three security initiatives competing for the same engineering capacity, and the manager must choose
- ISC2-ISSMP-d1s1: A manager is asked whether the organisation can actually deliver the strategy they have drafted. The team has 
- ISC2-ISSMP-d1s1: A reviewer asks what the strategy has to say about the architecture the organisation will use. This one has to
- ISC2-ISSMP-d1s1: A security manager reviews the strategy two years after it was written and finds the business has moved on. Th
- ISC2-ISSMP-d1s1: A reviewer asks how the organisation has decided which external requirements the policy framework has to carry
- ISC2-ISSMP-d1s1: A manager is asked how the data classification requirement reaches the policies the organisation writes. Here,
- ISC2-ISSMP-d1s1: A reviewer asks how the organisation has got the policies adopted rather than merely written. For the review, 
- ISC2-ISSMP-d1s1: An organisation's policy framework has not been reviewed for three years and the regulations have changed twic
- ISC2-ISSMP-d1s1: A security manager has to decide how deep the policy framework goes below the policy level. At this stage, A r
- ISC2-ISSMP-d1s1: A reviewer asks which two of the following the ISSMP outline expects the manager to determine when aligning th
- ISC2-ISSMP-d1s2: A manager is asked how the awareness programme has been kept effective as the organisation's risks changed. Tw
- ISC2-ISSMP-d1s2: A board asks for the metrics that show the security programme is improving. The risk record will carry whateve
- ISC2-ISSMP-d1s2: A reviewer asks how the manager has made the metrics useful to the operations teams rather than just to the bo
- ISC2-ISSMP-d1s2: A manager is asked how the organisation funds the security programme when a new risk appears mid-year. In this
- ISC2-ISSMP-d1s2: A reviewer asks how the manager reports on the financial responsibilities of the programme. Here, This one has
- ISC2-ISSMP-d1s2: A manager is asked how the awareness programme has been promoted to the stakeholders. For the review, The asse
- ISC2-ISSMP-d1s2: A board asks which security measures the organisation reports and how they relate to the risk. In practice, Tw
- ISC2-ISSMP-d1s2: A reviewer asks how the manager has decided which parts of the organisation need different awareness content. 
- ISC2-ISSMP-d1s2: A manager is asked how the effectiveness of the awareness programme is reported upward. The team has to be abl
- ISC2-ISSMP-d1s2: A reviewer asks which two of the following the ISSMP outline expects the manager to define and measure for the
- ISC2-ISSMP-d1s3: A manager must define the security strategy for a business that has just published an ambitious new plan. The 
- ISC2-ISSMP-d1s3: A reviewer asks how the manager managed the implementation of the strategy once it was defined. The review hap
- ISC2-ISSMP-d1s3: A reviewer asks how the manager has determined the data protection requirements the policies must carry. In th
- ISC2-ISSMP-d1s3: A manager has to get a regulatory requirement into a contract with a supplier. Here, A reviewer challenged the
- ISC2-ISSMP-d1s3: A reviewer asks how the security manager has handled a managed service in a contract. For the review, The risk
- ISC2-ISSMP-d1s3: A manager is asked how the programme's roles and accountability have been settled. In practice, The team has t
- ISC2-ISSMP-d1s3: A reviewer asks how the manager has made the security controls part of the organisation's own processes. At th
- ISC2-ISSMP-d1s3: A manager is asked how security has been incorporated into the product development work. This one has to be ri
- ISC2-ISSMP-d1s3: A reviewer asks which two of the following the ISSMP outline places in the policy framework the manager mainta
- ISC2-ISSMP-d2s1: A manager is asked where the security decision points should sit in the systems lifecycle. The assessment team
- ISC2-ISSMP-d2s1: A reviewer asks how the security controls are implemented across the lifecycle of a system. Two people on the 
- ISC2-ISSMP-d2s1: A manager is asked how the organisation keeps the configuration of a running system in step with what was appr
- ISC2-ISSMP-d2s1: A reviewer asks how an organisational initiative has been assessed for its effect on the security posture. Her
- ISC2-ISSMP-d2s1: A manager is asked what the security principles that the architecture is built on are for. For the review, Thi
- ISC2-ISSMP-d2s1: A reviewer asks how the organisation has decided which assets and services matter most. In practice, A reviewe
- ISC2-ISSMP-d2s1: A manager has a list of ten vulnerabilities and a fixed amount of remediation capacity. At this stage, The ris
- ISC2-ISSMP-d2s1: A reviewer asks what the organisation does with the results of its security testing. The team has to settle th
- ISC2-ISSMP-d2s1: A manager is asked how the organisation knows which vulnerabilities are still outstanding. The reader of the d
- ISC2-ISSMP-d2s1: A reviewer asks how security requirements have been built into the change control process. This one has to be 
- ISC2-ISSMP-d2s1: A manager has a proposed change to a payment switch and must assess its security effect. In this case, The ass
- ISC2-ISSMP-d2s1: A reviewer asks how the documentation and the tracking of a security-relevant change are managed. Here, Two pe
- ISC2-ISSMP-d2s1: A manager is asked how the organisation ensures the security policies are actually complied with as changes ha
- ISC2-ISSMP-d2s1: A reviewer asks how the manager keeps security present in the delivery of a new platform. In practice, The tea
- ISC2-ISSMP-d2s1: A manager is asked how the organisation manages the security configuration management processes. At this stage
- ISC2-ISSMP-d2s1: A reviewer asks what happens to the security architecture when a new technology is introduced across the estat
- ISC2-ISSMP-d2s1: A manager is asked how the organisation has classified its assets for the purposes of the vulnerability progra
- ISC2-ISSMP-d2s1: A reviewer asks how the manager decides what security testing the programme runs. The risk record will carry w
- ISC2-ISSMP-d2s1: A manager is asked how the organisation has decided which vulnerabilities to mitigate and which to remediate. 
- ISC2-ISSMP-d2s1: A reviewer asks how the security manager keeps the change control process working with the stakeholders. Here,
- ISC2-ISSMP-d2s1: A manager is asked how the security requirements have reached the changes the organisation makes. For the revi
- ISC2-ISSMP-d2s1: A reviewer asks how the manager has handled the retirement of a system that held production data. In practice,
- ISC2-ISSMP-d2s1: A manager is asked how the organisation ensures the security of the software the development teams build. At t
- ISC2-ISSMP-d2s1: A reviewer asks which two of the following the ISSMP outline expects the manager to integrate into the change 
- ISC2-ISSMP-d2s1: A reviewer asks which two of the following the ISSMP outline names among the vulnerability management activiti
- ISC2-ISSMP-d2s1: A reviewer asks which two of the following the ISSMP outline places among the elements of the security testing
- ISC2-ISSMP-d3s1: A manager is asked what the objectives of the risk management programme are and who owns them. The team has to
- ISC2-ISSMP-d3s1: A reviewer asks how the scope of the organisational risk programme is set. The review happens at the end of th
- ISC2-ISSMP-d3s1: A manager is asked how the organisation's risk appetite and tolerance are established. This has to be settled 
- ISC2-ISSMP-d3s1: A reviewer asks how the organisation confirms the assets its risk analysis rests on. In this case, A reviewer 
- ISC2-ISSMP-d3s1: A manager has to analyse the risks the organisation carries. Here, The risk record will carry whatever is deci
- ISC2-ISSMP-d3s1: A reviewer asks what the manager has determined about the countermeasures, the compensating and the mitigating
- ISC2-ISSMP-d3s1: A manager is asked how the treatment options are compared before the owner chooses one. In practice, The team 
- ISC2-ISSMP-d3s1: A reviewer asks how the agreed treatment of a risk is recorded and kept under review. At this stage, The reade
- ISC2-ISSMP-d3s1: A manager is asked how the treatment of a risk is recommended to the stakeholders. This one has to be right, b
- ISC2-ISSMP-d3s1: A reviewer asks what the manager does with the risks that the organisation has decided to accept. The assessme
- ISC2-ISSMP-d3s1: A manager is asked how the organisation has confirmed that the risk analysis covers what the organisation actu
- ISC2-ISSMP-d3s1: A reviewer asks how the risk programme has been kept aligned with the enterprise risk management. In this case
- ISC2-ISSMP-d3s1: A manager is asked how the risk treatment options are put to the owner so that a decision can actually be made
- ISC2-ISSMP-d3s1: A reviewer asks how the manager has identified the issues that sit alongside the risks. For the review, The te
- ISC2-ISSMP-d3s1: A manager is asked how the risk programme has been tested. In practice, The review happens at the end of the w
- ISC2-ISSMP-d3s1: A reviewer asks how the manager has made the risk programme's objectives clear to the organisation. At this st
- ISC2-ISSMP-d3s1: A manager is asked how the organisation has decided what its risk appetite means in practice for a particular 
- ISC2-ISSMP-d3s1: A reviewer asks how the manager has made the risk programme's scope visible to the business. A reviewer challe
- ISC2-ISSMP-d3s1: A reviewer asks which two of the following the ISSMP outline expects the manager to establish before the organ
- ISC2-ISSMP-d3s2: A manager is asked how the supply chain risk objectives have been set. The risk record will carry whatever is 
- ISC2-ISSMP-d3s2: A reviewer asks how the organisation verifies the controls inside its supply chain. In this case, The team has
- ISC2-ISSMP-d3s2: A manager is asked how the supply chain risks are kept current. Here, The reader of the deliverable will check
- ISC2-ISSMP-d3s2: A reviewer asks how the risk factors have been identified for a new initiative. For the review, This one has t
- ISC2-ISSMP-d3s2: A manager has to choose between a qualitative and a quantitative assessment for a risk. In practice, The asses
- ISC2-ISSMP-d3s2: A reviewer asks how the risk analysis itself is performed. At this stage, Two people on the team read the requ
- ISC2-ISSMP-d3s2: A reviewer asks how the organisation has determined whether a control is effective. The team has to be able to
- ISC2-ISSMP-d3s2: A reviewer asks how the organisation has evaluated the coverage of its controls. The review happens at the end
- ISC2-ISSMP-d3s2: A manager is asked how the effectiveness and the coverage of the controls are reported. This has to be settled
- ISC2-ISSMP-d3s2: A manager has to answer for a supplier whose controls the organisation cannot test directly. In this case, A r
- ISC2-ISSMP-d3s2: A reviewer asks how the supply chain risks have been integrated with the organisation's own risk management. H
- ISC2-ISSMP-d3s2: A manager is asked how the risk assessment approach was chosen for a risk the organisation has never assessed 
- ISC2-ISSMP-d3s2: A reviewer asks how the manager has checked that the controls the organisation operates are the controls it in
- ISC2-ISSMP-d3s2: A reviewer asks which two of the following the ISSMP outline expects the manager to determine when assessing t
- ISC2-ISSMP-d3s2: A reviewer asks which two of the following the ISSMP outline names among the supply chain risk activities. Two
- ISC2-ISSMP-d4s1: A manager is asked what the security operations centre's documentation has to contain. At this stage, The team
- ISC2-ISSMP-d4s1: A reviewer asks where the organisation's threat intelligence comes from. The reader of the deliverable will ch
- ISC2-ISSMP-d4s1: A manager is asked how the organisation establishes what normal looks like in its estate. This one has to be r
- ISC2-ISSMP-d4s1: A reviewer asks how the organisation detects behaviour that does not fit the pattern. The assessment team will
- ISC2-ISSMP-d4s1: A manager is asked where the organisation's threat modelling happens. In this case, Two people on the team rea
- ISC2-ISSMP-d4s1: A reviewer asks how the organisation identifies and categorises the attacks it faces. Here, The team has to be
- ISC2-ISSMP-d4s1: A manager is asked how the organisation turns separate events into a picture of a campaign. For the review, Th
- ISC2-ISSMP-d4s1: A reviewer asks what makes an alert actionable in this organisation. In practice, This has to be settled befor
- ISC2-ISSMP-d4s1: A manager is asked how the organisation's security operations centre keeps its own documentation current. At t
- ISC2-ISSMP-d4s1: A reviewer asks why the organisation's threat intelligence programme exists separately from the monitoring. Th
- ISC2-ISSMP-d4s1: A manager is asked how the organisation uses the threat data it aggregates. The risk record will carry whateve
- ISC2-ISSMP-d4s1: A manager is asked what the security operations centre's people are supposed to do with the actionable alerts.
- ISC2-ISSMP-d4s1: A reviewer asks how the organisation has decided which behaviour counts as anomalous. In this case, The team h
- ISC2-ISSMP-d4s1: A manager is asked how the organisation's threat data has been turned into something the operations team can a
- ISC2-ISSMP-d4s1: A reviewer asks how the security operations centre's documentation has been developed. For the review, The rea
- ISC2-ISSMP-d4s1: A manager is asked how the organisation has handled an attack that matched no known signature. In practice, Th
- ISC2-ISSMP-d4s1: A reviewer asks how the organisation has made the security operations centre's escalation path work in practic
- ISC2-ISSMP-d4s1: A manager is asked why the threat intelligence programme aggregates data from several sources rather than one.
- ISC2-ISSMP-d4s1: A reviewer asks how the organisation has identified the attacks that matter to it. The assessment team will te
- ISC2-ISSMP-d4s1: A manager is asked how the security operations centre's documentation has been made available to the people wh
- ISC2-ISSMP-d4s1: A manager is asked how the organisation correlates the separate systems' security events. In this case, Two pe
- ISC2-ISSMP-d4s1: A reviewer asks which two of the following the ISSMP outline expects the threat intelligence programme to prod
- ISC2-ISSMP-d4s2: A manager is asked what the incident management programme's documentation has to contain. Here, The team has t
- ISC2-ISSMP-d4s2: A reviewer asks how the organisation has made sure each incident is worked consistently. For the review, The r
- ISC2-ISSMP-d4s2: A manager is asked how the incident response team is constituted. In practice, This has to be settled before t
- ISC2-ISSMP-d4s2: A reviewer asks how the organisation applies a recognised approach to the incidents it handles. At this stage,
- ISC2-ISSMP-d4s2: A manager is asked how the organisation decides that an incident is finished. The risk record will carry whate
- ISC2-ISSMP-d4s2: A reviewer asks how the organisation establishes what actually happened during an incident. The team has to se
- ISC2-ISSMP-d4s2: A manager is asked how the impact of an incident is reported to the stakeholders. The reader of the deliverabl
- ISC2-ISSMP-d4s2: A reviewer asks what the root cause analysis is for. In this case, This one has to be right, because the decis
- ISC2-ISSMP-d4s2: A manager is asked how the organisation has kept what it learns from an incident. Here, The assessment team wi
- ISC2-ISSMP-d4s2: A reviewer asks how the incident response team has been given the authority it needs. For the review, Two peop
- ISC2-ISSMP-d4s2: A manager is asked how the organisation ensures that the incident handling processes are applied the same way 
- ISC2-ISSMP-d4s2: A reviewer asks which two of the following the ISSMP outline separates within the incident management programm
- ISC2-ISSMP-d4s2: A reviewer asks which two of the following the ISSMP outline names among the elements of the incident manageme
- ISC2-ISSMP-d5s1: A manager is asked what the contingency planning has to start from. In practice, The team has to be able to sh
- ISC2-ISSMP-d5s1: A reviewer asks how the business continuity plan differs from the disaster recovery plan in the organisation's
- ISC2-ISSMP-d5s1: A manager is asked how the organisation has coordinated its contingency plans with the people who depend on th
- ISC2-ISSMP-d5s1: A reviewer asks what the organisation has done about the crisis communications element of the contingency plan
- ISC2-ISSMP-d5s1: A manager is asked how the contingency roles and responsibilities have been settled. The review happens at the
- ISC2-ISSMP-d5s1: A reviewer asks how the organisation has handled its dependency on a cloud provider's region in the contingenc
- ISC2-ISSMP-d5s1: A manager is asked what happens if the person who holds the contingency role leaves. Here, This has to be sett
- ISC2-ISSMP-d5s1: A reviewer asks how the organisation has identified the impact of a contingency on its processes. For the revi
- ISC2-ISSMP-d5s1: A manager is asked what the recovery strategies are chosen against. In practice, The risk record will carry wh
- ISC2-ISSMP-d5s1: A reviewer asks how the organisation has decided when its contingency plans are tested. At this stage, The tea
- ISC2-ISSMP-d5s1: A manager is asked how the organisation has assessed its own survivability and resiliency. The reader of the d
- ISC2-ISSMP-d5s1: A reviewer asks how the organisation keeps its plans current. This one has to be right, because the decision t
- ISC2-ISSMP-d5s1: A manager is asked how the disaster is declared. The assessment team will test the answer against the evidence
- ISC2-ISSMP-d5s1: A reviewer asks what happens after the plan has been implemented during a disaster. In this case, Two people o
- ISC2-ISSMP-d5s1: A manager is asked how the organisation's continuity plan has been kept aligned with the business it serves. H
- ISC2-ISSMP-d5s1: A reviewer asks what the organisation has done about the external factors that affect its contingency planning
- ISC2-ISSMP-d5s1: A manager is asked how the disaster recovery plan's own factors were identified. In practice, The team has to 
- ISC2-ISSMP-d5s1: A reviewer asks how the recovery roles have been assigned. At this stage, The review happens at the end of the
- ISC2-ISSMP-d5s1: A manager is asked how the organisation has tested the disaster recovery plan. This has to be settled before t
- ISC2-ISSMP-d5s1: A reviewer asks how the organisation has made sure its contingency plan still reflects the estate it protects.
- ISC2-ISSMP-d5s1: A reviewer asks which two of the following the ISSMP outline names among the factors to be analysed when the c
- ISC2-ISSMP-d5s1: A reviewer asks which two of the following the ISSMP outline names among the elements of the contingency plann
- ISC2-ISSMP-d5s1: A reviewer asks which two of the following the ISSMP outline names among the activities of the maintenance of 
- ISC2-ISSMP-d6s1: A manager is asked how the organisation has worked out which laws apply to it. A reviewer challenged the last 
- ISC2-ISSMP-d6s1: A reviewer asks how the organisation has identified the security and privacy laws and standards that apply. In
- ISC2-ISSMP-d6s1: A manager is asked how the organisation has considered the intellectual property laws that apply to it. Here, 
- ISC2-ISSMP-d6s1: A reviewer asks how the manager advises the organisation about the risk of not complying. For the review, The 
- ISC2-ISSMP-d6s1: A manager is asked how the compliance position is validated for the senior management. In practice, This one h
- ISC2-ISSMP-d6s1: A reviewer asks how the organisation has validated its compliance with an industry standard. At this stage, Th
- ISC2-ISSMP-d6s1: A manager is asked how the organisation has handled the case where a customer operates in a jurisdiction with 
- ISC2-ISSMP-d6s1: A reviewer asks how the manager keeps the legal and regulatory position current. Two people on the team read t
- ISC2-ISSMP-d6s1: A manager is asked how the organisation has decided which data flows across a border are risky. The team has t
- ISC2-ISSMP-d6s1: A reviewer asks how the compliance position is evidenced to the board. The review happens at the end of the we
- ISC2-ISSMP-d6s1: A manager is asked how the organisation has identified the laws that apply to the personal data it holds. In t
- ISC2-ISSMP-d6s1: A reviewer asks how the organisation has handled the security requirements that a standard imposes on its supp
- ISC2-ISSMP-d6s1: A manager is asked what happens when the organisation's compliance position and its risk appetite conflict. Fo
- ISC2-ISSMP-d6s1: A reviewer asks how the organisation has checked that the compliance it claims is real. In practice, A reviewe
- ISC2-ISSMP-d6s1: A reviewer asks which two of the following the ISSMP outline expects the manager to identify when establishing
- ISC2-ISSMP-d6s2: A manager is asked what the ISC2 Code of Professional Ethics requires of a certified professional. At this sta
- ISC2-ISSMP-d6s2: A reviewer asks how the organisation's own code of ethics relates to the professional one. The team has to set
- ISC2-ISSMP-d6s2: A manager is asked how the programme promotes the professional ethics to its staff. The reader of the delivera
- ISC2-ISSMP-d6s2: A reviewer asks what the manager does when the law requires something that the professional ethics resist. Thi
- ISC2-ISSMP-d6s2: A manager is asked how a conflict of interest is handled in the programme. In this case, This one has to be ri
- ISC2-ISSMP-d6s2: A reviewer asks what the manager must do when the organisation's code and the professional code differ. Here, 
- ISC2-ISSMP-d6s2: A manager is asked why the professional code matters to the security programme rather than to the individual's
- ISC2-ISSMP-d6s2: A reviewer asks how the organisation has made the professional ethics part of how the security staff behave. I
- ISC2-ISSMP-d6s2: A reviewer asks which two of the following the ISSMP outline places together in the ethics element of Domain 6
- ISC2-ISSMP-d6s2: A reviewer asks which two of the following the ISSMP outline expects the manager to do with the professional e

## What to hand back

The JSON object, exactly as specified above, with 40 questions in
it. Nothing else except the two short lines of self-check at the end.
