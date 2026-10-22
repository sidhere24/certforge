# RAPS-RAC-DRUGS — RAPS Regulatory Affairs Certification - Pharmaceuticals (RAC-Drugs)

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

- **Exam code:** RAPS-RAC-DRUGS
- **Course slug:** raps-rac-drugs
- **Examining body:** RAPS (Regulatory Affairs Professionals Society)
- **The bank has 167 questions. The floor is 300, so it needs 133 more — this round should bring 40.**

## The published blueprint

Regulatory Intelligence and Research (approximately 27%)
Submissions (approximately 27%)
Collaboration (approximately 13%)
Strategy (approximately 22%)
Project Management (approximately 11%)

## Where the facts come from

- candidateGuide: https://www.raps.org/static/7686c439-98ed-42d9-86f0bbe9be2db997/e6feeba3-f9cf-4cb3-a4342ec331223da4/2026-RAC-Drugs-Candidate-Guide.pdf
- contentOutline: https://media.raps.org/m/2836b2437094298d/original/2026-RAC-Drugs-Content-Outline.pdf
- examOverview: https://www.raps.org/certifications/rac/exam-overview
- sampleQuestions: null

Write questions that fit the blueprint above. If a question needs a fact the blueprint
does not cover, it does not belong in this bank.

## The lessons, and where the questions go

Put every question into one of these lessons using its source key in "k". Spread the
questions across the lessons in proportion to how much of the syllabus each one covers,
and give every lesson at least one.

- RAPS-RAC-DRUGS-d1s1 — 1.1 Development Requirements and the Guidance That Applies   (domain: Domain 1: Regulatory Intelligence and Research; 13 questions already)
- RAPS-RAC-DRUGS-d1s2 — 1.2 Regulatory Pathways, Timelines and Health Authority Systems   (domain: Domain 1: Regulatory Intelligence and Research; 16 questions already)
- RAPS-RAC-DRUGS-d1s3 — 1.3 Reading Regulatory Decisions, Advising Through the Lifecycle and Global Scope   (domain: Domain 1: Regulatory Intelligence and Research; 16 questions already)
- RAPS-RAC-DRUGS-d2s1 — 2.1 Analysing Submission Requirements   (domain: Domain 2: Submissions; 13 questions already)
- RAPS-RAC-DRUGS-d2s2 — 2.2 Preparing Regulatory Submission Packages   (domain: Domain 2: Submissions; 14 questions already)
- RAPS-RAC-DRUGS-d2s3 — 2.3 Managing the Regulatory Lifecycle and Reporting Notifiable Events   (domain: Domain 2: Submissions; 14 questions already)
- RAPS-RAC-DRUGS-d3s1 — 3.1 Advising Research and Development Programmes   (domain: Domain 3: Collaboration; 8 questions already)
- RAPS-RAC-DRUGS-d3s2 — 3.2 Participating in Cross-Functional Product Teams and Advising Stakeholders   (domain: Domain 3: Collaboration; 9 questions already)
- RAPS-RAC-DRUGS-d3s3 — 3.3 Risk Management, Inspections and Legal Liability   (domain: Domain 3: Collaboration; 7 questions already)
- RAPS-RAC-DRUGS-d4s1 — 4.1 Risk/Benefit and Gap Assessments Against Regulatory Requirements   (domain: Domain 4: Strategy; 12 questions already)
- RAPS-RAC-DRUGS-d4s2 — 4.2 Responding to Regulatory Authority Queries and Actions   (domain: Domain 4: Strategy; 12 questions already)
- RAPS-RAC-DRUGS-d4s3 — 4.3 Post-Marketing Commitments and Health Authority Meetings   (domain: Domain 4: Strategy; 12 questions already)
- RAPS-RAC-DRUGS-d5s1 — 5.1 Regulatory Trackers, Databases and Timelines   (domain: Domain 5: Project Management; 7 questions already)
- RAPS-RAC-DRUGS-d5s2 — 5.2 Regulatory Standard Operating Procedures and Work Instructions   (domain: Domain 5: Project Management; 7 questions already)
- RAPS-RAC-DRUGS-d5s3 — 5.3 Regulatory Timelines, Vendors and External Contracts   (domain: Domain 5: Project Management; 7 questions already)

## The questions already in the bank

Do not write these again. They are cut short so you can see the angle each one takes.

- RAPS-RAC-DRUGS-d1s1: A company is planning a clinical programme for a new biologic and the regulatory professional has been asked t
- RAPS-RAC-DRUGS-d1s1: A reviewer asks why a regulatory assessment cites the guidance a regulator has published rather than the regul
- RAPS-RAC-DRUGS-d1s1: A programme is planned against a guidance document that a regulator has since revised. The regulatory professi
- RAPS-RAC-DRUGS-d1s1: A development team asks the regulatory professional to explain what a gap means for their programme and for th
- RAPS-RAC-DRUGS-d1s1: A regulatory professional is asked which of the quality requirements that apply to a development programme sho
- RAPS-RAC-DRUGS-d1s1: A company has an excellent nonclinical programme and a clinical programme that meets every technical requireme
- RAPS-RAC-DRUGS-d1s1: A regulatory professional is asked to produce, two years later, the position that was reached on the requireme
- RAPS-RAC-DRUGS-d1s1: A developer asks whether a guidance document the regulator published last year has to be followed exactly in t
- RAPS-RAC-DRUGS-d1s1: A company believes its quality system satisfies every quality requirement, so the regulatory professional is a
- RAPS-RAC-DRUGS-d1s1: A regulatory professional is asked what a gap assessment has to contain for it to be useful to a project team.
- RAPS-RAC-DRUGS-d1s1: A company has completed the assessment and the development team has been briefed. The regulatory professional 
- RAPS-RAC-DRUGS-d1s1: A consultant is asked what the assessment of development requirements is really for, and the sponsor wants a o
- RAPS-RAC-DRUGS-d1s1: A reviewer asks why the assessment records the guidance version rather than just naming the document, and want
- RAPS-RAC-DRUGS-d1s2: Northlake Pharma has finished a phase 3 study and wants to file in the United States, the European Union and J
- RAPS-RAC-DRUGS-d1s2: A sponsor in a review meeting asks when the clock started for the New Drug Application it filed last week. The
- RAPS-RAC-DRUGS-d1s2: A regulatory team needs the approved labelling of a medicine that is already approved and marketed, to answer 
- RAPS-RAC-DRUGS-d1s2: A biotech has one shared evidence package but three different submissions to prepare across three markets, and
- RAPS-RAC-DRUGS-d1s2: A new regulatory professional is studying the health authority systems named in the RAC content outline and wa
- RAPS-RAC-DRUGS-d1s2: A project manager asks which single date in the filing plan the business can safely promise. The plan lists th
- RAPS-RAC-DRUGS-d1s2: A sponsor whose product is a new formulation of an approved medicine asks why the regulatory professional insi
- RAPS-RAC-DRUGS-d1s2: A sponsor submission is rejected by the receiving system for a structural reason three weeks after it was uplo
- RAPS-RAC-DRUGS-d1s2: A business asks for a European filing date that the plan cannot support, because the pathway still has an unme
- RAPS-RAC-DRUGS-d1s2: A sponsor is preparing a filing and asks which questions the authority is likely to ask once the submission is
- RAPS-RAC-DRUGS-d1s2: A team has to prepare three submissions from one evidence package, with a launch date in each market. Which tw
- RAPS-RAC-DRUGS-d1s2: A sponsor asks whether the same regulatory information can be used to answer two different authorities in para
- RAPS-RAC-DRUGS-d1s2: A regulatory professional reviews a project plan that lists the review period as a fixed number of months, and
- RAPS-RAC-DRUGS-d1s2: A sponsor asks the regulatory professional to confirm that a submission will be complete on the day it is uplo
- RAPS-RAC-DRUGS-d1s2: A company has filed in three markets on one evidence package and has started to treat the three submissions as
- RAPS-RAC-DRUGS-d1s2: A project manager asks whether the pathway for a new formulation of an already approved medicine is the same a
- RAPS-RAC-DRUGS-d1s3: A sponsor is refused an application on two grounds: the analysis of the primary endpoint, and an unanswered qu
- RAPS-RAC-DRUGS-d1s3: A sponsor asks whether an approval with a narrower indication than the one it requested still counts as an app
- RAPS-RAC-DRUGS-d1s3: A company asks what the regulatory professional will advise on for a product that is already approved and mark
- RAPS-RAC-DRUGS-d1s3: A company is advising on a product for the European Union, the United States and Japan and asks which set of r
- RAPS-RAC-DRUGS-d1s3: A developer brings a product that delivers a drug in a device to the regulatory professional at the start of a
- RAPS-RAC-DRUGS-d1s3: A regulatory position paper states a requirement without giving the version of the guidance it came from, and 
- RAPS-RAC-DRUGS-d1s3: A business asks the regulatory professional to recommend a response to a decision that granted a narrower indi
- RAPS-RAC-DRUGS-d1s3: A team has been asked to keep its regulatory view of the environment current as guidance is revised and laws a
- RAPS-RAC-DRUGS-d1s3: A sponsor has just been told that its approval is limited to a population smaller than the one it studied. The
- RAPS-RAC-DRUGS-d1s3: A company has been approved in one market and asks whether the decision it received there has to be followed i
- RAPS-RAC-DRUGS-d1s3: A company is planning a launch and asks the regulatory professional which post-marketing commitments to expect
- RAPS-RAC-DRUGS-d1s3: A team believes a guidance change that has been published will apply to a submission they are about to file, a
- RAPS-RAC-DRUGS-d1s3: A sponsor asks the regulatory professional to confirm that a planned study will support the claims it intends 
- RAPS-RAC-DRUGS-d1s3: A company has to decide whether to appeal a decision it has just received, and the commercial team is pressing
- RAPS-RAC-DRUGS-d1s3: A business asks for a single regulatory position that covers its product in every market where it is sold, and
- RAPS-RAC-DRUGS-d1s3: A regulatory team is preparing for inspections by two authorities in the same market, and the site has to host
- RAPS-RAC-DRUGS-d2s1: A company is preparing its first marketing application for a product in three markets and the team wants to st
- RAPS-RAC-DRUGS-d2s1: An application contains everything the company believes is relevant, but the authority returns it without revi
- RAPS-RAC-DRUGS-d2s1: A regulatory professional is asked what a submission package has to satisfy before it is assembled for an auth
- RAPS-RAC-DRUGS-d2s1: A regulatory professional is asked to explain to a junior colleague why the submission requirements cannot be 
- RAPS-RAC-DRUGS-d2s1: A company has a complete data package for its application and the only outstanding item is the electronic subm
- RAPS-RAC-DRUGS-d2s1: A regulatory professional is asked to record in the regulatory file what the analysis of submission requiremen
- RAPS-RAC-DRUGS-d2s1: A company submits a dossier that contains the study reports and the quality documents but no document listing 
- RAPS-RAC-DRUGS-d2s1: A consultant is asked how the regulatory professional should keep the requirements analysis current as the pro
- RAPS-RAC-DRUGS-d2s1: A company has assembled a submission package from the documents it produced internally, and the regulatory pro
- RAPS-RAC-DRUGS-d2s1: A product is regulated in a market whose authority requires the submission in a different language from the ma
- RAPS-RAC-DRUGS-d2s1: A company has everything the authority asked for and the application is filed. Which two things does the consu
- RAPS-RAC-DRUGS-d2s1: A new joiner asks how a submission requirement is established, and wants to know the source and what counts as
- RAPS-RAC-DRUGS-d2s1: A reviewer asks why the company has to map its data to the receiving authority before the submission is assemb
- RAPS-RAC-DRUGS-d2s2: A company has assembled the clinical and quality modules of its dossier and now has to build the module that c
- RAPS-RAC-DRUGS-d2s2: A regulatory professional is asked how a sponsor proves that the summary in its submission is supported by the
- RAPS-RAC-DRUGS-d2s2: A sponsor asks the regulatory professional what a summary product is for, since the full study reports are in 
- RAPS-RAC-DRUGS-d2s2: A sponsor has a study report written in a language that the receiving authority does not accept for technical 
- RAPS-RAC-DRUGS-d2s2: A company has sent a submission package and only afterwards notices that the table of contents was never inclu
- RAPS-RAC-DRUGS-d2s2: A regulatory team is told that a submission has to go out on Friday, and the publishing validation has not yet
- RAPS-RAC-DRUGS-d2s2: A sponsor asks the regulatory professional what has to be true for a package to be accepted rather than return
- RAPS-RAC-DRUGS-d2s2: A company is preparing a submission and asks which documents the package has to contain, and the answer will s
- RAPS-RAC-DRUGS-d2s2: A sponsor has a document that was drafted for internal use and now wants to include it in the submission packa
- RAPS-RAC-DRUGS-d2s2: A company wants to send the table of contents as a separate file rather than inside the package, because the p
- RAPS-RAC-DRUGS-d2s2: A regulatory professional is asked how a company makes sure that the version submitted is the version that was
- RAPS-RAC-DRUGS-d2s2: A submission package is ready to be lodged and the regulatory professional has to sign it off before it leaves
- RAPS-RAC-DRUGS-d2s2: A sponsor has four functions each producing part of the submission package, and nobody has been made responsib
- RAPS-RAC-DRUGS-d2s2: A company finds an error in a document that has already been submitted and the review has already started. Whi
- RAPS-RAC-DRUGS-d2s3: A company has a medicine on the market and has just learned that a serious adverse reaction has been reported 
- RAPS-RAC-DRUGS-d2s3: A sponsor asks what the regulatory lifecycle covers after a product has been approved and is already on the ma
- RAPS-RAC-DRUGS-d2s3: A company finds a new safety signal in the published literature for a product that is already approved and on 
- RAPS-RAC-DRUGS-d2s3: A sponsor wants to move the manufacturing of an approved product to a new site, because the change would save 
- RAPS-RAC-DRUGS-d2s3: A company has been asked by an authority to explain a matter in its submission, and the answer will need work 
- RAPS-RAC-DRUGS-d2s3: A regulatory professional is asked what a sponsor should do when an authority asks a question it cannot answer
- RAPS-RAC-DRUGS-d2s3: A company has to show an auditor how a safety case was managed for a product that has been approved and market
- RAPS-RAC-DRUGS-d2s3: A sponsor has a marketing authorisation that is due to expire in nine months and asks whether a renewal applic
- RAPS-RAC-DRUGS-d2s3: A company has decided to withdraw a medicine from sale in one country, while it remains on the market in sever
- RAPS-RAC-DRUGS-d2s3: A sponsor asks how the regulatory function keeps its view of a product current once it is on the market and th
- RAPS-RAC-DRUGS-d2s3: A product is on the market and the company may have to show its regulatory position years later. Which two rec
- RAPS-RAC-DRUGS-d2s3: A company is asked a question by an authority about a product that was approved five years earlier, and nobody
- RAPS-RAC-DRUGS-d2s3: A product on the market is the subject of a safety issue that the company does not yet understand, and the com
- RAPS-RAC-DRUGS-d2s3: A company asks how it should prepare for the periodic reporting cycle for a product that has been on the marke
- RAPS-RAC-DRUGS-d3s1: A development team is about to start a phase 1 study and has asked the regulatory professional what the team n
- RAPS-RAC-DRUGS-d3s1: A company has formed a cross-functional product team to take a medicine to approval, and the regulatory profes
- RAPS-RAC-DRUGS-d3s1: A medical affairs colleague asks the regulatory professional what the safety data in a study report has to sup
- RAPS-RAC-DRUGS-d3s1: A statistician asks the regulatory professional how the analysis in the study protocol has to be written up fo
- RAPS-RAC-DRUGS-d3s1: A company has formed a cross-functional product team and the regulatory professional has to say what it brings
- RAPS-RAC-DRUGS-d3s1: A company has a data management function and asks the regulatory professional what the data have to satisfy fo
- RAPS-RAC-DRUGS-d3s1: A development team asks the regulatory professional what will happen if a requirement cannot be met in the stu
- RAPS-RAC-DRUGS-d3s1: A company asks the regulatory professional how the development programme should be described in the submission
- RAPS-RAC-DRUGS-d3s2: A company has formed a team with members from regulatory, clinical, quality and commercial, and the first meet
- RAPS-RAC-DRUGS-d3s2: A study team member asks the regulatory professional which decisions on a study can be taken by the team itsel
- RAPS-RAC-DRUGS-d3s2: A company asks the regulatory professional what happens when two functions in a product team want different th
- RAPS-RAC-DRUGS-d3s2: A sponsor has three programmes running and one regulatory professional covering all of them. The sponsor asks 
- RAPS-RAC-DRUGS-d3s2: A clinical team asks the regulatory professional to sit in on a meeting with a clinical investigator about a p
- RAPS-RAC-DRUGS-d3s2: A team has discovered that a laboratory used for a study has not been audited as recently as the quality syste
- RAPS-RAC-DRUGS-d3s2: A company wants its cross-functional product team to work well with the regulatory function, and has asked wha
- RAPS-RAC-DRUGS-d3s2: A company asks the regulatory professional how the regulatory function should work with the people who run the
- RAPS-RAC-DRUGS-d3s2: A clinical team asks the regulatory professional to sit in on a meeting with a clinical investigator about a p
- RAPS-RAC-DRUGS-d3s3: A company asks the regulatory professional to advise stakeholders on the quality, nonclinical and clinical dat
- RAPS-RAC-DRUGS-d3s3: A sponsor has a new development programme and the regulatory professional is asked to advise on the data requi
- RAPS-RAC-DRUGS-d3s3: A company asks how it should present a requirement that will cost the programme several months to a steering c
- RAPS-RAC-DRUGS-d3s3: A medical affairs stakeholder asks the regulatory professional whether a set of medical data collected after a
- RAPS-RAC-DRUGS-d3s3: A sponsor has a programme where the clinical data and the quality data come from different parts of the busine
- RAPS-RAC-DRUGS-d3s3: A company asks the regulatory professional to brief a group of stakeholders who are not regulatory professiona
- RAPS-RAC-DRUGS-d3s3: A stakeholder group asks which data requirements will apply to a product that was approved two years ago and i
- RAPS-RAC-DRUGS-d4s1: A sponsor has two candidate indications for a new medicine and has to choose one to take forward. The regulato
- RAPS-RAC-DRUGS-d4s1: A company has carried out a gap assessment against the requirements for a submission and found four gaps, two 
- RAPS-RAC-DRUGS-d4s1: A regulatory professional is asked how a risk/benefit assessment for a regulatory decision should be recorded.
- RAPS-RAC-DRUGS-d4s1: A company is deciding whether to file in a second market where the requirements are stricter than in its first
- RAPS-RAC-DRUGS-d4s1: A company has asked the regulatory professional to review a gap assessment that was written by an outside cons
- RAPS-RAC-DRUGS-d4s1: A sponsor has run a gap assessment on a planned submission and the result shows one serious gap that cannot be
- RAPS-RAC-DRUGS-d4s1: A company wants a gap assessment for a submission it plans to make in six months, and three functions will wor
- RAPS-RAC-DRUGS-d4s1: A company has asked the regulatory professional to compare a submission route against the requirements before 
- RAPS-RAC-DRUGS-d4s1: A company has produced a gap assessment and is taking it to a steering committee that has to decide what to fu
- RAPS-RAC-DRUGS-d4s1: A sponsor asks the regulatory professional how the risk side of a risk/benefit assessment is worked out for a 
- RAPS-RAC-DRUGS-d4s1: A company has a gap assessment from a previous submission and wants to reuse it for a new one, because the pro
- RAPS-RAC-DRUGS-d4s1: A company asks the regulatory professional to carry out a gap assessment for a product it has already approved
- RAPS-RAC-DRUGS-d4s2: An authority has sent a company a letter with thirty questions, and the review clock is still running on the s
- RAPS-RAC-DRUGS-d4s2: A company receives a deficiency letter from an authority and the commercial team wants to dispute every line o
- RAPS-RAC-DRUGS-d4s2: A company has received a request from an authority for additional data that the programme did not generate, an
- RAPS-RAC-DRUGS-d4s2: A company has been asked to provide a document that it holds in a form that is not the form the authority expe
- RAPS-RAC-DRUGS-d4s2: A company has a question from an authority that it cannot answer within the review timetable, and the clock is
- RAPS-RAC-DRUGS-d4s2: A company is preparing a response to an authority action and has found that its own records do not support the
- RAPS-RAC-DRUGS-d4s2: An authority has raised an action against a company and the company wants to close it quickly with a short let
- RAPS-RAC-DRUGS-d4s2: A company has received a set of questions from an authority and one of them asks for a strategy the company ha
- RAPS-RAC-DRUGS-d4s2: A company has to answer a question from an authority, and the answer will be read by a reviewer who has not se
- RAPS-RAC-DRUGS-d4s2: A company has been asked to explain a decision its own review group took, and the regulatory professional is a
- RAPS-RAC-DRUGS-d4s2: A sponsor is planning a response to a likely authority question and asks the regulatory professional for advic
- RAPS-RAC-DRUGS-d4s2: A company has responded to an authority and has been told that the response is acceptable, but the regulatory 
- RAPS-RAC-DRUGS-d4s3: A company has been asked to run a post-approval study that it had not planned for, and the study is now a cond
- RAPS-RAC-DRUGS-d4s3: A company has a commitment to submit periodic safety updates and the regulatory professional is asked how the 
- RAPS-RAC-DRUGS-d4s3: A sponsor is preparing for a meeting with an authority and has asked the regulatory professional what the brie
- RAPS-RAC-DRUGS-d4s3: A company is preparing a presentation for a meeting with an authority and the commercial team wants to include
- RAPS-RAC-DRUGS-d4s3: A company has been asked by an authority to change a post-marketing requirement, and the change would be incon
- RAPS-RAC-DRUGS-d4s3: A sponsor has three post-marketing commitments with different dates and has asked the regulatory professional 
- RAPS-RAC-DRUGS-d4s3: A company is preparing for a health authority meeting and the regulatory professional is asked who should be i
- RAPS-RAC-DRUGS-d4s3: A company has been asked to present the results of a post-marketing study at a meeting with an authority next 
- RAPS-RAC-DRUGS-d4s3: A company has a commitment to complete a registry study and has discovered that the enrolment will take two ye
- RAPS-RAC-DRUGS-d4s3: A company is preparing the briefing for a meeting with an authority, and the meeting is the only chance to set
- RAPS-RAC-DRUGS-d4s3: A sponsor has a product on the market and a requirement has changed since the product was approved last year. 
- RAPS-RAC-DRUGS-d4s3: A company has been asked to report on the progress of a post-marketing commitment at an annual review next mon
- RAPS-RAC-DRUGS-d5s1: A company has three programmes and four different trackers, and a regulatory professional is asked what the tr
- RAPS-RAC-DRUGS-d5s1: A company asks the regulatory professional what a regulatory tracker has to contain for it to be useful to the
- RAPS-RAC-DRUGS-d5s1: A company has a regulatory database and has found that the dates in it do not match the dates in the project p
- RAPS-RAC-DRUGS-d5s1: A regulatory professional is asked how a tracker should be kept up to date in a busy period, when the work its
- RAPS-RAC-DRUGS-d5s1: A company has one tracker for submissions and another for commitments, and the regulatory professional is aske
- RAPS-RAC-DRUGS-d5s1: A company asks the regulatory professional what happens to a tracker when a programme ends and the team is rel
- RAPS-RAC-DRUGS-d5s1: A company has several regulatory trackers and the regulatory professional is asked which features make one of 
- RAPS-RAC-DRUGS-d5s2: A company has written an SOP for its regulatory submission process and the regulatory professional has been as
- RAPS-RAC-DRUGS-d5s2: A company has a work instruction for a regulatory task that only one person performs, and that person is leavi
- RAPS-RAC-DRUGS-d5s2: A company is writing a new work instruction for the reporting of a notifiable event and asks the regulatory pr
- RAPS-RAC-DRUGS-d5s2: A company has found that its submission SOP does not match what the team actually does, and the gap was found 
- RAPS-RAC-DRUGS-d5s2: A company asks who should own a regulatory procedure that is used by several functions and reviewed every year
- RAPS-RAC-DRUGS-d5s2: A company has asked the regulatory professional what makes a regulatory work instruction worth writing rather 
- RAPS-RAC-DRUGS-d5s2: A company is writing a new regulatory procedure and asks the regulatory professional what it has to carry to c
- RAPS-RAC-DRUGS-d5s3: A company has a regulatory timeline that shows a submission date, and the review period has not started becaus
- RAPS-RAC-DRUGS-d5s3: A company has discovered that a regulatory task that was due in March has not been started, and the cause is t
- RAPS-RAC-DRUGS-d5s3: A company has outsourced the regulatory publishing of its submission to a vendor, and the submission is due in
- RAPS-RAC-DRUGS-d5s3: A company asks the regulatory professional how a regulatory timeline should handle a commitment whose date dep
- RAPS-RAC-DRUGS-d5s3: A company has two regulatory vendors and has discovered that one of them has been sending documents to the oth
- RAPS-RAC-DRUGS-d5s3: A sponsor asks the regulatory professional how to tell whether a regulatory project is on track, because the r
- RAPS-RAC-DRUGS-d5s3: A company has outsourced the regulatory publishing of a submission to a vendor and asks the regulatory profess

## What to hand back

The JSON object, exactly as specified above, with 40 questions in
it. Nothing else except the two short lines of self-check at the end.
