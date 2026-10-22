# CT-PROJECT-PLUS — CompTIA Project+ (PK0-005)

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

- **Exam code:** CT-PROJECT-PLUS
- **Course slug:** comptia-project-plus
- **Examining body:** CompTIA
- **The bank has 171 questions. The floor is 300, so it needs 129 more — this round should bring 40.**

## The published blueprint

Project management concepts (33%)
Project life cycle phases (30%)
Tools and documentation (19%)
Basics of IT and governance (18%)

## Where the facts come from

- examGuide: https://www.comptia.org/en-us/certifications/project/
- objectives: https://www.comptia.org/en-us/certifications/project/
- objectivesDocument: CompTIA Project+ (V5) exam objectives summary, published inline on the CompTIA Project+ certification page
- sampleQuestions: null

Write questions that fit the blueprint above. If a question needs a fact the blueprint
does not cover, it does not belong in this bank.

## The lessons, and where the questions go

Put every question into one of these lessons using its source key in "k". Spread the
questions across the lessons in proportion to how much of the syllabus each one covers,
and give every lesson at least one.

- CT-PROJECT-PLUS-d1s1 — What makes a project, and which way of running it to choose   (domain: Domain 1: Project management concepts (33%); 15 questions already)
- CT-PROJECT-PLUS-d1s2 — Risk, issue, and change control   (domain: Domain 1: Project management concepts (33%); 14 questions already)
- CT-PROJECT-PLUS-d1s3 — Schedule, quality, and performance management   (domain: Domain 1: Project management concepts (33%); 13 questions already)
- CT-PROJECT-PLUS-d1s4 — Communication, meetings, teams, and procurement   (domain: Domain 1: Project management concepts (33%); 15 questions already)
- CT-PROJECT-PLUS-d2s1 — The discovery phase and the business case   (domain: Domain 2: Project life cycle phases (30%); 15 questions already)
- CT-PROJECT-PLUS-d2s2 — Initiation: the charter, the stakeholders, and the kickoff   (domain: Domain 2: Project life cycle phases (30%); 13 questions already)
- CT-PROJECT-PLUS-d2s3 — Planning: scope, schedule, resources, and risk   (domain: Domain 2: Project life cycle phases (30%); 12 questions already)
- CT-PROJECT-PLUS-d2s4 — Execution and closing the project   (domain: Domain 2: Project life cycle phases (30%); 12 questions already)
- CT-PROJECT-PLUS-d3s1 — Scheduling and tracking tools   (domain: Domain 3: Tools and documentation (19%); 8 questions already)
- CT-PROJECT-PLUS-d3s2 — Registers, logs, and project documentation   (domain: Domain 3: Tools and documentation (19%); 8 questions already)
- CT-PROJECT-PLUS-d3s3 — Quality and performance charts   (domain: Domain 3: Tools and documentation (19%); 8 questions already)
- CT-PROJECT-PLUS-d3s4 — Productivity tools   (domain: Domain 3: Tools and documentation (19%); 8 questions already)
- CT-PROJECT-PLUS-d4s1 — IT concepts: infrastructure, cloud, and software   (domain: Domain 4: Basics of IT and governance (18%); 8 questions already)
- CT-PROJECT-PLUS-d4s2 — Information security: physical, operational, digital, and data   (domain: Domain 4: Basics of IT and governance (18%); 8 questions already)
- CT-PROJECT-PLUS-d4s3 — Compliance, privacy, and ESG   (domain: Domain 4: Basics of IT and governance (18%); 7 questions already)
- CT-PROJECT-PLUS-d4s4 — IT change control, CI/CD, and the environments   (domain: Domain 4: Basics of IT and governance (18%); 7 questions already)

## The questions already in the bank

Do not write these again. They are cut short so you can see the angle each one takes.

- CT-PROJECT-PLUS-d1s1: A company runs a paid annual refresh of its payroll interface every March, using the same people, the same che
- CT-PROJECT-PLUS-d1s1: A project manager is told that the sponsor wants every requirement written down, reviewed and signed off befor
- CT-PROJECT-PLUS-d1s1: A project has two weeks left, the agreed date cannot move, and the client has just added a reporting requireme
- CT-PROJECT-PLUS-d1s1: A company describes its approach as a methodology that lays out the phases of a project, each ending in a revi
- CT-PROJECT-PLUS-d1s1: A software team must deliver a regulator-mandated reporting module on a fixed date, while the customer-facing 
- CT-PROJECT-PLUS-d1s1: An organisation has adopted a scaled agile framework, but the team still writes a complete specification for e
- CT-PROJECT-PLUS-d1s1: A regulator has approved a plan in which the software team is formed from a tester, three developers and a bus
- CT-PROJECT-PLUS-d1s1: A project manager must choose how a team of forty people, spread across three countries, reports progress to t
- CT-PROJECT-PLUS-d1s1: Over three months a project has quietly absorbed forty small requests from three business units in the company
- CT-PROJECT-PLUS-d1s1: A team working in short cycles keeps a list of outstanding work ordered by business value for the sponsor, and
- CT-PROJECT-PLUS-d1s1: A project manager is preparing an approach for a new programme and lists three artefacts for the company: the 
- CT-PROJECT-PLUS-d1s1: A project has a fixed scope, a fixed date and a fixed budget, and each phase ends in a review that approves th
- CT-PROJECT-PLUS-d1s1: A project has just finished delivering a new claims system for the customer. Six months later the sponsor asks
- CT-PROJECT-PLUS-d1s1: A manufacturing project keeps a small stock of parts that no current order needs, because the supplier once to
- CT-PROJECT-PLUS-d1s1: A manager claims a project is agile because the team runs a fifteen-minute meeting every morning of the build.
- CT-PROJECT-PLUS-d1s2: A risk register in the project file lists "the imaging supplier may miss the agreed delivery date". Two weeks 
- CT-PROJECT-PLUS-d1s2: A project manager is preparing the risk section of a report for the steering committee and is asked what has t
- CT-PROJECT-PLUS-d1s2: A project faces the risk that a construction defect may cost the company hundreds of thousands of pounds. The 
- CT-PROJECT-PLUS-d1s2: A project manager identifies an opportunity: a new regulation is expected, and the organisation already holds 
- CT-PROJECT-PLUS-d1s2: A project manager must analyse twelve risks. The organisation wants to know which of them deserve money and at
- CT-PROJECT-PLUS-d1s2: A risk remains on the register after its response has been chosen and nothing more can be done to reduce it in
- CT-PROJECT-PLUS-d1s2: A project has one issue that has stopped two of its five work streams and a second issue that is being worked 
- CT-PROJECT-PLUS-d1s2: A business unit asks for a change that would add nine days of work and about twelve thousand pounds to the new
- CT-PROJECT-PLUS-d1s2: At 02:00 a security monitoring alert requires a firewall rule to be added before the morning batch runs in pro
- CT-PROJECT-PLUS-d1s2: A change control board has rejected a change request that a business sponsor considers essential to the report
- CT-PROJECT-PLUS-d1s2: A project team is reviewing two risks that both threaten the delivery date of a customer-facing system in the 
- CT-PROJECT-PLUS-d1s2: A project team has added a dashboard, an animated logo and an export button that nobody in the business asked 
- CT-PROJECT-PLUS-d1s2: A project has a threshold: any risk that would cost more than fifty thousand pounds is escalated to the progra
- CT-PROJECT-PLUS-d1s2: A supplier asks for a third change to the payment terms in the contract for a deliverable that the project is 
- CT-PROJECT-PLUS-d1s3: A plan lists "sign-off of the migrated customer database" as an activity with a two-day duration and an estima
- CT-PROJECT-PLUS-d1s3: A schedule shows three linked activities: design the interface, build the interface, and then test the interfa
- CT-PROJECT-PLUS-d1s3: A team estimates a migration activity at eight days in the best case, twelve days in the most likely case and 
- CT-PROJECT-PLUS-d1s3: A project is two weeks late and the sponsor will not move the delivery date in the contract. The activity that
- CT-PROJECT-PLUS-d1s3: A team holds two ceremonies at the end of every cycle. One looks at the increment the team built and collects 
- CT-PROJECT-PLUS-d1s3: A hosting provider promises its customers a monthly uptime figure with a stated measurement method, and separa
- CT-PROJECT-PLUS-d1s3: A project manager is asked to explain, before the next software build starts, the difference between quality a
- CT-PROJECT-PLUS-d1s3: A project has completed sixty per cent of its planned work for the month and has spent eighty per cent of the 
- CT-PROJECT-PLUS-d1s3: A project manager reports to the sponsor that the schedule performance index is 0.85 while the cost performanc
- CT-PROJECT-PLUS-d1s3: A project is running behind and the sponsor asks the manager to re-baseline the schedule so the status report 
- CT-PROJECT-PLUS-d1s3: A defect is found during a trial run of the new system at a pilot site, and the team fixes it, reruns the test
- CT-PROJECT-PLUS-d1s3: An audit of the project records for the new service finds that every deliverable was accepted, but nobody can 
- CT-PROJECT-PLUS-d1s3: A project manager is asked whether a new internal dashboard that shows delivery health to managers is a key pe
- CT-PROJECT-PLUS-d1s4: A project manager must tell a sponsor that a supplier has missed a delivery date, and the sponsor has to decid
- CT-PROJECT-PLUS-d1s4: A project team grows from six people to twelve, and the project manager notes that keeping everyone informed h
- CT-PROJECT-PLUS-d1s4: Before a project starts, a manager asks what should be in the communication plan for a new programme that will
- CT-PROJECT-PLUS-d1s4: A status report has gone out every Friday for two months, and a supplier still says they did not know the proj
- CT-PROJECT-PLUS-d1s4: A project manager runs a weekly meeting where the same three topics are discussed and no decision is ever reco
- CT-PROJECT-PLUS-d1s4: A twenty-minute meeting about a supplier delay runs to fifty minutes, the rest of the agenda is dropped, and t
- CT-PROJECT-PLUS-d1s4: After a project meeting, the manager finds that two decisions were taken but nobody knows who is doing what ab
- CT-PROJECT-PLUS-d1s4: A project plan says the second quarter needs a data engineer for six weeks, and nobody is available to fill th
- CT-PROJECT-PLUS-d1s4: A newly formed team keeps arguing about how often to meet and who should review each other work. Which practic
- CT-PROJECT-PLUS-d1s4: Two engineers on a project disagree about which of two designs to build, and the argument has started to slow 
- CT-PROJECT-PLUS-d1s4: A company can build its own payment gateway in six months, or buy one from a supplier for an annual licence fe
- CT-PROJECT-PLUS-d1s4: A project team knows exactly what it needs built, with a full specification written, but has not yet chosen a 
- CT-PROJECT-PLUS-d1s4: A project must buy a support service whose scope cannot be fully defined in advance. Which contract type puts 
- CT-PROJECT-PLUS-d1s4: A project manager is writing a contract for a supplier who will run a hosted service for the client for the ne
- CT-PROJECT-PLUS-d1s4: Three suppliers have responded to a request for proposal, and the team is split over which one the customer sh
- CT-PROJECT-PLUS-d2s1: A sponsor asks a project manager to draft the business case for a project the company wants. The manager has a
- CT-PROJECT-PLUS-d2s1: A project will cost 400,000 pounds and is expected to return 520,000 pounds of benefit over its life. What doe
- CT-PROJECT-PLUS-d2s1: A business case shows a project costing 250,000 pounds and returning 50,000 pounds a year from the first year 
- CT-PROJECT-PLUS-d2s1: A project returns 60,000 pounds a year for four years and costs 200,000 pounds of the budget today. What does 
- CT-PROJECT-PLUS-d2s1: A business case has been approved and a project charter has been signed. A colleague asks why the organisation
- CT-PROJECT-PLUS-d2s1: A team is asked to begin work on an approved project for the customer. The charter exists and the business cas
- CT-PROJECT-PLUS-d2s1: A business case for a new warehouse says only that the current site costs too much to run each year for the co
- CT-PROJECT-PLUS-d2s1: A procurement is due to start in two weeks and three candidate suppliers are known. The organisation has prequ
- CT-PROJECT-PLUS-d2s1: A buyer must choose between two prequalified suppliers for urgent work and has little time to spare in the rev
- CT-PROJECT-PLUS-d2s1: A business case compares three options for replacing an ageing system and recommends the most expensive one of
- CT-PROJECT-PLUS-d2s1: A business case states that the organisation must spend 300,000 pounds now to avoid fines of 90,000 pounds a y
- CT-PROJECT-PLUS-d2s1: A project selection board has three proposals and one budget to spend on them in the company. Which set of cri
- CT-PROJECT-PLUS-d2s1: A project will deliver a service with a total cost of ownership over ten years, including licensing, support a
- CT-PROJECT-PLUS-d2s1: A business case says the organisation will avoid a penalty of 90,000 pounds a year by spending 300,000 pounds 
- CT-PROJECT-PLUS-d2s1: A feasibility study finds that the technology needed for a regulatory deadline cannot be delivered in time to 
- CT-PROJECT-PLUS-d2s2: A new project manager is asked what the project charter should contain, and where the line sits between the ch
- CT-PROJECT-PLUS-d2s2: A sponsor signs a charter that names a project manager but says nothing about what she may decide without appr
- CT-PROJECT-PLUS-d2s2: A project manager is building the stakeholder register for a new self-service banking service that will change
- CT-PROJECT-PLUS-d2s2: A stakeholder has the power to stop the project but shows little day-to-day interest in it at all. Which treat
- CT-PROJECT-PLUS-d2s2: A stakeholder engagement assessment shows that a business unit currently has a low level of engagement with a 
- CT-PROJECT-PLUS-d2s2: A responsibility matrix marks one activity with R against the engineering team, A against the project manager,
- CT-PROJECT-PLUS-d2s2: A project manager reviews the responsibility matrix for a new project and finds that one activity has three ac
- CT-PROJECT-PLUS-d2s2: A project is about to start and the sponsor asks the project manager to send out an invitation for the kickoff
- CT-PROJECT-PLUS-d2s2: A project manager is given forty minutes to run a kickoff meeting for a new system the team has never worked o
- CT-PROJECT-PLUS-d2s2: A project manager is asked why the organisation needs both a business case and a project charter, since the sp
- CT-PROJECT-PLUS-d2s2: A new project manager asks how the stakeholder register should be built, and how each stakeholder should be as
- CT-PROJECT-PLUS-d2s2: A project manager finds that the assumptions recorded in the charter may not hold, and one of them underpins t
- CT-PROJECT-PLUS-d2s2: A project manager is asked whether the kickoff meeting should include the acceptance criteria for the delivera
- CT-PROJECT-PLUS-d2s3: A project manager is asked what the project management plan is for, now that the charter has already been sign
- CT-PROJECT-PLUS-d2s3: A project manager is building a work breakdown structure for the installation of a new warehouse racking syste
- CT-PROJECT-PLUS-d2s3: A scope statement for a new online booking service lists the booking flow, the payments, the customer accounts
- CT-PROJECT-PLUS-d2s3: A project is halfway through and the sponsor asks why the team keeps reporting against the original schedule r
- CT-PROJECT-PLUS-d2s3: A project plan shows that the same two engineers are needed in three overlapping activities in the same month.
- CT-PROJECT-PLUS-d2s3: A project manager is running the risk assessment for a new logistics platform and finds that the customs syste
- CT-PROJECT-PLUS-d2s3: A project manager has a risk register with sixty entries and no way to see the overall picture of the exposure
- CT-PROJECT-PLUS-d2s3: A project manager is asked to confirm the scope of a project for a new customer portal. Which two statements a
- CT-PROJECT-PLUS-d2s3: A project manager has gathered the activity estimates and produced a total of 400,000 pounds for the year. The
- CT-PROJECT-PLUS-d2s3: A project manager is asked why the plan needs a stakeholder engagement plan as well as a communications plan f
- CT-PROJECT-PLUS-d2s3: A project plan has been written and the sponsor has read it and asked for one change to the scope before the w
- CT-PROJECT-PLUS-d2s3: A project manager is asked to review a plan that schedules the training two weeks before the system goes live.
- CT-PROJECT-PLUS-d2s4: A project has finished a phase and the sponsor asks what a phase gate review is for in this project. Which ans
- CT-PROJECT-PLUS-d2s4: A project manager notices that one work stream has spent eight per cent more than the budget allowed for it, a
- CT-PROJECT-PLUS-d2s4: A supplier is delivering a service against a contract with agreed service levels. Which action belongs in the 
- CT-PROJECT-PLUS-d2s4: Two members of a project team have been arguing for a fortnight about a design decision and the rest of the te
- CT-PROJECT-PLUS-d2s4: A project is in execution and the manager must decide what to do with a request from the customer to add a rep
- CT-PROJECT-PLUS-d2s4: A project manager has a deliverable that does not meet the acceptance criteria in the charter at the end of a 
- CT-PROJECT-PLUS-d2s4: A project is closing and one supplier contract is still open with a disputed invoice. What is the correct hand
- CT-PROJECT-PLUS-d2s4: A project manager has finished the deliverables and is asked to release the project resources. Which set of ac
- CT-PROJECT-PLUS-d2s4: A project manager is deciding where to put the project records when the project closes, and who will need them
- CT-PROJECT-PLUS-d2s4: A project manager is preparing for the closure meeting with the sponsor and the whole project team. What is th
- CT-PROJECT-PLUS-d2s4: A project has closed and everyone is happy. Eight months later the sponsor asks whether the promised benefits 
- CT-PROJECT-PLUS-d2s4: A project manager asks a colleague what the difference is between a project audit and a quality audit on the s
- CT-PROJECT-PLUS-d3s1: A sponsor asks a project manager to send the Gantt chart as the weekly progress report for the whole programme
- CT-PROJECT-PLUS-d3s1: A team has used a burndown chart for three cycles and the remaining-work line has not moved for two weeks. Wha
- CT-PROJECT-PLUS-d3s1: A project manager is looking at a burnup chart for a release and sees two lines that are not parallel to each 
- CT-PROJECT-PLUS-d3s1: A team is estimating a data migration nobody has done before and gives three figures: six days if everything w
- CT-PROJECT-PLUS-d3s1: A project manager is building a dashboard for the sponsor and the schedule figure and the budget figure on it 
- CT-PROJECT-PLUS-d3s1: A project manager asks a team member why their timesheet for last week shows three days on an activity that th
- CT-PROJECT-PLUS-d3s1: A project manager has a project with two questions that the burndown chart on its own cannot answer. Which two
- CT-PROJECT-PLUS-d3s1: A project manager has to choose between sending the sponsor a burndown chart and sending the schedule performa
- CT-PROJECT-PLUS-d3s2: A project manager has an entry in the risk register that says the supplier may miss the integration window, an
- CT-PROJECT-PLUS-d3s2: A team member asks what belongs in an issue log entry for the project they are working on. Which set of fields
- CT-PROJECT-PLUS-d3s2: A project manager is asked why the change log records the requests that were rejected as well as the ones that
- CT-PROJECT-PLUS-d3s2: A project manager reviews a risk register at the steering committee and notices that three risks have not been
- CT-PROJECT-PLUS-d3s2: A project manager is asked which documents make up the project documentation set for a project that has just s
- CT-PROJECT-PLUS-d3s2: Four people are editing the project plan and there are now three copies in circulation with different dates on
- CT-PROJECT-PLUS-d3s2: A project manager keeps the issue log in a notebook and the change log on a shared drive. A colleague joins th
- CT-PROJECT-PLUS-d3s2: A project manager is asked why the rejected change requests belong in the change log alongside the approved on
- CT-PROJECT-PLUS-d3s3: A quality analyst draws a histogram of the batch weights from a production line and the bars are not symmetric
- CT-PROJECT-PLUS-d3s3: A team has a hundred defect causes and a fortnight to reduce the defects. A colleague suggests fixing all of t
- CT-PROJECT-PLUS-d3s3: A project manager is running a session to find the causes of a failed payment process and draws a diagram with
- CT-PROJECT-PLUS-d3s3: A team believes that the number of support calls rises with the number of customers on the new system. Which c
- CT-PROJECT-PLUS-d3s3: A process control chart shows a single point below the lower control limit, and no other point out of range fo
- CT-PROJECT-PLUS-d3s3: A project manager has to choose between two ways of deploying a service and the outcomes of each choice carry 
- CT-PROJECT-PLUS-d3s3: A project manager is choosing a chart for each of four questions about a quality problem in the factory, and a
- CT-PROJECT-PLUS-d3s3: A project manager has measured the cycle time of every ticket in a month and wants to know whether the variati
- CT-PROJECT-PLUS-d3s4: Requests for extra work arrive by email, get answered in a chat, and are then lost before anybody has turned t
- CT-PROJECT-PLUS-d3s4: A project team keeps its drafts, its agreed decisions and its meeting actions in the same shared space, and no
- CT-PROJECT-PLUS-d3s4: A project manager is introducing a new ticketing tool to a team that has been using a shared spreadsheet for t
- CT-PROJECT-PLUS-d3s4: A project manager is choosing a documentation tool for a project that has forty documents and four people edit
- CT-PROJECT-PLUS-d3s4: A project manager has linked the ticketing tool to the scheduling tool so that a ticket raised at a meeting be
- CT-PROJECT-PLUS-d3s4: A project team books its project meetings in a shared calendar and keeps its milestones in the project schedul
- CT-PROJECT-PLUS-d3s4: A project manager is asked which two things the meeting tools should carry for the project to benefit from the
- CT-PROJECT-PLUS-d3s4: A project manager finds that the team has a communication tool, a collaboration tool, a documentation tool and
- CT-PROJECT-PLUS-d4s1: A project manager is asked which cloud service model a supplier has offered, and the supplier will run the pla
- CT-PROJECT-PLUS-d4s1: A project team has moved a service into the cloud and has left a storage container readable by anyone with the
- CT-PROJECT-PLUS-d4s1: A project manager is choosing between the deployment models for a new service and one requirement says the rec
- CT-PROJECT-PLUS-d4s1: A project manager is asked what the difference is between a virtual machine and a container when they are plan
- CT-PROJECT-PLUS-d4s1: A project manager must write an availability requirement for a new payment service and is asked what makes one
- CT-PROJECT-PLUS-d4s1: A project manager asks what the difference is between system software and application software, because a deli
- CT-PROJECT-PLUS-d4s1: A project team is planning the build of a new reporting service and needs a test environment that can be creat
- CT-PROJECT-PLUS-d4s1: A project manager is told that the supplier will run the platform and the charity will run its own application
- CT-PROJECT-PLUS-d4s2: A project manager is asked which controls stop somebody walking into the building where the new servers will b
- CT-PROJECT-PLUS-d4s2: A system authenticates every user correctly and then lets a junior analyst run the payroll export, which the s
- CT-PROJECT-PLUS-d4s2: A project has to hand over a service to the operations team, and the plan says the handover happens on the day
- CT-PROJECT-PLUS-d4s2: A project manager is told that the nightly backup is running and has not been tested. What is the strongest ob
- CT-PROJECT-PLUS-d4s2: A project team needs realistic records to test the new case system with, and the plan says the data will be co
- CT-PROJECT-PLUS-d4s2: A project manager is asked how the project can tell that the data protection obligations have been met before 
- CT-PROJECT-PLUS-d4s2: A project manager asks which two statements about data security are correct for the project that is handling t
- CT-PROJECT-PLUS-d4s2: A project manager is told that a member of the team has moved from the payroll team to the recruitment team an
- CT-PROJECT-PLUS-d4s3: A project manager is asked which of the three information security objectives a new system for recording care 
- CT-PROJECT-PLUS-d4s3: A project is about to start using tenants medical notes for a new purpose, and the manager asks whether anythi
- CT-PROJECT-PLUS-d4s3: A project team is asked which set of rights a customer holds over the personal data an organisation keeps abou
- CT-PROJECT-PLUS-d4s3: A project manager has moved a set of records from paper files into a new system and the plan stops there, with
- CT-PROJECT-PLUS-d4s3: A project manager is asked what the legal consequences of a breach of the personal data are, so that the risk 
- CT-PROJECT-PLUS-d4s3: A project manager has to report on the environmental and social impact of a project that has just closed, for 
- CT-PROJECT-PLUS-d4s3: A project manager is asked how the commitments the organisation has published about the environment should aff
- CT-PROJECT-PLUS-d4s4: A project needs a firewall rule for a new payments partner, and the release date is three weeks away from now.
- CT-PROJECT-PLUS-d4s4: A change advisory board is asked to approve a routine change to a database index and refuses it because the re
- CT-PROJECT-PLUS-d4s4: A project is releasing a change to the live estate at two in the morning and the change has gone wrong in the 
- CT-PROJECT-PLUS-d4s4: A project team merges each change into the main code, builds it and runs the automated tests automatically wit
- CT-PROJECT-PLUS-d4s4: A team rehearses a release in a staging environment on Friday and deploys to production on Saturday, but the s
- CT-PROJECT-PLUS-d4s4: A project manager is asked which two statements about the deployment of a release into the live service are co
- CT-PROJECT-PLUS-d4s4: A project manager is asked how software change control differs from the change control that governs the live i

## What to hand back

The JSON object, exactly as specified above, with 40 questions in
it. Nothing else except the two short lines of self-check at the end.
