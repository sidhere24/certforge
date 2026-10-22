# AWS-SAA — AWS Certified Solutions Architect – Associate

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

- **Exam code:** AWS-SAA
- **Course slug:** aws-solutions-architect-associate
- **Examining body:** AWS
- **The bank has 285 questions. The floor is 300, so it needs 15 more — this round should bring 15.**

## The published blueprint

Design Secure Architectures (30%)
Design Resilient Architectures (26%)
Design High-Performing Architectures (24%)
Design Cost-Optimized Architectures (20%)

## Where the facts come from

- examGuide: https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03.html
- sampleQuestions: https://pages.awscloud.com/rs/112-TZM-766/images/Official%20Practice%20Question%20Set.pdf
- practiceExam: https://skillbuilder.aws/category/exam-prep/solutions-architect-associate-SAA-C03

Write questions that fit the blueprint above. If a question needs a fact the blueprint
does not cover, it does not belong in this bank.

## The lessons, and where the questions go

Put every question into one of these lessons using its source key in "k". Spread the
questions across the lessons in proportion to how much of the syllabus each one covers,
and give every lesson at least one.

- SAA-C03-d1s1 — Design secure access to AWS resources   (domain: Design Secure Architectures (30%); 25 questions already)
- SAA-C03-d1s2 — Design secure workloads and applications   (domain: Design Secure Architectures (30%); 15 questions already)
- SAA-C03-d1s3 — Determine appropriate data security controls   (domain: Design Secure Architectures (30%); 19 questions already)
- SAA-C03-d2s1 — Design scalable and loosely coupled architectures   (domain: Design Resilient Architectures (26%); 21 questions already)
- SAA-C03-d2s2 — Design highly available and/or fault-tolerant architectures   (domain: Design Resilient Architectures (26%); 22 questions already)
- SAA-C03-d3s1 — Determine high-performing and/or scalable storage solutions   (domain: Design High-Performing Architectures (24%); 21 questions already)
- SAA-C03-d3s2 — Design high-performing and elastic compute solutions   (domain: Design High-Performing Architectures (24%); 20 questions already)
- SAA-C03-d3s3 — Determine high-performing database solutions   (domain: Design High-Performing Architectures (24%); 19 questions already)
- SAA-C03-d3s4 — Determine high-performing and/or scalable network architectures   (domain: Design High-Performing Architectures (24%); 19 questions already)
- SAA-C03-d3s5 — Determine high-performing data ingestion and transformation solutions   (domain: Design High-Performing Architectures (24%); 21 questions already)
- SAA-C03-d4s1 — Design cost-optimized storage solutions   (domain: Design Cost-Optimized Architectures (20%); 21 questions already)
- SAA-C03-d4s2 — Design cost-optimized compute solutions   (domain: Design Cost-Optimized Architectures (20%); 21 questions already)
- SAA-C03-d4s3 — Design cost-optimized database solutions   (domain: Design Cost-Optimized Architectures (20%); 21 questions already)
- SAA-C03-d4s4 — Design cost-optimized network architectures   (domain: Design Cost-Optimized Architectures (20%); 20 questions already)

## The questions already in the bank

Do not write these again. They are cut short so you can see the angle each one takes.

- SAA-C03-d1s1: A logistics company runs an EC2 instance in a VPC that must read objects from an S3 bucket in the same account
- SAA-C03-d1s1: A retail group has a strict security requirement: one AWS account principal must be reserved for first-day set
- SAA-C03-d1s1: A healthcare provider has a requirement to federate its corporate identity provider to AWS so that staff sign 
- SAA-C03-d1s1: A media company runs several AWS accounts inside AWS Organizations and wants to cap the permissions available 
- SAA-C03-d1s1: A law firm must let a partner firm's auditors read objects in an S3 bucket that the firm owns, and the auditor
- SAA-C03-d1s1: A platform team has a requirement for short-lived credentials so a workload in one account can assume an IAM r
- SAA-C03-d1s1: A payments company wants the billing team in one account to reach a reporting bucket that sits in another acco
- SAA-C03-d1s1: An engineering team signs in to the AWS Management Console every day, and the security team wants to limit the
- SAA-C03-d1s1: An organisation running 50 AWS accounts wants employees to sign in once and reach the accounts they are entitl
- SAA-C03-d1s1: A bank's security team is worried about credential phishing, where a proxy site relays what a user types to a 
- SAA-C03-d1s1: A security team wants a hard ceiling on what an IAM user or role can ever hold, even when a broad identity pol
- SAA-C03-d1s1: Before an IAM policy reaches production, a platform team wants to check it for syntax mistakes, over-broad per
- SAA-C03-d1s1: A growing company wants new AWS accounts to appear automatically with a baseline set of security guardrails an
- SAA-C03-d1s1: An S3 bucket policy already grants read access to an IAM role in a partner account, yet the role still gets an
- SAA-C03-d1s1: A developer is building a serverless order service that calls Amazon DynamoDB, and the requirement is that no 
- SAA-C03-d1s1: A security team runs a sweep across the AWS estate and wants to find every resource that is reachable from out
- SAA-C03-d1s1: A developer needs one application component to read uploaded files from a single prefix of an S3 bucket and no
- SAA-C03-d1s1: AWS Directory Service offers Managed Microsoft AD as an LDAP-compatible directory that fits a hybrid setup whe
- SAA-C03-d1s1: A security engineer wants to allow API calls from the corporate office network only, using a condition on the 
- SAA-C03-d1s1: A security team is reviewing how access keys are managed across production accounts and wants to reduce the ri
- SAA-C03-d1s1: A Lambda function currently reads and writes S3 using long-term access keys stored in its configuration. The s
- SAA-C03-d1s1: Cross-account reads of a shared S3 bucket work today between Account A and Account B, and a change to Account 
- SAA-C03-d1s1: An organisational unit carries a service control policy that denies s3:DeleteObject, while an IAM policy in on
- SAA-C03-d1s1: A security lead must ensure that no principal in a set of accounts can take an action that its own policy allo
- SAA-C03-d1s1: An auditor finds that a role in one account can assume a role in another account, which quietly widens its rea
- SAA-C03-d1s2: A solutions architect is protecting a three-tier web application and needs to decide where each network contro
- SAA-C03-d1s2: A public-facing web application is being targeted with SQL injection payloads in the request parameters. The s
- SAA-C03-d1s2: A platform team is choosing the baseline DDoS protection for a new public API and wants to know what is includ
- SAA-C03-d1s2: AWS Secrets Manager rotates secrets on a schedule without any custom code, which is what the requirement asks 
- SAA-C03-d1s2: A company is placing its web servers in a public subnet so that customers can reach them over the internet, an
- SAA-C03-d1s2: Instances in a private subnet need to download operating system updates from the internet, but they must not a
- SAA-C03-d1s2: A retailer has to demonstrate that personally identifiable information in its S3 buckets is discovered and pro
- SAA-C03-d1s2: A consumer application needs end users to sign up, sign in and then sign in with a social provider, and the de
- SAA-C03-d1s2: A company needs a dedicated private network connection from its on-premises data centre to AWS, and it needs c
- SAA-C03-d1s2: A developer reviews a web application and must decide which threat is addressed by parameterised queries and s
- SAA-C03-d1s2: An engineer has added an inbound rule to a network ACL and the request reaches the instance, but the response 
- SAA-C03-d1s2: A company runs web applications in twenty AWS accounts and its security team wants one place to define and rol
- SAA-C03-d1s2: A company runs a three-tier application and needs to limit what happens if the web tier is compromised, so tha
- SAA-C03-d1s2: A network engineer is choosing how the corporate data centre will reach AWS for a workload where jitter and la
- SAA-C03-d1s2: A company keeps its applications in private subnets and must reach a SaaS platform it does not own, with that 
- SAA-C03-d1s3: A company must encrypt data at rest, keep an audit trail of every use of the key, and have the key material ro
- SAA-C03-d1s3: A regulated workload needs a hardware security module that is physically dedicated to it, validated to FIPS 14
- SAA-C03-d1s3: A records retention policy requires that objects in a bucket cannot be deleted or overwritten for a fixed peri
- SAA-C03-d1s3: A regulatory requirement states that objects must be held for seven years and that nobody in the account, incl
- SAA-C03-d1s3: A company serves its web application through an Application Load Balancer and CloudFront, and the certificates
- SAA-C03-d1s3: A company must keep a copy of its objects in another AWS Region so that it can recover from a regional failure
- SAA-C03-d1s3: A bucket policy must allow reads only from requests that originate inside the corporate network, and the team 
- SAA-C03-d1s3: A regulated workload must encrypt its data with keys the company controls, and the compliance team wants an au
- SAA-C03-d1s3: A platform team uses customer managed keys in AWS KMS and wants to know how rotation behaves, including for ke
- SAA-C03-d1s3: A group of companies stores data in S3 buckets spread across several AWS accounts, and the compliance team mus
- SAA-C03-d1s3: A workload must reach Amazon S3 while the traffic stays on the AWS backbone, and the team wants to attach a po
- SAA-C03-d1s3: A hospital stores patient records in Amazon S3 and must meet the HIPAA requirements AWS documents for this wor
- SAA-C03-d1s3: A company keeps critical data in an AWS account and needs its backups to survive the compromise of that very a
- SAA-C03-d1s3: A security engineer must ensure that nobody can make a bucket public later, whether through an ACL or through 
- SAA-C03-d1s3: A key policy must let one specific IAM role use a customer managed key for decryption, while keeping every oth
- SAA-C03-d1s3: A company runs Amazon RDS, DynamoDB and EFS volumes across many accounts and wants one place to define which r
- SAA-C03-d1s3: A data owner has to keep the key material for its encrypted S3 objects entirely outside AWS, so that the servi
- SAA-C03-d1s3: A bucket must be encrypted, and the security team must be able to show which key was used for each object and 
- SAA-C03-d1s3: A company encrypts customer records with a customer managed KMS key, and a partner service must decrypt a few 
- SAA-C03-d2s1: A team is splitting a monolith into services and needs one component to hand work to another without either of
- SAA-C03-d2s1: A retailer's traffic triples for a few hours every weekend, and the team wants capacity to grow on its own in 
- SAA-C03-d2s1: An application keeps the signed-in user's session on the web server itself, and the team has been asked whethe
- SAA-C03-d2s1: A game studio is launching a real-time multiplayer server and needs load balancing at the TCP layer with as li
- SAA-C03-d2s1: A team wants to run its containerised application without managing any servers or cluster capacity, and it wan
- SAA-C03-d2s1: A payroll service has to run a single job that takes several hours and needs full control over the operating s
- SAA-C03-d2s1: An order service calls four other services in sequence, and any step may fail and has to be retried without th
- SAA-C03-d2s1: A reporting workload is slowing the primary database down, and the team wants those reads moved elsewhere with
- SAA-C03-d2s1: A reporting dashboard queries the same database tables over and over and the latency has become visible to use
- SAA-C03-d2s1: A media company serves the same set of images and video segments to users on every continent, and the latency 
- SAA-C03-d2s1: An architecture group is moving away from point-to-point calls between services and wants producers to publish
- SAA-C03-d2s1: A company wants a single place where events from its own services, third-party SaaS products and custom applic
- SAA-C03-d2s1: A team is converting a monolith into microservices and wants each service to be able to scale, deploy and fail
- SAA-C03-d2s1: A batch job processes overnight and has to run continuously for about two hours without being cut off partway 
- SAA-C03-d2s1: A payments platform must handle a very high event rate and still process every event for a given customer in t
- SAA-C03-d2s1: A team is exposing an internal REST API to partner applications and needs the platform to handle request throt
- SAA-C03-d2s1: A trading application needs sub-millisecond response times and persistent connections that survive a restart, 
- SAA-C03-d2s1: When the payment service slows down, the orders service stalls with it and customers see failures during the i
- SAA-C03-d2s1: A logistics platform processes telemetry from delivery vehicles at a high rate, and the events for one vehicle
- SAA-C03-d2s1: An order service slows whenever the payment service is unavailable, and the team wants the front end to keep a
- SAA-C03-d2s1: A media company sees a traffic spike every time a show is announced and wants the fleet to grow on its own wit
- SAA-C03-d2s2: A payments company cannot lose a transaction and cannot afford more than a couple of minutes of downtime, and 
- SAA-C03-d2s2: In a business continuity review the team is asked to state the acceptable data loss and the acceptable downtim
- SAA-C03-d2s2: A database must fail over automatically when a single Availability Zone is lost, with no data written in that 
- SAA-C03-d2s2: A global application runs in two Regions and the team has a requirement that DNS must move users to the health
- SAA-C03-d2s2: A serverless application scales out into hundreds of concurrent Lambda invocations, and the database is runnin
- SAA-C03-d2s2: An on-premises application cannot be changed or rebuilt, but the business wants it to survive a server failure
- SAA-C03-d2s2: A shared platform runs payment, inventory and notification workers on the same hosts, and a slow notification 
- SAA-C03-d2s2: A system must survive the loss of an entire Region with a recovery time under one hour, and the team wants the
- SAA-C03-d2s2: A request through a chain of microservices takes four seconds and the team cannot tell which service in the ch
- SAA-C03-d2s2: A platform team has instances that drift from the approved configuration over months of manual changes, and it
- SAA-C03-d2s2: An archive of legal documents must survive hardware loss with the durability AWS publishes for object storage.
- SAA-C03-d2s2: A service calls an AWS API in a loop and is now being throttled, so each retry is adding load and making the t
- SAA-C03-d2s2: A release introduces a change to the checkout flow, and the team wants evidence that it works before all custo
- SAA-C03-d2s2: A business has committed in writing to staying available if an Availability Zone in its Region goes down, and 
- SAA-C03-d2s2: A global application needs managed DNS that can health check its endpoints and move users between Regions, and
- SAA-C03-d2s2: A database must keep serving if its whole Region fails, and the business can accept losing a small amount of t
- SAA-C03-d2s2: A reliability review asks how long the platform takes to notice that something has failed, before any recovery
- SAA-C03-d2s2: A service must keep answering users when any one component fails, with no human stepping in to restore it afte
- SAA-C03-d2s2: An architect wants to review a design for single points of failure before it is built, using the guidance AWS 
- SAA-C03-d2s2: A shared file system has to keep serving if an Availability Zone fails, with the data written in that zone sti
- SAA-C03-d2s2: A database must keep serving if the Availability Zone it runs in is lost, and the team is choosing between the
- SAA-C03-d2s2: A public web application must keep serving if one Availability Zone fails, and the team wants requests sent on
- SAA-C03-d3s1: Several EC2 instances in different Availability Zones need to read and write the same set of files at the same
- SAA-C03-d3s1: A team is choosing block storage for a general-purpose application server and needs a baseline of 3000 IOPS at
- SAA-C03-d3s1: An archive of legal records must be kept for a decade and is looked at rarely, and the requirement allows hour
- SAA-C03-d3s1: A research group runs high performance computing jobs that need a shared file system with very low latency and
- SAA-C03-d3s1: A trading platform's database must sustain the highest IOPS the platform offers with strong durability, and th
- SAA-C03-d3s1: A client must upload a 40 GB object to S3 and the current single request is timing out on the corporate link. 
- SAA-C03-d3s1: A company with on-premises file servers wants to keep hot files locally for speed while the full data set sits
- SAA-C03-d3s1: A batch job needs a guaranteed rate of file throughput regardless of how much data happens to be stored in the
- SAA-C03-d3s1: A company must move several terabytes from on-premises file systems into S3 each night, and it wants the trans
- SAA-C03-d3s1: A team cannot predict how often its objects will be read, and it wants the storage class to sort itself out wi
- SAA-C03-d3s1: A company runs a line-of-business Windows application that needs shared SMB file shares with Active Directory 
- SAA-C03-d3s1: A database host's EBS volumes must be recoverable after a mistake, and the team wants the backup kept in S3 so
- SAA-C03-d3s1: A big data pipeline writes large sequential files to disk once and reads them in order, and the team needs a l
- SAA-C03-d3s1: A university wants to publish a large dataset in S3 for researchers who will download terabytes, and it does n
- SAA-C03-d3s1: A latency-sensitive service reads small files from a shared file system and the team wants the lowest response
- SAA-C03-d3s1: A company serves the same image and video assets to a global audience and wants them cached close to each visi
- SAA-C03-d3s1: A media player needs to fetch only the second half of a large object to resume playback, and it must not downl
- SAA-C03-d3s1: A transactional database needs consistently high IOPS and predictable low latency under a bursty write load, a
- SAA-C03-d3s1: A Linux application team wants a file system that grows on its own as more files are added, with no capacity p
- SAA-C03-d3s1: A media archive holds objects whose popularity the team cannot forecast, and it wants a storage class that dec
- SAA-C03-d3s1: A database needs consistent low-latency IOPS with high durability, while a test environment needs cheap boot s
- SAA-C03-d3s2: A web tier runs behind an Application Load Balancer and the team wants the fleet to grow and shrink automatica
- SAA-C03-d3s2: A nightly job takes about 45 minutes to run and must not be cut short when it starts, and it runs every evenin
- SAA-C03-d3s2: A team wants to run containers in AWS without managing any EC2 instances or the cluster capacity behind them a
- SAA-C03-d3s2: A team wants to scale a web tier behind an Application Load Balancer on a metric that reflects real demand rat
- SAA-C03-d3s2: A payments API built on Lambda must respond in milliseconds at all times, and the team cannot tolerate the sta
- SAA-C03-d3s2: A data team must run existing Spark and Hadoop jobs at scale without rebuilding them for a different framework
- SAA-C03-d3s2: A reporting service calls a downstream service synchronously and when that service slows, the reporting reques
- SAA-C03-d3s2: The P and G families include GPU accelerators, which is what machine learning training and some HPC work needs
- SAA-C03-d3s2: A Lambda function is CPU bound and the team is about to raise its memory setting to make it faster to run, and
- SAA-C03-d3s2: A retailer knows its traffic rises every weekday morning and falls again at lunchtime, and the team wants capa
- SAA-C03-d3s2: A company scales EC2 fleets, an ECS service and a DynamoDB table, and the team wants one interface and one set
- SAA-C03-d3s2: A trading platform must hold 10,000 concurrent connections with consistent low latency, and the team wants pre
- SAA-C03-d3s2: A team wants to add capacity at 70 percent CPU and remove it again at 30 percent, with a different action at e
- SAA-C03-d3s2: A queue has 100,000 messages waiting and processing is slower than the rate they arrive, so the backlog is gro
- SAA-C03-d3s2: Amazon ECS is the container orchestration service: it places containers across EC2 instances or Fargate, and h
- SAA-C03-d3s2: Uploads into an S3 bucket must be processed in the background, and the team wants the processing to start on i
- SAA-C03-d3s2: A team runs a batch workload that can be stopped and restarted without losing work, and it wants the deepest d
- SAA-C03-d3s2: A service must absorb a tenfold traffic spike within seconds of it starting, without any capacity being pre-pr
- SAA-C03-d3s2: A streaming company runs containerised video-transcoding jobs in unpredictable bursts after each broadcast, an
- SAA-C03-d3s2: A workload runs short jobs that can be stopped and restarted, and the team wants to cut its compute bill witho
- SAA-C03-d3s3: A social platform stores user profiles and activity feeds that must be read and written at massive scale with 
- SAA-C03-d3s3: A transactional database must fail over automatically when its Availability Zone is lost, with the data writte
- SAA-C03-d3s3: A product catalogue page reads the same rows on every request and the response time has become the complaint f
- SAA-C03-d3s3: A company runs a standard MySQL application and wants to move it to a relational database that stays MySQL com
- SAA-C03-d3s3: Hundreds of Lambda invocations run at once and each one opens its own database connection, so the database has
- SAA-C03-d3s3: A DynamoDB table is read far more often than it is written and the team wants microsecond reads without changi
- SAA-C03-d3s3: A database has a load that swings from almost nothing to heavy in unpredictable bursts, and the team wants cap
- SAA-C03-d3s3: A company must move an Oracle database to PostgreSQL, which changes the schema as well as the data, and the mi
- SAA-C03-d3s3: A reporting service puts heavy read traffic on the primary database and the team wants those reads moved away 
- SAA-C03-d3s3: A manufacturer collects sensor readings from thousands of devices and wants a database designed for that data,
- SAA-C03-d3s3: A product needs to find every customer connected to a given person through shared groups, and the joins for th
- SAA-C03-d3s3: A game shows a live leaderboard that updates on every score and has to respond in well under a second. Which d
- SAA-C03-d3s3: A serverless application opens too many database connections and the team needs the connection management fixe
- SAA-C03-d3s3: A team has an existing application written against MongoDB and wants a managed service with the same API and q
- SAA-C03-d3s3: A web application queries the database for the same reference data on every request and the load is costing mo
- SAA-C03-d3s3: A team is sizing a DynamoDB table and needs to know which units it will be billed for on reads and writes befo
- SAA-C03-d3s3: A relational application must serve users on several continents from a database close to them, while keeping o
- SAA-C03-d3s3: A team wants a relational database that scales in small increments as the load changes, rather than being resi
- SAA-C03-d3s3: A read-heavy service keeps hitting the database for data that rarely changes, and the team wants to cut that l
- SAA-C03-d3s4: A media business serves a large library of files to a worldwide audience and wants copies kept close to each v
- SAA-C03-d3s4: An online retailer has noticed that page load times are slow for shoppers outside North America, and it wants 
- SAA-C03-d3s4: A trading platform serves TCP clients that must reach the nearest AWS edge with the best possible connection, 
- SAA-C03-d3s4: A game service on EC2 needs TCP load balancing with ultra-low latency and a fixed set of IP addresses that cli
- SAA-C03-d3s4: A workload in a private subnet must reach an AWS service without its traffic leaving the AWS network, and the 
- SAA-C03-d3s4: A global application runs in three Regions and the team wants each user sent to the Region that answers fastes
- SAA-C03-d3s4: A company is planning a VPC that will grow over the next three years and the team wants the address plan to le
- SAA-C03-d3s4: A security team must insert a set of third-party virtual appliances, including a firewall and an intrusion det
- SAA-C03-d3s4: A global application must send each user to the closest Region that is also actually serving traffic, and a Re
- SAA-C03-d3s4: A service is moving to AWS and its clients are configured with a fixed pair of IP addresses, and the team need
- SAA-C03-d3s4: A company wants encrypted connectivity between its on-premises network and a VPC, and it needs it working with
- SAA-C03-d3s4: Applications inside a VPC need to resolve internal service names and also reach public names, and the team wan
- SAA-C03-d3s4: A finance group has noticed that the data transfer line on its bill is growing, and it suspects traffic is hop
- SAA-C03-d3s4: A security engineer has to filter traffic at the boundary of a subnet and needs both allow and deny rules, not
- SAA-C03-d3s4: A network team has to give hundreds of private subnets access to a long list of AWS services without sending a
- SAA-C03-d3s4: A company runs several microservices behind one address and wants requests sent to the right service depending
- SAA-C03-d3s4: A network team has to connect more than 100 VPCs and a set of on-premises locations, and a full mesh of connec
- SAA-C03-d3s4: A company must connect two VPCs that sit in different AWS Regions over private networking inside AWS, and the 
- SAA-C03-d3s4: Users on several continents need low latency to a static site, and the team wants the content cached near user
- SAA-C03-d3s5: A company stores its raw event files in S3 and analysts want to run ad hoc SQL over them without provisioning 
- SAA-C03-d3s5: A team must deliver a continuous stream of records into S3 and Redshift without writing any consumer code, and
- SAA-C03-d3s5: A data team wants to discover the structure of files in S3 automatically, catalogue them, and transform them o
- SAA-C03-d3s5: A team runs ad hoc queries over millions of small log records in S3 and the bill for scanned data is very larg
- SAA-C03-d3s5: A team must process a live stream of events and replay the same records later to rebuild a state that was lost
- SAA-C03-d3s5: A company already runs its event backbone on Apache Kafka and wants to move that estate to AWS without changin
- SAA-C03-d3s5: A research institute has petabytes of experimental data on tape in its building and needs it in S3 for analysi
- SAA-C03-d3s5: A company has built a data lake on S3 and now needs to control who may read which tables and columns, with tha
- SAA-C03-d3s5: A retailer wants to capture clickstream events as they happen and land them in S3 every few minutes without wr
- SAA-C03-d3s5: A company wants the business to see charts and dashboards built from the data in its warehouse, without the te
- SAA-C03-d3s5: A team must convert a daily CSV export into the columnar Parquet format before the analysts query it, and the 
- SAA-C03-d3s5: Partners need to push files into the company's S3 bucket over SFTP, and the team wants AWS to run the endpoint
- SAA-C03-d3s5: A trading platform produces tens of thousands of price updates a second and every one of them has to be proces
- SAA-C03-d3s5: A company must run large scale processing with the Spark and Hadoop frameworks on managed clusters, and the jo
- SAA-C03-d3s5: A team is hardening the path by which data enters its account and wants the endpoints private, the access cont
- SAA-C03-d3s5: A team has noticed that one shard in its Kinesis stream is always hot while the rest are idle, and throughput 
- SAA-C03-d3s5: A compliance officer has to know where personally identifiable information has ended up inside the data lake, 
- SAA-C03-d3s5: A pipeline currently writes CSV and the analysts have asked for Parquet so the queries scan less data. Which s
- SAA-C03-d3s5: A business unit wants dashboards built over its data with built-in machine learning insight and forecasting, a
- SAA-C03-d3s5: Thousands of devices send readings every second and the team needs to ingest, process, store and then query th
- SAA-C03-d3s5: Thousands of devices send events every second and a service must consume them in near real time to drive its d
- SAA-C03-d4s1: A group runs several AWS accounts and the finance team wants each team's spend separated out in the monthly bi
- SAA-C03-d4s1: The finance team wants the most detailed itemised billing data it can get, delivered to a bucket so its own re
- SAA-C03-d4s1: A team stores a mixed set of objects whose access pattern changes week to week, and it wants the bill to fall 
- SAA-C03-d4s1: A research group publishes a large dataset and wants outside users to pay for the bandwidth they consume rathe
- SAA-C03-d4s1: The storage team wants a general purpose block volume for application servers with a baseline of 3000 IOPS, an
- SAA-C03-d4s1: A finance team wants to be told automatically when a project's spend passes an agreed figure, so that someone 
- SAA-C03-d4s1: A team keeps a set of disks for data that is read a couple of times a year and must not be thrown away, and it
- SAA-C03-d4s1: A business unit wants its portion of the AWS bill separated out from the rest of the group, and the resources 
- SAA-C03-d4s1: A company wants its backup costs isolated from the production accounts and its backups protected from a compro
- SAA-C03-d4s1: A bucket holds objects that are written once and then not read for a month, and the team wants the storage bil
- SAA-C03-d4s1: A company with its own file servers wants to cut the cost of on-premises capacity while keeping the hot files 
- SAA-C03-d4s1: A finance review found that the NAT gateways are costing more than the S3 traffic itself, because the instance
- SAA-C03-d4s1: A service team must keep a 30 day recovery point objective for a workload whose data can be regenerated but mu
- SAA-C03-d4s1: A publisher must retain a large collection of titles that will be read a handful of times a year, and the stor
- SAA-C03-d4s1: A company backs up its on-premises volumes to S3 and the storage bill has become the issue, so it wants the ba
- SAA-C03-d4s1: A company stores ten terabytes of logs whose read frequency drops sharply after the first month and then again
- SAA-C03-d4s1: A monthly bill review finds EBS charges for volumes that nothing is attached to and that receive no IOPS, and 
- SAA-C03-d4s1: A group has twenty AWS accounts and the finance team wants one invoice, one set of negotiated rates and a clea
- SAA-C03-d4s1: A team holds data that is read often enough to justify an infrequent access class but is reproducible, and it 
- SAA-C03-d4s1: A team has decided that no one can predict the access pattern of its objects, and it wants the storage class t
- SAA-C03-d4s1: A team stores logs for a year, reads them occasionally, and wants the bill to fall without choosing storage cl
- SAA-C03-d4s2: A team runs work that can be interrupted and restarted without loss, and it wants the largest discount availab
- SAA-C03-d4s2: A company runs a predictable fleet every hour of every day and is prepared to commit for a year or more in exc
- SAA-C03-d4s2: A development team starts a large instance every morning and shuts it down every evening, and it wants the sta
- SAA-C03-d4s2: A company's traffic swings wildly through the day and it is paying for instances that sit idle at night. Which
- SAA-C03-d4s2: A cost review finds that the EC2 fleet is running several instance types far larger than the workloads need. W
- SAA-C03-d4s2: A team runs a low-traffic service most of the day with an occasional burst, and it wants the cheapest instance
- SAA-C03-d4s2: An Auto Scaling group must run on more than one instance type and mix Spot capacity with On-Demand so it can b
- SAA-C03-d4s2: A team has a queue of short jobs that arrive unpredictably and each takes only a second or two. Which compute 
- SAA-C03-d4s2: A test environment is used during office hours and must be available then, and the finance team wants to stop 
- SAA-C03-d4s2: A regulated organisation has a licence that must run on hardware dedicated to it, and the compliance team has 
- SAA-C03-d4s2: A media company wants to cut the load on its origin and shorten the time to first byte for viewers around the 
- SAA-C03-d4s2: A company's compute usage is steady and predictable every hour of the day, and the board has agreed to a three
- SAA-C03-d4s2: A batch workload can be interrupted and resumed from a checkpoint without losing an hour of work, and the team
- SAA-C03-d4s2: A review of the fleet finds instances running at a small fraction of their capacity and some that were never u
- SAA-C03-d4s2: A company wants the largest discount available on a fleet it is certain will run for three years, and it can p
- SAA-C03-d4s2: Two departments in the same organisation each have a VPC with the same subnet ranges, and one of them could us
- SAA-C03-d4s2: A team runs a containerised application that can tolerate being stopped and restarted, and it wants the cheape
- SAA-C03-d4s2: A retail workload has peaks at the same times every day and quiet hours in between, and the team wants to avoi
- SAA-C03-d4s2: Two Regions exchange a large volume of data every day and the transfer line on the bill has become significant
- SAA-C03-d4s2: A team runs short jobs whose deadlines are firm but which can be moved to a quieter hour if they are interrupt
- SAA-C03-d4s2: A workload runs steadily on two instance types for three years, and the team wants a lower unit rate in exchan
- SAA-C03-d4s3: A team has a relational workload whose load is unpredictable and it wants to pay only for the capacity in use 
- SAA-C03-d4s3: A DynamoDB table has traffic that arrives in unpredictable bursts, and the team cannot forecast enough to prov
- SAA-C03-d4s3: A database bill is dominated by the instance size, and the workload is read heavy with a small working set. Wh
- SAA-C03-d4s3: A product stores millions of key-value items and the request rate swings between a trickle and a flood with no
- SAA-C03-d4s3: A non-critical internal database must be recoverable after an error, but the team has a small budget and can a
- SAA-C03-d4s3: A database's read traffic has grown and the team wants to take the load off the primary without changing the p
- SAA-C03-d4s3: A company must move an Oracle schema onto PostgreSQL as part of a cost saving programme, and it wants an AWS m
- SAA-C03-d4s3: A company has petabytes of historical data that the analysts query in aggregates, and it wants a warehouse tha
- SAA-C03-d4s3: A database fleet runs at the same utilisation every hour and the team can commit to a term in exchange for a l
- SAA-C03-d4s3: A relational database's load follows a clear pattern, and the team is paying for the peak size around the cloc
- SAA-C03-d4s3: A manufacturer stores years of sensor readings and the cost of holding them is now larger than the value of th
- SAA-C03-d4s3: An operator needs to restore a database to the state it was in at ten past three this morning, and the require
- SAA-C03-d4s3: A company needs a relational database with low latency reads for users on several continents, and the cheapest
- SAA-C03-d4s3: A product must answer questions about connections between people and organisations, and the joins needed in a 
- SAA-C03-d4s3: A relational database's usage is flat for most of the day with a heavy period once a week, and the team wants 
- SAA-C03-d4s3: A team has an application written against MongoDB and wants the lowest total cost while keeping its document m
- SAA-C03-d4s3: A serverless application opens a new database connection for every invocation and the database's connection li
- SAA-C03-d4s3: A team is moving an on-premises Oracle database onto Aurora PostgreSQL and wants both the data and the schema 
- SAA-C03-d4s3: A service must handle millions of requests per second against a key-value store, and it cannot afford to size 
- SAA-C03-d4s3: A database has predictable read-heavy traffic and the primary instance is larger than it needs to be. Which pr
- SAA-C03-d4s3: A database runs at a steady load most of the day and then spikes during month-end processing, and the team wan
- SAA-C03-d4s4: A team has a low-traffic private subnet that only needs occasional outbound internet access, and it is not a p
- SAA-C03-d4s4: A finance review found that the NAT gateway data processing charges exceed the cost of the S3 traffic passing 
- SAA-C03-d4s4: A company moves very large volumes of data between its on-premises network and AWS every month, and it wants t
- SAA-C03-d4s4: A network team must connect more than ten VPCs and the number of connections has become unmanageable, so they 
- SAA-C03-d4s4: A finance team has found that the data transfer line on its bill is growing and it suspects traffic is crossin
- SAA-C03-d4s4: A company serves the same global content to visitors everywhere and the origin is struggling with the load and
- SAA-C03-d4s4: A team has private subnets in three Availability Zones and must weigh the cost of NAT gateways against the ava
- SAA-C03-d4s4: A public API is swamped by a burst of traffic and the team cannot afford to size the backend for the peak. Whi
- SAA-C03-d4s4: A company wants to connect its on-premises network to a VPC, and the budget will not stretch to a physical cir
- SAA-C03-d4s4: A company runs network resources across several accounts and the finance team wants to see what each team is s
- SAA-C03-d4s4: A media site serves the same images to a worldwide audience and the team is paying both for origin capacity an
- SAA-C03-d4s4: A company needs a managed connection from its on-premises network into AWS that keeps working if one of the tw
- SAA-C03-d4s4: Two Regions exchange a large volume of data and the inter-Region transfer charge has become a significant line
- SAA-C03-d4s4: A company wants its EC2 instances to reach S3 without paying data transfer charges for that path, and the inst
- SAA-C03-d4s4: A company's public service needs managed DNS that can route users between Regions, and it wants that to cost l
- SAA-C03-d4s4: A network team must support more than 100 VPCs and keep the management effort down, and the connections are sp
- SAA-C03-d4s4: Target tracking in an Auto Scaling group adjusts capacity to the demand, and CloudFront serves the cached cont
- SAA-C03-d4s4: A company has several VPCs and one on-premises network, and it wants to reach them all without paying for a se
- SAA-C03-d4s4: A cost review wants to find network resources that are provisioned but barely used, and it wants the guidance 
- SAA-C03-d4s4: A company wants to publish a static website for a global audience at the lowest possible running cost, and the

## What to hand back

The JSON object, exactly as specified above, with 15 questions in
it. Nothing else except the two short lines of self-check at the end.
