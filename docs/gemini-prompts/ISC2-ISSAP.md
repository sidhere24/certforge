# ISC2-ISSAP — Information Systems Security Architecture Professional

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

- **Exam code:** ISC2-ISSAP
- **Course slug:** isc2-information-systems-security-architecture-professional
- **Examining body:** ISC2
- **The bank has 171 questions. The floor is 300, so it needs 129 more — this round should bring 40.**

## The published blueprint

Governance, Risk, and Compliance (GRC) (21%)
Security Architecture Modeling (22%)
Infrastructure and System Security Architecture (32%)
Identity and Access Management (IAM) Architecture (25%)

## Where the facts come from

- the examination page: https://www.isc2.org/certifications/issap

Write questions that fit the blueprint above. If a question needs a fact the blueprint
does not cover, it does not belong in this bank.

## The lessons, and where the questions go

Put every question into one of these lessons using its source key in "k". Spread the
questions across the lessons in proportion to how much of the syllabus each one covers,
and give every lesson at least one.

- ISC2-ISSAP-d1s1 — 1.1 Legal, regulatory and organisational requirements   (domain: Domain 1: Governance, Risk, and Compliance (GRC) (21%); 18 questions already)
- ISC2-ISSAP-d1s2 — 1.2 Architecting for GRC   (domain: Domain 1: Governance, Risk, and Compliance (GRC) (21%); 17 questions already)
- ISC2-ISSAP-d2s1 — 2.1 Security architecture approach   (domain: Domain 2: Security Architecture Modeling (22%); 21 questions already)
- ISC2-ISSAP-d2s2 — 2.2 Verify and validate design   (domain: Domain 2: Security Architecture Modeling (22%); 21 questions already)
- ISC2-ISSAP-d3s1 — 3.1 Infrastructure and system security requirements   (domain: Domain 3: Infrastructure and System Security Architecture (32%); 16 questions already)
- ISC2-ISSAP-d3s2 — 3.2 Architect infrastructure and system security   (domain: Domain 3: Infrastructure and System Security Architecture (32%); 21 questions already)
- ISC2-ISSAP-d3s3 — 3.3 Architect cryptographic solutions   (domain: Domain 3: Infrastructure and System Security Architecture (32%); 13 questions already)
- ISC2-ISSAP-d4s1 — 4.1 Architect identity lifecycle   (domain: Domain 4: Identity and Access Management (IAM) Architecture (25%); 15 questions already)
- ISC2-ISSAP-d4s2 — 4.2 Architect identity authentication   (domain: Domain 4: Identity and Access Management (IAM) Architecture (25%); 15 questions already)
- ISC2-ISSAP-d4s3 — 4.3 Architect identity authorization   (domain: Domain 4: Identity and Access Management (IAM) Architecture (25%); 14 questions already)

## The questions already in the bank

Do not write these again. They are cut short so you can see the angle each one takes.

- ISC2-ISSAP-d1s1: A bank's architect is choosing the security standards the design will be measured against, and a colleague arg
- ISC2-ISSAP-d1s1: A manufacturer integrates a component from a supplier who also operates the maintenance service, and the archi
- ISC2-ISSAP-d1s1: A hospital's design must handle personal health information, and the architect asks which body of requirements
- ISC2-ISSAP-d1s1: A design review asks how the architecture keeps working when a single supplier's service is withdrawn from the
- ISC2-ISSAP-d1s1: A design review is asked whether the architecture has been built to survive the failure of the component it de
- ISC2-ISSAP-d1s1: An architect has to record which standards, regulations and guidelines reach a new design, and the artefact wi
- ISC2-ISSAP-d1s1: An architect is asked whether a design that depends on a single overseas processing centre meets the requireme
- ISC2-ISSAP-d1s1: A design review finds that the architecture was built to a two-year-old version of a standard, and the newer v
- ISC2-ISSAP-d1s1: A charity's architect must show that the design meets the obligations it has taken on with a partner organisat
- ISC2-ISSAP-d1s1: A reviewer asks why an architect has to identify the requirements before the design starts rather than as the 
- ISC2-ISSAP-d1s1: A bank's architect is told the design has to satisfy the regulator's rules and the card scheme's rules, and th
- ISC2-ISSAP-d1s1: An architect has designed a system that keeps personal data in a country whose law the organisation has not pr
- ISC2-ISSAP-d1s1: A review board asks whether the architecture has been designed against the requirements that will apply in thr
- ISC2-ISSAP-d1s1: An architect has listed the laws that reach a payment system and now has to list the industry and contractual 
- ISC2-ISSAP-d1s1: A reviewer asks why the architect recorded the standards that the organisation does not use. The reader of the
- ISC2-ISSAP-d1s1: A bank's architect has to show that the design survives the withdrawal of the cloud provider it uses. This is 
- ISC2-ISSAP-d1s1: A design has been approved and the architect's record of the applicable requirements is now used by the audito
- ISC2-ISSAP-d1s1: A reviewer asks which requirements reach a design that stores health data and also accepts card payments. Here
- ISC2-ISSAP-d1s2: An architect is asked to start a design and the first thing required is a clear statement of what the system i
- ISC2-ISSAP-d1s2: A security architect has to design how the organisation will see and report on the health of its own systems. 
- ISC2-ISSAP-d1s2: A bank has to design a system whose records will be produced under legal process and examined by a forensic ex
- ISC2-ISSAP-d1s2: An architect is asked how the design will demonstrate that it meets a high assurance requirement, and the answ
- ISC2-ISSAP-d1s2: A design review asks that the risk assessment the organisation already did be carried into the architecture ra
- ISC2-ISSAP-d1s2: A risk owner asks the architect which treatment to apply to a risk the design has exposed. This one has to be 
- ISC2-ISSAP-d1s2: An architect has to design a monitoring capability and the organisation's compliance team needs evidence from 
- ISC2-ISSAP-d1s2: A design review asks how the architecture proves that a sensitive transaction could not have been carried out 
- ISC2-ISSAP-d1s2: A bank's stakeholders disagree about what the new system is for, and the architect has to settle it before des
- ISC2-ISSAP-d1s2: A reviewer asks why the architect's design documentation has to carry the risk assessment artefacts forward ra
- ISC2-ISSAP-d1s2: An architect has finished the design and the risk owner asks whether to accept or to mitigate a risk the desig
- ISC2-ISSAP-d1s2: A design review asks how the architecture will let a compliance auditor see, in one place, that the controls t
- ISC2-ISSAP-d1s2: A charity's architect is told the design must let a forensic examiner recover a transaction exactly as it happ
- ISC2-ISSAP-d1s2: Which two things does the ISSAP outline expect the architect to do when architecting for governance, risk and 
- ISC2-ISSAP-d1s2: An architect is asked which stakeholders matter for a design that serves both the trading floor and the regula
- ISC2-ISSAP-d1s2: A review board asks what the architecture will do about a risk that the organisation has decided simply to acc
- ISC2-ISSAP-d1s2: A bank's architect is asked how the design will support the vulnerability management programme's own reporting
- ISC2-ISSAP-d2s1: An architect is asked to start a security architecture and the first decision is whether it covers the whole e
- ISC2-ISSAP-d2s1: A design team wants a method for describing the structure of the architecture so that everyone argues from the
- ISC2-ISSAP-d2s1: A team has a design that fits no pattern it knows, and the architect is asked what to build on. Here, The asse
- ISC2-ISSAP-d2s1: An architect has to choose the method the team will use to find threats in the design before it is built. For 
- ISC2-ISSAP-d2s1: A team is choosing how to describe the threats it finds so that they can be compared and prioritised. In pract
- ISC2-ISSAP-d2s1: An architect is asked whether the security architecture covers one network or a set of services that talk to e
- ISC2-ISSAP-d2s1: A team has been asked to justify its security architecture to a reviewer who wants to know the method behind i
- ISC2-ISSAP-d2s1: A manufacturer moving part of its estate to a cloud platform asks whether the security architecture is now a c
- ISC2-ISSAP-d2s1: A reviewer asks how the team decided which framework to argue from, and the answer names the Sherwood Applied 
- ISC2-ISSAP-d2s1: A bank's architecture has to interoperate with a partner's service architecture, and the architect asks which 
- ISC2-ISSAP-d2s1: A team has a completed design and the architect is asked what happens next to be sure it holds up. In this cas
- ISC2-ISSAP-d2s1: A reviewer asks what the team did about the threats the model found and what is still missing from the design.
- ISC2-ISSAP-d2s1: A design leaves a gap the threat model exposed, and the team has to propose what to do about it. For the revie
- ISC2-ISSAP-d2s1: A design review asks for an independent check on the architecture before it is built. In practice, The team ha
- ISC2-ISSAP-d2s1: An architect has to confirm that the code the design depends on is safe to build on. At this stage, The team h
- ISC2-ISSAP-d2s1: A design includes a component that the team did not write, and the reviewer asks how that was checked. The rev
- ISC2-ISSAP-d2s1: A team is running a session where the people who will operate the design argue through what happens if it fail
- ISC2-ISSAP-d2s1: A reviewer asks how the design was checked before it was built, and the answer mentions running the model agai
- ISC2-ISSAP-d2s1: A team has to show a reviewer that each part of the design does what it was meant to do. In this case, The rev
- ISC2-ISSAP-d2s1: A design is due for a review and the team wants a second opinion from engineers who did not build it. Here, Th
- ISC2-ISSAP-d2s1: An architect is asked which two of the following the ISSAP outline names among the threat modelling frameworks
- ISC2-ISSAP-d2s2: A threat model has produced a list of threats against a new payment service, and the architect has to make eac
- ISC2-ISSAP-d2s2: A reviewer asks how the design was checked after the threat model was run, and the answer says the team compar
- ISC2-ISSAP-d2s2: A design has a gap that cannot be closed with a control in the product, and the team has to propose something.
- ISC2-ISSAP-d2s2: An architect has to show that a design decision holds up against the threats the model found, and the reviewer
- ISC2-ISSAP-d2s2: A design has been through the threat model and the team now needs an independent challenge before the build st
- ISC2-ISSAP-d2s2: A reviewer asks why the design was checked with a manual review of the functions as well as with the model. Th
- ISC2-ISSAP-d2s2: A team has a design that will be built by a supplier, and the architect wants to know what the supplier's code
- ISC2-ISSAP-d2s2: An architect is asked what happens to a gap that the design cannot close and that no compensating control can 
- ISC2-ISSAP-d2s2: A reviewer asks how the team knows that the design it is about to build is the design that was validated. In t
- ISC2-ISSAP-d2s2: A design review asks whether the alternative solutions considered for a gap were the only ones available. Here
- ISC2-ISSAP-d2s2: A team is running the validation of a design and the reviewer asks for the evidence that the threats were asse
- ISC2-ISSAP-d2s2: A reviewer's opinion is that the design is fine because the threat model was run by an outside consultancy. In
- ISC2-ISSAP-d2s2: A designer asks when the design has been verified enough to start building. At this stage, The team has to set
- ISC2-ISSAP-d2s2: An architect finds that the design has a gap in one function and the reviewer asks what the team did about it.
- ISC2-ISSAP-d2s2: A reviewer asks whether the design has been tested against the behaviour each of its functions is supposed to 
- ISC2-ISSAP-d2s2: A bank has completed the validation and the reviewer asks what proves the third party code in the design was e
- ISC2-ISSAP-d2s2: A design review asks whether the team proved the design works when something goes wrong in it. In this case, T
- ISC2-ISSAP-d2s2: A reviewer asks whether the design would still hold up if the assumptions behind it failed. Here, The framewor
- ISC2-ISSAP-d2s2: A team has finished the validation and the reviewer asks what has changed since the threat model was first run
- ISC2-ISSAP-d2s2: A reviewer asks which two of the following the ISSAP outline names among the methods used to verify and valida
- ISC2-ISSAP-d2s2: A reviewer asks which two of the following the ISSAP outline names among the elements of the verification of a
- ISC2-ISSAP-d3s1: An architect is comparing two designs and needs to state, before anything else, where each system will run. Th
- ISC2-ISSAP-d3s1: A manufacturer's plant runs a supervisory control system alongside the office network, and the architect is as
- ISC2-ISSAP-d3s1: An architect must set out the physical protection a new data centre requires. In this case, The team has to se
- ISC2-ISSAP-d3s1: A reviewer asks what the requirements for the infrastructure monitoring of a new platform have to cover. Here,
- ISC2-ISSAP-d3s1: A design has to state where cryptography is applied, and the architect is asked what the requirements must cov
- ISC2-ISSAP-d3s1: A reviewer asks how the architect has shown that the security requirements reached the build. In practice, Thi
- ISC2-ISSAP-d3s1: An architect must state the requirements for a platform that will run partly on premises and partly in a cloud
- ISC2-ISSAP-d3s1: A plant's control room and the corporate office share a building, and the architect must state the physical re
- ISC2-ISSAP-d3s1: A reviewer asks what the architect has to say about fire suppression in the requirements. This one has to be r
- ISC2-ISSAP-d3s1: An architect is asked whether a requirement for the system has to include the monitoring of it. The assessment
- ISC2-ISSAP-d3s1: A bank wants its architecture work to start with a clear statement of what has to be true afterwards. In this 
- ISC2-ISSAP-d3s1: A reviewer asks how the architect has shown that the application security requirements reached the code. Here,
- ISC2-ISSAP-d3s1: A design review asks why the requirements cover the operational technology as well as the information technolo
- ISC2-ISSAP-d3s1: An architect must state the requirements for a system where part of the estate sits in a third party's facilit
- ISC2-ISSAP-d3s1: A reviewer asks what makes a requirement a security requirement rather than a wish. At this stage, The review 
- ISC2-ISSAP-d3s1: A reviewer asks which two of the following the ISSAP outline places among the infrastructure and system securi
- ISC2-ISSAP-d3s2: An architect has to build the physical control set for a new site and the reviewer asks what belongs in it. Th
- ISC2-ISSAP-d3s2: A reviewer asks how the design protects the platform layer, and the answer refers to firmware, the operating s
- ISC2-ISSAP-d3s2: An architect must choose the network security controls for a design and the reviewer asks what the outline cov
- ISC2-ISSAP-d3s2: An architect must state how the storage of the design is protected. In this case, A reviewer challenged the la
- ISC2-ISSAP-d3s2: A reviewer asks which controls protect the data repository itself in the design. Here, The risk record will ca
- ISC2-ISSAP-d3s2: An architect must state the cloud security of a design and the reviewer asks what the outline covers. For the 
- ISC2-ISSAP-d3s2: A design covers a water treatment plant and the architect has to state the controls for the operational techno
- ISC2-ISSAP-d3s2: An architect must protect the devices in the design and the reviewer asks what the endpoint security element c
- ISC2-ISSAP-d3s2: A design includes the corporate mail and voice services and the reviewer asks what protects them. The assessme
- ISC2-ISSAP-d3s2: An architect must state how the design integrates with a partner's service and with another supplier's platfor
- ISC2-ISSAP-d3s2: A design needs a control that inspects what is leaving the organisation's systems, and the reviewer asks which
- ISC2-ISSAP-d3s2: An architect has to keep the ability to manage the system when the ordinary network is compromised. In this ca
- ISC2-ISSAP-d3s2: A reviewer asks how the architect has decided which controls apply to the web client, the proxy and the applic
- ISC2-ISSAP-d3s2: An architect is asked to state the controls that apply to a component the organisation inherits from a supplie
- ISC2-ISSAP-d3s2: A design separates the network into zones with different trust levels and the reviewer asks what that is calle
- ISC2-ISSAP-d3s2: A design uses a platform in which the hypervisor is installed on the organisation's own server operating syste
- ISC2-ISSAP-d3s2: A reviewer asks how the design protects against a failure of the network itself rather than of a system on it.
- ISC2-ISSAP-d3s2: A design has to protect the data the organisation sends to an external party and the reviewer asks which eleme
- ISC2-ISSAP-d3s2: A reviewer asks why the design has separate controls for the platforms and for the virtual appliances the supp
- ISC2-ISSAP-d3s2: An architect is reviewing a design where the office and the plant share a network segment, and the reviewer as
- ISC2-ISSAP-d3s2: A reviewer asks which two of the following the ISSAP outline names among the storage security and data reposit
- ISC2-ISSAP-d3s3: An architect must decide on the cryptography for a design and the reviewer asks what constraints have to be se
- ISC2-ISSAP-d3s3: A design protects data in three places and the reviewer asks which places the cryptographic implementation has
- ISC2-ISSAP-d3s3: An architect must plan how the keys of a new platform are handled for its whole life. In practice, The decisio
- ISC2-ISSAP-d3s3: A design uses a device with very little processing capacity, and the reviewer asks what the cryptographic desi
- ISC2-ISSAP-d3s3: A reviewer asks how the architectural team has decided that the cryptography in the design withstands the atta
- ISC2-ISSAP-d3s3: An architect has to decide the algorithms a design will use and the reviewer asks how the decision has been ju
- ISC2-ISSAP-d3s3: A reviewer asks where the keys live in the design and who gets them. This is the point the reviewer will probe
- ISC2-ISSAP-d3s3: An architect is asked why the cryptographic design has to be planned rather than left to the implementation. I
- ISC2-ISSAP-d3s3: A design protects data while it is being processed, and the reviewer asks which part of the implementation tha
- ISC2-ISSAP-d3s3: A reviewer asks what the architect has planned for the keys that will encrypt the data in the design. For the 
- ISC2-ISSAP-d3s3: A design team is choosing between two algorithms and the reviewer asks what the design has to weigh. In practi
- ISC2-ISSAP-d3s3: A reviewer asks how the architecture has shown that the keys will still be available for the life of the syste
- ISC2-ISSAP-d3s3: An architect is asked why the cryptographic design has to consider the lifecycle of the technology itself. The
- ISC2-ISSAP-d4s1: An architect must decide how the organisation establishes that a person is who they say they are before any ac
- ISC2-ISSAP-d4s1: A design has to give an identifier to things that are not people, and the reviewer asks what the outline expec
- ISC2-ISSAP-d4s1: An architect has to state how access is granted and removed as people join, move and leave. In this case, This
- ISC2-ISSAP-d4s1: A design has to cover identities that are not people at all, and the reviewer asks what the outline expects. H
- ISC2-ISSAP-d4s1: A reviewer asks what has to be true of the physical verification step in the design. For the review, Two peopl
- ISC2-ISSAP-d4s1: An architect is asked how logical verification differs from physical verification in the design. In practice, 
- ISC2-ISSAP-d4s1: A design has to name the identifiers it issues and the scheme it uses. At this stage, The review happens at th
- ISC2-ISSAP-d4s1: A reviewer asks how the design makes sure that a leaver's access is withdrawn at the right time. This has to b
- ISC2-ISSAP-d4s1: An architect must cover the case of a person who moves to a different job inside the organisation. A reviewer 
- ISC2-ISSAP-d4s1: A review asks why the identity lifecycle is an architectural element rather than an operational one. The risk 
- ISC2-ISSAP-d4s1: A design must give every machine in the estate an identity, and the reviewer asks which two kinds the outline 
- ISC2-ISSAP-d4s1: A reviewer asks how the design has established that the identities it holds are the ones that belong to the or
- ISC2-ISSAP-d4s1: A design has to state what happens to the identities of a service when the service is retired. For the review,
- ISC2-ISSAP-d4s1: A reviewer asks which identity management technologies the architect has to choose between. In practice, The r
- ISC2-ISSAP-d4s1: A reviewer asks which two of the following the ISSAP outline places among the subjects that identifiers are as
- ISC2-ISSAP-d4s2: An architect has to decide how the design will authenticate a member of the public who is asking for a service
- ISC2-ISSAP-d4s2: A design authenticates a user with a password and a code from a device the user holds. This one has to be righ
- ISC2-ISSAP-d4s2: An architect designs an authentication step that only asks for more when the request looks unusual. The eviden
- ISC2-ISSAP-d4s2: A design has to let a partner's users sign in to the organisation's service. The assessment team will test the
- ISC2-ISSAP-d4s2: A reviewer asks which authentication protocols and technologies the ISSAP outline names for the design. In thi
- ISC2-ISSAP-d4s2: A design has to decide where the authorisation decision is made and who holds the rules that carry it. Here, T
- ISC2-ISSAP-d4s2: A reviewer asks why the design has to record the trust relationships rather than leaving them implicit in the 
- ISC2-ISSAP-d4s2: An architect designs a service that calls another service on the user's behalf, and the reviewer asks which pr
- ISC2-ISSAP-d4s2: A design authenticates users against a directory service and the reviewer asks which protocol the outline name
- ISC2-ISSAP-d4s2: A reviewer asks what the design has to say about a user who presents a valid assertion from a partner's domain
- ISC2-ISSAP-d4s2: An architect is asked how the design authenticates a service rather than a person. This has to be settled befo
- ISC2-ISSAP-d4s2: A reviewer asks which of the outline's authentication protocols the design would use for a domain member signi
- ISC2-ISSAP-d4s2: An architect has to justify why the design uses two different authentication protocols in two parts of the est
- ISC2-ISSAP-d4s2: A reviewer asks what stops the design from accepting an assertion that has been tampered with in transit. Here
- ISC2-ISSAP-d4s2: A reviewer asks which two of the following the ISSAP outline places among the authentication control protocols
- ISC2-ISSAP-d4s3: An architect has to state the principles the design's authorisation model is built on. For the review, The ris
- ISC2-ISSAP-d4s3: A reviewer asks which authorisation models the ISSAP outline names for the design. In practice, The team has t
- ISC2-ISSAP-d4s3: A design grants a privileged administrator standing access to the key management service. At this stage, The r
- ISC2-ISSAP-d4s3: A reviewer asks what the design has to provide for the people who hold privileged rights. This one has to be r
- ISC2-ISSAP-d4s3: A design has to show how authorisation rights are granted, reviewed and withdrawn. The assessment team will te
- ISC2-ISSAP-d4s3: A reviewer asks what the difference is between revocation and suspension in the authorisation workflow. Two pe
- ISC2-ISSAP-d4s3: A design gives access to a rights management system that controls what the organisation's documents may be use
- ISC2-ISSAP-d4s3: A reviewer asks how the design groups the rights it grants. Here, The team has to be able to show a reviewer w
- ISC2-ISSAP-d4s3: An architect must decide whether the authorisation decision in the design happens while the user waits or befo
- ISC2-ISSAP-d4s3: A design separates the ability to approve a payment from the ability to raise one. In practice, The review hap
- ISC2-ISSAP-d4s3: A reviewer asks how the design governs who may grant authorisation rights in the first place. At this stage, T
- ISC2-ISSAP-d4s3: A design has to record how often the rights granted in the estate are reviewed. A reviewer challenged the last
- ISC2-ISSAP-d4s3: A reviewer asks why the design records the trust relationships alongside the roles and rights. The risk record
- ISC2-ISSAP-d4s3: A reviewer asks which two of the following the ISSAP outline places among the authorisation principles. The as

## What to hand back

The JSON object, exactly as specified above, with 40 questions in
it. Nothing else except the two short lines of self-check at the end.
