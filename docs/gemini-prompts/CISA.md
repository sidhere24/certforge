# CISA — Certified Information Systems Auditor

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

- **Exam code:** CISA
- **Course slug:** isaca-certified-information-systems-auditor
- **Examining body:** ISACA
- **The bank has 192 questions. The floor is 300, so it needs 108 more — this round should bring 40.**

## The published blueprint

Information Systems Auditing Process (18%)
Governance and Management of IT (18%)
Information Systems Acquisition, Development and Implementation (12%)
Information Systems Operations and Business Resilience (26%)
Protection of Information Assets (26%)

## Where the facts come from

- the examination page: https://www.isaca.org/credentials/cisa

Write questions that fit the blueprint above. If a question needs a fact the blueprint
does not cover, it does not belong in this bank.

## The lessons, and where the questions go

Put every question into one of these lessons using its source key in "k". Spread the
questions across the lessons in proportion to how much of the syllabus each one covers,
and give every lesson at least one.

- CISA-d1s1 — 1.1 IS audit standards, ethics and the types of audit   (domain: Domain 1: Information System Auditing Process (18%); 7 questions already)
- CISA-d1s2 — 1.2 Risk-based audit planning and control considerations   (domain: Domain 1: Information System Auditing Process (18%); 8 questions already)
- CISA-d1s3 — 1.3 Audit execution: project management, testing and sampling   (domain: Domain 1: Information System Auditing Process (18%); 7 questions already)
- CISA-d1s4 — 1.4 Audit evidence collection and audit data analytics   (domain: Domain 1: Information System Auditing Process (18%); 7 questions already)
- CISA-d1s5 — 1.5 Reporting, communication and quality assurance of the audit process   (domain: Domain 1: Information System Auditing Process (18%); 6 questions already)
- CISA-d2s1 — 2.1 IT governance, laws and regulations, and the organisation's structure   (domain: Domain 2: Governance and Management of IT (18%); 7 questions already)
- CISA-d2s2 — 2.2 Policies, standards, procedures, practices and enterprise architecture   (domain: Domain 2: Governance and Management of IT (18%); 7 questions already)
- CISA-d2s3 — 2.3 Enterprise risk management, the privacy programme and data governance   (domain: Domain 2: Governance and Management of IT (18%); 7 questions already)
- CISA-d2s4 — 2.4 IT resource management and IT vendor management   (domain: Domain 2: Governance and Management of IT (18%); 6 questions already)
- CISA-d2s5 — 2.5 IT performance monitoring, reporting and quality management   (domain: Domain 2: Governance and Management of IT (18%); 7 questions already)
- CISA-d3s1 — 3.1 Project governance and the business case   (domain: Domain 3: Information Systems Acquisition, Development and Implementation (12%); 6 questions already)
- CISA-d3s2 — 3.2 System development methodologies and control design   (domain: Domain 3: Information Systems Acquisition, Development and Implementation (12%); 6 questions already)
- CISA-d3s3 — 3.3 Readiness, implementation testing, configuration and release management   (domain: Domain 3: Information Systems Acquisition, Development and Implementation (12%); 6 questions already)
- CISA-d3s4 — 3.4 Migration, data conversion and the post-implementation review   (domain: Domain 3: Information Systems Acquisition, Development and Implementation (12%); 6 questions already)
- CISA-d4s1 — 4.1 IT components and IT asset management   (domain: Domain 4: Information Systems Operations and Business Resilience (26%); 8 questions already)
- CISA-d4s2 — 4.2 Job scheduling, production automation, interfaces, shadow IT and end-user computing   (domain: Domain 4: Information Systems Operations and Business Resilience (26%); 8 questions already)
- CISA-d4s3 — 4.3 Availability, capacity, and problem and incident management   (domain: Domain 4: Information Systems Operations and Business Resilience (26%); 9 questions already)
- CISA-d4s4 — 4.4 Change, configuration and patch management, operational logs and service management   (domain: Domain 4: Information Systems Operations and Business Resilience (26%); 8 questions already)
- CISA-d4s5 — 4.5 Database management   (domain: Domain 4: Information Systems Operations and Business Resilience (26%); 8 questions already)
- CISA-d4s6 — 4.6 Business resilience: impact analysis, backup, continuity and recovery   (domain: Domain 4: Information Systems Operations and Business Resilience (26%); 8 questions already)
- CISA-d5s1 — 5.1 Security frameworks, standards, and physical and environmental controls   (domain: Domain 5: Protection of Information Assets (26%); 8 questions already)
- CISA-d5s2 — 5.2 Identity and access management, and network and end-point security   (domain: Domain 5: Protection of Information Assets (26%); 10 questions already)
- CISA-d5s3 — 5.3 Data loss prevention, data encryption and public key infrastructure   (domain: Domain 5: Protection of Information Assets (26%); 8 questions already)
- CISA-d5s4 — 5.4 Cloud and virtualised environments, and mobile, wireless and Internet of Things devices   (domain: Domain 5: Protection of Information Assets (26%); 8 questions already)
- CISA-d5s5 — 5.5 Security awareness, attack methods, and security testing   (domain: Domain 5: Protection of Information Assets (26%); 8 questions already)
- CISA-d5s6 — 5.6 Security monitoring, incident response, and evidence collection and forensics   (domain: Domain 5: Protection of Information Assets (26%); 8 questions already)

## The questions already in the bank

Do not write these again. They are cut short so you can see the angle each one takes.

- CISA-d1s1: A hospital asks its internal audit team to check whether electronic patient-record access control was designed
- CISA-d1s1: An external auditor reviewed the selection of a cloud supplier for a bank two years ago while employed by a co
- CISA-d1s1: At the closing meeting for a payment system audit, the CFO asks that a failed segregation-of-duties test be le
- CISA-d1s1: An audit of warehouse handheld scanners found that 3,100 units shipped without a recorded asset tag, worth abo
- CISA-d1s1: An audit committee chair asks the internal auditor to run a health check of a service desk's ticket handling b
- CISA-d1s1: An auditor is engaged to assess whether a hospital's single sign-on implementation for clinical systems matche
- CISA-d1s1: A hospital's auditor must decide how to classify two statements before drafting the report. Which pair of stat
- CISA-d1s2: An insurer is auditing a newly outsourced claims platform that uses supplier-generated reports, and the audit 
- CISA-d1s2: A municipal authority's expenses system rejects any claim above a manager's approval limit, and the finance te
- CISA-d1s2: A hospital's audit plan states the objectives, the systems in scope, the audit schedule and the team, but it n
- CISA-d1s2: During planning of a payment audit, the finance director argues that the credit-card process must be excluded 
- CISA-d1s2: A university wants its annual audit plan to spread auditor effort evenly across all its faculties so that no s
- CISA-d1s2: A port authority cannot enforce its segregation-of-duties rule on a legacy berth system, so staff manually che
- CISA-d1s2: An insurer's audit plan names the areas to be examined and the objectives for each, but no individuals are ass
- CISA-d1s2: Before an audit of a supplier-built platform, the team lead must decide how much effort to commit to the work 
- CISA-d1s3: An auditor traces one supplier invoice change from the request through approval to deployment in the target sy
- CISA-d1s3: A bank's audit team needs to estimate the total euro value of customer refunds paid without the required super
- CISA-d1s3: An auditor plans to test whether 3,200 supplier invoices were approved according to policy, where the auditee 
- CISA-d1s3: During a payroll audit, an auditor picks the 25 payments that look most likely to be wrong because of their od
- CISA-d1s3: An audit of the vendor master has run four weeks behind schedule because the lead auditor underestimated the d
- CISA-d1s3: A charity relies on a documented procedure that a second person checks every donation over 500 before it is ac
- CISA-d1s3: An audit manager must brief the team on how an exception sample will be drawn for a new engagement that covers
- CISA-d1s4: A retailer's control over till cash is evidenced by a signed monthly reconciliation prepared by the store mana
- CISA-d1s4: An auditor analyses 18 months of change tickets and finds 63 production changes with no matching approval reco
- CISA-d1s4: A municipality's IT department supplies an auditor with a spreadsheet listing every privileged account and the
- CISA-d1s4: An auditor cannot reconcile the loan system to the general ledger for the last two months and asks the finance
- CISA-d1s4: A bank's auditor runs an automated analysis over 400,000 transaction records and gets 1,900 alerts, of which 1
- CISA-d1s4: An auditor asks the auditee for the change-ticket extract used in last year's audit and receives a file the au
- CISA-d1s4: Before relying on a client's transaction extract, an auditor wants to record how the strength of that evidence
- CISA-d1s5: A hospital's procurement policy requires dual approval above 30,000. Testing found 214 invoices paid on one si
- CISA-d1s5: A charity's internal auditor must decide what belongs in a properly structured finding in the audit report bef
- CISA-d1s5: An internal audit function has never been assessed by anyone outside it, and the chief audit executive now tel
- CISA-d1s5: Halfway through a billing system audit, the chief audit executive briefs the audit committee that two new issu
- CISA-d1s5: A charity's audit report gives the trustees a two-page executive summary, then a scope section, then eleven fi
- CISA-d1s5: An auditor is asked to state the finding for a case where 96 percent of expense claims were filed without the 
- CISA-d2s1: A retail group has no board audit committee, and the chief information officer chairs the steering committee t
- CISA-d2s1: A hospital must show a regulator that patient records were accessed only for care purposes. Logs are kept for 
- CISA-d2s1: An auditor is reviewing how a bank governs its technology. The board approves the three-year IT strategy, and 
- CISA-d2s1: A utility's developer team can deploy code to production and approve its own deployment request. The internal 
- CISA-d2s1: A manufacturing group is audited on how it governs technology. The CIO owns strategy and budget, the CISO owns
- CISA-d2s1: A council's IT steering committee has not met for seven months, and the last minutes simply record that projec
- CISA-d2s1: An auditor evaluates the governance structures of two organisations and must decide which of the situations be
- CISA-d2s2: A charity's information security policy states that user accounts should be protected appropriately, and no st
- CISA-d2s2: A university's enterprise architecture states that all student records live in the student system of record, y
- CISA-d2s2: A bank's policy says all payment approvals above 100,000 need two signatures, and a procedure sets out who sig
- CISA-d2s2: An auditor reviews a 400-page policy library for a charity. Many of the policies carry no owner, and the last 
- CISA-d2s2: A manufacturer's architecture function publishes a reference architecture for integrating with its ERP platfor
- CISA-d2s2: An organisation's policy framework allows exceptions where a documented, time-limited approval is given by the
- CISA-d2s2: A healthcare provider's audit team must judge whether its documentation hierarchy is precise enough to support
- CISA-d2s3: A transport group's IT risks sit on a departmental spreadsheet reviewed by the IT director, while the board's 
- CISA-d2s3: A hospital classifies patient identity data as restricted, but two of the systems holding it apply only the ru
- CISA-d2s3: An auditor is asked how a privacy programme differs from a privacy policy, and what evidence the organisation 
- CISA-d2s3: An organisation has appointed one person as data owner, data steward and data custodian for all of its custome
- CISA-d2s3: An auditor finds that a bank has adopted ISO 31000 and COBIT 2019 as its risk framework, and both documents ar
- CISA-d2s3: A retailer's records system keeps customer identifiers for ten years with no stated purpose, and staff can que
- CISA-d2s3: A bank's privacy programme has a processing register, retention schedules and a breach notification process, b
- CISA-d2s4: A manufacturer's asset inventory lists 1,900 laptops, but the endpoint management system shows 2,240 devices, 
- CISA-d2s4: A 4,000-employee company has outsourced its payroll to a supplier. The agreement has service levels but no aud
- CISA-d2s4: A hospital's supplier assurance report states that the supplier's controls were effective for a period ending 
- CISA-d2s4: A bank's core payments platform is supported by one supplier, and that supplier's own hosting is subcontracted
- CISA-d2s4: An auditor reviews the software running across a school group's laptops and finds 400 copies of a commercial p
- CISA-d2s4: An audit committee wants to know what would happen if a critical supplier walked away tomorrow with no warning
- CISA-d2s5: A transport group publishes a monthly IT dashboard with availability, incident counts and cost per transaction
- CISA-d2s5: An auditor reviews a release process in which every change is peer reviewed before deployment and an automated
- CISA-d2s5: A bank's board asks whether the internal service level for the payments platform is actually being met, and it
- CISA-d2s5: An auditor is asked which of a hospital's reported technology measures is a key risk indicator rather than a k
- CISA-d2s5: A university's IT metrics reach the technology steering committee, but the board has never seen them and the c
- CISA-d2s5: A retailer's release process has an automated configuration check that has never blocked a deployment in the t
- CISA-d2s5: An auditor reviews a council's monthly technology report. The availability figure is produced by the team that
- CISA-d3s1: A bank's business case for a customer portal claims a 30 percent cut in branch costs worth 4.2 million a year,
- CISA-d3s1: A government agency's steering committee has met twice in two years and approved continuation both times witho
- CISA-d3s1: An auditor reviews a proposal to replace a finance system whose licence, support and training costs are not in
- CISA-d3s1: An auditor finds that a project's sponsor also approves its own invoices and signs off progress milestones on 
- CISA-d3s1: Two years after a system went live, its sponsor cannot show whether the benefits promised in the approved busi
- CISA-d3s1: A foundation replaces a case management system. The business case states a three-year payback, but the case co
- CISA-d3s2: A university student records system was built by an internal team over two years with no requirements document
- CISA-d3s2: A bank ships lending software every two weeks with no phase sign-off at all. Which set of evidence would the a
- CISA-d3s2: A manufacturer's new claims system is built for a supplier who specifies the code. The organisation must still
- CISA-d3s2: A hospital's requirements document lists that access to records must be logged, and a trace matrix links that 
- CISA-d3s2: A bank adds a data residency requirement after the design of a new lending platform is complete and the build 
- CISA-d3s2: A utility is replacing an in-house platform with a supplier product. The audit team must plan what it will eva
- CISA-d3s3: A charity's release record shows a payment workflow change approved for the test environment on 14 March, and 
- CISA-d3s3: A hospital went live with a new radiology system on a signed readiness sheet with eight ticks. The sheet names
- CISA-d3s3: An auditor compares a server estate against its configuration baseline and finds 40 servers running settings t
- CISA-d3s3: A software team retires an in-house application and moves its data to a supplier's hosted service. Which two r
- CISA-d3s3: A university's emergency change process allows any senior engineer to deploy a security patch to production at
- CISA-d3s3: A bank has tested a new lending platform with unit, integration, system and user acceptance testing, but the r
- CISA-d3s4: A retailer migrated 2.4 million customer records to a new platform and the record counts match exactly, but 3,
- CISA-d3s4: A bank's core platform replacement closed on schedule with no post-implementation review, and two risks accept
- CISA-d3s4: A university migrates its student records system and the plan covers data, the applications and the sequence o
- CISA-d3s4: After a new platform goes live, the auditor finds it is not covered by the organisation's backup job and is ab
- CISA-d3s4: A local authority replaces its revenues system. The post-implementation review finds the delivered system incl
- CISA-d3s4: A hospital's post-implementation review is scheduled nine months after go-live and the system has already chan
- CISA-d4s1: During an assurance review of the asset records, a law firm's asset register lists 640 laptops and 41 servers,
- CISA-d4s1: An auditor reconciles a retailer's software inventory against its licence entitlements and finds 900 copies of
- CISA-d4s1: During an audit of the asset lifecycle, a hospital replaces 300 laptops and the asset register entries are rem
- CISA-d4s1: During a review of the university's technology records, an auditor asks for the difference between an asset re
- CISA-d4s1: During an audit of access management, a charity's people team sends a joiner, a mover and a leaver list to the
- CISA-d4s1: During a review of the technology estate, an auditor examines how a council manages its 4,000 networked device
- CISA-d4s1: During a review of the hardware estate at a manufacturer, the auditor finds that 60 laptops are held in a stor
- CISA-d4s1: During a review of software entitlement management, an auditor compares the supplier's invoice to the organisa
- CISA-d4s2: A utility's nightly job transfers meter readings into billing and has produced exactly 4,000 readings every ni
- CISA-d4s2: A hospital's laboratory system sends results to the patient record system. After a message format change, reco
- CISA-d4s2: During a review of the university's technology usage, an auditor finds that staff use an online survey tool an
- CISA-d4s2: During a review of the warehouse operations, a manufacturer replaces a manual weekly stock count with an autom
- CISA-d4s2: During a review of the nightly payment run, an auditor looks at how a payment file moves from a billing system
- CISA-d4s2: During a review of end-user computing, a retailer's staff use personal laptops for the customer returns applic
- CISA-d4s2: During a review of the operational estate, an auditor finds that a local authority's finance system is used by
- CISA-d4s2: During a review of interface controls at a retailer, the auditor finds that the stock feed to the website is r
- CISA-d4s3: A bank's board is told the payments platform ran at 99.99 percent availability last year, but the incident log
- CISA-d4s3: A hospital's radiology system fails to transfer images after a scanner firmware update. Staff retake the image
- CISA-d4s3: During a review of the payments platform, an auditor examines a retailer whose platform runs at 97 percent uti
- CISA-d4s3: During a review of the incident log, an auditor looks at an event where an operator entered the wrong account 
- CISA-d4s3: During a review of the service desk records, an auditor finds a major incident that affected a customer portal
- CISA-d4s3: During a review of incident management across a year, an auditor looks at the incident process of a logistics 
- CISA-d4s3: During a review of incident records, an auditor finds that the retailer's incident log records 2,400 incidents
- CISA-d4s3: During a review of the escalation process, an auditor finds that a hospital's major incidents were resolved wi
- CISA-d4s3: During a review of the university's problem process, an auditor finds that eleven incidents last quarter share
- CISA-d4s4: During a review of the change records, an auditor finds that a bank's change log shows 62 emergency changes la
- CISA-d4s4: During a review of the log controls, an auditor finds that a manufacturer's security log can be deleted by the
- CISA-d4s4: A hospital's patch report shows 94 percent of critical patches applied, but the auditor's own scan finds a cli
- CISA-d4s4: During a review of the change process, an auditor sees that a charity's change board approves a standard chang
- CISA-d4s4: During a review of service management, an auditor finds that a bank's service desk records, change record and 
- CISA-d4s4: During a review of change and configuration, an auditor examines how changes reach a university's student syst
- CISA-d4s4: During a review of patch management at a charity, the auditor finds a vulnerability management policy that nam
- CISA-d4s4: During a review of the change process, an auditor finds that the release register for the last quarter lists 2
- CISA-d4s5: During a review of the database platform, an auditor finds that a retailer's administrator updated a transacti
- CISA-d4s5: During a review of backup and recovery, an auditor examines a university whose records system is backed up nig
- CISA-d4s5: During a review of database administration, an auditor finds that the same team both administer a payments pla
- CISA-d4s5: During a review of the database design, an auditor sees a housing association change its tenancy database so t
- CISA-d4s5: During a review of database access, an auditor tests a payments database and finds the application runs with a
- CISA-d4s5: During a review of clinical database administration, an auditor examines how a hospital manages its database a
- CISA-d4s5: During a review of data integrity controls, an auditor finds that a retailer's orders table stores the deliver
- CISA-d4s5: During a review of change control over a hospital's clinical database, the auditor finds that a developer appl
- CISA-d4s6: During a review of business resilience, an auditor finds that a charity's impact analysis is three years old a
- CISA-d4s6: During a review of backup and restoration, an auditor finds that a manufacturer runs daily full backups to an 
- CISA-d4s6: During a review of the disaster recovery plan, an auditor considers a bank whose data centre is lost, with the
- CISA-d4s6: During a review of the continuity plan, an auditor asks whether a hospital's plan covers the situation where t
- CISA-d4s6: During a review of continuity planning, an auditor finds that a municipality's impact analysis identifies 24 c
- CISA-d4s6: During a review of continuity testing, an auditor finds that a retailer's last exercise was a two-hour discuss
- CISA-d4s6: During a review of business resilience, an auditor finds that a university's continuity plan covers its studen
- CISA-d4s6: During a review of the recovery arrangements of a payment provider, the auditor finds that the recovery point 
- CISA-d5s1: During a review of a charity's office premises, the auditor finds the donor database on a rack in a locked cup
- CISA-d5s1: During a review of the security programme at a manufacturer, the auditor finds the organisation is certified t
- CISA-d5s1: During a physical security review at a hospital, the auditor notes that the badge reader on the imaging archiv
- CISA-d5s1: During a review of data centre power arrangements at a payment provider, the auditor finds that the uninterrup
- CISA-d5s1: During a review of the security framework adopted by a university, the auditor asks how the objectives of the 
- CISA-d5s1: During a review of physical protections at a design studio, the auditor finds that the studio's server closet 
- CISA-d5s1: During a review of media handling at a bank, the auditor finds that removable devices are permitted in the bui
- CISA-d5s1: During a review of the security programme at a municipality, the auditor finds the framework is applied to the
- CISA-d5s2: During a review of access rights at a charity, the auditor finds a finance analyst who left two years ago stil
- CISA-d5s2: During a network review at a university, the auditor finds that the staff zone may reach the database servers 
- CISA-d5s2: During a review of end-point controls at a retailer, the auditor finds that 22 percent of laptops deviate from
- CISA-d5s2: During a review of authentication at a payment provider, the auditor finds that the customer-facing applicatio
- CISA-d5s2: During an access review at a hospital, the auditor finds that the pharmacy system grants every role in the dep
- CISA-d5s2: During a review of remote access at a university, the auditor finds that staff connect to the research network
- CISA-d5s2: During a review of identity management at a bank, the auditor looks for the controls that keep access aligned 
- CISA-d5s2: During a review of privileged access at a bank, the auditor finds that nine administrators share one root acco
- CISA-d5s2: During a review of remote access at a retailer, the auditor finds that remote staff connect through a virtual 
- CISA-d5s2: During a review of end-point protection at a hospital, the auditor finds that the protection agent is excluded
- CISA-d5s3: During a review of data loss prevention at a bank, the auditor finds that the rules match credit card and iden
- CISA-d5s3: During a review of the payment partner's portal, the auditor finds that the client accepts a revoked certifica
- CISA-d5s3: During a review of how a logistics firm protects data in transit between its depot system and its carrier syst
- CISA-d5s3: During a review of how passwords are stored at a university, the auditor finds that each password is hashed wi
- CISA-d5s3: During a review of encryption keys at an insurer, the auditor finds that the key protecting customer records i
- CISA-d5s3: During a review of data protection at a charity, the auditor traces one record from the database to a screen i
- CISA-d5s3: During a review of data in motion at a bank, the auditor finds that an internal file transfer between two data
- CISA-d5s3: During a review of data loss prevention at a manufacturer, the auditor finds that the tool blocks outbound fil
- CISA-d5s4: During a review of a retailer's use of a software as a service platform, the auditor finds no access review of
- CISA-d5s4: During a review of a hospital's Internet of Things estate, the auditor finds 2,300 sensors, door controllers a
- CISA-d5s4: During a review of virtualisation at a software company, the auditor finds a hypervisor last patched two years
- CISA-d5s4: During a review of mobile working at a retailer, the auditor finds that staff personal phones hold the returns
- CISA-d5s4: During a wireless review at an airport, the auditor finds a wireless access point on the staff network that th
- CISA-d5s4: During a review of cloud arrangements at a charity, the auditor finds that the provider's responsibility state
- CISA-d5s4: During a review of a university's platform as a service arrangement, the auditor finds that the provider patch
- CISA-d5s4: During a review of the estate of a logistics company, the auditor finds that the telematics units in the vehic
- CISA-d5s5: During a review of security awareness at a hospital, the auditor asks for the phishing simulation results and 
- CISA-d5s5: During a review of the annual penetration test at a payment platform, the auditor finds it was a black box tes
- CISA-d5s5: During a review of malware protection at a university, the auditor reads the incident report on a ransomware e
- CISA-d5s5: During a review of the identity provider at a bank, the auditor sees a wave of failed logins, each with a diff
- CISA-d5s5: During a review of the software release process at a retailer, the auditor finds the security testing is a sta
- CISA-d5s5: During a review of security testing at a charity, the auditor finds that the platform is scanned quarterly for
- CISA-d5s5: During a review of awareness at a charity, the auditor finds that the simulated phishing campaigns report clic
- CISA-d5s5: During a review of the development process at a university, the auditor finds that developers can merge code s
- CISA-d5s6: During a review of incident response at an energy provider, the auditor learns the last incident took nine hou
- CISA-d5s6: During a review of monitoring at a bank, the auditor finds that the security operations centre reviews alerts 
- CISA-d5s6: During a forensic review at a hospital, the investigator copied a suspect laptop and hashed the copy, but the 
- CISA-d5s6: During a review of an outbreak investigation at a food manufacturer, the auditor learns the first engineer to 
- CISA-d5s6: During a review of digital evidence handling at a university, the auditor asks how evidence is preserved once 
- CISA-d5s6: During a review of the security operations centre at an insurer, the auditor looks for the controls that turn 
- CISA-d5s6: During a review of detection at an insurer, the auditor finds that endpoint agent logs are retained for 30 day
- CISA-d5s6: During a review of the incident response plan at a retailer, the auditor finds that the plan names a team to h

## What to hand back

The JSON object, exactly as specified above, with 40 questions in
it. Nothing else except the two short lines of self-check at the end.
