# SAP-ACT — SAP Activate Project Manager (C_ACT)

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

- **Exam code:** SAP-ACT
- **Course slug:** sap-act
- **Examining body:** SAP
- **The bank has 215 questions. The floor is 300, so it needs 85 more — this round should bring 40.**

## The published blueprint

- the body publishes no domain list for this examination

## Where the facts come from

- examGuide: https://learning.sap.com/certifications/sap-certified-associate-project-manager-sap-activate-1
- examTopics: null
- sampleQuestions: null

Write questions that fit the blueprint above. If a question needs a fact the blueprint
does not cover, it does not belong in this bank.

## The lessons, and where the questions go

Put every question into one of these lessons using its source key in "k". Spread the
questions across the lessons in proportion to how much of the syllabus each one covers,
and give every lesson at least one.

- SAP-ACT-d1s1 — 1.1 SAP Activate framework, the three pillars, and roadmap content   (domain: Domain 1: Activate methodology and phases; 25 questions already)
- SAP-ACT-d1s2 — 1.2 Methodology structure, the project phases, and the fit-to-standard workshops   (domain: Domain 1: Activate methodology and phases; 22 questions already)
- SAP-ACT-d2s1 — 2.1 Agile and Scrum foundations, agile project fit, and the agile project organisation   (domain: Domain 2: Agile project delivery; 23 questions already)
- SAP-ACT-d2s2 — 2.2 Agile roles, project preparation, and the product backlog   (domain: Domain 2: Agile project delivery; 21 questions already)
- SAP-ACT-d2s3 — 2.3 Release planning, the sprint cycle, and testing and deploy   (domain: Domain 2: Agile project delivery; 20 questions already)
- SAP-ACT-d3s1 — 3.1 SAP Activate workstreams and the project team structure   (domain: Domain 3: Project manager role and governance; 20 questions already)
- SAP-ACT-d3s2 — 3.2 Project manager craft: governance, budget, contracts and delivery discipline   (domain: Domain 3: Project manager role and governance; 20 questions already)
- SAP-ACT-d4s1 — 4.1 Clean Core and the SAP integrated toolchain   (domain: Domain 4: Transition to S/4HANA; 23 questions already)
- SAP-ACT-d4s2 — 4.2 RISE with SAP and the transition paths to SAP S/4HANA   (domain: Domain 4: Transition to S/4HANA; 21 questions already)
- SAP-ACT-d4s3 — 4.3 Selective data transition, workstreams by project type, and support accreditation   (domain: Domain 4: Transition to S/4HANA; 20 questions already)

## The questions already in the bank

Do not write these again. They are cut short so you can see the angle each one takes.

- SAP-ACT-d1s1: You are the project manager for a new SAP S/4HANA implementation and the steering committee asks why the progr
- SAP-ACT-d1s1: Your programme sponsor wants a one-paragraph explanation of what SAP Activate actually is. Which description m
- SAP-ACT-d1s1: A new project manager is confused about where the pre-delivered implementation content actually comes from. Wh
- SAP-ACT-d1s1: Your team must decide where to publish the documented format of SAP Best Practices so that business users can 
- SAP-ACT-d1s1: A customer wants a ready-to-run standard process in the SAP S/4HANA system so key users can execute it straigh
- SAP-ACT-d1s1: The project team is confused because a roadmap shows phases, deliverables, tasks and accelerators at the same 
- SAP-ACT-d1s1: You are setting up a new programme and need to pick the right SAP Activate roadmap before you plan anything. W
- SAP-ACT-d1s1: Your project manager needs an accelerator for the Prepare phase and cannot find the Onboarding Guide that a co
- SAP-ACT-d1s1: Before a fit-to-standard workshop, a business process owner asks what a scope item fact sheet will tell her. W
- SAP-ACT-d1s1: Your customer asks how quickly they will receive the latest enhancements and new features for their SAP Best P
- SAP-ACT-d1s1: A project manager is asked where to look for the latest SAP Activate content updates, implementation roadmaps 
- SAP-ACT-d1s1: A customer has a bespoke process that no SAP Best Practice covers. The implementation partner proposes configu
- SAP-ACT-d1s1: Your team wants to narrow a long SAP Activate roadmap down to the content that matters for a specific cloud pr
- SAP-ACT-d1s1: A programme has adopted SAP Activate and a steering committee member asks how the Total Cost of Implementation
- SAP-ACT-d1s1: Six months after go-live the customer's run cost is under review. The customer is now paying for the run of th
- SAP-ACT-d1s1: A project manager is asked to explain to a sceptical architect what makes SAP Activate 'product agnostic'. The
- SAP-ACT-d1s1: A lead business consultant wants to prepare for fit-to-standard workshops and asks which pre-work she should c
- SAP-ACT-d1s1: A project is running the cloud-specific SAP Activate roadmap and the team wants to see which deliverables each
- SAP-ACT-d1s1: An external consultant joins the team and needs the full set of SAP Activate implementation content before sta
- SAP-ACT-d1s1: A lead consultant is planning a fit-to-standard workshop for a public cloud customer and needs to understand t
- SAP-ACT-d1s1: A sponsor asks why the SAP Activate Methodology is described as modular and agile rather than a fixed sequence
- SAP-ACT-d1s1: An architect is comparing the documentation and configuration formats of SAP Best Practices for a customer's f
- SAP-ACT-d1s1: A project manager is asked to justify the business case for adopting SAP Activate to a board that has run wate
- SAP-ACT-d1s1: A delivery manager wants to know what the team should download and reuse rather than author, and asks which ca
- SAP-ACT-d1s1: A new lead joins a project that has already chosen its roadmap. She asks how the project manager should decide
- SAP-ACT-d1s2: A steering committee member asks which parts of the SAP Activate methodology form the core of the delivery, an
- SAP-ACT-d1s2: You are the project manager and must brief the team on what the Prepare phase is accountable for before the fi
- SAP-ACT-d1s2: Your sponsor asks what the Explore phase is supposed to produce, and you need to answer precisely. The sponsor
- SAP-ACT-d1s2: A business lead asks why the Realize phase closes with a dedicated quality gate before Deploy, and what that g
- SAP-ACT-d1s2: Your cutover lead wants to know exactly what the Deploy phase owns, including the period right after go-live. 
- SAP-ACT-d1s2: A customer is still deciding whether to move to SAP and has not chosen an implementation scenario. Their proje
- SAP-ACT-d1s2: An operations lead joins the project just before go-live and asks what SAP expects during the Run phase, inclu
- SAP-ACT-d1s2: A customer running an on-premise landscape wants to model its post-go-live support one way, and a peer running
- SAP-ACT-d1s2: A workshop facilitator has run five of the six fit-to-standard steps and asks what the sixth step and the ulti
- SAP-ACT-d1s2: Your team is planning the fit-to-standard workshop agenda and you need the seven high-level activities in the 
- SAP-ACT-d1s2: A business sponsor resists a custom development request in a fit-to-standard workshop and asks which principle
- SAP-ACT-d1s2: A consultant proposes a design workshop format in which the business reads a specification of the process rath
- SAP-ACT-d1s2: A project manager is asked why business users must be enabled before the fit-to-standard workshops start, and 
- SAP-ACT-d1s2: A delivery lead proposes running the Explore workshops as sprints so requirements are gathered in short iterat
- SAP-ACT-d1s2: Your Explore phase is delivered as sprints and the team is struggling to keep the backlog at the right level o
- SAP-ACT-d1s2: A customer is a public cloud implementation and the team notices WRICEF items are being logged during the work
- SAP-ACT-d1s2: A project manager is asked to explain the role of the quality gate that closes each SAP Activate phase to a go
- SAP-ACT-d1s2: A customer asks what the Realize phase produces for the business, and the team wants to be precise about the t
- SAP-ACT-d1s2: A cutover manager is preparing the Deploy phase and wants to know which activities belong there. The cutover p
- SAP-ACT-d1s2: An experienced consultant reviews a project plan and notices the plan treats the final preparation for go-live
- SAP-ACT-d1s2: A project sponsor challenges the time-boxing of the fit-to-standard workshops and asks what SAP says the effec
- SAP-ACT-d1s2: A project manager must explain to the customer why SAP Activate insists on a show-and-tell workshop in the sta
- SAP-ACT-d2s1: A sponsor asks whether switching the programme to agile will cut the cost and shorten the schedule. The board 
- SAP-ACT-d2s1: Your team is stuck on a problem that keeps recurring, and a colleague suggests a structured improvement loop. 
- SAP-ACT-d2s1: A developer complains that the team keeps jumping between three different features in the same sprint. The pro
- SAP-ACT-d2s1: A project manager is estimating a SAP implementation and asks which factors the cone of uncertainty is indepen
- SAP-ACT-d2s1: Your board wants the agile business case and asks how agile protects the budget on a fixed price engagement. T
- SAP-ACT-d2s1: A lead asks which Scrum ceremonies the framework prescribes, and which role does not own the feature prioritie
- SAP-ACT-d2s1: A team member asks how the burndown chart should be read and what it is used for during a SAP Activate sprint.
- SAP-ACT-d2s1: A programme with nine Scrum teams needs a mechanism for handling dependencies between them. The dependency has
- SAP-ACT-d2s1: A programme manager is asked what a Scaled Scrum project requires that a single-team Scrum project does not. T
- SAP-ACT-d2s1: A programme is scaling from a pilot to full delivery and the sponsor asks how the teams, workstreams and manag
- SAP-ACT-d2s1: A customer is on a fixed price contract and the board asks how scope will be controlled when requirements chan
- SAP-ACT-d2s1: A project manager must explain to a steering committee why agile suits a project with volatile business and te
- SAP-ACT-d2s1: A customer asks whether the conditions that challenge agile should end the discussion about agile delivery. A 
- SAP-ACT-d2s1: A lead asks how the Lean Triad helps a team diagnose a delivery problem that keeps stalling a sprint. The same
- SAP-ACT-d2s1: A new team member asks about the origin of agile practice and the people behind it. The new joiner wants to un
- SAP-ACT-d2s1: A project manager is asked how agile delivery shows up in the SAP Activate phases themselves, rather than in t
- SAP-ACT-d2s1: A customer asks which application lifecycle tool SAP recommends for a cloud implementation and what it gives t
- SAP-ACT-d2s1: A product owner is planning the first release and asks which team characteristics SAP flags as critical succes
- SAP-ACT-d2s1: A programme is scaling up and the sponsor asks how to keep the Agile principles intact as more teams join. The
- SAP-ACT-d2s1: A team lead is asked to justify a cross-functional team for the SAP configuration work. The team has business 
- SAP-ACT-d2s1: A business analyst asks how the SAP Activate Community can support a mixed portfolio of on-premise and cloud c
- SAP-ACT-d2s1: A new agile programme is starting and the team asks which activities belong to the Explore phase in an SAP S/4
- SAP-ACT-d2s1: A project director asks how SAP Activate keeps the agile commitment real without losing delivery discipline. T
- SAP-ACT-d2s2: A board member asks why the project manager, the product owner and the development team all need to be involve
- SAP-ACT-d2s2: A Scrum team is blocked by a dependency that nobody will resolve and the sprint is slipping. The dependency is
- SAP-ACT-d2s2: A newly formed Scrum team is ten people, and the lead asks what SAP says about team size and the number of pro
- SAP-ACT-d2s2: A product owner for the finance process is overloaded and the backlog is not being prioritised. The backlog is
- SAP-ACT-d2s2: A team lead describes the product backlog to a new stakeholder and wants the definition to be right. A new sta
- SAP-ACT-d2s2: A product owner has a backlog where the top items are detailed and the lower ones are coarse. A team member as
- SAP-ACT-d2s2: A consultant is asked to show the SAP Activate Community that agile delivery and documentation can coexist. Wh
- SAP-ACT-d2s2: A team writes user stories and keeps producing ones that begin with 'As a user I want...'. A reviewer asks wha
- SAP-ACT-d2s2: A product owner is choosing how to prioritise the initial backlog and asks which dimensions SAP expects the te
- SAP-ACT-d2s2: A delivery manager wants to explain to the business why a user story map is built from the business process ma
- SAP-ACT-d2s2: A team defines 'done' differently in every sprint, and arguments follow each review. Arguments at the sprint r
- SAP-ACT-d2s2: A tester asks what the definition of ready actually signifies for a user story, because two colleagues read it
- SAP-ACT-d2s2: A project manager is asked why the team must reserve capacity to move user stories from draft into the ready s
- SAP-ACT-d2s2: Your team is preparing the project and must set up the environment for the fit-to-standard workshops. The work
- SAP-ACT-d2s2: A project office standardises documentation across a mixed landscape of cloud and on-premise customers. The pr
- SAP-ACT-d2s2: A cloud customer stores large Word and Excel deliverables and has hit the 8 GB storage limit in SAP Cloud ALM.
- SAP-ACT-d2s2: A governance lead wants to describe what a SAP Activate quality gate actually is to an executive audience. The
- SAP-ACT-d2s2: A project manager is asked which outcomes the quality gate is meant to produce, and the board wants the purpos
- SAP-ACT-d2s2: A team lead explains the Scrum team tasks to a new consultant and asks which task belongs to the team in an SA
- SAP-ACT-d2s2: A sponsor asks how the backlog and the sprint backlog relate, since two teams describe them differently. The t
- SAP-ACT-d2s2: A release manager asks how a release is defined in the agile context, because the term is used loosely in her 
- SAP-ACT-d2s3: A sponsor asks what a release actually guarantees in a SAP Activate agile project, because the business has be
- SAP-ACT-d2s3: A team must prioritise a set of high-level requirements before they are split into user stories, and two items
- SAP-ACT-d2s3: Two Scrum teams estimate their work in story points and one team's numbers keep being compared with the other'
- SAP-ACT-d2s3: A delivery manager asks what a reasonable starting commitment is for a team whose real availability is lower t
- SAP-ACT-d2s3: A new team is about to run its first sprint and the board asks what Sprint 0 is for, since it does not produce
- SAP-ACT-d2s3: A product owner asks to add a newly requested feature to the sprint that is already running, because the custo
- SAP-ACT-d2s3: A board member asks how a user story should be classified on the Scrum board at a given moment, so the release
- SAP-ACT-d2s3: A programme manager must brief the product owners on what they owe the sprint planning meeting in a scaled env
- SAP-ACT-d2s3: A large programme has one epics split across three Scrum teams and another epics that only one team can build.
- SAP-ACT-d2s3: A programme has released its first plan and two sprints later the estimates have proven wrong. The steering co
- SAP-ACT-d2s3: A project manager asks how the team should treat the dependencies that arise between Scrum teams in a scaled p
- SAP-ACT-d2s3: A tester points out that the team is running unit tests only in the last sprint of the release. The defects ar
- SAP-ACT-d2s3: A test lead is asked to describe the test cycle that the test strategy must cover, and wants to check the list
- SAP-ACT-d2s3: A business process owner asks why the final business acceptance testing near the end of Realize is not the sam
- SAP-ACT-d2s3: A project manager is asked when the test strategy is produced and who must be staffed by then. The project is 
- SAP-ACT-d2s3: A cutover manager asks what the dress rehearsal is for and what must happen to the risks it uncovers before go
- SAP-ACT-d2s3: A release manager wants a single view of whether the features in scope are ready to ship, including where thei
- SAP-ACT-d2s3: A delivery lead asks how the Deploy phase workload is organised, given the number of cutover task types. There
- SAP-ACT-d2s3: A programme has a technical enabler in the backlog that the business has not asked for but that another team d
- SAP-ACT-d2s3: A customer has a public cloud project and the product owner wonders how many WRICEF developments the backlog s
- SAP-ACT-d3s1: A project manager is asked which SAP Activate workstream owns the data cleansing and data lifecycle work that 
- SAP-ACT-d3s1: A customer is running a system conversion of SAP ECC to SAP S/4HANA and asks why the customer enablement works
- SAP-ACT-d3s1: A project sponsor wants to know what the Executive Board does in the SAP Activate governance model, as opposed
- SAP-ACT-d3s1: Two projects in the same programme are about to create conflicting master data and overlapping interfaces, and
- SAP-ACT-d3s1: A project manager must staff the testing workstream and is unsure which roles belong to the implementation par
- SAP-ACT-d3s1: A customer's IT organisation has never run an integrated ERP and asks what enablement SAP recommends for the c
- SAP-ACT-d3s1: A customer's business project staff need to work efficiently in the workshops and the training lead asks what 
- SAP-ACT-d3s1: A customer has asked for a different enablement approach for a region with a specific legal requirement. The c
- SAP-ACT-d3s1: A programme is running across thirty countries and the extensions are being built by two teams, one focused on
- SAP-ACT-d3s1: A project manager is asked which topics the project management workstream covers, and needs to describe its re
- SAP-ACT-d3s1: A project director asks what the project management workstream is aligned with, so that the governance approac
- SAP-ACT-d3s1: A project manager needs to explain to the customer why one workstream covers training and organisational chang
- SAP-ACT-d3s1: A customer is a pure cloud shop and the project manager wants the recommended ALM platform for implementation 
- SAP-ACT-d3s1: A project manager is asked which capability in SAP Solution Manager Focused Build makes it relevant to a large
- SAP-ACT-d3s1: A developer needs to know which Fiori apps a customer can install and which security roles they carry. The cus
- SAP-ACT-d3s1: A project manager is asked to distinguish the two SAP Activate workstreams that both carry business change act
- SAP-ACT-d3s1: A customer wants a dedicated role to own the data across the project, and the analytics lead also asks who def
- SAP-ACT-d3s1: A governance reviewer asks what the Steering Committee must do with a change request that exceeds the authorit
- SAP-ACT-d3s1: A project manager is asked which role leads the definition of the analytics target architecture and governance
- SAP-ACT-d3s1: A customer runs a hybrid landscape and the project manager must pick the governance mechanism for interfaces t
- SAP-ACT-d3s2: A customer insists that the programme governance runs exactly as their internal governance already works, and 
- SAP-ACT-d3s2: A product owner asks who decides how the available budget is split across the requirements, including a change
- SAP-ACT-d3s2: A customer wants the go-live date to hold, and the steering committee asks what the trade-off is between a pas
- SAP-ACT-d3s2: A project director is choosing a contract model and the customer is worried about change. The project runs for
- SAP-ACT-d3s2: A customer wants a contract that pays the implementation partner for achieving the business goals rather than 
- SAP-ACT-d3s2: A programme manager must scope the first release of a multi-country rollout and asks what has to be considered
- SAP-ACT-d3s2: A project manager is asked why the large programme in the SAP agile case study organised its sprints into wave
- SAP-ACT-d3s2: A programme manager asks what the Foundation phase contributed in the large agile case study, since it is not 
- SAP-ACT-d3s2: A programme is rolling out to many countries and the project lead asks how the backlog should be designed in t
- SAP-ACT-d3s2: A customer asks which factors secured the success of the large agile SAP programme, and the project manager li
- SAP-ACT-d3s2: A project manager asks which organisational feature kept the agile teams and the non-agile workstreams in step
- SAP-ACT-d3s2: A project manager is asked how a business expert from the customer side contributed to the delivery quality on
- SAP-ACT-d3s2: A customer has a big-bang programme in mind and the project manager must make the case for agile. The customer
- SAP-ACT-d3s2: A customer asks how the two customisation approaches differ, since their analyst wants to build everything in 
- SAP-ACT-d3s2: An operations lead joins the programme as it goes live and asks what SAP expects from the Run phase work packa
- SAP-ACT-d3s2: A quality reviewer asks what a project quality gate is and what it is not, so the customer sets the right expe
- SAP-ACT-d3s2: A project manager wants to make the business value of the first release tangible to a sceptical board. The boa
- SAP-ACT-d3s2: A programme manager asks how the release content is protected when a mid-project change arrives. A mid-project
- SAP-ACT-d3s2: A customer runs many agencies and asks which countries should go live in the first release. The customer canno
- SAP-ACT-d3s2: A customer running a two-year programme wants the freedom to bring in a different implementation partner for e
- SAP-ACT-d4s1: A customer has spent years extending its ERP and the project manager must justify the clean core approach to t
- SAP-ACT-d4s1: A project manager is asked to name the dimensions that the clean core concept spans. The steering committee wa
- SAP-ACT-d4s1: A lead integrator asks how the project keeps its integration landscape clean. The customer has forty interface
- SAP-ACT-d4s1: A project manager is asked what the data dimension of clean core demands of the project team. The data managem
- SAP-ACT-d4s1: A customer is running a cloud ERP transformation and the sponsor asks the three questions the project must ans
- SAP-ACT-d4s1: A project manager must pick the right tool for a job and asks which tool SAP uses for enterprise architecture 
- SAP-ACT-d4s1: A project manager wants to understand which system owns which data in the harmonized meta model. The data stew
- SAP-ACT-d4s1: A project manager wants to know how the application and process landscape gets connected across the toolchain.
- SAP-ACT-d4s1: A project manager is asked how the process hierarchy reaches the teams that do the testing. The test team has 
- SAP-ACT-d4s1: A project manager is asked which toolchain tools are technically integrated today and which are only used toge
- SAP-ACT-d4s1: A project manager is planning the Prepare phase and asks how the programme structure should be built in SAP Le
- SAP-ACT-d4s1: A project manager is asked which tool acts as the system of record for the project timeline, the phases and th
- SAP-ACT-d4s1: A governance lead asks where the programme milestones should be maintained, given that both SAP LeanIX and SAP
- SAP-ACT-d4s1: A project manager is choosing a pilot for a global rollout and needs to validate the global template before th
- SAP-ACT-d4s1: A test lead wants to automate the regression suite and asks which tool holds the manual test cases and where t
- SAP-ACT-d4s1: A project manager is asked which tool delivers in-app guidance and digital adoption analysis to lift user adop
- SAP-ACT-d4s1: A customer has gone live and the sponsor wants to know how the toolchain proves that the business is running t
- SAP-ACT-d4s1: A project manager must justify the cost of the integrated toolchain to a sponsor who expects it to be a licenc
- SAP-ACT-d4s1: A project manager is choosing between the value-driven and the plan-driven approaches for the release. The rel
- SAP-ACT-d4s1: A project manager is asked which three transformation path options SAP names for moving an existing estate to 
- SAP-ACT-d4s1: A business sponsor asks why the project is being run as a business initiative rather than an IT project. The b
- SAP-ACT-d4s1: A project manager is asked which key design principles SAP gives for SAP S/4HANA, as the basis of the transfor
- SAP-ACT-d4s1: A project manager is asked to distinguish what SAP Cloud ERP brings for a customer compared with an on-premise
- SAP-ACT-d4s2: A sponsor asks how RISE with SAP differs from the upgrade projects her organisation has run before, and the pr
- SAP-ACT-d4s2: A customer moving to the cloud asks what RISE with SAP actually helps them do. The programme is moving the cus
- SAP-ACT-d4s2: A partner principal asks how SAP positions itself against its own service partner community in a RISE deal. Th
- SAP-ACT-d4s2: A customer with a heavily customised SAP ERP estate asks why the private cloud is being recommended over publi
- SAP-ACT-d4s2: A customer understands the deployment terms but asks what multi-tenancy actually means in the public cloud opt
- SAP-ACT-d4s2: A public cloud customer's architect asks how customisations stay safe across future releases. The customer has
- SAP-ACT-d4s2: A cloud project manager must explain which tool provisions the S/4HANA Cloud systems and carries the configura
- SAP-ACT-d4s2: A customer asks what the starter system contains and why it matters for the fit-to-standard workshops. The bus
- SAP-ACT-d4s2: A project manager is asked what the quality system is used for once the solution is live. The live system is s
- SAP-ACT-d4s2: A delivery lead is concerned that testing in the quality system will not reflect production. A defect found in
- SAP-ACT-d4s2: A project manager asks what the guided workflow tasks in Central Business Configuration are for. The team is r
- SAP-ACT-d4s2: A customer already ran a Digital Discovery Assessment and asks how to avoid re-keying the scope. The scope was
- SAP-ACT-d4s2: A customer running SAP ECC asks what a system conversion actually retains. The customer is planning the conver
- SAP-ACT-d4s2: A project manager must sequence the conversion of a customer landscape and asks for the five primary steps. Th
- SAP-ACT-d4s2: A conversion lead asks which tool carries the database migration, the software update and the data conversion 
- SAP-ACT-d4s2: A project manager is told the customer wants to move to a new data centre at the same time as the conversion. 
- SAP-ACT-d4s2: A conversion project manager asks what the first system to convert is, and what a failed check tells the team.
- SAP-ACT-d4s2: A business sponsor asks how a system conversion differs from a new implementation in the way it reaches the bu
- SAP-ACT-d4s2: A project manager must explain to the business why a conversion can leave process improvement on the table. Th
- SAP-ACT-d4s2: A conversion lead asks what the simplification items are and needs an example for the steering committee. The 
- SAP-ACT-d4s2: A customer asks what the SAP readiness check delivers for an SAP S/4HANA conversion decision. The customer is 
- SAP-ACT-d4s3: A customer wants to redesign most of its processes but keep a handful of valuable customisations from its SAP 
- SAP-ACT-d4s3: A project manager must confirm which selective data transition approach suits a customer that is reusing most 
- SAP-ACT-d4s3: A customer asks which categories of scope the SAP Landscape Transformation tool can carry across in a selectiv
- SAP-ACT-d4s3: A project manager is asked which business scenarios the roadmap that combines several SAP products in one clou
- SAP-ACT-d4s3: A customer has just gone live and the business raises a question about how the solution should be configured. 
- SAP-ACT-d4s3: A project team member needs to raise a case with SAP and asks which application is the entry point. A defect h
- SAP-ACT-d4s3: A support analyst needs a diagnostic tool to analyse a kernel issue in a customer system. The customer runs a 
- SAP-ACT-d4s3: An operations manager wants to know what a learning journey on support accreditation gives a project member. T
- SAP-ACT-d4s3: A customer is planning an upgrade of SAP S/4HANA Cloud, public edition and the project manager asks why the up
- SAP-ACT-d4s3: A release manager is asked which task in the upgrade roadmap of SAP S/4HANA Cloud, public edition is critical,
- SAP-ACT-d4s3: A project manager plans an upgrade for a customer already live with SAP S/4HANA Cloud, public edition who has 
- SAP-ACT-d4s3: A customer with a heavily customised SAP ECC system is planning a conversion, and the project manager must pla
- SAP-ACT-d4s3: A customer is converting a 25-year-old SAP R/3 estate and the project manager must explain why the custom code
- SAP-ACT-d4s3: A customer must choose between a conversion and a new implementation and the board asks what the SAP readiness
- SAP-ACT-d4s3: A customer asks how the strategic advisory service for analytics is scoped. The customer has bought the adviso
- SAP-ACT-d4s3: A project manager is asked why the customer engagement services differ between cloud and on-premise implementa
- SAP-ACT-d4s3: A project manager is planning a selective data transition after a divestiture and asks what SAP Landscape Tran
- SAP-ACT-d4s3: A customer asks how SAP Landscape Transformation protects the target system during a migration. The data owner
- SAP-ACT-d4s3: An operations lead wants to know which SAP teams staff the Customer Interaction Center and what it covers. The
- SAP-ACT-d4s3: A team member wants to know what SAP for Me lets a customer do in one place. A new support analyst has joined 

## What to hand back

The JSON object, exactly as specified above, with 40 questions in
it. Nothing else except the two short lines of self-check at the end.
