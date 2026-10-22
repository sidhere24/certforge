# IAPP-CIPP-E — Certified Information Privacy Professional - Europe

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

- **Exam code:** IAPP-CIPP-E
- **Course slug:** iapp-certified-information-privacy-professional-europe
- **Examining body:** IAPP
- **The bank has 145 questions. The floor is 300, so it needs 155 more — this round should bring 40.**

## The published blueprint

Domain I: Introduction to European Data Protection
Domain II: European Data Protection Law and Regulation
Domain III: European Data Processing
Domain IV: European Data Protection - Scope and Accountability
Domain V: Compliance with European Data Protection Law and Regulation

## Where the facts come from

- the examination page: https://iapp.org/certify/cippe

Write questions that fit the blueprint above. If a question needs a fact the blueprint
does not cover, it does not belong in this bank.

## The lessons, and where the questions go

Put every question into one of these lessons using its source key in "k". Spread the
questions across the lessons in proportion to how much of the syllabus each one covers,
and give every lesson at least one.

- IAPP-CIPP-E-d1s1 — 1.1 Where European data protection came from   (domain: Domain I: Introduction to European Data Protection (7-13 exam questions); 7 questions already)
- IAPP-CIPP-E-d1s2 — 1.2 The European institutions and the supervisory system   (domain: Domain I: Introduction to European Data Protection (7-13 exam questions); 7 questions already)
- IAPP-CIPP-E-d1s3 — 1.3 The legislative framework around the GDPR   (domain: Domain I: Introduction to European Data Protection (7-13 exam questions); 7 questions already)
- IAPP-CIPP-E-d2s1 — 2.1 The core GDPR concepts: personal data, controller, processor and data subject   (domain: Domain II: European Data Protection Law and Regulation (18-28 exam questions); 11 questions already)
- IAPP-CIPP-E-d2s2 — 2.2 Security of personal data and breach notification   (domain: Domain II: European Data Protection Law and Regulation (18-28 exam questions); 8 questions already)
- IAPP-CIPP-E-d2s3 — 2.3 Data subjects' rights   (domain: Domain II: European Data Protection Law and Regulation (18-28 exam questions); 10 questions already)
- IAPP-CIPP-E-d3s1 — 3.1 The principles of processing and the lawful bases   (domain: Domain III: European Data Processing (13-21 exam questions); 12 questions already)
- IAPP-CIPP-E-d3s2 — 3.2 Transparency and information provision   (domain: Domain III: European Data Processing (13-21 exam questions); 10 questions already)
- IAPP-CIPP-E-d3s3 — 3.3 International data transfers   (domain: Domain III: European Data Processing (13-21 exam questions); 11 questions already)
- IAPP-CIPP-E-d4s1 — 4.1 Territorial and material scope, and the exemptions   (domain: Domain IV: European Data Protection: Scope and Accountability (8-18 exam questions); 11 questions already)
- IAPP-CIPP-E-d4s2 — 4.2 Accountability: privacy by design, records, impact assessments and the DPO   (domain: Domain IV: European Data Protection: Scope and Accountability (8-18 exam questions); 10 questions already)
- IAPP-CIPP-E-d4s3 — 4.3 Supervision, enforcement and the consequences of infringement   (domain: Domain IV: European Data Protection: Scope and Accountability (8-18 exam questions); 10 questions already)
- IAPP-CIPP-E-d5s1 — 5.1 Employment, workers' data and workplace monitoring   (domain: Domain V: Compliance with European Data Protection Law and Regulation (8-16 exam questions); 11 questions already)
- IAPP-CIPP-E-d5s2 — 5.2 Surveillance: cameras, location data and biometrics   (domain: Domain V: Compliance with European Data Protection Law and Regulation (8-16 exam questions); 10 questions already)
- IAPP-CIPP-E-d5s3 — 5.3 Direct marketing, cookies, social media and artificial intelligence   (domain: Domain V: Compliance with European Data Protection Law and Regulation (8-16 exam questions); 10 questions already)

## The questions already in the bank

Do not write these again. They are cut short so you can see the angle each one takes.

- IAPP-CIPP-E-d1s1: You are explaining to a colleague why European data protection law looks the way it does, and you want to grou
- IAPP-CIPP-E-d1s1: Your compliance lead asks which European body wrote the first binding international data protection convention
- IAPP-CIPP-E-d1s1: A group runs services across several EU member states and has found that the rules it must meet differ in deta
- IAPP-CIPP-E-d1s1: You are asked which two sets of instruments the IAPP CIPP/E blueprint expects a certified professional to reco
- IAPP-CIPP-E-d1s1: A researcher is told that a dataset has been properly anonymised, so the GDPR does not apply to it and the dat
- IAPP-CIPP-E-d1s1: A controller argues that because the data in its marketing database are pseudonymised, the GDPR no longer appl
- IAPP-CIPP-E-d1s1: Which two statements about the relationship between the Council of Europe and the European Union are correct? 
- IAPP-CIPP-E-d1s2: Two supervisory authorities in different member states disagree about whether a controller's processing needs 
- IAPP-CIPP-E-d1s2: You are explaining the supervision of the European Union institutions themselves, as distinct from the supervi
- IAPP-CIPP-E-d1s2: A controller's group has its central administration in one member state and processing in five others. The gro
- IAPP-CIPP-E-d1s2: A privacy professional says that the EDPB guideline on consent settles how consent must be obtained, so a cont
- IAPP-CIPP-E-d1s2: Your team is preparing a response to a national supervisory authority and wants to cite the European Data Prot
- IAPP-CIPP-E-d1s2: Which two statements about the European Data Protection Board are correct under the GDPR? Select the two that 
- IAPP-CIPP-E-d1s2: A controller in one member state receives a complaint about processing carried out for a group whose main esta
- IAPP-CIPP-E-d1s3: Your company sets cookies on its website and its counsel says the GDPR's lawful basis analysis is enough, and 
- IAPP-CIPP-E-d1s3: A hospital group suffers a ransomware attack that takes clinical systems offline for two days and exposes pati
- IAPP-CIPP-E-d1s3: A company deploys a machine learning system that scores job applicants, and its legal team asks how the AI Act
- IAPP-CIPP-E-d1s3: You are asked which two pieces of early European data protection legislation the IAPP CIPP/E blueprint names f
- IAPP-CIPP-E-d1s3: A start-up wants a single reference covering everything that governs its customer data, and it asks you to des
- IAPP-CIPP-E-d1s3: A controller is told by its counsel that the AI Act requires it to document the data used to train a scoring s
- IAPP-CIPP-E-d1s3: A member state's law adds detail to the rules on storing information on mobile devices beyond the general ePri
- IAPP-CIPP-E-d2s1: A hospital group sends patient blood pressure readings to a software supplier, which then uses them to improve
- IAPP-CIPP-E-d2s1: A controller holds blood pressure readings identified by a random code, and keeps the code key in a separate s
- IAPP-CIPP-E-d2s1: An online retailer analyses the browsing history of its customers to build an advertising profile, and keeps n
- IAPP-CIPP-E-d2s1: A data protection officer asks you to list the categories of personal data that need an extra condition before
- IAPP-CIPP-E-d2s1: A charity wants to run a survey and asks whether the questionnaire responses are personal data. Which two acti
- IAPP-CIPP-E-d2s1: A recruitment agency screens candidates and keeps a shortlist for the client employer, and the agency decides 
- IAPP-CIPP-E-d2s1: Which two statements about the categories of personal data that Article 9 treats specially are correct? Select
- IAPP-CIPP-E-d2s1: A hospital's patient administration system holds diagnoses, appointment dates and a national insurance number.
- IAPP-CIPP-E-d2s1: A data subject writes to ask whether their records are being processed, and the response has to explain the pu
- IAPP-CIPP-E-d2s1: A controller is asked to confirm the legal basis for a processing activity that relies on the data subject's c
- IAPP-CIPP-E-d2s1: You are asked to check a controller's description of the data it holds. Which two statements about when inform
- IAPP-CIPP-E-d2s2: A controller became aware at 09:00 on Monday that a laptop was stolen from a vehicle and held patient records.
- IAPP-CIPP-E-d2s2: A processor discovers that a mailing list has been sent to the wrong recipient and informs the controller the 
- IAPP-CIPP-E-d2s2: A controller's mail server was unavailable for two days and staff could not reach the customer database, with 
- IAPP-CIPP-E-d2s2: A controller has notified a supervisory authority of a breach and now files the notification. Which two items 
- IAPP-CIPP-E-d2s2: A controller is writing to the supervisory authority but cannot yet state the likely consequences of a breach.
- IAPP-CIPP-E-d2s2: Which two statements about telling the data subjects about a personal data breach are correct under Article 34
- IAPP-CIPP-E-d2s2: A charity's website collects donations through a payment page hosted by a payment provider, and the page was a
- IAPP-CIPP-E-d2s2: A controller has notified its supervisory authority of a breach and asks you what happens next with the data s
- IAPP-CIPP-E-d2s3: A data subject asks for a copy of everything held about them, and the controller is still working out the scop
- IAPP-CIPP-E-d2s3: A data subject asks a bank to erase their records, and the bank replies that it has decided not to act. Which 
- IAPP-CIPP-E-d2s3: An insurer uses an algorithm to decide which claims to investigate, and a claimant is refused investigation as
- IAPP-CIPP-E-d2s3: A retailer's marketing team wants to build customer profiles from purchase histories for targeted advertising.
- IAPP-CIPP-E-d2s3: A data subject has asked for their data in a portable format, and the controller asks which requests the right
- IAPP-CIPP-E-d2s3: A controller erases a customer's records at the customer's request. Which two statements about the rest of the
- IAPP-CIPP-E-d2s3: A data subject asks a hospital to mark an old record so that it is not used for research, while keeping it for
- IAPP-CIPP-E-d2s3: Which two statements about a child's rights under the GDPR are correct? Select the two that apply. Name the ar
- IAPP-CIPP-E-d2s3: A data subject's request is refused because another person's rights would be adversely affected. Which stateme
- IAPP-CIPP-E-d2s3: You are asked to describe the information the GDPR requires a controller to give a data subject when the data 
- IAPP-CIPP-E-d3s1: A controller's document set shows a lawful basis, a purpose and a retention period, but nothing that shows how
- IAPP-CIPP-E-d3s1: A hospital wants to analyse patient records for a national research registry, and the patients cannot realisti
- IAPP-CIPP-E-d3s1: A customer has asked a bank to stop sharing their data with a marketing partner, and the bank wants to keep us
- IAPP-CIPP-E-d3s1: A data subject signs a single form that ticks boxes for the newsletter, the mobile app and a research panel, a
- IAPP-CIPP-E-d3s1: A controller wants to rely on legitimate interests for a targeted advertising campaign and asks you what the a
- IAPP-CIPP-E-d3s1: A controller keeps customer order history for five years because the tax authorities may ask for it, and has n
- IAPP-CIPP-E-d3s1: Which two statements about the relationship between the Article 5 principles and the Article 6 lawful bases ar
- IAPP-CIPP-E-d3s1: A member state adds a further condition before special category data can be processed in a particular sector. 
- IAPP-CIPP-E-d3s1: A data subject withdraws consent for a marketing list but asks to keep receiving the service emails that are n
- IAPP-CIPP-E-d3s1: You are asked why a controller cannot simply point to the legitimate interest basis whenever a request is refu
- IAPP-CIPP-E-d3s1: A controller is asked to show how it complies with the GDPR, and the file includes a lawful basis note and a r
- IAPP-CIPP-E-d3s1: A controller's lawyer is checking which lawful bases a new service can rely on. Which two statements about the
- IAPP-CIPP-E-d3s2: A university receives student records from a national exam board rather than from the students, and it wants t
- IAPP-CIPP-E-d3s2: A controller has written a two-page privacy notice and the data subject says they do not understand it. Which 
- IAPP-CIPP-E-d3s2: A charity wants to give supporters a short notice at the point of collection and a full notice on request. Whi
- IAPP-CIPP-E-d3s2: A controller collected survey answers for one study and now wants to reuse them for a different research quest
- IAPP-CIPP-E-d3s2: A controller's Article 13 notice lists the purposes and the lawful basis but not the recipients or the retenti
- IAPP-CIPP-E-d3s2: Which two statements about the information a controller must give a data subject are correct? Select the two t
- IAPP-CIPP-E-d3s2: A controller runs an app used by children and has drafted a privacy notice written for a legal audience. Which
- IAPP-CIPP-E-d3s2: A controller's data subject asks why their details were passed to a marketing company, and the controller repl
- IAPP-CIPP-E-d3s2: A controller believes that because the privacy notice is long, the transparency requirement is met. Which two 
- IAPP-CIPP-E-d3s2: A controller wants to reuse data it received from a partner organisation for a new purpose, and it has never c
- IAPP-CIPP-E-d3s3: A controller sends employee data to a service provider in a country with no adequacy decision, and the provide
- IAPP-CIPP-E-d3s3: A controller has signed standard contractual clauses with a recipient in a third country, and a new surveillan
- IAPP-CIPP-E-d3s3: A controller has used the same Article 49(1)(a) explicit consent for each of five routine transfers over three
- IAPP-CIPP-E-d3s3: A controller's group company in another member state wants to rely on the group's internal rules for a transfe
- IAPP-CIPP-E-d3s3: A controller relies on the European Union Data Privacy Framework for a transfer to a United States company. Wh
- IAPP-CIPP-E-d3s3: A controller transfers a data subject's data to a lawyer in another country in order to bring a legal claim on
- IAPP-CIPP-E-d3s3: Which two statements about the three routes a transfer to a third country can take are correct? Select the two
- IAPP-CIPP-E-d3s3: A controller encrypts employee data before sending it to a processor outside the European Economic Area, and t
- IAPP-CIPP-E-d3s3: You are asked whether an organisation may simply keep all of its customer data inside the European Economic Ar
- IAPP-CIPP-E-d3s3: A controller's records of processing activities list a transfer to a supplier outside the European Economic Ar
- IAPP-CIPP-E-d3s3: A controller in the EU sends data to a group company in a third country with no adequacy decision. Which two r
- IAPP-CIPP-E-d4s1: A French retailer sells only through its website, which is translated into German and Dutch, and it analyses t
- IAPP-CIPP-E-d4s1: A police authority in a member state processes crime reports, and a data subject asks whether the GDPR applies
- IAPP-CIPP-E-d4s1: A company with no office in the EU sells a subscription app to consumers in Germany and tracks their in-app be
- IAPP-CIPP-E-d4s1: A Spanish group processes the payroll data of its employees at a shared service centre in Morocco. Which state
- IAPP-CIPP-E-d4s1: Which two statements about the territorial scope of the GDPR are correct? Select the two that apply. Name the 
- IAPP-CIPP-E-d4s1: A non-EU company has a website that is only in English, sells to customers across the world including in Franc
- IAPP-CIPP-E-d4s1: You are asked why a national rule requiring data to be stored in the member state where the customer lives is 
- IAPP-CIPP-E-d4s1: A national intelligence agency in a member state processes personal data for national security purposes. Which
- IAPP-CIPP-E-d4s1: A marketing agency analyses the browsing behaviour of website visitors in several member states from a server 
- IAPP-CIPP-E-d4s1: Which two things does the EDPB guidance on Article 3 say about a controller established in the Union whose pro
- IAPP-CIPP-E-d4s1: A controller asks you to summarise when the GDPR applies to it. Which two statements about the scope of the re
- IAPP-CIPP-E-d4s2: A retailer configures its customer system so that only the fields needed for delivery are collected by default
- IAPP-CIPP-E-d4s2: A company with 200 employees runs a small staff survey once a year, and says it does not need a record of proc
- IAPP-CIPP-E-d4s2: A company wants to run an automated system that scores job applicants and rejects many of them on the basis of
- IAPP-CIPP-E-d4s2: A data protection impact assessment finds a high residual risk that the controller has not managed, and the co
- IAPP-CIPP-E-d4s2: A health authority processes patient records nationally and monitors patients' movements at scale to plan serv
- IAPP-CIPP-E-d4s2: You are asked to describe what a data protection officer is expected to do. Which two statements match Article
- IAPP-CIPP-E-d4s2: Which two entries does the record of processing activities under Article 30(1) have to contain? Name the artic
- IAPP-CIPP-E-d4s2: A group of companies in several member states has appointed one data protection officer for the whole group. W
- IAPP-CIPP-E-d4s2: A controller's design review covers what happens by default when a new customer registers on its website. Whic
- IAPP-CIPP-E-d4s2: A controller has carried out an impact assessment and concluded that the residual risk is high, and it has imp
- IAPP-CIPP-E-d4s3: A supervisory authority finds that a controller processed health data without an Article 9(2) condition and tr
- IAPP-CIPP-E-d4s3: A data subject has suffered harm because a controller lost their records, and wants compensation. Which two po
- IAPP-CIPP-E-d4s3: Which two things can a supervisory authority do under Article 58 that a controller is most likely to face in a
- IAPP-CIPP-E-d4s3: A controller is a small company whose annual worldwide turnover is under 10 million EUR, and it commits a seri
- IAPP-CIPP-E-d4s3: A group runs services across five member states, and the complaint is handled by the authority of the main est
- IAPP-CIPP-E-d4s3: A child aged 14 wants to complain to a supervisory authority about a privacy notice. Which two points apply? N
- IAPP-CIPP-E-d4s3: A controller is told that a national supervisory authority has decided not to investigate a complaint about it
- IAPP-CIPP-E-d4s3: A controller has been ordered to suspend a transfer of personal data to a third country and is unhappy. Which 
- IAPP-CIPP-E-d4s3: Which two statements about the enforcement system under the GDPR are correct? Select the two that apply. Name 
- IAPP-CIPP-E-d4s3: A controller's processing is found to breach Article 32, and the authority is deciding the fine. Which two poi
- IAPP-CIPP-E-d5s1: An employer wants to introduce monitoring of how long staff spend on customer calls, and argues that employees
- IAPP-CIPP-E-d5s1: An employer proposes to track staff keystrokes to measure productivity. Which two questions does the GDPR's da
- IAPP-CIPP-E-d5s1: An employer rolls out a bring your own device programme and staff keep work email on personal phones. Which tw
- IAPP-CIPP-E-d5s1: An employer deploys a data loss prevention tool that inspects outbound email for credit card numbers. Which tw
- IAPP-CIPP-E-d5s1: A member state has a collective agreement with the works council that sets rules for monitoring at work. Which
- IAPP-CIPP-E-d5s1: A bank's whistleblowing hotline receives a report that a branch manager has shared a customer's files with a f
- IAPP-CIPP-E-d5s1: An employer wants to add a new badge reader at the entrance to the office. Which two steps does the Article 29
- IAPP-CIPP-E-d5s1: Which two statements about the lawful basis for processing employees' personal data are correct? Select the tw
- IAPP-CIPP-E-d5s1: An employer's monitoring policy covers badge movements, email headers and the websites staff visit. Which two 
- IAPP-CIPP-E-d5s1: You are asked how a member state's national employment law and the GDPR fit together. Which two statements are
- IAPP-CIPP-E-d5s1: An employer is planning to review staff email use after a suspected data leak. Which two points should its com
- IAPP-CIPP-E-d5s2: A shopping centre installs cameras in its car park and puts up a small sign saying only that the area is monit
- IAPP-CIPP-E-d5s2: A private security firm wants to run live facial recognition in a shopping centre to identify a person who has
- IAPP-CIPP-E-d5s2: A national police force installs a camera system in a city centre and a lawyer asks which regime governs the r
- IAPP-CIPP-E-d5s2: A mobile health app derives the user's location in the background to map infection risk, and keeps the history
- IAPP-CIPP-E-d5s2: A retailer runs cameras in its shops to investigate shoplifting, and argues the legitimate interest test is sa
- IAPP-CIPP-E-d5s2: A telecom provider is asked to disclose a customer's call data to a law enforcement authority. Which two point
- IAPP-CIPP-E-d5s2: A company wants to build a service that identifies people in photographs uploaded by users. Which two statemen
- IAPP-CIPP-E-d5s2: Which two statements about the framework for video surveillance in Europe are correct? Select the two that app
- IAPP-CIPP-E-d5s2: You are asked how a controller should approach a proposal to monitor staff emails in order to find a leaked cu
- IAPP-CIPP-E-d5s2: A public authority wants to use facial recognition to find a person recorded on a city centre camera, and it h
- IAPP-CIPP-E-d5s3: A retailer emails a customer about a new product range, and the customer replies that they do not want to be c
- IAPP-CIPP-E-d5s3: A customer has objected to the retailer's marketing, and the retailer now wants to show them adverts selected 
- IAPP-CIPP-E-d5s3: A consent interface on a website makes the reject button smaller and greyer than the accept button, and the ED
- IAPP-CIPP-E-d5s3: A website reads a device identifier from a user's phone in order to show advertising, and the user says they n
- IAPP-CIPP-E-d5s3: A retailer wants to email a customer who has never bought from it, offering a discount on a new range. Which t
- IAPP-CIPP-E-d5s3: A company builds a model that screens job applicants using training data gathered from a large pool of past ap
- IAPP-CIPP-E-d5s3: A consent banner lets a user click reject only after scrolling through a long settings page, while accept is a
- IAPP-CIPP-E-d5s3: Which two statements about the right to object to direct marketing are correct? Select the two that apply. Nam
- IAPP-CIPP-E-d5s3: A retailer uses search engine marketing to place its adverts at the top of a search result for a customer's na
- IAPP-CIPP-E-d5s3: You are asked how a controller's use of a cloud provider in another member state differs from the use of a pro

## What to hand back

The JSON object, exactly as specified above, with 40 questions in
it. Nothing else except the two short lines of self-check at the end.
