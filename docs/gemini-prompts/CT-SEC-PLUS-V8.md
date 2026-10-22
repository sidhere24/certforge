# CT-SEC-PLUS-V8 — CompTIA Security+ (SY0-801)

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

- **Exam code:** CT-SEC-PLUS-V8
- **Course slug:** comptia-security-plus-v8
- **Examining body:** CompTIA
- **The bank has 183 questions. The floor is 300, so it needs 117 more — this round should bring 40.**

## The published blueprint

General Security Concepts (16%)
Threats, Vulnerabilities, and Attacks (24%)
Security Architecture (19%)
Security Operations (27%)
Security Program Management and Oversight (14%)

## Where the facts come from

- examGuide: https://www.comptia.org/en-us/certifications/security/v8/
- objectives: https://lecbyo.files.cmp.optimizely.com/download/77f3bd3223ac11f180820e495f189928
- objectivesDocument: CompTIA Security+ SY0-801 V8 Certification Exam Objectives, document version 2.0, copyright 2025
- sampleQuestions: null

Write questions that fit the blueprint above. If a question needs a fact the blueprint
does not cover, it does not belong in this bank.

## The lessons, and where the questions go

Put every question into one of these lessons using its source key in "k". Spread the
questions across the lessons in proportion to how much of the syllabus each one covers,
and give every lesson at least one.

- CT-SEC-PLUS-V8-d1s1 — 1.1 Security concepts, controls, and the CIA triad   (domain: Domain 1: General Security Concepts; 10 questions already)
- CT-SEC-PLUS-V8-d1s2 — 1.2 Change management and its effect on security   (domain: Domain 1: General Security Concepts; 10 questions already)
- CT-SEC-PLUS-V8-d1s3 — 1.3 Cryptographic solutions and the PKI   (domain: Domain 1: General Security Concepts; 11 questions already)
- CT-SEC-PLUS-V8-d2s1 — 2.1 Threats, vulnerabilities, and threat actors   (domain: Domain 2: Threats, Vulnerabilities, and Attacks; 11 questions already)
- CT-SEC-PLUS-V8-d2s2 — 2.2 Threat vectors and sources   (domain: Domain 2: Threats, Vulnerabilities, and Attacks; 10 questions already)
- CT-SEC-PLUS-V8-d2s3 — 2.3 Vulnerability types and attack surfaces   (domain: Domain 2: Threats, Vulnerabilities, and Attacks; 12 questions already)
- CT-SEC-PLUS-V8-d2s4 — 2.4 Indicators of malicious activity, and the risks of artificial intelligence   (domain: Domain 2: Threats, Vulnerabilities, and Attacks; 12 questions already)
- CT-SEC-PLUS-V8-d3s1 — 3.1 Architecture models and their security implications   (domain: Domain 3: Security Architecture; 9 questions already)
- CT-SEC-PLUS-V8-d3s2 — 3.2 Securing enterprise infrastructure   (domain: Domain 3: Security Architecture; 9 questions already)
- CT-SEC-PLUS-V8-d3s3 — 3.3 Protecting data through its life cycle   (domain: Domain 3: Security Architecture; 8 questions already)
- CT-SEC-PLUS-V8-d3s4 — 3.4 Resilience and recovery in the architecture   (domain: Domain 3: Security Architecture; 8 questions already)
- CT-SEC-PLUS-V8-d4s1 — 4.1 Securing the environment: controls, techniques and tools   (domain: Domain 4: Security Operations; 14 questions already)
- CT-SEC-PLUS-V8-d4s2 — 4.2 Asset management and vulnerability management   (domain: Domain 4: Security Operations; 12 questions already)
- CT-SEC-PLUS-V8-d4s3 — 4.3 Security monitoring and alerting   (domain: Domain 4: Security Operations; 10 questions already)
- CT-SEC-PLUS-V8-d4s4 — 4.4 Identity, access, automation, incident response and investigations   (domain: Domain 4: Security Operations; 12 questions already)
- CT-SEC-PLUS-V8-d5s1 — 5.1 Governance, risk management and the artefacts   (domain: Domain 5: Security Program Management and Oversight; 9 questions already)
- CT-SEC-PLUS-V8-d5s2 — 5.2 Third-party risk, compliance and privacy   (domain: Domain 5: Security Program Management and Oversight; 8 questions already)
- CT-SEC-PLUS-V8-d5s3 — 5.3 Audits, assessments and security awareness   (domain: Domain 5: Security Program Management and Oversight; 8 questions already)

## The questions already in the bank

Do not write these again. They are cut short so you can see the angle each one takes.

- CT-SEC-PLUS-V8-d1s1: A bank replaces its single edge firewall with three controls that fail in different ways: a hardened gateway, 
- CT-SEC-PLUS-V8-d1s1: A hospital reviews its controls after a near miss. Which control is classified by what it does to an event, ra
- CT-SEC-PLUS-V8-d1s1: A manufacturer writes a policy that every remote contractor must use a company laptop, and separately buys a c
- CT-SEC-PLUS-V8-d1s1: An auditor asks why a supplier dispute is being treated as fraud. The signed purchase order cannot be denied a
- CT-SEC-PLUS-V8-d1s1: A finance team moves from a trusted internal network to a zero trust model. A contractor on the same internal 
- CT-SEC-PLUS-V8-d1s1: A contractor finishes a six-week project. Their account still opens the finance drive, and their laptop still 
- CT-SEC-PLUS-V8-d1s1: A company publishes an acceptable use policy, runs a phishing simulation, and puts a notice on the wall by the
- CT-SEC-PLUS-V8-d1s1: An edge firewall is rebuilt over a weekend. Until it returns, a technician filters the building traffic by han
- CT-SEC-PLUS-V8-d1s1: A retail group has cameras, badge readers, a written visitor policy and a monthly badge audit. The group wants
- CT-SEC-PLUS-V8-d1s1: A university reviews its physical controls: card entries are recorded, cloned cards are blocked at the door, l
- CT-SEC-PLUS-V8-d1s2: A change advisory board receives a request to deploy a new database version. The request lists the affected se
- CT-SEC-PLUS-V8-d1s2: A release fails after it has migrated customer records and uninstalled the previous version from the cluster. 
- CT-SEC-PLUS-V8-d1s2: A service restart is scheduled for Sunday 02:00. The intrusion sensor on that segment is configured to pass tr
- CT-SEC-PLUS-V8-d1s2: A university replaces the configuration file that holds its firewall rules. The new file is loaded, and the pe
- CT-SEC-PLUS-V8-d1s2: An operations team must patch a legacy application that its vendor no longer supports, and the patch needs a t
- CT-SEC-PLUS-V8-d1s2: A vendor deploys an update that opens a management port on every production server. The platform team argues t
- CT-SEC-PLUS-V8-d1s2: A change advisory board has one seat for the system owner, one for the operations team, one for information se
- CT-SEC-PLUS-V8-d1s2: A team wants to deploy a change at 03:00 because the release is fragile in daylight hours. The change advisory
- CT-SEC-PLUS-V8-d1s2: A new service is deployed behind an existing gateway. The service answers on two ports that were not previousl
- CT-SEC-PLUS-V8-d1s2: After a change, the team discovers that the incident procedure still tells responders to contact an engineer w
- CT-SEC-PLUS-V8-d1s3: An internal service presents a certificate that the workstation trusts, but the certificate was issued by the 
- CT-SEC-PLUS-V8-d1s3: A company must check whether a client certificate has been withdrawn since it was issued. Traffic matters more
- CT-SEC-PLUS-V8-d1s3: Two branch offices exchange a large volume of data over a slow link. Each office holds one shared key, the lin
- CT-SEC-PLUS-V8-d1s3: A customer records database must be restorable one table at a time, and no restore may expose a single column 
- CT-SEC-PLUS-V8-d1s3: Two staff members choose the same password. The password store keeps a salted hash for each account, with the 
- CT-SEC-PLUS-V8-d1s3: A vendor ships a configuration file for a device in which a licence string and a password are written in a rea
- CT-SEC-PLUS-V8-d1s3: A signing service issues certificates to a department and keeps a copy of the private keys, so that a lost key
- CT-SEC-PLUS-V8-d1s3: An engineer proposes replacing a 128-bit key with a 256-bit key of the same algorithm, and claims the deployme
- CT-SEC-PLUS-V8-d1s3: A supplier signs a contract file and sends it to a customer, who verifies it with the supplier public key. The
- CT-SEC-PLUS-V8-d1s3: A company stores staff passwords as a one-way hash with a unique random value stored beside each one, and ship
- CT-SEC-PLUS-V8-d1s3: A company stores staff passwords as a one-way hash with a unique random value stored next to it, and ships a d
- CT-SEC-PLUS-V8-d2s1: A hospital runs a legacy imaging system with no vendor support. The security team records the unsupported stat
- CT-SEC-PLUS-V8-d2s1: A scanner reports a weakness with a base score of 8.1 on a file server that holds customer records and faces t
- CT-SEC-PLUS-V8-d2s1: Two teams argue about a flaw. One wants to call it by its published identifier so that both refer to the same 
- CT-SEC-PLUS-V8-d2s1: An intrusion is found on a finance network. The attacker entered through a valid contractor account, kept a fo
- CT-SEC-PLUS-V8-d2s1: A help desk receives a call from a senior executive asking for a colleague password reset to an address the co
- CT-SEC-PLUS-V8-d2s1: A retailer reviews its fraud losses over the last year and finds that most of them came from account takeover 
- CT-SEC-PLUS-V8-d2s1: A security team writes a threat profile for a new file-sharing product that will hold customer contracts. Whic
- CT-SEC-PLUS-V8-d2s1: An incident report records an employee copying a client list to a personal drive on their last working day, wi
- CT-SEC-PLUS-V8-d2s1: A threat feed reports that a specific group is now exploiting a weakness in the software a hospital runs on it
- CT-SEC-PLUS-V8-d2s1: A security team builds a threat profile for a payment service. Which two items belong in a profile of who migh
- CT-SEC-PLUS-V8-d2s1: A manufacturer reviews who might target it and finds that competitors have been hiring its staff to learn its 
- CT-SEC-PLUS-V8-d2s2: An attacker steals a live session token from a browser and replays it against the company portal, signing in a
- CT-SEC-PLUS-V8-d2s2: An operator account on a managed workstation uses the built-in administration tool to create a new account in 
- CT-SEC-PLUS-V8-d2s2: A payroll bureau that many organisations use for staff records sends a spreadsheet with an unexpected macro to
- CT-SEC-PLUS-V8-d2s2: A hospital installs a card reader at the entrance to a records area so that only one door opens at a time, and
- CT-SEC-PLUS-V8-d2s2: A security team receives a message by text message that claims a parcel is held at a depot and asks the recipi
- CT-SEC-PLUS-V8-d2s2: A security researcher notes that staff of a partner company all visit the same industry forum, and one of them
- CT-SEC-PLUS-V8-d2s2: An intruder with a valid remote desktop connection reaches a server that was meant to be reachable only from a
- CT-SEC-PLUS-V8-d2s2: An attacker uses a phone to make a payment at a terminal in a cafe. The terminal communicates with a nearby de
- CT-SEC-PLUS-V8-d2s2: A company allows staff to sign documents on their own tablets. Years later, an auditor finds a storage service
- CT-SEC-PLUS-V8-d2s2: An attacker sends a document with an embedded macro, and later a portable document file. Which two statements 
- CT-SEC-PLUS-V8-d2s3: A finance server is still running a version of its operating system that the vendor stopped supporting two yea
- CT-SEC-PLUS-V8-d2s3: A print service checks that a user is allowed to print a file, and then opens the file path in a later step. A
- CT-SEC-PLUS-V8-d2s3: A developer commits a database password into a source repository that every member of staff can read. The team
- CT-SEC-PLUS-V8-d2s3: A client document folder was published with a link that lets any visitor on the internet read every file in it
- CT-SEC-PLUS-V8-d2s3: A weakness is being exploited in the wild across several organisations, and the vendor has no fix because the 
- CT-SEC-PLUS-V8-d2s3: A service returns a full stack trace to any user who triggers an error, including file paths, a query fragment
- CT-SEC-PLUS-V8-d2s3: An attacker sends a crafted update to a managed fleet of laptops, and the update path installs a program the v
- CT-SEC-PLUS-V8-d2s3: A hospital runs a model that summarises clinical notes for doctors, and the model receives notes that contain 
- CT-SEC-PLUS-V8-d2s3: A company discovers that every sign-in to its cloud applications goes through one identity provider, and that 
- CT-SEC-PLUS-V8-d2s3: A review of a software team finds four weaknesses in the code it ships. Which two statements are correct? A cr
- CT-SEC-PLUS-V8-d2s3: An assessment of the wireless estate finds that access points still use an old authentication method that reli
- CT-SEC-PLUS-V8-d2s3: A security engineer finds a wireless sensor in a warehouse that nobody in the business knew was deployed. The 
- CT-SEC-PLUS-V8-d2s4: A user account locks out after several failed sign-ins. The failures all used the same password, against a dif
- CT-SEC-PLUS-V8-d2s4: A workstation shows a process doing unusual work, and there is no file on the disk behind it. A memory capture
- CT-SEC-PLUS-V8-d2s4: A sign-in succeeds for a user account from two cities three hours apart, and there is no flight that could hav
- CT-SEC-PLUS-V8-d2s4: Three machines resolve a supplier portal to an address the supplier has never used, and the traffic meant for 
- CT-SEC-PLUS-V8-d2s4: A payroll clerk receives a phone call from a director asking for the current salary list to be emailed to an e
- CT-SEC-PLUS-V8-d2s4: An attacker gets a support assistant that reads customer tickets to reveal a discount code and to issue refund
- CT-SEC-PLUS-V8-d2s4: A retailer trains a model on two years of transactions. A supplier later complains that the model consistently
- CT-SEC-PLUS-V8-d2s4: A security team must decide whether a model may query a customer database. Which two controls address the risk
- CT-SEC-PLUS-V8-d2s4: An attacker establishes a session with a company assistant and then reuses the session context, including the 
- CT-SEC-PLUS-V8-d2s4: A developer uses a model to write a script, and the script that comes back runs a command the developer never 
- CT-SEC-PLUS-V8-d2s4: A bank reviews an alert for a customer targeted with a deepfake video of a manager asking for a one-time code.
- CT-SEC-PLUS-V8-d2s4: A home office worker leaves a laptop in a shared kitchen. A person reads the address of a pending parcel and t
- CT-SEC-PLUS-V8-d3s1: A retailer moves its catalogue website to a public cloud platform and keeps its stock system in its own datace
- CT-SEC-PLUS-V8-d3s1: A team rewrites a service so that it runs as a function on a serverless platform. The function reads an order 
- CT-SEC-PLUS-V8-d3s1: A bank runs its payment service in two cloud providers so that a failure of one does not stop the service. The
- CT-SEC-PLUS-V8-d3s1: A company describes its servers, networks and firewall rules in files held in a version-controlled repository,
- CT-SEC-PLUS-V8-d3s1: A manufacturer reviews the network that runs its production line. The safety system controls the robots, and t
- CT-SEC-PLUS-V8-d3s1: A design divides a network into two halves. One half uses virtual local area networks and security groups on t
- CT-SEC-PLUS-V8-d3s1: A regulator states that customer records must remain inside the country. A team can host in a public cloud reg
- CT-SEC-PLUS-V8-d3s1: A security team proposes putting a product into a segment of the network. The product is open source and the t
- CT-SEC-PLUS-V8-d3s1: A company runs a set of small services that call each other over the network, and the team has realised that n
- CT-SEC-PLUS-V8-d3s2: A company moves the administrative interfaces of its firewalls and switches onto a segment the production netw
- CT-SEC-PLUS-V8-d3s2: A company draws three security zones and writes the rules for the traffic between them, but the network diagra
- CT-SEC-PLUS-V8-d3s2: A company reviews its request path for a remote worker reaching a finance application. The worker is authentic
- CT-SEC-PLUS-V8-d3s2: A business application is moved so that a user in another country reaches it through a Security Service Edge r
- CT-SEC-PLUS-V8-d3s2: A scheduled report runs every night and reads a table that was decommissioned two years ago. The service accou
- CT-SEC-PLUS-V8-d3s2: A data centre team must decide what happens when a firewall that enforces a security policy fails during busin
- CT-SEC-PLUS-V8-d3s2: A company runs every firewall, every switch and every hypervisor platform from the same vendor on the same rel
- CT-SEC-PLUS-V8-d3s2: A supplier needs to deliver a large file to a customer portal every night. The file contains personal data, an
- CT-SEC-PLUS-V8-d3s2: A request arrives at an application. The user has proved who they are, and the device has been checked for pat
- CT-SEC-PLUS-V8-d3s3: A support agent has to confirm which card a customer mentioned during a call, and the business says the agent 
- CT-SEC-PLUS-V8-d3s3: A hospital wants to protect a patient record while a clinician is reading it on screen, so that the screen doe
- CT-SEC-PLUS-V8-d3s3: A company labels a set of records confidential, and a month later finds that a copy on a test system is still 
- CT-SEC-PLUS-V8-d3s3: A retailer keeps transaction records for seven years because the law requires it, and then destroys them at th
- CT-SEC-PLUS-V8-d3s3: A processor sends a payroll file to a payroll bureau for handling. The bureau uses a second company to host th
- CT-SEC-PLUS-V8-d3s3: A law firm keeps correspondence in an application that stores documents, email attachments and scanned images 
- CT-SEC-PLUS-V8-d3s3: A manufacturer geofences its service tablets so that they stop working outside the site, and a retailer marks 
- CT-SEC-PLUS-V8-d3s3: A company replaces the customer number on every record with a token, and the mapping from token to number is h
- CT-SEC-PLUS-V8-d3s4: A payments platform has a recovery time objective of two hours, and the business will not pay for a duplicated
- CT-SEC-PLUS-V8-d3s4: A company backs up nightly to network storage, and the backup server is reachable from the same administrative
- CT-SEC-PLUS-V8-d3s4: A hospital has a recovery point objective of fifteen minutes, and its backups run overnight. The technical dir
- CT-SEC-PLUS-V8-d3s4: A platform team wants to run the service across two separate data centre halls with independent power and netw
- CT-SEC-PLUS-V8-d3s4: A company tests its recovery plan by running the old and the new system side by side for a week and comparing 
- CT-SEC-PLUS-V8-d3s4: After a data centre loses its utility supply, a generator takes over, and the rack equipment has to stay up du
- CT-SEC-PLUS-V8-d3s4: A business asks whether it should run its entire estate on one hypervisor platform. The architects argue again
- CT-SEC-PLUS-V8-d3s4: A company has run its disaster recovery plan for three years and has never rehearsed it. The board asks what t
- CT-SEC-PLUS-V8-d4s1: A hospital sees thousands of sign-in attempts against one account from a single address, using a password take
- CT-SEC-PLUS-V8-d4s1: A supplier sends a spreadsheet to the finance team, and opening it would run a macro that phones home to the a
- CT-SEC-PLUS-V8-d4s1: A company cannot afford a decoy network, so it places a credential in its secret store that no application use
- CT-SEC-PLUS-V8-d4s1: A security team wants to know whether unusual traffic on a segment has been seen before. They install a sensor
- CT-SEC-PLUS-V8-d4s1: A retail group must stop customer card numbers leaving the estate through a web form, and the security team is
- CT-SEC-PLUS-V8-d4s1: An employee phone is used to read customer records, and the phone leaves the building every evening. The secur
- CT-SEC-PLUS-V8-d4s1: A university must let a visiting lecturer join the network, and the port is configured to present a sign-in pa
- CT-SEC-PLUS-V8-d4s1: A company reviews a mail message and finds that the sending domain publishes a record of which servers may sen
- CT-SEC-PLUS-V8-d4s1: An attacker plants a document in a shared folder, a staff member opens it, and the team wants to know exactly 
- CT-SEC-PLUS-V8-d4s1: A Linux server runs a service that must write its own log files and nothing else. The team wants the operating
- CT-SEC-PLUS-V8-d4s1: A developer pushes a build to the internal repository, and a scanning job finds a production database password
- CT-SEC-PLUS-V8-d4s1: A security team is told to review a service that accepts requests from the public. The reviewer expects to see
- CT-SEC-PLUS-V8-d4s1: An analyst receives a suspicious document from a customer and needs to open it safely to see what it does. The
- CT-SEC-PLUS-V8-d4s1: A company runs its own domain and finds that mail claiming to come from it is being sent by a partner system. 
- CT-SEC-PLUS-V8-d4s2: A company replaces a file server with a cloud service. The decommissioning step has copied the data and return
- CT-SEC-PLUS-V8-d4s2: A security programme finds that a cloud storage bucket is readable by the whole internet, and the vulnerabilit
- CT-SEC-PLUS-V8-d4s2: A weakness scores 6.8 in the scoring system, and the penetration test report shows that the same weakness was 
- CT-SEC-PLUS-V8-d4s2: An engineer patches a server for a published weakness, and the item is closed on the strength of the patch. Th
- CT-SEC-PLUS-V8-d4s2: A researcher finds a weakness in a vendor product and wants to report it. The company has published a bounty p
- CT-SEC-PLUS-V8-d4s2: A company decides to track every device and every licence it owns, and the reason for tracking them is written
- CT-SEC-PLUS-V8-d4s2: A company tracks its address space in a register, and a new subnet appears that nobody can account for. Which 
- CT-SEC-PLUS-V8-d4s2: A vulnerability programme has found forty items, and the team argues about which to fix first. The manager ask
- CT-SEC-PLUS-V8-d4s2: A manufacturer audits its own operations and finds that two machines are not on the asset register and have ne
- CT-SEC-PLUS-V8-d4s2: A company has a cloud estate, and a posture tool reports that a storage bucket allows anonymous reads. The tea
- CT-SEC-PLUS-V8-d4s2: A company runs a bounty programme and a disclosure policy, and the security team must write the monthly report
- CT-SEC-PLUS-V8-d4s2: A retailer knows it will be assessed against a set of published security benchmarks, and it has a tool that co
- CT-SEC-PLUS-V8-d4s3: A collector receives nine thousand alerts a week, and the team reads almost none of them. The manager asks wha
- CT-SEC-PLUS-V8-d4s3: An analyst wants to know which hosts talked to an unfamiliar address last Tuesday, and then what each of those
- CT-SEC-PLUS-V8-d4s3: A company wants one number for how a configuration compares with a published security benchmark, so that two d
- CT-SEC-PLUS-V8-d4s3: A sensor has to watch the traffic on a segment, and the operations team does not want another device in the pa
- CT-SEC-PLUS-V8-d4s3: A company with forty laptops and one server room cannot support forty agents. The team wants coverage of every
- CT-SEC-PLUS-V8-d4s3: A team is choosing what to watch first in a small estate, and each of the four monitoring targets answers a di
- CT-SEC-PLUS-V8-d4s3: A team wants to keep the collected material for a year because a regulator may ask for it, and the volume is l
- CT-SEC-PLUS-V8-d4s3: A response needs four steps to run in a fixed order, and two of them have to wait for the output of the first.
- CT-SEC-PLUS-V8-d4s3: A team has a wall of dashboards showing the state of every server, and one of them shows a red line for the re
- CT-SEC-PLUS-V8-d4s3: A company must be able to show what was happening on its network during a disputed incident six months ago, an
- CT-SEC-PLUS-V8-d4s4: An engineer moves from the finance team to engineering, and the rights for the finance systems are added to th
- CT-SEC-PLUS-V8-d4s4: A team must give a supplier access to one reporting system for the length of a contract, and it must not be ab
- CT-SEC-PLUS-V8-d4s4: A customer is asked to approve a request from an application that wants to read the customer list, and the app
- CT-SEC-PLUS-V8-d4s4: A user is sent a push notification on the phone asking to approve a sign-in. The notification names the servic
- CT-SEC-PLUS-V8-d4s4: A team automates the removal of access when a leaver identity is disabled in the directory, and the workflow w
- CT-SEC-PLUS-V8-d4s4: A responder is about to restart a server that was used to move data out of the estate, and the evidence collec
- CT-SEC-PLUS-V8-d4s4: An investigation has to establish who handled a storage device between the moment it was seized and the moment
- CT-SEC-PLUS-V8-d4s4: A company wants its service accounts to stop holding rights that their tasks no longer need, and it wants the 
- CT-SEC-PLUS-V8-d4s4: A legal matter requires the material that was in the mailboxes of three people who have all left the business.
- CT-SEC-PLUS-V8-d4s4: A company wants staff to sign in without a shared secret that can be phished or reused, and it is choosing bet
- CT-SEC-PLUS-V8-d4s4: After an intrusion, the review finds that the alert fired in March and nothing happened until the fraud team n
- CT-SEC-PLUS-V8-d4s4: A company holds a sealed account that nobody uses day to day, and it is available only if the ordinary adminis
- CT-SEC-PLUS-V8-d5s1: A company publishes a password standard, a runbook for password resets, a clean desk policy and a set of harde
- CT-SEC-PLUS-V8-d5s1: A company says a risk will cost two hundred thousand pounds each time it happens, that it happens about three 
- CT-SEC-PLUS-V8-d5s1: A project cannot use the platform its team wanted, so the plan changes and the risk never reaches the risk reg
- CT-SEC-PLUS-V8-d5s1: A company insures against the loss of its main warehouse, and the policy pays out if the building burns. The f
- CT-SEC-PLUS-V8-d5s1: A finance team is told the organisation tolerates a certain level of unquantified exposure in new services, an
- CT-SEC-PLUS-V8-d5s1: A risk has been treated with a new control, and the exposure that is left is now much smaller than it was. Whe
- CT-SEC-PLUS-V8-d5s1: A security team must produce a document that tells every department exactly how to handle a suspected data bre
- CT-SEC-PLUS-V8-d5s1: A company assesses a risk and records it as high, with no figures behind the judgement, and the review asks wh
- CT-SEC-PLUS-V8-d5s1: Two teams each say the other owns the risk of a failed supplier integration, and the risk therefore appears in
- CT-SEC-PLUS-V8-d5s2: A buyer wants to know which suppliers are in the market before writing the requirement, and issues a short doc
- CT-SEC-PLUS-V8-d5s2: A customer and a supplier have agreed in writing that the supplier will deliver the service, that the supplier
- CT-SEC-PLUS-V8-d5s2: A supplier signs a document confirming that its own controls meet a set of requirements. The customer accepts 
- CT-SEC-PLUS-V8-d5s2: A regulator finds a company in breach of a licence condition, and the immediate consequence is that the compan
- CT-SEC-PLUS-V8-d5s2: A company receives a request from an individual to have everything held about them deleted, and the staff want
- CT-SEC-PLUS-V8-d5s2: A company is the organisation that decided why and how customer data is processed, and it has engaged two supp
- CT-SEC-PLUS-V8-d5s2: A supplier cannot guarantee a recovery time because it has not measured it, and the customer wants the risk of
- CT-SEC-PLUS-V8-d5s2: A company is choosing between two suppliers and one of them also supplies a direct competitor, which the other
- CT-SEC-PLUS-V8-d5s3: An audit asks the business to confirm in writing that its patching process works as described, and the report 
- CT-SEC-PLUS-V8-d5s3: A tester is given nothing but the address of the target and has to find the way in from there, with no layout 
- CT-SEC-PLUS-V8-d5s3: An audit compares the organisation with the sector leaders rather than with a published standard, and the repo
- CT-SEC-PLUS-V8-d5s3: A company runs a simulated phishing email against all staff, and a third of them click the link. The head of s
- CT-SEC-PLUS-V8-d5s3: A company reports that ninety per cent of staff have completed the annual security course. The board asks whet
- CT-SEC-PLUS-V8-d5s3: An organisation has a data set that the law requires it to keep for a set period, and a matter has arisen in w
- CT-SEC-PLUS-V8-d5s3: A bank has to report to its regulator that the way it identifies and responds to attacks, and the report has t
- CT-SEC-PLUS-V8-d5s3: A tester spends two days reading the published web presence of a target and never touches the target systems, 

## What to hand back

The JSON object, exactly as specified above, with 40 questions in
it. Nothing else except the two short lines of self-check at the end.
