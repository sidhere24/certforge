# ISC2-SSCP — Systems Security Certified Practitioner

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

- **Exam code:** ISC2-SSCP
- **Course slug:** isc2-systems-security-certified-practitioner
- **Examining body:** ISC2
- **The bank has 160 questions. The floor is 300, so it needs 140 more — this round should bring 40.**

## The published blueprint

Security Concepts and Practices (16%)
Access Controls (15%)
Risk Identification, Monitoring and Analysis (15%)
Incident Response and Recovery (14%)
Cryptography (9%)
Network and Communications Security (16%)
Systems and Application Security (15%)

## Where the facts come from

- the examination page: https://www.isc2.org/certifications/sscp

Write questions that fit the blueprint above. If a question needs a fact the blueprint
does not cover, it does not belong in this bank.

## The lessons, and where the questions go

Put every question into one of these lessons using its source key in "k". Spread the
questions across the lessons in proportion to how much of the syllabus each one covers,
and give every lesson at least one.

- ISC2-SSCP-d1s1 — 1.1 Ethics, security concepts and the properties you protect   (domain: Domain 1: Security Concepts and Practices (16%); 6 questions already)
- ISC2-SSCP-d1s2 — 1.2 Security controls: what they are, how they are categorised and how they are documented   (domain: Domain 1: Security Concepts and Practices (16%); 7 questions already)
- ISC2-SSCP-d1s3 — 1.3 The asset lifecycle and change management   (domain: Domain 1: Security Concepts and Practices (16%); 7 questions already)
- ISC2-SSCP-d1s4 — 1.4 Security awareness, training and working with physical security   (domain: Domain 1: Security Concepts and Practices (16%); 6 questions already)
- ISC2-SSCP-d2s1 — 2.1 Authentication: proving who is asking   (domain: Domain 2: Access Controls (15%); 8 questions already)
- ISC2-SSCP-d2s2 — 2.2 Trust architectures: the internet, the intranet, the extranet and the DMZ   (domain: Domain 2: Access Controls (15%); 7 questions already)
- ISC2-SSCP-d2s3 — 2.3 The identity lifecycle and the access control models   (domain: Domain 2: Access Controls (15%); 9 questions already)
- ISC2-SSCP-d3s1 — 3.1 Risk management: making risk visible, then treating it   (domain: Domain 3: Risk Identification, Monitoring and Analysis (15%); 9 questions already)
- ISC2-SSCP-d3s2 — 3.2 Law, assessments and the vulnerability management lifecycle   (domain: Domain 3: Risk Identification, Monitoring and Analysis (15%); 8 questions already)
- ISC2-SSCP-d3s3 — 3.3 Operating security platforms: logs, SIEM and analysing the results   (domain: Domain 3: Risk Identification, Monitoring and Analysis (15%); 7 questions already)
- ISC2-SSCP-d4s1 — 4.1 The incident response lifecycle   (domain: Domain 4: Incident Response and Recovery (14%); 7 questions already)
- ISC2-SSCP-d4s2 — 4.2 Forensic investigations and handling evidence   (domain: Domain 4: Incident Response and Recovery (14%); 7 questions already)
- ISC2-SSCP-d4s3 — 4.3 Business continuity, disaster recovery and testing   (domain: Domain 4: Incident Response and Recovery (14%); 8 questions already)
- ISC2-SSCP-d5s1 — 5.1 Why cryptography is needed and what it must protect   (domain: Domain 5: Cryptography (9%); 5 questions already)
- ISC2-SSCP-d5s2 — 5.2 Cryptography concepts: hashing, salting, symmetric, asymmetric and elliptic curve   (domain: Domain 5: Cryptography (9%); 5 questions already)
- ISC2-SSCP-d5s3 — 5.3 Secure protocols and 5.4 public key infrastructure   (domain: Domain 5: Cryptography (9%); 4 questions already)
- ISC2-SSCP-d6s1 — 6.1 Networking fundamentals and 6.2 the attacks that ride on them   (domain: Domain 6: Network and Communications Security (16%); 9 questions already)
- ISC2-SSCP-d6s2 — 6.3 Network access controls and 6.4 managing network security   (domain: Domain 6: Network and Communications Security (16%); 9 questions already)
- ISC2-SSCP-d6s3 — 6.5 Network appliances, 6.6 wireless and 6.7 the internet of things   (domain: Domain 6: Network and Communications Security (16%); 8 questions already)
- ISC2-SSCP-d7s1 — 7.1 Malicious code and malicious activity   (domain: Domain 7: Systems and Application Security (15%); 8 questions already)
- ISC2-SSCP-d7s2 — 7.2 Endpoint device security and 7.3 mobile devices   (domain: Domain 7: Systems and Application Security (15%); 8 questions already)
- ISC2-SSCP-d7s3 — 7.4 Cloud security and 7.5 secure virtual environments   (domain: Domain 7: Systems and Application Security (15%); 8 questions already)

## The questions already in the bank

Do not write these again. They are cut short so you can see the angle each one takes.

- ISC2-SSCP-d1s1: Brightwater Utilities has a change-management system where one engineer raises a work request, a second approv
- ISC2-SSCP-d1s1: After a supplier invoice is paid, the supplier's accountant says the payment never arrived, and the internal t
- ISC2-SSCP-d1s1: Harbourline Logistics is reviewing an engineer's request to keep an administrative role on the network console
- ISC2-SSCP-d1s1: Kestrel Bank's security officer needs a document that tells auditors exactly how access requests are approved.
- ISC2-SSCP-d1s1: A contractor at Meridian Freight has noticed that every request she raises is approved by the same manager, wh
- ISC2-SSCP-d1s1: At Ironvale Manufacturing an auditor asks why the security team keeps a record of who signed off on each netwo
- ISC2-SSCP-d1s2: Cobalt Mining has a server cage whose badge reader was removed during a refit and has not been replaced for th
- ISC2-SSCP-d1s2: Brightwater Utilities wants a control that will catch a duplicate payment even after the first payment has alr
- ISC2-SSCP-d1s2: At Meridian Freight the security team has installed a control, but nobody wrote down which system it lives in,
- ISC2-SSCP-d1s2: Ironvale Manufacturing has a rule that only people in the payroll department may change salary records, and th
- ISC2-SSCP-d1s2: Kestrel Bank automated an approval process during a project, and the bank's register still describes the old p
- ISC2-SSCP-d1s2: Harbourline Logistics must show a customer that its protective measures satisfy a contract and an internal sta
- ISC2-SSCP-d1s2: A university finds that a keypad outside its computer room lets anyone enter the building after hours, and the
- ISC2-SSCP-d1s3: Cobalt Mining replaces a control system whose vendor stopped supporting it two years ago, and the site wants t
- ISC2-SSCP-d1s3: Brightwater Utilities retires 200 laptops that held customer payment data and sends them to an e-waste recycle
- ISC2-SSCP-d1s3: At Ironvale Manufacturing a change request asks to open a new outbound connection from the plant network to a 
- ISC2-SSCP-d1s3: Harbourline Logistics finds that 40 servers run a configuration nobody approved, because an engineer fixed a f
- ISC2-SSCP-d1s3: Meridian Freight's inventory lists a package of open-source components that nobody in the team recognises. Whi
- ISC2-SSCP-d1s3: A change at Cobalt Mining adds a second vendor's application to a workstation that also holds the engineering 
- ISC2-SSCP-d1s3: A retailer patches its point-of-sale terminals on a Friday night and the change breaks card payment for the wh
- ISC2-SSCP-d1s4: Meridian Freight runs a phishing simulation each month and reports the click rate to the board. Staff have sta
- ISC2-SSCP-d1s4: Kestrel Bank's security team runs a tabletop exercise about a ransomware demand, and the response in the room 
- ISC2-SSCP-d1s4: A contractor at Harbourline Logistics is issued a badge on arrival and told to sign in at reception, but nothi
- ISC2-SSCP-d1s4: At Cobalt Mining an engineer leaves a laptop bag unattended in the site office, which is on the far side of a 
- ISC2-SSCP-d1s4: Brightwater Utilities wants its awareness programme judged on whether it reduces risk rather than on whether t
- ISC2-SSCP-d1s4: Ironvale Manufacturing's receptionist is to let a delivery driver wait in the lobby while a badge-holder fetch
- ISC2-SSCP-d2s1: Ironvale Manufacturing requires staff to answer a knowledge question and a code from a mobile application befo
- ISC2-SSCP-d2s1: A payroll application at Cobalt Mining asks for a user's identity, and the application programming interface (
- ISC2-SSCP-d2s1: Meridian Freight's suppliers connect to its ordering system, and each supplier is given an identity that can c
- ISC2-SSCP-d2s1: Kestrel Bank's single sign-on directory holds the authentication for every application it uses, and the bank's
- ISC2-SSCP-d2s1: Brightwater Utilities issues a certificate to each laptop so that the network can decide whether to admit it. 
- ISC2-SSCP-d2s1: Harbourline Logistics replaces password-only sign-in with a mobile application that prompts for a code, but le
- ISC2-SSCP-d2s1: At Meridian Freight an engineer must reach a customer-facing system from a contractor laptop that has no compa
- ISC2-SSCP-d2s1: A company issues staff a token that must be inserted and a code that must be typed, and the payroll system als
- ISC2-SSCP-d2s2: Ironvale Manufacturing must publish a customer-facing application that is reachable from anywhere, and the int
- ISC2-SSCP-d2s2: A domain trusts the corporate domain, so its staff get single sign-on, but the corporate domain gains no acces
- ISC2-SSCP-d2s2: Kestrel Bank has granted an external supplier access to its own domain so that supplier users can reach a shar
- ISC2-SSCP-d2s2: Meridian Freight publishes an application programming interface (API) for suppliers to book collection slots, 
- ISC2-SSCP-d2s2: Harbourline Logistics notes that its office domain trusts the corporate domain, and the corporate domain also 
- ISC2-SSCP-d2s2: At Brightwater Utilities a contractor's laptop sits on the office network and can reach a printer, a shared dr
- ISC2-SSCP-d2s2: Cobalt Mining's warehouse system sits on the internal network, and a supplier portal in the extranet must send
- ISC2-SSCP-d2s3: An analyst at Brightwater Utilities moves from the finance team to the procurement team, and three months late
- ISC2-SSCP-d2s3: Kestrel Bank decides that the owner of each spreadsheet decides who may open it, and no system label is consul
- ISC2-SSCP-d2s3: Harbourline Logistics gives every warehouse operator the same role, and the role carries the permissions for t
- ISC2-SSCP-d2s3: Meridian Freight's support staff may open a customer's case only from a managed device, on the corporate netwo
- ISC2-SSCP-d2s3: Cobalt Mining's contractor arrives with a convincing identity card from a previous employer, and the badge is 
- ISC2-SSCP-d2s3: At Ironvale Manufacturing the support desk must open a customer's case only from a managed device, on the corp
- ISC2-SSCP-d2s3: A regular reviewer at Kestrel Bank asks what has changed since the last entitlement review, and finds that a r
- ISC2-SSCP-d2s3: Harbourline Logistics has two models in use: a label that decides release of sealed accident records, and a ro
- ISC2-SSCP-d2s3: An auditor finds that an account for a contractor who left eight months ago still has access to the finance sy
- ISC2-SSCP-d3s1: Cobalt Mining's scanning tool reports a critical flaw in software that runs on a decommissioned test server in
- ISC2-SSCP-d3s1: Ironvale Manufacturing insures its plant against fire but keeps a large uninsured excess, and the board has si
- ISC2-SSCP-d3s1: A bank at Kestrel records in its risk register that the recovery time objective for the payments platform is f
- ISC2-SSCP-d3s1: Meridian Freight is considering a new service that would collect live location data from delivery drivers, and
- ISC2-SSCP-d3s1: Harbourline Logistics's risk register has 1,400 entries, most with no owner and no review date, and nobody has
- ISC2-SSCP-d3s1: A freight operator shares an indicator of compromise with three peer companies through a sector forum, and one
- ISC2-SSCP-d3s1: Brightwater Utilities can accept a short outage of its customer billing platform but not a long one, and it ha
- ISC2-SSCP-d3s1: Cobalt Mining's security manager is told to accept every risk rated low so that the quarterly report to the bo
- ISC2-SSCP-d3s1: A board approves a written appetite for risk, and a project then discovers a risk that falls outside it. Here,
- ISC2-SSCP-d3s2: Ironvale Manufacturing's quarterly report lists a clean scan of every internet-facing server, and the board tr
- ISC2-SSCP-d3s2: Cobalt Mining has a critical flaw on a controller that cannot be patched, and the team records a compensating 
- ISC2-SSCP-d3s2: A hospital group is told that a medical imaging vendor holds its patient data in another country, and the vend
- ISC2-SSCP-d3s2: Meridian Freight closes a ticket when the patch has been applied to the server, but never re-scans, and a late
- ISC2-SSCP-d3s2: Kestrel Bank is designing a new payments platform and asks for a security review of the design before any code
- ISC2-SSCP-d3s2: Harbourline Logistics asks a supplier for evidence about its security controls and receives a marketing page s
- ISC2-SSCP-d3s2: At Brightwater Utilities the legal team asks the security team to confirm that customer data never leaves the 
- ISC2-SSCP-d3s2: A scanner reports a critical weakness in a library that three of the organisation's applications use, and the 
- ISC2-SSCP-d3s3: Meridian Freight's SIEM produces 4,000 alerts a night, and the night-shift analysts work through a long list o
- ISC2-SSCP-d3s3: At Cobalt Mining a user account signs in from a country where that account has never signed in before, and the
- ISC2-SSCP-d3s3: Harbourline Logistics discovers that a firewall rule was changed outside the change process, and the monitorin
- ISC2-SSCP-d3s3: Brightwater Utilities' monitoring platform holds a year of logs from every system in the estate, including the
- ISC2-SSCP-d3s3: Ironvale Manufacturing's monitoring platform detects a credential-stuffing attempt and then the theft of a cus
- ISC2-SSCP-d3s3: Kestrel Bank's baseline is built across the whole estate, so the rule that flags an unusual sign-in fires for 
- ISC2-SSCP-d3s3: A monitoring rule at Meridian Freight fires whenever a transfer of personal data happens outside working hours
- ISC2-SSCP-d4s1: A freight company's analyst finds malware on a file server that the accounts team uses every morning. The team
- ISC2-SSCP-d4s1: At Kestrel Bank the fraud team isolates a card-processing service and stops the payments it carries, which wil
- ISC2-SSCP-d4s1: Ironvale Manufacturing's incident plan says the legal contact is notified when the investigation is complete. 
- ISC2-SSCP-d4s1: After a ransomware demand at Meridian Freight, the service was restored in four hours and the incident was clo
- ISC2-SSCP-d4s1: Cobalt Mining has never tested its incident plan, and the team leader asks what preparation work would matter 
- ISC2-SSCP-d4s1: Brightwater Utilities' monitoring platform flags a large outbound transfer at 03:00 and pages the on-call anal
- ISC2-SSCP-d4s1: Harbourline Logistics closed an incident without holding the post-incident review, because the recovery went w
- ISC2-SSCP-d4s2: A responder arrives at a desktop that an employee is suspected of using to exfiltrate customer records, and th
- ISC2-SSCP-d4s2: At Kestrel Bank a sealed laptop is handed from the responder to the examiner in a corridor, and nobody wrote i
- ISC2-SSCP-d4s2: An investigator needs to examine the disk of a seized laptop and proposes to work directly on it. The reader o
- ISC2-SSCP-d4s2: Ironvale Manufacturing's forensic report concludes that an employee copied customer data before leaving the co
- ISC2-SSCP-d4s2: Cobalt Mining has three open incidents and two responders, and one of them contains evidence that will be lost
- ISC2-SSCP-d4s2: Brightwater Utilities' legal team asks whether the security team may read the content of a departing employee'
- ISC2-SSCP-d4s2: Harbourline Logistics finds a file on a server that appears to be a customer's customer list, and the investig
- ISC2-SSCP-d4s3: A hospital's imaging service can be tolerated for 24 hours before the department moves to an external provider
- ISC2-SSCP-d4s3: Ironvale Manufacturing's recovery point objective is 15 minutes, and the current plan backs up the order datab
- ISC2-SSCP-d4s3: Kestrel Bank's continuity plan has no mention of what happens in the first two days after its payments platfor
- ISC2-SSCP-d4s3: Meridian Freight's nightly backup job reports success every morning, and the last restore test was three years
- ISC2-SSCP-d4s3: Brightwater Utilities runs a disaster recovery exercise in which the recovery site is actually taken over by t
- ISC2-SSCP-d4s3: At Cobalt Mining a supervisor asks whether the emergency response plan or the disaster recovery plan covers wh
- ISC2-SSCP-d4s3: Harbourline Logistics's warehouse has a single network switch, and the continuity plan names it as a single po
- ISC2-SSCP-d4s3: Cobalt Mining's business impact analysis sets a maximum tolerable downtime of 72 hours for its customer portal
- ISC2-SSCP-d5s1: A regional insurer wants to encrypt its member records before they reach the analytics platform it has bought.
- ISC2-SSCP-d5s1: A policy change requires the security team to re-plan key lengths now because an adversary may already be coll
- ISC2-SSCP-d5s1: A payments team encrypts every field of a transaction file and sends it to a partner bank. The bank reports th
- ISC2-SSCP-d5s1: A supplier's contract requires the supplier to protect the customer's data with cryptography and to hold a cur
- ISC2-SSCP-d5s1: A hospital's board asks why the team cannot simply decide not to encrypt the archive of patient records, since
- ISC2-SSCP-d5s2: An audit asks whether the password store should use a hash or a cipher for the passwords it holds. Here, The e
- ISC2-SSCP-d5s2: A stolen password file from a hosting provider is being sold, and the buyers advertise that it can be cracked 
- ISC2-SSCP-d5s2: A design puts a full volume of customer documents through a cipher, and a separate scheme protects the key tha
- ISC2-SSCP-d5s2: Two teams have a requirement to prove that a message came from its named author: one needs an outsider to be a
- ISC2-SSCP-d5s2: An incident review finds that a stolen database was opened in minutes because the key was short and the algori
- ISC2-SSCP-d5s3: A university has a requirement to protect four kinds of traffic. In practice, This is what the stakeholders as
- ISC2-SSCP-d5s3: A certificate for the organisation's own web service is revoked after the server key is suspected to be stolen
- ISC2-SSCP-d5s3: A security officer writes the lifecycle of an encryption key as generation, storage, distribution, rotation, e
- ISC2-SSCP-d5s3: A professional association has no certificate authority and no central registry; its members sign each other's
- ISC2-SSCP-d6s1: A retailer's policy requires a control that can judge whether an order request itself is well formed, not only
- ISC2-SSCP-d6s1: A small clinic replaces the shared bus on its counter network with a switch, so that one failing workstation c
- ISC2-SSCP-d6s1: A group of branch offices asks the network team to change their routing policy overnight, and the team says it
- ISC2-SSCP-d6s1: A public-facing booking service becomes very slow during a promotion, and the logs show requests from many unr
- ISC2-SSCP-d6s1: A supplier connecting to the buyer's network over the corporate Wi-Fi presents a certificate for a name that d
- ISC2-SSCP-d6s1: Customers of a regional bank are reaching the wrong website, and the bank's own resolution tests are still cor
- ISC2-SSCP-d6s1: A hosting provider sees its customer's service hit by a flood from many networks at once. For the review, The 
- ISC2-SSCP-d6s1: A building team is choosing between copper, fibre, a wireless link and a cellular connection for a new site. I
- ISC2-SSCP-d6s1: A new service is being deployed and the team wants to confirm which port the operation will occupy before it o
- ISC2-SSCP-d6s2: A university requires every device on the laboratory network to prove who it is before it is admitted, and the
- ISC2-SSCP-d6s2: A standard requires that the authentication, authorisation and accounting functions be separated and that the 
- ISC2-SSCP-d6s2: An audit asks which two statements describe RADIUS and TACACS+ accurately, as the SSCP outline presents them. 
- ISC2-SSCP-d6s2: A contractor needs to reach one internal reporting system from home, and the requirement says the data must no
- ISC2-SSCP-d6s2: An operations team wants a sensor that can stop an attack while it is happening, and the network architect say
- ISC2-SSCP-d6s2: A group of switches that decide which traffic goes where sits on the same segment as the traffic it carries. H
- ISC2-SSCP-d6s2: A network has four segments that must not reach one another, and each one needs its own policy. For the review
- ISC2-SSCP-d6s2: An audit asks how the network appliances are kept in step with the approved configuration, and the team shows 
- ISC2-SSCP-d6s2: A security architect wants to protect the sensors in a building from each other while keeping them reachable b
- ISC2-SSCP-d6s3: A company has moved most of its file storage to a provider, and the traffic to that provider no longer passes 
- ISC2-SSCP-d6s3: A manufacturer must stop customer records from being copied out of a word processor into a personal email acco
- ISC2-SSCP-d6s3: An architect must review the wireless estate and choose the authentication and encryption mechanisms that the 
- ISC2-SSCP-d6s3: A hospital replaces its wireless network and moves every handset onto the current standard, so that each membe
- ISC2-SSCP-d6s3: A retailer runs several thousand networked sensors in its stores, and the firmware on some of them was last up
- ISC2-SSCP-d6s3: A city installs traffic sensors that the manufacturer will no longer support, and the programme has no plan fo
- ISC2-SSCP-d6s3: A charity replaces four separate appliances with one box that does firewalling, intrusion prevention and conte
- ISC2-SSCP-d6s3: A router directs the traffic for a branch and also enforces the branch's access rules. In practice, The team h
- ISC2-SSCP-d7s1: A finance department opens a file and finds that every document server now holds is named with a demand for pa
- ISC2-SSCP-d7s1: A scan of a workstation finds nothing, yet the investigation shows a program running in memory that has no fil
- ISC2-SSCP-d7s1: A manufacturer learns that a weakness in its published software is being used in attacks, and no patch exists 
- ISC2-SSCP-d7s1: An unusual pattern of bulk downloads is found on a finance system, and the account used belongs to a member of
- ISC2-SSCP-d7s1: An incident review asks which two statements describe the categories of malicious activity that the SSCP outli
- ISC2-SSCP-d7s1: A detection system has a rule for every attack the organisation has seen, and a campaign this year avoids all 
- ISC2-SSCP-d7s1: An executive receives a message that appears to come from the board's chair, referring to a confidential matte
- ISC2-SSCP-d7s1: An organisation runs awareness material each year and still sees staff clicking links in text messages. Here, 
- ISC2-SSCP-d7s2: After an incident review, a team is deciding between deploying a host-based intrusion detection system and its
- ISC2-SSCP-d7s2: A security team finds a zero-day sample with no detection signature. For the review, The team has to record th
- ISC2-SSCP-d7s2: An audit asks how a workstation proves that its own firmware was not altered before it starts. In practice, Th
- ISC2-SSCP-d7s2: A company's staff travel for a week, and the security team wants to contain a lost laptop by a decision it can
- ISC2-SSCP-d7s2: A laptop holding customer records is stolen from a car. The review happens at the end of the week, and the ans
- ISC2-SSCP-d7s2: A supermarket lets supervisors use their own handsets for the stock application, and it wants to remove the co
- ISC2-SSCP-d7s2: An audit of the mobile estate asks which two statements describe the provisioning models that the SSCP outline
- ISC2-SSCP-d7s2: A mobile management console reports that the estate is compliant, but a contractor's handset still holds the s
- ISC2-SSCP-d7s3: A charity moves its donor database to a cloud platform and discovers that the accounts and the encryption keys
- ISC2-SSCP-d7s3: The requirement is to move from running its own servers to running its own code on a platform, without managin
- ISC2-SSCP-d7s3: A regulator asks where the charity's data is physically held, which law applies to it and who owns it after it
- ISC2-SSCP-d7s3: A contract with a cloud provider is silent on what happens to the charity's data when the contract ends. Here,
- ISC2-SSCP-d7s3: A department buys a translation tool on a personal card and starts using it with customer names, and nobody ou
- ISC2-SSCP-d7s3: A design review asks which two statements describe the hypervisor types that the SSCP outline names, and the d
- ISC2-SSCP-d7s3: A platform team runs its production services in containers on a shared host and its test environments as virtu
- ISC2-SSCP-d7s3: A forensic image shows a guest process writing to the hypervisor's own memory from inside the guest, which the

## What to hand back

The JSON object, exactly as specified above, with 40 questions in
it. Nothing else except the two short lines of self-check at the end.
