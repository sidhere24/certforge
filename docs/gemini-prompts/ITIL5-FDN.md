# ITIL5-FDN — ITIL Foundation (Version 5)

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

- **Exam code:** ITIL5-FDN
- **Course slug:** itil5-fdn
- **Examining body:** PeopleCert
- **The bank has 241 questions. The floor is 300, so it needs 59 more — this round should bring 40.**

## The published blueprint

- the body publishes no domain list for this examination

## Where the facts come from

- examGuide: https://www.peoplecert.org/browse-certifications/it-governance-and-service-management/ITIL-1/itil-5-foundation-version-50-4154
- sampleQuestions: null
- mockExams: https://www.peoplecert.org/browse-mock-exams

Write questions that fit the blueprint above. If a question needs a fact the blueprint
does not cover, it does not belong in this bank.

## The lessons, and where the questions go

Put every question into one of these lessons using its source key in "k". Spread the
questions across the lessons in proportion to how much of the syllabus each one covers,
and give every lesson at least one.

- ITIL5-FDN-d1s1 — 1.1 Digital product and service management, core terms and service offerings   (domain: Domain 1: Key ITIL terms and definitions; 17 questions already)
- ITIL5-FDN-d1s2 — 1.2 Value co-creation: value, output, outcome, cost and risk   (domain: Domain 1: Key ITIL terms and definitions; 15 questions already)
- ITIL5-FDN-d1s3 — 1.3 Service relationships, the service journey, and experience, strategy and transformation terms   (domain: Domain 1: Key ITIL terms and definitions; 17 questions already)
- ITIL5-FDN-d2s1 — 2.1 The four dimensions and the holistic approach   (domain: Domain 2: The Four Dimensions of Product and Service Management; 17 questions already)
- ITIL5-FDN-d2s2 — 2.2 Internal and external factors, and the PESTLE influences on each dimension   (domain: Domain 2: The Four Dimensions of Product and Service Management; 17 questions already)
- ITIL5-FDN-d3s1 — 3.1 The eight lifecycle activities and the way they interlock   (domain: Domain 3: The ITIL Product and Service Lifecycle; 17 questions already)
- ITIL5-FDN-d3s2 — 3.2 Purpose and scope of each of the eight activities   (domain: Domain 3: The ITIL Product and Service Lifecycle; 16 questions already)
- ITIL5-FDN-d4s1 — 4.1 The components of the ITIL Value System and the role of governance   (domain: Domain 4: The ITIL Value System; 15 questions already)
- ITIL5-FDN-d4s2 — 4.2 The seven guiding principles and the way they interact   (domain: Domain 4: The ITIL Value System; 17 questions already)
- ITIL5-FDN-d4s3 — 4.3 The value chain and the terms it uses   (domain: Domain 4: The ITIL Value System; 18 questions already)
- ITIL5-FDN-d4s4 — 4.4 Management practices, metrics and the Continual Improvement Model   (domain: Domain 4: The ITIL Value System; 18 questions already)
- ITIL5-FDN-d5s1 — 5.1 Identifying, mapping and managing value streams   (domain: Domain 5: Value stream identification, mapping and management; 16 questions already)
- ITIL5-FDN-d6s1 — 6.1 Artificial intelligence, AI maturity, generative AI and agentic AI   (domain: Domain 6: ITIL and AI; 14 questions already)
- ITIL5-FDN-d6s2 — 6.2 AI governance and the ITIL AI Capability Model   (domain: Domain 6: ITIL and AI; 13 questions already)
- ITIL5-FDN-d7s1 — 7.1 ITIL with DevOps and with PRINCE2   (domain: Domain 7: ITIL and other frameworks; 14 questions already)

## The questions already in the bank

Do not write these again. They are cut short so you can see the angle each one takes.

- ITIL5-FDN-d1s1: You are joining a retail group's technology unit that has just adopted ITIL (Version 5). The board asks the CI
- ITIL5-FDN-d1s1: A national insurer has run ITSM for a decade on ITIL 4. As it moves to Version 5, the sponsors ask why the fra
- ITIL5-FDN-d1s1: A bank sells a mobile banking app to customers and also runs a managed service that operates the same platform
- ITIL5-FDN-d1s1: A managed service provider's standard offering includes supplying a new laptop, setting it up, and granting th
- ITIL5-FDN-d1s1: A provider's monthly report is produced by a team that reconciles data and produces the figures a consumer use
- ITIL5-FDN-d1s1: Consumers at a members' club can book meeting rooms, print documents and use the provider's testing laboratory
- ITIL5-FDN-d1s1: A service manager is asked to explain the difference between a service offering and a service interaction to a
- ITIL5-FDN-d1s1: A provider's board is told that a new self-service portal raises utility but leaves warranty unchanged. Which 
- ITIL5-FDN-d1s1: In ITIL (Version 5) the value picture is described as drawing on more than utility and warranty alone. Which p
- ITIL5-FDN-d1s1: A managed service provider's account manager is preparing a business case for adopting ITIL and wants to show 
- ITIL5-FDN-d1s1: A bank's customers can download a budgeting app that the bank publishes and updates, while other customers sub
- ITIL5-FDN-d1s1: A regional utility wants to adopt ITIL but has a small team, no ITSM tool and a mature operational model. What
- ITIL5-FDN-d1s1: An organization buys a software product directly from a vendor and separately signs a contract with a managed 
- ITIL5-FDN-d1s1: A sustainability officer argues that a service which reduces the organization's energy use creates value even 
- ITIL5-FDN-d1s1: A candidate revising for the exam writes down a definition of a service in their own words, ready for the prac
- ITIL5-FDN-d1s1: An organization already runs a mature incident process and wants to introduce the framework without disrupting
- ITIL5-FDN-d1s1: A new team is writing a glossary and is mixing up the terms the syllabus asks candidates to define. Which TWO 
- ITIL5-FDN-d1s2: A release team has migrated every server, run the test plan and closed every ticket on the project board. The 
- ITIL5-FDN-d1s2: A candidate writes the following definition: 'An outcome is a measurable result of a process that follows from
- ITIL5-FDN-d1s2: A consumer has been running its own payment platform and has now moved to a provider's managed service. Which 
- ITIL5-FDN-d1s2: An exam candidate is asked what the framework means by risk in a scenario about a service rollout. Which wordi
- ITIL5-FDN-d1s2: A provider's service desk closes a ticket within its target, and the customer confirms that the issue is now r
- ITIL5-FDN-d1s2: A consultant is explaining value co-creation to a board that believes the provider alone creates all of the va
- ITIL5-FDN-d1s2: A service owner reviews a quarterly report and sees that the platform is stable, but consumers still complain 
- ITIL5-FDN-d1s2: A service desk manager wants to use consumer feedback to improve a portal that consumers find confusing. Which
- ITIL5-FDN-d1s2: A finance director asks how a service creates value for a business that only wants to reduce its own running c
- ITIL5-FDN-d1s2: A project manager claims the migration is finished because every task on the plan is marked complete. A servic
- ITIL5-FDN-d1s2: A service manager wants to show that a new self-service option created value for a business unit that pays for
- ITIL5-FDN-d1s2: A service provider's contract states a fixed monthly fee. The consumer's director asks how the provider justif
- ITIL5-FDN-d1s2: A service owner notices that a long-running platform has no recorded incidents, but users rarely achieve their
- ITIL5-FDN-d1s2: A board member asks why the framework speaks of value being perceived by the consumer rather than simply measu
- ITIL5-FDN-d1s2: A service owner is preparing a board paper and wants two statements about value and cost that the syllabus sup
- ITIL5-FDN-d1s3: A consumer organization buys a software product from a vendor and separately contracts a provider to run and s
- ITIL5-FDN-d1s3: A consumer receives a standard service exactly as the provider designed it and never contributes to how the se
- ITIL5-FDN-d1s3: A consumer's team and the provider's team jointly design a new service, then run it together and improve it mo
- ITIL5-FDN-d1s3: A service manager must name the stage of the service journey in which the consumer first approaches the provid
- ITIL5-FDN-d1s3: An executive can approve and fund the service and is accountable for it inside the organization, but never use
- ITIL5-FDN-d1s3: A contract annex lists the availability and response targets that the provider will meet each month for a name
- ITIL5-FDN-d1s3: A provider wants to put the quality of the customer journey on the same footing as the technical availability 
- ITIL5-FDN-d1s3: A design team interviews users, builds three prototypes and revises the design from what the users told them i
- ITIL5-FDN-d1s3: A candidate revising for the exam must distinguish user experience from customer experience in a scenario abou
- ITIL5-FDN-d1s3: An organization operates in a market where rules, customer expectations and technology all shift quickly and c
- ITIL5-FDN-d1s3: A director describes the organization's transformation as the long-term change of moving it from on-premise pr
- ITIL5-FDN-d1s3: A service owner is told that a team spent the month restoring the platform to its standard configuration after
- ITIL5-FDN-d1s3: A candidate must state what trust contributes to in a service relationship at Foundation level in Version 5. W
- ITIL5-FDN-d1s3: A service manager is asked how service quality differs from a service level in the framework's terminology. Wh
- ITIL5-FDN-d1s3: A consumer attends a briefing on a new service, signs the agreement and later gives feedback after the first m
- ITIL5-FDN-d1s3: A service owner is asked which of these word sets belongs to the strategy vocabulary introduced at Foundation 
- ITIL5-FDN-d1s3: An organization wants its practitioners to apply the framework without copying another organization's operatin
- ITIL5-FDN-d2s1: A delivery director is preparing a briefing on the framework for a board that has never heard of ITIL. Which s
- ITIL5-FDN-d2s1: A service owner has spent months rebuilding the identity platform and automating the deployment pipeline. The 
- ITIL5-FDN-d2s1: An organization has rewritten its operating procedures so that release approvals, incident routing and request
- ITIL5-FDN-d2s1: A provider has no documented ownership for its platform components, so engineers argue about who fixes what du
- ITIL5-FDN-d2s1: A provider has automated almost every customer contact, and response times fell, but the consumer satisfaction
- ITIL5-FDN-d2s1: A service manager has to explain the holistic approach to a new analyst in a single sentence during a handover
- ITIL5-FDN-d2s1: An organization reviews a new regulated market and finds that its supplier base is consolidating, its staff ex
- ITIL5-FDN-d2s1: A digital product team has cut its own release cycle from six weeks to two days and now argues that the organi
- ITIL5-FDN-d2s1: A candidate revising for the exam is asked which of the four dimensions covers the relationships and agreement
- ITIL5-FDN-d2s1: A product organization has realized that its best engineers are recruited from, and later return to, a small c
- ITIL5-FDN-d2s1: A governance review asks whether the four dimensions of product and service management still apply to an organ
- ITIL5-FDN-d2s1: A service owner has to decide where to place a new automated capacity monitoring capability in the framework b
- ITIL5-FDN-d2s1: An external auditor asks how the four dimensions of product and service management connect to the rest of the 
- ITIL5-FDN-d2s1: A coaching team wants to introduce an AI-assisted triage tool but first checks where the organization stands t
- ITIL5-FDN-d2s1: A manager claims that because the four dimensions are separate areas, each one can have its own owner, its own
- ITIL5-FDN-d2s1: A retail group runs an internal IT department and also sells a subscription platform to external customers. Wh
- ITIL5-FDN-d2s1: A product team has to place four pieces of work in the right dimension of the framework. Which TWO pairings ar
- ITIL5-FDN-d2s2: A candidate revising for the exam is asked to list the external factors that influence the four dimensions of 
- ITIL5-FDN-d2s2: A new data protection regulation takes effect in a market the organization serves, and it must now change how 
- ITIL5-FDN-d2s2: A bank reviews its environment and finds that interest rates have risen sharply while customer expectations of
- ITIL5-FDN-d2s2: A service owner is asked which dimension the availability of a new low-code platform in the wider market belon
- ITIL5-FDN-d2s2: An organization can change its own team structure, its chosen platforms, its supplier contracts and its intern
- ITIL5-FDN-d2s2: A sustainability officer points to new mandatory carbon reporting obligations and to rising customer expectati
- ITIL5-FDN-d2s2: A service manager is asked why the framework insists on external factors when the leadership team has already 
- ITIL5-FDN-d2s2: A regional energy company has noticed that the physical risk of flooding is rising for the sites that host its
- ITIL5-FDN-d2s2: A product team has rewritten its design critique so that engineers and designers hand work over in small batch
- ITIL5-FDN-d2s2: A distributor has consolidated its supplier base so that three partners now supply all warehouse devices, and 
- ITIL5-FDN-d2s2: A service desk manager notices that customers now expect a service to be available in the chat channel as well
- ITIL5-FDN-d2s2: A governance board asks which of its own decisions count as internal factors in the framework, given that the 
- ITIL5-FDN-d2s2: A product organization notes that most of the value it now creates for customers is decided by the platforms a
- ITIL5-FDN-d2s2: A service manager is asked to justify the four dimensions model to a sponsor who argues that external factors 
- ITIL5-FDN-d2s2: A government introduces a new reporting duty for energy suppliers, and one of them asks which dimension its ne
- ITIL5-FDN-d2s2: A candidate is asked which of the four dimensions is most directly affected when an organization hires a new o
- ITIL5-FDN-d2s2: A service owner is asked how the framework connects external factors to the lifecycle of a digital product. Wh
- ITIL5-FDN-d3s1: A candidate revising for the exam writes down the activities of the ITIL Product and Service Lifecycle Model f
- ITIL5-FDN-d3s1: A service manager who has used ITIL 4 for years asks why the vendor replaced the service value chain with a ne
- ITIL5-FDN-d3s1: A delivery team has finished building a new portal, discovers a gap in the original requirements, and returns 
- ITIL5-FDN-d3s1: A product company ships three versions of the same mobile application at once: one in discovery, one in build 
- ITIL5-FDN-d3s1: A service manager is asked how the eight lifecycle activities relate to the ITIL Value System that the same fr
- ITIL5-FDN-d3s1: A candidate revising for the exam is asked which lifecycle activity is also the first step of the service jour
- ITIL5-FDN-d3s1: A program director wants to describe the character of the new lifecycle model to a steering group that has nev
- ITIL5-FDN-d3s1: An organization reviews how the lifecycle model has changed its working practices. Only one of the answers mat
- ITIL5-FDN-d3s1: A service owner is asked how far an organization's own responsibility extends under the lifecycle model. The c
- ITIL5-FDN-d3s1: A company bought a platform rather than building it, and now has to work out how to deploy, operate and suppor
- ITIL5-FDN-d3s1: A governance reviewer asks why the vendor describes the model as an ecosystem approach rather than as a pipeli
- ITIL5-FDN-d3s1: A coach explains the model to a delivery team that expects a single handover from development to operations. T
- ITIL5-FDN-d3s1: An organization sells a downloadable product only, and its board asks whether the lifecycle model is still rel
- ITIL5-FDN-d3s1: A service manager is asked how the lifecycle model relates to the service journey that the organization uses w
- ITIL5-FDN-d3s1: A product director wants the model to be used as a checklist so that every activity is completed in turn for e
- ITIL5-FDN-d3s1: A candidate revising for the exam is asked what the new model contributes that the earlier ITIL 4 service valu
- ITIL5-FDN-d3s1: A candidate is asked which two of the following are activities of the ITIL Product and Service Lifecycle Model
- ITIL5-FDN-d3s2: A product team has gathered market data, spoken to service consumers and found an opportunity that the organiz
- ITIL5-FDN-d3s2: A service owner has a problem the organization has never solved, and the team turns it into a proposed service
- ITIL5-FDN-d3s2: An organization has decided to license a capacity planning tool from a specialist supplier rather than build o
- ITIL5-FDN-d3s2: A development team has produced a working release of the new application, passed it through integration testin
- ITIL5-FDN-d3s2: A new payment platform is going live next month and the team is cutting over traffic, retiring the old system 
- ITIL5-FDN-d3s2: A platform team spends its week monitoring latency, capacity and error rates across the live estate, and pages
- ITIL5-FDN-d3s2: A provider has a fully working platform, and the remaining work is making sure that the consumers who bought i
- ITIL5-FDN-d3s2: A service desk is handling a user's request for a new mailbox, a failed login and a complaint about a slow rep
- ITIL5-FDN-d3s2: A service manager is asked to describe the scope of the design activity in a single sentence for a colleague. 
- ITIL5-FDN-d3s2: A product owner asks what makes the discover activity more than a market research exercise. This item tests a 
- ITIL5-FDN-d3s2: A hardware supplier has to be given access to the operational estate so that it can maintain equipment on site
- ITIL5-FDN-d3s2: A delivery team has a working application but the customer cannot use it yet, because the data, the access and
- ITIL5-FDN-d3s2: An organization has to report on whether the digital product and service it manages are performing reliably. T
- ITIL5-FDN-d3s2: A service manager is asked whether every organization must carry out all eight of the lifecycle activities its
- ITIL5-FDN-d3s2: A product team has designed and built a new onboarding flow, and the operations team now runs it in the live e
- ITIL5-FDN-d3s2: A service owner is asked what would show that the deliver activity is doing its job well. The item is drawn fr
- ITIL5-FDN-d4s1: A service manager is asked to name the five components of the ITIL Value System. The answer is drawn from the 
- ITIL5-FDN-d4s1: A candidate is asked which term the framework uses for the model that in ITIL 4 was known as the service value
- ITIL5-FDN-d4s1: A chief executive asks what governance actually contributes to an organization that already has good operation
- ITIL5-FDN-d4s1: A service manager is asked to explain what makes governance enabling rather than purely controlling. The sylla
- ITIL5-FDN-d4s1: A board wants to know which activities governance performs. The item is drawn from the published ITIL Foundati
- ITIL5-FDN-d4s1: An organization has good practices, good technology and committed staff, but it keeps funding work that has no
- ITIL5-FDN-d4s1: A consultant is asked how the value chain and the management practices differ within the value system. The ans
- ITIL5-FDN-d4s1: A candidate revising for the exam is asked how the value system relates to opportunity and demand. This item t
- ITIL5-FDN-d4s1: A service manager asks which component of the value system makes sure that improvement is part of every activi
- ITIL5-FDN-d4s1: A governance board asks how artificial intelligence is treated in the current framework. The guidance on this 
- ITIL5-FDN-d4s1: A service manager has to explain the value system to a team that has only ever used ITIL 4. The candidate has 
- ITIL5-FDN-d4s1: A product owner is asked which component of the value system decides the order in which the eight activities a
- ITIL5-FDN-d4s1: A service manager is asked which component of the value system supplies the roles, tools and ways of working t
- ITIL5-FDN-d4s1: A candidate is asked which statement correctly describes the relationship between the value system and the fou
- ITIL5-FDN-d4s1: A service owner has to choose between two proposals and asks which component of the value system should settle
- ITIL5-FDN-d4s2: A candidate is asked to list the seven ITIL guiding principles. The item comes from the part of the syllabus t
- ITIL5-FDN-d4s2: A service manager is asked what start where you are means in practice. The question tests the candidate's gras
- ITIL5-FDN-d4s2: A team has designed a large change, but the service owner wants it delivered in small increments with user fee
- ITIL5-FDN-d4s2: A service owner wants to automate a claim process that nobody understands and that frequently sends the wrong 
- ITIL5-FDN-d4s2: A service manager is asked which principle most directly addresses the risk of optimizing one part of the orga
- ITIL5-FDN-d4s2: A service manager is asked whether the guiding principles come with a recommended order of application. This i
- ITIL5-FDN-d4s2: A candidate is asked what the official guidance says about adapting the guiding principles to an organization.
- ITIL5-FDN-d4s2: A service manager wants to explain how two principles combine in a real decision. The candidate has to choose 
- ITIL5-FDN-d4s2: A team has made a lot of progress in one part of the service but other teams cannot see the state of the work.
- ITIL5-FDN-d4s2: A service manager is asked how the guiding principles fit alongside the value system components. This question
- ITIL5-FDN-d4s2: A candidate is asked whether the guiding principles changed between ITIL 4 and ITIL 5. The item is drawn from 
- ITIL5-FDN-d4s2: A service manager is asked to apply a principle to a concrete case: a team wants to replace a slow manual proc
- ITIL5-FDN-d4s2: A service manager is asked which principle best describes a decision to fund the smallest useful improvement f
- ITIL5-FDN-d4s2: A board is told that the organization has adopted three of the seven guiding principles because the other four
- ITIL5-FDN-d4s2: A service owner is asked which statement describes the focus on value principle most accurately. The item is p
- ITIL5-FDN-d4s2: A service manager is asked how the principles support decision-making in an environment the vendor describes a
- ITIL5-FDN-d4s2: A service manager has to match two decisions to the guiding principles behind them. Which TWO pairings are cor
- ITIL5-FDN-d4s3: A service desk has been told that a monitoring system detected an unusual state in the production estate. The 
- ITIL5-FDN-d4s3: A user reports that the payment page is returning an error for some customers. The answer is drawn from the pu
- ITIL5-FDN-d4s3: A service manager has to separate three terms that candidates are often asked to distinguish. The question tes
- ITIL5-FDN-d4s3: A user emails the service desk asking for a report of the licence usage across the estate. This is part of a s
- ITIL5-FDN-d4s3: A release manager has prepared a set of authorized changes and deployed them into the live environment togethe
- ITIL5-FDN-d4s3: A delivery team merges the developers' work into a shared repository every day and checks that the result stil
- ITIL5-FDN-d4s3: A team has automated its pipeline so that any change that passes the automated tests goes straight into produc
- ITIL5-FDN-d4s3: A service owner is asked to explain reliability to a stakeholder who thinks it means the service is popular. T
- ITIL5-FDN-d4s3: An operations team has adopted engineering practices such as error budgets, service level objectives and autom
- ITIL5-FDN-d4s3: A platform team can tell what is happening inside a large distributed system from the telemetry it collects, w
- ITIL5-FDN-d4s3: A candidate is asked for the definition of a disaster in the value chain vocabulary. The answer follows from t
- ITIL5-FDN-d4s3: A service manager is asked how the value chain activities support an organization's operating model and purpos
- ITIL5-FDN-d4s3: A product team has built a simple model of a proposed service so that users can try it before the real thing i
- ITIL5-FDN-d4s3: A candidate is asked what an operating model is in the framework. The candidate has to choose the answer the p
- ITIL5-FDN-d4s3: A service owner asks how the value chain activities are judged once they have been carried out. This question 
- ITIL5-FDN-d4s3: A candidate is asked what the term event means in the value chain vocabulary. The item is drawn from the publi
- ITIL5-FDN-d4s3: A service manager is asked how the value chain vocabulary describes a mistake made by a developer that introdu
- ITIL5-FDN-d4s3: A candidate is asked to separate two pairs of terms from the value chain vocabulary. Which TWO pairings are co
- ITIL5-FDN-d4s4: A candidate is asked how the 34 ITIL management practices are organized in Version 5. The answer is drawn from
- ITIL5-FDN-d4s4: A service manager is asked what a management practice is in the framework. The question tests the candidate's 
- ITIL5-FDN-d4s4: A service owner is asked how the ITIL Practice Guides are structured. This is part of a set of items on manage
- ITIL5-FDN-d4s4: A service manager is asked for the difference between a metric and a critical success factor. The syllabus tre
- ITIL5-FDN-d4s4: A service owner reviews a dashboard of response times and satisfaction scores, and wants to know what has to b
- ITIL5-FDN-d4s4: A service manager is asked which practices belong to the Monitor, Support and Fulfil practice group in the cur
- ITIL5-FDN-d4s4: A service manager is asked what the Continual Improvement Model gives an organization. This item tests a point
- ITIL5-FDN-d4s4: A service owner is asked how the Continual Improvement Model connects senior management to the work of the tea
- ITIL5-FDN-d4s4: A candidate is asked how the management practices support the value system. The guidance on this point is set 
- ITIL5-FDN-d4s4: A service manager asks where the official guidance on the practices can be found. The framework is examined at
- ITIL5-FDN-d4s4: A service owner wants to improve how the organization handles service requests and needs to know what to work 
- ITIL5-FDN-d4s4: A candidate is asked how many ITIL management practices there are in the current framework, and how they have 
- ITIL5-FDN-d4s4: A service manager is asked how the practices fit with the three bundled practice manager modules in the curren
- ITIL5-FDN-d4s4: A service owner asks how the organization should judge whether an improvement has actually held. The candidate
- ITIL5-FDN-d4s4: A candidate is asked what a management practice contributes to value. The answer follows from the framework's 
- ITIL5-FDN-d4s4: A service manager is asked why the framework treats continual improvement as a component of the value system r
- ITIL5-FDN-d4s4: A practice owner is asked how to use the official practice guides to make a change. The guidance on this point
- ITIL5-FDN-d4s4: A service owner is preparing a board paper and wants two statements about practices and improvement that the s
- ITIL5-FDN-d5s1: A service manager is asked for the definition of a value stream. The item comes from the part of the syllabus 
- ITIL5-FDN-d5s1: A team maps the work that takes a customer request through fulfilment to a completed outcome, and the result g
- ITIL5-FDN-d5s1: A product team owns the internal capability that provides pricing data to every team that quotes to customers,
- ITIL5-FDN-d5s1: A delivery manager draws the map of a value stream and finds four days of waiting between two teams that excha
- ITIL5-FDN-d5s1: A candidate is asked which elements a value stream map contains. The item is drawn from the published ITIL Fou
- ITIL5-FDN-d5s1: A service owner asks how value stream mapping and value stream management relate to each other. The candidate 
- ITIL5-FDN-d5s1: A service manager is asked what complexity thinking means in the framework. The answer follows from the framew
- ITIL5-FDN-d5s1: A service manager has mapped a value stream and now wants to act on what the map revealed. The item is part of
- ITIL5-FDN-d5s1: A candidate is asked how value streams relate to the rest of the framework. The guidance on this point is set 
- ITIL5-FDN-d5s1: A service manager is asked what the vendor says the qualification enables candidates to do with value streams.
- ITIL5-FDN-d5s1: A product organization runs a platform that every customer-facing product depends on, and no customer ever buy
- ITIL5-FDN-d5s1: A service manager is asked how a value stream map helps a team that has never worked this way before. The item
- ITIL5-FDN-d5s1: A candidate is asked what the difference is between a value stream and a process. Only one of the answers matc
- ITIL5-FDN-d5s1: A service owner reviews a value stream and finds that two teams each wait three days for a manual approval. Th
- ITIL5-FDN-d5s1: A service manager is asked to place an internal training team on the value stream map. The answer follows from
- ITIL5-FDN-d5s1: A candidate is asked to separate two pairs of value stream terms. Which TWO pairings are correct? (Select two.
- ITIL5-FDN-d6s1: A candidate is asked to define agentic AI for the exam. The item comes from the part of the syllabus that intr
- ITIL5-FDN-d6s1: A service manager is asked how the framework treats generative AI. The question tests the candidate's grasp of
- ITIL5-FDN-d6s1: An organization has run one small AI pilot for a year and no more. A board member asks where it sits on AI mat
- ITIL5-FDN-d6s1: A product owner wants to use AI to find which complaints about the new app repeat most often. The item is draw
- ITIL5-FDN-d6s1: A platform team is using AI to predict which servers are likely to fail so that they can be replaced before us
- ITIL5-FDN-d6s1: A service desk wants AI to answer the routine password reset requests so that the agents can deal with harder 
- ITIL5-FDN-d6s1: A service manager is asked what the vendor means by the framework being AI-native. The answer follows from the
- ITIL5-FDN-d6s1: A candidate is asked how the framework balances the use of AI with the choice of technology. The item is part 
- ITIL5-FDN-d6s1: A development team is using AI to write unit tests alongside the code it produces, and the service owner wants
- ITIL5-FDN-d6s1: A service manager is asked why agentic AI needs more governance than generated content does. This question is 
- ITIL5-FDN-d6s1: A candidate is asked what the framework expects an organization to do with the AI it already uses. Only one of
- ITIL5-FDN-d6s1: A product team wants AI to draft the design options for a new service so that users can react to them. The can
- ITIL5-FDN-d6s1: A service manager is asked what the qualification expects candidates to understand about AI in the product and
- ITIL5-FDN-d6s1: A service owner is preparing a briefing on artificial intelligence for the board. Which TWO statements match t
- ITIL5-FDN-d6s2: A candidate is asked what the ITIL AI Capability Model is used for. The item comes from the part of the syllab
- ITIL5-FDN-d6s2: A service manager is asked how the AI Capability Model and the AI Governance Improvement Model differ. The que
- ITIL5-FDN-d6s2: A board member asks what the framework means by AI governance. This is part of a set of items on AI governance
- ITIL5-FDN-d6s2: A service owner asks who is accountable when an AI tool recommends a change that turns out to be wrong. This i
- ITIL5-FDN-d6s2: A candidate is asked what the framework wants AI initiatives to achieve. The item is part of a set of scenario
- ITIL5-FDN-d6s2: A service manager is asked where AI governance sits in relation to the four dimensions of product and service 
- ITIL5-FDN-d6s2: A candidate revising for the exam is asked what the qualification scheme says about the ITIL AI Governance mod
- ITIL5-FDN-d6s2: A service manager is asked how AI governance connects with the other frameworks the vendor works alongside. Th
- ITIL5-FDN-d6s2: A risk manager asks which of the four areas the AI governance guidance names is about being able to explain ho
- ITIL5-FDN-d6s2: A service manager is asked how the framework treats ethical safeguards in the use of AI. Only one of the answe
- ITIL5-FDN-d6s2: A candidate is asked why the ITIL framework was made AI-native rather than leaving AI to the adoption modules.
- ITIL5-FDN-d6s2: A service owner is asked what a governance review of an AI-enabled service should examine. This item tests a p
- ITIL5-FDN-d6s2: A product manager is asked what the framework expects of the people who work with AI day to day. The item is p
- ITIL5-FDN-d7s1: A service manager is asked what DevOps contributes that the ITIL framework does not, and the answer has to fit
- ITIL5-FDN-d7s1: A product owner is asked how ITIL and DevOps are complementary in the product and service development lifecycl
- ITIL5-FDN-d7s1: A service manager is asked what PRINCE2 contributes to an organization that follows ITIL. This is part of a se
- ITIL5-FDN-d7s1: A candidate is asked why project management matters to ITIL. The item is drawn from the published ITIL Foundat
- ITIL5-FDN-d7s1: A service manager is asked how a PRINCE2 project and the ITIL practices fit together on a change to a live ser
- ITIL5-FDN-d7s1: A candidate is asked which ITIL guiding principles already reflect what DevOps has popularized in the way team
- ITIL5-FDN-d7s1: A candidate is asked what the Foundation level of the qualification expects candidates to know about the indiv
- ITIL5-FDN-d7s1: A service manager is asked how the vendor describes the relationship between ITIL and the other governance and
- ITIL5-FDN-d7s1: A candidate is asked what the framework provides for the different functions in a digital organization. The gu
- ITIL5-FDN-d7s1: A product owner is asked why an organization that already runs DevOps is close to the framework's own way of w
- ITIL5-FDN-d7s1: A candidate is asked what the qualification expects candidates to understand about the integration of the fram
- ITIL5-FDN-d7s1: A service manager is asked how the framework's scope of digital product and service management relates to the 
- ITIL5-FDN-d7s1: A service owner is asked where a PRINCE2 project sits in relation to the ITIL practices for a service change. 
- ITIL5-FDN-d7s1: A candidate is asked how the framework sits alongside DevOps and PRINCE2. Which TWO pairings are correct? (Sel

## What to hand back

The JSON object, exactly as specified above, with 40 questions in
it. Nothing else except the two short lines of self-check at the end.
