# CT-CLOUD-PLUS — CompTIA Cloud+ (Cloud Architect)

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

- **Exam code:** CT-CLOUD-PLUS
- **Course slug:** ct-cloud-plus
- **Examining body:** CompTIA
- **The bank has 196 questions. The floor is 300, so it needs 104 more — this round should bring 40.**

## The published blueprint

Cloud architecture (23%)
Deployment (19%)
Operations (17%)
Security (19%)
DevOps fundamentals (10%)
Troubleshooting (12%)

## Where the facts come from

- examGuide: https://www.comptia.org/en-us/certifications/cloud/
- objectives: https://comptiacdn.azureedge.net/webcontent/docs/default-source/exam-objectives/comptia-cloud-cv0-003-exam-objectives.pdf
- sampleQuestions: null

Write questions that fit the blueprint above. If a question needs a fact the blueprint
does not cover, it does not belong in this bank.

## The lessons, and where the questions go

Put every question into one of these lessons using its source key in "k". Spread the
questions across the lessons in proportion to how much of the syllabus each one covers,
and give every lesson at least one.

- CT-CLOUD-PLUS-d1s1 — 1.1 Cloud Service Models, Availability and Disaster Recovery   (domain: Domain 1.0: Cloud Architecture; 12 questions already)
- CT-CLOUD-PLUS-d1s2 — 1.3 Cloud Networking Concepts   (domain: Domain 1.0: Cloud Architecture; 12 questions already)
- CT-CLOUD-PLUS-d1s3 — 1.4 Storage Resources, Databases and Cloud-Native Design   (domain: Domain 1.0: Cloud Architecture; 12 questions already)
- CT-CLOUD-PLUS-d1s4 — 1.6 Containers, Virtualization, Cost and Evolving Technologies   (domain: Domain 1.0: Cloud Architecture; 12 questions already)
- CT-CLOUD-PLUS-d2s1 — 2.1 Deployment Models and Deployment Strategies   (domain: Domain 2.0: Deployment; 12 questions already)
- CT-CLOUD-PLUS-d2s2 — 2.3 Cloud Migration   (domain: Domain 2.0: Deployment; 12 questions already)
- CT-CLOUD-PLUS-d2s3 — 2.4 Infrastructure as Code and Resource Provisioning   (domain: Domain 2.0: Deployment; 12 questions already)
- CT-CLOUD-PLUS-d3s1 — 3.1 Observability and Scaling   (domain: Domain 3.0: Operations; 13 questions already)
- CT-CLOUD-PLUS-d3s2 — 3.2 Backup, Recovery and Resource Lifecycle Management   (domain: Domain 3.0: Operations; 13 questions already)
- CT-CLOUD-PLUS-d4s1 — 4.1 Vulnerability Management and Compliance   (domain: Domain 4.0: Security; 12 questions already)
- CT-CLOUD-PLUS-d4s2 — 4.3 Identity and Access Management   (domain: Domain 4.0: Security; 12 questions already)
- CT-CLOUD-PLUS-d4s3 — 4.4 Security Best Practices, Controls and Attack Monitoring   (domain: Domain 4.0: Security; 14 questions already)
- CT-CLOUD-PLUS-d5s1 — 5.1 Source Control and CI/CD Pipelines   (domain: Domain 5.0: DevOps Fundamentals; 12 questions already)
- CT-CLOUD-PLUS-d5s2 — 5.2 System Integration and DevOps Tools   (domain: Domain 5.0: DevOps Fundamentals; 12 questions already)
- CT-CLOUD-PLUS-d6s1 — 6.1 Deployment and Security Issues   (domain: Domain 6.0: Troubleshooting; 12 questions already)
- CT-CLOUD-PLUS-d6s2 — 6.2 Network Issues   (domain: Domain 6.0: Troubleshooting; 12 questions already)

## The questions already in the bank

Do not write these again. They are cut short so you can see the angle each one takes.

- CT-CLOUD-PLUS-d1s1: A regional retail chain wants a customer relationship management product that the provider hosts, patches and 
- CT-CLOUD-PLUS-d1s1: A healthcare startup runs its patient portal on provider-managed infrastructure, and an auditor asks which lay
- CT-CLOUD-PLUS-d1s1: A photo application resizes each upload in a two-second job, then sits idle for hours between events. The team
- CT-CLOUD-PLUS-d1s1: A payments company is negotiating a recovery commitment with its cloud provider that states the longest accept
- CT-CLOUD-PLUS-d1s1: A claims processor can absorb about four hours of downtime but will not fund a continuously synchronised dupli
- CT-CLOUD-PLUS-d1s1: A platform architect needs a design unit inside a cloud region that isolates failure domains, so that a power 
- CT-CLOUD-PLUS-d1s1: A ticketing platform runs on private infrastructure that handles normal demand, but on-sale events push traffi
- CT-CLOUD-PLUS-d1s1: A city feeds live traffic analytics from dozens of cameras into a central cloud region, but the backhaul links
- CT-CLOUD-PLUS-d1s1: A regulated insurer must keep trading if its primary provider suffers a regional outage, and its architecture 
- CT-CLOUD-PLUS-d1s1: A managed service provider wants to detect that a customer-facing endpoint has stopped answering before users 
- CT-CLOUD-PLUS-d1s1: A hospital must lift a vendor's imaging workstation into the cloud unchanged. Its installation guide requires 
- CT-CLOUD-PLUS-d1s1: A retail group sets two recovery targets: card payments must switch over within minutes and lose almost no tra
- CT-CLOUD-PLUS-d1s2: A consulting firm must give a regional office network access to a cloud VPC. The office has ordinary business 
- CT-CLOUD-PLUS-d1s2: An e-commerce platform exposes one public web address, but requests under /catalog must reach the catalog serv
- CT-CLOUD-PLUS-d1s2: A video company serves news clips from a single data center. Viewers on other continents report long startup d
- CT-CLOUD-PLUS-d1s2: A newly added application subnet in a cloud VPC responds across most attached networks, but replies toward one
- CT-CLOUD-PLUS-d1s2: A pharmaceutical group connects two data centers to a provider through two dedicated links. When either link f
- CT-CLOUD-PLUS-d1s2: A payments group operates twelve VPCs exchanging traffic privately in a hub-and-spoke design, and a thirteenth
- CT-CLOUD-PLUS-d1s2: A platform team designing a VPC must give its public-facing web tier one address range and its data tier anoth
- CT-CLOUD-PLUS-d1s2: A network engineer wants to run the same routing policy across a growing estate of branch offices without touc
- CT-CLOUD-PLUS-d1s2: A hospital's second-floor devices must reach wireless controllers on the ground floor, but frames from differe
- CT-CLOUD-PLUS-d1s2: A streaming service fronts its web tier with a managed component that terminates connections, applies host-bas
- CT-CLOUD-PLUS-d1s2: A security team must let the finance subnet reach the shared services subnet while denying the retail subnet d
- CT-CLOUD-PLUS-d1s2: A SaaS vendor's traffic has tripled since its content delivery network was enabled, yet its origin servers now
- CT-CLOUD-PLUS-d1s3: A photo-sharing service stores tens of millions of user images that are written once and read irregularly, whi
- CT-CLOUD-PLUS-d1s3: A media archive holds legal recordings that are consulted about twice a year but must be retained for seven ye
- CT-CLOUD-PLUS-d1s3: A trading platform's database shows slow random reads while its analytics job scans terabytes of history overn
- CT-CLOUD-PLUS-d1s3: A database team is choosing between a self-managed relational database and a provider-managed one for the same
- CT-CLOUD-PLUS-d1s3: A product team must let each of its four business units deploy on its own schedule without coordinating releas
- CT-CLOUD-PLUS-d1s3: A reporting request must be answered by eight separate analytics workers rather than one, and each worker shou
- CT-CLOUD-PLUS-d1s3: A containerised checkout service is rescheduled onto a different node every few minutes, so its address keeps 
- CT-CLOUD-PLUS-d1s3: A product team wants to move its authentication service to a managed identity service in the cloud so that no 
- CT-CLOUD-PLUS-d1s3: A retailer's orders table has a fixed schema with customer, product, quantity and price columns, and every que
- CT-CLOUD-PLUS-d1s3: A storage engineer must size the two separate measures that matter for a new database volume: how many read an
- CT-CLOUD-PLUS-d1s3: A hospital stores its scan archive in a warm tier, its working reports in a hot tier and its seven-year audit 
- CT-CLOUD-PLUS-d1s3: A support team wants the search index, the web application and the nightly job to update independently, so tha
- CT-CLOUD-PLUS-d1s4: A web service must scale to dozens of identical instances across several nodes, be rebuilt automatically when 
- CT-CLOUD-PLUS-d1s4: A container listens on port 8080 inside its own network namespace, but the load balancer must reach it on host
- CT-CLOUD-PLUS-d1s4: A payments job must keep its ledger entries after the container that wrote them is deleted and replaced by a n
- CT-CLOUD-PLUS-d1s4: A hospital must keep a legacy imaging guest available when its host fails, and it needs the guest to move to a
- CT-CLOUD-PLUS-d1s4: A database administrator needs a running copy of a production guest to test a patch safely, and also needs tha
- CT-CLOUD-PLUS-d1s4: A manufacturer must run a legacy device driver that talks directly to a specific host's PCI card, and the virt
- CT-CLOUD-PLUS-d1s4: A retailer compares storage backends for its virtual machines: one option is a disk attached to a single host,
- CT-CLOUD-PLUS-d1s4: A batch workload runs for eight hours a night and needs large amounts of compute at a low price, and the team 
- CT-CLOUD-PLUS-d1s4: A finance team cannot explain which department caused a thirty percent rise in cloud spend, and the engineerin
- CT-CLOUD-PLUS-d1s4: A distributed application shows poor response time for its users in another continent even though the compute 
- CT-CLOUD-PLUS-d1s4: A manufacturer wants to predict equipment failure from vibration data, and asks which emerging cloud capabilit
- CT-CLOUD-PLUS-d1s4: A logistics firm deploys thousands of battery-powered location sensors in a warehouse, and the network there h
- CT-CLOUD-PLUS-d2s1: A municipal sports authority wants to publish an event timetable on a provider's hosted website, with no serve
- CT-CLOUD-PLUS-d2s1: A hospital keeps the electronic patient record system in its own data centre but hosts its public appointment 
- CT-CLOUD-PLUS-d2s1: A regional consortium of universities shares one hosted learning platform, and each institution manages its ow
- CT-CLOUD-PLUS-d2s1: A bank is required to run its core ledger on hardware it owns and controls inside its own facility, with no pr
- CT-CLOUD-PLUS-d2s1: A retailer wants to publish a new storefront to customers while the previous version stays live, so that a fai
- CT-CLOUD-PLUS-d2s1: A software team wants to release a new build to five percent of sessions first and watch its error rate for an
- CT-CLOUD-PLUS-d2s1: A team must update a fleet of twelve web servers a few at a time, moving to the next instance only after the n
- CT-CLOUD-PLUS-d2s1: A legacy reporting service cannot run two copies at once because of a per-instance licence limit, and the busi
- CT-CLOUD-PLUS-d2s1: A bank has approved a two-hour window in which customer traffic may be interrupted and has no budget for a sec
- CT-CLOUD-PLUS-d2s1: A consumer payments team wants to detect a subtle regression that affects only one transaction in a thousand, 
- CT-CLOUD-PLUS-d2s1: A logistics firm must keep a warehouse management system on site because of device latency, while running its 
- CT-CLOUD-PLUS-d2s1: A professional body must offer its membership portal to the public around the clock, and its finance team must
- CT-CLOUD-PLUS-d2s2: A retailer wants to move its existing virtual machines to a public cloud unchanged, keeping the same applicati
- CT-CLOUD-PLUS-d2s2: A company must move off an unsupported database engine, but its applications already use standard SQL and will
- CT-CLOUD-PLUS-d2s2: A streaming platform's on-premises application is built around a single large database that cannot scale, and 
- CT-CLOUD-PLUS-d2s2: A manufacturer keeps a bespoke engineering calculation tool on its own hardware because it depends on a licens
- CT-CLOUD-PLUS-d2s2: A company reviews its application portfolio and finds a travel booking system that nobody has used for two yea
- CT-CLOUD-PLUS-d2s2: A payments team is porting its application to a cloud-native design in which the code is rewritten into small 
- CT-CLOUD-PLUS-d2s2: A retailer built its storefront on one public cloud provider and now wants to move it to a different provider 
- CT-CLOUD-PLUS-d2s2: A regulator requires a specific workload to run inside the organisation's own facility, and the team must move
- CT-CLOUD-PLUS-d2s2: A team is choosing between a portable open-standard container platform and a provider-specific orchestration s
- CT-CLOUD-PLUS-d2s2: An organisation moving four hundred servers into a public cloud is asked by its board to consider the environm
- CT-CLOUD-PLUS-d2s2: A team must split a large estate across two cloud regions for resilience, and it has to decide how many server
- CT-CLOUD-PLUS-d2s2: A pharmacy group is moving patient records to a cloud provider, and its legal team must confirm that the recor
- CT-CLOUD-PLUS-d2s3: A platform team writes templates that describe the servers, networks and storage it needs, and a separate tool
- CT-CLOUD-PLUS-d2s3: A team treats the operating system settings of its servers as data: it writes the desired state of a hardened 
- CT-CLOUD-PLUS-d2s3: A team wants its infrastructure templates to stay human-readable and heavily commented, while a separate tool 
- CT-CLOUD-PLUS-d2s3: After months of running a template-built environment, an engineer finds that one firewall rule was changed by 
- CT-CLOUD-PLUS-d2s3: A team must be able to roll back to the template that produced last month's environment, and to see who change
- CT-CLOUD-PLUS-d2s3: Before a template change reaches production, the team wants to know automatically that it still builds valid r
- CT-CLOUD-PLUS-d2s3: An organisation has hundreds of cloud resources created from templates that changed over time, and the auditor
- CT-CLOUD-PLUS-d2s3: Two engineers rebuild the same environment for two separate test tenants from one definition, and each tenant 
- CT-CLOUD-PLUS-d2s3: A deployment script needs to choose a different instance size for production than it does for testing, and to 
- CT-CLOUD-PLUS-d2s3: A new payments service must survive the loss of any single node and still meet a fifteen-minute recovery objec
- CT-CLOUD-PLUS-d2s3: A regional bank must provision storage that satisfies a regulator's audit requirement for encrypted, retained 
- CT-CLOUD-PLUS-d2s3: A team must provision a development environment that is switched off every evening and at weekends, while the 
- CT-CLOUD-PLUS-d3s1: A platform team must gather log records from twelve microservices into one searchable place, because support e
- CT-CLOUD-PLUS-d3s1: An operations team keeps ninety days of logs for trend analysis, but a security requirement says the records m
- CT-CLOUD-PLUS-d3s1: A service dashboard shows requests per second, error rate and response time, and the on-call engineer is paged
- CT-CLOUD-PLUS-d3s1: Monitoring has raised a page: response times have tripled since a release went out an hour ago, and users are 
- CT-CLOUD-PLUS-d3s1: A web tier is slow under heavy load, and the team is allowed to add more identical machines to the pool but is
- CT-CLOUD-PLUS-d3s1: A queue-driven service must start a new worker the moment a job is enqueued, and scale back down to zero worke
- CT-CLOUD-PLUS-d3s1: A checkout service tracks how many requests each instance is serving and adds a new instance when that number 
- CT-CLOUD-PLUS-d3s1: A museum's ticketing site runs on a single large instance that is sized for the busiest hour of the year, and 
- CT-CLOUD-PLUS-d3s1: After a customer reports that an order took nine seconds, an engineer needs to know which of the eleven servic
- CT-CLOUD-PLUS-d3s1: Compliance requires that every request to the payments API is recorded with its outcome, and the team must shi
- CT-CLOUD-PLUS-d3s1: An alert has been acknowledged, the cause is a database connection pool that is exhausted, and the engineers a
- CT-CLOUD-PLUS-d3s1: A team has dashboards, alerts and centralised logs, but users still report that a multi-step checkout sometime
- CT-CLOUD-PLUS-d3s1: A retailer knows that traffic triples every year during the November sales week, and it wants the extra capaci
- CT-CLOUD-PLUS-d3s2: A finance team runs a weekly backup job that copies every block of the accounting database, and each Monday's 
- CT-CLOUD-PLUS-d3s2: A nightly job copies only the database blocks that changed since the previous night's copy, and the team keeps
- CT-CLOUD-PLUS-d3s2: A backup system stores, alongside each full copy of the database, a separate set containing every block that h
- CT-CLOUD-PLUS-d3s2: A hospital must keep a copy of its patient records in the building for a fast local restore and a second copy 
- CT-CLOUD-PLUS-d3s2: A records team must keep daily backups for a month, weekly backups for a year and monthly backups for seven ye
- CT-CLOUD-PLUS-d3s2: A manufacturer replicates its production database to a second site continuously so a copy is always present fo
- CT-CLOUD-PLUS-d3s2: A finance firm must be able to show that its archived backup copies cannot be read if the storage media is sto
- CT-CLOUD-PLUS-d3s2: A team has never restored its backups, and after a ransomware event discovers that the last six months of file
- CT-CLOUD-PLUS-d3s2: A database is corrupted and must be restored. One option overwrites the damaged database in place; the other b
- CT-CLOUD-PLUS-d3s2: After a corruption event the team has a choice: it can restore the whole database in a single operation, or it
- CT-CLOUD-PLUS-d3s2: A platform team must apply a vendor fix for a defect without changing the application's features, and separate
- CT-CLOUD-PLUS-d3s2: A team is retiring a fleet of cloud instances and must decide, instance by instance, what is going to happen t
- CT-CLOUD-PLUS-d3s2: A provider announces that a managed database service reaches end of life in six months, and separately that th
- CT-CLOUD-PLUS-d4s1: A security team wants to find unpatched software in the cloud estate, but a first scan produced thousands of f
- CT-CLOUD-PLUS-d4s1: A scan reports a flaw in the web server as CVE-2023-12345, and the engineer needs to know which published vuln
- CT-CLOUD-PLUS-d4s1: A scan has found four weaknesses in the same web tier, and the team must decide which one to fix first because
- CT-CLOUD-PLUS-d4s1: The team has confirmed that an unpatched web server is exposed to a known exploit, and the engineer installs t
- CT-CLOUD-PLUS-d4s1: A retailer scans its whole public cloud account and finds eight thousand issues, most of them on an old test s
- CT-CLOUD-PLUS-d4s1: A new joiner walks the team through the vulnerability management process: the assets are listed, weaknesses ar
- CT-CLOUD-PLUS-d4s1: A charity wants to label its data so that security controls can follow it: payment details are marked confiden
- CT-CLOUD-PLUS-d4s1: A customer's contract says their records must stay within the country of their choosing, and the team must als
- CT-CLOUD-PLUS-d4s1: A records team must keep customer data for different reasons: one set because a regulator requires it, another
- CT-CLOUD-PLUS-d4s1: A company learns that a customer is suing it over billing. Legal instructs that every record touching the acco
- CT-CLOUD-PLUS-d4s1: A compliance officer must choose the standard that governs how cardholder data is handled, and a platform team
- CT-CLOUD-PLUS-d4s1: A cloud provider must delete a customer's data at the end of the contract, but an auditor points to a legal du
- CT-CLOUD-PLUS-d4s2: An engineer needs to check and change the configuration of a cloud account from a laptop, and the organisation
- CT-CLOUD-PLUS-d4s2: An engineer prefers to type commands that return structured output they can pipe into another tool, and wants 
- CT-CLOUD-PLUS-d4s2: A supervisor needs to review the permissions granted to two team members in the account and approve a request,
- CT-CLOUD-PLUS-d4s2: A policy forbids engineers from connecting straight to production servers. They must reach a hardened host tha
- CT-CLOUD-PLUS-d4s2: A Windows administrator needs to work on a remote server's graphical desktop, while a Linux engineer needs a c
- CT-CLOUD-PLUS-d4s2: A small business runs its own directory, and each employee authenticates with the account held in that directo
- CT-CLOUD-PLUS-d4s2: Staff sign in to a cloud application with the same corporate identity they use for email every day, and the cl
- CT-CLOUD-PLUS-d4s2: A mobile application signs a user in by sending a signed request that carries the user identity as a claim, an
- CT-CLOUD-PLUS-d4s2: The organisation requires a password plus a code from an authenticator app before any administrator can reach 
- CT-CLOUD-PLUS-d4s2: Three access models are on the table: one assigns rights to a named job role, one assigns them to a group of p
- CT-CLOUD-PLUS-d4s2: A third-party application needs to read a user's calendar without being given the user's password, and the use
- CT-CLOUD-PLUS-d4s2: After a data breach the investigator needs to prove who changed a policy and when, and needs the platform to r
- CT-CLOUD-PLUS-d4s3: A security policy states that no user or device is trusted by default, that every request is verified, and tha
- CT-CLOUD-PLUS-d4s3: A contractor needs read access to one log bucket for two months, and no further work of any kind is expected o
- CT-CLOUD-PLUS-d4s3: A security review finds that records are unencrypted while stored on the volume, and that traffic between the 
- CT-CLOUD-PLUS-d4s3: The team has stored database passwords in a shared document that every engineer can read, and the credentials 
- CT-CLOUD-PLUS-d4s3: A platform team wants a recognised, vendor-neutral checklist of settings to harden its cloud configuration, an
- CT-CLOUD-PLUS-d4s3: A security review finds that the web application's container is running with privileges that let it write to t
- CT-CLOUD-PLUS-d4s3: The organisation has deployed agents on staff laptops and servers that detect and block malicious behaviour on
- CT-CLOUD-PLUS-d4s3: A finance team must stop a spreadsheet of customer payment details from being uploaded to a personal file shar
- CT-CLOUD-PLUS-d4s3: A security team runs one device that watches copies of network traffic and raises an alert when it sees a know
- CT-CLOUD-PLUS-d4s3: A public ticket site is being flooded with a large volume of traffic from many different sources, and the prov
- CT-CLOUD-PLUS-d4s3: Three controls are on the table: one filters requests using rules about the application itself, one filters tr
- CT-CLOUD-PLUS-d4s3: Several alerts arrive together: a script is mining cryptocurrency on a forgotten test instance, a request is r
- CT-CLOUD-PLUS-d4s3: A security team records a baseline of the ports open on every host and the traffic each one normally sees. A w
- CT-CLOUD-PLUS-d4s3: An audit finds that a database host has three ports open that no service on it uses and that the deployment te
- CT-CLOUD-PLUS-d5s1: A team has overwritten a function in a shared codebase and cannot recover the earlier version. The lead wants 
- CT-CLOUD-PLUS-d5s1: A developer has finished a change, checked it locally and wants to record it in the project history with a mes
- CT-CLOUD-PLUS-d5s1: A developer has committed their work locally and now wants the shared repository to hold the same commits so t
- CT-CLOUD-PLUS-d5s1: Two developers are working on different features of the same service and each needs an isolated line of work t
- CT-CLOUD-PLUS-d5s1: A developer has finished a feature on its own branch and wants a colleague to review the changes and then have
- CT-CLOUD-PLUS-d5s1: A team wants a second engineer to check every change before it reaches the main branch, and the review must be
- CT-CLOUD-PLUS-d5s1: A reviewed branch is ready to be folded into the main line of development, and the team wants the main line to
- CT-CLOUD-PLUS-d5s1: A team is tired of building, testing and deploying everything by hand, so the pipeline now runs those steps by
- CT-CLOUD-PLUS-d5s1: The pipeline must produce something deployable from the source, and the team needs three different forms of it
- CT-CLOUD-PLUS-d5s1: A build produces installable packages for two Linux distributions that use different packaging formats, plus a
- CT-CLOUD-PLUS-d5s1: A company stores its proprietary source in a repository that only people with an explicit invitation can read,
- CT-CLOUD-PLUS-d5s1: The pipeline builds the code, runs the automated tests, scans the built artefact for known weaknesses and only
- CT-CLOUD-PLUS-d5s2: An order service publishes an event when a purchase is made, and the shipping service, the billing service and
- CT-CLOUD-PLUS-d5s2: A mobile application calls a public API over HTTP, asking for a customer record with a GET request and creatin
- CT-CLOUD-PLUS-d5s2: A bank and a payments partner exchange structured documents with strict schemas, and both sides run different 
- CT-CLOUD-PLUS-d5s2: A service exposes named procedures that another service calls directly, and the caller expects the same parame
- CT-CLOUD-PLUS-d5s2: A chat application must push new messages to every connected user the instant they arrive, and it holds an ope
- CT-CLOUD-PLUS-d5s2: A mobile client needs the customer's name, their last three orders and their loyalty tier, and it must fetch a
- CT-CLOUD-PLUS-d5s2: A team wants to package an application and everything it needs into a single unit that runs the same way on a 
- CT-CLOUD-PLUS-d5s2: A support team needs to search millions of log lines from a dozen services by text and time range, and the com
- CT-CLOUD-PLUS-d5s2: Two teams use different automation tools: one runs its pipeline from a server that the team administers, and t
- CT-CLOUD-PLUS-d5s2: The operations team wants to install packages, write configuration files and restart services across fifty exi
- CT-CLOUD-PLUS-d5s2: A platform team wants an orchestrator that keeps a declared number of container replicas running, replaces unh
- CT-CLOUD-PLUS-d5s2: After a release the on-call engineer needs one screen showing request rate, error rate and latency for the new
- CT-CLOUD-PLUS-d6s1: A deployment script that worked yesterday now fails partway through with a message saying the request rate is 
- CT-CLOUD-PLUS-d6s1: A provisioning run creates the resources successfully but then fails on the first API call that reads one of t
- CT-CLOUD-PLUS-d6s1: A team asks for a larger number of instances than its provider allows in a single subscription and the request
- CT-CLOUD-PLUS-d6s1: A cluster is configured with far more workload than it will ever run, and the shared host is running so many t
- CT-CLOUD-PLUS-d6s1: A team has just enabled a managed service in a region where the provider has not yet made it available, and th
- CT-CLOUD-PLUS-d6s1: A status page shows that one region's replication service is degraded while every other service stays availabl
- CT-CLOUD-PLUS-d6s1: The provider's release notes say that a feature the pipeline relies on will be removed in the very next releas
- CT-CLOUD-PLUS-d6s1: After a platform upgrade, a workload fails to start because the driver it needs was removed from the image, an
- CT-CLOUD-PLUS-d6s1: Clients can no longer connect to a service because the only encryption algorithms the service still offers hav
- CT-CLOUD-PLUS-d6s1: After an investigation, the team finds that a contractor used a low-privilege account to reach an administrati
- CT-CLOUD-PLUS-d6s1: A review finds that a password for a monitoring account was pasted into a public issue tracker, and the accoun
- CT-CLOUD-PLUS-d6s1: An engineer installed a browser extension from an unknown vendor onto a workstation that holds cloud credentia
- CT-CLOUD-PLUS-d6s2: Users can reach the application by its IP address but not by its name, and a separate test confirms that the n
- CT-CLOUD-PLUS-d6s2: New devices on a branch office network are given the address 169.254.x.x instead of the usual range, and the a
- CT-CLOUD-PLUS-d6s2: A client reports that its request to the orders API returned a 404, while a second call to the same address re
- CT-CLOUD-PLUS-d6s2: Certificates are being rejected as expired even though the server's own clock is correct, and the workstations
- CT-CLOUD-PLUS-d6s2: Outbound connections from the office begin failing while inbound services keep working, and the firewall log s
- CT-CLOUD-PLUS-d6s2: Two branch networks were given address ranges from the same plan, and now a packet sent from one branch to a s
- CT-CLOUD-PLUS-d6s2: A new subnet has just been added to the network; hosts on it can reach each other but nothing outside that sub
- CT-CLOUD-PLUS-d6s2: Traffic to a partner site has worked for months, and after a change to the router a reply from the partner is 
- CT-CLOUD-PLUS-d6s2: Guest devices on one floor can reach the guest network but also reach the finance servers on the same floor, a
- CT-CLOUD-PLUS-d6s2: A switch port must carry traffic for several VLANs with a tag on every frame, and the current port is configur
- CT-CLOUD-PLUS-d6s2: After an upgrade, a client can no longer talk to a legacy service, because the client now offers only a newer 
- CT-CLOUD-PLUS-d6s2: Two performance issues are reported separately: users feel a delay before any data appears, and separately a l

## What to hand back

The JSON object, exactly as specified above, with 40 questions in
it. Nothing else except the two short lines of self-check at the end.
