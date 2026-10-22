# ISC2-CISSP — Certified Information Systems Security Professional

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

- **Exam code:** ISC2-CISSP
- **Course slug:** isc2-certified-information-systems-security-professional
- **Examining body:** ISC2
- **The bank has 215 questions. The floor is 300, so it needs 85 more — this round should bring 40.**

## The published blueprint

Security and Risk Management (16%)
Asset Security (10%)
Security Architecture and Engineering (13%)
Communication and Network Security (13%)
Identity and Access Management (IAM) (13%)
Security Assessment and Testing (12%)
Security Operations (13%)
Software Development Security (10%)

## Where the facts come from

- the examination page: https://www.isc2.org/certifications/cissp

Write questions that fit the blueprint above. If a question needs a fact the blueprint
does not cover, it does not belong in this bank.

## The lessons, and where the questions go

Put every question into one of these lessons using its source key in "k". Spread the
questions across the lessons in proportion to how much of the syllabus each one covers,
and give every lesson at least one.

- ISC2-CISSP-d1s1 — 1.1 Professional ethics, security concepts and governance   (domain: Domain 1: Security and Risk Management (16%); 7 questions already)
- ISC2-CISSP-d1s2 — 1.2 Legal, regulatory, compliance and investigation requirements   (domain: Domain 1: Security and Risk Management (16%); 7 questions already)
- ISC2-CISSP-d1s3 — 1.3 Security policy, standards and business continuity   (domain: Domain 1: Security and Risk Management (16%); 7 questions already)
- ISC2-CISSP-d1s4 — 1.4 Personnel security and security awareness   (domain: Domain 1: Security and Risk Management (16%); 7 questions already)
- ISC2-CISSP-d1s5 — 1.5 Risk management, threat modelling and supply chain   (domain: Domain 1: Security and Risk Management (16%); 7 questions already)
- ISC2-CISSP-d2s1 — 2.1 Identifying, classifying and owning information assets   (domain: Domain 2: Asset Security (10%); 5 questions already)
- ISC2-CISSP-d2s2 — 2.2 Data roles, handling requirements and data states   (domain: Domain 2: Asset Security (10%); 6 questions already)
- ISC2-CISSP-d2s3 — 2.3 Data lifecycle, retention and destruction   (domain: Domain 2: Asset Security (10%); 5 questions already)
- ISC2-CISSP-d2s4 — 2.4 Provisioning assets and selecting data security controls   (domain: Domain 2: Asset Security (10%); 5 questions already)
- ISC2-CISSP-d3s1 — 3.1 Secure design principles and security models   (domain: Domain 3: Security Architecture and Engineering (13%); 6 questions already)
- ISC2-CISSP-d3s2 — 3.2 Selecting controls and the security capabilities of systems   (domain: Domain 3: Security Architecture and Engineering (13%); 5 questions already)
- ISC2-CISSP-d3s3 — 3.3 Cryptographic solutions, keys and public key infrastructure   (domain: Domain 3: Security Architecture and Engineering (13%); 6 questions already)
- ISC2-CISSP-d3s4 — 3.4 Cryptanalytic attacks and the ways cryptography is broken   (domain: Domain 3: Security Architecture and Engineering (13%); 6 questions already)
- ISC2-CISSP-d3s5 — 3.5 Site, facility design and the system lifecycle   (domain: Domain 3: Security Architecture and Engineering (13%); 5 questions already)
- ISC2-CISSP-d4s1 — 4.1 Designing a secure network architecture   (domain: Domain 4: Communication and Network Security (13%); 7 questions already)
- ISC2-CISSP-d4s2 — 4.2 Network components and the controls they provide   (domain: Domain 4: Communication and Network Security (13%); 7 questions already)
- ISC2-CISSP-d4s3 — 4.3 Secure communication channels   (domain: Domain 4: Communication and Network Security (13%); 7 questions already)
- ISC2-CISSP-d4s4 — 4.4 Operating, monitoring and managing the network   (domain: Domain 4: Communication and Network Security (13%); 6 questions already)
- ISC2-CISSP-d5s1 — 5.1 Controlling access and establishing identity   (domain: Domain 5: Identity and Access Management (IAM) (13%); 6 questions already)
- ISC2-CISSP-d5s2 — 5.2 Authentication systems and multifactor authentication   (domain: Domain 5: Identity and Access Management (IAM) (13%); 6 questions already)
- ISC2-CISSP-d5s3 — 5.3 Authorization models and policy enforcement   (domain: Domain 5: Identity and Access Management (IAM) (13%); 6 questions already)
- ISC2-CISSP-d5s4 — 5.4 Federated identity and single sign-on   (domain: Domain 5: Identity and Access Management (IAM) (13%); 6 questions already)
- ISC2-CISSP-d5s5 — 5.5 The identity lifecycle, privileged access and service accounts   (domain: Domain 5: Identity and Access Management (IAM) (13%); 6 questions already)
- ISC2-CISSP-d6s1 — 6.1 Designing assessment, test and audit strategies   (domain: Domain 6: Security Assessment and Testing (12%); 6 questions already)
- ISC2-CISSP-d6s2 — 6.2 Conducting security control testing   (domain: Domain 6: Security Assessment and Testing (12%); 6 questions already)
- ISC2-CISSP-d6s3 — 6.3 Collecting data and reporting the results   (domain: Domain 6: Security Assessment and Testing (12%); 6 questions already)
- ISC2-CISSP-d6s4 — 6.4 Conducting and facilitating security audits   (domain: Domain 6: Security Assessment and Testing (12%); 6 questions already)
- ISC2-CISSP-d7s1 — 7.1 Investigations, evidence and forensics   (domain: Domain 7: Security Operations (13%); 6 questions already)
- ISC2-CISSP-d7s2 — 7.2 Logging, monitoring and threat intelligence   (domain: Domain 7: Security Operations (13%); 6 questions already)
- ISC2-CISSP-d7s3 — 7.3 Incident management and detection measures   (domain: Domain 7: Security Operations (13%); 6 questions already)
- ISC2-CISSP-d7s4 — 7.4 Patch, vulnerability and change management   (domain: Domain 7: Security Operations (13%); 6 questions already)
- ISC2-CISSP-d7s5 — 7.5 Recovery strategies, testing and physical security   (domain: Domain 7: Security Operations (13%); 6 questions already)
- ISC2-CISSP-d8s1 — 8.1 Integrating security into the software development life cycle   (domain: Domain 8: Software Development Security (10%); 5 questions already)
- ISC2-CISSP-d8s2 — 8.2 Security controls in the software development ecosystem   (domain: Domain 8: Software Development Security (10%); 5 questions already)
- ISC2-CISSP-d8s3 — 8.3 Assessing the effectiveness of software security   (domain: Domain 8: Software Development Security (10%); 5 questions already)
- ISC2-CISSP-d8s4 — 8.4 Acquiring software and applying secure coding standards   (domain: Domain 8: Software Development Security (10%); 5 questions already)

## The questions already in the bank

Do not write these again. They are cut short so you can see the angle each one takes.

- ISC2-CISSP-d1s1: Kestrel Bank's board has asked why the security team may not quietly retune the fraud-detection rules while a 
- ISC2-CISSP-d1s1: Harbourline Logistics keeps a record of which driver collected which consignment, and one driver is now disput
- ISC2-CISSP-d1s1: Northwind Clinics must decide which control set to apply to a new telehealth platform that will carry patient 
- ISC2-CISSP-d1s1: A retail group's auditors find that its access control policy says contractors must be limited to production d
- ISC2-CISSP-d1s1: Meridian Foods is about to sign a two-year contract with a payroll provider that will hold staff bank details 
- ISC2-CISSP-d1s1: A certified practitioner at Westbrook Software discovers that the employer is quietly logging employee browsin
- ISC2-CISSP-d1s1: A candidate preparing for Domain 1 of the CISSP is unsure what the ISC2 Code of Professional Ethics actually r
- ISC2-CISSP-d1s2: Ashgrove Utilities wants to launch an app that records the electrical usage of forty thousand homes across thr
- ISC2-CISSP-d1s2: A laptop holding unencrypted patient records is stolen from a clinic, and the insurer says it may not pay unle
- ISC2-CISSP-d1s2: A software company discovers it has deployed a licence that permits ten instances, and it is running four hund
- ISC2-CISSP-d1s2: An employee at Caldera Freight is suspected of copying a customer database to a personal drive, police are inv
- ISC2-CISSP-d1s2: A lawyer at Harrowgate Media asks the security team to explain how a regulatory obligation differs from a cont
- ISC2-CISSP-d1s2: Tidewater Retail's security team is asked to advise on a new loyalty scheme that will store purchase histories
- ISC2-CISSP-d1s2: After a suspected intrusion at Oakhurst Analytics, the incident team is told to power off the affected servers
- ISC2-CISSP-d1s3: A policy at Silverline Manufacturing states that all remote administrative access to the production estate mus
- ISC2-CISSP-d1s3: Beacon Air runs a booking platform that lost forty minutes of reservations during a storage outage, and the bo
- ISC2-CISSP-d1s3: An organisation has completed its business impact analysis, and the security team is now asked to write the co
- ISC2-CISSP-d1s3: The board of Northwind Foods approves a continuity plan that restores warehouse systems within four hours but 
- ISC2-CISSP-d1s3: A security team is asked to add a note to the organisation's access control policy telling staff to use the ve
- ISC2-CISSP-d1s3: Two teams at Fairhaven Clinics dispute whether a new document is a standard or a guideline, because it uses th
- ISC2-CISSP-d1s3: A continuity plan at Ridgeway Motors covers the internal human resources system, but the payroll data it holds
- ISC2-CISSP-d1s4: A university researcher moves from a low-risk research project into a role that manages the student records sy
- ISC2-CISSP-d1s4: An organisation reports that ninety-four percent of staff completed its annual security e-learning, yet simula
- ISC2-CISSP-d1s4: The security lead at Larkspur Retail reviews the contractor list every quarter and wants to tighten the terms 
- ISC2-CISSP-d1s4: A director of a hospital group wants to build a programme that measurably reduces the risk from the human laye
- ISC2-CISSP-d1s4: A payroll administrator at Vantage Logistics leaves the company on a Friday, and her account is disabled the f
- ISC2-CISSP-d1s4: A hospital network asks its recruiter to run a criminal record check on every applicant, whatever the role, an
- ISC2-CISSP-d1s4: A hospital group runs quarterly simulated phishing messages and publishes the click rate by department to its 
- ISC2-CISSP-d1s5: A manufacturer buys sensors from a supplier who buys the chips from a fourth party the manufacturer is not abl
- ISC2-CISSP-d1s5: An organisation buys cyber insurance that covers the cost of a ransomware incident, and the security team stil
- ISC2-CISSP-d1s5: After the board at Pinewood Capital has published the organisation's risk appetite for the coming financial ye
- ISC2-CISSP-d1s5: A design team has run threat modelling on the new ordering API at Cobalt Trading and found that the confirmati
- ISC2-CISSP-d1s5: A risk register at Stonebridge Insurance has been live for a year, and none of the treatments recorded in it h
- ISC2-CISSP-d1s5: A regional airline shares the cost of a new identity screening platform with other airlines in a consortium, a
- ISC2-CISSP-d1s5: Two teams at Belrose Foods disagree about who decides how much risk the organisation may carry, and the argume
- ISC2-CISSP-d2s1: A logistics firm discovers that its asset register lists only laptops and servers, so nobody can say where the
- ISC2-CISSP-d2s1: A hospital marks a patient record confidential on the file server, and the same record is copied to a staff me
- ISC2-CISSP-d2s1: A council's data roles document names the same person as owner and custodian of the planning application, and 
- ISC2-CISSP-d2s1: A charity's registrar has asked the security team which of the data roles named in the CISSP outline apply to 
- ISC2-CISSP-d2s1: A museum's inventory lists its collection, the display cases and the alarm system, but not the provenance reco
- ISC2-CISSP-d2s2: A hospital sends patient records to a specialist clinic over the network each afternoon and keeps the same rec
- ISC2-CISSP-d2s2: A design studio marks its drawings confidential but has no written rule about printing or forwarding them, and
- ISC2-CISSP-d2s2: An insurer has asked a retailer to evidence that customer files are not being sent to personal cloud storage, 
- ISC2-CISSP-d2s2: A retailer moved its customer records to a SaaS platform and can no longer see the file uploads leaving the or
- ISC2-CISSP-d2s2: A retailer has asked the security team which of the three data states named in the CISSP outline each of its c
- ISC2-CISSP-d2s2: A pharmacy encrypts the drives of every handheld device its staff carry, and the dispensary sends prescription
- ISC2-CISSP-d2s3: A decommissioned laptop is sold to a second-hand dealer with its file system intact and its contents merely de
- ISC2-CISSP-d2s3: A pharmaceutical company destroys a batch of clinical records on a drive that a forensic laboratory could anal
- ISC2-CISSP-d2s3: A charity keeps donor records for seven years although the tax authority only requires three, and a claimant i
- ISC2-CISSP-d2s3: A hospital serves papers that destroy the hard drive in its imaging system, and the drives leave the building 
- ISC2-CISSP-d2s3: An estate contains a firewall whose vendor stopped issuing security updates three years ago but which still fo
- ISC2-CISSP-d2s4: A hospital applies a policy to the electronic patient record system but not to its pharmacy stock system, and 
- ISC2-CISSP-d2s4: A warehouse chain wants handheld scanners to stop sending order records to personal email addresses, and the o
- ISC2-CISSP-d2s4: New handheld devices arrive at a distribution centre, and the technician plugs one into the warehouse network 
- ISC2-CISSP-d2s4: An auditor has asked a retailer to explain how its control set was chosen, and the security team has found a b
- ISC2-CISSP-d2s4: A charity stores donor details with a supplier whose platform is hosted in another country, and the regulator 
- ISC2-CISSP-d3s1: A clearing house processes a settlement file that only cleared staff may read and only cleared staff may write
- ISC2-CISSP-d3s1: An inventory service must never write a stock figure that a later process will treat as final, and the warehou
- ISC2-CISSP-d3s1: A retailer's authorisation service enforces business rules about which transactions are permitted, separates p
- ISC2-CISSP-d3s1: An attacker compromises the hypervisor that hosts the authorisation component of a bank's access control syste
- ISC2-CISSP-d3s1: A device that cannot reach its authorisation service is configured to grant access anyway so that users are no
- ISC2-CISSP-d3s1: A bank's assurance team has been asked to explain the reference monitor to its auditors, and two junior analys
- ISC2-CISSP-d3s2: An architect chooses controls for a new payment service and finds three controls that map to no stated require
- ISC2-CISSP-d3s2: A cloud provider's hypervisor is compromised by an attacker with administrative rights on the host, and the cu
- ISC2-CISSP-d3s2: A team moves a workload from a virtual machine to a container on the same host, and the security review has re
- ISC2-CISSP-d3s2: A retailer adopts a serverless platform for its order processing and assumes the cloud provider secures the wh
- ISC2-CISSP-d3s2: A device maker has asked its security team which of the security capabilities of information systems its new h
- ISC2-CISSP-d3s3: A hospital encrypts a forty terabyte imaging archive and needs the key to reach the archive service without tr
- ISC2-CISSP-d3s3: A regulator asks which body checks an applicant's identity before a certificate is issued, and the answer name
- ISC2-CISSP-d3s3: A signed message is later used as evidence that a named official sent it, and the case turns on whether that o
- ISC2-CISSP-d3s3: A retailer's signing key and its data encryption key are both used by the same service account, and the key st
- ISC2-CISSP-d3s3: An organisation has inventoried the algorithms it uses and found two public key schemes that current guidance 
- ISC2-CISSP-d3s3: A finance team has been asked which parts of the cryptographic key lifecycle named in the CISSP outline apply 
- ISC2-CISSP-d3s4: An attacker monitors how long a device takes to reject a login and finds that the timing varies with the first
- ISC2-CISSP-d3s4: An attacker captures a hash of a user password from one system and authenticates to a second system that accep
- ISC2-CISSP-d3s4: An attacker who has intercepted encrypted traffic between a client and a service is able to pose as the servic
- ISC2-CISSP-d3s4: A bank's red team has been asked to demonstrate the attack classes named in the CISSP outline against a sample
- ISC2-CISSP-d3s4: A charity's file server has been encrypted by an attacker who demands payment, and the backups the charity own
- ISC2-CISSP-d3s4: A security team reviews a protocol that lets a service validate the ticket-granting service secret shared with
- ISC2-CISSP-d3s5: A data centre has two utility feeds from the same substation and a generator whose fuel contract includes mont
- ISC2-CISSP-d3s5: A data centre hall is protected by water mist while the server room next door uses a clean agent gas, and the 
- ISC2-CISSP-d3s5: The cabling for a whole office building passes through closets in a public corridor, and the security architec
- ISC2-CISSP-d3s5: A platform team is about to start coding, and security is invited to a meeting that will review the functional
- ISC2-CISSP-d3s5: A data centre operator has been asked by its insurer to explain the physical layers that protect the hall and 
- ISC2-CISSP-d4s1: A hospital's radiology reporting service is registered with a shared address so that the nearest reporting nod
- ISC2-CISSP-d4s1: A retailer separates its point-of-sale estate from the guest wireless network with a dedicated appliance, and 
- ISC2-CISSP-d4s1: After a workstation in a university's finance department is compromised, the attacker moves to the general fil
- ISC2-CISSP-d4s1: A retailer moves its network control into a central software defined controller, and a security reviewer asks 
- ISC2-CISSP-d4s1: A network engineer at a university has been asked to explain the two reference models to a new joiner, and the
- ISC2-CISSP-d4s1: An estate has run out of IPv4 space for new devices and is deploying IPv6 alongside the remaining IPv4 for the
- ISC2-CISSP-d4s1: A council replaces separate cables for voice, storage and data with a single converged fabric that carries all
- ISC2-CISSP-d4s2: A university wants to stop application injection attacks against its student portal, and the team has proposed
- ISC2-CISSP-d4s2: A retailer installs a sensor on the main link that raises an alert when it recognises an attack pattern, and t
- ISC2-CISSP-d4s2: A hospital's network access control system refuses to place a visiting doctor's laptop on the clinical network
- ISC2-CISSP-d4s2: Staff at Fenwick Insurance were tunnelling a consumer file-sharing service over an allowed port, and the new p
- ISC2-CISSP-d4s2: A bank's security team has been asked which of the network security controls named in the CISSP outline actual
- ISC2-CISSP-d4s2: A consultant connects to the servers of a client from a hotel, and the security policy requires the traffic to
- ISC2-CISSP-d4s2: An organisation's cable runs through a shared corridor of a multi-tenant building, and the architect has raise
- ISC2-CISSP-d4s3: A hospital links two sites with IPsec and wants the carrier's network to be unable to read the original site a
- ISC2-CISSP-d4s3: A bank's customer is shown a warning that the certificate presented by the banking site is issued by an author
- ISC2-CISSP-d4s3: A member of staff brings a personal wireless access point into a branch and it appears in the list of nearby n
- ISC2-CISSP-d4s3: An administrator connects to a server with SSH for the first time and is shown a fingerprint, which the admini
- ISC2-CISSP-d4s3: A network architect at a charity has been asked to explain the communication protocols named in the CISSP outl
- ISC2-CISSP-d4s3: A call centre has moved its telephone system onto the packet network, and the voice quality falls badly whenev
- ISC2-CISSP-d4s3: A publisher has moved its website behind a content delivery network, and the security team is reviewing what c
- ISC2-CISSP-d4s4: A college's video lectures break up in the afternoon while a large file transfer completes in minutes over the
- ISC2-CISSP-d4s4: A router is configured to take the whole frame and check it before forwarding, and the team's complaint is tha
- ISC2-CISSP-d4s4: An estate's monitoring shows that one application is filling the link during the working day, and the operatio
- ISC2-CISSP-d4s4: A telecommunications provider connects a hospital's data centre to a regional network, and the hospital's secu
- ISC2-CISSP-d4s4: A network engineer has been asked to explain the performance metrics named in the CISSP outline to a new joine
- ISC2-CISSP-d4s4: A council's network team can answer the question of which destinations were talking to the firewall at the tim
- ISC2-CISSP-d5s1: A council's badge system and its account system are separate, so a member of staff who moves departments keeps
- ISC2-CISSP-d5s1: An online bank's onboarding process collects an applicant's details and creates the account, but the documents
- ISC2-CISSP-d5s1: A hospital's systems record sign-ins but not what each user then did with the patient record they opened, and 
- ISC2-CISSP-d5s1: A medical device sends its readings to a hospital system without any human present, and the device identifies 
- ISC2-CISSP-d5s1: A ward workstation is left signed in at the end of a shift, and the next member of staff finds the previous pa
- ISC2-CISSP-d5s1: A trainer at a bank has been asked to explain the access control concepts in the CISSP outline to new joiners,
- ISC2-CISSP-d5s2: A university requires a password and the answer to a security question at sign-in, and the security team belie
- ISC2-CISSP-d5s2: A retailer's staff are sent a code by text message as their second factor, and the security team is told this 
- ISC2-CISSP-d5s2: A bank moves to passkeys and tells staff that phishing emails will no longer work because of the change, and t
- ISC2-CISSP-d5s2: A hospital uses a fingerprint reader as the only sign-in factor at its clinical workstations, and the store of
- ISC2-CISSP-d5s2: A charity's staff sign in once to a portal and then reach mail, expenses and the intranet without any further 
- ISC2-CISSP-d5s2: After an acquisition, a group has two directories and two identity providers, and staff from the acquired firm
- ISC2-CISSP-d5s3: A defence contractor stores its project files with labels, and an analyst who works on a lower-clearance proje
- ISC2-CISSP-d5s3: A university reviews the rights of two thousand individual accounts every quarter and the review takes six wee
- ISC2-CISSP-d5s3: An insurer separates the rule engine that decides on access from the component at the customer record that app
- ISC2-CISSP-d5s3: A hospital's access rules grant a nurse access to the records of the patients on the ward she is working in, a
- ISC2-CISSP-d5s3: A charity's payment system is configured so that the same identity cannot both prepare a payment and approve i
- ISC2-CISSP-d5s3: A consultancy has been asked to compare the access control models named in the CISSP outline for a client, and
- ISC2-CISSP-d5s4: An application uses OAuth to let a user publish from a third-party site without giving that site the user's pa
- ISC2-CISSP-d5s4: A hospital consortium receives a signed assertion from a partner's identity provider and uses it to grant acce
- ISC2-CISSP-d5s4: A charity joined a federation to give its volunteers access to a partner's portal, and the agreement has no cl
- ISC2-CISSP-d5s4: A retailer moves the credentials for thirty legacy applications into a vault, so that the applications receive
- ISC2-CISSP-d5s4: A charity's staff sign in to the charity's own applications with the charity's own identity provider, and the 
- ISC2-CISSP-d5s4: A service designer has been asked which of the identity protocols named in the CISSP outline to use for a new 
- ISC2-CISSP-d5s5: A lecturer moves from the engineering faculty to the law faculty, and the account keeps the rights to the engi
- ISC2-CISSP-d5s5: An organisation has two thousand service accounts, many created for a project that ended years ago, and nobody
- ISC2-CISSP-d5s5: Administrators at a clearing house hold standing rights to change the payment system, and the audit trail show
- ISC2-CISSP-d5s5: A charity's quarterly access review covers the whole staff population and produces a list of findings that is 
- ISC2-CISSP-d5s5: A new joiner at a charity has been told that the access process has three stages and the human resources team 
- ISC2-CISSP-d5s5: Two people must both approve a change to the permissions on a student records system, and the system refuses t
- ISC2-CISSP-d6s1: A card scheme's assessor requires evidence that a retailer meets a named requirement set, and the retailer als
- ISC2-CISSP-d6s1: A test report records that the exercise found no critical issues, and the coverage note shows that only a thir
- ISC2-CISSP-d6s1: A hospital's board wants an impartial opinion on its controls, and a regulator wants evidence it can rely on f
- ISC2-CISSP-d6s1: A design team wants to know whether the reporting feature can be abused to extract another department's figure
- ISC2-CISSP-d6s1: A bank's red team has been asked to compare the testing activities named in the CISSP outline before the next 
- ISC2-CISSP-d6s1: A retailer's test plan covers its own estate and stops at the boundary of the cloud platform its catalogue run
- ISC2-CISSP-d6s2: A finding cannot be fixed before the next maintenance window, and the security team documents a compensating r
- ISC2-CISSP-d6s2: A board pack reports that four hundred security tests were run this year and the closure rate for critical fin
- ISC2-CISSP-d6s2: A contractor is hired to test a bank's external perimeter, and the contract does not say which systems are in 
- ISC2-CISSP-d6s2: A tester finds a serious weakness in a vendor's product during a permitted test, and the contract says what ma
- ISC2-CISSP-d6s2: A charity's backups have run successfully every night for two years, and the recovery time objective has never
- ISC2-CISSP-d6s2: A bank's assurance team has been asked to describe the handling of findings in its own programme, and has writ
- ISC2-CISSP-d6s3: A retailer's assurance programme collects scan results, patch levels and log extracts, but holds no risk regis
- ISC2-CISSP-d6s3: A test report lists forty findings with their technical detail and severity, and the security team has sent it
- ISC2-CISSP-d6s3: A charity collects detailed logs of every system user action for five years, though the decisions the data sup
- ISC2-CISSP-d6s3: A bank receives an assurance report and nobody senior records a decision about the residual risk in it. Which 
- ISC2-CISSP-d6s3: A charity's audit team has been asked to describe the data its assurance programme collects, and has written d
- ISC2-CISSP-d6s3: A council has a report of a penetration test whose scope covered the payment system and the customer portal bu
- ISC2-CISSP-d6s4: A regulator will accept only an audit whose report is impartial, and an internal audit function already exists
- ISC2-CISSP-d6s4: An auditor asks a charity for the logs of the platform that holds its member records, and the charity cannot p
- ISC2-CISSP-d6s4: A hospital's audit programme is measured against a widely known framework that its board chose because the nam
- ISC2-CISSP-d6s4: A bank's audit committee has asked its internal auditor to compare the audit activity in the CISSP outline wit
- ISC2-CISSP-d6s4: A university reads an audit report and concludes that its security programme is effective, and the report cont
- ISC2-CISSP-d6s4: A bank has an audit function that also owns the policy for the control it examines, and the audit committee ha
- ISC2-CISSP-d7s1: A retailer's incident is a database copy found in an employee's personal drive at work, and the police have be
- ISC2-CISSP-d7s1: An investigator powers on a seized laptop to browse the user's files, and finds what she is looking for on the
- ISC2-CISSP-d7s1: A hospital's evidence locker is opened by one person whose entry is recorded, and the items inside are sealed 
- ISC2-CISSP-d7s1: A bank's forensic analyst finishes the analysis of a disk image and the report lists the files found with no a
- ISC2-CISSP-d7s1: A bank's forensic team has been asked to describe how digital evidence is collected for the audit of a data lo
- ISC2-CISSP-d7s1: A charity's media library holds drives that were used for a client backup three years ago and have never been 
- ISC2-CISSP-d7s2: A charity's monitoring platform raises a notification that combines a failed sign-in, a new privileged account
- ISC2-CISSP-d7s2: A retailer's alerts have risen to two hundred a day and the analysts now work through the queue in order rathe
- ISC2-CISSP-d7s2: A hospital's monitoring shows a nurse account reading several hundred patient records in an hour, which is far
- ISC2-CISSP-d7s2: A wholesaler's monitoring shows forty gigabytes leaving the site overnight, where the normal figure is a few h
- ISC2-CISSP-d7s2: A bank's monitoring team has been asked to describe the logging and monitoring activities in the CISSP outline
- ISC2-CISSP-d7s2: A charity's monitoring platform raises a notification, and a policy says the platform should also close the in
- ISC2-CISSP-d7s3: During a ransomware incident the response team isolates the affected segment and cuts the account's access to 
- ISC2-CISSP-d7s3: A bank restores its customer service system from the continuity plan three days after an incident and closes t
- ISC2-CISSP-d7s3: A retailer installs a prevention system on its main link and the first week it blocks a legitimate supplier co
- ISC2-CISSP-d7s3: A bank's incident process has been reviewed by a consultant, who has written down what he believes each of the
- ISC2-CISSP-d7s3: A university's team notices an unusual account probing the student records system and lets it run for a week i
- ISC2-CISSP-d7s3: A charity's policy allows a service to reach only an agreed list of destinations, and everything else is refus
- ISC2-CISSP-d7s4: A publisher's scan reports a critical weakness in a product the business uses, and the patch takes a fortnight
- ISC2-CISSP-d7s4: A hospital applies an out-of-hours patch to the imaging system after a critical weakness is exploited, and the
- ISC2-CISSP-d7s4: A university's servers are compared with a reference configuration every night, and two of them no longer matc
- ISC2-CISSP-d7s4: A charity's change process does not require a rollback plan, and a routine configuration change takes the cust
- ISC2-CISSP-d7s4: A charity's security team has been asked to describe the patch and vulnerability management activities in the 
- ISC2-CISSP-d7s4: A bank lets engineers configure its servers freely, and an attacker who reaches one of them can change all of 
- ISC2-CISSP-d7s5: A group whose business impact analysis says the settlement function can be down for two hours chooses a second
- ISC2-CISSP-d7s5: A charity's recovery plan has been discussed around a table twice and has never been exercised in any way at a
- ISC2-CISSP-d7s5: A bank tells its cash office that a duress code is in use, and the officer signals it during a robbery in prog
- ISC2-CISSP-d7s5: A retailer runs its booking service on a platform that prioritises the transaction path when the link is conge
- ISC2-CISSP-d7s5: A bank's recovery arrangements have been written up by a consultant, who has listed what he believes each of t
- ISC2-CISSP-d7s5: A council's physical security relies on the reception desk and the badge system, and a contractor who was issu
- ISC2-CISSP-d8s1: A retailer moved from phased releases to a pipeline that builds and deploys on every merge, and the security t
- ISC2-CISSP-d8s1: A bank argues that security should be brought into the requirements stage because a defect caught there is far
- ISC2-CISSP-d8s1: A charity's delivery process is rated as highly capable, and a separate assessment of its software security pr
- ISC2-CISSP-d8s1: A university's release pipeline pushes a change straight into production during a busy period, and the change 
- ISC2-CISSP-d8s1: A consultancy has been asked to compare the development methodologies named in the CISSP outline for a client 
- ISC2-CISSP-d8s2: A bank discovers that its build agent publishes to an internal package registry with a personal access token t
- ISC2-CISSP-d8s2: A component in a third-party library is found to be compromised, and the hospital has to work out which of its
- ISC2-CISSP-d8s2: A charity's build pipeline needs the credential that lets it publish a release, and the developer has stored i
- ISC2-CISSP-d8s2: A university's team cannot show whether the code running in production is the code that was reviewed and teste
- ISC2-CISSP-d8s2: A bank's team has been asked to describe the software development ecosystem in the CISSP outline, and has writ
- ISC2-CISSP-d8s3: A bank's scanner reports a hard-coded credential in a source file that no request ever exercises, and the rele
- ISC2-CISSP-d8s3: A university finds that a defect it rated as important in one release reappeared in the next two, and the team
- ISC2-CISSP-d8s3: A charity's application imports a library that the charity's own team did not write, and a vulnerability is la
- ISC2-CISSP-d8s3: A university's software security team has been asked to describe the testing techniques named in the CISSP out
- ISC2-CISSP-d8s3: A retailer's release review reads the changes since the last release and the notes of the previous review, and
- ISC2-CISSP-d8s4: A council adopts a reporting library from a public project, and no supplier is involved and no contract exists
- ISC2-CISSP-d8s4: A supplier's assurance statement says its software is developed securely, and the charity's framework demands 
- ISC2-CISSP-d8s4: A bank's secure coding standard was published two years ago and the pipeline does not check any of it. Which s
- ISC2-CISSP-d8s4: A hospital moves its records from a managed service provider to a cloud platform, and the provider now operate
- ISC2-CISSP-d8s4: A council's procurement team has been asked to describe the acquired software routes in the CISSP outline, and

## What to hand back

The JSON object, exactly as specified above, with 40 questions in
it. Nothing else except the two short lines of self-check at the end.
