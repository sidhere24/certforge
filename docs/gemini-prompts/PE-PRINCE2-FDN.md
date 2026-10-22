# PE-PRINCE2-FDN — PRINCE2 Project Management Foundation (Version 7)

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

- **Exam code:** PE-PRINCE2-FDN
- **Course slug:** peoplecert-prince2-foundation
- **Examining body:** PeopleCert
- **The bank has 153 questions. The floor is 300, so it needs 147 more — this round should bring 40.**

## The published blueprint

Understand key concepts relating to projects and PRINCE2 Project Management (3%)
Understand how the PRINCE2 Project Management principles underpin the PRINCE2 Project Management method (8%)
Understand the importance of people in successful projects (14%)
Understand the PRINCE2 Project Management practices and how they are applied throughout the project (60%)
Understand the PRINCE2 Project Management processes and how they are carried out throughout the project (15%)

## Where the facts come from

- examGuide: https://www.peoplecert.org/browse-certifications/project-programme-and-portfolio-management/PRINCE2-2/PRINCE2-7-foundation-3579
- syllabus: https://info.metier.no/hubfs/Premiuminnhold/PRINCE2-syllabus.pdf
- sampleQuestions: null
- mockExams: https://www.peoplecert.org/browse-mock-exams/project-programme-and-portfolio-management/PRINCE2-2/PRINCE2%207%20Foundation%20Mock%20exam-3577

Write questions that fit the blueprint above. If a question needs a fact the blueprint
does not cover, it does not belong in this bank.

## The lessons, and where the questions go

Put every question into one of these lessons using its source key in "k". Spread the
questions across the lessons in proportion to how much of the syllabus each one covers,
and give every lesson at least one.

- PE-PRINCE2-FDN-d1s1 — 1.1 What a project is, what project performance means, and the three delivery approaches   (domain: Domain 1: Understand key concepts relating to projects and PRINCE2 Project Management; 11 questions already)
- PE-PRINCE2-FDN-d1s2 — 1.2 Why organisations use project management, and the challenges it addresses   (domain: Domain 1: Understand key concepts relating to projects and PRINCE2 Project Management; 11 questions already)
- PE-PRINCE2-FDN-d1s3 — 1.3 The integrated elements of PRINCE2 and where the method fits   (domain: Domain 1: Understand key concepts relating to projects and PRINCE2 Project Management; 10 questions already)
- PE-PRINCE2-FDN-d2s1 — 2.1 The seven principles and what each one demands of you   (domain: Domain 2: Understand how the PRINCE2 Project Management principles underpin the PRINCE2 Project Management method; 10 questions already)
- PE-PRINCE2-FDN-d2s2 — 2.2 How the principles underpin the method, and how they connect to the practices   (domain: Domain 2: Understand how the PRINCE2 Project Management principles underpin the PRINCE2 Project Management method; 10 questions already)
- PE-PRINCE2-FDN-d2s3 — 2.3 Tailoring: what changes, who decides, and how it is recorded   (domain: Domain 2: Understand how the PRINCE2 Project Management principles underpin the PRINCE2 Project Management method; 10 questions already)
- PE-PRINCE2-FDN-d3s1 — 3.1 The two ecosystems, stakeholders, culture and change   (domain: Domain 3: Understand the importance of people in successful projects; 10 questions already)
- PE-PRINCE2-FDN-d3s2 — 3.2 Leadership, management and effective teams   (domain: Domain 3: Understand the importance of people in successful projects; 10 questions already)
- PE-PRINCE2-FDN-d3s3 — 3.3 Communication, the people products, and how people fit with the rest   (domain: Domain 3: Understand the importance of people in successful projects; 10 questions already)
- PE-PRINCE2-FDN-d4s1 — 4.1 The business case and organizing practices   (domain: Domain 4: Understand the PRINCE2 Project Management practices and how they are applied throughout the project; 8 questions already)
- PE-PRINCE2-FDN-d4s2 — 4.2 The plans practice: planning, products, horizons and tolerances   (domain: Domain 4: Understand the PRINCE2 Project Management practices and how they are applied throughout the project; 8 questions already)
- PE-PRINCE2-FDN-d4s3 — 4.3 The quality and risk practices   (domain: Domain 4: Understand the PRINCE2 Project Management practices and how they are applied throughout the project; 9 questions already)
- PE-PRINCE2-FDN-d4s4 — 4.4 The issues and progress practices   (domain: Domain 4: Understand the PRINCE2 Project Management practices and how they are applied throughout the project; 9 questions already)
- PE-PRINCE2-FDN-d5s1 — 5.1 Starting up a project and directing a project   (domain: Domain 5: Understand the PRINCE2 Project Management processes and how they are carried out throughout the project; 10 questions already)
- PE-PRINCE2-FDN-d5s2 — 5.2 Initiating a project and controlling a stage   (domain: Domain 5: Understand the PRINCE2 Project Management processes and how they are carried out throughout the project; 9 questions already)
- PE-PRINCE2-FDN-d5s3 — 5.3 Managing product delivery, managing a stage boundary and closing a project   (domain: Domain 5: Understand the PRINCE2 Project Management processes and how they are carried out throughout the project; 8 questions already)

## The questions already in the bank

Do not write these again. They are cut short so you can see the angle each one takes.

- PE-PRINCE2-FDN-d1s1: Ravenscourt Energy is replacing a thirty-year-old metering system. The work runs in fixed phases, each phase i
- PE-PRINCE2-FDN-d1s1: At the weekly board meeting for the Fenwick mobile application, the sponsor asks what the project has delivere
- PE-PRINCE2-FDN-d1s1: Marlowe Trust runs a helpdesk that answers tickets all day, every day, using the same procedure every time. A 
- PE-PRINCE2-FDN-d1s1: Kelsall Group runs a billing platform migration in four signed-off phases and a customer app in six-week worki
- PE-PRINCE2-FDN-d1s1: A board member asks why the project performance report has a line for benefits when the new product will not b
- PE-PRINCE2-FDN-d1s1: Sunnyvale University has an eight-year programme of teaching materials that will never end and produces the sa
- PE-PRINCE2-FDN-d1s1: Pinewood Hotels is rolling out a new reservation system to thirty properties, one property every fortnight, wi
- PE-PRINCE2-FDN-d1s1: Harrowgate Council's board is new to PRINCE2 and asks you to confirm two statements about the method before it
- PE-PRINCE2-FDN-d1s1: Aurelia Foods has been asked by its board to explain why the scheme to redesign the packaging line is a projec
- PE-PRINCE2-FDN-d1s1: You are revising your notes the evening before the PRINCE2 Foundation exam, and you have twenty minutes and a 
- PE-PRINCE2-FDN-d1s1: The board of Calder Valley asks how the project manager will judge success at closure, given that the new ware
- PE-PRINCE2-FDN-d1s2: Brookvale Hospital is replacing its patient records system. The work involves clinical staff, the supplier and
- PE-PRINCE2-FDN-d1s2: You are revising your notes the evening before the PRINCE2 Foundation exam, and you have twenty minutes and a 
- PE-PRINCE2-FDN-d1s2: Highfield Transport has been given a ring-fenced budget for the fleet telematics rollout, so the fleet manager
- PE-PRINCE2-FDN-d1s2: The board of Tavistock Foods asks which challenge PRINCE2 is designed to address that most often causes projec
- PE-PRINCE2-FDN-d1s2: Calder Marine runs a project to replace its dry-dock scheduling system and a project to publish tide timetable
- PE-PRINCE2-FDN-d1s2: You are revising your notes the evening before the PRINCE2 Foundation exam, and you have twenty minutes and a 
- PE-PRINCE2-FDN-d1s2: Inverleith Council's project to install smart meters is small, but the council insists on a full project board
- PE-PRINCE2-FDN-d1s2: The board of Glenmoor Retail is unconvinced that the business case matters while the shop refit is still in pr
- PE-PRINCE2-FDN-d1s2: A project manager is told that the method's controls slow the project down, and asks the board whether that is
- PE-PRINCE2-FDN-d1s2: You are revising your notes the evening before the PRINCE2 Foundation exam, and you have twenty minutes and a 
- PE-PRINCE2-FDN-d1s2: Northmoor Water is planning a two-year leakage reduction programme. The work has a defined end, needs the oper
- PE-PRINCE2-FDN-d1s3: Harrowgate Council's board is new to PRINCE2 and asks you to confirm the method's structure before it adopts i
- PE-PRINCE2-FDN-d1s3: The board of Ravensworth asks how the practices and the processes relate, because its director believes PRINCE
- PE-PRINCE2-FDN-d1s3: Yarrowdale Council's project manager has implemented all seven processes but pays no attention to change manag
- PE-PRINCE2-FDN-d1s3: Pennington Water has decided to adopt PRINCE2 and wants a short statement for the board of what the method giv
- PE-PRINCE2-FDN-d1s3: A project manager claims that the processes are the heart of PRINCE2, so the principles can be used only as de
- PE-PRINCE2-FDN-d1s3: You are revising your notes the evening before the PRINCE2 Foundation exam, and you have twenty minutes and a 
- PE-PRINCE2-FDN-d1s3: A programme manager is asked to show the board how PRINCE2's elements reinforce one another across the whole p
- PE-PRINCE2-FDN-d1s3: You are revising your notes the evening before the PRINCE2 Foundation exam, and you have twenty minutes and a 
- PE-PRINCE2-FDN-d1s3: Hanwell Group's project manager has tailored the method for a small internal project but kept no record of wha
- PE-PRINCE2-FDN-d1s3: Westbrook Authority's board is told the method is flexible, structured, pragmatic and based on best practice. 
- PE-PRINCE2-FDN-d2s1: Everleigh Airlines' board discovers that a route launch has been delayed and the benefits forecast has fallen,
- PE-PRINCE2-FDN-d2s1: The project manager of a payments project can approve work inside the agreed cost and time limits and refers o
- PE-PRINCE2-FDN-d2s1: A project team records what it learned from the first stage in a lessons log, and the log is never read again 
- PE-PRINCE2-FDN-d2s1: Ridgeway Energy's board wants the whole three-year programme delivered as one stage so that the funding is com
- PE-PRINCE2-FDN-d2s1: Marlbrook Council's project board asks who can approve a change to the vendor's acceptance criteria, and the t
- PE-PRINCE2-FDN-d2s1: You are revising your notes the evening before the PRINCE2 Foundation exam, and you have twenty minutes and a 
- PE-PRINCE2-FDN-d2s1: After the last wave of the billing migration, the team discovers that the new system cannot export invoices in
- PE-PRINCE2-FDN-d2s1: Halstow Group's board asks the project manager to justify a project that is small, short and low risk, and the
- PE-PRINCE2-FDN-d2s1: A programme board is asked which principle is at risk when a project carries on after the sponsor's business c
- PE-PRINCE2-FDN-d2s1: You are revising your notes the evening before the PRINCE2 Foundation exam, and you have twenty minutes and a 
- PE-PRINCE2-FDN-d2s2: Ferndale Water's programme board asks why the business case practice exists at all, when the project was appro
- PE-PRINCE2-FDN-d2s2: The Ferndale board asks which of the seven practices carries the principle of focus on products, and the progr
- PE-PRINCE2-FDN-d2s2: A project board member asks how a project manager should use the principles when two courses of action are bot
- PE-PRINCE2-FDN-d2s2: Ridgemount Council's board asks who should decide how much of PRINCE2 a small telemetry replacement should app
- PE-PRINCE2-FDN-d2s2: Which statement about the relationship between the principles and the practices best reflects what the PRINCE2
- PE-PRINCE2-FDN-d2s2: You are revising your notes the evening before the PRINCE2 Foundation exam, and you have twenty minutes and a 
- PE-PRINCE2-FDN-d2s2: A board is told that a project manager produced every document the method asks for, but that none of the princ
- PE-PRINCE2-FDN-d2s2: You are checking your revision notes against the PeopleCert syllabus for the PRINCE2 Foundation exam. Which tw
- PE-PRINCE2-FDN-d2s2: Thornbury Council's board asks the programme director to explain what a principle is, in the terms the PeopleC
- PE-PRINCE2-FDN-d2s2: The board of Ashcombe Trust applies the seven principles as a list of questions it asks at every stage boundar
- PE-PRINCE2-FDN-d2s3: Ottersby Council's board is told that a small website refresh will have no stage plan, no risk register and no
- PE-PRINCE2-FDN-d2s3: You are revising your notes the evening before the PRINCE2 Foundation exam, and you have twenty minutes and a 
- PE-PRINCE2-FDN-d2s3: A project board member asks which factor should have the least influence on how much PRINCE2 a project gets, w
- PE-PRINCE2-FDN-d2s3: At a programme, the programme management board decides the standard approach for every project below it and th
- PE-PRINCE2-FDN-d2s3: Which two statements about tailoring decisions are correct under PRINCE2? Select two answers.
- PE-PRINCE2-FDN-d2s3: You are revising your notes the evening before the PRINCE2 Foundation exam, and you have twenty minutes and a 
- PE-PRINCE2-FDN-d2s3: A project manager's tailored approach for a small project says only that lighter reporting will be used, witho
- PE-PRINCE2-FDN-d2s3: Calderon Foods runs a high-risk, externally audited project and the board has decided to keep the full stage s
- PE-PRINCE2-FDN-d2s3: The board is reviewing a portfolio of projects and asks which of the following is the clearest sign that a pro
- PE-PRINCE2-FDN-d2s3: You are revising your notes the evening before the PRINCE2 Foundation exam, and you have twenty minutes and a 
- PE-PRINCE2-FDN-d3s1: Varnham College's project manager finds that each department keeps its own student records in a different form
- PE-PRINCE2-FDN-d3s1: A project manager invites users to a demonstration of the new system and sends them the user guide afterwards.
- PE-PRINCE2-FDN-d3s1: A finance team must reconcile a year of old balances against a new system after it goes live, and nobody had t
- PE-PRINCE2-FDN-d3s1: You are revising your notes the evening before the PRINCE2 Foundation exam, and you have twenty minutes and a 
- PE-PRINCE2-FDN-d3s1: Staff on a new hospital system are refusing to use it because it removes their ability to correct their own re
- PE-PRINCE2-FDN-d3s1: You are revising your notes the evening before the PRINCE2 Foundation exam, and you have twenty minutes and a 
- PE-PRINCE2-FDN-d3s1: A project manager notices that one department always raises its concerns late, and the college's culture rewar
- PE-PRINCE2-FDN-d3s1: Which statement about a stakeholder is correct under the PRINCE2 syllabus, and which best explains the differe
- PE-PRINCE2-FDN-d3s1: The board of a housing association asks how the project manager should use the project's understanding of cult
- PE-PRINCE2-FDN-d3s1: You are revising your notes the evening before the PRINCE2 Foundation exam, and you have twenty minutes and a 
- PE-PRINCE2-FDN-d3s2: The migration at Kelbrook Health fails at the weekend. The team must recover the service and also decide what 
- PE-PRINCE2-FDN-d3s2: A project team consists of six engineers recruited at the same time from the same background, all working quic
- PE-PRINCE2-FDN-d3s2: You are revising your notes the evening before the PRINCE2 Foundation exam, and you have twenty minutes and a 
- PE-PRINCE2-FDN-d3s2: A project manager asks the users to write the acceptance criteria for their own outputs, and to build the proc
- PE-PRINCE2-FDN-d3s2: You are revising your notes the evening before the PRINCE2 Foundation exam, and you have twenty minutes and a 
- PE-PRINCE2-FDN-d3s2: A team can solve each other's problems and delivers work that individual members could not have delivered alon
- PE-PRINCE2-FDN-d3s2: Which statement about leadership and management in the PRINCE2 people element is correct, and why does it matt
- PE-PRINCE2-FDN-d3s2: The project manager of a build project asks for the objection first, from the person least likely to have rais
- PE-PRINCE2-FDN-d3s2: You are revising your notes the evening before the PRINCE2 Foundation exam, and you have twenty minutes and a 
- PE-PRINCE2-FDN-d3s2: A project has six competent engineers who all think the same way about the design, and the customer has accept
- PE-PRINCE2-FDN-d3s3: Silverbeck Council's stage boundary produced a broadcast of the decisions, and two departments then failed to 
- PE-PRINCE2-FDN-d3s3: The project manager's communication management approach names the stakeholders, what each needs to know, who t
- PE-PRINCE2-FDN-d3s3: You are revising your notes the evening before the PRINCE2 Foundation exam, and you have twenty minutes and a 
- PE-PRINCE2-FDN-d3s3: You are revising your notes the evening before the PRINCE2 Foundation exam, and you have twenty minutes and a 
- PE-PRINCE2-FDN-d3s3: A project manager's stage plan contains the technical work, the risks and the milestones, but no communication
- PE-PRINCE2-FDN-d3s3: You are revising your notes the evening before the PRINCE2 Foundation exam, and you have twenty minutes and a 
- PE-PRINCE2-FDN-d3s3: The board of Oakhurst Housing asks which PRINCE2 element actually defines who in the project is responsible fo
- PE-PRINCE2-FDN-d3s3: Which statement about stakeholder engagement and communication is correct under the PRINCE2 syllabus, and why 
- PE-PRINCE2-FDN-d3s3: You are revising your notes the evening before the PRINCE2 Foundation exam, and you have twenty minutes and a 
- PE-PRINCE2-FDN-d3s3: The board of a hospital trust is shown a stage report that covers schedule, cost, quality and forecast, but sa
- PE-PRINCE2-FDN-d4s1: Calderwick Authority's fleet project will deliver hardware, software and training. The depot can then plan mai
- PE-PRINCE2-FDN-d4s1: Drivers at a depot refuse to use the new telematics system because route discretion is taken away, and the pro
- PE-PRINCE2-FDN-d4s1: You are revising your notes the evening before the PRINCE2 Foundation exam, and you have twenty minutes and a 
- PE-PRINCE2-FDN-d4s1: The board of a college asks where the business case sits in its lifecycle now that the new system has been in 
- PE-PRINCE2-FDN-d4s1: You are revising your notes the evening before the PRINCE2 Foundation exam, and you have twenty minutes and a 
- PE-PRINCE2-FDN-d4s1: A depot manager asks who represents the supplier's interest on the project board, given that the supplier's co
- PE-PRINCE2-FDN-d4s1: You are revising your notes the evening before the PRINCE2 Foundation exam, and you have twenty minutes and a 
- PE-PRINCE2-FDN-d4s1: The board of a water utility has set tolerances for cost and time and asks how they apply to the business case
- PE-PRINCE2-FDN-d4s2: A stage must be extended because a dependency slipped and the forecast for the remaining work has moved outsid
- PE-PRINCE2-FDN-d4s2: Ashford Health's stage plan says that the stage will train forty staff, and the team reports progress to the b
- PE-PRINCE2-FDN-d4s2: You are revising your notes the evening before the PRINCE2 Foundation exam, and you have twenty minutes and a 
- PE-PRINCE2-FDN-d4s2: The board asks why stage three of the project plan is shown as indicative rather than detailed, and the projec
- PE-PRINCE2-FDN-d4s2: You are revising your notes the evening before the PRINCE2 Foundation exam, and you have twenty minutes and a 
- PE-PRINCE2-FDN-d4s2: A stage plan loads the same three people onto a data migration for five weeks while they are also supporting t
- PE-PRINCE2-FDN-d4s2: A stage plan in a project you know is written around the activities rather than around the products. Which sta
- PE-PRINCE2-FDN-d4s2: A board member asks which of the four kinds of plan is the one the project manager actually manages day to day
- PE-PRINCE2-FDN-d4s3: Kelsall Pharmaceuticals records that a prescription screen must render in under two seconds on the slowest war
- PE-PRINCE2-FDN-d4s3: The project manager checks each new screen against the specification as it is built, and an independent review
- PE-PRINCE2-FDN-d4s3: A risk is recorded in the register as: the hospital upgrades its network, the network is unavailable during th
- PE-PRINCE2-FDN-d4s3: The board of an oil company tells a project that it may carry more uncertainty than the project manager is use
- PE-PRINCE2-FDN-d4s3: You are revising your notes the evening before the PRINCE2 Foundation exam, and you have twenty minutes and a 
- PE-PRINCE2-FDN-d4s3: A project team is building a product and the board asks how the three quality activities fit together in the l
- PE-PRINCE2-FDN-d4s3: The project manager of Kelsall Pharmaceuticals can move the deployment window, and the integration lead can ch
- PE-PRINCE2-FDN-d4s3: You are revising your notes the evening before the PRINCE2 Foundation exam, and you have twenty minutes and a 
- PE-PRINCE2-FDN-d4s3: The quality register at Kelsall Pharmaceuticals holds the performance test on the slowest terminal, the usabil
- PE-PRINCE2-FDN-d4s4: The regulator asks Redworth Utilities for a new field on every invoice, and the supplier has already started w
- PE-PRINCE2-FDN-d4s4: A fortnightly report shows the forecast for the remaining work has moved just outside the cost tolerance the b
- PE-PRINCE2-FDN-d4s4: You are revising your notes the evening before the PRINCE2 Foundation exam, and you have twenty minutes and a 
- PE-PRINCE2-FDN-d4s4: A project manager runs both weekly checkpoint reports and end of stage reports, and a board member asks what t
- PE-PRINCE2-FDN-d4s4: You are revising your notes the evening before the PRINCE2 Foundation exam, and you have twenty minutes and a 
- PE-PRINCE2-FDN-d4s4: You are revising your notes the evening before the PRINCE2 Foundation exam, and you have twenty minutes and a 
- PE-PRINCE2-FDN-d4s4: Redworth Utilities' supplier has built the invoice screen to a slightly different layout from the one in the p
- PE-PRINCE2-FDN-d4s4: The board of a hospital trust asks what the progress practice is for, what it produces and how it differs from
- PE-PRINCE2-FDN-d4s4: You are revising your notes the evening before the PRINCE2 Foundation exam, and you have twenty minutes and a 
- PE-PRINCE2-FDN-d5s1: Calderwick Estates has a proposal to replace the lifts in three blocks, but no board has been appointed for it
- PE-PRINCE2-FDN-d5s1: The board of a housing association receives a highlight report every fortnight, and it hears about the problem
- PE-PRINCE2-FDN-d5s1: You are revising your notes the evening before the PRINCE2 Foundation exam, and you have twenty minutes and a 
- PE-PRINCE2-FDN-d5s1: You are revising your notes the evening before the PRINCE2 Foundation exam, and you have twenty minutes and a 
- PE-PRINCE2-FDN-d5s1: A new project manager finds that the project she has taken over has no board, because the sponsor chairs a ste
- PE-PRINCE2-FDN-d5s1: A board member asks what the directing a project process is for and who carries it out. Which statement about 
- PE-PRINCE2-FDN-d5s1: The board of a trust is asked to approve a stage, to accept the products of the previous stage and to decide a
- PE-PRINCE2-FDN-d5s1: You are revising your notes the evening before the PRINCE2 Foundation exam, and you have twenty minutes and a 
- PE-PRINCE2-FDN-d5s1: A project idea is written up and sent to a sponsor, who agrees to fund it and asks for a project manager to be
- PE-PRINCE2-FDN-d5s1: A project manager asks the board for its opinion on a decision that the project manager is entitled to make un
- PE-PRINCE2-FDN-d5s2: Redford Council's board has authorised a burial records project and appointed itself, and the project manager 
- PE-PRINCE2-FDN-d5s2: During the second stage of a project, the project manager delegates the execution of the stage plan to the tea
- PE-PRINCE2-FDN-d5s2: You are revising your notes the evening before the PRINCE2 Foundation exam, and you have twenty minutes and a 
- PE-PRINCE2-FDN-d5s2: A project manager asks the board to approve the first stage of a project when the products have no acceptance 
- PE-PRINCE2-FDN-d5s2: You are revising your notes the evening before the PRINCE2 Foundation exam, and you have twenty minutes and a 
- PE-PRINCE2-FDN-d5s2: A candidate is revising the seven PRINCE2 processes and their objectives the evening before the exam. Which st
- PE-PRINCE2-FDN-d5s2: You are revising your notes the evening before the PRINCE2 Foundation exam, and you have twenty minutes and a 
- PE-PRINCE2-FDN-d5s2: A stage ends with three products, and the customer accepts two of them and rejects the third because it does n
- PE-PRINCE2-FDN-d5s2: You are revising your notes the evening before the PRINCE2 Foundation exam, and you have twenty minutes and a 
- PE-PRINCE2-FDN-d5s3: Thornbury Water's last stage is complete, the telemetry has been handed over and the board still has to decide
- PE-PRINCE2-FDN-d5s3: At a stage boundary, the board reviews the business case and discovers that it no longer makes the case for th
- PE-PRINCE2-FDN-d5s3: You are revising your notes the evening before the PRINCE2 Foundation exam, and you have twenty minutes and a 
- PE-PRINCE2-FDN-d5s3: A candidate is revising the objectives of the seven PRINCE2 processes the evening before the exam. Which state
- PE-PRINCE2-FDN-d5s3: A hospital trust closes its electronic patient record project, and nobody is left to chase the promised reduct
- PE-PRINCE2-FDN-d5s3: You are revising your notes the evening before the PRINCE2 Foundation exam, and you have twenty minutes and a 
- PE-PRINCE2-FDN-d5s3: You are revising your notes the evening before the PRINCE2 Foundation exam, and you have twenty minutes and a 
- PE-PRINCE2-FDN-d5s3: A product has been built and tested, and the customer has not yet decided whether to accept it against the acc

## What to hand back

The JSON object, exactly as specified above, with 40 questions in
it. Nothing else except the two short lines of self-check at the end.
