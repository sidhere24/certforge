# GCP-PCA — Professional Cloud Architect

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

- **Exam code:** GCP-PCA
- **Course slug:** gcp-pca
- **Examining body:** Google Cloud
- **The bank has 182 questions. The floor is 300, so it needs 118 more — this round should bring 40.**

## The published blueprint

Designing and planning a cloud solution architecture (~25%)
Managing and provisioning a cloud solution infrastructure (~17.5%)
Designing for security and compliance (~17.5%)
Analyzing and optimizing technical and business processes (~15%)
Managing implementation (~12.5%)
Ensuring solution and operations excellence (~12.5%)

## Where the facts come from

- examGuide: https://services.google.com/fh/files/misc/professional_cloud_architect_exam_guide_english.pdf
- sampleQuestions: https://docs.google.com/forms/d/e/1FAIpQLSf54f7FbtSJcXUY6-DUHfBG31jZ3pujgb8-a5io_9biJsNpqg/viewform
- certificationPage: https://cloud.google.com/certification/cloud-architect

Write questions that fit the blueprint above. If a question needs a fact the blueprint
does not cover, it does not belong in this bank.

## The lessons, and where the questions go

Put every question into one of these lessons using its source key in "k". Spread the
questions across the lessons in proportion to how much of the syllabus each one covers,
and give every lesson at least one.

- GCP-PCA-d1s1 — 1.1-1.2 Business and technical requirements   (domain: Domain 1: Designing and planning a cloud solution architecture (~25%); 15 questions already)
- GCP-PCA-d1s2 — 1.3 Designing network, storage, and compute resources   (domain: Domain 1: Designing and planning a cloud solution architecture (~25%); 14 questions already)
- GCP-PCA-d1s3 — 1.4-1.5 Migration plan and future improvements   (domain: Domain 1: Designing and planning a cloud solution architecture (~25%); 12 questions already)
- GCP-PCA-d2s1 — 2.1 Configuring network topologies   (domain: Domain 2: Managing and provisioning a cloud solution infrastructure (~17.5%); 14 questions already)
- GCP-PCA-d2s2 — 2.2-2.3 Storage and compute systems   (domain: Domain 2: Managing and provisioning a cloud solution infrastructure (~17.5%); 14 questions already)
- GCP-PCA-d2s3 — 2.4-2.5 Gemini Enterprise Agent Platform and prebuilt APIs   (domain: Domain 2: Managing and provisioning a cloud solution infrastructure (~17.5%); 13 questions already)
- GCP-PCA-d3s1 — 3.1 Designing for security   (domain: Domain 3: Designing for security and compliance (~17.5%); 14 questions already)
- GCP-PCA-d3s2 — 3.2 Designing for compliance   (domain: Domain 3: Designing for security and compliance (~17.5%); 14 questions already)
- GCP-PCA-d4s1 — 4.1 Analyzing and defining technical processes   (domain: Domain 4: Analyzing and optimizing technical and business processes (~15%); 14 questions already)
- GCP-PCA-d4s2 — 4.2 Analyzing and defining business processes   (domain: Domain 4: Analyzing and optimizing technical and business processes (~15%); 14 questions already)
- GCP-PCA-d5s1 — 5.1 Advising development and operations teams   (domain: Domain 5: Managing implementation (~12.5%); 14 questions already)
- GCP-PCA-d5s2 — 5.2 Interacting with Google Cloud programmatically   (domain: Domain 5: Managing implementation (~12.5%); 14 questions already)
- GCP-PCA-d6s1 — 6.1-6.6 Solution and operations excellence   (domain: Domain 6: Ensuring solution and operations excellence (~12.5%); 16 questions already)

## The questions already in the bank

Do not write these again. They are cut short so you can see the angle each one takes.

- GCP-PCA-d1s1: A retail organization is planning a Google Cloud solution and must document what the system must do and the qu
- GCP-PCA-d1s1: A company requires its primary database to recover within 15 minutes of an outage and be restored within one h
- GCP-PCA-d1s1: During a portfolio review, a team must decide whether to build, buy, modify, or retire a workload. Which facto
- GCP-PCA-d1s1: An architect is preparing a Google Cloud design and wants AI-powered assistance with architecture recommendati
- GCP-PCA-d1s1: A customer expects traffic to increase tenfold over two years and wants the design to absorb that growth witho
- GCP-PCA-d1s1: A cloud architect is reviewing the pillars of the Well-Architected Framework for a new platform. Which pillar 
- GCP-PCA-d1s1: A global application must serve interactive users across several continents with low response times. Which arc
- GCP-PCA-d1s1: During cloud solution planning, the business asks how the service should recover during a disruption and how q
- GCP-PCA-d1s1: Which metric best measures whether a cloud migration delivered value?
- GCP-PCA-d1s1: A company wants to lower initial hardware spending and align operating expense with actual technology consumpt
- GCP-PCA-d1s1: A retail application needs a relational database that Google Cloud operates and maintains, including automated
- GCP-PCA-d1s1: A healthcare organization must discover sensitive information stored in Google Cloud services and apply de-ide
- GCP-PCA-d1s1: A company must establish private network connectivity between VPC networks owned by separate business organiza
- GCP-PCA-d1s1: A development team needs one Google Cloud service to store, secure, and manage container images and language p
- GCP-PCA-d1s1: An architect is reviewing a multi-region design and wants the review to follow a documented method rather than
- GCP-PCA-d1s2: A company operates services in several Google Cloud projects and needs one team to administer shared VPC netwo
- GCP-PCA-d1s2: A web application runs on several Compute Engine instances that must read and write the same POSIX files. The 
- GCP-PCA-d1s2: A team must deploy stateless container images that handle irregular traffic and should incur no container comp
- GCP-PCA-d1s2: A data team must run a cost-sensitive batch job that can be stopped and resumed when VM capacity is constraine
- GCP-PCA-d1s2: An architect must connect a private service to a VPC while keeping application traffic off the public internet
- GCP-PCA-d1s2: A platform team must deploy an application to Kubernetes and retain direct control over node pools, machine ty
- GCP-PCA-d1s2: An application must retain images, backups, archives, and other unstructured objects in a scalable cloud store
- GCP-PCA-d1s2: A security team needs to define firewall rules consistently across an organization, its folders, and its proje
- GCP-PCA-d1s2: A web application generates repeated reads against hot data, and the team wants a managed caching service with
- GCP-PCA-d1s2: A multinational application needs a relational database whose data can span regions while preserving strong co
- GCP-PCA-d1s2: A cloud architect is selecting a database for a global application that must coordinate transactions across re
- GCP-PCA-d1s2: A security architect is implementing zero-trust access for a workforce application hosted on Google Cloud. The
- GCP-PCA-d1s2: A cloud architect needs dedicated, high-capacity connectivity from Google Cloud to services in another cloud p
- GCP-PCA-d1s2: A design must expose a global application through one address and place capacity in two regions so that a zona
- GCP-PCA-d1s3: A cloud architect is preparing a migration plan for a portfolio of on-premises workloads. Which Google Cloud t
- GCP-PCA-d1s3: A company plans to move licensed business applications from its data center to Google Cloud. During migration 
- GCP-PCA-d1s3: A team is preparing for a production cutover from an on-premises application to Google Cloud. Which activity s
- GCP-PCA-d1s3: A company wants its migrated architecture to benefit from new Google Cloud capabilities as the platform evolve
- GCP-PCA-d1s3: An architect is planning how a migrated application will connect to its identity provider, databases, and busi
- GCP-PCA-d1s3: A cloud team has completed an initial migration and now faces changing business needs. As the architecture own
- GCP-PCA-d1s3: A migration lead is preparing the technical plan for moving a production application from an existing environm
- GCP-PCA-d1s3: Before moving a data-intensive workload to Google Cloud, a network engineer must estimate transfer capacity an
- GCP-PCA-d1s3: An online application needs a NoSQL database for high-volume, low-latency access to large datasets. The team w
- GCP-PCA-d1s3: After deploying several microservices on Google Cloud, the operations team needs to follow requests across ser
- GCP-PCA-d1s3: A cloud architect is designing a hybrid network where workloads must reach Google APIs through private IP addr
- GCP-PCA-d1s3: A company must move four hundred applications off an on-premises data centre and needs to size the target esta
- GCP-PCA-d2s1: A retail architecture lead is designing hybrid connectivity for a company that must move large data sets betwe
- GCP-PCA-d2s1: A financial-platform architect needs two VPC networks in Google Cloud to exchange application traffic privatel
- GCP-PCA-d2s1: A security engineer is reviewing the public application tier of an online store. The team needs protection at 
- GCP-PCA-d2s1: An application team is deploying a public web service that must serve users from multiple Google Cloud regions
- GCP-PCA-d2s1: A healthcare IT team needs a practical connectivity path between its on-premises network and Google Cloud. The
- GCP-PCA-d2s1: A network administrator is connecting an on-premises network to a VPC and needs a Google Cloud component to ex
- GCP-PCA-d2s1: A cloud architect is designing VPC access for workloads that have no external IP addresses. The workloads must
- GCP-PCA-d2s1: An organization wants to centralize control of its VPC network resources while allowing several projects to us
- GCP-PCA-d2s1: A network team needs an internal DNS capability for private names used within its VPC. It wants a managed Goog
- GCP-PCA-d2s1: A security architect must protect data in transit on network connections between a VPC and an on-premises envi
- GCP-PCA-d2s1: A cloud architect is designing a web application that needs managed, low-latency caching for session data and 
- GCP-PCA-d2s1: A cloud architect needs one service to collect logs from Compute Engine instances, Cloud Run services, and oth
- GCP-PCA-d2s1: A cloud architect is selecting a managed DNS service for a public domain and must support DNSSEC to help prote
- GCP-PCA-d2s1: A retailer needs a hub-and-spoke network so that ten branch VPCs and one on-premises network reach the shared 
- GCP-PCA-d2s2: A cloud architect needs to reduce long-term object storage costs while keeping objects available under the com
- GCP-PCA-d2s2: A platform engineer needs to maintain the operating systems of several Compute Engine virtual machines with re
- GCP-PCA-d2s2: Which service backs up and restores Cloud SQL databases?
- GCP-PCA-d2s2: An application team must deploy a Kubernetes cluster without administering its control plane. Which Google Clo
- GCP-PCA-d2s2: A serverless application must run a small function whenever a supported Google Cloud event occurs, without pro
- GCP-PCA-d2s2: A cloud security lead is reviewing a Cloud Storage bucket that holds sensitive application exports. The bucket
- GCP-PCA-d2s2: A data team stores quarterly compliance archives that are read occasionally but must become available in milli
- GCP-PCA-d2s2: A security engineer needs virtual machines to detect modified boot components and prevent an untrusted boot ch
- GCP-PCA-d2s2: A platform team is standardizing where container images are stored before deployment to managed services. The 
- GCP-PCA-d2s2: Which backup strategy supports point-in-time recovery for databases?
- GCP-PCA-d2s2: An analytics team needs to run SQL queries over large datasets stored in Google Cloud without managing warehou
- GCP-PCA-d2s2: A site reliability engineer must collect and inspect Google Cloud metrics, then create an alerting policy that
- GCP-PCA-d2s2: A machine learning team wants to access foundation models through an API and build an application that uses Go
- GCP-PCA-d2s2: A media platform keeps petabyte-scale video and serves it to millions of viewers, and it also runs a bursty re
- GCP-PCA-d2s3: A data science team needs a managed way to build, run, and monitor ML workflows on Google Cloud. The architect
- GCP-PCA-d2s3: A machine learning architect is planning large-scale AI model training with TPUs on Google Cloud. The team nee
- GCP-PCA-d2s3: A customer support platform must transcribe recorded customer calls for search and compliance review. The arch
- GCP-PCA-d2s3: An enterprise team wants to integrate AI Agents into established business workflows so employees can complete 
- GCP-PCA-d2s3: An architect needs a vetted source of pre-trained Google models for an application. The team must find a model
- GCP-PCA-d2s3: A support team must extract printed text from uploaded invoices so the values can enter an internal workflow. 
- GCP-PCA-d2s3: A machine learning team is preparing source records for model training in Agent Platform. Which component shou
- GCP-PCA-d2s3: A product team is building a customer assistant that accepts chat messages, manages dialogue turns, and return
- GCP-PCA-d2s3: A knowledge team wants to improve how employees interact with source notes and reference materials through the
- GCP-PCA-d2s3: A generative AI application needs to retrieve relevant passages by comparing stored embedding vectors and rank
- GCP-PCA-d2s3: A retail platform needs to distribute order-created events among several independent services. Which Google Cl
- GCP-PCA-d2s3: A production application shows intermittent latency, and the operations team needs to identify where CPU time 
- GCP-PCA-d2s3: A developer team wants to prototype a generative AI application with managed tools for designing prompts, tuni
- GCP-PCA-d3s1: A security architect must reduce the risk of sensitive data leaving approved Google Cloud boundaries. Which Go
- GCP-PCA-d3s1: A data platform team must retain control of the encryption keys used to protect data stored across supported G
- GCP-PCA-d3s1: An engineering team wants users outside Google Cloud to reach Google Cloud APIs without distributing downloada
- GCP-PCA-d3s1: A company wants employees and partners to reach internal web applications only when access policies based on i
- GCP-PCA-d3s1: A generative AI team must reduce prompt-injection risks and sensitive-data disclosures in model interactions. 
- GCP-PCA-d3s1: A security architect is reviewing an AI workload that processes customer records. Which Google Cloud feature s
- GCP-PCA-d3s1: A company needs to reduce the risk of privilege misuse while maintaining accountability. Which IAM practice sh
- GCP-PCA-d3s1: An application needs to retrieve credentials such as API keys and database passwords from Google Cloud. Which 
- GCP-PCA-d3s1: A regulated organization must prevent selected cloud resources from being created in regions that violate its 
- GCP-PCA-d3s1: A platform team wants to prevent unapproved container images from running in a Google Kubernetes Engine cluste
- GCP-PCA-d3s1: A retail analytics team needs to replicate operational changes into its analytics pipeline as they occur. Whic
- GCP-PCA-d3s1: A web application team is diagnosing recurring failures across its deployed service and needs one Google Cloud
- GCP-PCA-d3s1: A machine learning team must maintain trained model versions, associated metadata, and an organized catalog th
- GCP-PCA-d3s1: A security architect must let a support team read customer records in one project without opening that project
- GCP-PCA-d3s2: A multinational retailer is preparing a Google Cloud deployment for records collected in several countries. Le
- GCP-PCA-d3s2: A healthcare organization is designing a Google Cloud workload for regulated patient records. The compliance t
- GCP-PCA-d3s2: A payments team is mapping data used by a Google Cloud payment service to compliance obligations. The architec
- GCP-PCA-d3s2: An internal auditor reviews a Google Cloud project that stores customer support records. The auditor needs evi
- GCP-PCA-d3s2: A cloud service provider is preparing evidence for customers that evaluate the security controls protecting it
- GCP-PCA-d3s2: An organization operates a child-directed website that collects account details from users under 13. During a 
- GCP-PCA-d3s2: A healthcare provider stores patient visit notes, billing records, and other protected health information. The
- GCP-PCA-d3s2: During a cloud migration, an architect must identify where personally identifiable information is stored acros
- GCP-PCA-d3s2: Which practice supports audit readiness for compliance?
- GCP-PCA-d3s2: A customer's compliance team requires assurance that its information remains under its control, including deci
- GCP-PCA-d3s2: A compliance team needs to consolidate records from several business systems before publishing them to a gover
- GCP-PCA-d3s2: A product team is deploying a stateless HTTP service built from a container image. To meet demand, the platfor
- GCP-PCA-d3s2: After training a fraud-detection model, an application must send prediction requests over HTTPS and receive ne
- GCP-PCA-d3s2: A bank must show its regulator which Google Cloud controls meet a named industry standard, and needs the audit
- GCP-PCA-d4s1: A cloud engineering team must standardize how application changes move from source code to production. The tea
- GCP-PCA-d4s1: A Google Cloud application team needs a managed service to execute build steps in its continuous integration a
- GCP-PCA-d4s1: A platform team wants to define and manage Google Cloud infrastructure through version-controlled configuratio
- GCP-PCA-d4s1: After a production incident is stabilized, a response team must determine what initiated the failure and which
- GCP-PCA-d4s1: A cloud operations team is preparing a change to compute networking and identity resources. The change must be
- GCP-PCA-d4s1: A cloud platform team must let developers provision approved services while preserving governance and consiste
- GCP-PCA-d4s1: During a cloud migration, an architect must define how quickly services should be restored and how much data l
- GCP-PCA-d4s1: A product team must release a revised application without disrupting users who depend on it. Which deployment 
- GCP-PCA-d4s1: An operations team is reviewing how it identifies, coordinates, and resolves production incidents. After an al
- GCP-PCA-d4s1: Before releasing a cloud application, a development team must determine whether the delivered functionality sa
- GCP-PCA-d4s1: As a data platform engineer, you need a managed service to orchestrate both scheduled batch workflows and cont
- GCP-PCA-d4s1: A development team must deploy containerized applications to a managed Kubernetes environment without operatin
- GCP-PCA-d4s1: A machine learning team has collected images that require labels before they can be used as training data. The
- GCP-PCA-d4s1: A delivery organisation wants to raise the frequency of safe releases and wants the capabilities Google names 
- GCP-PCA-d4s2: A cloud program sponsor is preparing a transformation roadmap and must ensure that engineering, finance, secur
- GCP-PCA-d4s2: During a cloud migration, a team has introduced new platform services, but adoption is uneven and some operati
- GCP-PCA-d4s2: Before a migration begins, the operations lead must identify whether the current team can configure, operate, 
- GCP-PCA-d4s2: An architecture group must select between two viable cloud designs that differ in cost, operational effort, re
- GCP-PCA-d4s2: After a cloud solution is live, the account team wants usage insights, adoption support, and feedback to produ
- GCP-PCA-d4s2: A cloud architect is reviewing a monthly environment whose instance capacity exceeds workload demand. The team
- GCP-PCA-d4s2: A finance team is comparing two cloud proposals for a new application. One requires substantial server and sof
- GCP-PCA-d4s2: A regional outage has interrupted a customer-facing application, and the operations team needs a documented ap
- GCP-PCA-d4s2: A cloud program is under pressure to demonstrate that cost optimization improved efficiency, not merely that i
- GCP-PCA-d4s2: A company has cloud engineers and business stakeholders working across locations and time zones. They need a d
- GCP-PCA-d4s2: A media company is planning a pipeline that must ingest live event data, validate records, and produce analyti
- GCP-PCA-d4s2: A solution architect is designing a workload that needs dedicated virtual machines with nonstandard CPU and me
- GCP-PCA-d4s2: A records team must retain regulatory documents for seven years, access them only for occasional audits, and m
- GCP-PCA-d4s2: A business analyst must choose between three candidate designs, and the decision has to be defensible to the b
- GCP-PCA-d5s1: A retail team is consolidating several application APIs and needs a Google Cloud service for centralized gatew
- GCP-PCA-d5s1: A development team must choose a test level that checks a single function independently before combining it wi
- GCP-PCA-d5s1: After separate modules pass their own checks, a software team needs to verify that they exchange data and beha
- GCP-PCA-d5s1: An operations team wants AI-powered assistance while working with Google Cloud, including guidance relevant to
- GCP-PCA-d5s1: A company wants to reduce deployment risk by replacing manual production changes with a repeatable release pro
- GCP-PCA-d5s1: A retail company is moving transactional data from an on-premises database to Google Cloud. The architect need
- GCP-PCA-d5s1: A software architect is reviewing a public API used by mobile clients and partner integrations. The team wants
- GCP-PCA-d5s1: Before launching a customer-facing application, the operations team needs evidence that the service can handle
- GCP-PCA-d5s1: During a scheduled release of a payments service, the operations team wants to update production while minimiz
- GCP-PCA-d5s1: After a production deployment, the on-call team needs a repeatable reference for completing the release, valid
- GCP-PCA-d5s1: A cloud architect is reviewing a company’s Google Cloud environment after several projects were deployed. The 
- GCP-PCA-d5s1: An operations team runs batch analytics and jobs that can be stopped and restarted when Google Cloud capacity 
- GCP-PCA-d5s1: Data engineers must move terabytes of historical data from on-premises systems into Google Cloud. The transfer
- GCP-PCA-d5s1: An API programme must publish internal APIs to a partner and needs a portal where consumers subscribe, get key
- GCP-PCA-d5s2: A cloud architect needs a command-line interface for administering Google Cloud resources from a workstation. 
- GCP-PCA-d5s2: A data engineer must upload objects to a Cloud Storage bucket and manage stored files from a terminal. Which G
- GCP-PCA-d5s2: A developer needs to submit SQL statements to BigQuery, inspect query results, and run BigQuery jobs from a te
- GCP-PCA-d5s2: A developer opens the Google Cloud console while traveling and needs a terminal with an editor for running Goo
- GCP-PCA-d5s2: A development team wants Google Cloud support directly inside its IDE for writing, debugging, and deploying ap
- GCP-PCA-d5s2: A cloud engineer is preparing a Pub/Sub integration and wants to publish and consume test messages without usi
- GCP-PCA-d5s2: A platform team must define Google Cloud resources repeatedly and review changes before deployment. Which Infr
- GCP-PCA-d5s2: An application calling Google Cloud APIs must handle transient service failures and respect quota limits in pr
- GCP-PCA-d5s2: A developer is creating a Bigtable-backed application and wants to test table operations locally before deploy
- GCP-PCA-d5s2: A governance team requires cloud infrastructure changes to be documented, reviewed, and tracked like applicati
- GCP-PCA-d5s2: A cloud architect must let platform teams define governance rules for resources across multiple folders and pr
- GCP-PCA-d5s2: During a data center exit, a migration engineer needs to move existing virtual machine workloads to Google Clo
- GCP-PCA-d5s2: An HPC engineer needs managed, high-performance shared file storage for compute clusters running scientific wo
- GCP-PCA-d5s2: A platform team automates resource creation from a shell script, and a sister team prefers to do the same work
- GCP-PCA-d6s1: As a cloud architect, you need a single Google Cloud choice for an operations dashboard where an on-call engin
- GCP-PCA-d6s1: Which metric type measures service availability for SLOs?
- GCP-PCA-d6s1: During a performance investigation, an engineer needs to determine where a Cloud Run or Compute Engine applica
- GCP-PCA-d6s1: Before launching a critical service, an operations team wants to verify recovery behavior by introducing contr
- GCP-PCA-d6s1: A security lead needs to evaluate a deployed web application by attempting realistic intrusions against its au
- GCP-PCA-d6s1: As a cloud architect preparing a production release for a customer-facing application, you need to limit expos
- GCP-PCA-d6s1: You are reviewing monitoring for a distributed application after several low-priority alerts obscured urgent i
- GCP-PCA-d6s1: A performance investigation follows a user request across several microservices, and the team needs to identif
- GCP-PCA-d6s1: During a release review, a team member proposes sending unreviewed changes directly to production. As the clou
- GCP-PCA-d6s1: Which concept allows releasing features only when reliability budget permits?
- GCP-PCA-d6s1: A platform team must support a production solution after deployment. Which operational practice provides repea
- GCP-PCA-d6s1: Before approving a new service, an architect must verify that it can meet its expected traffic and latency tar
- GCP-PCA-d6s1: An organization must encrypt its data with customer-managed encryption keys and retain control over key admini
- GCP-PCA-d6s1: A web application is deployed on Google Cloud and must receive HTTP(S) traffic through a global external load-
- GCP-PCA-d6s1: A design requires Cloud Storage objects to be copied across Google Cloud regions with faster replication for a
- GCP-PCA-d6s1: An operations lead must show the platform meets the reliability the business agreed, and show it again next qu

## What to hand back

The JSON object, exactly as specified above, with 40 questions in
it. Nothing else except the two short lines of self-check at the end.
