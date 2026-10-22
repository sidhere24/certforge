# SF-LS-AGENTFORCE — Salesforce Certified Agentforce Life Sciences Consultant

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

- **Exam code:** SF-LS-AGENTFORCE
- **Course slug:** salesforce-agentforce-life-sciences-consultant
- **Examining body:** Salesforce
- **The bank has 164 questions. The floor is 300, so it needs 136 more — this round should bring 40.**

## The published blueprint

Foundations and Administration (36%)
Engagement Planning (21%)
Engagement Execution (28%)
Sampling Inventory Management (15%)

## Where the facts come from

- examGuide: https://help.salesforce.com/s/articleView?id=005305357&language=en_US&type=1
- certificationPage: https://trailhead.salesforce.com/credentials/agentforcelifesciences
- trailheadAcademy: https://trailheadacademy.salesforce.com/certificate/exam-agentforce-life-sciences-consultant---Als-Con-201
- vendorBlog: https://www.salesforce.com/blog/agentforce-life-sciences-consultant-certification/
- studyTrail: https://trailhead.salesforce.com/content/learn/trails/prepare-for-your-salesforce-agentforce-life-sciences-consultant-exam
- sampleQuestions: null

Write questions that fit the blueprint above. If a question needs a fact the blueprint
does not cover, it does not belong in this bank.

## The lessons, and where the questions go

Put every question into one of these lessons using its source key in "k". Spread the
questions across the lessons in proportion to how much of the syllabus each one covers,
and give every lesson at least one.

- SF-LS-AGENTFORCE-d1s1 — NaN 1.1 Account and Relationship Master Data for HCPs and HCOs   (domain: Domain 1: Foundations and Administration; 15 questions already)
- SF-LS-AGENTFORCE-d1s2 — NaN 1.2 Setting Up and Troubleshooting the Agentforce Life Sciences Mobile App   (domain: Domain 1: Foundations and Administration; 15 questions already)
- SF-LS-AGENTFORCE-d1s3 — NaN 1.3 Security, Consent and Subscription Management   (domain: Domain 1: Foundations and Administration; 15 questions already)
- SF-LS-AGENTFORCE-d1s4 — NaN 1.4 Territories, Agentforce Configuration, Content and Reporting   (domain: Domain 1: Foundations and Administration; 15 questions already)
- SF-LS-AGENTFORCE-d2s1 — NaN 2.1 Activity Plans, Territory Targets and Progress Tracking   (domain: Domain 2: Engagement Planning; 9 questions already)
- SF-LS-AGENTFORCE-d2s2 — NaN 2.2 HCP and HCO Visit Calendars and Time Off Territory Rules   (domain: Domain 2: Engagement Planning; 9 questions already)
- SF-LS-AGENTFORCE-d2s3 — NaN 2.3 Key Account Management Plans for Strategic Accounts   (domain: Domain 2: Engagement Planning; 8 questions already)
- SF-LS-AGENTFORCE-d2s4 — NaN 2.4 Out-of-the-Box Agentforce Features and Next Best   (domain: Domain 2: Engagement Planning; 8 questions already)
- SF-LS-AGENTFORCE-d3s1 — NaN 3.1 Configuring Remote Engagement Capabilities   (domain: Domain 3: Engagement Execution; 11 questions already)
- SF-LS-AGENTFORCE-d3s2 — NaN 3.2 The End-to-End Visit Lifecycle   (domain: Domain 3: Engagement Execution; 12 questions already)
- SF-LS-AGENTFORCE-d3s3 — NaN 3.3 Medical Insights: Capture and Sharing   (domain: Domain 3: Engagement Execution; 12 questions already)
- SF-LS-AGENTFORCE-d3s4 — NaN 3.4 Creating and Managing Formal Medical Inquiries   (domain: Domain 3: Engagement Execution; 11 questions already)
- SF-LS-AGENTFORCE-d4s1 — NaN 4.1 Sample Limits and Allocations   (domain: Domain 4: Sampling Inventory Management; 8 questions already)
- SF-LS-AGENTFORCE-d4s2 — NaN 4.2 GxP Standards and the Sample Disbursement Process   (domain: Domain 4: Sampling Inventory Management; 8 questions already)
- SF-LS-AGENTFORCE-d4s3 — NaN 4.3 Inventory Counting, Adjustment and Audits   (domain: Domain 4: Sampling Inventory Management; 8 questions already)

## The questions already in the bank

Do not write these again. They are cut short so you can see the angle each one takes.

- SF-LS-AGENTFORCE-d1s1: A pharma company imports practitioner records from three regional systems and finds 340 entries named after th
- SF-LS-AGENTFORCE-d1s1: A medical science liaison covers 120 hospital sites. One physician practises at two of them, holds a prescribi
- SF-LS-AGENTFORCE-d1s1: A client asks where a representative should be allowed to log a sample handover. The prescriber practises at t
- SF-LS-AGENTFORCE-d1s1: The client moves a hospital group from the South East territory to the North West. Field access, visit targets
- SF-LS-AGENTFORCE-d1s1: The consultant is running the discovery workshop that decides how master data will be built for a new life sci
- SF-LS-AGENTFORCE-d1s1: An HCO record exists for a community clinic, but no HCP is affiliated to it after two months of field use, and
- SF-LS-AGENTFORCE-d1s1: A distributor asks whether the hospital group and its three sites should be separate Accounts, and the consult
- SF-LS-AGENTFORCE-d1s1: Before the first field deployment the consultant is asked to sign off the master data that has been loaded. Wh
- SF-LS-AGENTFORCE-d1s1: The client asks where a specialist who splits time between a university hospital and a private clinic should a
- SF-LS-AGENTFORCE-d1s1: A quality reviewer asks the consultant to justify the master data design for a regulated life sciences client.
- SF-LS-AGENTFORCE-d1s1: A medical affairs team wants to know which hospital systems gained a practitioner affiliation last quarter, so
- SF-LS-AGENTFORCE-d1s1: A field team in the North West territory can see accounts belonging to the South East territory when they sear
- SF-LS-AGENTFORCE-d1s1: The client wants prescribers counted once per hospital system for a market access model, while the field organ
- SF-LS-AGENTFORCE-d1s1: An HCP record holds a single free-text field listing every practice address the professional has used over ten
- SF-LS-AGENTFORCE-d1s1: The client has two Account hierarchies for the same hospital group: one for commercial reporting and one for c
- SF-LS-AGENTFORCE-d1s2: A client wants to change what a representative sees on the visit screen of the Agentforce Life Sciences mobile
- SF-LS-AGENTFORCE-d1s2: A representative is in a hospital with no mobile signal and has to complete a visit that the client will later
- SF-LS-AGENTFORCE-d1s2: A representative phones to say that her visit history is empty every time she opens the application on her tab
- SF-LS-AGENTFORCE-d1s2: The client wants two kinds of visit on the mobile application: a detailed face-to-face clinical visit and a sh
- SF-LS-AGENTFORCE-d1s2: A representative changed a visit note on her tablet while the same visit was updated by her manager in the off
- SF-LS-AGENTFORCE-d1s2: A life sciences client is preparing the mobile application for sixty representatives across three territories.
- SF-LS-AGENTFORCE-d1s2: A sample disbursement was recorded on a tablet in a clinic with no signal, and the client later reports that t
- SF-LS-AGENTFORCE-d1s2: A new representative can sign in to the mobile application but sees none of the accounts for her new territory
- SF-LS-AGENTFORCE-d1s2: The client asks for eleven fields and nine related lists on the visit screen, because every one of them was re
- SF-LS-AGENTFORCE-d1s2: The client says a captured visit needs to carry the capture time, the user and the device in the record, becau
- SF-LS-AGENTFORCE-d1s2: A life sciences client requires a second identity check when a representative signs in to the mobile applicati
- SF-LS-AGENTFORCE-d1s2: The consultant is asked what a representative must have on the tablet before a first visit to a hospital with 
- SF-LS-AGENTFORCE-d1s2: Which two statements about the Agentforce Life Sciences mobile application are correct for a consultant to rec
- SF-LS-AGENTFORCE-d1s2: A manager asks whether the consultant can shorten the mobile configuration work by giving every territory its 
- SF-LS-AGENTFORCE-d1s2: A representative reports that she cannot open a healthcare professional she visited yesterday, although the vi
- SF-LS-AGENTFORCE-d1s3: A life sciences client wants medical science liaisons to see healthcare professional and medical inquiry recor
- SF-LS-AGENTFORCE-d1s3: A representative captures a visit and records that the healthcare professional asked to receive product inform
- SF-LS-AGENTFORCE-d1s3: The client wants a consent record for a healthcare professional who agreed to be contacted about a market rese
- SF-LS-AGENTFORCE-d1s3: A healthcare professional asks a representative to stop sending email but says nothing about post or phone cal
- SF-LS-AGENTFORCE-d1s3: An inspector asks the client to show which healthcare professionals were contacted by email in the last quarte
- SF-LS-AGENTFORCE-d1s3: A field team needs to see the accounts in their own territory, and their manager needs to see the whole region
- SF-LS-AGENTFORCE-d1s3: A healthcare professional record holds a field the client treats as sensitive, and medical users can open the 
- SF-LS-AGENTFORCE-d1s3: A representative reports that an email was sent last week to a healthcare professional who had asked not to re
- SF-LS-AGENTFORCE-d1s3: The client asks whether administrators should be able to read every healthcare professional record so that the
- SF-LS-AGENTFORCE-d1s3: A client wants one consent to cover product information, a clinical study invitation and a patient support pro
- SF-LS-AGENTFORCE-d1s3: The client wants to know whether a healthcare professional can still be contacted after the person asked not t
- SF-LS-AGENTFORCE-d1s3: A representative has captured a visit where the healthcare professional asked for no further email but accepte
- SF-LS-AGENTFORCE-d1s3: The client asks the consultant how they will prove at audit that a consent was properly captured in the field.
- SF-LS-AGENTFORCE-d1s3: A medical science liaison needs to see a healthcare professional record and a medical inquiry, but not the ter
- SF-LS-AGENTFORCE-d1s3: The consultant reviews a project where the field team can see every account in the organisation and every heal
- SF-LS-AGENTFORCE-d1s4: A client has four territories and a list of national accounts that no single territory owns. Which configurati
- SF-LS-AGENTFORCE-d1s4: A hospital in the North West territory is eligible for two of the client product lines and not for the third. 
- SF-LS-AGENTFORCE-d1s4: The client asks what happens if the field organisation is switched on before the master data and the territory
- SF-LS-AGENTFORCE-d1s4: A representative asks why a slide from last year is no longer available in the presentation builder, and asks 
- SF-LS-AGENTFORCE-d1s4: The client wants representatives to email material to a healthcare professional after a visit, and asks what t
- SF-LS-AGENTFORCE-d1s4: A client dashboard shows that reach in the North West territory is a third of what the team reports by hand. W
- SF-LS-AGENTFORCE-d1s4: The client asks where its industry metrics should be assembled so that regional managers and the national team
- SF-LS-AGENTFORCE-d1s4: A manager asks why a representative can present material that the medical review team approved for a different
- SF-LS-AGENTFORCE-d1s4: A client wants a report that answers how many prescribers each representative reached in the quarter, broken d
- SF-LS-AGENTFORCE-d1s4: The client is reorganising its regions and wants accounts to move to the new territories without anyone touchi
- SF-LS-AGENTFORCE-d1s4: Which two statements about the content model in a life sciences implementation are correct for a consultant to
- SF-LS-AGENTFORCE-d1s4: A client asks the consultant to add a field on the account that holds the number of prescribers reached this q
- SF-LS-AGENTFORCE-d1s4: A field organisation asks why an account is visible to a representative in a neighbouring territory. The consu
- SF-LS-AGENTFORCE-d1s4: Which two features does the consultant expect to configure before a life sciences field organisation goes live
- SF-LS-AGENTFORCE-d1s4: A client says the sales director wants a daily list of accounts that no representative has touched in ninety d
- SF-LS-AGENTFORCE-d2s1: A client asks for an Activity Plan for the North West territory for the next quarter, covering calls and visit
- SF-LS-AGENTFORCE-d2s1: A field manager notices that a territory is behind on its visit target but ahead on its call target. Which two
- SF-LS-AGENTFORCE-d2s1: Which two statements about an Activity Plan are correct for a consultant to record in the design notes before 
- SF-LS-AGENTFORCE-d2s1: A brand manager wants the plan to show what the activity is meant to achieve, not only how many calls to make.
- SF-LS-AGENTFORCE-d2s1: The client wants the manager of a territory to see the gap between planned and recorded activity without build
- SF-LS-AGENTFORCE-d2s1: A client review meeting turns into an argument about whose numbers are right, and the regional manager wants i
- SF-LS-AGENTFORCE-d2s1: The consultant reviews a project where each representative has their own Activity Plan and the territory has n
- SF-LS-AGENTFORCE-d2s1: A brand launch is planned for a quarter and the client expects visits to rise by half across the affected terr
- SF-LS-AGENTFORCE-d2s1: The consultant is asked what a manager needs in order to run a review of an Activity Plan properly, so that th
- SF-LS-AGENTFORCE-d2s2: A representative is on leave from the North West territory but is still covering the North East territory as n
- SF-LS-AGENTFORCE-d2s2: A planner books a visit with a healthcare professional who has already been called the agreed number of times 
- SF-LS-AGENTFORCE-d2s2: Which two statements about the difference between a calendar and an Activity Plan are correct for the consulta
- SF-LS-AGENTFORCE-d2s2: A planner sees a conflict raised because the proposed visit falls in a period when the covering representative
- SF-LS-AGENTFORCE-d2s2: The client has just launched a new product and every representative wants to visit every healthcare profession
- SF-LS-AGENTFORCE-d2s2: A regional manager wants to confirm that the territory is covered in the next month before the launch week sta
- SF-LS-AGENTFORCE-d2s2: The consultant reviews a deployment where the TOT rules are configured but the time off records were never cre
- SF-LS-AGENTFORCE-d2s2: A client asks why the platform needs the time off rules at all, when the team already knows who is away from e
- SF-LS-AGENTFORCE-d2s2: The consultant runs a planning configuration review for a life sciences field organisation at the end of a lau
- SF-LS-AGENTFORCE-d2s3: A client asks the consultant why the KAM Plan for a strategic hospital group is not simply the Activity Plan f
- SF-LS-AGENTFORCE-d2s3: A KAM Plan for a hospital group is written at the group level, but the engagements happen at two individual si
- SF-LS-AGENTFORCE-d2s3: The consultant reviews a KAM Plan whose tactical activities total more days than the territory can supply in t
- SF-LS-AGENTFORCE-d2s3: Which two statements about tracking a KAM Plan are correct for a consultant to explain to an account team that
- SF-LS-AGENTFORCE-d2s3: An account team asks why the KAM Plan for their strategic hospital group lists stakeholders separately from th
- SF-LS-AGENTFORCE-d2s3: A client has a KAM Plan with twelve activities and no objectives, and the team reports that the account is wel
- SF-LS-AGENTFORCE-d2s3: The account team wants the KAM Plan reviewed every quarter with the objective progress, the activity status an
- SF-LS-AGENTFORCE-d2s3: Which two statements about a KAM Plan are correct for the consultant to record in the design notes for a life 
- SF-LS-AGENTFORCE-d2s4: A client says the platform features arrive out of the box, so there is nothing for the consultant to configure
- SF-LS-AGENTFORCE-d2s4: Which two settings does the consultant identify as the ones that decide whether an agentic feature gives the f
- SF-LS-AGENTFORCE-d2s4: The consultant is asked which compliance rules have to be configured as guardrails on a next best action featu
- SF-LS-AGENTFORCE-d2s4: A representative complains that the recommended action does not fit the day they are actually having. Which tw
- SF-LS-AGENTFORCE-d2s4: A client asks what the prebuilt summary of an account gives a representative before a visit, and what it is ac
- SF-LS-AGENTFORCE-d2s4: The consultant reviews an agentic feature after its first month in the field and finds that the recommendation
- SF-LS-AGENTFORCE-d2s4: Which two statements about Next Best Action are correct for a consultant to record in the design notes for a l
- SF-LS-AGENTFORCE-d2s4: A client wants the agentic feature to read every record in the organisation, on the argument that more informa
- SF-LS-AGENTFORCE-d3s1: A client asks whether a telephone engagement with a healthcare professional can be recorded as a visit so that
- SF-LS-AGENTFORCE-d3s1: The client is enabling remote engagement for sixty medical representatives and asks the consultant what has to
- SF-LS-AGENTFORCE-d3s1: A healthcare professional has agreed to be contacted by telephone and has declined email. A representative wan
- SF-LS-AGENTFORCE-d3s1: A field manager notices that remote engagements have filled days that the Activity Plan had promised for visit
- SF-LS-AGENTFORCE-d3s1: Which two statements about remote engagement are correct for the consultant to record in the design notes befo
- SF-LS-AGENTFORCE-d3s1: A client asks what a representative may capture during a remote engagement with a healthcare professional, and
- SF-LS-AGENTFORCE-d3s1: A representative asks whether a planned virtual meeting can be booked over the top of a visit that is already 
- SF-LS-AGENTFORCE-d3s1: The consultant reviews a project where the medical team works remotely and the commercial team works in person
- SF-LS-AGENTFORCE-d3s1: A client wants remote engagement to count towards the reach figure that the commercial team reports to the boa
- SF-LS-AGENTFORCE-d3s1: A representative says she cannot open the healthcare professional record during a remote engagement because th
- SF-LS-AGENTFORCE-d3s1: Which two things does the consultant expect a life sciences client to have decided and recorded before a remot
- SF-LS-AGENTFORCE-d3s2: A representative has completed a visit but left the products discussed empty because the doctor asked a questi
- SF-LS-AGENTFORCE-d3s2: A client says the sample handed over at a visit should be recorded in a separate inventory spreadsheet so that
- SF-LS-AGENTFORCE-d3s2: Which two statements about the end-to-end visit lifecycle are correct for the consultant to record in the desi
- SF-LS-AGENTFORCE-d3s2: A representative prepares for a visit in a hospital she has not called at for six months and asks the consulta
- SF-LS-AGENTFORCE-d3s2: A client wants the representative to record who else attended a hospital group visit, including a colleague fr
- SF-LS-AGENTFORCE-d3s2: A consultant checks a completed visit at random and finds that it records who was met and what was discussed, 
- SF-LS-AGENTFORCE-d3s2: The client asks what happens when a sample limit is exceeded during a visit, and wants to know whether the fie
- SF-LS-AGENTFORCE-d3s2: Which two things does the consultant say the organisation gets from the structured visit capture that a free-t
- SF-LS-AGENTFORCE-d3s2: A client says that the visit record should always be created from the account rather than from the calendar. W
- SF-LS-AGENTFORCE-d3s2: The consultant asks a representative what she did with the follow-up item that was created at the end of a vis
- SF-LS-AGENTFORCE-d3s2: A client asks why the representative has to record the reactions to a product during the visit rather than sum
- SF-LS-AGENTFORCE-d3s2: The consultant reviews a deployment where visits are recorded, but the marketing items handed over during thos
- SF-LS-AGENTFORCE-d3s3: A medical science liaison hears a physician describe a difficulty with administering an existing treatment. Wh
- SF-LS-AGENTFORCE-d3s3: A physician asks a commercial representative to send written information about a clinical study that the clien
- SF-LS-AGENTFORCE-d3s3: Which two statements about medical insights are correct for a consultant to record in the design notes for a p
- SF-LS-AGENTFORCE-d3s3: A client asks how the organisation will report on the medical inquiries its field teams have raised over a qua
- SF-LS-AGENTFORCE-d3s3: A representative captures an insight during a visit and then tells the consultant that nobody has picked it up
- SF-LS-AGENTFORCE-d3s3: A client wants field representatives to share their medical insights with everyone by email so that nothing is
- SF-LS-AGENTFORCE-d3s3: A physician describes an unmet need in the management of a condition the client treats. Which two answers desc
- SF-LS-AGENTFORCE-d3s3: Which two things does the consultant say the organisation gets from capturing insights as structured records r
- SF-LS-AGENTFORCE-d3s3: A client has a field organisation of commercial representatives and a separate medical affairs function. Which
- SF-LS-AGENTFORCE-d3s3: A representative says she is reluctant to record that a physician asked for information, because last year her
- SF-LS-AGENTFORCE-d3s3: The consultant reviews a territory where no insights were captured for two months, while the visits recorded n
- SF-LS-AGENTFORCE-d3s3: A client wants to know which hospital sites are generating the most requests for information in the territory.
- SF-LS-AGENTFORCE-d3s4: A physician telephones the service centre and asks for the study data behind a claim a representative made las
- SF-LS-AGENTFORCE-d3s4: A representative is asked a question about a clinical trial the client sponsored and says the answer is in the
- SF-LS-AGENTFORCE-d3s4: Which two statements about a formal medical inquiry are correct for the consultant to record in the design not
- SF-LS-AGENTFORCE-d3s4: A client asks how it will know when an inquiry is going to miss the turnaround it has set for the medical info
- SF-LS-AGENTFORCE-d3s4: A physician reports that a sample they received from the field looked damaged when they opened the packet at t
- SF-LS-AGENTFORCE-d3s4: A client says the field team should be allowed to answer questions from the approved brochures so that physici
- SF-LS-AGENTFORCE-d3s4: The consultant asks why a closed inquiry has to carry the recorded response rather than just a closed state on
- SF-LS-AGENTFORCE-d3s4: Which two things does the consultant say a formal inquiry system gives a pharmaceutical client that an informa
- SF-LS-AGENTFORCE-d3s4: A client wants to see which professionals are generating the most inquiries in a territory over the last year.
- SF-LS-AGENTFORCE-d3s4: A consultant finds closed inquiries with no recorded response in a client system during an inspection walkthro
- SF-LS-AGENTFORCE-d3s4: A client asks the consultant how the inquiry process fits with the promotional work that the field team does e
- SF-LS-AGENTFORCE-d4s1: A client launches a product into a market where the rules restrict how much sample may be handed to a healthca
- SF-LS-AGENTFORCE-d4s1: A representative is about to hand over samples that would exceed the quantity limit for that healthcare profes
- SF-LS-AGENTFORCE-d4s1: Which two statements about sample limits and allocations are correct for the consultant to record in the desig
- SF-LS-AGENTFORCE-d4s1: A client wants every sample handover to carry a signature from the healthcare professional who receives the pr
- SF-LS-AGENTFORCE-d4s1: A client finds that the stock in one territory does not match the sum of the handovers recorded against it at 
- SF-LS-AGENTFORCE-d4s1: The consultant reviews a launch where representatives were given one limit for the whole portfolio because the
- SF-LS-AGENTFORCE-d4s1: A client asks where the stock that has been allocated to a territory but not yet distributed should sit. Which
- SF-LS-AGENTFORCE-d4s1: Which two things does the consultant say the organisation gets from configuring sample limits and allocations 
- SF-LS-AGENTFORCE-d4s2: A client operates in three markets with different sample rules and wants one workflow to cover all of them. Wh
- SF-LS-AGENTFORCE-d4s2: A representative hands over a sample in a clinic and writes the confirmation up at the end of the week instead
- SF-LS-AGENTFORCE-d4s2: Which two statements about the end-to-end sample disbursement process are correct for the consultant to record
- SF-LS-AGENTFORCE-d4s2: A client ships samples directly to a healthcare professional rather than handing them over in person. Which tw
- SF-LS-AGENTFORCE-d4s2: A client finds a stock movement that no handover record explains at the end of the month reconciliation. Which
- SF-LS-AGENTFORCE-d4s2: A client asks what the organisation should do with a handover that could not be completed because a check fail
- SF-LS-AGENTFORCE-d4s2: Which two things does the consultant say a good practice sampling workflow gives the organisation that an ad h
- SF-LS-AGENTFORCE-d4s2: An inspector asks the client to produce the evidence for one sample handover from three years ago. Which two a
- SF-LS-AGENTFORCE-d4s3: A client wants its quarterly stock counts to be independent evidence that the sample position is correct at th
- SF-LS-AGENTFORCE-d4s3: A client finds a difference of four units during a count and asks what to do about it. Which two answers descr
- SF-LS-AGENTFORCE-d4s3: Which two statements about inventory adjustments are correct for the consultant to record in the design notes 
- SF-LS-AGENTFORCE-d4s3: A client wants its sample dashboards to show a single total for the whole organisation and nothing else at all
- SF-LS-AGENTFORCE-d4s3: A client has an inspector visit next month and has never produced evidence for a sample handover from two year
- SF-LS-AGENTFORCE-d4s3: A client asks what an audit of the sampling operation should test in the organisation. Which two answers descr
- SF-LS-AGENTFORCE-d4s3: Which two things does the consultant say the reporting on the full lifecycle of sample stock has to cover for 
- SF-LS-AGENTFORCE-d4s3: A client says its representatives may correct the recorded stock themselves when they find a difference in a c

## What to hand back

The JSON object, exactly as specified above, with 40 questions in
it. Nothing else except the two short lines of self-check at the end.
