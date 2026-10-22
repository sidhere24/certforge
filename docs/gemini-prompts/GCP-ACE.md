# GCP-ACE — Associate Cloud Engineer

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

- **Exam code:** GCP-ACE
- **Course slug:** gcp-associate-cloud-engineer
- **Examining body:** Google Cloud
- **The bank has 168 questions. The floor is 300, so it needs 132 more — this round should bring 40.**

## The published blueprint

Setting up a cloud solution environment (~20%)
Planning and implementing a cloud solution (~30%)
Ensuring the successful operation of a cloud solution (~30%)
Configuring access and security (~20%)

## Where the facts come from

- examGuide: https://services.google.com/fh/files/misc/associate_cloud_engineer_exam_guide_english.pdf
- sampleQuestions: https://docs.google.com/forms/d/e/1FAIpQLSfexWKtXT2OSFJ-obA4iT3GmzgiOCGvjrT9OfxilWC1yPtmfQ/viewform
- certificationPage: https://cloud.google.com/certification/cloud-engineer

Write questions that fit the blueprint above. If a question needs a fact the blueprint
does not cover, it does not belong in this bank.

## The lessons, and where the questions go

Put every question into one of these lessons using its source key in "k". Spread the
questions across the lessons in proportion to how much of the syllabus each one covers,
and give every lesson at least one.

- GCP-ACE-d1s1 — 1.1 Setting up cloud projects and accounts   (domain: Domain 1: Setting up a cloud solution environment; 14 questions already)
- GCP-ACE-d1s2 — 1.2 Managing billing configuration   (domain: Domain 1: Setting up a cloud solution environment; 14 questions already)
- GCP-ACE-d2s1 — 2.1 Planning and implementing compute resources   (domain: Domain 2: Planning and implementing a cloud solution; 14 questions already)
- GCP-ACE-d2s2 — 2.2 Planning and implementing storage and data solutions   (domain: Domain 2: Planning and implementing a cloud solution; 14 questions already)
- GCP-ACE-d2s3 — 2.3 Planning and implementing networking resources   (domain: Domain 2: Planning and implementing a cloud solution; 14 questions already)
- GCP-ACE-d2s4 — 2.4 Planning and implementing resources using tooling   (domain: Domain 2: Planning and implementing a cloud solution; 14 questions already)
- GCP-ACE-d3s1 — 3.1 Managing compute resources   (domain: Domain 3: Ensuring the successful operation of a cloud solution; 14 questions already)
- GCP-ACE-d3s2 — 3.2 Managing storage and data solutions   (domain: Domain 3: Ensuring the successful operation of a cloud solution; 14 questions already)
- GCP-ACE-d3s3 — 3.3 Managing networking resources   (domain: Domain 3: Ensuring the successful operation of a cloud solution; 14 questions already)
- GCP-ACE-d3s4 — 3.4 Monitoring and logging   (domain: Domain 3: Ensuring the successful operation of a cloud solution; 14 questions already)
- GCP-ACE-d4s1 — 4.1 Managing IAM   (domain: Domain 4: Configuring access and security; 14 questions already)
- GCP-ACE-d4s2 — 4.2 Managing service accounts   (domain: Domain 4: Configuring access and security; 14 questions already)

## The questions already in the bank

Do not write these again. They are cut short so you can see the angle each one takes.

- GCP-ACE-d1s1: Your platform team is consolidating thirty projects into one managed hierarchy so that budgets, policies, and 
- GCP-ACE-d1s1: Your automation scripts create projects with the gcloud CLI, and the platform team wants a convention of short
- GCP-ACE-d1s1: Your company runs Active Directory on premises, and the security team wants Google Cloud access issued from th
- GCP-ACE-d1s1: Your release pipeline calls the Cloud Run Admin API to roll out a new revision, and the very first request fai
- GCP-ACE-d1s1: A batch job is about to launch roughly four hundred Compute Engine instances in a single region, and the reque
- GCP-ACE-d1s1: An auditor needs a continuously refreshed record of every resource in the production project together with the
- GCP-ACE-d1s1: A partner organization wants its own contractors to reach a Cloud Storage bucket in your project using their c
- GCP-ACE-d1s1: Your security team wants to stop developers from attaching external IP addresses to virtual machines, and the 
- GCP-ACE-d1s1: A team wants to deploy a new accelerator-backed machine type into the region where your production workloads a
- GCP-ACE-d1s1: During an incident review you want to ask questions in plain language and get an analysis of the resources act
- GCP-ACE-d1s1: A company with no Cloud Identity tenant and no Google Workspace subscription still wants a single organization
- GCP-ACE-d1s1: You are standing up a new project for a team that needs metrics, logs, traces, and profiling available from th
- GCP-ACE-d1s1: Before consolidating projects under a new billing account, an administrator needs to know whether the move can
- GCP-ACE-d1s1: A support engineer is creating a project for a new customer and must hand the team a project ID that still wor
- GCP-ACE-d1s2: Your finance team is consolidating Google Cloud spend, and an administrator is weighing whether a project can 
- GCP-ACE-d1s2: Your enterprise customer pays by invoice on negotiated terms rather than by card, and the finance team wants t
- GCP-ACE-d1s2: A new administrator is joining the finance team and needs to manage a billing account, including linking proje
- GCP-ACE-d1s2: A project has a budget of five thousand dollars for the quarter, and finance wants to be warned the moment spe
- GCP-ACE-d1s2: Finance wants cost controls that actually stop the meter, not just warn about it, and the plan is to switch bi
- GCP-ACE-d1s2: The analytics team wants to join Google Cloud spend against ticket and revenue data in SQL every morning. What
- GCP-ACE-d1s2: A finance analyst needs a breakdown of where the money went last month, sliced by project, service, and SKU, a
- GCP-ACE-d1s2: A pilot project has finished and the sponsor wants the spend stopped and the account closed. An administrator 
- GCP-ACE-d1s2: A department head needs to see exactly what each project in the shared billing account has cost this quarter, 
- GCP-ACE-d1s2: Your company is consolidating spend under one negotiated billing account, and the administrator must move a pr
- GCP-ACE-d1s2: A project owner wants a budget to warn the team before the month-end invoice lands, and they are choosing the 
- GCP-ACE-d1s2: A project you have just created is not appearing on the finance team's invoice, and the administrator needs to
- GCP-ACE-d1s2: Your data platform team wants the Google Cloud bill in the same warehouse as every other business dataset, wit
- GCP-ACE-d1s2: A finance team wants one email when any of twelve linked projects nears its monthly limit, and it wants a proj
- GCP-ACE-d2s1: Your team is moving a stateless HTTP API off a hand-managed group of virtual machines, and the business wants 
- GCP-ACE-d2s1: Your team's database VM must keep running through the failure of a single zone in its region, and the block st
- GCP-ACE-d2s1: Your security policy says engineers must authenticate to virtual machines through their Google identity, with 
- GCP-ACE-d2s1: A data science team needs hundreds of instances for overnight batch work that can be interrupted and reschedul
- GCP-ACE-d2s1: Your platform team is standardising on Kubernetes for the whole container estate, and the engineers need one c
- GCP-ACE-d2s1: Your team runs a fleet of identical web servers behind a load balancer and wants the fleet to grow and shrink 
- GCP-ACE-d2s1: Your developers want to deploy Kubernetes manifests without learning how to size, patch, or scale node pools, 
- GCP-ACE-d2s1: Every time a marketing team uploads a file to a Cloud Storage bucket, a small service has to resize the image 
- GCP-ACE-d2s1: A memory-hungry analytics instance keeps running well below the limits of the nearest predefined shape, and th
- GCP-ACE-d2s1: Your fleet of virtual machines is drifting, and security wants operating system patches applied on a schedule 
- GCP-ACE-d2s1: A research group is training a large model that needs hardware built for parallel matrix work rather than gene
- GCP-ACE-d2s1: Your platform team wants one subscription point that receives events from many Google Cloud services and forwa
- GCP-ACE-d2s1: A high-throughput database on Compute Engine needs block storage that can be resized, reconfigured, and tuned 
- GCP-ACE-d2s1: A retailer's web front end is stateless, has to keep serving if one zone in the region fails, and should grow 
- GCP-ACE-d2s2: The analytics team wants to run SQL over petabytes of clickstream data without provisioning a cluster or manag
- GCP-ACE-d2s2: A regulator requires your organisation to keep audit evidence for seven years, but nobody ever reads it after 
- GCP-ACE-d2s2: Your payments service must serve reads and writes from one logical database across several continents, with st
- GCP-ACE-d2s2: A petabyte of on-premises backup data has to reach Cloud Storage next month, and a terabyte currently sits in 
- GCP-ACE-d2s2: Your storefront reads the same product catalogue on every page load, and the database round trip is the slowes
- GCP-ACE-d2s2: Your mobile app keeps working on a train with no signal, then syncs its records when the connection returns, a
- GCP-ACE-d2s2: Your genomics pipeline passes large intermediate files between processing steps that expect a POSIX file syste
- GCP-ACE-d2s2: Your nightly job writes a full export of orders, and the support team opens it maybe once a month when a custo
- GCP-ACE-d2s2: Your archive bucket serves users in Europe, Asia, and North America, and the availability policy requires the 
- GCP-ACE-d2s2: Your team has an existing application that speaks the PostgreSQL wire protocol, and the release schedule says 
- GCP-ACE-d2s2: Your telemetry pipeline ingests billions of rows a day keyed by device and timestamp, and the queries are alwa
- GCP-ACE-d2s2: Your bucket holds transient build artefacts that nobody reads after a month, and the finance team wants the ob
- GCP-ACE-d2s2: A team migrating an enterprise PostgreSQL estate wants an alternative that stays compatible with its extension
- GCP-ACE-d2s2: An analytics team keeps raw uploads in a bucket and wants older files moved to a cheaper class on their own, w
- GCP-ACE-d2s3: A developer sandbox needs a VPC with a subnet in every region so the team can deploy without thinking about to
- GCP-ACE-d2s3: A security team wants the network defined and inspected once in a host project, while six application projects
- GCP-ACE-d2s3: Your data centre moves 80 terabytes a day into Google Cloud and the VPN tunnel is saturated, and the business 
- GCP-ACE-d2s3: Your compute instances sit in a private subnet with no external IP addresses, and the build agents need to dow
- GCP-ACE-d2s3: Your public web application is served from instances in two continents, and users expect every request to reac
- GCP-ACE-d2s3: Your team has two tiers of workloads: a public website that must stay responsive for users across the world, a
- GCP-ACE-d2s3: Your network team is writing firewall rules for a subnet and needs to allow HTTPS from one security group on o
- GCP-ACE-d2s3: Your organisation tags resources by environment and data classification, and the security team wants firewall 
- GCP-ACE-d2s3: Your production network has to use fixed subnets with address ranges agreed with the security team, because a 
- GCP-ACE-d2s3: Two teams in different projects need to reach each other's internal services over private IP addresses, with n
- GCP-ACE-d2s3: A game server fleet needs to accept TCP and UDP connections on a stable address, and the application speaks it
- GCP-ACE-d2s3: You are explaining the network design to a new engineer, and they need to understand which part of the VPC hol
- GCP-ACE-d2s3: Your application names its services with friendly host names such as orders.internal, and the team wants autho
- GCP-ACE-d2s3: A hospital's on-premises network must reach Google Cloud APIs without its traffic leaving the corporate WAN, a
- GCP-ACE-d2s4: Your platform team provisions every project, network, and bucket from a reviewed pipeline, and the compliance 
- GCP-ACE-d2s4: Your platform team runs Kubernetes and wants to manage Google Cloud projects, service accounts, and buckets as
- GCP-ACE-d2s4: Your release process packages a service with its templates and dependency versions, and the same artefact has 
- GCP-ACE-d2s4: Your organisation is standing up a landing zone and the platform team wants a reference design for an enterpri
- GCP-ACE-d2s4: A developer wants to stay in the terminal while prototyping against Gemini models, asking questions about thei
- GCP-ACE-d2s4: Your engineers work from a laptop and a terminal, and the team needs one command line interface that covers Go
- GCP-ACE-d2s4: Two engineers are about to change the production network configuration by hand, and the lead engineer wants th
- GCP-ACE-d2s4: An architect has to propose a new three-tier application on Google Cloud to a stakeholder group, and the desig
- GCP-ACE-d2s4: Your engineers are writing a deployment script by hand and keep misremembering the exact JSON for a Cloud Run 
- GCP-ACE-d2s4: Two engineers work on the same Terraform stack and both run an apply, and the team has decided that the record
- GCP-ACE-d2s4: Your developers spend their day in an IDE and a terminal, and the team wants completion, chat, and code genera
- GCP-ACE-d2s4: An engineer has finished writing a Terraform configuration and the plan looks right, and the change now has to
- GCP-ACE-d2s4: Your release team wants one artefact that describes an application and everything it needs, versioned once and
- GCP-ACE-d2s4: A platform team manages forty projects with Terraform and wants every environment built the same reviewed way,
- GCP-ACE-d3s1: A developer has to reach a debugging shell on a private instance that has no external IP address, and the secu
- GCP-ACE-d3s1: Before you upgrade the operating system on a database VM, the team wants a point-in-time copy of its disk that
- GCP-ACE-d3s1: Your team has moved from a self-managed registry to a managed one and wants a single place for container image
- GCP-ACE-d3s1: Your web service in GKE runs fine at ten replicas, but traffic doubles on Monday mornings and the pods are bei
- GCP-ACE-d3s1: Your team has released a new revision of a Cloud Run service and wants five percent of real traffic to go to i
- GCP-ACE-d3s1: Your GKE cluster runs the frontend and the batch jobs on different machine types, and the platform team wants 
- GCP-ACE-d3s1: A StatefulSet gives each pod a stable hostname and its own persistent volume, but the clients still need one a
- GCP-ACE-d3s1: Your pods request a fixed amount of CPU and memory, and some of them are over-requested while others are starv
- GCP-ACE-d3s1: Your engineers need a full development environment with an editor, build tools, and the right SDKs, identical 
- GCP-ACE-d3s1: The data science team wants a hosted notebook with the standard Python and ML libraries, connected to the ware
- GCP-ACE-d3s1: Your database instances are spread across forty Compute Engine VMs, and the compliance rule is that every disk
- GCP-ACE-d3s1: The platform team has moved the cluster to Autopilot so that nobody maintains node pools, and the application 
- GCP-ACE-d3s1: Your database pods each need their own disk, and when a pod is rescheduled onto another node it must come back
- GCP-ACE-d3s1: A development instance's guest operating system is frozen and the team wants it working again while keeping it
- GCP-ACE-d3s2: Your marketing site serves public images and confidential campaign plans from the same bucket, and the securit
- GCP-ACE-d3s2: A compliance rule says objects older than a year must move to the cheapest storage class and objects older tha
- GCP-ACE-d3s2: The support team needs to pull a customer's last hundred orders from Cloud SQL and run an aggregate over the s
- GCP-ACE-d3s2: A regulator requires your organisation to control the encryption key that protects the customer records, inclu
- GCP-ACE-d3s2: Your disaster recovery plan has to cover every database the company runs, and the team is checking which manag
- GCP-ACE-d3s2: A nightly Dataflow job and a scheduled BigQuery query are supposed to finish before the reporting meeting, and
- GCP-ACE-d3s2: A platform team now runs forty managed databases across Cloud SQL, AlloyDB, Spanner, and Bigtable, and the ope
- GCP-ACE-d3s2: The finance team has been asked to explain the storage line on the invoice, and the answer has to account for 
- GCP-ACE-d3s2: A partner portal has to show a customer their invoice PDF for a limited period, and the customer has no Google
- GCP-ACE-d3s2: Before a risky migration step on the production Cloud SQL instance, the change manager needs a restorable copy
- GCP-ACE-d3s2: A Spanner instance has been corrupted by a bad migration, and the business needs the database running again wi
- GCP-ACE-d3s2: A user overwrote a report in the bucket by accident, and the compliance rule says every previous generation of
- GCP-ACE-d3s2: Your organisation has to satisfy an auditor who wants proof that only the key holders can decrypt the customer
- GCP-ACE-d3s2: A team keeps contract PDFs in Cloud Storage and has been asked to recover files that were deleted by mistake a
- GCP-ACE-d3s3: The network team needs more addresses in a subnet for a new rollout, and the runbook also asks whether the ran
- GCP-ACE-d3s3: Your team's load balancer needs an address that does not change when the backing group is resized, and a separ
- GCP-ACE-d3s3: A legacy appliance in the office has to be reachable from a subnet that is not physically connected to it, and
- GCP-ACE-d3s3: The platform team is registering a domain for a new service and needs to delegate a zone to Google Cloud so th
- GCP-ACE-d3s3: A batch of private instances has to pull container images and call a partner API, and the security policy says
- GCP-ACE-d3s3: Your on-premises network and the VPC both advertise their prefixes, and the two sides have to learn each other
- GCP-ACE-d3s3: A security review has found that a firewall rule allows port 22 from anywhere, and the organisation wants that
- GCP-ACE-d3s3: The security team applies a policy that should only affect the workloads tagged production, and they want that
- GCP-ACE-d3s3: A load balancer was decommissioned and its external address is still reserved so it can be reattached to the r
- GCP-ACE-d3s3: You are adding a route so that traffic for the legacy appliance goes to the right place, and the documentation
- GCP-ACE-d3s3: A colleague is writing the zone file for the new service and needs to point the public name at the address of 
- GCP-ACE-d3s3: The web tier is being rebuilt so that the instances sit in a private subnet with no public addresses, and the 
- GCP-ACE-d3s3: A new service is being deployed into a subnet that has run out of free addresses, and the team wants to add ca
- GCP-ACE-d3s3: Clients reach the web tier but not the application servers behind it, and the team must find where the packets
- GCP-ACE-d3s4: Your team has set up a monitoring dashboard and now wants to be told automatically when the order service star
- GCP-ACE-d3s4: Your application publishes its own business measurements, such as carts abandoned or the depth of the message 
- GCP-ACE-d3s4: An auditor wants to know who changed the IAM policy on the production project last Thursday and which of them 
- GCP-ACE-d3s4: The security team wants to know which principal read a specific customer record from Cloud Storage, and the pl
- GCP-ACE-d3s4: The compliance rule says operational logs have to be kept for seven years and made available to the data platf
- GCP-ACE-d3s4: Your project writes a very large number of entries every minute, and the team needs to keep a copy of them in 
- GCP-ACE-d3s4: A request that should take fifty milliseconds is taking two seconds, and the team needs to know which of the e
- GCP-ACE-d3s4: Your team runs a fleet of virtual machines that must report their CPU, memory, and disk usage as well as their
- GCP-ACE-d3s4: Your team already runs Prometheus and Grafana against Kubernetes, and the platform team wants to keep the same
- GCP-ACE-d3s4: A support engineer has a customer reporting that the checkout service is unreachable, and the first question i
- GCP-ACE-d3s4: A support engineer has to answer a question across six months of entries in the production log bucket, such as
- GCP-ACE-d3s4: The platform team has noticed that a third of the virtual machines in the project run with a machine shape far
- GCP-ACE-d3s4: Your team runs several applications across a handful of projects, and the support engineer wants one place tha
- GCP-ACE-d3s4: A payments API returns 500 errors intermittently and the on-call team must hear about it quickly, not at the n
- GCP-ACE-d4s1: A new platform engineer is being given access to a project, and the administrator is weighing a role that cove
- GCP-ACE-d4s1: Your organisation has a policy that developers in every project of a folder should never be able to delete a C
- GCP-ACE-d4s1: The security team reviews a request for a role that would let a contractor read a project's storage buckets an
- GCP-ACE-d4s1: The team wants to define a role that grants exactly the five permissions the support desk needs and no others,
- GCP-ACE-d4s1: A security engineer is reading an IAM policy in JSON and needs to understand the structure before changing it,
- GCP-ACE-d4s1: A project is being handed over to a colleague who will own it outright, including managing its IAM policy, its
- GCP-ACE-d4s1: The finance team needs to look at the resources in a project and the usage they produce, but nobody is allowed
- GCP-ACE-d4s1: An audit has found that service accounts in the organisation hold the Editor role on their own projects, and t
- GCP-ACE-d4s1: An engineer claims she can delete a bucket in another team's project, and the platform team needs to establish
- GCP-ACE-d4s1: The team has found a service whose predefined role would also let the finance team delete resources, and the b
- GCP-ACE-d4s1: An auditor asks which identity a nightly batch job used when it wrote to a bucket, and the answer turns out to
- GCP-ACE-d4s1: You are reading an access request and need to state precisely what is being granted and on which resource, bec
- GCP-ACE-d4s1: A new member of the platform team has to grant and revoke access on a project as part of the role, and the adm
- GCP-ACE-d4s1: A support team needs read access to a customer's project, and the same rights must cover every project inside 
- GCP-ACE-d4s2: Your organisation has a mix of service accounts: some it created and manages itself for its own workloads, and
- GCP-ACE-d4s2: The security team has found service accounts in your projects holding roles that let them change almost anythi
- GCP-ACE-d4s2: A virtual machine has to call Cloud Storage and BigQuery, and the platform team wants it to act as a specific 
- GCP-ACE-d4s2: A human support engineer has to run a job that acts as the production service identity, and the security team 
- GCP-ACE-d4s2: The security policy bans long-lived secrets in the pipeline, and the team still needs it to prove its identity
- GCP-ACE-d4s2: A pod in your GKE cluster has to write to a BigQuery dataset, and the security review has ruled out any servic
- GCP-ACE-d4s2: Your data platform runs the pipeline on a Kubernetes cluster in another cloud provider, and the security team 
- GCP-ACE-d4s2: A security review has found long-lived JSON key files for service accounts stored in a container image and in 
- GCP-ACE-d4s2: While reviewing a project, you find identities named after Google Cloud services, such as one that Cloud Datas
- GCP-ACE-d4s2: A deployment pipeline is allowed to act as the service account that writes to the release bucket, and the secu
- GCP-ACE-d4s2: The platform team must pick how the GKE workloads in the production cluster authenticate to Google Cloud APIs,
- GCP-ACE-d4s2: A virtual machine has to read a configuration secret and upload a nightly report, and the team wants the machi
- GCP-ACE-d4s2: Your platform scripts need to create a dedicated identity for the new settlement service, and the runbook says
- GCP-ACE-d4s2: A deployment pipeline writes to Cloud Storage from Compute Engine instances, and security wants no long-lived 

## What to hand back

The JSON object, exactly as specified above, with 40 questions in
it. Nothing else except the two short lines of self-check at the end.
