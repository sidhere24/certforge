# ITIL4-FDN — ITIL 4 Foundation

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

- **Exam code:** ITIL4-FDN
- **Course slug:** itil-4-foundation
- **Examining body:** PeopleCert
- **The bank has 151 questions. The floor is 300, so it needs 149 more — this round should bring 40.**

## The published blueprint

Understand the key concepts of service management (12.5%)
Understand how the ITIL guiding principles can help an organization adopt and adapt service management (15.0%)
Understand the four dimensions of service management (5.0%)
Understand the purpose and components of the ITIL service value system (2.5%)
Understand the activities of the service value chain, and how they interconnect (5.0%)
Know the purpose and key terms of 15 ITIL practices (17.5%)
Understand 7 ITIL practices (42.5%)

## Where the facts come from

- examGuide: https://www.peoplecert.org/browse-certifications/it-governance-and-service-management/ITIL-1/itil-4-foundation-2565
- syllabus: https://www.valueinsights.ch/wp-content/uploads/2025/06/ITIL4Foundation_Candidate-Syllabus_EN.pdf
- sampleQuestions: null
- mockExams: https://www.peoplecert.org/browse-mock-exams/it-governance-and-service-management/ITIL-1/itil-4-foundation-mock-exam

Write questions that fit the blueprint above. If a question needs a fact the blueprint
does not cover, it does not belong in this bank.

## The lessons, and where the questions go

Put every question into one of these lessons using its source key in "k". Spread the
questions across the lessons in proportion to how much of the syllabus each one covers,
and give every lesson at least one.

- ITIL4-FDN-d1s1 — 1.1 Services, service management and the people around them   (domain: Domain 1: Understand the key concepts of service management; 8 questions already)
- ITIL4-FDN-d1s2 — 1.2 Creating value with services: cost, value, outcome, output and risk   (domain: Domain 1: Understand the key concepts of service management; 7 questions already)
- ITIL4-FDN-d1s3 — 1.3 Service relationships, service offerings and service consumption   (domain: Domain 1: Understand the key concepts of service management; 10 questions already)
- ITIL4-FDN-d2s1 — 2.1 The seven guiding principles and how they interact   (domain: Domain 2: Understand how the ITIL guiding principles can help an organization adopt and adapt service management; 7 questions already)
- ITIL4-FDN-d2s2 — 2.2 Focus on value, start where you are, and progress iteratively with feedback   (domain: Domain 2: Understand how the ITIL guiding principles can help an organization adopt and adapt service management; 7 questions already)
- ITIL4-FDN-d2s3 — 2.3 Collaborate, think holistically, keep it simple, optimize and automate   (domain: Domain 2: Understand how the ITIL guiding principles can help an organization adopt and adapt service management; 7 questions already)
- ITIL4-FDN-d3s1 — 3.1 Organisations and people   (domain: Domain 3: Understand the four dimensions of service management; 7 questions already)
- ITIL4-FDN-d3s2 — 3.2 Partners and suppliers   (domain: Domain 3: Understand the four dimensions of service management; 7 questions already)
- ITIL4-FDN-d3s3 — 3.3 Information and technology, and value streams and processes   (domain: Domain 3: Understand the four dimensions of service management; 6 questions already)
- ITIL4-FDN-d4s1 — 4.1 What the service value system is and what it is made of   (domain: Domain 4: Understand the purpose and components of the ITIL service value system; 6 questions already)
- ITIL4-FDN-d4s2 — 4.2 Opportunity, demand, value and governance in the system   (domain: Domain 4: Understand the purpose and components of the ITIL service value system; 6 questions already)
- ITIL4-FDN-d4s3 — 4.3 Using the system: from the practices to the customer   (domain: Domain 4: Understand the purpose and components of the ITIL service value system; 6 questions already)
- ITIL4-FDN-d5s1 — 5.1 The service value chain and how the activities interconnect   (domain: Domain 5: Understand the activities of the service value chain, and how they interconnect; 6 questions already)
- ITIL4-FDN-d5s2 — 5.2 Plan, improve and engage   (domain: Domain 5: Understand the activities of the service value chain, and how they interconnect; 6 questions already)
- ITIL4-FDN-d5s3 — 5.3 Design and transition, obtain/build, and deliver and support   (domain: Domain 5: Understand the activities of the service value chain, and how they interconnect; 6 questions already)
- ITIL4-FDN-d6s1 — 6.1 The purposes of the practices, part one   (domain: Domain 6: Know the purpose and key terms of 15 ITIL practices; 9 questions already)
- ITIL4-FDN-d6s2 — 6.2 The purposes of the practices, part two   (domain: Domain 6: Know the purpose and key terms of 15 ITIL practices; 8 questions already)
- ITIL4-FDN-d6s3 — 6.3 The seven key terms and the distinctions between them   (domain: Domain 6: Know the purpose and key terms of 15 ITIL practices; 8 questions already)
- ITIL4-FDN-d7s1 — 7.1 Continual improvement and change enablement   (domain: Domain 7: Understand 7 ITIL practices; 8 questions already)
- ITIL4-FDN-d7s2 — 7.2 Incident management and problem management   (domain: Domain 7: Understand 7 ITIL practices; 8 questions already)
- ITIL4-FDN-d7s3 — 7.3 Service request management, the service desk and service level management   (domain: Domain 7: Understand 7 ITIL practices; 8 questions already)

## The questions already in the bank

Do not write these again. They are cut short so you can see the angle each one takes.

- ITIL4-FDN-d1s1: A council's housing committee pays for the repairs reporting service that residents use, and the director of h
- ITIL4-FDN-d1s1: Which two statements about services in ITIL 4 are correct? Select two answers. The scenario booklet is open in
- ITIL4-FDN-d1s1: You are revising your notes the evening before the ITIL 4 Foundation exam, and you have twenty minutes and a c
- ITIL4-FDN-d1s1: A housing service is delivered by a team that has no owner, no defined service level and no arrangement for ha
- ITIL4-FDN-d1s1: Which statement about service management is correct under the ITIL 4 Foundation syllabus? You are checking you
- ITIL4-FDN-d1s1: You are revising your notes the evening before the ITIL 4 Foundation exam, and you have twenty minutes and a c
- ITIL4-FDN-d1s1: A service desk agent notices that the same failures come back every Monday morning, and nobody has an arrangem
- ITIL4-FDN-d1s1: A manufacturer makes a physical device and sells it to a customer who uses it for years after the sale. Which 
- ITIL4-FDN-d1s2: A mortgage advice service gives every customer a decision within twenty minutes, but the adviser is often unav
- ITIL4-FDN-d1s2: A council's repairs service produces a work order, a completed repair and an invoice. The resident is satisfie
- ITIL4-FDN-d1s2: Which two statements about the value concepts are correct under the ITIL 4 Foundation syllabus? Select two ans
- ITIL4-FDN-d1s2: You are revising your notes the evening before the ITIL 4 Foundation exam, and you have twenty minutes and a c
- ITIL4-FDN-d1s2: A bank's mortgage advice service costs a fifth more than it did last year, and the reduction in arrears it was
- ITIL4-FDN-d1s2: Which statement about the organisation in the ITIL 4 value concepts is correct? The scenario booklet is open i
- ITIL4-FDN-d1s2: You are revising your notes the evening before the ITIL 4 Foundation exam, and you have twenty minutes and a c
- ITIL4-FDN-d1s3: A water utility's account manager notices that leak alerts sent at three in the morning are never read by the 
- ITIL4-FDN-d1s3: Which two statements about service relationships are correct under the ITIL 4 Foundation syllabus? Select two 
- ITIL4-FDN-d1s3: A council provides a housing allocation service to its own housing officers, and the officers are also the peo
- ITIL4-FDN-d1s3: You are revising your notes the evening before the ITIL 4 Foundation exam, and you have twenty minutes and a c
- ITIL4-FDN-d1s3: An organisation's service is technically sound, nobody has asked the customer what they need, and usage is dri
- ITIL4-FDN-d1s3: Which statement about the service boundary is correct under ITIL 4? You are checking your revision against the
- ITIL4-FDN-d1s3: You are revising your notes the evening before the ITIL 4 Foundation exam, and you have twenty minutes and a c
- ITIL4-FDN-d1s3: A customer complains that the service it buys is reliable but does not do the job, and the provider says the c
- ITIL4-FDN-d1s3: A council's water service is consumed by a bakery that has its own night shift, and the bakery's own staff do 
- ITIL4-FDN-d1s3: A service desk agent is asked what a service offering covers, and a colleague says it is the service and the i
- ITIL4-FDN-d2s1: A hospital trust is replacing a working service desk and a trusted change process because a consultancy has re
- ITIL4-FDN-d2s1: You are revising your notes the evening before the ITIL 4 Foundation exam. Which two principles are named in t
- ITIL4-FDN-d2s1: Which statement about the guiding principles is correct under the ITIL 4 Foundation syllabus? You are working 
- ITIL4-FDN-d2s1: A council automates its complaint handling because the manual process is slow, and the complaints are mostly a
- ITIL4-FDN-d2s1: Which two statements about how the guiding principles interact are correct? Select two answers. You are checki
- ITIL4-FDN-d2s1: A trust's board approves a programme measured against a compliance target rather than a service outcome. Which
- ITIL4-FDN-d2s1: You are revising your notes the evening before the ITIL 4 Foundation exam. Which two statements about the guid
- ITIL4-FDN-d2s2: A council promised its citizens a five-day wait for a routine housing repair, and its own data shows that repe
- ITIL4-FDN-d2s2: Which two statements about the guiding principles are correct? Select two answers. You are checking your revis
- ITIL4-FDN-d2s2: A council rolls out a new scheduling system to all twelve depots over two years, and the board will see a repo
- ITIL4-FDN-d2s2: You are revising your notes the evening before the ITIL 4 Foundation exam. Which statement about focus on valu
- ITIL4-FDN-d2s2: A team improves a service by changing the way a request is logged, measures the effect after eight weeks, and 
- ITIL4-FDN-d2s2: Which two things does learning outcome 2 of the ITIL 4 Foundation syllabus ask you to be able to do? Select tw
- ITIL4-FDN-d2s2: You are revising your notes the evening before the ITIL 4 Foundation exam. Which statement about progress iter
- ITIL4-FDN-d2s3: A council's planning department cut the time its officers spend on the phone in half by moving bookings online
- ITIL4-FDN-d2s3: A council is about to automate the confirmation of a booking that it has never redesigned, and the wait for a 
- ITIL4-FDN-d2s3: Which two statements about the guiding principles are correct? Select two answers. You are checking your revis
- ITIL4-FDN-d2s3: You are revising your notes the evening before the ITIL 4 Foundation exam. Which two statements about the last
- ITIL4-FDN-d2s3: A council's online booking system has added a reference number, a confirmation screen, an account number and a
- ITIL4-FDN-d2s3: A service desk has three suppliers behind it and the same fault is investigated three times. Which two things 
- ITIL4-FDN-d2s3: Which statement about think and work holistically is correct under the ITIL 4 Foundation syllabus? You are che
- ITIL4-FDN-d3s1: A council has trained its staff in ITIL 4, installed a new service desk tool and written an incident practice,
- ITIL4-FDN-d3s1: Which two statements about the four dimensions of service management are correct? Select two answers. The scen
- ITIL4-FDN-d3s1: You are revising your notes the evening before the ITIL 4 Foundation exam. Which two statements about the orga
- ITIL4-FDN-d3s1: A service desk's incident log is suspiciously short, and the second-line team says the first line never tells 
- ITIL4-FDN-d3s1: Which statement about the organisational structure that supports service delivery is correct? You are checking
- ITIL4-FDN-d3s1: You are revising your notes the evening before the ITIL 4 Foundation exam. Which statement about service roles
- ITIL4-FDN-d3s1: A council's service owner has the title but cannot change anything about the service without a committee. What
- ITIL4-FDN-d3s2: A hospital's radiology service depends on an imaging manufacturer, a cloud provider and a contract radiologist
- ITIL4-FDN-d3s2: Which two statements about the partners and suppliers dimension are correct? Select two answers. You are check
- ITIL4-FDN-d3s2: You are revising your notes the evening before the ITIL 4 Foundation exam. Which two statements about dependen
- ITIL4-FDN-d3s2: A trust's cloud contract has no clause about notifying the trust of an outage, and the trust finds out about o
- ITIL4-FDN-d3s2: Which statement about a partner is correct under the ITIL 4 Foundation syllabus? The syllabus is open on the d
- ITIL4-FDN-d3s2: You are revising your notes the evening before the ITIL 4 Foundation exam. Which statement about supplier depe
- ITIL4-FDN-d3s2: A service manager is asked whether the organisation should add a second supplier for a component that currentl
- ITIL4-FDN-d3s3: A bank's mortgage service runs on modern technology, and the customer waits a fortnight because three teams ha
- ITIL4-FDN-d3s3: Which two statements about the four dimensions are correct? Select two answers. The syllabus is open on the de
- ITIL4-FDN-d3s3: You are revising your notes the evening before the ITIL 4 Foundation exam. Which two statements about the info
- ITIL4-FDN-d3s3: A retailer has bought a new platform that removes the handovers between its three warehouses, and the service 
- ITIL4-FDN-d3s3: Which statement about end-to-end service is correct under the ITIL 4 Foundation syllabus? You are working thro
- ITIL4-FDN-d3s3: You are revising your notes the evening before the ITIL 4 Foundation exam. Which statement about processes is 
- ITIL4-FDN-d4s1: A utility has adopted the seventeen practices and drawn a service value chain, and the board asks what ties th
- ITIL4-FDN-d4s1: You are revising your notes the evening before the ITIL 4 Foundation exam. Which two statements about the serv
- ITIL4-FDN-d4s1: Which statement about the components of the service value system is correct under the ITIL 4 Foundation syllab
- ITIL4-FDN-d4s1: A council's board asks how the framework decides that a practice should exist at all. What is the best answer?
- ITIL4-FDN-d4s1: You are revising your notes the evening before the ITIL 4 Foundation exam. Which statement about governance in
- ITIL4-FDN-d4s1: Which two things does learning outcome 4 of the ITIL 4 Foundation syllabus ask you to be able to do? Select tw
- ITIL4-FDN-d4s2: A council's housing team answers nine hundred requests a year and a quarter of its effort goes on correcting w
- ITIL4-FDN-d4s2: Which two statements about the service value system are correct? Select two answers. The syllabus is open on t
- ITIL4-FDN-d4s2: You are revising your notes the evening before the ITIL 4 Foundation exam. Which statement about governance is
- ITIL4-FDN-d4s2: A service desk resolves a fault, the customer confirms that the service works, and the service level is met. T
- ITIL4-FDN-d4s2: A service organisation answers every request it receives within its target, and its users have said that the s
- ITIL4-FDN-d4s2: You are revising your notes the evening before the ITIL 4 Foundation exam. Which two statements about value ar
- ITIL4-FDN-d4s3: A retailer's orders wait nineteen hours in a queue between two teams, and no practice owns the hand-off. What 
- ITIL4-FDN-d4s3: You are revising your notes the evening before the ITIL 4 Foundation exam. Which two statements about the syst
- ITIL4-FDN-d4s3: Which statement about the relationship between the practices and the value streams is correct? You are working
- ITIL4-FDN-d4s3: You are revising your notes the evening before the ITIL 4 Foundation exam. Which statement about the service v
- ITIL4-FDN-d4s3: A council runs a weekly report on its internal stock-take process, and nobody has used it for a year. What doe
- ITIL4-FDN-d4s3: You are revising your notes the evening before the ITIL 4 Foundation exam. Which two statements about how the 
- ITIL4-FDN-d5s1: A council's housing service is being redesigned while the current one is still running, and the officers are c
- ITIL4-FDN-d5s1: You are revising your notes the evening before the ITIL 4 Foundation exam. Which two activities are part of th
- ITIL4-FDN-d5s1: Which statement about the value streams that the service value chain supports is correct? You are working thro
- ITIL4-FDN-d5s1: You are revising your notes the evening before the ITIL 4 Foundation exam. Which statement about the six activ
- ITIL4-FDN-d5s1: A manufacturer's engineering team is working out what to build next year while the production line is being re
- ITIL4-FDN-d5s1: You are revising your notes the evening before the ITIL 4 Foundation exam. Which two things does learning outc
- ITIL4-FDN-d5s2: A supermarket chain's loyalty app is unusable on a slow connection, and nobody had said so before the chain re
- ITIL4-FDN-d5s2: Which two statements about the plan, improve and engage activities are correct? Select two answers. The syllab
- ITIL4-FDN-d5s2: You are revising your notes the evening before the ITIL 4 Foundation exam. Which statement about the improve a
- ITIL4-FDN-d5s2: You are revising your notes the evening before the ITIL 4 Foundation exam. Which statement about the engage ac
- ITIL4-FDN-d5s2: You are revising your notes the evening before the ITIL 4 Foundation exam. Which two statements about the acti
- ITIL4-FDN-d5s2: A hospital's planning team spends its time on the annual plan and has no capacity to improve anything. The boa
- ITIL4-FDN-d5s3: A council replaces its street lighting control system and treats the go-live date as the end of the project, w
- ITIL4-FDN-d5s3: Which two statements about the obtain/build activity are correct? Select two answers. The scenario booklet is 
- ITIL4-FDN-d5s3: You are revising your notes the evening before the ITIL 4 Foundation exam. Which statement about the deliver a
- ITIL4-FDN-d5s3: You are revising your notes the evening before the ITIL 4 Foundation exam. Which two statements about transiti
- ITIL4-FDN-d5s3: A hospital bought a monitoring system from a supplier and the interface to the hospital's own systems is still
- ITIL4-FDN-d5s3: You are revising your notes the evening before the ITIL 4 Foundation exam. Which two statements about the chai
- ITIL4-FDN-d6s1: A utility cannot answer the regulator's question about which equipment is under warranty. Which practice exist
- ITIL4-FDN-d6s1: Which two statements about the purposes of the ITIL practices are correct? Select two answers. The scenario bo
- ITIL4-FDN-d6s1: A council releases a new version of its customer system on a Friday evening and a batch of updates fails, so t
- ITIL4-FDN-d6s1: You are revising your notes the evening before the ITIL 4 Foundation exam. Which two purposes of the practices
- ITIL4-FDN-d6s1: A hospital's supplier has delivered a monitoring system and the hospital is now responsible for integrating it
- ITIL4-FDN-d6s1: A council's monitoring shows that a sensor network produces thousands of messages a day, most of them unremark
- ITIL4-FDN-d6s1: A retail group's own IT assets are recorded in a spreadsheet that was last updated in 2019, and a supplier's p
- ITIL4-FDN-d6s1: Which statement about release management and deployment management is correct? The syllabus is open on the des
- ITIL4-FDN-d6s1: You are revising your notes the evening before the ITIL 4 Foundation exam. Which statement about the practice 
- ITIL4-FDN-d6s2: The same fault is reported by four teams in a month, and each time the incident team restores it and closes th
- ITIL4-FDN-d6s2: A resident calls the contact centre to ask for a copy of a document, and the call is logged as an incident and
- ITIL4-FDN-d6s2: You are revising your notes the evening before the ITIL 4 Foundation exam. Which two purposes of the incident 
- ITIL4-FDN-d6s2: A hospital replaces the system the nurses use and two of them refuse to use the new one, so the old system sta
- ITIL4-FDN-d6s2: The service desk at a council is a single point of contact that logs the calls and passes them on. What is the
- ITIL4-FDN-d6s2: You are revising your notes the evening before the ITIL 4 Foundation exam. Which statement about the purposes 
- ITIL4-FDN-d6s2: Which two statements about the practices behind the contact centre are correct? Select two answers. The syllab
- ITIL4-FDN-d6s2: A council's problem practice has found the cause of a recurring fault and published a workaround, and the inci
- ITIL4-FDN-d6s3: A batch job fails on a record with an unusual character, and the service desk knows both the cause and a way o
- ITIL4-FDN-d6s3: Which two statements about the key terms are correct? Select two answers. You are working through your revisio
- ITIL4-FDN-d6s3: A university's laptops are recorded in the asset register, and the laptops are not part of the service the stu
- ITIL4-FDN-d6s3: The service desk sees an event on the monitoring that is significant but not a fault. Which practice decides w
- ITIL4-FDN-d6s3: You are revising your notes the evening before the ITIL 4 Foundation exam. Which two statements about the key 
- ITIL4-FDN-d6s3: An organisation changes the wording of an email template, and the change is small but it alters what the custo
- ITIL4-FDN-d6s3: A building's lifts are maintained by a contractor, and the lifts are in the service the residents use. Which t
- ITIL4-FDN-d6s3: You are revising your notes the evening before the ITIL 4 Foundation exam. Which statement about the key terms
- ITIL4-FDN-d7s1: A council's contact centre has forty identified improvements and no record of them, and the same three come up
- ITIL4-FDN-d7s1: A council's contact centre team has made two changes and measured neither of them, and the board asks what has
- ITIL4-FDN-d7s1: A council's new case management system was deployed successfully, and the officers still keep a spreadsheet be
- ITIL4-FDN-d7s1: You are revising your notes the evening before the ITIL 4 Foundation exam. Which two statements about these tw
- ITIL4-FDN-d7s1: The improvement backlog at a council has forty items, and the team has fixed four of them. The board asks how 
- ITIL4-FDN-d7s1: A hospital's new system is technically sound and the deployment was on time, and the staff are still using the
- ITIL4-FDN-d7s1: You are revising your notes the evening before the ITIL 4 Foundation exam. Which two statements are correct? S
- ITIL4-FDN-d7s1: Which statement about the continual improvement practice is correct under the ITIL 4 Foundation syllabus? The 
- ITIL4-FDN-d7s2: A bank knows that its payment system fails every Monday at nine, and the service desk restores it every time. 
- ITIL4-FDN-d7s2: A user cannot log in because a certificate on the server has expired, and the service desk replaces it. What s
- ITIL4-FDN-d7s2: You are revising your notes the evening before the ITIL 4 Foundation exam. Which two statements about the inci
- ITIL4-FDN-d7s2: A service desk has two incidents with the same impact, and one is far more urgent. What determines which is wo
- ITIL4-FDN-d7s2: A council's service desk knows the cause of a recurring fault and has a workaround, but the fault is still hap
- ITIL4-FDN-d7s2: You are revising your notes the evening before the ITIL 4 Foundation exam. Which two statements about incident
- ITIL4-FDN-d7s2: A university has a service that is restored quickly every time it fails, and the users have stopped complainin
- ITIL4-FDN-d7s2: Which statement about the difference between the incident and problem practices is correct? The syllabus is op
- ITIL4-FDN-d7s3: A resident telephones the housing portal because the direct debit on their rent has not been set up as they ex
- ITIL4-FDN-d7s3: Which two statements about the service desk practice are correct? Select two answers. The scenario booklet is 
- ITIL4-FDN-d7s3: A council's service level report shows the portal available ninety-nine per cent of the time, and the resident
- ITIL4-FDN-d7s3: You are revising your notes the evening before the ITIL 4 Foundation exam. Which two statements are correct? S
- ITIL4-FDN-d7s3: A university wants to publish a service level it has never measured, because the customers have asked for a co
- ITIL4-FDN-d7s3: Which statement about the three practices in this lesson is correct? The scenario booklet is open in front of 
- ITIL4-FDN-d7s3: Which two things does learning outcome 7 of the ITIL 4 Foundation syllabus ask you to be able to do? Select tw
- ITIL4-FDN-d7s3: You are revising your notes the evening before the ITIL 4 Foundation exam. Which statement about the service c

## What to hand back

The JSON object, exactly as specified above, with 40 questions in
it. Nothing else except the two short lines of self-check at the end.
