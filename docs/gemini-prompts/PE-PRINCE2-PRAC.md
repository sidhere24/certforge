# PE-PRINCE2-PRAC — PRINCE2 Project Management Practitioner (Version 7)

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

- **Exam code:** PE-PRINCE2-PRAC
- **Course slug:** peoplecert-prince2-practitioner
- **Examining body:** PeopleCert
- **The bank has 153 questions. The floor is 300, so it needs 147 more — this round should bring 40.**

## The published blueprint

Understand how to apply the PRINCE2 principles in context (10%)
Understand how to apply effective people management in successful projects (9%)
Understand how to apply and tailor relevant aspects of PRINCE2 practices in context (51%)
Understand how to apply (and tailor) relevant aspects of PRINCE2 processes in context (30%)

## Where the facts come from

- examGuide: https://www.peoplecert.org/browse-certifications/project-programme-and-portfolio-management/PRINCE2-2/PRINCE2-7-practitioner-3581
- syllabus: https://info.metier.no/hubfs/Premiuminnhold/PRINCE2-syllabus.pdf
- sampleQuestions: null
- mockExams: https://www.peoplecert.org/browse-mock-exams/project-programme-and-portfolio-management/PRINCE2-2/PRINCE2%207%20Practitioner%20Mock%20exam-3582

Write questions that fit the blueprint above. If a question needs a fact the blueprint
does not cover, it does not belong in this bank.

## The lessons, and where the questions go

Put every question into one of these lessons using its source key in "k". Spread the
questions across the lessons in proportion to how much of the syllabus each one covers,
and give every lesson at least one.

- PE-PRINCE2-PRAC-d1s1 — 1.1 Business justification, learning from experience and defined roles, applied   (domain: Domain 1: Understand how to apply the PRINCE2 principles in context; 11 questions already)
- PE-PRINCE2-PRAC-d1s2 — 1.2 Managing by stages, by exception, and focusing on products, applied   (domain: Domain 1: Understand how to apply the PRINCE2 principles in context; 10 questions already)
- PE-PRINCE2-PRAC-d1s3 — 1.3 Tailoring the method in context, and the principles applied together   (domain: Domain 1: Understand how to apply the PRINCE2 principles in context; 9 questions already)
- PE-PRINCE2-PRAC-d1s4 — 1.4 The principles applied to a board decision and to a stage extension   (domain: Domain 1: Understand how to apply the PRINCE2 principles in context; 8 questions already)
- PE-PRINCE2-PRAC-d2s1 — 2.1 Leading and managing teams in context   (domain: Domain 2: Understand how to apply effective people management in successful projects; 10 questions already)
- PE-PRINCE2-PRAC-d2s2 — 2.2 Managing change and the people affected by the project, in context   (domain: Domain 2: Understand how to apply effective people management in successful projects; 10 questions already)
- PE-PRINCE2-PRAC-d2s3 — 2.3 Communication and the people management products, in context   (domain: Domain 2: Understand how to apply effective people management in successful projects; 9 questions already)
- PE-PRINCE2-PRAC-d2s4 — 2.5 Building capability, distributed teams and unplanned change   (domain: Domain 2: Understand how to apply effective people management in successful projects; 8 questions already)
- PE-PRINCE2-PRAC-d3s1 — 3.1 The business case and organizing practices in context   (domain: Domain 3: Understand how to apply and tailor relevant aspects of PRINCE2 practices in context; 8 questions already)
- PE-PRINCE2-PRAC-d3s2 — 3.2 The plans and quality practices in context   (domain: Domain 3: Understand how to apply and tailor relevant aspects of PRINCE2 practices in context; 8 questions already)
- PE-PRINCE2-PRAC-d3s3 — 3.3 The risk, issues and progress practices in context   (domain: Domain 3: Understand how to apply and tailor relevant aspects of PRINCE2 practices in context; 8 questions already)
- PE-PRINCE2-PRAC-d3s4 — 3.4 Applying the practices together in a scenario   (domain: Domain 3: Understand how to apply and tailor relevant aspects of PRINCE2 practices in context; 16 questions already)
- PE-PRINCE2-PRAC-d4s1 — 4.1 Starting up a project, directing a project and initiating a project in context   (domain: Domain 4: Understand how to apply (and tailor) relevant aspects of PRINCE2 processes in context; 9 questions already)
- PE-PRINCE2-PRAC-d4s2 — 4.2 Controlling a stage and managing product delivery in context   (domain: Domain 4: Understand how to apply (and tailor) relevant aspects of PRINCE2 processes in context; 15 questions already)
- PE-PRINCE2-PRAC-d4s3 — 4.3 Managing a stage boundary and closing a project in context   (domain: Domain 4: Understand how to apply (and tailor) relevant aspects of PRINCE2 processes in context; 8 questions already)
- PE-PRINCE2-PRAC-d4s4 — 4.4 Judging whether the processes are fit for purpose   (domain: Domain 4: Understand how to apply (and tailor) relevant aspects of PRINCE2 processes in context; 6 questions already)

## The questions already in the bank

Do not write these again. They are cut short so you can see the angle each one takes.

- PE-PRINCE2-PRAC-d1s1: Aurelia Health's business case has not been rewritten since initiation, the sponsor has changed, and the new s
- PE-PRINCE2-PRAC-d1s1: Stage one of a project failed to migrate some data correctly. The team wrote a lessons report, and the same mi
- PE-PRINCE2-PRAC-d1s1: The project manager approves a change to a product's acceptance criteria because the technical team has shown 
- PE-PRINCE2-PRAC-d1s1: You are checking your revision against the PeopleCert practitioner syllabus the evening before the exam. Which
- PE-PRINCE2-PRAC-d1s1: The project manager of a tender response project has been asked to approve a commitment that the organisation 
- PE-PRINCE2-PRAC-d1s1: You are revising your notes the evening before the PRINCE2 Practitioner exam, with the sample scenario open be
- PE-PRINCE2-PRAC-d1s1: The board of a trust has delegated the routine approval of training requests to the project manager, but the t
- PE-PRINCE2-PRAC-d1s1: A project manager hears that a supplier's delay will affect the project, and the supplier's account manager ha
- PE-PRINCE2-PRAC-d1s1: You are revising your notes the evening before the PRINCE2 Practitioner exam, and you are unsure how the marki
- PE-PRINCE2-PRAC-d1s1: A project manager notices that the project board has not met for two months because of the sponsor's illness, 
- PE-PRINCE2-PRAC-d1s1: You are revising your notes the evening before the PRINCE2 Practitioner exam, and you want to know what you wi
- PE-PRINCE2-PRAC-d1s2: Halden Energy's forecast for the remaining work breaches the time tolerance eight months into a fourteen-month
- PE-PRINCE2-PRAC-d1s2: The engineering work of a stage is complete, but two products have not been signed off by the customer because
- PE-PRINCE2-PRAC-d1s2: A project manager is asked by a team member to approve a purchase of equipment costing three thousand pounds, 
- PE-PRINCE2-PRAC-d1s2: A project has a single fourteen-month stage covering all the engineering work, because the work genuinely has 
- PE-PRINCE2-PRAC-d1s2: You are revising your notes the evening before the PRINCE2 Practitioner exam, with the scenario booklet open i
- PE-PRINCE2-PRAC-d1s2: The team has delivered the software early, ahead of the stage plan, and the customer has not yet been given th
- PE-PRINCE2-PRAC-d1s2: The board of a university has delegated all decisions up to twenty thousand pounds to the project manager, and
- PE-PRINCE2-PRAC-d1s2: You are revising your notes the evening before the PRINCE2 Practitioner exam, and the exception reports are th
- PE-PRINCE2-PRAC-d1s2: The project manager of a construction project is asked to confirm at the stage boundary that a product has bee
- PE-PRINCE2-PRAC-d1s2: You are revising your notes the evening before the PRINCE2 Practitioner exam, with the scenario booklet open b
- PE-PRINCE2-PRAC-d1s3: Cranleigh Leisure's programme board has agreed that a small three-centre booking project runs as one stage wit
- PE-PRINCE2-PRAC-d1s3: The project manager of a tailored project has simply stopped producing the weekly reports because they were no
- PE-PRINCE2-PRAC-d1s3: The board of a programme wants weekly reporting from a project that has been tailored to one stage and two rep
- PE-PRINCE2-PRAC-d1s3: You are revising your notes the evening before the PRINCE2 Practitioner exam, and tailoring is the topic you k
- PE-PRINCE2-PRAC-d1s3: A project manager proposes that a small project should not have product descriptions, because writing them tak
- PE-PRINCE2-PRAC-d1s3: The board of a housing association asks the project manager to set up a new governance group for the project, 
- PE-PRINCE2-PRAC-d1s3: You are revising your notes the evening before the PRINCE2 Practitioner exam, and items where two principles d
- PE-PRINCE2-PRAC-d1s3: A practitioner scenario gives additional information about two people on a project, including who each of them
- PE-PRINCE2-PRAC-d1s3: You are revising your notes the evening before the PRINCE2 Practitioner exam, and the matching question is the
- PE-PRINCE2-PRAC-d1s4: A board is asked to authorise stage four of a programme, and the papers contain a business case last updated e
- PE-PRINCE2-PRAC-d1s4: A stage is forecast to overrun its time tolerance by five weeks, and the project manager has written an except
- PE-PRINCE2-PRAC-d1s4: The organisation that sponsors a project has been restructured, and the project board now consists of people f
- PE-PRINCE2-PRAC-d1s4: You are revising your notes the evening before the PRINCE2 Practitioner exam, with the sample scenario open in
- PE-PRINCE2-PRAC-d1s4: A project manager finds that the board has approved a stage without reading the business case, because the pap
- PE-PRINCE2-PRAC-d1s4: Which two principles are most directly at issue in a scenario where a stage is extended? Select two answers. T
- PE-PRINCE2-PRAC-d1s4: You are revising your notes the evening before the PRINCE2 Practitioner exam, with the sample scenario open in
- PE-PRINCE2-PRAC-d1s4: Which statement about the principles in a board decision is correct under the PRINCE2 syllabus? The syllabus i
- PE-PRINCE2-PRAC-d2s1: Ashgrove Care's team has produced a design that mirrors the system it is replacing, and a service designer say
- PE-PRINCE2-PRAC-d2s1: A team member has been late with three work packages in a row, and the team manager has started giving the wor
- PE-PRINCE2-PRAC-d2s1: You are revising your notes the evening before the PRINCE2 Practitioner exam, and the team scenarios are the o
- PE-PRINCE2-PRAC-d2s1: A project team has just been told that the project has been re-scoped and two products have been dropped. The 
- PE-PRINCE2-PRAC-d2s1: The board of a college asks the project manager what should happen about a developer who has become openly dis
- PE-PRINCE2-PRAC-d2s1: You are revising your notes the evening before the PRINCE2 Practitioner exam, and you keep mixing up leading a
- PE-PRINCE2-PRAC-d2s1: A project manager is asked why they have spent three days involving ward staff in the design review when the t
- PE-PRINCE2-PRAC-d2s1: The team at Ravensworth Utilities works well together and delivers, but every design decision has been made by
- PE-PRINCE2-PRAC-d2s1: You are revising your notes the evening before the PRINCE2 Practitioner exam, and the matching question is whe
- PE-PRINCE2-PRAC-d2s1: A project manager has been asked to assess a team that is technically strong but has never worked with the cus
- PE-PRINCE2-PRAC-d2s2: Stanhope Hotels has scheduled three training days per property for its new booking system, produced a guide, a
- PE-PRINCE2-PRAC-d2s2: A project changes the way the council's revenue team works, and nobody in the revenue team has been told. The 
- PE-PRINCE2-PRAC-d2s2: You are revising your notes the evening before the PRINCE2 Practitioner exam, and the change items are the one
- PE-PRINCE2-PRAC-d2s2: A project manager has explained the direction of the change to a group of staff, and they understand it and ar
- PE-PRINCE2-PRAC-d2s2: The board of a hospital trust has asked the project manager to make a change to clinical practice that the cli
- PE-PRINCE2-PRAC-d2s2: You are checking your revision against the PeopleCert practitioner syllabus the evening before the exam. Which
- PE-PRINCE2-PRAC-d2s2: You are revising your notes the evening before the PRINCE2 Practitioner exam, and the people affected keep cat
- PE-PRINCE2-PRAC-d2s2: The front desk staff at a hospital trust have refused to use the new booking system because it removes their a
- PE-PRINCE2-PRAC-d2s2: You are revising your notes the evening before the PRINCE2 Practitioner exam, and you are unsure how the organ
- PE-PRINCE2-PRAC-d2s2: A project manager has told the affected staff that the change is not negotiable and that any comments will be 
- PE-PRINCE2-PRAC-d2s3: Northfield College's project manager issues the checkpoint report to the project team and the board, and the r
- PE-PRINCE2-PRAC-d2s3: The board asks the project manager about a risk the team raised, and the project manager says the risk is bein
- PE-PRINCE2-PRAC-d2s3: A team lead tells the whole project by email that a supplier milestone has slipped, before the project manager
- PE-PRINCE2-PRAC-d2s3: You are revising your notes the evening before the PRINCE2 Practitioner exam, and communication items are wher
- PE-PRINCE2-PRAC-d2s3: A project has a thorough communication plan for a new system, with briefings, demonstrations and a user guide,
- PE-PRINCE2-PRAC-d2s3: A project manager is asked to confirm the delivery date of a supplier milestone, and the supplier's contract m
- PE-PRINCE2-PRAC-d2s3: You are revising your notes the evening before the PRINCE2 Practitioner exam, and the role names in the matchi
- PE-PRINCE2-PRAC-d2s3: A project manager has produced a communication management approach and never looked at it again, and the stake
- PE-PRINCE2-PRAC-d2s3: You are revising your notes the evening before the PRINCE2 Practitioner exam, and you want to know what a comm
- PE-PRINCE2-PRAC-d2s4: A trust is replacing its finance system and the plan is to send the whole team on a two-day course. The team k
- PE-PRINCE2-PRAC-d2s4: A project team is distributed across three sites and the communication arrangements were copied from a project
- PE-PRINCE2-PRAC-d2s4: A supplier enters administration in the middle of a stage, and the finance team that was to receive the new sy
- PE-PRINCE2-PRAC-d2s4: You are revising your notes the evening before the PRINCE2 Practitioner exam, with the sample scenario open in
- PE-PRINCE2-PRAC-d2s4: A project manager is asked how to bring a newly acquired team up to the capability the project needs. Which an
- PE-PRINCE2-PRAC-d2s4: You are revising your notes the evening before the PRINCE2 Practitioner exam, with the sample scenario open in
- PE-PRINCE2-PRAC-d2s4: A team has just lost half its planned work because a supplier failed, and the project manager's instinct is to
- PE-PRINCE2-PRAC-d2s4: Which statement about building a team's capability is correct under the PRINCE2 syllabus? The syllabus is open
- PE-PRINCE2-PRAC-d3s1: Wyvern Housing's monthly report to the board repeats the business case's claim that tenancy applications will 
- PE-PRINCE2-PRAC-d3s1: The project board of a housing association asks for a change to the product's scope, and the project manager p
- PE-PRINCE2-PRAC-d3s1: The user interest on a housing project board is unrepresented because the senior user has left the organisatio
- PE-PRINCE2-PRAC-d3s1: You are revising your notes the evening before the PRINCE2 Practitioner exam, and the business case items are 
- PE-PRINCE2-PRAC-d3s1: A project manager is asked to approve a commercial concession to a supplier, and the commercial management app
- PE-PRINCE2-PRAC-d3s1: The team plan of a project allocates work that does not match the work breakdown structure in the plan, and tw
- PE-PRINCE2-PRAC-d3s1: You are revising your notes the evening before the PRINCE2 Practitioner exam, and the roles in the matching qu
- PE-PRINCE2-PRAC-d3s1: A scenario describes a project where the business objective is to reduce the cost of servicing and the dis-ben
- PE-PRINCE2-PRAC-d3s2: Brindleford Council's stage plan loads the same three people onto the migration for five weeks while they supp
- PE-PRINCE2-PRAC-d3s2: A stage plan lists the activities the team will perform week by week, and at the stage boundary the board asks
- PE-PRINCE2-PRAC-d3s2: The board of a trust asks whether quality is being managed on a project where the developers check each screen
- PE-PRINCE2-PRAC-d3s2: You are revising your notes the evening before the PRINCE2 Practitioner exam, and you are unsure which practic
- PE-PRINCE2-PRAC-d3s2: A project manager has promised the board a detailed plan for the final stage of the project, which is nine mon
- PE-PRINCE2-PRAC-d3s2: A product is delivered at the end of a stage and the customer says it is fine, but the product description has
- PE-PRINCE2-PRAC-d3s2: A stage plan fits inside the time tolerance but depends on a supplier resource that has not been confirmed in 
- PE-PRINCE2-PRAC-d3s2: You are revising your notes the evening before the PRINCE2 Practitioner exam, and you keep mixing up control a
- PE-PRINCE2-PRAC-d3s3: Northgate Water's drainage survey is three weeks late, and the project manager keeps it in the risk register b
- PE-PRINCE2-PRAC-d3s3: A contractor has verbally agreed a small variation to a stage and has started the work, because the delegated 
- PE-PRINCE2-PRAC-d3s3: A fortnightly highlight report says the work completed so far is on plan, but gives no forecast of when the st
- PE-PRINCE2-PRAC-d3s3: You are revising your notes the evening before the PRINCE2 Practitioner exam, and the risk items are the ones 
- PE-PRINCE2-PRAC-d3s3: A risk on a project is owned by a business analyst who has no authority to change the supplier's commitment an
- PE-PRINCE2-PRAC-d3s3: A project manager is asked which of two register entries is the higher priority: a threat with a low probabili
- PE-PRINCE2-PRAC-d3s3: A contractor has built an invoice screen to a different layout from the one in the product description, and th
- PE-PRINCE2-PRAC-d3s3: You are revising your notes the evening before the PRINCE2 Practitioner exam, and you are unsure which practic
- PE-PRINCE2-PRAC-d3s4: A supplier proposes a change that would save two weeks but removes a manual check the operations team relies o
- PE-PRINCE2-PRAC-d3s4: A product has been built and the customer has not accepted it because the performance figures are being checke
- PE-PRINCE2-PRAC-d3s4: A request for change would halve the cost of a project, and the project manager has already told the supplier 
- PE-PRINCE2-PRAC-d3s4: You are revising your notes the evening before the PRINCE2 Practitioner exam, with the scenario booklet open b
- PE-PRINCE2-PRAC-d3s4: A project manager has found that the risk of the supplier's delay has materialised, and the item is still sitt
- PE-PRINCE2-PRAC-d3s4: The board asks the project manager to decide whether to accept a product that has met every criterion except o
- PE-PRINCE2-PRAC-d3s4: You are checking your revision against the PeopleCert practitioner syllabus the evening before the exam. Which
- PE-PRINCE2-PRAC-d3s4: You are revising your notes the evening before the PRINCE2 Practitioner exam, and you want to know what the ex
- PE-PRINCE2-PRAC-d3s4: A water company is replacing its leakage telemetry, and the project manager has written the acceptance criteri
- PE-PRINCE2-PRAC-d3s4: A programme requires every project to use the organisation's standard stage plan template, and the template ha
- PE-PRINCE2-PRAC-d3s4: A project consists of one team, one stage, four months and a small budget, and it has no business case, no ris
- PE-PRINCE2-PRAC-d3s4: You are revising your notes the evening before the PRINCE2 Practitioner exam, with the sample scenario open in
- PE-PRINCE2-PRAC-d3s4: A project in the utilities sector treats the risk of losing its regulatory licence as a line in the risk regis
- PE-PRINCE2-PRAC-d3s4: You are revising your notes the evening before the PRINCE2 Practitioner exam, with the sample scenario open in
- PE-PRINCE2-PRAC-d3s4: A small project has run the practices lightly, as its tailoring agreed, and the board has a current case, an o
- PE-PRINCE2-PRAC-d3s4: Which statement about the practices in a regulated environment is correct under the PRINCE2 syllabus? The syll
- PE-PRINCE2-PRAC-d4s1: Ashcombe Water's project has been running for four months with no formally appointed board, and the sponsor's 
- PE-PRINCE2-PRAC-d4s1: A board meets monthly, approves every paper put in front of it, and has not reviewed the business case since i
- PE-PRINCE2-PRAC-d4s1: A project was already under way when its board was appointed, and the board set the tolerances before the prod
- PE-PRINCE2-PRAC-d4s1: You are revising your notes the evening before the PRINCE2 Practitioner exam, with the sample scenario open in
- PE-PRINCE2-PRAC-d4s1: A project manager has been told by the sponsor to set up a programme office for the project, and has done so, 
- PE-PRINCE2-PRAC-d4s1: A small project has been tailored to a single stage, and the project manager is concerned that the board will 
- PE-PRINCE2-PRAC-d4s1: A board is asked to authorise the first stage of a project, and the papers include the business case, the stag
- PE-PRINCE2-PRAC-d4s1: You are revising your notes the evening before the PRINCE2 Practitioner exam, with the sample scenario open in
- PE-PRINCE2-PRAC-d4s1: You are revising your notes the evening before the PRINCE2 Practitioner exam, with the sample scenario open in
- PE-PRINCE2-PRAC-d4s2: In week nine of a stage, the project manager takes over the technical work of a struggling developer, without 
- PE-PRINCE2-PRAC-d4s2: A customer says one acceptance criterion of a product has not been met, and the project manager suggests that 
- PE-PRINCE2-PRAC-d4s2: In week six of a stage, the project manager sees that the forecast has moved outside the time tolerance, and d
- PE-PRINCE2-PRAC-d4s2: You are revising your notes the evening before the PRINCE2 Practitioner exam, with the sample scenario open in
- PE-PRINCE2-PRAC-d4s2: A stage is due to close and one of its products has been built but not handed over, because the customer has n
- PE-PRINCE2-PRAC-d4s2: A customer asks the project team to add a field to a product that is being built, and the team agrees and star
- PE-PRINCE2-PRAC-d4s2: A project manager's stage is behind and the team is working late, so the project manager cancels the quality c
- PE-PRINCE2-PRAC-d4s2: You are revising your notes the evening before the PRINCE2 Practitioner exam, with the sample scenario open in
- PE-PRINCE2-PRAC-d4s2: A programme board agreed four stages and a fortnightly report for every project. One small project has run two
- PE-PRINCE2-PRAC-d4s2: A project has a brief, a current case, owned risks, a product register and the full reporting cycle, and the b
- PE-PRINCE2-PRAC-d4s2: You are revising your notes the evening before the PRINCE2 Practitioner exam, with the sample scenario open in
- PE-PRINCE2-PRAC-d4s2: A practitioner item gives additional information about two people on a project, including what each is account
- PE-PRINCE2-PRAC-d4s2: Which two statements about the matching question are correct? Select two answers. The scenario booklet is open
- PE-PRINCE2-PRAC-d4s2: A project board has decided that the project will have three stages rather than the standard four, and the pro
- PE-PRINCE2-PRAC-d4s2: You are revising your notes the evening before the PRINCE2 Practitioner exam, with the sample scenario open in
- PE-PRINCE2-PRAC-d4s3: Ravensworth Water's second stage has finished and the products are accepted, but the board has not met and the
- PE-PRINCE2-PRAC-d4s3: A project closes on time and on cost, the products are handed to operations and the end project report is issu
- PE-PRINCE2-PRAC-d4s3: A lessons report from stage one has been written and circulated inside the project, and the two other programm
- PE-PRINCE2-PRAC-d4s3: You are revising your notes the evening before the PRINCE2 Practitioner exam. Which two statements about the e
- PE-PRINCE2-PRAC-d4s3: The board of a trust is asked to authorise the next stage of a project, and the papers include an updated fore
- PE-PRINCE2-PRAC-d4s3: A project manager is asked what should happen to the risks that are still live at the end of a stage. Which an
- PE-PRINCE2-PRAC-d4s3: Which two things happen at the closure of a project? Select two answers. You are working through your revision
- PE-PRINCE2-PRAC-d4s3: You are revising your notes the evening before the PRINCE2 Practitioner exam. Which two statements about a sta
- PE-PRINCE2-PRAC-d4s4: A project reports everything to its board once a month, and the board has never objected. The last stage has t
- PE-PRINCE2-PRAC-d4s4: The project support team has been asked to take the stage boundary decisions because the board's calendar is f
- PE-PRINCE2-PRAC-d4s4: Which two statements about analysing a process in the PRINCE2 Practitioner exam are correct? Select two answer
- PE-PRINCE2-PRAC-d4s4: A project manager asks whether the stage plan they inherited from the previous project manager can be used as 
- PE-PRINCE2-PRAC-d4s4: You are revising your notes the evening before the PRINCE2 Practitioner exam. Which two statements about the r
- PE-PRINCE2-PRAC-d4s4: You are revising your notes the evening before the PRINCE2 Practitioner exam. Which two statements are correct

## What to hand back

The JSON object, exactly as specified above, with 40 questions in
it. Nothing else except the two short lines of self-check at the end.
