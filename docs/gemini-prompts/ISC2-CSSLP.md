# ISC2-CSSLP — Certified Secure Software Lifecycle Professional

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

- **Exam code:** ISC2-CSSLP
- **Course slug:** isc2-certified-secure-software-lifecycle-professional
- **Examining body:** ISC2
- **The bank has 180 questions. The floor is 300, so it needs 120 more — this round should bring 40.**

## The published blueprint

Secure Software Concepts (12%)
Secure Software Lifecycle Management (11%)
Secure Software Requirements (13%)
Secure Software Architecture and Design (15%)
Secure Software Implementation (14%)
Secure Software Testing (14%)
Secure Software Deployment, Operations, Maintenance (11%)
Secure Software Supply Chain (10%)

## Where the facts come from

- the examination page: https://www.isc2.org/certifications/csslp

Write questions that fit the blueprint above. If a question needs a fact the blueprint
does not cover, it does not belong in this bank.

## The lessons, and where the questions go

Put every question into one of these lessons using its source key in "k". Spread the
questions across the lessons in proportion to how much of the syllabus each one covers,
and give every lesson at least one.

- ISC2-CSSLP-d1s1 — 1.1 Core security concepts   (domain: Domain 1: Secure Software Concepts (12%); 12 questions already)
- ISC2-CSSLP-d1s2 — 1.2 Security design principles   (domain: Domain 1: Secure Software Concepts (12%); 9 questions already)
- ISC2-CSSLP-d2s1 — 2.1 Security in the SDLC   (domain: Domain 2: Secure Software Lifecycle Management (11%); 19 questions already)
- ISC2-CSSLP-d3s1 — 3.1 Security requirements   (domain: Domain 3: Secure Software Requirements (13%); 23 questions already)
- ISC2-CSSLP-d4s1 — 4.1 Security architecture and design   (domain: Domain 4: Secure Software Architecture and Design (15%); 27 questions already)
- ISC2-CSSLP-d5s1 — 5.1 Secure coding   (domain: Domain 5: Secure Software Implementation (14%); 26 questions already)
- ISC2-CSSLP-d6s1 — 6.1 Security testing   (domain: Domain 6: Secure Software Testing (14%); 24 questions already)
- ISC2-CSSLP-d7s1 — 7.1 Deployment and operations   (domain: Domain 7: Secure Software Deployment, Operations, Maintenance (11%); 22 questions already)
- ISC2-CSSLP-d8s1 — 8.1 Supply chain security   (domain: Domain 8: Secure Software Supply Chain (10%); 18 questions already)

## The questions already in the bank

Do not write these again. They are cut short so you can see the angle each one takes.

- ISC2-CSSLP-d1s1: A retailer wants the payment details of a customer to be unreadable if the database is stolen. The team has to
- ISC2-CSSLP-d1s1: A developer has to protect a message so that the receiver can tell it has not been altered since it was sent. 
- ISC2-CSSLP-d1s1: A reviewer asks how an application should be designed so that a single server failure does not stop the servic
- ISC2-CSSLP-d1s1: A developer is choosing between a password, a hardware token and a biometric for an application. Here, This on
- ISC2-CSSLP-d1s1: A reviewer asks how an application decides what an authenticated user is allowed to do once the identity is kn
- ISC2-CSSLP-d1s1: A developer needs to be able to show afterwards who performed a given action in the application. In practice, 
- ISC2-CSSLP-d1s1: A legal dispute arises over whether a customer signed a particular order. At this stage, The team has to be ab
- ISC2-CSSLP-d1s1: A reviewer asks where the regulatory and legal requirements come from when an application is designed. The tea
- ISC2-CSSLP-d1s1: A developer is choosing how an application stores and verifies a message so that it can prove the sender's ide
- ISC2-CSSLP-d1s1: A reviewer asks how an application proves to a customer that a downloaded build has not been altered. The revi
- ISC2-CSSLP-d1s1: A reviewer asks which two of the following pairings the CSSLP outline gives for the core security concepts. Th
- ISC2-CSSLP-d1s1: A reviewer asks which two of the following the CSSLP outline gives for the availability concept. The reader of
- ISC2-CSSLP-d1s2: A developer is asked why the application's runtime privileges are limited to what the current operation needs.
- ISC2-CSSLP-d1s2: A bank requires that no single person can both raise and approve a payment. Here, The review happens at the en
- ISC2-CSSLP-d1s2: A reviewer asks how a design has been made to survive the failure of one of its components. For the review, Th
- ISC2-CSSLP-d1s2: An architect is asked why the design does not depend on the secrecy of its own algorithm. In practice, A revie
- ISC2-CSSLP-d1s2: A reviewer asks how the design ensures that every access is checked rather than assumed. At this stage, The ri
- ISC2-CSSLP-d1s2: An architect is asked why the design has been made to use one shared sign-on rather than a password vault per 
- ISC2-CSSLP-d1s2: A reviewer asks how the design keeps a compromise in one component from reaching another. The team has to sett
- ISC2-CSSLP-d1s2: An architect is asked why the design makes the secure action the easy one for the user. The reader of the deli
- ISC2-CSSLP-d1s2: A reviewer asks which two of the following the CSSLP outline names among the design principles in Domain 1. In
- ISC2-CSSLP-d2s1: A company runs an agile programme and the security team has been asked where its work belongs. In this case, T
- ISC2-CSSLP-d2s1: A reviewer asks how the organisation has adopted the security standards it works to. Here, The assessment team
- ISC2-CSSLP-d2s1: An architect is asked what the security strategy and the roadmap for a product have to contain. For the review
- ISC2-CSSLP-d2s1: A reviewer asks how the security documentation has been defined for a programme. In practice, The team has to 
- ISC2-CSSLP-d2s1: A reviewer asks how the security metrics for a programme have been defined. At this stage, The review happens 
- ISC2-CSSLP-d2s1: An engineer is asked what the decommissioning of an application has to settle. This has to be settled before t
- ISC2-CSSLP-d2s1: A reviewer asks how the security reporting has been set up for a programme. A reviewer challenged the last ans
- ISC2-CSSLP-d2s1: An architect is asked how the regulatory and the legal requirements have been brought into the programme. The 
- ISC2-CSSLP-d2s1: A reviewer asks how the programme has decided where the risk sits. In this case, The team has to settle this b
- ISC2-CSSLP-d2s1: An engineer is asked what the secure operation practices for a product have to include. Here, The reader of th
- ISC2-CSSLP-d2s1: A reviewer asks which frameworks the CSSLP outline names as the security frameworks a programme adopts. For th
- ISC2-CSSLP-d2s1: A manager is asked how the security milestones in the roadmap are decided. In practice, The assessment team wi
- ISC2-CSSLP-d2s1: A reviewer asks how the feedback loops in the security reporting have been used. At this stage, Two people on 
- ISC2-CSSLP-d2s1: An architect is asked what the data disposition at the end of an application's life has to settle. The team ha
- ISC2-CSSLP-d2s1: A reviewer asks how the assessment and authorisation process has been used for a product. The review happens a
- ISC2-CSSLP-d2s1: An engineer is asked how the security awareness has been promoted inside the programme. This has to be settled
- ISC2-CSSLP-d2s1: A reviewer asks which two of the following the CSSLP outline places in the secure operation practices of Domai
- ISC2-CSSLP-d2s1: A reviewer asks which two of the following the CSSLP outline places in the security documentation of Domain 2.
- ISC2-CSSLP-d2s1: A reviewer asks which two of the following the CSSLP outline names among the sources of the integrated risk ma
- ISC2-CSSLP-d3s1: A developer is asked to write the security requirements for a new payments application. In this case, A review
- ISC2-CSSLP-d3s1: A reviewer asks what a non-functional security requirement looks like in practice. Here, The risk record will 
- ISC2-CSSLP-d3s1: A developer must identify the compliance requirements for a health application. For the review, The team has t
- ISC2-CSSLP-d3s1: A reviewer asks who owns the data held by a new application and how the ownership is expressed. In practice, T
- ISC2-CSSLP-d3s1: A reviewer asks how the sensitivity of the data has been expressed in the requirements. At this stage, This on
- ISC2-CSSLP-d3s1: A reviewer asks how the requirements have covered the life of the data. The assessment team will test the answ
- ISC2-CSSLP-d3s1: A reviewer asks how the privacy requirements have been expressed for data the application collects. Two people
- ISC2-CSSLP-d3s1: A reviewer asks how the application meets the requirement for the user to be forgotten. The team has to be abl
- ISC2-CSSLP-d3s1: A reviewer asks how the requirements cover data that leaves the country. In this case, The review happens at t
- ISC2-CSSLP-d3s1: A reviewer asks how the requirements cover the accounts that the application itself uses. Here, This has to be
- ISC2-CSSLP-d3s1: A reviewer asks what the reapproval process in the access provisioning is for. For the review, A reviewer chal
- ISC2-CSSLP-d3s1: A reviewer asks how the requirements have been checked against the ways the application could be misused. In p
- ISC2-CSSLP-d3s1: A reviewer asks how the security requirements are traced to the rest of the programme. At this stage, The team
- ISC2-CSSLP-d3s1: A reviewer asks what the requirements have to say about a third-party component the application will embed. Th
- ISC2-CSSLP-d3s1: A reviewer asks how the data handling requirement has been expressed for the personally identifiable informati
- ISC2-CSSLP-d3s1: A developer is asked how the requirement to protect the personally identifiable information has been stated. T
- ISC2-CSSLP-d3s1: A reviewer asks how the requirements have covered the case where the data type in the application is structure
- ISC2-CSSLP-d3s1: A reviewer asks how the requirements have dealt with a user who asks for their data to be deleted in one juris
- ISC2-CSSLP-d3s1: A reviewer asks how the requirements have covered the case where the application is used by two organisations 
- ISC2-CSSLP-d3s1: A reviewer asks what the requirements have to say about the decommissioning of the application. In practice, T
- ISC2-CSSLP-d3s1: A reviewer asks which two of the following the CSSLP outline names among the software security requirement typ
- ISC2-CSSLP-d3s1: A reviewer asks which two of the following the CSSLP outline places among the elements of the data classificat
- ISC2-CSSLP-d3s1: A reviewer asks which two of the following the CSSLP outline names among the elements of the security requirem
- ISC2-CSSLP-d4s1: An architect is asked which secure architecture patterns the CSSLP outline names for designing an application.
- ISC2-CSSLP-d4s1: A reviewer asks how the controls in a design have been chosen. The assessment team will test the answer agains
- ISC2-CSSLP-d4s1: An architect is asked how a design that reaches into a cloud service has been handled. Two people on the team 
- ISC2-CSSLP-d4s1: A reviewer asks how the design has handled the hardware the application runs on. In this case, The team has to
- ISC2-CSSLP-d4s1: A reviewer asks how the design has handled the embedded software in a device. Here, The review happens at the 
- ISC2-CSSLP-d4s1: A reviewer asks how the design has handled the browser side of a rich internet application. For the review, Th
- ISC2-CSSLP-d4s1: An architect is asked how a design that runs across a service oriented architecture has been handled. In pract
- ISC2-CSSLP-d4s1: An architect is asked how a design that includes sensors in a factory has been handled. At this stage, The ris
- ISC2-CSSLP-d4s1: A reviewer asks how the design has handled the location data an application collects. The team has to settle t
- ISC2-CSSLP-d4s1: A reviewer asks how the design has handled the machine learning component of an application. The reader of the
- ISC2-CSSLP-d4s1: A reviewer asks how the design has handled what an application collects on a mobile device without the user ch
- ISC2-CSSLP-d4s1: A reviewer asks how the design has handled the interface between the application and its administration. In th
- ISC2-CSSLP-d4s1: A reviewer asks how the design has handled the dependency between the application and a service it calls. Here
- ISC2-CSSLP-d4s1: An architect is asked how the design has handled the choice of protocol on an interface. For the review, Two p
- ISC2-CSSLP-d4s1: A reviewer asks how the design has handled the reuse of an existing security library. In practice, The team ha
- ISC2-CSSLP-d4s1: A reviewer asks how the design has handled the database it stores its records in. At this stage, The review ha
- ISC2-CSSLP-d4s1: An architect is asked how the design has handled the hardware root of trust in the platform. This has to be se
- ISC2-CSSLP-d4s1: A reviewer asks how the design has handled the restoration of the data after a failure. A reviewer challenged 
- ISC2-CSSLP-d4s1: A reviewer asks how the design has handled the destruction of the data it holds. The risk record will carry wh
- ISC2-CSSLP-d4s1: A reviewer asks which threat modelling methodologies the CSSLP outline names. In this case, The team has to se
- ISC2-CSSLP-d4s1: A reviewer asks how the design has established what the application exposes. Here, The reader of the deliverab
- ISC2-CSSLP-d4s1: A reviewer asks how the design has identified the threats that are credible for the application. For the revie
- ISC2-CSSLP-d4s1: A reviewer asks what the architectural risk assessment has to produce. In practice, The assessment team will t
- ISC2-CSSLP-d4s1: A reviewer asks what the non-functional security properties of the design have to model. At this stage, Two pe
- ISC2-CSSLP-d4s1: A reviewer asks which two of the following the CSSLP outline names among the threat modelling methodologies. T
- ISC2-CSSLP-d4s1: A reviewer asks which two of the following the CSSLP outline names among the secure architecture design patter
- ISC2-CSSLP-d4s1: A reviewer asks which two of the following the CSSLP outline places in the reusable technologies the design ev
- ISC2-CSSLP-d5s1: A developer is asked how the security checks in a framework are enforced. The review happens at the end of the
- ISC2-CSSLP-d5s1: A reviewer asks how a data race in a multi-threaded component has been handled in the secure coding practices.
- ISC2-CSSLP-d5s1: A reviewer asks how the application has been protected against the data it reads from an untrusted source. Her
- ISC2-CSSLP-d5s1: A developer is asked what happens to the data the application returns to a browser. For the review, This has t
- ISC2-CSSLP-d5s1: A reviewer asks what the application logs must not contain. In practice, A reviewer challenged the last answer
- ISC2-CSSLP-d5s1: A reviewer asks how the application manages its sessions. At this stage, The risk record will carry whatever i
- ISC2-CSSLP-d5s1: A reviewer asks how the design has handled the libraries the application calls. The team has to settle this be
- ISC2-CSSLP-d5s1: A reviewer asks how the application has been kept from exhausting the memory or the connections it uses. The r
- ISC2-CSSLP-d5s1: A reviewer asks how the design has kept the sensitive data out of the general purpose fields of the applicatio
- ISC2-CSSLP-d5s1: A reviewer asks how the application has been prevented from reading the data of another tenant on a shared pla
- ISC2-CSSLP-d5s1: A reviewer asks how the design has handled the cryptography inside the application. Here, This one has to be r
- ISC2-CSSLP-d5s1: A reviewer asks how the design has used the security extensions the processor provides. For the review, The as
- ISC2-CSSLP-d5s1: A reviewer asks how the application has been checked for the presence of deliberately inserted malicious code.
- ISC2-CSSLP-d5s1: A reviewer asks how the code has been checked against the known weaknesses. At this stage, Two people on the t
- ISC2-CSSLP-d5s1: A reviewer asks how the code has been analysed for the weaknesses before it is built. The team has to be able 
- ISC2-CSSLP-d5s1: A reviewer asks why the secure code reuse practice is named in the outline. The review happens at the end of t
- ISC2-CSSLP-d5s1: A reviewer asks which security controls the implementation has to include. This has to be settled before the d
- ISC2-CSSLP-d5s1: A reviewer asks how the identified security risks in the code have been addressed. In this case, A reviewer ch
- ISC2-CSSLP-d5s1: A reviewer asks how a component from another organisation has been integrated into the application. Here, The 
- ISC2-CSSLP-d5s1: A reviewer asks how a third-party open source library has been brought into the application. For the review, T
- ISC2-CSSLP-d5s1: A reviewer asks how the build has been protected against a tampered artefact. In practice, The reader of the d
- ISC2-CSSLP-d5s1: A reviewer asks what has been done with the warnings the compiler produced during the build. At this stage, Th
- ISC2-CSSLP-d5s1: A reviewer asks how the build has been hardened against the compiler's own unsafe defaults. The assessment tea
- ISC2-CSSLP-d5s1: A reviewer asks which two of the following the CSSLP outline places among the activities of applying security 
- ISC2-CSSLP-d5s1: A reviewer asks which two of the following the CSSLP outline names among the secure coding practices. In pract
- ISC2-CSSLP-d5s1: A reviewer asks which two of the following the CSSLP outline names among the ways the components are integrate
- ISC2-CSSLP-d6s1: A reviewer asks what the security testing strategy and plan have to set out. The team has to be able to show a
- ISC2-CSSLP-d6s1: A reviewer asks how the security testing has been planned for the application's own logic. In this case, The r
- ISC2-CSSLP-d6s1: A reviewer asks how the security testing has been planned for the behaviour of the application under load and 
- ISC2-CSSLP-d6s1: A reviewer asks how the testing environment has been set up for the security testing. For the review, This has
- ISC2-CSSLP-d6s1: A reviewer asks how the organisation has used the security researchers who report their findings. In practice,
- ISC2-CSSLP-d6s1: A reviewer asks what the test cases have to check when they attack the surface. At this stage, The risk record
- ISC2-CSSLP-d6s1: A reviewer asks how the automated vulnerability testing has been carried out. The team has to settle this befo
- ISC2-CSSLP-d6s1: A reviewer asks how the application has been tested by feeding it random and mutated input. The reader of the 
- ISC2-CSSLP-d6s1: A reviewer asks how the application has been tested for its behaviour under failure and stress. This one has t
- ISC2-CSSLP-d6s1: A reviewer asks how the randomness in the application's own cryptography has been tested. In this case, The as
- ISC2-CSSLP-d6s1: A reviewer asks how the organisation has kept the security testing running as the code changes. Here, Two peop
- ISC2-CSSLP-d6s1: A reviewer asks how the misuse and the abuse cases have been turned into tests. For the review, The team has t
- ISC2-CSSLP-d6s1: A reviewer asks how the organisation has checked that the documentation it ships with the software is correct.
- ISC2-CSSLP-d6s1: A reviewer asks how the organisation has found the functionality that is not documented. At this stage, The re
- ISC2-CSSLP-d6s1: A reviewer asks what has been done with the security implications the test results revealed. This has to be se
- ISC2-CSSLP-d6s1: A reviewer asks how the security errors found in the testing have been classified and tracked. A reviewer chal
- ISC2-CSSLP-d6s1: A reviewer asks how the test data has been handled so that the production records are not copied into the test
- ISC2-CSSLP-d6s1: A reviewer asks how the test data has been generated where the production data could not be reused. In this ca
- ISC2-CSSLP-d6s1: A reviewer asks how the final verification and the validation of the software have been arranged. Here, The te
- ISC2-CSSLP-d6s1: A reviewer asks why the organisation has defined a security test harness for the application. For the review, 
- ISC2-CSSLP-d6s1: A reviewer asks how the organisation has decided between testing in a known environment and testing in an unkn
- ISC2-CSSLP-d6s1: A reviewer asks which two of the following the CSSLP outline places among the ways the test data is handled se
- ISC2-CSSLP-d6s1: A reviewer asks which two of the following the CSSLP outline names among the test case types. Two people on th
- ISC2-CSSLP-d6s1: A reviewer asks which two of the following the CSSLP outline places in the security error classification of Do
- ISC2-CSSLP-d7s1: An architect is asked what the operational risk analysis for a new release has to cover. The assessment team w
- ISC2-CSSLP-d7s1: A reviewer asks how the organisation has decided what the administrators need to be trained on before the rele
- ISC2-CSSLP-d7s1: A reviewer asks how the organisation has checked that the release complies with the law it is subject to. Two 
- ISC2-CSSLP-d7s1: A reviewer asks how the organisation has assessed the integration of the release with the systems around it. I
- ISC2-CSSLP-d7s1: A reviewer asks how the organisation has controlled the configuration of the servers it releases to. Here, The
- ISC2-CSSLP-d7s1: A reviewer asks how the organisation has kept the release artefacts verifiable. For the review, The review hap
- ISC2-CSSLP-d7s1: A reviewer asks what has been done to make the pipeline itself secure. In practice, This has to be settled bef
- ISC2-CSSLP-d7s1: A reviewer asks where the application's credentials and its secrets are kept. At this stage, A reviewer challe
- ISC2-CSSLP-d7s1: A reviewer asks how the organisation has secured the installation of the software on a new device. The risk re
- ISC2-CSSLP-d7s1: A reviewer asks how the organisation has secured the key generation for the devices it ships. The team has to 
- ISC2-CSSLP-d7s1: A reviewer asks who has authorised the software to operate. The reader of the deliverable will check it agains
- ISC2-CSSLP-d7s1: A reviewer asks how the organisation has kept watching the software once it is running. In this case, This one
- ISC2-CSSLP-d7s1: A reviewer asks what the organisation has done with the data the running software produces so that it can be m
- ISC2-CSSLP-d7s1: A reviewer asks how the organisation has brought its monitoring into the wider security picture. For the revie
- ISC2-CSSLP-d7s1: A reviewer asks how the organisation has executed the incident response plan for the software. In practice, Tw
- ISC2-CSSLP-d7s1: A reviewer asks how the organisation has handled the vulnerabilities that are found in the running software. A
- ISC2-CSSLP-d7s1: A reviewer asks how the organisation has made the runtime protection part of the release. The team has to be a
- ISC2-CSSLP-d7s1: A reviewer asks how the organisation has kept the software running when one of its dependencies fails. The rev
- ISC2-CSSLP-d7s1: A reviewer asks how the organisation has tied the software's own targets to the contract with its customers. T
- ISC2-CSSLP-d7s1: A reviewer asks which two of the following the CSSLP outline places among the operational risk analysis activi
- ISC2-CSSLP-d7s1: A reviewer asks which two of the following the CSSLP outline names among the continuous monitoring elements in
- ISC2-CSSLP-d7s1: A reviewer asks which two of the following the CSSLP outline names among the continuity of operations elements
- ISC2-CSSLP-d8s1: A reviewer asks how the organisation has managed the risk in the components it takes into its software. In thi
- ISC2-CSSLP-d8s1: A reviewer asks how the organisation has assessed the risk of a component before taking it in. Here, This has 
- ISC2-CSSLP-d8s1: A reviewer asks how the organisation has kept its list of the third-party components current. For the review, 
- ISC2-CSSLP-d8s1: A reviewer asks how the organisation has analysed the security of the third-party software it depends on. In p
- ISC2-CSSLP-d8s1: A reviewer asks how the organisation has checked that a component came from where it says it came from. At thi
- ISC2-CSSLP-d8s1: A reviewer asks how the organisation has verified the code it receives from a supplier. The reader of the deli
- ISC2-CSSLP-d8s1: A reviewer asks what the organisation has secured about the code repository it uses. This one has to be right,
- ISC2-CSSLP-d8s1: A reviewer asks what right the organisation has reserved to examine its suppliers' security. The assessment te
- ISC2-CSSLP-d8s1: A reviewer asks how the organisation has ensured the supplier meets the security requirements it set. In this 
- ISC2-CSSLP-d8s1: A reviewer asks what the organisation has agreed with its supplier about the reporting of a vulnerability in t
- ISC2-CSSLP-d8s1: A reviewer asks how the organisation has agreed with its supplier who tests what. For the review, The team has
- ISC2-CSSLP-d8s1: A reviewer asks how the organisation has brought the supplier's logs into its own monitoring. In practice, The
- ISC2-CSSLP-d8s1: A reviewer asks what the organisation has agreed with a supplier that supplies a component the business depend
- ISC2-CSSLP-d8s1: A reviewer asks why the organisation has required the code escrow of a supplier's component. This has to be se
- ISC2-CSSLP-d8s1: A reviewer asks what the organisation has established about the support for a supplier's component. A reviewer
- ISC2-CSSLP-d8s1: A reviewer asks which two of the following the CSSLP outline names among the elements of the software supply c
- ISC2-CSSLP-d8s1: A reviewer asks which two of the following the CSSLP outline names among the ways the security of third-party 
- ISC2-CSSLP-d8s1: A reviewer asks which two of the following the CSSLP outline names among the contractual requirements of Domai

## What to hand back

The JSON object, exactly as specified above, with 40 questions in
it. Nothing else except the two short lines of self-check at the end.
