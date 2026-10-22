# ISC2-CCSP — Certified Cloud Security Professional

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

- **Exam code:** ISC2-CCSP
- **Course slug:** isc2-ccsp
- **Examining body:** ISC2
- **The bank has 160 questions. The floor is 300, so it needs 140 more — this round should bring 40.**

## The published blueprint

Cloud Concepts, Architecture and Design (17%)
Cloud Data Security (20%)
Cloud Platform and Infrastructure Security (17%)
Cloud Application Security (16%)
Cloud Security Operations (17%)
Legal, Risk and Compliance (13%)

## Where the facts come from

- the examination page: https://www.isc2.org/certifications/ccsp/ccsp-exam-outline

Write questions that fit the blueprint above. If a question needs a fact the blueprint
does not cover, it does not belong in this bank.

## The lessons, and where the questions go

Put every question into one of these lessons using its source key in "k". Spread the
questions across the lessons in proportion to how much of the syllabus each one covers,
and give every lesson at least one.

- ISC2-CCSP-d1s1 — 1.1 Cloud computing concepts, roles and characteristics   (domain: Domain 1: Cloud Concepts, Architecture and Design (17%); 9 questions already)
- ISC2-CCSP-d1s2 — 1.2 The cloud reference architecture and its shared considerations   (domain: Domain 1: Cloud Concepts, Architecture and Design (17%); 9 questions already)
- ISC2-CCSP-d1s3 — 1.3 Cloud security concepts, design principles and the provider   (domain: Domain 1: Cloud Concepts, Architecture and Design (17%); 9 questions already)
- ISC2-CCSP-d2s1 — 2.1 Cloud data concepts and storage architectures   (domain: Domain 2: Cloud Data Security (20%); 11 questions already)
- ISC2-CCSP-d2s2 — 2.3 Data security technologies, discovery and classification   (domain: Domain 2: Cloud Data Security (20%); 11 questions already)
- ISC2-CCSP-d2s3 — 2.6 Rights management, retention, archiving and auditability   (domain: Domain 2: Cloud Data Security (20%); 10 questions already)
- ISC2-CCSP-d3s1 — 3.1 Platform components and the secure data centre   (domain: Domain 3: Cloud Platform and Infrastructure Security (17%); 10 questions already)
- ISC2-CCSP-d3s2 — 3.2 Infrastructure risks and the controls that answer them   (domain: Domain 3: Cloud Platform and Infrastructure Security (17%); 9 questions already)
- ISC2-CCSP-d3s3 — 3.5 Business continuity and disaster recovery in the cloud   (domain: Domain 3: Cloud Platform and Infrastructure Security (17%); 8 questions already)
- ISC2-CCSP-d4s1 — 4.1 Application security awareness and the secure development life cycle   (domain: Domain 4: Cloud Application Security (16%); 8 questions already)
- ISC2-CCSP-d4s2 — 4.3 Applying the SDLC, assurance and validated software   (domain: Domain 4: Cloud Application Security (16%); 10 questions already)
- ISC2-CCSP-d4s3 — 4.6 Cloud application architecture and identity design   (domain: Domain 4: Cloud Application Security (16%); 8 questions already)
- ISC2-CCSP-d5s1 — 5.1 Building and operating the cloud infrastructure   (domain: Domain 5: Cloud Security Operations (17%); 9 questions already)
- ISC2-CCSP-d5s2 — 5.2 Operational controls, standards and the people around them   (domain: Domain 5: Cloud Security Operations (17%); 9 questions already)
- ISC2-CCSP-d5s3 — 5.3 Digital forensics and the security operations centre   (domain: Domain 5: Cloud Security Operations (17%); 9 questions already)
- ISC2-CCSP-d6s1 — 6.1 Legal requirements, unique risks and privacy   (domain: Domain 6: Legal, Risk and Compliance (13%); 8 questions already)
- ISC2-CCSP-d6s2 — 6.2 The audit process in a cloud   (domain: Domain 6: Legal, Risk and Compliance (13%); 7 questions already)
- ISC2-CCSP-d6s3 — 6.3 Cloud risk management and the contract   (domain: Domain 6: Legal, Risk and Compliance (13%); 6 questions already)

## The questions already in the bank

Do not write these again. They are cut short so you can see the angle each one takes.

- ISC2-CCSP-d1s1: A housing association buys a rent collection service from a public cloud provider, and a consultancy manages t
- ISC2-CCSP-d1s1: The cloud team at Bexhill Row notes that one physical machine is serving forty separate customers, each of whi
- ISC2-CCSP-d1s1: The security lead at Fernbank Rise writes that the customer owns the data, the identities and the configuratio
- ISC2-CCSP-d1s1: An incident at Carrow Point is traced to the automation that moves workloads between hosts, and the customer c
- ISC2-CCSP-d1s1: The security team at Verwood Lane has to work out which of the cloud parties is accountable for the isolation 
- ISC2-CCSP-d1s1: The new cloud manager at Brookvale Park is asked to explain the characteristics of the service to the finance 
- ISC2-CCSP-d1s1: The finance team at Moorcroft wants to know what it is actually paying for in a cloud bill, and asks the secur
- ISC2-CCSP-d1s1: The customer at Halliwell Park wants its tenant data kept in a particular region because of the law that appli
- ISC2-CCSP-d1s1: The partner on the contract at Dunmowe is asked which of the cloud parties is accountable for what, and the an
- ISC2-CCSP-d1s2: The architecture group at Wrenbury Park has to document the platform the provider runs the customer's applicat
- ISC2-CCSP-d1s2: A contract at Ashcombe Green promises ninety-nine point nine per cent availability and states what happens to 
- ISC2-CCSP-d1s2: The customer at Kirkby Vale wants to take its workload and its data to a different provider in a year. Which s
- ISC2-CCSP-d1s2: A retailer at Dunmowe runs its customer service platform on a provider's platform, its order system on its own
- ISC2-CCSP-d1s2: The architecture group at Sennick Park has to answer the board questions about the arrangement before the cont
- ISC2-CCSP-d1s2: The platform team at Ravensgate is asked what a customer still has to run when it consumes a platform as a ser
- ISC2-CCSP-d1s2: The requirement at Morpeth Row is that the service keeps working when a single component fails, and that the d
- ISC2-CCSP-d1s2: The board at Hanbury Court asks which of the outline's related technologies would move the processing of a vid
- ISC2-CCSP-d1s2: The procurement team at Lindholme compares three quotes, each on a different service model, and has to write t
- ISC2-CCSP-d1s3: The architect at Glenhaven Court is modelling the access to a cloud platform and names three kinds. Which set 
- ISC2-CCSP-d1s3: The procurement team at Trawscoe has a Common Criteria certificate for the hypervisor the provider uses. What 
- ISC2-CCSP-d1s3: The cloud team at Alverton has deployed a workload from a signed image that cannot be changed once it is runni
- ISC2-CCSP-d1s3: The board at Verrow Green wants the recovery objectives for the customer service platform. Which source does t
- ISC2-CCSP-d1s3: The design review at Ravensborne Group is writing the secure design principles into the standard that the team
- ISC2-CCSP-d1s3: The security architect at Kingsmead has to record the functional security requirements for a new cloud arrange
- ISC2-CCSP-d1s3: The automation team at Northmoor has wired the detection and the response tooling together so that a confirmed
- ISC2-CCSP-d1s3: The data science team at Ferrierdale trains a model on data that arrives from an outside feed. Which statement
- ISC2-CCSP-d1s3: The security team at Highfell Park has to write the hygiene practices into the standard for the platform it us
- ISC2-CCSP-d2s1: The data protection officer at Corbett Hill finds patient records in the platform, the analytics project, the 
- ISC2-CCSP-d2s1: A batch job at Wharfe Vale runs for two hours and then stops. Its scratch space holds patient identifiers that
- ISC2-CCSP-d2s1: The data team at Cranleigh Park is choosing where the records will sit, and the architecture note has to say w
- ISC2-CCSP-d2s1: The architect at Prescot Mill needs a disk for a transactional application that writes records at random. Whic
- ISC2-CCSP-d2s1: The export from Savernake College leaves the platform every night for the partner that uses it. Which statemen
- ISC2-CCSP-d2s1: The data protection officer at Havelock Yard writes the retention rule for the platform. Which sequence of lif
- ISC2-CCSP-d2s1: The security team at Marlbrook has found that a container of archived media is readable by anyone with the lin
- ISC2-CCSP-d2s1: The assessor at Rathmell North has to record the exposure of each store before the platform goes live. Which t
- ISC2-CCSP-d2s1: The data protection officer at Cranleigh Park is asked to explain where the records of a customer sit in the e
- ISC2-CCSP-d2s1: The records at Warkham Hill are copied into a reporting project every night, and the copy in the project is ne
- ISC2-CCSP-d2s1: The platform at Tresham Down collects a continuous feed of device data before anything is done with it, and th
- ISC2-CCSP-d2s2: The team at Brackhill Works has bought data loss prevention tooling and it blocks nothing. What is the most li
- ISC2-CCSP-d2s2: The data team at Cranleigh Park replaces the customer number in the analytics copy with a token, and keeps the
- ISC2-CCSP-d2s2: The security team at Weatherby has to find the personal data across the estate before it can classify any of i
- ISC2-CCSP-d2s2: The privacy officer at Threshfold finds a copy of the customer database in a region the customer never chose. 
- ISC2-CCSP-d2s2: The data protection officer at Trewell Down is choosing the protection for the customer records and has to rec
- ISC2-CCSP-d2s2: The team at Norbridge Court has classified the customer records, and the control still does not stop the expor
- ISC2-CCSP-d2s2: The architect at Marlow End has to hold the secrets that the deployment pipeline uses. Which statement describ
- ISC2-CCSP-d2s2: The data protection officer at Holmwood has to report on the estate, and the first task is a discovery sweep. 
- ISC2-CCSP-d2s2: The security team at Orrell Park has to send the customer number to a partner who will use it to look up an ac
- ISC2-CCSP-d2s2: The compliance team at Harrowglen has classified the records and the labels now travel with the data, but the 
- ISC2-CCSP-d2s2: The discovery sweep at Ferrier Hill finds the customer records in four systems, and only one of them holds the
- ISC2-CCSP-d2s3: The records team at Lindfield Hall runs a nightly deletion job against the class of data that expires that nig
- ISC2-CCSP-d2s3: The compliance team at Farrowdale has to defend a complaint about a record, and the record has been archived r
- ISC2-CCSP-d2s3: The compliance team at Oakhanger wants the data events to be usable in a dispute two years later. Which two st
- ISC2-CCSP-d2s3: The document system at Yarwell lets the team see who may open a contract without asking the system each time. 
- ISC2-CCSP-d2s3: The research group at Coldstream has trained a model on the customer data set, and the data protection officer
- ISC2-CCSP-d2s3: The board at Ravensmere Park asks the data protection officer to explain the three jobs in the retention polic
- ISC2-CCSP-d2s3: The compliance lead at Ashby Vale wants the data events to be usable in a dispute two years later, and the eve
- ISC2-CCSP-d2s3: The data set at Rothsay is used to train a model, and an attacker alters a small number of the records so that
- ISC2-CCSP-d2s3: The records at Netherby Cross are released to a customer on request, and the release has to be provable years 
- ISC2-CCSP-d2s3: The compliance team at Larkfield wants to show that a record was not altered after it was written. Which state
- ISC2-CCSP-d3s1: The assessor at Highbury Cross is working through the components of the provider's platform and reaches the on
- ISC2-CCSP-d3s1: The data centre at Cauldwell Road has two utility feeds and the cooling arranged in two halves, but only one c
- ISC2-CCSP-d3s1: The assessor at Whaddon Green is working through the components of the platform with the provider team. Which 
- ISC2-CCSP-d3s1: The customer at Sinderby has to satisfy itself about the isolation between the tenants of the platform it uses
- ISC2-CCSP-d3s1: The assessor at Lowgill is checking the environmental design of the site against the outline. Which two elemen
- ISC2-CCSP-d3s1: The provider at Marbury End explains that its data centre is built for resilience. Which question tests that c
- ISC2-CCSP-d3s1: The customer at Ardleigh has asked whether the platform it uses is highly available, and the provider has answ
- ISC2-CCSP-d3s1: The design review at Dalston Green is deciding how the platform will be partitioned before the tenants arrive.
- ISC2-CCSP-d3s1: The provider at Whitton End says that the platform it runs the workloads on can be reached by its own administ
- ISC2-CCSP-d3s1: The assessor at Ravensgate is shown the resilience claim for a site and is told that the two utility feeds and
- ISC2-CCSP-d3s2: The risk team at Cranborne has listed the things that could go wrong with the platform the organisation uses, 
- ISC2-CCSP-d3s2: The supplier credentials at Fennimore were given more rights than the integration needs, and nobody reviews th
- ISC2-CCSP-d3s2: The customer at Ravensgate has found that the logs for its own resources are available to it, while the platfo
- ISC2-CCSP-d3s2: The security lead at Carrowmore is placing the controls for the new platform into the four groups the standard
- ISC2-CCSP-d3s2: The assessment at Hartsend finds a storage container in the platform that is readable by anyone on the interne
- ISC2-CCSP-d3s2: The customer at Tregarrick has to decide what to do about a telemetry feed the plant no longer needs. Which tr
- ISC2-CCSP-d3s2: The risk team at Pinhoult has to name the attacks the estate is exposed to before it can score them. Which two
- ISC2-CCSP-d3s2: The assessment at Rowley Barn finds that the provider's own controls cover the platform but say nothing about 
- ISC2-CCSP-d3s2: The risk team at Harrowden has a risk it cannot control technically because the weakness is in the provider's 
- ISC2-CCSP-d3s3: The payments company at Belhaven Cross sets a recovery time objective of one hour for its ledger. Which statem
- ISC2-CCSP-d3s3: The provider at Winterborne commits to restoring its platform within four hours, and the customer's own recove
- ISC2-CCSP-d3s3: The board at Marden Vale has a platform as a service arrangement and asks why the continuity plan is not simpl
- ISC2-CCSP-d3s3: The board at Tarnaby Cross is writing the continuity requirements for the new platform, and the numbers have t
- ISC2-CCSP-d3s3: The exercise at Upton Cross restores the platform in the second region and the data comes back, but the applic
- ISC2-CCSP-d3s3: The plan at Kirkmarnock says that the provider restores the platform, the customer rebuilds the data and the a
- ISC2-CCSP-d3s3: The service at Harlestone has a recovery point objective of five minutes, and the design is on a nightly copy.
- ISC2-CCSP-d3s3: The provider at Kelso Marsh publishes an availability commitment for its platform, and the customer has writte
- ISC2-CCSP-d4s1: The development team at Blackmoor Vale has been told which list of weaknesses to work from for the interfaces 
- ISC2-CCSP-d4s1: The release checklist at Fenholt Park asks what has to be verified before an application goes live. Which docu
- ISC2-CCSP-d4s1: The engineering group at Ravensgate is rewriting the life cycle so that the security work sits inside each pha
- ISC2-CCSP-d4s1: The team at Cawthorne Bank is writing the awareness session for the developers who will build a new service. W
- ISC2-CCSP-d4s1: The team at Westmere Vale was told that the application is secure because it runs in the cloud. Which statemen
- ISC2-CCSP-d4s1: The interface team at Rollesby has to measure the assurance of the interface before it is exposed. Which state
- ISC2-CCSP-d4s1: The developers at Lyndhurst Road have been told to use the standard that says what has to be verified at each 
- ISC2-CCSP-d4s1: The team at Ravensgate is told that the web application list covers the weaknesses in the application they are
- ISC2-CCSP-d4s2: The team at Tanglewood classifies the threats to a new component as spoofing, tampering, repudiation, informat
- ISC2-CCSP-d4s2: The release at Hartsfield fails because a component in the build carries a known weakness that the team did no
- ISC2-CCSP-d4s2: The team at Wenningham has a test that instruments the running application and reports the weakness as it is e
- ISC2-CCSP-d4s2: The customer at Rosewell audits the software house and asks for the list of every third-party component in the
- ISC2-CCSP-d4s2: The risk team at Avenel Green is writing the cloud specific risks into the life cycle that the developers foll
- ISC2-CCSP-d4s2: The build at Norbury Vale is stopped by the pipeline because a component has a known weakness. Which practice 
- ISC2-CCSP-d4s2: The team at Cranborne Vale has finished the design of a component and is about to write the code. Which activi
- ISC2-CCSP-d4s2: The release at Ravensworth Park carries a component that the supplier has withdrawn, and the customer asks wha
- ISC2-CCSP-d4s2: The team at Keppel Lane has to test the application against a requirement, and the test has to know what the c
- ISC2-CCSP-d4s2: The release checklist at Orton Bridge requires the abuse cases to be run before the application is exposed. Wh
- ISC2-CCSP-d4s3: The application at Fairhurst Green is reached from the internet, and the security team wants to block the atta
- ISC2-CCSP-d4s3: The partner at Glenmoor Reach needs an interface to the retailer's ordering service, and the retailer does not
- ISC2-CCSP-d4s3: The security architect at Marlbrook Reach is choosing the components that will sit around the new application.
- ISC2-CCSP-d4s3: The service at Bexhill Wood is built as containers and orchestrated, and the security team wants a compromised
- ISC2-CCSP-d4s3: The team at Cawthorne Vale needs the credential of the service that calls the payment provider, and the config
- ISC2-CCSP-d4s3: The developers at Highferry have started using a cloud service that the organisation has not approved, and nob
- ISC2-CCSP-d4s3: The application at Fenner Hollow reads the customer records straight from the database, and the team wants to 
- ISC2-CCSP-d4s3: The partner at Rowanbank Hill has to reach the retailer's ordering service, and the retailer does not want to 
- ISC2-CCSP-d5s1: The provider at Fernlea holds the keys for its customers' data in a dedicated device and performs the encrypti
- ISC2-CCSP-d5s1: The platform at Oakhanger runs its hypervisor on an existing operating system rather than on the bare metal. W
- ISC2-CCSP-d5s1: The administrators at Woldingham reach the management console of the platform. Which statement best describes 
- ISC2-CCSP-d5s1: The assessor at Hartsend Park is working through the network controls that the provider has put in place. Whic
- ISC2-CCSP-d5s1: The operations team at Marlow Dene has a weakness that is being exploited in the sector and a second one that 
- ISC2-CCSP-d5s1: The monitoring at Cossall Green covers the disk, the processor, the fan and the temperature, and separately th
- ISC2-CCSP-d5s1: The platform at Broadwater Park uses a hardware security module for the keys that sign the customer statements
- ISC2-CCSP-d5s1: The team at Cavendish Row has to reach the guests of the platform without a jump host, and the assessor asks h
- ISC2-CCSP-d5s1: The platform at Elsworth Park has a clustered pair of hosts, and one of them goes into maintenance mode every 
- ISC2-CCSP-d5s2: The team at Northbury has just closed an incident and the same failure has happened twice this quarter. Which 
- ISC2-CCSP-d5s2: The audit at Winterhill asks which standard the service management system is measured against, and which set o
- ISC2-CCSP-d5s2: The service manager at Trelawney Mill is mapping the team process onto the twelve areas the standard uses. Whi
- ISC2-CCSP-d5s2: The regulator at Corton Vale requires a report on a serious incident within a set window. Which statement is t
- ISC2-CCSP-d5s2: The team at Hazelmere has separated the release management from the deployment management. What does the separ
- ISC2-CCSP-d5s2: The security lead at Gorsehill has to record which standards the platform is measured against for the audit. W
- ISC2-CCSP-d5s2: The service manager at Marle Fields has mapped the team's own process onto the twelve operational management a
- ISC2-CCSP-d5s2: The supplier contract at Wetherby Down names an escalation contact, and the customer has never used it. Which 
- ISC2-CCSP-d5s2: The assessment at Coldstream Cross asks which of the outline's frameworks the organisation uses for the contro
- ISC2-CCSP-d5s3: The investigator at Kirkdale has collected the evidence from a running server and is now taking it into the ev
- ISC2-CCSP-d5s3: The assessment at Brinsley Cross finds that the chain of custody for the collected logs was written a week aft
- ISC2-CCSP-d5s3: The assessor at Cranborne Reach is checking how the operations centre is run and what it watches. Which two st
- ISC2-CCSP-d5s3: The security team at Torwood has a detection of a single unusual sign-in and a correlated set of a hundred of 
- ISC2-CCSP-d5s3: The provider at Halverston is asked what makes its cloud forensic work harder than the same work on its own es
- ISC2-CCSP-d5s3: The assurance team at Warkham Hill is comparing the two testing activities before it plans the year. Which two
- ISC2-CCSP-d5s3: The evidence at Northbury Reach was collected from a live system because the machine had to stay up. Which sta
- ISC2-CCSP-d5s3: The operations centre at Pentreath runs a monthly sweep of the estate for the weaknesses it already knows abou
- ISC2-CCSP-d5s3: The centre at Wainfleet has a detection in the firewall log and nothing anywhere else, and the analyst cannot 
- ISC2-CCSP-d6s1: The records at Clowesdale are the health information of the patients, and the provider has also promised its c
- ISC2-CCSP-d6s1: A legal demand asks the organisation at Shipton to produce the customer records from three years ago. Why is t
- ISC2-CCSP-d6s1: The privacy impact assessment at Hordle is written after the migration to the platform has already begun. Whic
- ISC2-CCSP-d6s1: The compliance team at Havelock End is building the legal requirement list for the new platform. Which two sta
- ISC2-CCSP-d6s1: The university at Ryley Green holds the records of its students and has to satisfy the education privacy law o
- ISC2-CCSP-d6s1: The council at Aylestone is told that the data it holds in the cloud is subject to the law of the country the 
- ISC2-CCSP-d6s1: The organisation at Brindley has to hold the personal data in the cloud in a way that a third party can be sat
- ISC2-CCSP-d6s1: The organisation at Deepdale has to satisfy the law of two countries for the same record, and the two rules as
- ISC2-CCSP-d6s2: The compliance team at Ashcroft reads the assurance report its provider publishes and finds that the identity 
- ISC2-CCSP-d6s2: The audit of the payments platform at Marden Hill has to satisfy the card scheme's own regime rather than a ge
- ISC2-CCSP-d6s2: The compliance team at Rudgewood has a requirement from its regulator and has to work out which controls satis
- ISC2-CCSP-d6s2: The audit planner at Rowley Cross is planning a year of assurance across the platform and the estate. Which tw
- ISC2-CCSP-d6s2: The organisation at Stanhope has its data, its platform and its staff in three different countries. Which outl
- ISC2-CCSP-d6s2: The audit planner at Fennay has to record which policies apply to the cloud arrangement. Which two statements 
- ISC2-CCSP-d6s2: The auditor at Hartsend wants to see that the cloud arrangement produces the controls it claims, and the custo
- ISC2-CCSP-d6s3: The board at Windrush asks what the cloud does to the risk register, and the consultant answers that the risks
- ISC2-CCSP-d6s3: The contract at Bexhill has a service level of ninety-nine point nine per cent and no remedy. What is the weak
- ISC2-CCSP-d6s3: The logistics company at Cadbury Green wants to move its dispatch system away from its provider, and the provi
- ISC2-CCSP-d6s3: The procurement team at Blackthorn Vale is drafting the cloud contract and has to settle what goes into it. Wh
- ISC2-CCSP-d6s3: The compliance team at Wrenfield has identified a risk that it cannot manage with any technical control. Which
- ISC2-CCSP-d6s3: The board at Trelawney is told that the dispatch system, the customer portal and the telemetry are all with on

## What to hand back

The JSON object, exactly as specified above, with 40 questions in
it. Nothing else except the two short lines of self-check at the end.
