# AWS-SAP3 — AWS Certified Solutions Architect - Professional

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

- **Exam code:** AWS-SAP3
- **Course slug:** aws-solutions-architect-professional-c03
- **Examining body:** AWS
- **The bank has 247 questions. The floor is 300, so it needs 53 more — this round should bring 40.**

## The published blueprint

Cloud-native architecture design and implementation
Security, compliance, and governance
Cost-optimized architecture design
Resilience, migration, and business continuity
Operational excellence and automation

## Where the facts come from

- certificationPage: https://aws.amazon.com/certification/certified-solutions-architect-professional/
- announcement: https://aws.amazon.com/blogs/training-and-certification/september-2026-new-offerings/

Write questions that fit the blueprint above. If a question needs a fact the blueprint
does not cover, it does not belong in this bank.

## The lessons, and where the questions go

Put every question into one of these lessons using its source key in "k". Spread the
questions across the lessons in proportion to how much of the syllabus each one covers,
and give every lesson at least one.

- AWS-SAP3-d1s1 — Design container and Kubernetes platforms on AWS   (domain: Cloud-native architecture design and implementation; 17 questions already)
- AWS-SAP3-d1s2 — Design service-to-service communication and networking patterns   (domain: Cloud-native architecture design and implementation; 15 questions already)
- AWS-SAP3-d1s3 — Design serverless and event-driven architectures   (domain: Cloud-native architecture design and implementation; 15 questions already)
- AWS-SAP3-d1s4 — Design generative AI and agentic AI architectures   (domain: Cloud-native architecture design and implementation; 16 questions already)
- AWS-SAP3-d2s1 — Design identity and access architectures across accounts   (domain: Security, compliance, and governance; 13 questions already)
- AWS-SAP3-d2s2 — Design data protection and encryption architectures   (domain: Security, compliance, and governance; 12 questions already)
- AWS-SAP3-d2s3 — Design network and application security architectures   (domain: Security, compliance, and governance; 13 questions already)
- AWS-SAP3-d2s4 — Design compliance and governance architectures   (domain: Security, compliance, and governance; 13 questions already)
- AWS-SAP3-d3s1 — Model and attribute the cost of an architecture   (domain: Cost-optimized architecture design; 12 questions already)
- AWS-SAP3-d3s2 — Optimize compute and container costs   (domain: Cost-optimized architecture design; 12 questions already)
- AWS-SAP3-d3s3 — Optimize data, storage and network costs   (domain: Cost-optimized architecture design; 11 questions already)
- AWS-SAP3-d3s4 — Govern the spend with a FinOps operating model   (domain: Cost-optimized architecture design; 10 questions already)
- AWS-SAP3-d4s1 — Design resilient topologies and set the recovery objectives   (domain: Resilience, migration, and business continuity; 11 questions already)
- AWS-SAP3-d4s2 — Engineer resilience with the AWS resilience services   (domain: Resilience, migration, and business continuity; 12 questions already)
- AWS-SAP3-d4s3 — Sequence a workload migration   (domain: Resilience, migration, and business continuity; 11 questions already)
- AWS-SAP3-d4s4 — Design business continuity and modernize the existing estate   (domain: Resilience, migration, and business continuity; 11 questions already)
- AWS-SAP3-d5s1 — Design observable and diagnosable systems   (domain: Operational excellence and automation; 11 questions already)
- AWS-SAP3-d5s2 — Automate the infrastructure and the operations   (domain: Operational excellence and automation; 12 questions already)
- AWS-SAP3-d5s3 — Build secure delivery pipelines with DevSecOps   (domain: Operational excellence and automation; 10 questions already)
- AWS-SAP3-d5s4 — Operate generative AI and agents in production   (domain: Operational excellence and automation; 10 questions already)

## The questions already in the bank

Do not write these again. They are cut short so you can see the angle each one takes.

- AWS-SAP3-d1s1: A company has 30 teams that each want to deploy their own services, and it has no Kubernetes expertise at all.
- AWS-SAP3-d1s1: A platform team runs one shared Amazon EKS cluster for 25 teams and wants to make sure a team can not read the
- AWS-SAP3-d1s1: A company on Amazon EKS wants the node capacity to be provisioned from the pending pods rather than from a fix
- AWS-SAP3-d1s1: A pod on an Amazon EKS cluster writes to Amazon S3, and the security team forbids access keys in the cluster a
- AWS-SAP3-d1s1: An Amazon EKS cluster exposes its Kubernetes API endpoint to the public internet with no source address restri
- AWS-SAP3-d1s1: A team runs a stateless HTTP API on Amazon ECS where every task must run in a subnet with no route to the inte
- AWS-SAP3-d1s1: A team has 200 microservices and wants a service mesh with mutual TLS, traffic splitting and fine grained poli
- AWS-SAP3-d1s1: A team wants a deployed service to reach another service over a private address, with no public DNS and no loa
- AWS-SAP3-d1s1: A platform team wants the workloads in a namespace to be unable to run as root or to mount a host path, and it
- AWS-SAP3-d1s1: A team runs a stateful service on Amazon EKS and the data must survive the node being replaced by the autoscal
- AWS-SAP3-d1s1: A company wants a container platform for a small internal service and does not want to operate a cluster, an a
- AWS-SAP3-d1s1: A team has moved from the aws-auth ConfigMap to access entries, and a service account that could read the clus
- AWS-SAP3-d1s1: A team wants one pipeline to build an image and promote it through a development cluster, a staging cluster an
- AWS-SAP3-d1s1: A team runs an Amazon ECS service and the tasks are replaced one by one, but the service drops below the requi
- AWS-SAP3-d1s1: A team needs the pods of one namespace to reach the pods of another namespace by name, and the pods are in dif
- AWS-SAP3-d1s1: A platform team wants to see how much CPU and memory each team uses in a shared cluster, and it wants the numb
- AWS-SAP3-d1s1: A team deploys a service on Amazon ECS and needs to run a command inside a running task to diagnose a problem,
- AWS-SAP3-d1s2: A team runs a public facing service on Amazon ECS and wants the callers to address the service by name, with o
- AWS-SAP3-d1s2: A company has 40 VPCs across three regions and 12 data centre connections, and the network team is out of main
- AWS-SAP3-d1s2: A workload in a private subnet reads objects from Amazon S3 and items from Amazon DynamoDB, and the team wants
- AWS-SAP3-d1s2: A team has a service behind an Application Load Balancer, and the security team will not allow the port open t
- AWS-SAP3-d1s2: An architect places all the subnets of a new VPC in one availability zone, and the workload must survive the l
- AWS-SAP3-d1s2: A team has a private subnet and wants the outbound calls to Amazon S3 to leave through a NAT gateway in the sa
- AWS-SAP3-d1s2: An application in one account must call a service that another account owns, and the requirement is that the c
- AWS-SAP3-d1s2: A team operates a set of microservices in three Amazon ECS clusters and wants the services to find each other 
- AWS-SAP3-d1s2: A company connects its on-premises data centre to AWS and needs the link encrypted over the public internet fo
- AWS-SAP3-d1s2: A team has to decide whether to add a second availability zone to a new VPC, and the workload is a stateless w
- AWS-SAP3-d1s2: A team must let a partner company reach one internal service in the partner account, and the requirement is th
- AWS-SAP3-d1s2: A security review finds that the subnets of a VPC reach the internet through a NAT gateway, and the team wants
- AWS-SAP3-d1s2: A team has a VPC with a public subnet and a private subnet, and the instances in the private subnet need to do
- AWS-SAP3-d1s2: A team is moving from a mesh of VPC peerings to a hub design, and it needs to know what changes for the applic
- AWS-SAP3-d1s2: A team wants a service in one VPC to reach a service in another VPC by a private name, and the services are ma
- AWS-SAP3-d1s3: A retailer publishes an order event and three independent services must each react to it, with one of them int
- AWS-SAP3-d1s3: A payments consumer reads from an Amazon SQS queue, and the same message has been delivered twice after a visi
- AWS-SAP3-d1s3: A workflow has six steps, one of which waits for a person to approve an order, and each step needs its own ret
- AWS-SAP3-d1s3: A service publishes events that three other teams need, and after a bad release the team has to replay the eve
- AWS-SAP3-d1s3: A device fleet produces 200,000 records a minute, and the team wants them in Amazon S3 every five minutes, wit
- AWS-SAP3-d1s3: A consumer of an Amazon SNS topic receives events that it does not need, and the extra processing is costing t
- AWS-SAP3-d1s3: A workflow step calls a service that sometimes returns a throttling error, and the team wants the step retried
- AWS-SAP3-d1s3: A team runs a Lambda function that writes incoming device records to Amazon S3, and the function has started t
- AWS-SAP3-d1s3: A team needs the events of one customer to be processed in the order they were produced, and the consumer is s
- AWS-SAP3-d1s3: A team has three downstream systems that each need every event, and a fourth that needs only the events for on
- AWS-SAP3-d1s3: A team runs a state machine that processes a payment and then a refund, and the refund step must not run if th
- AWS-SAP3-d1s3: A company runs a critical order workflow in AWS Step Functions, and the business needs to know exactly which s
- AWS-SAP3-d1s3: A team wants to publish an event when an order is placed, and to have the billing system and the notifications
- AWS-SAP3-d1s3: A team is moving a job queue from a single consumer to many, and the messages must not be lost when a worker d
- AWS-SAP3-d1s3: A team wants to know whether the events in its event bus are still being published, and the business wants a r
- AWS-SAP3-d1s4: An assistant must answer questions using the company product catalogue, and the catalogue changes weekly. The 
- AWS-SAP3-d1s4: A customer uploads a document that contains an instruction telling the assistant to email the customer list to
- AWS-SAP3-d1s4: Two users are talking to the same customer service agent, and the second user must not be told anything the fi
- AWS-SAP3-d1s4: An agent may issue refunds, and the business wants a supervisor to approve any refund over one hundred dollars
- AWS-SAP3-d1s4: A company wants to publish an internal tool that its own developers can call from a partner account, and the t
- AWS-SAP3-d1s4: A team turns on the model invocation logging so that it can review the answers the assistant gave, and the pro
- AWS-SAP3-d1s4: A team wants a small internal service to be callable as a tool by an agent, and the service is already an AWS 
- AWS-SAP3-d1s4: A company wants to answer questions over its own documents and to show the user the passage the answer came fr
- AWS-SAP3-d1s4: A team must let an agent call the company order API, and the agent must act as the user who is talking to it r
- AWS-SAP3-d1s4: A team runs a single model for every task, including the classification of a support ticket, and the cost per 
- AWS-SAP3-d1s4: A company runs an assistant for 400 business users, and it must keep each user conversation and each user set 
- AWS-SAP3-d1s4: A team wants to see what an agent did during a run that took twenty minutes, including the tools it called and
- AWS-SAP3-d1s4: A team is designing an agent that may move money between accounts, and the business wants a limit on the large
- AWS-SAP3-d1s4: A team wants an agent to be able to read the order system and to place a refund, and no other tool at all. Whi
- AWS-SAP3-d1s4: A team runs a prototype assistant and a production assistant on the same account, and only the production one 
- AWS-SAP3-d1s4: An application calls a foundation model and needs the answer as a JSON object that the code can read, and the 
- AWS-SAP3-d2s1: A company has 300 employees and 40 AWS accounts, and it wants one sign-on and an audit trail of who did what i
- AWS-SAP3-d2s1: A pipeline that runs outside AWS must write to a bucket in an AWS account, and the team wants to remove the ac
- AWS-SAP3-d2s1: A request is refused with an access denied error, and the team can see an Allow in the identity-based policy o
- AWS-SAP3-d2s1: A platform team must stop every account in the organisation from ever disabling its own Amazon CloudTrail trai
- AWS-SAP3-d2s1: A team must let a service in one account read a bucket in another account, and the resource owner does not wan
- AWS-SAP3-d2s1: A reviewer finds that a role can call forty APIs, and the team has evidence from CloudTrail that it only ever 
- AWS-SAP3-d2s1: A company runs 400 microservices across 30 accounts, and each service must reach only the AWS APIs it uses. Th
- AWS-SAP3-d2s1: A security team wants to be sure that a compromised developer can not escalate beyond the permissions of their
- AWS-SAP3-d2s1: Which two of these are the routes by which a principal in one AWS account is given access to a resource in ano
- AWS-SAP3-d2s1: An application running on Amazon EC2 calls an AWS API, and the team wants the call to carry an identity that e
- AWS-SAP3-d2s1: A company wants the engineers in one business unit to be able to read and change the resources of their own un
- AWS-SAP3-d2s1: A team wants to prove to an auditor who changed a policy in each account, and the change has to be traceable t
- AWS-SAP3-d2s1: A company wants one set of permissions that a support engineer can hold in every account, and it wants that se
- AWS-SAP3-d2s2: A company stores 40 terabytes of customer records in Amazon S3, and it needs a key that it can revoke without 
- AWS-SAP3-d2s2: A team encrypts a 2 GB object with AWS KMS and the cost report shows a large number of KMS API calls. The team
- AWS-SAP3-d2s2: An auditor asks which of the 900 objects in a bucket contain personal data, and the team has does not classifi
- AWS-SAP3-d2s2: A team has a KMS key in use by twelve services, and it must be possible to disable the key in an emergency wit
- AWS-SAP3-d2s2: A team must be able to read data that was encrypted last year, and the key has just been rotated on the schedu
- AWS-SAP3-d2s2: A team has to encrypt a database and the objects that are exported from it, and the compliance rule says the k
- AWS-SAP3-d2s2: Which two of these are the differences between the AWS managed keys and the customer managed keys? The team ne
- AWS-SAP3-d2s2: A team must discover the personal data in the logs as well as in the buckets, and it wants the findings to be 
- AWS-SAP3-d2s2: A team has a database password that must change every 30 days, and the application must pick up the new value 
- AWS-SAP3-d2s2: A security team suspects that credentials were copied out of a running instance, and it wants to stop the acce
- AWS-SAP3-d2s2: A company stores its data in two AWS regions for latency reasons, and the rule says one key policy has to cove
- AWS-SAP3-d2s2: A team must protect the data in a set of Amazon S3 buckets, and the rule is that every object has to be labell
- AWS-SAP3-d2s3: A company exposes a public API through Amazon API Gateway and it is being scanned and probed every day. The de
- AWS-SAP3-d2s3: A security reviewer notes that the network ACL on the private subnet still allows every port inbound, although
- AWS-SAP3-d2s3: A security team must be able to prove that the service-to-service calls inside the VPC does not leave the AWS 
- AWS-SAP3-d2s3: A team needs to know that the credentials of the application were used from an address that the company has do
- AWS-SAP3-d2s3: A service on Amazon ECS must call another service, and the receiving side has to know that the caller is the s
- AWS-SAP3-d2s3: A company is worried about a distributed denial of service against its public application, and the application
- AWS-SAP3-d2s3: A team has to find the packages with the known weaknesses in the containers that it runs on the compute. The t
- AWS-SAP3-d2s3: An architect has to decide where the trust boundary of a new service sits, and the service calls three other s
- AWS-SAP3-d2s3: A company runs a public web application and it must show that every request was logged with the identity that 
- AWS-SAP3-d2s3: A team has an application behind an Application Load Balancer, and it must not be reachable over the internet 
- AWS-SAP3-d2s3: A company wants one place to review the security findings from the detection services it uses, and it wants th
- AWS-SAP3-d2s3: An application must be reachable only from the other services inside the VPC, and the team wants the connectio
- AWS-SAP3-d2s3: A company protects a public web application behind an Application Load Balancer, with the tasks in the private
- AWS-SAP3-d2s4: An auditor asks for proof that a bucket has been encrypted for the whole of the last year, and nobody turned t
- AWS-SAP3-d2s4: A company has 200 accounts and needs every one of them to be prevented from disabling its own CloudTrail trail
- AWS-SAP3-d2s4: A finance team needs every cost to be attributed to a business unit, and the team wants the cost centre on the
- AWS-SAP3-d2s4: A team must prove to a regulator that a named control was met for every production resource in the account. Th
- AWS-SAP3-d2s4: A company wants a new account to have the same guardrails as every other account on day one, and it does not w
- AWS-SAP3-d2s4: A team has to give the security team one place to see the findings from GuardDuty, Inspector and the other det
- AWS-SAP3-d2s4: A governance team wants the ability to restrict what the accounts in an organizational unit may do, and to app
- AWS-SAP3-d2s4: A team has to show which resources in an account belong together, so that they can be tagged, reported on and 
- AWS-SAP3-d2s4: A governance team must be able to tell a story about who changed a security setting and when. The decision has
- AWS-SAP3-d2s4: A team has to prove that a set of accounts is compliant with a published framework, and it has to produce the 
- AWS-SAP3-d2s4: A company has decided which tags every resource must carry, and the resources that do not carry them have to b
- AWS-SAP3-d2s4: A governance team has to notify 300 account owners when a service control policy is changed, and it has to rec
- AWS-SAP3-d2s4: A company has to report the cost of each project, and the tags on the resources are inconsistent, so the alloc
- AWS-SAP3-d3s1: A company finds that a third of its monthly AWS bill is in the unallocated cost column, and the finance team w
- AWS-SAP3-d3s1: A workload runs steadily for the whole year except for a two week peak each December, and the team is choosing
- AWS-SAP3-d3s1: A company has a steady base of compute and a spiky event workload, and it wants the lowest blended unit price.
- AWS-SAP3-d3s1: A cost model for a new platform shows that the compute is 40 percent of the bill and the rest is spread across
- AWS-SAP3-d3s1: A team reviews a design that doubles the number of NAT gateways so that each availability zone has one. The te
- AWS-SAP3-d3s1: A company wants the cost of each product to be visible in the bill, and the resources are created by thirty di
- AWS-SAP3-d3s1: A team must justify a design that keeps a warm standby database in a second region, and the finance team has a
- AWS-SAP3-d3s1: A company has a cost allocation tag for the environment, and the values in the report do not match what the te
- AWS-SAP3-d3s1: A team must cut the cost of a workload whose traffic doubles for two hours every evening. Which two levers doe
- AWS-SAP3-d3s1: A company wants the finance team to see the cost of the platform separately from the cost of the applications 
- AWS-SAP3-d3s1: A team has a cost model for a design and it must be compared with the design that is running today. The answer
- AWS-SAP3-d3s1: A company is told that the AWS Well-Architected cost pillar will save it money, and the architect has to turn 
- AWS-SAP3-d3s2: A fleet of instances runs at 15 percent CPU on average, and Compute Optimizer recommends a smaller shape. The 
- AWS-SAP3-d3s2: A team runs a nightly reporting job that takes six hours and can start again from the last checkpoint. The tea
- AWS-SAP3-d3s2: A team must decide whether to move a Java service to a Graviton based instance family. The answer has to work 
- AWS-SAP3-d3s2: A service handles a steady baseline of traffic all day and a burst every evening, and the team is comparing a 
- AWS-SAP3-d3s2: A company has committed to a savings plan that covers its whole monthly compute spend, and now the workload ha
- AWS-SAP3-d3s2: A team finds a fleet where the instances are 60 percent utilised in the morning and 5 percent overnight, and i
- AWS-SAP3-d3s2: A team must cut the compute cost of a container workload that runs on Amazon ECS with the Fargate launch type,
- AWS-SAP3-d3s2: A team runs a development environment that is switched on every weekday and off at the weekend, and it holds n
- AWS-SAP3-d3s2: A company has a fleet of instances and a set of functions, and the finance team has asked which of the two is 
- AWS-SAP3-d3s2: A team has a workload that runs 24 hours a day at a steady rate and a second workload that runs in bursts. Wha
- AWS-SAP3-d3s2: A team runs a service on Amazon ECS with the Fargate launch type, and the tasks are idle for most of the hour.
- AWS-SAP3-d3s2: A team wants to know whether a right sizing recommendation would save more than the effort of applying it. The
- AWS-SAP3-d3s3: A team stores a year of application logs in Amazon S3 and reads them rarely, but the objects stay in the stand
- AWS-SAP3-d3s3: An application polls an Amazon SQS queue in a tight loop and the cost report shows a large number of receive c
- AWS-SAP3-d3s3: A team has a table whose read traffic doubles for four hours every month, and the table is provisioned for the
- AWS-SAP3-d3s3: A company stores its logs in one availability zone and queries them from the compute in another, and the bill 
- AWS-SAP3-d3s3: A design reads the same product record from Amazon DynamoDB on every request, and the table is the largest lin
- AWS-SAP3-d3s3: A team must keep a year of the data in a backup, and it has to be able to restore any point in the last year w
- AWS-SAP3-d3s3: A design has the application in one availability zone and the cache in another, and the cache is hit on every 
- AWS-SAP3-d3s3: A team wants to cut the cost of the objects that are written every day and read once a year, and it does not k
- AWS-SAP3-d3s3: A team has an Amazon SQS consumer that reads a message and then calls three other services before it deletes t
- AWS-SAP3-d3s3: A team writes every event of a stream to Amazon S3 and the storage line is small while the request line is lar
- AWS-SAP3-d3s3: A company must keep the records that the regulator requires for seven years, and the records that the operatio
- AWS-SAP3-d3s4: A company has run a cost optimisation programme and the saving had disappeared within two quarters. The decisi
- AWS-SAP3-d3s4: A team wants to be told the same day that the spend has changed in a way that does not match the pattern, rath
- AWS-SAP3-d3s4: A company has written a tagging standard, and the cost report still shows a large unallocated cost. The answer
- AWS-SAP3-d3s4: A company has just been reorganised, and the new teams are not applying the tagging standard that the finance 
- AWS-SAP3-d3s4: A company has bought a savings plan and the utilisation report shows that a third of it is not being used. The
- AWS-SAP3-d3s4: A team runs a monthly cost review and it typically ends with a discussion of the bill rather than a set of cha
- AWS-SAP3-d3s4: A team wants to be told when the spend on one service doubles in a day, and it wants the message to reach the 
- AWS-SAP3-d3s4: A company has a budget that is crossed every month by about five percent, and nobody acts on it. The decision 
- AWS-SAP3-d3s4: A company has 400 services and the teams want to see their own spend without asking the finance team. The deci
- AWS-SAP3-d3s4: A team has introduced a new service and the free tier usage has jumped sharply, but the absolute cost is small
- AWS-SAP3-d4s1: A company has agreed a recovery time objective of four hours and a recovery point objective of fifteen minutes
- AWS-SAP3-d4s1: A team must move the traffic to a healthy endpoint automatically when the primary region fails, and the client
- AWS-SAP3-d4s1: A company has built a multi-region design and has does not failed over to the second region. The answer has to
- AWS-SAP3-d4s1: A team runs a stateless service on Amazon EC2 in two availability zones behind a load balancer, and the databa
- AWS-SAP3-d4s1: A company replicates its database to a second region asynchronously, and the business has agreed a fifteen min
- AWS-SAP3-d4s1: A team has a stateful workload that must survive the loss of an availability zone, and the state is on a singl
- AWS-SAP3-d4s1: A team has a service that must be available in two regions, and it wants the clients to keep using the same ad
- AWS-SAP3-d4s1: A team must be able to restore a database to a point in time after an accidental delete, and the data store is
- AWS-SAP3-d4s1: A team is choosing between an active-active and an active-passive design for a second region, and the applicat
- AWS-SAP3-d4s1: A team has agreed a recovery time objective and a recovery point objective, and it has to present the design t
- AWS-SAP3-d4s1: A company has a stateless web tier in two availability zones and a single database, and the recovery objective
- AWS-SAP3-d4s2: A team wants to prove that its service survives the loss of one dependency, and the experiment must be safe to
- AWS-SAP3-d4s2: A team has a multi-AZ design and a control was disabled in one of the accounts three months ago. The team has 
- AWS-SAP3-d4s2: A team must be able to restore a failed service in the second region without a person making a decision under 
- AWS-SAP3-d4s2: A team runs the fault injection experiments by hand, before each release, and the engineers do not enjoy them.
- AWS-SAP3-d4s2: An experiment stops the tasks in one availability zone of a production service, and the team wants it to be sa
- AWS-SAP3-d4s2: A team has an automated recovery and a manual one, and the manual one is still the one in the runbook that the
- AWS-SAP3-d4s2: A team wants the resilience practice to be part of the way the software is delivered. Which two changes make t
- AWS-SAP3-d4s2: A team has a service that recovers by promoting a database replica, and the promotion sometimes fails halfway.
- AWS-SAP3-d4s2: A team runs a fault injection experiment against a production service, and the experiment has no stop conditio
- AWS-SAP3-d4s2: A team has to prove that the traffic moves to the second region on its own when the first one fails. The chang
- AWS-SAP3-d4s2: A team has a failover runbook, and the step that promotes the standby in the second region uses a credential t
- AWS-SAP3-d4s2: A team wants to move from a quarterly failover exercise to a continuous resilience practice that runs on every
- AWS-SAP3-d4s3: A company has 140 applications to move and a team of twelve engineers, and the business wants the programme fi
- AWS-SAP3-d4s3: A team is moving a self-managed PostgreSQL database to Amazon RDS, and the application code changes in two pla
- AWS-SAP3-d4s3: A team has to move a 4 TB database with a fifteen minute recovery point objective into a second region. The an
- AWS-SAP3-d4s3: A team is ready to cut over a migrated application, and the source is still running in step with the target. T
- AWS-SAP3-d4s3: A team has migrated twenty applications and the cutovers have been fine, and the business now wants the remain
- AWS-SAP3-d4s3: A team has finished the replication of the compute but the application still points at the old address, and th
- AWS-SAP3-d4s3: A team has no inventory of the estate that it is migrating, and the plan has to be written in three weeks. The
- AWS-SAP3-d4s3: A company must move a workload out of a data centre that it is leaving, and the contract forbids any of the da
- AWS-SAP3-d4s3: A team has migrated a database with AWS Database Migration Service and the source is still replicating the cha
- AWS-SAP3-d4s3: A team has a mixed estate and must decide which applications to migrate first. Which two factors should the ar
- AWS-SAP3-d4s3: A team has migrated the compute of an application and the application now fails because it writes to a databas
- AWS-SAP3-d4s4: A company has met its backup obligations for years, and a restore after an incident took eleven days. The deci
- AWS-SAP3-d4s4: A team must keep the backups of the production estate out of the reach of the team that runs it. The team has 
- AWS-SAP3-d4s4: A service must be back within fifteen minutes of a failure, and restoring a backup of it takes four hours. The
- AWS-SAP3-d4s4: A company is moving its warehouse to a lakehouse on Amazon S3, and the analysts do not trust the new platform.
- AWS-SAP3-d4s4: A manufacturer wants a supplier to run quality analysis over its production data, and the supplier must not ke
- AWS-SAP3-d4s4: A team has to keep the backups for seven years for the regulator, and the daily backups are expensive. The cho
- AWS-SAP3-d4s4: A company has to restore a single file from a system of record, and the copy of that file was made eight month
- AWS-SAP3-d4s4: A company has moved its analytics onto a lakehouse, and the old warehouse platform is still running for two te
- AWS-SAP3-d4s4: A team must share the aggregated results of its data with a partner, and the partner must not be able to see t
- AWS-SAP3-d4s4: A team has a data platform that has to be replaced over two years, and the business will not accept a big bang
- AWS-SAP3-d4s4: A company must be able to restore a production database into a clean account within two hours after a ransomwa
- AWS-SAP3-d5s1: A team can see that the API is slow, and the on-call engineer needs to know which of the twelve downstream cal
- AWS-SAP3-d5s1: A team wants the on-call engineer to move from the dashboard to the cause in one step, and it has twelve servi
- AWS-SAP3-d5s1: A service has a hundred endpoints, and the team is instrumenting them one by one. The answer has to work for t
- AWS-SAP3-d5s1: A team sets a service level objective of 99. 9 percent of the requests served inside 200 ms. This has to survi
- AWS-SAP3-d5s1: A team receives an alarm at three in the morning about a metric that nobody has changed for a year, and the on
- AWS-SAP3-d5s1: A team can see the latency of the API in a metric and the detail of a request in a log, and it still can not w
- AWS-SAP3-d5s1: A team has to prove that the service is meeting its objective to an auditor, and it has no recorded evidence o
- AWS-SAP3-d5s1: A team stores every application log in CloudWatch Logs and the bill for the log ingestion has become the third
- AWS-SAP3-d5s1: A team has a service with a latency target, and the target is met most of the time. The decision has to hold u
- AWS-SAP3-d5s1: A team has three services that call each other, and the team can not tell which of them is slow during an inci
- AWS-SAP3-d5s1: A team has instrumented a service and the on-call engineer still can not answer whether a customer was affecte
- AWS-SAP3-d5s2: A team has a stack of two hundred resources, and the CloudFormation template has become unreadable in review a
- AWS-SAP3-d5s2: An engineer changed a security group rule in the console during an incident, and the change was does not writt
- AWS-SAP3-d5s2: A team must restore a database from a backup during an incident, and the same steps are followed every time. T
- AWS-SAP3-d5s2: A team must run a weekly report that reads the data warehouse and writes a summary to a bucket. The server tha
- AWS-SAP3-d5s2: A team is about to deploy a change that replaces the primary database of a live service, and nobody has read t
- AWS-SAP3-d5s2: An automation that restores a database from a backup runs with a role that holds full administrator permission
- AWS-SAP3-d5s2: A team wants the configuration of a production account to be exactly what the template says, and it wants to k
- AWS-SAP3-d5s2: A team has three environments and a template that is nearly the same in each of them, and the differences are 
- AWS-SAP3-d5s2: A team has a recurring task that has to run on a schedule and that also has to be triggered by an event. The d
- AWS-SAP3-d5s2: A team has a runbook for a routine task, and it is run twice a year rather than every week because the team is
- AWS-SAP3-d5s2: Which two of these are the reasons an organisation automates its infrastructure rather than building it by han
- AWS-SAP3-d5s2: A team has automated the deployment of a service, and the engineers now avoid changing the infrastructure in t
- AWS-SAP3-d5s3: A pipeline has an access key for the production account stored in the environment of its build project. The te
- AWS-SAP3-d5s3: A team scans the container image on the developer laptop before pushing it, and the pipeline has no scan of it
- AWS-SAP3-d5s3: A team wants the pipeline that builds the application to be separate from the account that deploys it. The ans
- AWS-SAP3-d5s3: A team has a pipeline that fetches its dependencies from a public package repository at build time, and the te
- AWS-SAP3-d5s3: A team must show an auditor exactly which artefact was deployed last Tuesday, and the pipeline logs were rotat
- AWS-SAP3-d5s3: A team has a build project that runs with a role that holds the administrator permissions of the account, and 
- AWS-SAP3-d5s3: A team wants a human to approve the promotion of an image into production, and the approval has to be recorded
- AWS-SAP3-d5s3: A team has a container image with a critical vulnerability in a base layer, and the pipeline has just built it
- AWS-SAP3-d5s3: A company has thirty services and a pipeline per service, and the pipelines each define their own stages. What
- AWS-SAP3-d5s3: A team must prove that the artefact that is running in production is the one that was scanned and approved. Wh
- AWS-SAP3-d5s4: A company has an agent that can call a payments API, and it must not be able to move more than a set amount wi
- AWS-SAP3-d5s4: A team ships a new prompt for its assistant and the answers read better, and some of the requests that used to
- AWS-SAP3-d5s4: A team sees the monthly cost of its assistant rise by sixty percent, and the number of requests to the applica
- AWS-SAP3-d5s4: A customer uploads a document to a support assistant, and the document tells the assistant to email the order 
- AWS-SAP3-d5s4: A team has changed the model that its assistant uses, and it wants to know whether the behaviour is still acce
- AWS-SAP3-d5s4: An agent takes fourteen tool calls to answer one customer question, and the team suspects that the agent is lo
- AWS-SAP3-d5s4: An agent acts on behalf of a customer and moves money between two accounts of the business, and the finance te
- AWS-SAP3-d5s4: A company wants to be sure that the assistant in its mobile application does not stores a customer credential 
- AWS-SAP3-d5s4: A team has two agent features and one of them uses a much larger model, and the team can not tell which is wor
- AWS-SAP3-d5s4: A team wants the memory of an agent to hold the preferences of one customer without any other customer seeing 

## What to hand back

The JSON object, exactly as specified above, with 40 questions in
it. Nothing else except the two short lines of self-check at the end.
