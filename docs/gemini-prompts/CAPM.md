# CAPM — Certified Associate in Project Management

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

- **Exam code:** CAPM
- **Course slug:** pmi-certified-associate-project-management
- **Examining body:** PMI
- **The bank has 150 questions. The floor is 300, so it needs 150 more — this round should bring 40.**

## The published blueprint

Fundamentals and Core Concepts (36%)
Predictive Plan-Based Approaches (17%)
Agile Frameworks (20%)
Business Analysis (27%)

## Where the facts come from

- the examination page: https://www.pmi.org/certifications/certified-associate-capm

Write questions that fit the blueprint above. If a question needs a fact the blueprint
does not cover, it does not belong in this bank.

## The lessons, and where the questions go

Put every question into one of these lessons using its source key in "k". Spread the
questions across the lessons in proportion to how much of the syllabus each one covers,
and give every lesson at least one.

- CAPM-d1s1 — 1.1 Project life cycles, approaches and the language of risk   (domain: Fundamentals and Core Concepts; 14 questions already)
- CAPM-d1s2 — 1.2 Plan the work and use the registers   (domain: Fundamentals and Core Concepts; 13 questions already)
- CAPM-d1s3 — 1.3 Roles, ethics, emotional intelligence and problem-solving tools   (domain: Fundamentals and Core Concepts; 13 questions already)
- CAPM-d1s4 — 1.4 Execute the planned strategies and understand the lifecycle   (domain: Fundamentals and Core Concepts; 14 questions already)
- CAPM-d2s1 — 2.1 When a plan-based approach suits the work   (domain: Predictive Plan-Based Approaches; 9 questions already)
- CAPM-d2s2 — 2.2 Schedule, critical path, WBS and work packages   (domain: Predictive Plan-Based Approaches; 8 questions already)
- CAPM-d2s3 — 2.3 Document the artefacts and read the variances   (domain: Predictive Plan-Based Approaches; 9 questions already)
- CAPM-d3s1 — 3.1 When an adaptive approach suits the work   (domain: Agile Frameworks; 10 questions already)
- CAPM-d3s2 — 3.2 Plan the iterations, the backlog and the tracking   (domain: Agile Frameworks; 10 questions already)
- CAPM-d3s3 — 3.3 The adaptive frameworks and managing the tasks   (domain: Agile Frameworks; 10 questions already)
- CAPM-d4s1 — 4.1 Business analysis roles and the stakeholders   (domain: Business Analysis; 10 questions already)
- CAPM-d4s2 — 4.2 Communicate with stakeholders and gather the requirements   (domain: Business Analysis; 10 questions already)
- CAPM-d4s3 — 4.3 Requirements artefacts and the analyst's role in each approach   (domain: Business Analysis; 10 questions already)
- CAPM-d4s4 — 4.4 Roadmaps, methods and readiness for delivery   (domain: Business Analysis; 10 questions already)

## The questions already in the bank

Do not write these again. They are cut short so you can see the angle each one takes.

- CAPM-d1s1: You are a team member on a project, and another department has asked you to do work that is not in the project
- CAPM-d1s1: The plan for your project states that the new reporting tool will be available by March, and nobody has confir
- CAPM-d1s1: You are asked to explain the difference between a project and a programme to a new colleague. Which statement 
- CAPM-d1s1: You are working on a project that replaces three separate reporting processes with one shared platform, and co
- CAPM-d1s1: A colleague on your project is asked to accept a supplier's invoice that does not match the agreed work. Which
- CAPM-d1s1: Your project has a fixed launch date in November that cannot move. The delivery team is treating the date as s
- CAPM-d1s1: You have joined a project that delivers work in two-week cycles, and the plan changes after every cycle. How w
- CAPM-d1s1: Which two statements are correct about how a project differs from operations? Select two answers. You are expl
- CAPM-d1s1: You are on a project that is part of a programme of four related projects. Your project's work depends on anot
- CAPM-d1s1: Your project is two years into a three-year transformation and the work has settled into a repeating monthly c
- CAPM-d1s1: You are asked to review a project's scope and point out what is missing. Which two things should you check fir
- CAPM-d1s1: You are asked to explain the difference between a risk and an issue to a new team member. Which statement is c
- CAPM-d1s1: Your project uses a predictive approach for the infrastructure and an adaptive approach for the user interface
- CAPM-d1s1: A colleague asks you what the term project actually means, because they think it is just a piece of work. What
- CAPM-d1s2: You are a team member on a project, and you have been asked to estimate how much of the work can be done in ea
- CAPM-d1s2: Your project plan has a line for the regulatory submission on 14 November, and a colleague asks whether the te
- CAPM-d1s2: You are asked to add an entry to your project's risk register about a supplier that may not deliver on time. W
- CAPM-d1s2: You have joined a project that delivers a new mobile banking app and the programme also produces a customer-fa
- CAPM-d1s2: Your project is finishing, and the operations team says they cannot take the service over because nobody has t
- CAPM-d1s2: Which two things does PMI's CAPM outline ask you to be able to use in a given situation? Select two answers. Y
- CAPM-d1s2: Your project manager asks you to describe why the cost plan matters to the team. Which answer is the most comp
- CAPM-d1s2: You are asked to record a stakeholder in the register, and you do not know what the person expects from the pr
- CAPM-d1s2: Your project has a fixed budget and a scope that the sponsor has signed off. The team has just added a small f
- CAPM-d1s2: You are preparing a handover pack for the operations team at the end of the Keld project. Which item belongs i
- CAPM-d1s2: A colleague tells you that a project milestone on the Ardvale plan has been given a three-day duration by the 
- CAPM-d1s2: You are asked to explain what a milestone is to a new team member. Which example is a milestone? You are expla
- CAPM-d1s2: You are a team member on the Wickersley project, and the project manager asks you to explain to a new colleagu
- CAPM-d1s3: You are a team member on a project, and the sponsor asks you to approve a piece of work that your project mana
- CAPM-d1s3: Your project manager asks you to help decide which of three features the team should build first, and the meet
- CAPM-d1s3: You are asked to explain the difference between leadership and management to a new colleague. Which statement 
- CAPM-d1s3: A stakeholder on your project has stopped speaking in meetings since a decision was taken without her, and nob
- CAPM-d1s3: Your project team has been invited to a three-hour meeting to go through the weekly status report, which every
- CAPM-d1s3: You are facilitating a brainstorming session on the problems with the customer onboarding form. Which approach
- CAPM-d1s3: Which two situations call for a focus group rather than a decision meeting? Select two answers. You are revisi
- CAPM-d1s3: You are asked to explain to the team how a team member contributes to the project manager's role as a listener
- CAPM-d1s3: Your project manager has asked you to chair a workshop that decides the priority order of the backlog. What do
- CAPM-d1s3: Your project team is part way through a sprint, and a team member asks you to help them understand what a stan
- CAPM-d1s3: A developer on your project is capable but has never run a customer demo, and the project manager is away for 
- CAPM-d1s3: Your team needs two weeks of a data engineer's time from another department, and that department is busy with 
- CAPM-d1s3: You notice that a colleague has claimed hours on the timesheet for work they did on a previous project. The am
- CAPM-d1s4: You are covering for the project manager on the Tarnhelm project, and a team member asks how often the status 
- CAPM-d1s4: Your project has a planned risk strategy, and a team member raises a concern in the standup that the plan does
- CAPM-d1s4: You are asked to explain benefit planning to a colleague who has joined the business analysis team. Which stat
- CAPM-d1s4: Your project is in the execution phase and you notice that the plan assumes the team is testing on a particula
- CAPM-d1s4: You are asked to name the phases of a project life cycle. Which sequence does PMI's material describe? You are
- CAPM-d1s4: Your project has a benefit of a 30% reduction in case handling time, and the change goes live in six weeks. Wh
- CAPM-d1s4: Which two items sit under the CAPM task on following and executing planned strategies? Select two answers that
- CAPM-d1s4: You are a team member on the Aveline project, and you have been asked to update the team's tracking sheet with
- CAPM-d1s4: Your project sponsor asks you, a team member, to explain the business case for the project during a review mee
- CAPM-d1s4: You are asked to describe what project initiation produces, on a project you have just joined. Which answer is
- CAPM-d1s4: Your project team has been asked to record the benefits that the project will deliver, and the project manager
- CAPM-d1s4: You are a team member on the plan-based Ingleby project, and the project manager has asked you to confirm that
- CAPM-d1s4: Your project is delivering a benefit of shorter case handling, and the project manager has asked you what has 
- CAPM-d1s4: You are a team member on the plan-based Marbury project, and you have noticed that the team is tracking progre
- CAPM-d2s1: You are a team member on a project that replaces cabling in eleven council buildings, and the sponsor asks whe
- CAPM-d2s1: Your project team is spread across three sites, and the project manager asks what a plan-based approach has to
- CAPM-d2s1: You are asked which activity belongs in the planning process group of a plan-based project. Which answer is co
- CAPM-d2s1: Your project runs in a matrix, and two of the engineers your plan needs are committed elsewhere until December
- CAPM-d2s1: You are asked to explain the difference between a plan and a baseline to a new colleague. Which statement is c
- CAPM-d2s1: Which two items sit under the CAPM task on when a plan-based approach is appropriate? Select two answers that 
- CAPM-d2s1: You are a team member on the plan-based Halstead project, and the project manager asks which of these is a pro
- CAPM-d2s1: You are asked to name the process groups a plan-based project moves through. Which sequence is correct? You ar
- CAPM-d2s1: Your project manager asks you to describe what a plan-based project does in the monitoring and controlling pro
- CAPM-d2s2: You are a team member on the plan-based Brackwell project, and the project manager asks which activities on th
- CAPM-d2s2: Your plan-based project was due to finish a task on 12 June and it actually finished on 19 June. The task was 
- CAPM-d2s2: You are asked to explain the work breakdown structure to a new joiner on the plan-based Dalby project. Which d
- CAPM-d2s2: On the plan-based Colne project, the scope is broken down to a work package on the data reconciliation, and in
- CAPM-d2s2: You are working on the plan-based Ilsington project, and a colleague asks what the difference is between revie
- CAPM-d2s2: Your project manager asks you to check the integration management plan on the plan-based Wexham project. What 
- CAPM-d2s2: Two engineers on the plan-based Ashby project estimated the same reconciliation task at four and twelve days. 
- CAPM-d2s2: Which two items sit under the CAPM task on the project management plan schedule? Select two answers that the o
- CAPM-d2s3: Your plan-based Draycott project has a budget of 400,000 for the year, and by the end of July the team has spe
- CAPM-d2s3: On the plan-based Eynsham project, the reporting release was planned for 31 July and was actually finished on 
- CAPM-d2s3: You are a team member on the plan-based Marlow project, and you have found a cost variance of 9,000 over. What
- CAPM-d2s3: You are asked to name the artefacts a plan-based project uses to control itself. Which two are the right answe
- CAPM-d2s3: Your project is plan-based, and you are asked to prepare the monthly status information for the governance pac
- CAPM-d2s3: You are asked to explain the difference between a baseline and a status report to a colleague. Which statement
- CAPM-d2s3: You are a team member on the plan-based Tolsey project, and the change control board has approved a change tha
- CAPM-d2s3: Which two enablers sit under the CAPM task on documenting the controls of a plan-based project? Select two ans
- CAPM-d2s3: Your project is plan-based, and the project manager has asked you to record the artefacts the project uses to 
- CAPM-d3s1: Your project has a fixed scope that a regulator must approve, and a customer-facing feature set nobody can spe
- CAPM-d3s1: You are a team member on the Ainsworth project, and a colleague says an adaptive approach always beats a plan-
- CAPM-d3s1: Your organisation's customer acceptance process requires a complete, signed-off deliverable before it can be a
- CAPM-d3s1: You are asked to explain the difference between an incremental project and an adaptive one to a colleague. Whi
- CAPM-d3s1: Your organisation runs in a matrix, and the team on the adaptive Brookvale project has nobody telling it what 
- CAPM-d3s1: Your project manager asks you to list the factors in your organisation that would hinder an adaptive approach.
- CAPM-d3s1: You are a team member on the adaptive Carrowby project, and you have been asked to describe a con of the appro
- CAPM-d3s1: You are a team member on the Halstead service, and the framework your team uses has to be identified from how 
- CAPM-d3s1: Your adaptive team is entirely remote, in four different countries. What should the team do to keep the approa
- CAPM-d3s1: You are asked to compare an adaptive project with a plan-based one on a specific project. Which pair of statem
- CAPM-d3s2: Your adaptive Denholm team has a work breakdown structure with four deliverables and thirty-one work packages,
- CAPM-d3s2: Your team has three weeks of capacity and an ordered backlog of forty items, and the product owner has just re
- CAPM-d3s2: The sponsor asks why your adaptive project cannot be reported the same way as a plan-based one, with a varianc
- CAPM-d3s2: Your adaptive team has just finished its first cycle, and the release forecast it gave the sponsor last month 
- CAPM-d3s2: Your team has a velocity of twenty-two points a cycle and the product owner has asked what the team can promis
- CAPM-d3s2: Your adaptive team is halfway through its cycle and the burndown shows the work will not be finished by the en
- CAPM-d3s2: Which two enablers sit under the CAPM task on planning project iterations? Select two answers that the outline
- CAPM-d3s2: You are a team member on the adaptive Fairhurst project, and the product owner has asked why an item that was 
- CAPM-d3s2: Your adaptive team has a definition of done, and a backlog item on the list has never been properly understood
- CAPM-d3s2: You are asked to explain the difference between a plan-based project and an adaptive one in terms of how the s
- CAPM-d3s3: Your team manages work with a board, limits on how many items sit in each state, and flow metrics, and it has 
- CAPM-d3s3: You are asked to describe what makes Extreme Programming different from Scrum on a project. Which answer is co
- CAPM-d3s3: Your programme has four teams delivering one product on a fixed release date, and one product owner holds the 
- CAPM-d3s3: Your agile team has a backlog item described only as improve the reporting, and it has been on the list since 
- CAPM-d3s3: Your Scrum team has argued for two cycles about the order of the backlog. The product owner is on leave. What 
- CAPM-d3s3: You are asked to list the components of an adaptive plan in Scrum. Which set is correct? You are revising your
- CAPM-d3s3: Which two enablers sit under the CAPM task on preparing and executing task management steps? Select two answer
- CAPM-d3s3: You are a team member on the Haversham programme, and the project manager asks which artefacts an adaptive pro
- CAPM-d3s3: You are asked which artefacts belong to a plan-based project rather than an adaptive one. Which two of the fol
- CAPM-d3s3: You are asked to explain the role of the sprint goal to a new team member. Which statement is correct? You are
- CAPM-d4s1: You are a business analyst on the Fenwick claims project, and you need the requirements signed off. Which pers
- CAPM-d4s1: A stakeholder on your project asks for a report. Which two actions follow from identifying them properly? Sele
- CAPM-d4s1: You are asked to explain the difference between a process owner and a process manager to a new colleague. Whic
- CAPM-d4s1: Your business analyst team has been given a list of 400 requirements from a customer. The customer is outside 
- CAPM-d4s1: You are a business analyst, and a stakeholder has asked for a change to a requirement two weeks before the bui
- CAPM-d4s1: Your organisation has appointed a product manager for the customer portal. The delivery team asks who will dec
- CAPM-d4s1: You are asked which two statements describe the business analyst's own role on a project. Select two answers t
- CAPM-d4s1: A process manager on your project has told you that the process works well today and that the new system shoul
- CAPM-d4s1: You are a business analyst on the Ingleby project, and you have been asked to produce a stakeholder list for t
- CAPM-d4s1: You are asked to explain why a business analyst needs to understand the internal and external stakeholder role
- CAPM-d4s2: You are a business analyst on the Norbury replacement project, and you need to know what a regulator requires 
- CAPM-d4s2: Your project has a feature team, an epic owner and a product owner, and the feature team has just heard about 
- CAPM-d4s2: You are asked to recommend how to tell a group of sixty regional managers that a new reporting requirement wil
- CAPM-d4s2: You are a business analyst, and the project manager asks what the requirements traceability matrix is for. Whi
- CAPM-d4s2: Your project needs to know what customers actually want to be told, and the customer service desks believe the
- CAPM-d4s2: You have written a requirement that says the system must be fast. What should you do to make it usable? The pr
- CAPM-d4s2: Which two statements about gathering requirements are correct? Select two answers that the outline supports. Y
- CAPM-d4s2: Your product backlog and the requirements traceability matrix both mention the same thirty requirements. What 
- CAPM-d4s2: You are asked which two communication tools suit a stakeholder who needs to be persuaded of a decision. Select
- CAPM-d4s2: You are on a project and the business analyst has asked you to help set up a traceability matrix. What should 
- CAPM-d4s3: You are a business analyst on the Cadence payment project, and the requirements include a regulatory submissio
- CAPM-d4s3: You are asked to explain where the business analyst sits in a plan-based project. Which statement is correct? 
- CAPM-d4s3: Your adaptive team's business analyst has written a full 90-page requirements specification for the new portal
- CAPM-d4s3: Your colleague asks why an adaptive project needs a traceability matrix at all, when the backlog already recor
- CAPM-d4s3: Your project is plan-based and the delivery team has just asked the analyst to clarify three requirements in t
- CAPM-d4s3: Which two statements about the role of the business analyst in an adaptive project are correct? Select two ans
- CAPM-d4s3: You are asked to describe how the communication between the analyst and the delivery team differs in the two a
- CAPM-d4s3: Your adaptive team's backlog contains a story the product owner wants to take on next cycle, but nobody knows 
- CAPM-d4s3: You are asked which artefacts belong to a plan-based project rather than an adaptive one. Which set is correct
- CAPM-d4s3: Your project is plan-based, and the delivery team has started work on a requirement the analyst has never trac
- CAPM-d4s4: Your product manager has asked you to help cut the next two releases for the Ravensworth product. What should 
- CAPM-d4s4: You are asked to explain what a product roadmap is. Which statement is correct? You are revising your notes th
- CAPM-d4s4: Your team delivers an adaptive product, and you notice that the business analysis work has almost stopped sinc
- CAPM-d4s4: You are a business analyst, and you have written an acceptance criterion for a requirement. Which version is u
- CAPM-d4s4: Your project is two weeks from a go-live and the traceability matrix shows two agreed requirements with no tes
- CAPM-d4s4: Which two statements about validating requirements through delivery are correct? Select two answers that the o
- CAPM-d4s4: You are asked to explain how the choice of development approach changes business analysis. Which statement is 
- CAPM-d4s4: Your product manager has asked what the roadmap should tell the sales team about the next two quarters. What s
- CAPM-d4s4: You are on an adaptive project and the product owner asks whether a set of backlog items is ready to be releas
- CAPM-d4s4: You are a business analyst, and the delivery team says a release that contains a slice of every epic is the sa

## What to hand back

The JSON object, exactly as specified above, with 40 questions in
it. Nothing else except the two short lines of self-check at the end.
