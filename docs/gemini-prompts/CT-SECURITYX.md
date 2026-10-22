# CT-SECURITYX — CompTIA SecurityX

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

- **Exam code:** CT-SECURITYX
- **Course slug:** comptia-securityx
- **Examining body:** CompTIA
- **The bank has 151 questions. The floor is 300, so it needs 149 more — this round should bring 40.**

## The published blueprint

Governance, Risk, and Compliance (20%)
Security Architecture (27%)
Security Engineering (31%)
Security Operations (22%)

## Where the facts come from

- certificationPage: https://www.comptia.org/en-us/certifications/securityx/
- objectives: https://assets.ctfassets.net/82ripq7fjls2/25s79IFr1MtM49ewMNMIVH/ffd337cf4e285e08900996ac4a063ee0/Comptia-securityx-cas-005-exam-objectives-3-0.pdf

Write questions that fit the blueprint above. If a question needs a fact the blueprint
does not cover, it does not belong in this bank.

## The lessons, and where the questions go

Put every question into one of these lessons using its source key in "k". Spread the
questions across the lessons in proportion to how much of the syllabus each one covers,
and give every lesson at least one.

- CT-SECURITYX-d1s1 — 1.1 Governance: the documents, the programme and the frameworks   (domain: Domain 1: Governance, Risk, and Compliance (20%); 15 questions already)
- CT-SECURITYX-d1s2 — 1.2 Risk: impact, assessment, third parties and the breach   (domain: Domain 1: Governance, Risk, and Compliance (20%); 10 questions already)
- CT-SECURITYX-d1s3 — 1.3 Threat modelling, compliance and the risk of artificial intelligence   (domain: Domain 1: Governance, Risk, and Compliance (20%); 9 questions already)
- CT-SECURITYX-d2s1 — 2.1 Software assurance, the pipeline and the supply chain   (domain: Domain 2: Security Architecture (27%); 9 questions already)
- CT-SECURITYX-d2s2 — 2.2 Identity, access control and the trust architecture   (domain: Domain 2: Security Architecture (27%); 10 questions already)
- CT-SECURITYX-d2s3 — 2.3 The cloud: shared responsibility, data security and control   (domain: Domain 2: Security Architecture (27%); 9 questions already)
- CT-SECURITYX-d2s4 — 2.4 Network architecture, the boundary and the edge   (domain: Domain 2: Security Architecture (27%); 12 questions already)
- CT-SECURITYX-d3s1 — 3.1 Identity, secrets and the endpoint   (domain: Domain 3: Security Engineering (31%); 11 questions already)
- CT-SECURITYX-d3s2 — 3.2 Network security, hardware and the systems that are not computers   (domain: Domain 3: Security Engineering (31%); 12 questions already)
- CT-SECURITYX-d3s3 — 3.3 Automation, scanning and the standards that make it repeatable   (domain: Domain 3: Security Engineering (31%); 13 questions already)
- CT-SECURITYX-d3s4 — 3.4 Cryptography: the techniques and where they are used   (domain: Domain 3: Security Engineering (31%); 8 questions already)
- CT-SECURITYX-d4s1 — 4.1 The operations centre: collecting, correlating and alerting   (domain: Domain 4: Security Operations (22%); 11 questions already)
- CT-SECURITYX-d4s2 — 4.2 Threat intelligence, sharing and the rules that detect   (domain: Domain 4: Security Operations (22%); 11 questions already)
- CT-SECURITYX-d4s3 — 4.3 The incident: analysis, response and the root cause   (domain: Domain 4: Security Operations (22%); 11 questions already)

## The questions already in the bank

Do not write these again. They are cut short so you can see the angle each one takes.

- CT-SECURITYX-d1s1: A university has to write down the rules for handling research data and the steps that staff follow when they 
- CT-SECURITYX-d1s1: An auditor asks which of the four document types may be departed from without an exception being approved. The
- CT-SECURITYX-d1s1: A bank is building the RACI matrix for its change process and one row has three people marked as responsible f
- CT-SECURITYX-d1s1: A healthcare organisation has to choose a framework that tells it what to govern and how to measure it, rather
- CT-SECURITYX-d1s1: A company has bought a GRC tool and the security lead asks what it will actually do for the team. The requirem
- CT-SECURITYX-d1s1: A university copies production records into a test environment and the auditor asks what governs that copy. Th
- CT-SECURITYX-d1s1: A company has to show an auditor what is deployed across the estate and how the pieces relate to each other. T
- CT-SECURITYX-d1s1: A retailer has to show that every change to the estate went through a request, an approval and a window. The c
- CT-SECURITYX-d1s1: A charity has written a policy on the acceptable use of the systems and a standard for the screen lock timeout
- CT-SECURITYX-d1s1: A security lead has to introduce a practice for keeping track of the systems in the estate and their state. Th
- CT-SECURITYX-d1s1: An organisation has a documented policy on the handling of customer records and a set of steps that the suppor
- CT-SECURITYX-d1s1: A reviewer asks how the organisation can prove to an auditor that the policy on access control is actually bei
- CT-SECURITYX-d1s1: A company is writing its first governance documents and the team asks what belongs in the programme itself rat
- CT-SECURITYX-d1s1: A healthcare group has to decide who signs off a change to a clinical system and who only has to be told about
- CT-SECURITYX-d1s1: An auditor asks why the governance framework does not tell the team how to run a change. The team has a deadli
- CT-SECURITYX-d1s2: A hospital has to decide whether to accept or reduce the risk of its records provider being unavailable for th
- CT-SECURITYX-d1s2: A retailer has to rate the risk of a new supplier and cannot put a credible figure on the loss. The deployment
- CT-SECURITYX-d1s2: A security lead has to describe the risk that customer records are read by somebody who should not see them. T
- CT-SECURITYX-d1s2: A bank has to manage the risk of a cloud provider it depends on. The requirement is part of the company design
- CT-SECURITYX-d1s2: A charity discovers that personal records have been copied out of the system by an account that should not hav
- CT-SECURITYX-d1s2: A university has to decide how it will behave if a serious incident runs for a week and the campus is in the n
- CT-SECURITYX-d1s2: An engineer has to describe the difference between the confidentiality risk and the integrity risk to a new an
- CT-SECURITYX-d1s2: A review finds a risk that has been accepted, with a reason and an owner recorded, and the finding comes back 
- CT-SECURITYX-d1s2: A charity has to explain privacy risk to its board, and the board wants to know what it covers. The customer e
- CT-SECURITYX-d1s2: A company has to give an auditor the assessment of the risks it has accepted and the treatment that was chosen
- CT-SECURITYX-d1s3: An architect is modelling a new patient application and names the attacker as somebody with a financial motive
- CT-SECURITYX-d1s3: A team wants to describe the techniques an adversary uses at each stage of an intrusion in a language the whol
- CT-SECURITYX-d1s3: An architect is asked to name the threats against a new order-processing service using a model that fits a des
- CT-SECURITYX-d1s3: A design review has to find every way into a new service. The incident happened in the customer environment an
- CT-SECURITYX-d1s3: A company serves customers in California and in the European Union and has to satisfy both privacy regimes. Th
- CT-SECURITYX-d1s3: A bank is choosing a set of controls for a system that will hold payment card details. The company policy forb
- CT-SECURITYX-d1s3: A team has started to use a generative model to summarise incident reports, and the risk review asks what has 
- CT-SECURITYX-d1s3: A security architect reviews a design and finds that a service exposes three new interfaces that were not in t
- CT-SECURITYX-d1s3: A university asks what the modelling applicability step in a threat model is for. The design of the estate is 
- CT-SECURITYX-d2s1: A team has to find the flaw in a code path that no user has ever reached. The report to the customer has to ex
- CT-SECURITYX-d2s1: A release has been built and the team has to prove it before it reaches the customers. The deployment for the 
- CT-SECURITYX-d2s1: A build pulls its dependencies from the public package repository and two of them have had an issue this year.
- CT-SECURITYX-d2s1: A finance office still runs a device whose manufacturer stopped supporting it two years ago. The requirement i
- CT-SECURITYX-d2s1: An auditor asks what proves that a device in the estate will only start software that the manufacturer signed.
- CT-SECURITYX-d2s1: A project has started and the security team is asked what the pipeline should be testing against. The team is 
- CT-SECURITYX-d2s1: A company has to explain to its board why the runtime protection was added when the pipeline already tests the
- CT-SECURITYX-d2s1: A hospital has to state its security requirements before the design of a new clinical application is fixed. Th
- CT-SECURITYX-d2s1: An engineer has to explain the difference between the interactive method and the runtime method to a team that
- CT-SECURITYX-d2s2: A nurse moves from one hospital to another in the same trust and her old record access is still open. The depl
- CT-SECURITYX-d2s2: A university signs staff in once and the user reaches the mail, the file share and the student system without 
- CT-SECURITYX-d2s2: A policy allows access from a managed device but refuses it from an unmanaged one. The requirement is part of 
- CT-SECURITYX-d2s2: An architect has to decide where the access decision is made and where it is enforced. The incident happened i
- CT-SECURITYX-d2s2: A certificate authority issues a certificate for a device that is later stolen. The team is preparing the conf
- CT-SECURITYX-d2s2: A company has to explain the difference between the access control models to a new architect. The company poli
- CT-SECURITYX-d2s2: An auditor asks how the organisation can show what a user with a privileged role actually did with the access.
- CT-SECURITYX-d2s2: A trust arrangement lets a member of a regional network sign in to a hospital system with one set of credentia
- CT-SECURITYX-d2s2: A company wants a user who moves to another department to keep only the access the new job needs. The design o
- CT-SECURITYX-d2s2: A platform team has to record what an attestation about a device actually proves. The incident review board as
- CT-SECURITYX-d2s3: A retail group has moved its customer records to a provider and asks who secures the data. The audit trail has
- CT-SECURITYX-d2s3: A security team discovers that two departments have signed up for an unapproved file-sharing service. The requ
- CT-SECURITYX-d2s3: A review finds that a copy of the customer records survives in the platform snapshots after the original was d
- CT-SECURITYX-d2s3: A company wants to stop staff from copying customer records into a personal cloud drive, and it wants to be to
- CT-SECURITYX-d2s3: A group has to connect its own datacentre to the cloud platform over a link that does not cross the internet. 
- CT-SECURITYX-d2s3: A policy says that the encryption keys for the data at rest in the cloud are held by the group rather than by 
- CT-SECURITYX-d2s3: A team has to make sure that an application calling a cloud service is authorised and that the calls are audit
- CT-SECURITYX-d2s3: A company has to decide which of three possible designs best answers a requirement. The design of the estate i
- CT-SECURITYX-d2s3: A bank moves a payment service into the cloud and the reviewer asks how the service will be reached. The incid
- CT-SECURITYX-d2s4: A bank has to allow a workflow between two workloads and has to refuse another flow between the same two workl
- CT-SECURITYX-d2s4: A company moves to a model where the device is on the corporate path as soon as it connects, wherever the user
- CT-SECURITYX-d2s4: A reviewer asks which two things the service that brings the network and the security functions together in th
- CT-SECURITYX-d2s4: An architect is writing the zero trust principles for a design and has to rule out an assumption. The company 
- CT-SECURITYX-d2s4: A team has to decide where the higher-protection assets are placed in the design. The report has to name the d
- CT-SECURITYX-d2s4: A company has moved its applications into containers and the security team has to say what has to be in place.
- CT-SECURITYX-d2s4: A policy has to describe which requests are allowed, and the architect is writing it in terms of a subject and
- CT-SECURITYX-d2s4: A university has to explain what software-defined networking contributes to a design. The incident review boar
- CT-SECURITYX-d2s4: A bank has to decide where the trust level changes in a design and where the rules therefore have to go. The c
- CT-SECURITYX-d2s4: A bank has to prove that a request came from a device it knows, and it has to prove it without a certificate. 
- CT-SECURITYX-d2s4: A retailer has to keep the same policy whether the staff are in the office or at home. The team has a deadline
- CT-SECURITYX-d2s4: An architect has to state the purpose of microsegmentation in one line. The deployment policy for the company 
- CT-SECURITYX-d3s1: A developer has to give a service the credential it needs to read a queue, and the team rules out putting it i
- CT-SECURITYX-d3s1: A sample appears on a workstation and no scanner has ever seen it before. The audit trail has to show which co
- CT-SECURITYX-d3s1: A security policy says that only the approved applications may run on the workstations. The requirement is par
- CT-SECURITYX-d3s1: A company has to stop a compromised browser from reading the documents behind the page the user is looking at.
- CT-SECURITYX-d3s1: An auditor asks how the organisation can tell the administrative work from the routine work in the logs. The t
- CT-SECURITYX-d3s1: A clinic has lost a tablet and needs to make it useless before it is resold. The company policy forbids a chan
- CT-SECURITYX-d3s1: A platform team has moved its workloads into a cloud and has to decide which of them may read a shared queue. 
- CT-SECURITYX-d3s1: A university has to explain what the mandatory access control on the operating system actually does. The custo
- CT-SECURITYX-d3s1: A company has to prove that the credential of a service is not in the repository history. The design of the es
- CT-SECURITYX-d3s1: An endpoint agent reports a program that renamed a document and executed it from the temporary folder. The inc
- CT-SECURITYX-d3s1: A company has to remove the administrative rights from the people who have them. The company has to document t
- CT-SECURITYX-d3s2: A water utility cannot patch its plant controllers and cannot stop the process to rebuild them. The audit trai
- CT-SECURITYX-d3s2: A platform team has to know whether the firmware of a device has been changed since it left the factory. The r
- CT-SECURITYX-d3s2: A security team sees that the intrusion prevention system is blocking the traffic that the legacy equipment in
- CT-SECURITYX-d3s2: A company has to know what is happening on the network when there is no alert to work from. The team is prepar
- CT-SECURITYX-d3s2: A reviewer asks what network access control decides. The company policy forbids a change without a recorded de
- CT-SECURITYX-d3s2: A manufacturer has to protect a set of cheap sensors that will be installed in remote locations and never upda
- CT-SECURITYX-d3s2: A company has to explain why the availability risk in an operational technology environment is different from 
- CT-SECURITYX-d3s2: A team has to describe what the hardware root of trust is for. The design of the estate is documented and the 
- CT-SECURITYX-d3s2: A utility has to show that the plant network cannot be reached from the office network. The incident review bo
- CT-SECURITYX-d3s2: A security team has to describe what the intrusion prevention system does that the intrusion detection system 
- CT-SECURITYX-d3s2: A device in the field is exposed and cannot be updated. The configuration in the estate is what the audit will
- CT-SECURITYX-d3s2: A company has to show that the platform of a server has not been altered. The team has a deadline, because the
- CT-SECURITYX-d3s3: A team has four hundred hosts and a scanner that finds something every week. The requirement is part of the co
- CT-SECURITYX-d3s3: A scanner has to state, in a way another tool can read, exactly which product and which weakness it is talking
- CT-SECURITYX-d3s3: A company has to write its standard configuration so that any scanner can test a host against it and reach the
- CT-SECURITYX-d3s3: A security team wants a compromised host isolated at three in the morning without waiting for a person. The co
- CT-SECURITYX-d3s3: A team is writing the automation for a mixed estate and has to choose the language for each part. The report h
- CT-SECURITYX-d3s3: An engineer is using a generative model to write the script that queries a cloud API, and the reviewer asks wh
- CT-SECURITYX-d3s3: A company has to describe what infrastructure as code gives the security team. The design of the estate is doc
- CT-SECURITYX-d3s3: A platform team has to decide which trigger starts a piece of automation. The incident review board asked for 
- CT-SECURITYX-d3s3: A security team has to report the findings of a scan to a board that asks how urgent each one is. The company 
- CT-SECURITYX-d3s3: A team has to hand the estate over to another team and the configuration has to be reproducible. The configura
- CT-SECURITYX-d3s3: The vulnerability management cycle has to end with something that proves the fix worked. The team has a deadli
- CT-SECURITYX-d3s3: An alert fires on a workstation at two in the morning and the playbook isolates the host on its own. The deplo
- CT-SECURITYX-d3s3: A company has to write the standard configuration of its servers so that a scanner can test them. The change w
- CT-SECURITYX-d3s4: A bank has to rotate the key that protects the stored card data without re-encrypting the whole estate. The in
- CT-SECURITYX-d3s4: An attacker has recorded the traffic of a session and later steals the long-term key of the server. The team i
- CT-SECURITYX-d3s4: A company stores passwords and has had the file stolen. The company policy forbids a change without a recorded
- CT-SECURITYX-d3s4: An engineer has to choose the mode that gives both privacy and protection against a message being altered in t
- CT-SECURITYX-d3s4: A team is planning for the day the public key algorithm in use is broken by a quantum computer. The customer e
- CT-SECURITYX-d3s4: A retailer replaces the card number in its order system with a reference that points at a token in a separate 
- CT-SECURITYX-d3s4: A company has to prove that a piece of code came from its publisher and has not been altered. The incident rev
- CT-SECURITYX-d3s4: An engineer is choosing between the two families of cryptography for a design and has to explain the differenc
- CT-SECURITYX-d4s1: A platform collects the events from the firewalls, the endpoints and the applications and the correlation find
- CT-SECURITYX-d4s1: An operations centre has thousands of alerts a day and the analysts work them in the order they arrive. The re
- CT-SECURITYX-d4s1: A company learns the behaviour baseline of its users from one week of data and then finds that a month of norm
- CT-SECURITYX-d4s1: A manager asks what the operations centre has actually achieved this quarter. The team is preparing the config
- CT-SECURITYX-d4s1: An operations centre is told that a real intrusion raised no alert at all. The company policy forbids a change
- CT-SECURITYX-d4s1: A security team has to describe what makes the alert useful to the analyst who receives it. The report has to 
- CT-SECURITYX-d4s1: An operations centre has to give the board an example of the trend the analysis shows. The customer environmen
- CT-SECURITYX-d4s1: A platform has to compare what happened against what usually happens. The design of the estate is documented a
- CT-SECURITYX-d4s1: The platform has been raising the same alert for three months and the analysts have started to ignore it. The 
- CT-SECURITYX-d4s1: A new analyst asks what the correlation is for. The company has to document the requirement for the customer. 
- CT-SECURITYX-d4s1: The management wants to know whether the operation is improving. The configuration in the estate is what the a
- CT-SECURITYX-d4s2: A detection fires on a pattern that shows an attack in progress rather than a compromise that has already happ
- CT-SECURITYX-d4s2: A team has to write the rule that matches the sample an analyst has downloaded. The incident happened in the c
- CT-SECURITYX-d4s2: Two organisations have to exchange the threat information automatically, and one of them has to be able to rea
- CT-SECURITYX-d4s2: A company runs a decoy file share that nobody should ever use, and it has to decide what to do when somebody d
- CT-SECURITYX-d4s2: An analyst has to say where the intelligence came from and how much to trust it. The report has to name the de
- CT-SECURITYX-d4s2: A team has to decide whether the information-sharing centre is worth joining. The customer environment is sche
- CT-SECURITYX-d4s2: An organisation reviews what it publishes about itself and finds that a public support article explains the in
- CT-SECURITYX-d4s2: A detection rule has stopped matching since the platform was upgraded, and the analysts have muted it. The inc
- CT-SECURITYX-d4s2: A centre that the company belongs to shares an indicator that matches a file on the estate. The company has to
- CT-SECURITYX-d4s2: An organisation reviews what it says about itself and finds that its public status page names the platform and
- CT-SECURITYX-d4s2: A team has to explain what the honeypot adds that the endpoint agent does not. The team has a deadline, becaus
- CT-SECURITYX-d4s3: An analyst has to find out what a suspicious file does without running it on the corporate network. The incide
- CT-SECURITYX-d4s3: An analyst is told to gather the evidence from a running machine and is weighing the order of the collection. 
- CT-SECURITYX-d4s3: A reconstruction of an incident shows that the first authentication came from a contractor account eight days 
- CT-SECURITYX-d4s3: A cloud team has to watch workloads that are created and destroyed within minutes. The report has to name the 
- CT-SECURITYX-d4s3: A supervisor suspects that an employee is using a legitimate account to move records out of the business. The 
- CT-SECURITYX-d4s3: A team has to prove that its incident response plan works before it is needed. The design of the estate is doc
- CT-SECURITYX-d4s3: An analyst has to recover the records from a file server that was encrypted and the evidence has to stay usabl
- CT-SECURITYX-d4s3: An organisation reviews its incident handling and finds that the same question - who signed in first - was ans
- CT-SECURITYX-d4s3: An analyst has to find out what a suspicious sample does. The configuration in the estate is what the audit wi
- CT-SECURITYX-d4s3: A review of an incident asks what made it possible, rather than what was done. The team has a deadline, becaus
- CT-SECURITYX-d4s3: A cloud team has to watch the workloads that run for a few minutes at a time. The deployment policy for the co

## What to hand back

The JSON object, exactly as specified above, with 40 questions in
it. Nothing else except the two short lines of self-check at the end.
