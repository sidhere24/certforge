# ACRP-CCRP — ACRP Certified Professional (ACRP-CP)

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

- **Exam code:** ACRP-CCRP
- **Course slug:** acrp-certified-clinical-research-professional
- **Examining body:** ACRP
- **The bank has 165 questions. The floor is 300, so it needs 135 more — this round should bring 40.**

## The published blueprint

Ethical and Participant Safety Considerations (18%)
Clinical Research Standards and Guidelines (17%)
Clinical Trial Operations (GCPs) (25%)
Study and Site Management (21%)
Research Design and Data Management (19%)

## Where the facts come from

- the examination page: https://www.acrpnet.org/certification/

Write questions that fit the blueprint above. If a question needs a fact the blueprint
does not cover, it does not belong in this bank.

## The lessons, and where the questions go

Put every question into one of these lessons using its source key in "k". Spread the
questions across the lessons in proportion to how much of the syllabus each one covers,
and give every lesson at least one.

- ACRP-CCRP-d1s1 — 1.1 Standard of care, equipoise and the therapeutic misconception   (domain: Domain 1: Ethical and Participant Safety Considerations (18%); 7 questions already)
- ACRP-CCRP-d1s2 — 1.2 Informed consent, assent and additional safeguards for vulnerable participants   (domain: Domain 1: Ethical and Participant Safety Considerations (18%); 7 questions already)
- ACRP-CCRP-d1s3 — 1.3 Unblinding, safety monitoring, subject discontinuation and protocol deviations   (domain: Domain 1: Ethical and Participant Safety Considerations (18%); 7 questions already)
- ACRP-CCRP-d1s4 — 1.4 Conflicts of interest, fraud and misconduct, recruitment and retention   (domain: Domain 1: Ethical and Participant Safety Considerations (18%); 7 questions already)
- ACRP-CCRP-d2s1 — 2.1 Stakeholders, institutions, frameworks and the phases of research   (domain: Domain 2: Clinical Research Standards and Guidelines (17%); 7 questions already)
- ACRP-CCRP-d2s2 — 2.2 Regulatory reporting, hazardous materials and safety evaluation milestones   (domain: Domain 2: Clinical Research Standards and Guidelines (17%); 7 questions already)
- ACRP-CCRP-d2s3 — 2.3 The IRB or IEC: role, composition, review and protocol approval   (domain: Domain 2: Clinical Research Standards and Guidelines (17%); 7 questions already)
- ACRP-CCRP-d2s4 — 2.4 Audits and inspections: preparation, participation, documentation and follow-up   (domain: Domain 2: Clinical Research Standards and Guidelines (17%); 6 questions already)
- ACRP-CCRP-d3s1 — 3.1 Trial conduct, staff roles, training and delegation of responsibilities   (domain: Domain 3: Clinical Trial Operations (GCPs) (25%); 11 questions already)
- ACRP-CCRP-d3s2 — 3.2 Investigational product, accountability and adverse event management   (domain: Domain 3: Clinical Trial Operations (GCPs) (25%); 10 questions already)
- ACRP-CCRP-d3s3 — 3.3 Monitoring, audits, noncompliance, CAPA and source data verification   (domain: Domain 3: Clinical Trial Operations (GCPs) (25%); 10 questions already)
- ACRP-CCRP-d3s4 — 3.4 Trial entities, site selection, initiation, closeout and essential records   (domain: Domain 3: Clinical Trial Operations (GCPs) (25%); 10 questions already)
- ACRP-CCRP-d4s1 — 4.1 Quality management, risk-based oversight and the obligations of each party   (domain: Domain 4: Study and Site Management (21%); 8 questions already)
- ACRP-CCRP-d4s2 — 4.2 Agreements, budgets, contracts and vendor oversight   (domain: Domain 4: Study and Site Management (21%); 9 questions already)
- ACRP-CCRP-d4s3 — 4.3 Equipment, supplies, investigational product and specimens   (domain: Domain 4: Study and Site Management (21%); 9 questions already)
- ACRP-CCRP-d4s4 — 4.4 Feasibility, timelines, budgets, retention and non-compliance management   (domain: Domain 4: Study and Site Management (21%); 9 questions already)
- ACRP-CCRP-d5s1 — 5.1 Trial design: randomisation, blinding, endpoints and eligibility   (domain: Domain 5: Research Design and Data Management (19%); 8 questions already)
- ACRP-CCRP-d5s2 — 5.2 Protocol, brochure, biostatistics, estimands and analysis sets   (domain: Domain 5: Research Design and Data Management (19%); 9 questions already)
- ACRP-CCRP-d5s3 — 5.3 The flow of data, capture, corrections, queries and ALCOA-C   (domain: Domain 5: Research Design and Data Management (19%); 9 questions already)
- ACRP-CCRP-d5s4 — 5.4 Data quality, privacy, computerised systems and data governance   (domain: Domain 5: Research Design and Data Management (19%); 8 questions already)

## The questions already in the bank

Do not write these again. They are cut short so you can see the angle each one takes.

- ACRP-CCRP-d1s1: You coordinate a placebo-controlled hypertension trial at a hospital. A participant tells you she enrolled bec
- ACRP-CCRP-d1s1: You are the investigator for an ongoing randomised trial of a new anticoagulant. A large independent registry 
- ACRP-CCRP-d1s1: You are a study physician at a site running a fixed-dose trial of an inhaled corticosteroid. Your participant'
- ACRP-CCRP-d1s1: A participant's legally acceptable representative signs a consent form containing a waiver of all legal rights
- ACRP-CCRP-d1s1: You are writing the risk-benefit section of an investigator's brochure summary for a trial of an implanted dev
- ACRP-CCRP-d1s1: Two statements about a participant who wants to leave a trial are in front of you. Statement A: a participant 
- ACRP-CCRP-d1s1: A participant in your metastatic cancer trial says she understands the trial may not help her and that her onc
- ACRP-CCRP-d1s2: You are a coordinator at an oncology site taking consent for a first-in-human trial. The legally acceptable re
- ACRP-CCRP-d1s2: A 10-year-old is enrolled in a paediatric growth-hormone trial. The father signs the consent form and the coor
- ACRP-CCRP-d1s2: A data monitoring committee reports new safety information about the study drug. The sponsor updates the inves
- ACRP-CCRP-d1s2: At your site, a participant who is an employee of the sponsor asks to join a trial of the sponsor's own produc
- ACRP-CCRP-d1s2: A participant with moderate cognitive impairment is enrolled and her legal representative consents for her, so
- ACRP-CCRP-d1s2: Before enrolling the first participant in a new trial at your site, which two checks must the site already hav
- ACRP-CCRP-d1s2: You are checking a consent file during a monitoring visit for a participant. Which two findings should you rai
- ACRP-CCRP-d1s3: A participant in your blinded cardiology trial has an arrhythmia that needs an urgent treatment decision. The 
- ACRP-CCRP-d1s3: A participant on your blinded trial is hospitalised overnight for chest pain. Which classification tells you t
- ACRP-CCRP-d1s3: A participant's blood pressure falls below the protocol stopping rule. The investigator stops the study drug, 
- ACRP-CCRP-d1s3: Your site has logged eleven protocol deviations in a month. The sponsor's procedures list which deviation type
- ACRP-CCRP-d1s3: A participant in your trial asks to stop taking the investigational product because she feels unwell, and she 
- ACRP-CCRP-d1s3: A sponsor's unblinded safety analyst has been given access to the randomisation code because the trial design 
- ACRP-CCRP-d1s3: A participant is randomised, dosed once and then withdraws before any efficacy visit. The site wants to keep t
- ACRP-CCRP-d1s4: A site investigator is asked to sit on the steering committee of a trial funded by a company that also pays he
- ACRP-CCRP-d1s4: A coordinator finds that a colleague has entered blood pressure readings for a participant who had no visit th
- ACRP-CCRP-d1s4: Your site is 40 percent of the way through its recruitment period and has enrolled 30 of the 75 planned partic
- ACRP-CCRP-d1s4: A participant completes the last visit of a double-blind trial. The database has been locked but the trial is 
- ACRP-CCRP-d1s4: A sponsor's audit reveals that a site's coordinator entered visit data for three participants on days when no 
- ACRP-CCRP-d1s4: Which two situations does the ACRP-CP 2024 Examination Content Outline list under Domain 1, Ethical and Partic
- ACRP-CCRP-d1s4: A participant's medical record identifies them by name and condition, and it is scanned into the trial's docum
- ACRP-CCRP-d2s1: A sponsor has outsourced central laboratory testing to a contract research organisation, which in turn subcont
- ACRP-CCRP-d2s1: You are asked to brief a new coordinator on the trial she will run. The study is the first administration of a
- ACRP-CCRP-d2s1: A sponsor's protocol includes an independent committee that will review unblinded efficacy endpoints reported 
- ACRP-CCRP-d2s1: You are preparing for an ACRP exam and want to be certain which regulatory materials the blueprint covers. Whi
- ACRP-CCRP-d2s1: A sponsor is considering a new clinical trial programme and asks you, as the certified professional, to map th
- ACRP-CCRP-d2s1: A sponsor's protocol provides for an independent committee to review accumulating safety data and efficacy end
- ACRP-CCRP-d2s1: A sponsor delegates data management to a contract research organisation and delegates monitoring to a separate
- ACRP-CCRP-d2s2: A participant on a blinded trial is admitted to hospital overnight with a rash that is not described in the cu
- ACRP-CCRP-d2s2: The sponsor's data monitoring committee reviews the accumulating data and the trial is stopped early for lack 
- ACRP-CCRP-d2s2: A contract research organisation is about to ship the first batch of investigational product to a new site. Th
- ACRP-CCRP-d2s2: A sponsor must keep retained quantities of investigational product so that specifications can be reconfirmed i
- ACRP-CCRP-d2s2: A participant with moderate cognitive impairment is enrolled and her legal representative consents for her, so
- ACRP-CCRP-d2s2: A site receives investigational product shipped with dry ice and also collects blood samples that a courier wi
- ACRP-CCRP-d2s2: Which two statements about regulatory reporting are correct under ICH E6(R3)? Select the two that apply, and n
- ACRP-CCRP-d2s3: A site coordinator asks the ethics committee chair to confirm by email that the trial may start, because the m
- ACRP-CCRP-d2s3: Your ethics committee has six members. One is a statistician, one a pharmacist, one a lay community member, on
- ACRP-CCRP-d2s3: A participant's hospital admission is reported to the site, and the investigator concludes that the event is a
- ACRP-CCRP-d2s3: Your site wants to implement two changes: adding a blood draw to the visit schedule, and changing the emergenc
- ACRP-CCRP-d2s3: An ethics committee has decided not to approve a trial at your site, and the coordinator is preparing the file
- ACRP-CCRP-d2s3: At your site a protocol change is needed to remove an immediate hazard to a participant, and the committee has
- ACRP-CCRP-d2s3: Which two matters must the investigator and institution report promptly to the IRB or IEC under ICH E6(R3) sec
- ACRP-CCRP-d2s4: A sponsor appoints a consultant to audit a trial, but the same consultant built the clinical database that the
- ACRP-CCRP-d2s4: Which two statements about a site's source records are correct under ICH E6(R3) section 2.12.2? Select the two
- ACRP-CCRP-d2s4: An inspector has asked the site for the source records behind three completed case report forms, and the site 
- ACRP-CCRP-d2s4: Your sponsor must plan its audits for a large confirmatory trial with identified data problems. Which set of f
- ACRP-CCRP-d2s4: An audit at a site finds that visit data was entered for three participants on days when no visit happened. Wh
- ACRP-CCRP-d2s4: Which two statements about a sponsor's monitoring plan are correct under ICH E6(R3) section 3.11.4.3? Select t
- ACRP-CCRP-d3s1: A sponsor asks you, as the site's principal investigator, to confirm that a nurse will take consent discussion
- ACRP-CCRP-d3s1: You have delegated the taking of informed consent discussions to a research nurse. The nurse is qualified and 
- ACRP-CCRP-d3s1: A participant is admitted to hospital with what the investigator judges to be a serious adverse event, and the
- ACRP-CCRP-d3s1: Your site is asked to take part in a trial, and the investigator's file holds evidence of qualifications but n
- ACRP-CCRP-d3s1: A participant develops an unexpected reaction during the screening visit, before any investigational product h
- ACRP-CCRP-d3s1: Your site wants to delegate the informed consent discussion to a nurse who is an experienced staff nurse in th
- ACRP-CCRP-d3s1: Which two statements about the investigational product and the investigator's brochure are correct under ICH E
- ACRP-CCRP-d3s1: A participant's treatment decision during a cardiology trial needs to be made quickly. The principal investiga
- ACRP-CCRP-d3s1: You are asked why a trial's quality assurance arrangements matter. Which two statements from ICH E6(R3) descri
- ACRP-CCRP-d3s1: Your sponsor's quality assurance plan is described as risk-based. Which two things does ICH E6(R3) 3.10.1 expe
- ACRP-CCRP-d3s1: A sponsor's service agreement with your site has changed materially because the site's laboratory is being out
- ACRP-CCRP-d3s2: A participant returns two unused vials at a visit. The site coordinator records the return but the reconciliat
- ACRP-CCRP-d3s2: A coordinator is asked to explain to a new monitor why a participant's mild headache was reported as an advers
- ACRP-CCRP-d3s2: Your sponsor's storage specification for the investigational product requires refrigeration between two and ei
- ACRP-CCRP-d3s2: An unexpected serious reaction is reported to a regulatory authority and the sponsor then updates the investig
- ACRP-CCRP-d3s2: A participant develops a serious adverse event that the investigator believes may be caused by the study drug 
- ACRP-CCRP-d3s2: The sponsor has delegated investigational product management to the site's hospital pharmacist, who keeps the 
- ACRP-CCRP-d3s2: A monitoring check finds that the labelling of the investigational product could allow a participant to work o
- ACRP-CCRP-d3s2: The site's coordinator explains to a participant how to store and take their daily dose, and then checks at tw
- ACRP-CCRP-d3s2: Which two statements about the consequences of a serious adverse event for a participant are correct under ICH
- ACRP-CCRP-d3s2: The sponsor's medical team asks the site for every adverse event that occurred in participants before the firs
- ACRP-CCRP-d3s3: A monitor arrives at a site with no written monitoring plan for the trial, and improvises which records to rev
- ACRP-CCRP-d3s3: A source record for one blood pressure reading has been corrected twice. The original reading has been deleted
- ACRP-CCRP-d3s3: A sponsor's audit finds that a site enrolled participants who did not meet the eligibility criteria, which may
- ACRP-CCRP-d3s3: You are writing the plan for your trial's monitoring and have to decide how much source data to review at each
- ACRP-CCRP-d3s3: A site has had the same non-compliance recur three times despite the sponsor's corrective action and retrainin
- ACRP-CCRP-d3s3: A monitor's report from the previous visit listed two actions for the site, and neither has been actioned. At 
- ACRP-CCRP-d3s3: You are reviewing a sponsor's quality assurance arrangements. Which two statements about quality assurance and
- ACRP-CCRP-d3s3: A site's nurse records a participant's blood pressure on paper and a coordinator transcribes it into the elect
- ACRP-CCRP-d3s3: A monitor raises a finding about late data reporting at a site, and the site says it will try harder. The spon
- ACRP-CCRP-d3s3: The sponsor's monitoring plan requires each site to have an assigned monitor as its contact point, and every r
- ACRP-CCRP-d3s4: A sponsor is choosing between two sites for a multicentre trial. One investigator is highly experienced but ha
- ACRP-CCRP-d3s4: A site's investigator resigns from the trial and asks to take the site's file of essential records home with h
- ACRP-CCRP-d3s4: A sponsor closes the trial early after a safety decision, and participants are still on treatment. Which two o
- ACRP-CCRP-d3s4: A site asks how long it must keep its essential records after the last participant visit, and whether the spon
- ACRP-CCRP-d3s4: The investigator at your site ends her involvement with the trial without the sponsor's prior agreement, and t
- ACRP-CCRP-d3s4: A participant is harmed in a trial and sues the investigator for negligence. The sponsor has insurance in plac
- ACRP-CCRP-d3s4: You are asked who may reach the site's essential records and for how long they must be kept. Which two stateme
- ACRP-CCRP-d3s4: A sponsor wants to appoint a contract research organisation to run central data management, and separately an 
- ACRP-CCRP-d3s4: Your site closes after the last participant completes follow-up. Which two activities belong to closeout rathe
- ACRP-CCRP-d3s4: Which two statements about the sponsor's duties towards the site on essential records are correct under ICH E6
- ACRP-CCRP-d4s1: Your sponsor's protocol asks every participant to attend six visits with eleven blood draws each in a low-risk
- ACRP-CCRP-d4s1: Your sponsor is writing the risk management section of its trial procedures, and you are checking its content 
- ACRP-CCRP-d4s1: A contract research organisation asks to see the critical to quality factors your trial has identified so that
- ACRP-CCRP-d4s1: Your sponsor is deciding how many monitoring visits each of twelve sites should receive on a high-risk trial. 
- ACRP-CCRP-d4s1: A site's coordinator is asked to describe what quality assurance means in a running trial, so that a new membe
- ACRP-CCRP-d4s1: You are preparing a training session on oversight for a new study coordinator. Which two statements about over
- ACRP-CCRP-d4s1: A sponsor is writing a new protocol and asks you which stakeholders should be consulted while it is drafted, s
- ACRP-CCRP-d4s1: You are asked what the sponsor must ensure before a trial starts, beyond the scientific case for running it at
- ACRP-CCRP-d4s2: A sponsor is about to start a trial with a contract research organisation and an independent adjudication comm
- ACRP-CCRP-d4s2: Your site is asked to sign a contract research organisation's service agreement without seeing the sponsor's a
- ACRP-CCRP-d4s2: A sponsor's contract research organisation subcontracts the participant recruitment work to a third party, and
- ACRP-CCRP-d4s2: You are asked where the financial aspects of a clinical trial are documented, and what else the sponsor must o
- ACRP-CCRP-d4s2: A sponsor identifies a central laboratory to undertake blood processing for a trial the investigator runs, and
- ACRP-CCRP-d4s2: A sponsor wants to know which agreements it must obtain from the investigator and institution before the trial
- ACRP-CCRP-d4s2: A sponsor outsources central randomisation list management to a service provider but keeps every other activit
- ACRP-CCRP-d4s2: A new safety signal changes the product's expected risks and the sponsor issues an updated investigator's broc
- ACRP-CCRP-d4s2: Your site's laboratory is being moved into a contract research organisation's facility, which changes who perf
- ACRP-CCRP-d4s3: A monitoring visit finds that the site's blood pressure monitor used for the study has not been calibrated sin
- ACRP-CCRP-d4s3: A participant tells the coordinator that she has been taking the study medication at double the dose because s
- ACRP-CCRP-d4s3: A site stores study medication in a refrigerator whose temperature is logged twice a day, but the sponsor's sp
- ACRP-CCRP-d4s3: A sponsor's auditor asks why the investigator's brochure matters to the site and to the participant's safety. 
- ACRP-CCRP-d4s3: A sponsor must keep retained quantities of the investigational product so that its specification can be reconf
- ACRP-CCRP-d4s3: A participant at your site tells the coordinator that she has stopped taking the study medication because she 
- ACRP-CCRP-d4s3: A site ships blood samples to a central laboratory every Friday using a courier. The sponsor's plan says sampl
- ACRP-CCRP-d4s3: Which two statements about what a site must be able to demonstrate before a trial starts are correct under ICH
- ACRP-CCRP-d4s3: A trial requires blood samples taken at three timepoints to be shipped to a central laboratory, and you want t
- ACRP-CCRP-d4s4: A sponsor asks whether a hospital can run a twelve-month trial that needs ninety participants and a daily dose
- ACRP-CCRP-d4s4: A site has been told by the sponsor that its essential records are no longer needed, and the site asks how lon
- ACRP-CCRP-d4s4: Which two statements about what a site must do to protect its essential records are correct under ICH E6(R3)? 
- ACRP-CCRP-d4s4: Your site's clinical trial agreement covers the budget, and the sponsor asks how the trial's resources more ge
- ACRP-CCRP-d4s4: A trial sponsor has outsourced data management to a contract research organisation, and the provider will hold
- ACRP-CCRP-d4s4: A sponsor's quality system has to cope with a site that has repeatedly failed to report serious adverse events
- ACRP-CCRP-d4s4: Which two statements about non-compliance with the protocol, the procedures, GCP or the regulatory requirement
- ACRP-CCRP-d4s4: A sponsor is deciding whether to extend a trial's recruitment period because the site is behind its target. Wh
- ACRP-CCRP-d4s4: A site completes a trial and the sponsor writes to say the records are no longer needed. What does ICH E6(R3) 
- ACRP-CCRP-d5s1: You are helping design a confirmatory trial of a new analgesic against placebo. The committee wants the contro
- ACRP-CCRP-d5s1: A sponsor's protocol leaves the primary endpoint open so that the statistician can pick the measure that best 
- ACRP-CCRP-d5s1: Your sponsor is choosing a study population for a confirmatory trial of a drug that will be used in elderly pa
- ACRP-CCRP-d5s1: A trial is powered for its primary efficacy endpoint, but the sponsor has also added a rare safety outcome, an
- ACRP-CCRP-d5s1: Your site runs a double-blind trial and the sponsor's statistician asks whether the product coding and labelli
- ACRP-CCRP-d5s1: A cross-over trial of two inhalers has a washout period between the treatment periods, and each participant re
- ACRP-CCRP-d5s1: An investigator at your site is asked to explain to a participant what will happen if the trial is stopped ear
- ACRP-CCRP-d5s1: A sponsor's statistician explains that the trial is randomised and blinded, and asks the committee why they sh
- ACRP-CCRP-d5s2: A sponsor's protocol is being drafted and the statistician wants the analysis to line up with the trial's ques
- ACRP-CCRP-d5s2: A trial's estimand says participants who stop treatment because of toxicity will have their outcomes counted i
- ACRP-CCRP-d5s2: A participant is randomised to the treatment arm but stops the study drug after three weeks because of nausea.
- ACRP-CCRP-d5s2: A sponsor's main analysis shows a small effect that depends on how participants who withdrew were handled. The
- ACRP-CCRP-d5s2: A site asks whether it has to read the whole investigator's brochure for every participant, and the coordinato
- ACRP-CCRP-d5s2: A trial's protocol is 90 pages and the site says it cannot possibly operationalise it. Which requirement of IC
- ACRP-CCRP-d5s2: A sponsor's statistician says the trial's main analysis is fixed in the statistical analysis plan, and the sit
- ACRP-CCRP-d5s2: Which two elements does ICH E9(R1) say make up the connection between the trial's question and the analysis th
- ACRP-CCRP-d5s2: A sponsor asks you to check that the trial's protocol and its execution plans are fit to be run at a site. Whi
- ACRP-CCRP-d5s3: A coordinator at your site is asked what the source record is for a participant's blood pressure reading, and 
- ACRP-CCRP-d5s3: A site's data entry clerk corrects a blood pressure value in the electronic system and the original reading di
- ACRP-CCRP-d5s3: A sponsor's data management lead explains that only the primary endpoint values are verified against the sourc
- ACRP-CCRP-d5s3: A data query on a participant's visit date has been open for six weeks, and the sponsor asks what went wrong. 
- ACRP-CCRP-d5s3: A site asks what the computerised system has to keep so that a data value can be traced back to who changed it
- ACRP-CCRP-d5s3: An electronic data capture system allows a value to be edited with no record of who changed it or when it was 
- ACRP-CCRP-d5s3: A sponsor's review plan says every value in the database will be checked against the source records before the
- ACRP-CCRP-d5s3: Which two things does ICH E6(R3) section 4.2.4 require of a data correction that could affect the reliability 
- ACRP-CCRP-d5s3: You are asked to explain to a new data manager why the guideline insists that source records be defined before
- ACRP-CCRP-d5s4: A sponsor deploys an electronic data capture system to twelve sites and the validation file covers only the re
- ACRP-CCRP-d5s4: A coordinator leaves the hospital and a colleague takes over the trial. The site's account in the electronic s
- ACRP-CCRP-d5s4: A sponsor's electronic system is due to go live at a site, but the ethics committee's approval of the protocol
- ACRP-CCRP-d5s4: A site's clinical database becomes unavailable on a dosing day and the coordinator cannot reach the data entry
- ACRP-CCRP-d5s4: A site holds participant identifiers and clinical details in its own electronic health record, which it export
- ACRP-CCRP-d5s4: A sponsor's database administrator asks where the integrity of the blinding has to be protected in the trial's
- ACRP-CCRP-d5s4: A site has a new electronic system for recording the case report forms. Which two things does ICH E6(R3) expec
- ACRP-CCRP-d5s4: You are asked to explain the difference between validating a trial system and securing it, and why the distinc

## What to hand back

The JSON object, exactly as specified above, with 40 questions in
it. Nothing else except the two short lines of self-check at the end.
