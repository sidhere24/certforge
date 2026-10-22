# GCP-PCS — Professional Cloud Security Engineer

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

- **Exam code:** GCP-PCS
- **Course slug:** gcp-pcs
- **Examining body:** Google Cloud
- **The bank has 236 questions. The floor is 300, so it needs 64 more — this round should bring 40.**

## The published blueprint

Configuring access (~25%)
Securing communications and establishing boundary protection (~22%)
Ensuring data protection (~23%)
Managing operations (~19%)
Supporting compliance requirements (~11%)

## Where the facts come from

- examGuide: https://services.google.com/fh/files/misc/professional_cloud_security_engineer_exam_guide_english.pdf
- sampleQuestions: https://docs.google.com/forms/d/e/1FAIpQLSfSuKEE8cUQWj9sfak7QG9hpaljBC89Y22KoWMQFgoECZjzUg/viewform
- certificationPage: https://cloud.google.com/certification/cloud-security-engineer

Write questions that fit the blueprint above. If a question needs a fact the blueprint
does not cover, it does not belong in this bank.

## The lessons, and where the questions go

Put every question into one of these lessons using its source key in "k". Spread the
questions across the lessons in proportion to how much of the syllabus each one covers,
and give every lesson at least one.

- GCP-PCS-d1s1 — 1.1 Managing Cloud Identity   (domain: Domain 1: Configuring access (~25%); 17 questions already)
- GCP-PCS-d1s2 — 1.2 Managing service accounts   (domain: Domain 1: Configuring access (~25%); 16 questions already)
- GCP-PCS-d1s3 — 1.3 Managing authentication   (domain: Domain 1: Configuring access (~25%); 16 questions already)
- GCP-PCS-d1s4 — 1.4 Managing and implementing authorization controls   (domain: Domain 1: Configuring access (~25%); 17 questions already)
- GCP-PCS-d1s5 — 1.5 Defining the resource hierarchy   (domain: Domain 1: Configuring access (~25%); 17 questions already)
- GCP-PCS-d2s1 — 2.1 Designing and configuring perimeter security   (domain: Domain 2: Securing communications and establishing boundary protection (~22%); 17 questions already)
- GCP-PCS-d2s2 — 2.2 Configuring boundary segmentation   (domain: Domain 2: Securing communications and establishing boundary protection (~22%); 17 questions already)
- GCP-PCS-d2s3 — 2.3 Establishing private connectivity   (domain: Domain 2: Securing communications and establishing boundary protection (~22%); 17 questions already)
- GCP-PCS-d3s1 — 3.1 Protecting sensitive data and preventing data loss   (domain: Domain 3: Ensuring data protection (~23%); 17 questions already)
- GCP-PCS-d3s2 — 3.2 Managing encryption at rest, in transit, and in use   (domain: Domain 3: Ensuring data protection (~23%); 17 questions already)
- GCP-PCS-d3s3 — 3.3 Securing AI workloads   (domain: Domain 3: Ensuring data protection (~23%); 17 questions already)
- GCP-PCS-d4s1 — 4.1 Automating infrastructure and application security   (domain: Domain 4: Managing operations (~19%); 17 questions already)
- GCP-PCS-d4s2 — 4.2 Configuring logging, monitoring, and detection   (domain: Domain 4: Managing operations (~19%); 17 questions already)
- GCP-PCS-d5s1 — 5.1 Adhering to regulatory and industry standards requirements for the cloud   (domain: Domain 5: Supporting compliance requirements (~11%); 17 questions already)

## The questions already in the bank

Do not write these again. They are cut short so you can see the angle each one takes.

- GCP-PCS-d1s1: Your company manages employees in on-premises Active Directory and wants those same people to appear as Cloud 
- GCP-PCS-d1s1: Your security team wants employees to reach Google Cloud with their corporate Okta credentials instead of a se
- GCP-PCS-d1s1: Contractors sign in with their own organization's identity provider and need read access to a Cloud Storage bu
- GCP-PCS-d1s1: You are building the identity layer for a partner integration so their staff can reach a project without accou
- GCP-PCS-d1s1: Your company onboards and offboards engineers weekly, and the manual work in the Admin console is the bottlene
- GCP-PCS-d1s1: Your organization has 400 engineers and the super administrator role is held by eleven people, two of whom hav
- GCP-PCS-d1s1: An engineer leaves your company and you suspend the Cloud Identity account rather than deleting it, because th
- GCP-PCS-d1s1: After a reorg you are automating group administration: an engineering group must gain nested subgroups, and a 
- GCP-PCS-d1s1: Your build pipeline needs a Cloud Run job to create and suspend Cloud Identity users from an HR feed. The job 
- GCP-PCS-d1s1: A partner's identity provider issues an assertion containing department, cost centre, and employment type. You
- GCP-PCS-d1s1: Your on-premises Active Directory holds the authoritative password for 3,000 staff, and GCDS now publishes tho
- GCP-PCS-d1s1: Your identity provider is unavailable for three hours and the on-call administrator cannot complete a second-f
- GCP-PCS-d1s1: Your workforce pool maps a partner's department claim to an IAM attribute, and the plan is to let Cloud Storag
- GCP-PCS-d1s1: Your team has decided to federate Google Cloud sign-in to the corporate Okta tenant and is working out where t
- GCP-PCS-d1s1: Your support team needs to grant a temporary troubleshooting role to 40 on-call engineers and remove it the fo
- GCP-PCS-d1s1: An acquisition gave your company 300 staff who keep their identity at the acquired company's provider. You wan
- GCP-PCS-d1s1: A company brings its staff accounts over from an on-premises directory and wants the group structure to keep w
- GCP-PCS-d1s2: A scheduled payment reconciliation job runs without a human operator and calls Cloud Storage and BigQuery APIs
- GCP-PCS-d1s2: A new Compute Engine deployment plan proposes attaching the Compute Engine default service account, which alre
- GCP-PCS-d1s2: A developer committed a service account JSON key to a public repository last year, and the key is still valid 
- GCP-PCS-d1s2: You are comparing the credentials a batch job can present and notice that one option expires within an hour wh
- GCP-PCS-d1s2: Your CI system runs on another cloud and must call BigQuery to publish results, but security policy forbids do
- GCP-PCS-d1s2: A deployment pipeline must run a migration using a service account's permissions, and you want to grant the pi
- GCP-PCS-d1s2: Support engineers occasionally need a privileged service account's permissions to reproduce a customer issue, 
- GCP-PCS-d1s2: A quarterly review found forty service accounts in your production folder, and nobody can say which are still 
- GCP-PCS-d1s2: An audit lists two user-managed keys on a service account, both created eighteen months ago, with no authentic
- GCP-PCS-d1s2: A security engineer manages a GKE cluster whose Pods must call Google Cloud APIs under a service account. Long
- GCP-PCS-d1s2: A retired service account is still attached to three Compute Engine instances that finance has never decommiss
- GCP-PCS-d1s2: A legacy application in an isolated network still authenticates with a service account key, and the key cannot
- GCP-PCS-d1s2: Your team's automation host is not on Google Cloud, yet it must obtain time-limited credentials for a service 
- GCP-PCS-d1s2: After an incident, the team wants to attribute a suspicious Cloud Storage write to a specific application rath
- GCP-PCS-d1s2: A retired service account still appears attached to three Compute Engine instances that finance has never deco
- GCP-PCS-d1s2: A quarterly cleanup finds a service account that no workload has used for two years but whose IAM bindings sti
- GCP-PCS-d1s3: Your security policy requires a second factor for every employee who can reach the Cloud console, on any devic
- GCP-PCS-d1s3: Your workforce authenticates at Okta and you want Google Cloud to accept those assertions as proof of identity
- GCP-PCS-d1s3: Your partner's reporting application needs to read your BigQuery tables on behalf of the signed-in analysts, w
- GCP-PCS-d1s3: Your single-page application sends users to Okta to sign in and then needs to learn who they are so it can ren
- GCP-PCS-d1s3: An auditor flags SMS one-time codes as a risk because an attacker can relay them from a SIM swap. Your team mu
- GCP-PCS-d1s3: Your auditors asked for evidence that your Cloud Identity password standard is defined rather than left to use
- GCP-PCS-d1s3: An engineer left their browser signed in on a shared kiosk, and an auditor flagged that the session stayed usa
- GCP-PCS-d1s3: A partner application requests broad read access to your entire Cloud Storage project, and your security team 
- GCP-PCS-d1s3: Your organization has a small privileged group whose members can change billing, IAM policy, and organization 
- GCP-PCS-d1s3: Your incident analyst is reviewing an account believed to be compromised and needs to reconstruct the attacker
- GCP-PCS-d1s3: Your architects are arguing about two protocols ahead of the identity integration review, and one team wants t
- GCP-PCS-d1s3: A session token was stolen from a developer's browser, and the attacker waited for the engineer to return from
- GCP-PCS-d1s3: A SaaS vendor asks a Google Cloud administrator to authorize an application that will access Google APIs on th
- GCP-PCS-d1s3: Your organization has three organizational units: engineering, finance, and support. Finance handles billing a
- GCP-PCS-d1s3: An internal finance tool needs to read a user's Drive files and the user wants to know exactly what they are a
- GCP-PCS-d1s3: Your administrators are targeted by credential phishing, and leadership wants the strongest control that stops
- GCP-PCS-d1s4: A ticket grants the Owner role to a developer so they can finish a migration this week. Your security lead obj
- GCP-PCS-d1s4: You are reading an IAM role definition and find compute.instances.get listed among its permissions, and want t
- GCP-PCS-d1s4: Your auditors want the on-call engineer to be able to restart production instances only during their shift and
- GCP-PCS-d1s4: A principal already holds Editor on a project through several overlapping grants, and you must guarantee it ca
- GCP-PCS-d1s4: Your security team wants one policy decision to govern a whole division, then tighter rules for two of its pro
- GCP-PCS-d1s4: Contractors must reach an internal reporting application, but only from a corporate network, only from a manag
- GCP-PCS-d1s4: A review finds a role binding granting 40 permissions on a folder, and only three were used in the last year. 
- GCP-PCS-d1s4: Your DBAs need to restart production instances during incidents, but standing Owner on the folder is unaccepta
- GCP-PCS-d1s4: Your support team of 60 engineers needs read access to customer tickets, and granting it individually would ta
- GCP-PCS-d1s4: A cloud platform team must prevent the engineer who requests a production release from also approving that rel
- GCP-PCS-d1s4: A security engineer must let project teams create production resources while preventing their own roles from g
- GCP-PCS-d1s4: A team needs a reusable IAM role that grants only the selected permissions required for a production deploymen
- GCP-PCS-d1s4: An application is protected by IAP, and access should depend on whether managed endpoints meet encryption and 
- GCP-PCS-d1s4: Your policy requires staff to open an internal admin tool only from a company laptop that passes a disk-encryp
- GCP-PCS-d1s4: An allow policy grants a security engineer broad access to investigate incidents, and you must guarantee they 
- GCP-PCS-d1s4: After a project review, 27 of the 30 permissions in a granted role have not been exercised in six months. Whic
- GCP-PCS-d1s4: A security team must let a support group reach one project without opening up the rest of the estate, and the 
- GCP-PCS-d1s5: A new Google Cloud customer is onboarding its users and has registered a Cloud Identity domain for the company
- GCP-PCS-d1s5: Finance requires a dedicated Google Cloud unit for one workload so its resources, spending, and administrators
- GCP-PCS-d1s5: Your CTO wants the data science group and the payments group administered by different teams, with neither abl
- GCP-PCS-d1s5: A regulator told your company that no customer data may be stored outside the country, and that engineers must
- GCP-PCS-d1s5: Your security team grants a support role on a folder and expects engineers to have it on every project below, 
- GCP-PCS-d1s5: After a reorganization your developers can create resources in projects owned by other teams, and a compromise
- GCP-PCS-d1s5: Your security team wants a control that no built-in constraint covers, such as requiring every project to carr
- GCP-PCS-d1s5: As the cloud administrator for a product team, you need to delete a Google Cloud project created in error. Exp
- GCP-PCS-d1s5: Your company bought another firm and must prove it controls the new company's domain before it can create the 
- GCP-PCS-d1s5: Your auditors require that customer data never leave the country, and that the constraint keeps applying to pr
- GCP-PCS-d1s5: Your company creates roughly 40 projects a quarter, each needing the same APIs, labels, and baseline bindings.
- GCP-PCS-d1s5: Your platform team manages hundreds of projects and wants a folder structure that mirrors exactly how the busi
- GCP-PCS-d1s5: Your company runs development, staging, and production, and production must not inherit development's permissi
- GCP-PCS-d1s5: A risk register requires approved services to remain enabled and key management to stay under central governan
- GCP-PCS-d1s5: Your auditors ask how your structure guarantees that only the platform team can administer production and that
- GCP-PCS-d1s5: You set a strict constraint on the organization, then find that one project legitimately needs an exception, a
- GCP-PCS-d1s5: A company is designing its resource hierarchy and must know what the structure gives it before the folders are
- GCP-PCS-d2s1: Your public storefront sits behind a global external Application Load Balancer and is receiving credential-stu
- GCP-PCS-d2s1: Your internal reporting tool must be reachable only by employees who are signed in and on a corporate network,
- GCP-PCS-d2s1: You must allow traffic to a specific hostname rather than to a fixed address range, and your contract also req
- GCP-PCS-d2s1: Your data-processing jobs call internal APIs and never accept connections from the internet, but they are assi
- GCP-PCS-d2s1: Your legal team requires that internal service certificates be issued by an authority you control, so that no 
- GCP-PCS-d2s1: Users on your corporate laptops keep reaching risky external sites through the browser, and you need to block 
- GCP-PCS-d2s1: Your registrar pointed the zone at Cloud DNS, and a security review flagged that a forged response could redir
- GCP-PCS-d2s1: An incident review found a project with eleven APIs enabled that nobody uses, and the team's service account c
- GCP-PCS-d2s1: Your public API is fronted by an external Application Load Balancer and you need a security policy that inspec
- GCP-PCS-d2s1: A template assigns external addresses to every VM in the project, and the security review wants to know what t
- GCP-PCS-d2s1: A team complained that standing up VPN access to one internal dashboard took a quarter, and the security team 
- GCP-PCS-d2s1: After an intrusion attempt, your team needs to determine which source addresses were blocked at the perimeter 
- GCP-PCS-d2s1: As a cloud security architect, you need developers to stop downloading executables from untrusted sites. You m
- GCP-PCS-d2s1: A review of your production VPC found a firewall rule permitting all traffic from 0.0.0.0/0, and the same revi
- GCP-PCS-d2s1: Your microservices must present TLS to each other, but the certificates must come from an authority your compa
- GCP-PCS-d2s1: An auditor asks how your team prevents an over-broad service account from calling administrative APIs it never
- GCP-PCS-d2s1: A team must control which traffic reaches its instances, and it must be able to see which firewall rule handle
- GCP-PCS-d2s2: At a fintech company, analysts use BigQuery and Cloud Storage. A credential stolen elsewhere in the project co
- GCP-PCS-d2s2: Your auditors want evidence that a credential compromised on a developer workstation cannot be used to bulk-do
- GCP-PCS-d2s2: Six teams each run VMs in the same network, and you want one network team to control subnets, routes, and fire
- GCP-PCS-d2s2: Your logistics platform in one region must call a partner's API inside their own VPC network, and neither side
- GCP-PCS-d2s2: Your application tier must accept traffic only from the load balancer, and the database tier only from the app
- GCP-PCS-d2s2: Your three-tier application currently runs on one subnet, and a compromised web server there could reach the d
- GCP-PCS-d2s2: Your platform team applies a network tag to every VM in the payments tier and wants one firewall rule that cov
- GCP-PCS-d2s2: Every project in your organization was previously defining its own VPC, and audits showed inconsistent subnet 
- GCP-PCS-d2s2: Your compliance team wants one perimeter to cover six projects and the services they use, rather than configur
- GCP-PCS-d2s2: Your security architecture standard states that no single control is trusted on its own, and asks which princi
- GCP-PCS-d2s2: A firewall review found rules permitting 0.0.0.0/0 to both port 22 and the database port on the same subnet. W
- GCP-PCS-d2s2: Your threat model includes an insider who already holds a role that permits reading a Cloud Storage bucket. Wh
- GCP-PCS-d2s2: Your partner will not accept an admin from your network configuring their network, and your own platform team 
- GCP-PCS-d2s2: Your web tier calls an internal API tier over HTTPS, and you need that traffic encrypted and verified between 
- GCP-PCS-d2s2: Your platform team owns the network for twenty service projects, and you need to define who may change subnets
- GCP-PCS-d2s2: After a misconfiguration let an unexpected source reach a subnet for several minutes, and the team could not s
- GCP-PCS-d2s2: A company must keep a production network separate from the network that development teams use, and it must sti
- GCP-PCS-d2s3: A workload runs in Compute Engine under a policy that prohibits external IP addresses. It must still call Clou
- GCP-PCS-d2s3: A third-party SaaS provider exposes an API that your VPC-hosted application must call. Business policy prohibi
- GCP-PCS-d2s3: You already have a VPC Service Controls perimeter, and you also want the APIs themselves to refuse requests th
- GCP-PCS-d2s3: Your on-premises data centre must reach Google Cloud over an encrypted tunnel without exposing anything public
- GCP-PCS-d2s3: Your data centre needs a sustained 40 Gbps link to Google Cloud for a nightly replication window, and your sec
- GCP-PCS-d2s3: As the network administrator for a private Compute Engine deployment, your instances have no external IP addre
- GCP-PCS-d2s3: As the network engineer for a hybrid deployment, your on-premises hosts must call Google APIs without sending 
- GCP-PCS-d2s3: After enabling private access to the Google APIs, your application fails with name resolution errors rather th
- GCP-PCS-d2s3: Your nightly backup moves tens of terabytes to Cloud Storage, and a VPN would not sustain it within the window
- GCP-PCS-d2s3: Your auditors asked why the payment platform does not traverse the internet to reach its own Google Cloud serv
- GCP-PCS-d2s3: Your instances hold no external IP addresses, and a runtime dependency must be pulled from a public package re
- GCP-PCS-d2s3: Your site-to-site connectivity to the data centre is a single tunnel, and last month's carrier fault took the 
- GCP-PCS-d2s3: A security architect must recommend private connectivity for two Google Cloud projects. The teams need to know
- GCP-PCS-d2s3: Your organisation runs a private microservice that internal consumers must reach without any public address on
- GCP-PCS-d2s3: A regulated workload stores its records in Cloud Storage, and the instances handling it are private with no ex
- GCP-PCS-d2s3: Your compliance team requires that Google APIs can only be reached from two approved data centre networks, and
- GCP-PCS-d2s3: A workload with no external IP address must reach Google APIs and a partner's private service, and each servic
- GCP-PCS-d3s1: A security engineer is reviewing a Google Cloud project that processes customer records. The team must identif
- GCP-PCS-d3s1: A compliance team must protect a structured payment field while retaining the format expected by an existing a
- GCP-PCS-d3s1: An application team needs a central Google Cloud service to store application credentials, API keys, and other
- GCP-PCS-d3s1: A BigQuery analyst needs to ensure that users can query general business data while designated sensitive colum
- GCP-PCS-d3s1: A cloud architect is reviewing a Compute Engine instance that receives deployment settings and service credent
- GCP-PCS-d3s1: A healthcare analytics team needs to analyze customer records while limiting exposure of direct identifiers. T
- GCP-PCS-d3s1: A security administrator is reviewing permissions for BigQuery, Cloud Storage, and Cloud SQL. Each service con
- GCP-PCS-d3s1: A compliance officer must periodically scan a Google Cloud data store for sensitive content and notify the sec
- GCP-PCS-d3s1: A cloud engineer is hardening compute workloads that process customer information. A reviewer asks which metad
- GCP-PCS-d3s1: A platform team stores database credentials used by applications in Google Cloud. The credentials must be upda
- GCP-PCS-d3s1: As a cloud security engineer, a data analyst needs to query a BigQuery dataset while some rows contain records
- GCP-PCS-d3s1: A security administrator is rolling out sensitive data protection across uploaded image content. The team want
- GCP-PCS-d3s1: A healthcare application needs to retrieve an API credential for a database connection. The engineering team m
- GCP-PCS-d3s1: A customer support organization handles payment and identity documents across cloud applications. The security
- GCP-PCS-d3s1: A security administrator wants to standardize sensitive data protection across several business units that pro
- GCP-PCS-d3s1: A security engineer is reviewing a Cloud Storage bucket that contains customer records. The team must restrict
- GCP-PCS-d3s1: A team must find personal data inside a Cloud Storage bucket and mask it before analysts work with it, and the
- GCP-PCS-d3s2: A security architect is reviewing a new Google Cloud storage deployment and must document the platform's basel
- GCP-PCS-d3s2: A security engineer must let a regulated team manage encryption key rotation and revocation while using Google
- GCP-PCS-d3s2: A bank's policy requires encryption keys for a Google Cloud workload to remain outside Google Cloud while stil
- GCP-PCS-d3s2: A security team needs to reduce the potential impact of a compromised encryption key without changing applicat
- GCP-PCS-d3s2: A healthcare team is processing sensitive records in a Google Cloud environment and needs protection for infor
- GCP-PCS-d3s2: A security architect is selecting a key-management approach for a regulated Google Cloud workload. Which key t
- GCP-PCS-d3s2: A cloud engineer manages customer-managed encryption keys for regulated data. During a key compromise review, 
- GCP-PCS-d3s2: A platform team needs centralized control of cryptographic keys used by Google Cloud services. Which service s
- GCP-PCS-d3s2: A compliance team stores records in Cloud Storage and needs a policy that handles them as they age. Which use 
- GCP-PCS-d3s2: A security analyst reviews data movement between a browser and a Google Cloud service. Which statement accurat
- GCP-PCS-d3s2: You are migrating a workload to Google Cloud and need to retain control of its existing encryption keys. A sec
- GCP-PCS-d3s2: Your organization stores its encryption keys in an external hardware security module and wants supported Googl
- GCP-PCS-d3s2: A security engineer is comparing the assurance of Google Cloud software keys with hardware-backed protection f
- GCP-PCS-d3s2: A platform engineer must enable customer-managed encryption keys for supported Google Cloud resources and need
- GCP-PCS-d3s2: A healthcare team processes protected data in a Google Cloud environment and wants to reduce exposure while th
- GCP-PCS-d3s2: A security engineer reviews a new Google Cloud project and must determine how encryption at rest is handled be
- GCP-PCS-d3s2: A customer requires that the key protecting their data can be turned over on a schedule, and that the old key 
- GCP-PCS-d3s3: A company is preparing sensitive customer records for supervised machine learning in Google Cloud. Which requi
- GCP-PCS-d3s3: A team has deployed an AI model endpoint in Google Cloud and needs to restrict who can invoke it. Which combin
- GCP-PCS-d3s3: A customer runs model training on virtual machines in Google Cloud and must secure the operating systems, netw
- GCP-PCS-d3s3: A security architect is comparing deployment models for an AI application in Google Cloud. Which model assigns
- GCP-PCS-d3s3: What should be applied to model artifacts in storage?
- GCP-PCS-d3s3: A machine learning team is preparing training datasets for a production model and needs to identify sensitive 
- GCP-PCS-d3s3: A security analyst is reviewing an AI endpoint after reports of unusual activity. Which monitoring signals sho
- GCP-PCS-d3s3: A product team wants to limit the sensitive information included in training datasets and customer prompts whi
- GCP-PCS-d3s3: A security reviewer is assessing an AI agent before deployment to production and must examine how the agent ha
- GCP-PCS-d3s3: A cloud architect is planning a Gemini Enterprise Agent Platform deployment and must define the platform's sec
- GCP-PCS-d3s3: A company is preparing a Google Cloud environment for training an AI model on confidential datasets. The secur
- GCP-PCS-d3s3: A security engineer is designing a Google Cloud AI project that will process customer records. Before launch, 
- GCP-PCS-d3s3: A healthcare provider is deploying an AI workload on Google Cloud, where clinical records may be stored in spe
- GCP-PCS-d3s3: An engineering team exposes an AI inference API through a Google Cloud endpoint for internal applications. The
- GCP-PCS-d3s3: A company uses Vertex AI to host proprietary models and internal datasets. Product engineers need different ac
- GCP-PCS-d3s3: A security engineer is preparing a Google Cloud machine-learning training environment for sensitive company re
- GCP-PCS-d3s3: A company builds machine learning models on the platform and must control the data those models are trained on
- GCP-PCS-d4s1: A cloud platform team must let an application team deploy container images to Google Kubernetes Engine and Clo
- GCP-PCS-d4s1: A release engineering team builds and deploys applications through a CI/CD pipeline. Before promoting an artif
- GCP-PCS-d4s1: A security engineer is preparing virtual machines and container images for production. The team wants each art
- GCP-PCS-d4s1: A security operations team reviews Google Cloud resources across many projects and needs to identify configura
- GCP-PCS-d4s1: A governance team needs to define enforceable controls for resources across an organization’s folder and proje
- GCP-PCS-d4s1: A security engineer manages Google Cloud workloads across production environments. As new software vulnerabili
- GCP-PCS-d4s1: A security analyst uses Security Health Analytics in Google Cloud and needs to create detections tailored to t
- GCP-PCS-d4s1: A release engineer builds a container image that will run in Google Cloud. The security team requires evidence
- GCP-PCS-d4s1: A cloud administrator establishes approved configuration settings for virtual machines, firewall resources, an
- GCP-PCS-d4s1: A security team operates multiple Google Cloud environments with recurring controls and configuration changes.
- GCP-PCS-d4s1: A platform team is adding continuous delivery for a new application. Security reviews occur after code is merg
- GCP-PCS-d4s1: A security engineer is reviewing admission controls for a container image deployed to Google Kubernetes Engine
- GCP-PCS-d4s1: A security operations analyst receives a finding that a cloud resource has an approved, documented correction 
- GCP-PCS-d4s1: A cloud governance team wants to prevent resources from being created outside approved geographic locations. A
- GCP-PCS-d4s1: What is a benefit of hardened images?
- GCP-PCS-d4s1: A security engineer is establishing a production container deployment policy for a Google Kubernetes Engine cl
- GCP-PCS-d4s1: A team must ensure that only images built by its own pipeline are allowed to run in the cluster, and the rule 
- GCP-PCS-d4s2: A security administrator needs to determine which Google Cloud logs will show who performed a configuration ch
- GCP-PCS-d4s2: A reviewer is investigating who read a BigQuery table and who downloaded an object from Cloud Storage. Which G
- GCP-PCS-d4s2: After a connectivity incident, a cloud engineer needs to review communication patterns across VPC subnets and 
- GCP-PCS-d4s2: A security team must inspect live network packets from selected Compute Engine instances to investigate suspic
- GCP-PCS-d4s2: A security operations team wants to identify malicious activity within network traffic across a Google Cloud V
- GCP-PCS-d4s2: A cloud engineer must route audit logs from a production project to the company’s security archive while prese
- GCP-PCS-d4s2: A security team wants to collect log data from several projects and a folder into one destination for central 
- GCP-PCS-d4s2: During a cloud security review, a lead needs one place to inspect security findings across supported Google Cl
- GCP-PCS-d4s2: An incident responder investigates unusual activity and must review audit logs that may contain credentials, I
- GCP-PCS-d4s2: After a security event, a compliance team asks how long log records should remain available for investigation,
- GCP-PCS-d4s2: A security engineer is reviewing a Google Cloud project after a partner network reports suspicious traffic. Wh
- GCP-PCS-d4s2: An organization sends Google Cloud logs to its security information and event management platform so analysts 
- GCP-PCS-d4s2: A cloud administrator is asked to explain which records show who performed administrative activities and which
- GCP-PCS-d4s2: A security analyst receives several gigabytes of Google Cloud logs and needs to identify related events across
- GCP-PCS-d4s2: A security team has identified suspicious activity in Google Cloud and must coordinate actions from initial si
- GCP-PCS-d4s2: A security analyst reviews a Google Cloud project and needs to identify misconfigurations, vulnerabilities, an
- GCP-PCS-d4s2: A security team must keep audit logs for a regulated period and let an analyst search them afterwards, and the
- GCP-PCS-d5s1: A security architect is reviewing responsibility assignments for a new Google Cloud deployment. The team wants
- GCP-PCS-d5s1: During a Google Cloud design review, a compliance lead asks which controls the customer must implement for a r
- GCP-PCS-d5s1: A multinational company must keep regulated workloads within approved jurisdictions and demonstrate appropriat
- GCP-PCS-d5s1: A customer security manager is reviewing audit evidence for a regulated Google Cloud environment. The team nee
- GCP-PCS-d5s1: A Google Cloud customer operates a production environment containing sensitive records. The security policy re
- GCP-PCS-d5s1: A regulated company is deploying a customer analytics platform on Google Cloud. Data from one jurisdiction mus
- GCP-PCS-d5s1: A security architect is separating production, development, and regulated data environments within Google Clou
- GCP-PCS-d5s1: A compliance lead must show that administrators made approved changes and that security-relevant activity was 
- GCP-PCS-d5s1: An engineering team is translating a regulatory obligation into a Google Cloud design and must identify the te
- GCP-PCS-d5s1: A Google Cloud administrator needs to establish consistent guardrails for approved resource configurations acr
- GCP-PCS-d5s1: A security architect at a financial services company must map PCI DSS requirements to a new Google Cloud envir
- GCP-PCS-d5s1: A regulated organization has completed its initial Google Cloud compliance review, but workloads and configura
- GCP-PCS-d5s1: A healthcare provider is planning a new Google Cloud environment that must support a recognized compliance reg
- GCP-PCS-d5s1: A regulated organization reviews how Google personnel can access its cloud resources. It needs an audit trail 
- GCP-PCS-d5s1: A company is reviewing security duties for a Google Cloud deployment and wants an accurate statement of the sh
- GCP-PCS-d5s1: A security architect at a Google Cloud organization must support a regulated workload containing sensitive per
- GCP-PCS-d5s1: A regulated customer asks who at Google Cloud can read its data, and wants to approve that access before it ha

## What to hand back

The JSON object, exactly as specified above, with 40 questions in
it. Nothing else except the two short lines of self-check at the end.
