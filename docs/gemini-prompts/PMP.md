# PMP — Project Management Professional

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

- **Exam code:** PMP
- **Course slug:** pmi-project-management-professional
- **Examining body:** PMI
- **The bank has 173 questions. The floor is 300, so it needs 127 more — this round should bring 40.**

## The published blueprint

People (33%)
Process (41%)
Business Environment (26%)

## Where the facts come from

- the examination page: https://www.pmi.org/certifications/project-management-pmp

Write questions that fit the blueprint above. If a question needs a fact the blueprint
does not cover, it does not belong in this bank.

## The lessons, and where the questions go

Put every question into one of these lessons using its source key in "k". Spread the
questions across the lessons in proportion to how much of the syllabus each one covers,
and give every lesson at least one.

- PMP-d1s1 — 1.1 Develop a common vision and lead the project team   (domain: Domain 1: People; 12 questions already)
- PMP-d1s2 — 1.2 Manage conflicts and enforce ground rules   (domain: Domain 1: People; 11 questions already)
- PMP-d1s3 — 1.3 Identify, analyse and engage stakeholders   (domain: Domain 1: People; 12 questions already)
- PMP-d1s4 — 1.4 Align stakeholder and customer expectations   (domain: Domain 1: People; 12 questions already)
- PMP-d1s5 — 1.5 Ensure knowledge transfer and plan communication   (domain: Domain 1: People; 10 questions already)
- PMP-d2s1 — 2.1 Choose the development approach and build the integrated plan   (domain: Domain 2: Process; 12 questions already)
- PMP-d2s2 — 2.2 Define the scope and break it down   (domain: Domain 2: Process; 12 questions already)
- PMP-d2s3 — 2.3 Deliver value and track the benefit   (domain: Domain 2: Process; 12 questions already)
- PMP-d2s4 — 2.4 Plan resources and manage procurement   (domain: Domain 2: Process; 12 questions already)
- PMP-d2s5 — 2.5 Manage finance and optimise quality   (domain: Domain 2: Process; 12 questions already)
- PMP-d2s6 — 2.6 Manage the schedule, measure status and close the project   (domain: Domain 2: Process; 11 questions already)
- PMP-d3s1 — 3.1 Establish project governance and success metrics   (domain: Domain 3: Business Environment; 10 questions already)
- PMP-d3s2 — 3.2 Plan and manage project compliance   (domain: Domain 3: Business Environment; 9 questions already)
- PMP-d3s3 — 3.3 Manage and control change   (domain: Domain 3: Business Environment; 9 questions already)
- PMP-d3s4 — 3.4 Remove impediments and manage risk   (domain: Domain 3: Business Environment; 9 questions already)
- PMP-d3s5 — 3.5 Improve continuously and respond to change around the project   (domain: Domain 3: Business Environment; 8 questions already)

## The questions already in the bank

Do not write these again. They are cut short so you can see the angle each one takes.

- PMP-d1s1: You are the project manager for the Atlas payments platform, an eight-month regulatory replacement sponsored b
- PMP-d1s1: Your cross-functional team has just been formed for the Halden data migration. Three members have never worked
- PMP-d1s1: You lead the Kestrel inventory rollout. A senior developer routinely bypasses your task board, contacts the ve
- PMP-d1s1: Your team is delivering a fixed-scope regulatory report with two weeks of contingency. Half the team has done 
- PMP-d1s1: Your team is delivering the Halden platform against a fixed compliance deadline. Three people are new to the w
- PMP-d1s1: The team charter for your Orion rebuild was written by the sponsor and never revisited. Six months in, enginee
- PMP-d1s1: You are leading a hybrid programme: a fixed regulatory backend with an agile mobile squad. The mobile squad is
- PMP-d1s1: Your team has just finished a difficult release. The sponsor asks each team member for their own view of how t
- PMP-d1s1: The Meridian consolidation project has a fixed date and a fixed budget, and the work is well understood. The t
- PMP-d1s1: You are checking your understanding of the current PMP Examination Content Outline before exam day. Which two 
- PMP-d1s1: You inherit the Aldon ERP project and discover the team has no ground rules. In week one you set some yourself
- PMP-d1s1: The Ridgeway team delivers in two-week sprints and has just finished its first one. The product owner asks eac
- PMP-d1s2: Two senior engineers on the Norbury analytics build disagree about whether to store raw events or aggregates. 
- PMP-d1s2: A dispute has run for three weeks between the Ravenhill operations team and the delivery team over who owns a 
- PMP-d1s2: During a live deployment of your Medway device software, a safety-critical warning fails to appear on one devi
- PMP-d1s2: Your Lindenhurst team agreed that all scope changes are raised in the refinement session. A senior stakeholder
- PMP-d1s2: Your team on the Cardigan release is a mix of office-based and fully remote staff. A heated argument breaks ou
- PMP-d1s2: You are revising your notes on conflict before exam day. Which two of the statements below describe conflict o
- PMP-d1s2: A developer on the Sandbar integration project is consistently late to the daily stand-up and misses the first
- PMP-d1s2: Your project delivers a regulatory deadline, so the team is behind and tempers are short. A supplier's dispute
- PMP-d1s2: Your team has a written rule that decisions are made in the daily meeting. In a crunch week, two members decid
- PMP-d1s2: You are preparing for the PMP exam and want to be sure about PMI's People-domain task on conflict. Which two i
- PMP-d1s2: A project manager on another programme has told your team that problems get solved faster if you force a decis
- PMP-d1s3: You are the project manager for the Pentland revenue platform. Six months in, the marketing director who commi
- PMP-d1s3: Your regulator has statutory authority over the Clifton payment scheme but shows little interest in day-to-day
- PMP-d1s3: The Thorne onboarding programme has a steering committee that wants a single status report, and a delivery tea
- PMP-d1s3: Your sponsor asks for a weekly report on the Oakfield rollout. The delivery team objects because it costs a da
- PMP-d1s3: You are reviewing the engagement plan for the Fairmount claims system and find it lists eight stakeholders and
- PMP-d1s3: A key stakeholder on the Highbury data project has asked for a feature that would improve their department's r
- PMP-d1s3: Your project has a virtual team spread across four time zones, and two key contributors have never spoken dire
- PMP-d1s3: You are revising your notes the evening before the PMP exam. Which two of the items below belong under PMI's e
- PMP-d1s3: The sponsor of the Larkspur project has stopped attending reviews and replies only to urgent messages. The tea
- PMP-d1s3: You have ten stakeholders on the Ravensworth build. The register records each one's interest and influence but
- PMP-d1s3: A regulatory adviser on the Ashfield project attends every review but has never contributed. The team assumes 
- PMP-d1s3: Your sponsor asks you to assure the board that a critical dependency outside the project will be ready in time
- PMP-d1s4: On the Silverlake compliance programme, the sponsor says she expects the platform to be live before the annual
- PMP-d1s4: The Kirkstall team has three groups of stakeholders: the people who will use the new intake system, the regula
- PMP-d1s4: Your team is preparing a facilitated session to align expectations on the Marbury refit. Three stakeholders ha
- PMP-d1s4: A junior analyst on the Norwood rollout will run the reporting process after handover. She has never run it, a
- PMP-d1s4: The customer satisfaction score for your internal finance team has dropped for two months running. The project
- PMP-d1s4: You are revising your notes the evening before the PMP exam. Which two of the items below are enablers listed 
- PMP-d1s4: The external customer on your Fairhaven integration expects the new reporting feed by the end of the quarter. 
- PMP-d1s4: Your project serves two groups of internal customers: the operations team who will use the tool daily, and the
- PMP-d1s4: A stakeholder on the Greystone build says she expects the project to hold its current scope even if the regula
- PMP-d1s4: Your delivery team has worked well for months, and the sponsor's business sponsor has just joined. The new sta
- PMP-d1s4: The Whitby rollout is nearly complete and the internal customer has said the tool works, but no one has checke
- PMP-d1s4: On the Larkspur rollout, the sponsor and the operations lead each expect the project to fix the problem their 
- PMP-d1s5: Your Hartsmere project depends on one rule the finance lead applies by eye to classify refunds, and she has ne
- PMP-d1s5: Halfway through the Pentworth build, the communications lead who wrote the reporting pack leaves the organisat
- PMP-d1s5: Your virtual team on the Elmswood rollout works across three time zones and hears nothing about decisions made
- PMP-d1s5: Your project is one week from a governance review and the burn rate is running 12% over plan. The steering com
- PMP-d1s5: You are revising your notes the evening before the PMP exam. Which two enablers sit under PMI's plan and manag
- PMP-d1s5: You have added an open question list to your weekly stakeholder update on the Kirkbride build. Three weeks in,
- PMP-d1s5: Your team runs two-week sprints on the Beaconsfield platform and has never had a retrospective. The product ow
- PMP-d1s5: You are revising your notes the evening before the PMP exam. Which two of the approaches below belong under fo
- PMP-d1s5: The Dunmore sponsor has asked for a weekly report that the project team finds expensive to produce. The team p
- PMP-d1s5: Your project is transitioning from a predictive build to an agile rollout of the remaining work. The team has 
- PMP-d2s1: You are assessing a programme with two halves: a fixed-date regulatory data warehouse with well-understood fee
- PMP-d2s1: Your project management plan for the Ravelston rollout consists of a scope baseline, a schedule, a cost baseli
- PMP-d2s1: Your team has been asked to deliver a fixed-scope hardware installation in nine months. A senior engineer prop
- PMP-d2s1: Before planning the Highmarsh compliance change, the sponsor asks what information the project will need to ma
- PMP-d2s1: Your project plan is now six months old and the work has changed substantially. The sponsor asks for the lates
- PMP-d2s1: You are revising your notes the evening before the PMP exam. Which two enablers appear under PMI's integrated 
- PMP-d2s1: The sponsor of the Nettlefold rebuild wants the project run predictively so that the board gets a fixed cost. 
- PMP-d2s1: Your team works in two-week sprints and has just finished the fourth one. The product owner wants a plan that 
- PMP-d2s1: The Wickford programme is being consolidated with two other projects. Reviewing the three plans, you find that
- PMP-d2s1: Two project managers on your organisation's portfolio have used opposite development approaches for similar wo
- PMP-d2s1: Your team is about to start a hybrid project: a fixed regulatory migration and an agile product release. Which
- PMP-d2s1: Your project is running, and the data you collect every week shows the schedule slipping by a steady amount. W
- PMP-d2s2: Your Calderwell project has a scope statement that lists 140 tasks the team will perform, but no deliverables.
- PMP-d2s2: A stakeholder on the Norwood build asks for two extra dashboards because the existing ones do not show the dat
- PMP-d2s2: Your work breakdown structure for the Ellerby programme has 1,400 leaf items, most of them activities. The tea
- PMP-d2s2: You have written the scope statement for the Marchmont build and sent it to the stakeholders, but nobody has r
- PMP-d2s2: You are revising your notes the evening before the PMP exam. Which two enablers appear under PMI's develop and
- PMP-d2s2: The Marlow deliverable is complete and the team is confident it meets the requirements. The sponsor has not be
- PMP-d2s2: Your agile team on the Pentworth service has a product backlog of 90 items and no scope statement. The sponsor
- PMP-d2s2: Two stakeholders on the Kelsall migration have signed off on different versions of the scope statement. The de
- PMP-d2s2: A developer on the Ashcombe build has raised a ticket for a small usability improvement nobody asked for. It i
- PMP-d2s2: The sponsor asks what your project will deliver. Your scope statement names four deliverables and lists the ac
- PMP-d2s2: Your team has delivered everything in the approved scope, but the business outcome the project was funded for 
- PMP-d2s2: You are reviewing a colleague's project in another business unit. Their scope statement lists only activities 
- PMP-d2s3: Your Cawthorne project has delivered its reporting platform on time and on budget. The finance director asks w
- PMP-d2s3: Your team has 60 items in the backlog. The product owner ordered them by cost, because the cheapest items give
- PMP-d2s3: The Rivington benefits system is halfway through its build and the sponsor wants to know what value has been d
- PMP-d2s3: One assumption in your business case is that two of the four business units will change their referral behavio
- PMP-d2s3: Your project claims a benefit of 200 hours of administrative time saved each year. There is no baseline, no co
- PMP-d2s3: You are revising your notes the evening before the PMP exam. Which two enablers appear under PMI's help ensure
- PMP-d2s3: The sponsor of the Marsden migration wants the whole estate moved in one cutover so that the benefit arrives a
- PMP-d2s3: On the Holbeck service, the users say the new portal saves them no time at all, while the business case promis
- PMP-d2s3: Your project has a benefit that will not be measurable until six months after go-live, and the only measuremen
- PMP-d2s3: A colleague asks you to explain why the Agile Practice Guide treats value delivery as the point of an adaptive
- PMP-d2s3: Your Brackenfell project is 90% complete and the sponsor has asked whether it is worth continuing. Nothing has
- PMP-d2s3: Your project delivers a training platform. The sponsor counts the number of courses published as the benefit. 
- PMP-d2s4: Your Calderwell project needs a data engineer for six months. The resource breakdown structure shows you need 
- PMP-d2s4: The Rivington team is three weeks behind because the only person who understands the legacy interface is on le
- PMP-d2s4: Your procurement strategy says the work will be bought, but it records only that buying is cheaper than buildi
- PMP-d2s4: The Hawthorn integration has an unclear scope because the source system is undocumented. Two suppliers have qu
- PMP-d2s4: Your team is writing a negotiation strategy for a contract worth more than your delegated authority. What shou
- PMP-d2s4: You are revising your notes the evening before the PMP exam. Which two enablers appear under PMI's plan and ma
- PMP-d2s4: The Marbury supplier has missed two milestones on the Aldworth build and the project manager has been asked to
- PMP-d2s4: Your project needs a short piece of ongoing support after go-live, and the effort is hard to define in advance
- PMP-d2s4: The sponsor asks why the project cannot simply build the reporting capability that a supplier has quoted for. 
- PMP-d2s4: Your project has bought a piece of work from a supplier, and the contract has changed how the team must work. 
- PMP-d2s4: Two qualified suppliers have been shortlisted for the Pentworth work. One is cheaper, the other has delivered 
- PMP-d2s4: Your agile team needs a specialist for two sprints to remove a performance problem, and the same specialist is
- PMP-d2s5: Your Ashcombe project is running 8% over its cost baseline. There is still reserve money available, and the sp
- PMP-d2s5: Your first project had no reserve, and a late regulatory change added three months of rework that nobody had b
- PMP-d2s5: Your project tracks spend every quarter, and the finance lead points out that the reporting always arrives aft
- PMP-d2s5: Your Tresham team has cut the quality assurance budget by 20% to stay inside the cost baseline. Defects found 
- PMP-d2s5: You are revising your notes the evening before the PMP exam. Which two enablers appear under PMI's plan and ma
- PMP-d2s5: Your Sennen team is delivering a hardware product. The customer has said the product is fit for purpose, but h
- PMP-d2s5: Your Lyndhurst project has a fixed budget, and the finance director asks where the contingency and the reserve
- PMP-d2s5: Your team's agile retrospective has produced fifteen improvement ideas. The sprint commitment has already been
- PMP-d2s5: Your project buys components in euros and the sponsor wants to know what will happen to the budget if the curr
- PMP-d2s5: Your Helmsby team has just finished a quality review. The product passed every test, but the review found that
- PMP-d2s5: Your project's deliverable is a building. The planning team has written that quality means the building must b
- PMP-d2s5: Your Glenrow project has a quality plan, and the sponsor asks why it includes both assurance and control activ
- PMP-d2s6: Your Kilbride migration schedule is nearly complete, but the change freeze in operations was moved forward by 
- PMP-d2s6: Your team is estimating a data load for the Ardlui project, and the work has never been done in this environme
- PMP-d2s6: Your project's schedule looks on track and the spend is slightly under budget, but the number of defects found
- PMP-d2s6: The Langdale project is finishing. The deliverable has been accepted, but the operations team has not yet been
- PMP-d2s6: You are revising your notes the evening before the PMP exam. Which two enablers appear under PMI's manage proj
- PMP-d2s6: Your team has produced a board, a weekly report and a monthly governance pack, and each audience now reads all
- PMP-d2s6: Your project is a hybrid: a predictive migration with a baselined schedule and an agile build with a rolling r
- PMP-d2s6: Your Milton project has two activities that both look twelve days long. One is on the critical path and one is
- PMP-d2s6: Your Elmwood project is closing and the sponsor asks what the project will leave behind for the organisation o
- PMP-d2s6: Your Greystone project is halfway through and the team asks you for a status report they can use to plan their
- PMP-d2s6: Your Featherstone project has a milestone for the regulatory submission, and the team has asked for it to be g
- PMP-d3s1: You are joining a programme that already has a board, a steering committee and a change control board. What sh
- PMP-d3s1: Your project has no success metrics, and the sponsor says the project is going well. What should the project m
- PMP-d3s1: A cost variance of 3% has arisen on your project. The governance threshold is 5%, and the project manager beli
- PMP-d3s1: Your agile release train moves quickly, and the governance board's 5% variance threshold fires every week on n
- PMP-d3s1: You are revising your notes the evening before the PMP exam. Which two items belong to PMI's task on defining 
- PMP-d3s1: Your Lindenhurst sponsor asks how the project will handle an ethical concern raised by a team member. What sho
- PMP-d3s1: The sponsor asks the project manager to describe governance on a single page for a new joiner. What should the
- PMP-d3s1: Your project is being assessed for an organisational audit, and the auditor asks which organisational process 
- PMP-d3s1: A governance body wants a single number that shows whether the project is on track. Your project delivers in i
- PMP-d3s1: The project manager on a neighbouring project has told your team that escalation to the sponsor is a sign of w
- PMP-d3s2: Your Warkworth project is regulated, and the team assumes the requirements are the ones the organisation appli
- PMP-d3s2: Your Tarnside project serves a commercial customer with a contractual data residency requirement and a financi
- PMP-d3s2: The supplier hosting your test environment has a security certificate that expires in six weeks. Nothing on th
- PMP-d3s2: Your team has copied a sample data set from a previous project into the test environment, and it contains pers
- PMP-d3s2: Your project is 94% compliant with two named exceptions, one of which has a board-approved exception. How shou
- PMP-d3s2: You are revising your notes the evening before the PMP exam. Which two items appear under PMI's plan and manag
- PMP-d3s2: Your Pentreath project must meet a health and safety obligation and a sustainability obligation. Why does PMI 
- PMP-d3s2: Your Dunmere project has a health and safety requirement that applies to a specific test activity. What method
- PMP-d3s2: Your sponsor has asked why a compliance requirement is taking so much of the team's attention when it is only 
- PMP-d3s3: A change request arrives for your Marbury project and the requester asks the project manager whether the chang
- PMP-d3s3: Your Boyne project has an agile delivery and a fixed regulatory migration. A change affects both. What does in
- PMP-d3s3: A change request has been with the change control board for five weeks and the requester has heard nothing. Wh
- PMP-d3s3: Your change control board has just approved a change that adds three sprints of work to the plan. What should 
- PMP-d3s3: A change control board has declined a stakeholder's request for a reporting dashboard, and the stakeholder is 
- PMP-d3s3: You are revising your notes the evening before the PMP exam. Which two enablers appear under PMI's manage and 
- PMP-d3s3: Your team has been asked to start work on a change before the change control board has met. The requester is t
- PMP-d3s3: Your project uses an agile backlog, and a customer has asked for a feature that is not in it. What should the 
- PMP-d3s3: Your Tarnhill project has just completed a change, and you notice that the risk register still describes the r
- PMP-d3s4: A team member reports that the test environment will be unavailable during the migration weekend. The environm
- PMP-d3s4: Your Carrow risk register holds eleven risks. The team spends every review talking about the three that have a
- PMP-d3s4: A risk on your Duncrave project has a low probability and a very high impact. The response will cost more than
- PMP-d3s4: Your team has identified that a supplier's security certificate lapses in three weeks, and nobody has asked th
- PMP-d3s4: Your team is working on the Fennhurst release and the following three statements came up in a planning session
- PMP-d3s4: You are revising your notes the evening before the PMP exam. Which two enablers appear under PMI's plan and ma
- PMP-d3s4: Your agile team has three impediments listed. One blocks half the team, one annoys everyone and one will matte
- PMP-d3s4: Your Glenholme migration has a data-breach risk that has been on the register for four months, caused by a kno
- PMP-d3s4: Your sponsor asks which single risk on the Ashcombe project is most likely to affect the outcome. What should 
- PMP-d3s5: Your retrospective produced twelve lessons. Two would change the template the organisation uses on every proje
- PMP-d3s5: Your Braehaven project is changing how three regional teams work. The teams have run their own process for fif
- PMP-d3s5: A new regulation is published that adds a field your team's current backlog does not contain. The field is req
- PMP-d3s5: Your project manager colleague says the external environment survey is a one-off exercise at the start of a pr
- PMP-d3s5: Your Hartsfield project delivered its scope and closed on time, but the regional teams have quietly gone back 
- PMP-d3s5: You are revising your notes the evening before the PMP exam. Which two enablers appear under PMI's continuous 
- PMP-d3s5: Your agile team's retrospective keeps producing far more improvement ideas than the team can act on, and the s
- PMP-d3s5: Your Kelso project is delivering a new system and also depends on a separate organisational change in a neighb

## What to hand back

The JSON object, exactly as specified above, with 40 questions in
it. Nothing else except the two short lines of self-check at the end.
