# GCP-CDL — Cloud Digital Leader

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

- **Exam code:** GCP-CDL
- **Course slug:** gcp-cdl
- **Examining body:** Google Cloud
- **The bank has 232 questions. The floor is 300, so it needs 68 more — this round should bring 40.**

## The published blueprint

Digital Transformation with Google Cloud (~18%)
Exploring Data Transformation with Google Cloud (~18%)
Innovating with Google Cloud Artificial Intelligence (~18%)
Modernize Infrastructure and Applications with Google Cloud (~18%)
Trust and Security with Google Cloud (~18%)
Scaling with Google Cloud Operations (~10%)

## Where the facts come from

- examGuide: https://services.google.com/fh/files/misc/cloud_digital_leader_exam_guide_english.pdf
- studyGuide: https://services.google.com/fh/files/misc/cloud_digital_leader_study_guide_english.pdf
- sampleQuestions: https://docs.google.com/forms/d/e/1FAIpQLSedAmf77MGS7FGEaylFzY51KtBd7kkIZJIMDsV5zSRSmpKIOA/viewform
- certificationPage: https://cloud.google.com/certification/cloud-digital-leader

Write questions that fit the blueprint above. If a question needs a fact the blueprint
does not cover, it does not belong in this bank.

## The lessons, and where the questions go

Put every question into one of these lessons using its source key in "k". Spread the
questions across the lessons in proportion to how much of the syllabus each one covers,
and give every lesson at least one.

- GCP-CDL-d1s1 — 1.1 Cloud Value and Digital Transformation   (domain: Domain 1: Digital Transformation with Google Cloud (~18%); 15 questions already)
- GCP-CDL-d1s2 — 1.2 Fundamental Cloud Concepts and Google Cloud's Global Network   (domain: Domain 1: Digital Transformation with Google Cloud (~18%); 15 questions already)
- GCP-CDL-d2s1 — 2.1 Data Value, Types, and Governance   (domain: Domain 2: Exploring Data Transformation with Google Cloud (~18%); 14 questions already)
- GCP-CDL-d2s2 — 2.2 Google Cloud Data Management Products and Storage Classes   (domain: Domain 2: Exploring Data Transformation with Google Cloud (~18%); 15 questions already)
- GCP-CDL-d2s3 — 2.3 Analytics, Business Intelligence, and Streaming Analytics   (domain: Domain 2: Exploring Data Transformation with Google Cloud (~18%); 15 questions already)
- GCP-CDL-d3s1 — 3.1 Fundamental AI and ML Concepts   (domain: Domain 3: Innovating with Google Cloud Artificial Intelligence (~18%); 16 questions already)
- GCP-CDL-d3s2 — 3.2 Google Cloud AI Offerings and Business Value   (domain: Domain 3: Innovating with Google Cloud Artificial Intelligence (~18%); 16 questions already)
- GCP-CDL-d4s1 — 4.1 Cloud Migration and Compute Fundamentals   (domain: Domain 4: Modernize Infrastructure and Applications with Google Cloud (~18%); 16 questions already)
- GCP-CDL-d4s2 — 4.2 Google Cloud Infrastructure Offerings and Multicloud   (domain: Domain 4: Modernize Infrastructure and Applications with Google Cloud (~18%); 15 questions already)
- GCP-CDL-d4s3 — 4.3 Application Programming Interfaces (APIs)   (domain: Domain 4: Modernize Infrastructure and Applications with Google Cloud (~18%); 14 questions already)
- GCP-CDL-d5s1 — 5.1 Fundamental Cloud Security Concepts   (domain: Domain 5: Trust and Security with Google Cloud (~18%); 27 questions already)
- GCP-CDL-d5s2 — 5.2 Google's Defense-in-Depth Security   (domain: Domain 5: Trust and Security with Google Cloud (~18%); 17 questions already)
- GCP-CDL-d6s1 — 6.1 Controlling Cloud Costs   (domain: Domain 6: Scaling with Google Cloud Operations (~10%); 15 questions already)
- GCP-CDL-d6s2 — 6.2 Modern Operations, Reliability, and Resilience   (domain: Domain 6: Scaling with Google Cloud Operations (~10%); 22 questions already)

## The questions already in the bank

Do not write these again. They are cut short so you can see the angle each one takes.

- GCP-CDL-d1s1: A retailer is evaluating an IT delivery model that provides computing capacity, storage, and applications over
- GCP-CDL-d1s1: A company’s leaders are deciding whether to modernize its operations through digital transformation. Which pri
- GCP-CDL-d1s1: An online service experiences sharp seasonal demand and must adjust its computing capacity promptly. Which clo
- GCP-CDL-d1s1: A finance team is assessing whether modernizing its many disconnected applications would reduce the effort req
- GCP-CDL-d1s1: An architect is selecting portable technologies so workloads can communicate across providers and environments
- GCP-CDL-d1s1: A product team is selecting an AI approach for a workflow that must independently plan steps, use tools, and i
- GCP-CDL-d1s1: A healthcare organization needs cloud infrastructure reserved for its own staff and workloads, but it can oper
- GCP-CDL-d1s1: An architect must avoid dependence on one public cloud provider and plans to distribute selected workloads acr
- GCP-CDL-d1s1: A retailer operates applications in a public cloud and keeps other systems in its private data center, with se
- GCP-CDL-d1s1: A transformation lead is planning a phased move from older enterprise applications to cloud-based services, bu
- GCP-CDL-d1s1: During a capacity review, a retailer needs temporary compute and storage for a seasonal workload. The team wan
- GCP-CDL-d1s1: A finance department wants staff to access a complete productivity and collaboration suite through a browser, 
- GCP-CDL-d1s1: An application team must build and deploy software while the cloud provider maintains the underlying platform,
- GCP-CDL-d1s1: A school district wants a browser-based collaboration suite for email, document editing, file storage, and onl
- GCP-CDL-d1s1: A retailer's board asks what the cloud programme is actually for, in business terms rather than technology ter
- GCP-CDL-d1s2: A cloud support analyst is troubleshooting a customer whose users enter a familiar website name, but their bro
- GCP-CDL-d1s2: A cloud engineer is reviewing connection performance after a new service was deployed between users and its ba
- GCP-CDL-d1s2: An architect is comparing network capacity terms during a cloud connectivity review. The review must identify 
- GCP-CDL-d1s2: A security analyst is explaining how network traffic is addressed. The team needs the standard definition of t
- GCP-CDL-d1s2: A cloud architect is placing a highly available workload and must understand Google Cloud geography. Which com
- GCP-CDL-d1s2: A cloud architect is placing a latency-sensitive application on Google Cloud and must document how its compute
- GCP-CDL-d1s2: What are edge locations?
- GCP-CDL-d1s2: A software engineer is evaluating whether a development framework qualifies as open source before recommending
- GCP-CDL-d1s2: A technology analyst is reviewing four technologies and must identify the one that is an open standard rather 
- GCP-CDL-d1s2: Which architecture combines a public cloud with on-premises infrastructure?
- GCP-CDL-d1s2: An enterprise operates applications across two public cloud providers to improve resilience. Which architectur
- GCP-CDL-d1s2: A company wants to operate an application for users located across several continents with consistently low la
- GCP-CDL-d1s2: A cloud architect is documenting how a Google Cloud customer organizes billing, policies, and deployed service
- GCP-CDL-d1s2: A security architect is evaluating how Google Cloud's global network carries customer traffic. Which network f
- GCP-CDL-d1s2: An operations lead asks why the business should move to cloud services instead of buying more servers, and wan
- GCP-CDL-d2s1: A retail analytics team needs a central system for analyzing and reporting on structured and semistructured in
- GCP-CDL-d2s1: An organization wants one repository where it can ingest, retain, explore, process, and analyze raw data from 
- GCP-CDL-d2s1: A service architect is explaining the foundational data concepts used by a cloud application. The architect de
- GCP-CDL-d2s1: A customer insights team is assessing the provenance of information used in its marketing models. Which catego
- GCP-CDL-d2s1: A data strategy team has access to customer information owned by a partner organization. The team plans to use
- GCP-CDL-d2s1: A retail analyst is preparing a market study and may purchase data about customer behavior beyond the company'
- GCP-CDL-d2s1: An operations team is reviewing the data available for a reporting system. The team needs to identify a source
- GCP-CDL-d2s1: A data analyst is classifying several sources before designing a new analytics workflow. The source does not r
- GCP-CDL-d2s1: An application team is selecting a data format that can include descriptive metadata without requiring a forma
- GCP-CDL-d2s1: A data manager is documenting the final stage of a company's data supply chain. After information has been gat
- GCP-CDL-d2s1: A cloud team is mapping its data supply chain and needs to identify the stage that captures raw information fr
- GCP-CDL-d2s1: A data strategy team is establishing accountability for how enterprise information is defined, accessed, retai
- GCP-CDL-d2s1: An architecture council wants applications to exchange data across platforms and reduce dependence on one clou
- GCP-CDL-d2s1: A developer must select a database model for structured records with a predefined schema arranged in rows and 
- GCP-CDL-d2s2: A retail analyst needs to run SQL-based reporting over large datasets without managing warehouse infrastructur
- GCP-CDL-d2s2: An application team wants a managed relational database that supports MySQL, PostgreSQL, and SQL Server so its
- GCP-CDL-d2s2: A development team is building mobile, web, and server applications that need a flexible document data model w
- GCP-CDL-d2s2: A global enterprise needs a relational database that supports familiar SQL structures while distributing data 
- GCP-CDL-d2s2: A media company needs a fully managed NoSQL database to support large operational and analytical workloads. Wh
- GCP-CDL-d2s2: A cloud architect is selecting a fully managed database for an enterprise application that requires PostgreSQL
- GCP-CDL-d2s2: A data team needs a Cloud Storage class for frequently accessed objects and prioritizes predictable charges wi
- GCP-CDL-d2s2: A team stores reports that are retrieved about once each month. The solution should reduce storage charges com
- GCP-CDL-d2s2: An archive contains records that the business expects to retrieve about once per quarter. The team wants lower
- GCP-CDL-d2s2: A records manager must retain data for long periods with minimal retrieval activity. The design should minimiz
- GCP-CDL-d2s2: A cloud architect needs a Cloud Storage feature that can reduce costs by moving objects between storage classe
- GCP-CDL-d2s2: A company plans to move an on-premises database to Google Cloud while modernizing its platform. The operations
- GCP-CDL-d2s2: A media company stores images, videos, logs, and backups as unstructured files in Google Cloud. The architectu
- GCP-CDL-d2s2: An architect is comparing storage models for unstructured content. The selected model represents each file as 
- GCP-CDL-d2s2: A media company keeps a large video archive that is reviewed rarely but must be kept for seven years, and it a
- GCP-CDL-d2s3: A retail analyst needs to let store managers explore sales and inventory data themselves, but the team cannot 
- GCP-CDL-d2s3: An operations team must react to device events as they arrive and measure unusual activity without waiting for
- GCP-CDL-d2s3: A logistics team needs applications to publish events independently and consumers to receive those events thro
- GCP-CDL-d2s3: A data engineering team must run managed batch and streaming transformations expressed with a common programmi
- GCP-CDL-d2s3: A finance team wants analysts to explore BigQuery data and publish operational dashboards that leaders can use
- GCP-CDL-d2s3: A fraud operations team must identify suspicious account behavior while transactions are being processed. Whic
- GCP-CDL-d2s3: An ecommerce team wants to respond to shopper behavior as users browse, rather than waiting for nightly report
- GCP-CDL-d2s3: A business analyst is asked to explain why sales changed and recommend a decision. Which definition of data an
- GCP-CDL-d2s3: What is business intelligence?
- GCP-CDL-d2s3: A company wants employees and partner tools to exchange data and use common workflows without each system beco
- GCP-CDL-d2s3: A retail analyst needs to explore BigQuery records and share interactive dashboards with regional managers. Th
- GCP-CDL-d2s3: A data engineering team is planning large-scale Apache Spark and Hadoop workloads for nightly transformations.
- GCP-CDL-d2s3: An operations team wants to detect payment anomalies and respond while events are occurring rather than waitin
- GCP-CDL-d2s3: After a production incident, an on-call engineer must gather logs from multiple services, search for related e
- GCP-CDL-d2s3: An executive wants a single weekly view of revenue by region that everyone trusts, and the operations team wan
- GCP-CDL-d3s1: A retail team wants to improve its demand forecasts by allowing a system to learn patterns from past sales and
- GCP-CDL-d3s1: A marketing agency is preparing campaign assets for several channels and needs an AI capability that can creat
- GCP-CDL-d3s1: An operations analyst has a large set of raw customer records and needs to examine, clean, and interpret the d
- GCP-CDL-d3s1: A company is selecting a capability that combines organizational strategies, processes, applications, data, an
- GCP-CDL-d3s1: A digital operations team needs an AI system that can break a goal into steps, select tools, interact with oth
- GCP-CDL-d3s1: A cloud provider is reviewing its AI governance policy before customers can assess fairness, transparency, and
- GCP-CDL-d3s1: A machine learning team must make model decisions easier for reviewers to interpret while supporting the cloud
- GCP-CDL-d3s1: A retail cloud team validates customer records before using them in a machine learning model. It confirms that
- GCP-CDL-d3s1: A financial services team combines customer data from separate cloud applications and finds repeated entries f
- GCP-CDL-d3s1: A logistics organization needs its cloud-based route data to arrive before dispatch decisions are made each mo
- GCP-CDL-d3s1: A data analyst is reviewing records from several source systems before building a reporting model. The team ne
- GCP-CDL-d3s1: A retailer is validating customer order totals before using them to train a forecasting model. The team must s
- GCP-CDL-d3s1: A cloud architect is consolidating customer records from separate regional applications. Before migration, the
- GCP-CDL-d3s1: A financial services company wants to improve a loan approval workflow without maintaining extensive hand-writ
- GCP-CDL-d3s1: An enterprise technology lead is evaluating Google Cloud for a new AI initiative. The company needs scalable i
- GCP-CDL-d3s1: A support manager wants to explain the difference between a rule the team writes and a model trained on past t
- GCP-CDL-d3s2: An enterprise team needs a managed service to build, orchestrate, and govern autonomous AI agents that support
- GCP-CDL-d3s2: A retail team is processing photographs of shelves and product labels. It needs one pre-trained API to extract
- GCP-CDL-d3s2: A global support team must render training guides and help articles in many languages while keeping the source
- GCP-CDL-d3s2: A media operations team receives customer interviews as audio files and needs searchable transcripts for edito
- GCP-CDL-d3s2: A product team wants to use Google's advanced model for tasks that combine text, images, and reasoning, such a
- GCP-CDL-d3s2: An enterprise architect is selecting a Google Cloud service to build autonomous agents that use proprietary co
- GCP-CDL-d3s2: A cloud infrastructure team needs accelerated computing for large AI workloads and wants a choice of optimized
- GCP-CDL-d3s2: A data analyst wants to create and run a machine learning model directly against tables in BigQuery without mo
- GCP-CDL-d3s2: A customer-success team wants to identify customers likely to stop using a subscription service and wants to b
- GCP-CDL-d3s2: A document-processing team needs to extract readable text from scanned images and PDFs. The team is evaluating
- GCP-CDL-d3s2: A contact-center team wants to review recorded customer calls as searchable text so agents can search conversa
- GCP-CDL-d3s2: A global retailer wants to display equivalent versions of its website for customers who read in different lang
- GCP-CDL-d3s2: A company is comparing Google Cloud AI products for a new production initiative. Executives want the solution 
- GCP-CDL-d3s2: During an AI planning review, a product leader asks how a proposed model could create an advantage that compet
- GCP-CDL-d3s2: An engineering director is preparing a team to implement a new Google Cloud AI strategy and needs to identify 
- GCP-CDL-d3s2: A support organisation wants to put an AI assistant in front of staff, and leadership is nervous about runaway
- GCP-CDL-d4s1: A customer wants to move an existing application to a cloud environment while preserving its current code and 
- GCP-CDL-d4s1: A customer is planning a cloud migration and has approved changes to an application's code and architecture to
- GCP-CDL-d4s1: During a portfolio review, a customer identifies an application that should be removed from its current platfo
- GCP-CDL-d4s1: A customer reviews its application portfolio and decides that one workload will remain on its existing platfor
- GCP-CDL-d4s1: A cloud architect is documenting the estate and needs a general term for an application, service, or capabilit
- GCP-CDL-d4s1: A healthcare organization is preparing to move its patient-support applications from an on-premises data cente
- GCP-CDL-d4s1: A cloud architect is comparing the compute choices available for a new internal reporting application. The tea
- GCP-CDL-d4s1: An analytics team is evaluating flexible compute options for a short-lived data-processing job. The team can t
- GCP-CDL-d4s1: A retail company is selecting a service for a new web application and wants to reduce the burden of operating 
- GCP-CDL-d4s1: A software team is standardizing how an application and its dependencies are packaged before deployment across
- GCP-CDL-d4s1: A platform team is preparing to run several containerized applications across a cluster. The team needs an ope
- GCP-CDL-d4s1: A development team wants to build an application without managing the servers that execute its code. The team 
- GCP-CDL-d4s1: An operations team has several backend servers serving the same application. As request volume changes, the te
- GCP-CDL-d4s1: A product team is documenting the software that users interact with to complete tasks. The document must expla
- GCP-CDL-d4s1: A cloud architect is comparing the responsibilities of a customer’s workload with the supporting platform. The
- GCP-CDL-d4s1: A company with twelve years of on-premises systems wants a migration plan the business will fund, and one it c
- GCP-CDL-d4s2: A cloud architect needs to create configurable virtual machines for a business application running on Google C
- GCP-CDL-d4s2: A developer must deploy containerized applications that respond to incoming requests and can scale across conc
- GCP-CDL-d4s2: A cloud engineer needs a platform for small functions that react to events emitted by Google Cloud services. E
- GCP-CDL-d4s2: Which Google Cloud service is used to build and deploy web apps?
- GCP-CDL-d4s2: A platform team operates Kubernetes workloads on Google Cloud and wants Google to manage the control plane and
- GCP-CDL-d4s2: A retail team is replacing a tightly coupled application with a cloud architecture that can release features r
- GCP-CDL-d4s2: A healthcare organization operates applications across Google Cloud, another public cloud, and on-premises sys
- GCP-CDL-d4s2: A data team needs a Google Cloud business intelligence product that helps users explore, visualize, and share 
- GCP-CDL-d4s2: An enterprise needs to run a PostgreSQL-compatible database across Google Cloud and other major cloud provider
- GCP-CDL-d4s2: A software company wants to deploy containerized applications to Google Kubernetes Engine and manage many work
- GCP-CDL-d4s2: A retail platform team is choosing a Google Cloud runtime for an API that must scale with unpredictable traffi
- GCP-CDL-d4s2: An enterprise systems team needs a Google Cloud option that gives administrators control over virtual machine 
- GCP-CDL-d4s2: A finance team wants to adopt Google Cloud services without committing to prepaid capacity for every workload.
- GCP-CDL-d4s2: A platform architect is designing a Google Kubernetes Engine environment and needs to identify the compute str
- GCP-CDL-d4s2: A retailer runs its core systems on another cloud and needs to move data between the two environments privatel
- GCP-CDL-d4s3: A retail technology team is connecting its mobile app, warehouse system, and payment service. The architect ne
- GCP-CDL-d4s3: A cloud architect is choosing a Google Cloud service for API management in a partner portal. The review must d
- GCP-CDL-d4s3: A healthcare company wants to offer approved data and services to partners through public-facing APIs. The tea
- GCP-CDL-d4s3: An API owner is preparing a customer-facing service in Apigee and needs to protect requests before they reach 
- GCP-CDL-d4s3: A platform team is operating several APIs in Apigee and needs to understand traffic volume, adoption, errors, 
- GCP-CDL-d4s3: An API team is preparing to launch a partner-facing service on Apigee and needs version management, developer 
- GCP-CDL-d4s3: An architect is documenting how an order-management application will exchange data with a payment service. The
- GCP-CDL-d4s3: A marketplace operator wants to charge approved partners and independent developers for access to selected bus
- GCP-CDL-d4s3: An operations lead is configuring an Apigee API used by a mobile application. Traffic spikes could overload th
- GCP-CDL-d4s3: A product team is preparing to publish a new inventory API for internal developers and approved partners. The 
- GCP-CDL-d4s3: A retail organization wants its applications to exchange data through predictable, secure interfaces. Which te
- GCP-CDL-d4s3: A software company wants to create new customer experiences and revenue opportunities by enabling outside part
- GCP-CDL-d4s3: A mobile application needs current product availability from a retailer’s inventory service. The service expos
- GCP-CDL-d4s3: A company is expanding the number of API consumers while requiring consistent security and operational control
- GCP-CDL-d5s1: A managed file-transfer service is suddenly slow, and legitimate users report timeouts. Monitoring shows a lar
- GCP-CDL-d5s1: A finance team receives emails that imitate its cloud provider and ask employees to sign in through a link. Th
- GCP-CDL-d5s1: During a cloud incident review, the team finds executable code on employee devices. The software may disrupt s
- GCP-CDL-d5s1: A company is piloting a generative AI service for internal support. Security researchers find techniques that 
- GCP-CDL-d5s1: A cloud administrator is assigning permissions to employees in finance, support, and engineering. The access p
- GCP-CDL-d5s1: A cloud administrator must grant a small group of specialists broader access to selected cloud resources while
- GCP-CDL-d5s1: A security architect is reviewing a cloud environment that includes employees, contractors, workloads, and con
- GCP-CDL-d5s1: A product team is starting a new cloud application and wants secure design choices included from the beginning
- GCP-CDL-d5s1: A security manager reviews a cloud environment and compares its current safeguards with established security b
- GCP-CDL-d5s1: Following a cyber attack, a security leader assesses the organization's ability to continue operating, withsta
- GCP-CDL-d5s1: A cloud operations team must control traffic between a corporate network and a hosted application. The securit
- GCP-CDL-d5s1: A cloud security analyst must identify, monitor, and protect sensitive information as it is created, used, and
- GCP-CDL-d5s1: A user attempts to sign in to a cloud application with a password, and the service must determine whether the 
- GCP-CDL-d5s1: After a user signs in to a cloud system, the system must determine which resources the user or service may acc
- GCP-CDL-d5s1: A cloud administrator needs to review user activity within a system to identify actions performed and support 
- GCP-CDL-d5s1: A cloud administrator is reviewing a company sign-in policy. The team wants a control that asks each employee 
- GCP-CDL-d5s1: During a compliance review, a security analyst must protect customer records before they are written to a data
- GCP-CDL-d5s1: A support engineer receives an encrypted customer file and must recover the original readable content using th
- GCP-CDL-d5s1: A security team is classifying a customer record according to how it is being handled at a particular moment. 
- GCP-CDL-d5s1: A cloud operations analyst is documenting how customer data moves through the service. The data is currently t
- GCP-CDL-d5s1: A cloud architect is reviewing a data protection policy and must classify customer records that remain stored 
- GCP-CDL-d5s1: A security analyst is protecting sensitive customer information in a cloud environment. The organization needs
- GCP-CDL-d5s1: A cloud security engineer is verifying that financial transactions and customer records have not been altered 
- GCP-CDL-d5s1: An operations team is responsible for a cloud application used for customer requests. During an outage, busine
- GCP-CDL-d5s1: A cloud compliance officer is assessing whether a service provider follows applicable legal, regulatory, and i
- GCP-CDL-d5s1: A security architect is reviewing a public cloud program and must identify the component that encompasses the 
- GCP-CDL-d5s1: A chief information security officer asks what the shared responsibility model means for the company's move to
- GCP-CDL-d5s2: A security analyst is preparing a briefing on external threats and needs a source of curated information about
- GCP-CDL-d5s2: A cloud security lead must establish one console for identifying, prioritizing, and managing risks across Goog
- GCP-CDL-d5s2: A cloud administrator needs to identify all discoverable Google Cloud assets and locate configuration weakness
- GCP-CDL-d5s2: A security engineer is assessing Google Cloud virtual machines, containers, and web applications for weaknesse
- GCP-CDL-d5s2: A security operations analyst must continuously inspect system logs and runtime environments across Google Clo
- GCP-CDL-d5s2: A security operations analyst needs an AI assistant that can investigate alerts, identify relevant context, an
- GCP-CDL-d5s2: A cloud security architect must protect AI workloads and their data across different clouds and models while o
- GCP-CDL-d5s2: An application team is building a large language model application and needs a fully managed Google Cloud serv
- GCP-CDL-d5s2: A web service team needs to reduce exposure to distributed denial-of-service attacks and application-layer thr
- GCP-CDL-d5s2: A network administrator must establish encrypted connectivity between an on-premises network and Google Cloud 
- GCP-CDL-d5s2: A cloud architect is connecting an on-premises network with Google Cloud and needs a dedicated private link fo
- GCP-CDL-d5s2: During a production incident, a cloud engineer must review logs from multiple services and identify the source
- GCP-CDL-d5s2: A platform administrator is designing access controls for Google Cloud projects and must assign permissions to
- GCP-CDL-d5s2: A security engineer must help protect sensitive information while an application processes it in memory during
- GCP-CDL-d5s2: An operations team needs to manage the TLS/SSL certificates used by web applications running in Google Cloud. 
- GCP-CDL-d5s2: Which provides context-aware access to applications without a VPN?
- GCP-CDL-d5s2: A security team wants to find configurations that weaken its cloud estate before an audit, and to hear about a
- GCP-CDL-d6s1: A finance team is planning a migration from owned data-center servers to Google Cloud and must explain the eff
- GCP-CDL-d6s1: A procurement specialist is evaluating whether a planned purchase of servers and other fixed assets should be 
- GCP-CDL-d6s1: A cloud architect needs a cost category for services consumed as they are used, without requiring a large upfr
- GCP-CDL-d6s1: An administrator is designing a management structure for several business units that each need multiple projec
- GCP-CDL-d6s1: A cloud administrator is placing a new billing project beneath a department-level grouping while keeping it se
- GCP-CDL-d6s1: A cloud administrator is reviewing Google Cloud’s resource hierarchy and must document where folders are place
- GCP-CDL-d6s1: An administrator is documenting Google Cloud’s resource hierarchy for a new team and needs to identify the lev
- GCP-CDL-d6s1: A cloud governance team is evaluating how Google Cloud’s resource hierarchy can support centralized oversight 
- GCP-CDL-d6s1: A FinOps manager needs to reduce the chance that a development project will consume more Google Cloud resource
- GCP-CDL-d6s1: A FinOps analyst is setting up Google Cloud cost monitoring for a new organization. The team wants an early wa
- GCP-CDL-d6s1: As a cloud program manager, you need to review current consumption, identify where charges are accumulating, a
- GCP-CDL-d6s1: As a cloud operations analyst, a batch analysis job can wait several hours and does not need to run immediatel
- GCP-CDL-d6s1: A development team needs flexible compute capacity for tests and short-lived processing that can be interrupte
- GCP-CDL-d6s1: A finance team has established that its baseline compute demand will remain stable for several years. The orga
- GCP-CDL-d6s1: A finance director sees cloud spend rising faster than revenue and asks what the cloud team should set up so t
- GCP-CDL-d6s2: A cloud architect is advising a retail company whose leaders want work processes to execute the business strat
- GCP-CDL-d6s2: An operations analyst needs to evaluate whether a cloud service can perform its intended function without fail
- GCP-CDL-d6s2: A cloud engineer must choose a system design approach that keeps operational performance at a prearranged upti
- GCP-CDL-d6s2: An SRE team is reviewing a Google Cloud environment and wants to track system performance metrics and create a
- GCP-CDL-d6s2: During an incident review, a cloud support specialist needs a Google Cloud service that gathers log entries fr
- GCP-CDL-d6s2: A cloud support engineer is investigating a slow checkout API. During peak traffic, customers report delays, b
- GCP-CDL-d6s2: A cloud engineering team wants to reduce the CPU cost of a high-traffic application. Developers need to identi
- GCP-CDL-d6s2: A mobile application is crashing for some users after a release. Developers need one place to review, track, a
- GCP-CDL-d6s2: A product organization is addressing slow release cycles and poor handoffs between engineering groups. Leaders
- GCP-CDL-d6s2: A cloud platform team is formalizing how to operate critical services with measurable reliability and efficien
- GCP-CDL-d6s2: A cloud platform team is defining reliability measures for a customer-facing API. It needs to document observe
- GCP-CDL-d6s2: A cloud operations lead is reviewing an API reliability program. The team measures availability with a service
- GCP-CDL-d6s2: Which is a binding contract between a service provider and a customer that guarantees specific SLOs and outlin
- GCP-CDL-d6s2: A reliability engineer is reviewing telemetry from a cloud API during peak demand. The dashboard shows a risin
- GCP-CDL-d6s2: A cloud operations team is preparing a capacity review for a public API. The dashboard must show how much dema
- GCP-CDL-d6s2: As an SRE reviewing a service during a traffic increase, you need to identify the golden signal that shows how
- GCP-CDL-d6s2: As an on-call engineer investigating an incident, you need to select the golden signal that reveals how freque
- GCP-CDL-d6s2: During a resilience review, leadership asks which architecture reduces single points of failure so the service
- GCP-CDL-d6s2: During a data resilience assessment, the team needs a method that maintains current copies of business data ac
- GCP-CDL-d6s2: During peak-season planning, the operations team needs an architecture that responds to changing workload leve
- GCP-CDL-d6s2: A cloud platform team must preserve historical data so that services can be restored after a regional disaster
- GCP-CDL-d6s2: An operations manager wants to know whether the service the business depends on is meeting the promise it make

## What to hand back

The JSON object, exactly as specified above, with 40 questions in
it. Nothing else except the two short lines of self-check at the end.
