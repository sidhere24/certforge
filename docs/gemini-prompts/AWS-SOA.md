# AWS-SOA — AWS Certified CloudOps Engineer – Associate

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

- **Exam code:** AWS-SOA
- **Course slug:** aws-cloudops-associate
- **Examining body:** AWS
- **The bank has 210 questions. The floor is 300, so it needs 90 more — this round should bring 40.**

## The published blueprint

Monitoring, Logging, Analysis, Remediation, and Performance Optimization (22%)
Reliability and Business Continuity (22%)
Deployment, Provisioning, and Automation (22%)
Security and Compliance (16%)
Networking and Content Delivery (18%)

## Where the facts come from

- examGuide: https://docs.aws.amazon.com/aws-certification/latest/sysops-administrator-associate-03/sysops-administrator-associate-03.html
- certificationPage: https://aws.amazon.com/certification/certified-cloudops-engineer-associate/
- practiceExam: https://skillbuilder.aws/category/exam-prep/cloudops-engineer-associate-SOA-C03

Write questions that fit the blueprint above. If a question needs a fact the blueprint
does not cover, it does not belong in this bank.

## The lessons, and where the questions go

Put every question into one of these lessons using its source key in "k". Spread the
questions across the lessons in proportion to how much of the syllabus each one covers,
and give every lesson at least one.

- SOA-C03-d1s1 — Implement metrics, alarms, and filters by using AWS monitoring and logging services   (domain: Domain 1: Monitoring, Logging, Analysis, Remediation, and Performance Optimization (22%); 16 questions already)
- SOA-C03-d1s2 — Identify and remediate issues by using monitoring and availability metrics   (domain: Domain 1: Monitoring, Logging, Analysis, Remediation, and Performance Optimization (22%); 15 questions already)
- SOA-C03-d1s3 — Implement performance optimization strategies for compute, storage, and database resources   (domain: Domain 1: Monitoring, Logging, Analysis, Remediation, and Performance Optimization (22%); 15 questions already)
- SOA-C03-d2s1 — Implement scalability and elasticity   (domain: Domain 2: Reliability and Business Continuity (22%); 16 questions already)
- SOA-C03-d2s2 — Implement highly available and resilient environments   (domain: Domain 2: Reliability and Business Continuity (22%); 15 questions already)
- SOA-C03-d2s3 — Implement backup and restore strategies   (domain: Domain 2: Reliability and Business Continuity (22%); 15 questions already)
- SOA-C03-d3s1 — Create and manage images, stacks and code-defined infrastructure   (domain: Domain 3: Deployment, Provisioning, and Automation (22%); 16 questions already)
- SOA-C03-d3s2 — Share resources across accounts and regions, and choose deployment strategies   (domain: Domain 3: Deployment, Provisioning, and Automation (22%); 15 questions already)
- SOA-C03-d3s3 — Automate the management of existing resources   (domain: Domain 3: Deployment, Provisioning, and Automation (22%); 15 questions already)
- SOA-C03-d4s1 — Implement and manage security and compliance tools and policies   (domain: Domain 4: Security and Compliance (16%); 16 questions already)
- SOA-C03-d4s2 — Implement strategies to protect data and infrastructure   (domain: Domain 4: Security and Compliance (16%); 17 questions already)
- SOA-C03-d5s1 — Implement and optimize networking features and connectivity   (domain: Domain 5: Networking and Content Delivery (18%); 13 questions already)
- SOA-C03-d5s2 — Configure domains, DNS services, and content delivery   (domain: Domain 5: Networking and Content Delivery (18%); 13 questions already)
- SOA-C03-d5s3 — Troubleshoot network connectivity issues   (domain: Domain 5: Networking and Content Delivery (18%); 13 questions already)

## The questions already in the bank

Do not write these again. They are cut short so you can see the angle each one takes.

- SOA-C03-d1s1: A platform team must page only when two conditions hold at once: an EC2 instance's CPU utilization stays above
- SOA-C03-d1s1: An operations team wants a CPU alarm that evaluates a five-minute metric across a full day before it pages any
- SOA-C03-d1s1: A composite alarm already fires when its rule expression is satisfied, and the team now wants that alarm to re
- SOA-C03-d1s1: After an incident, an engineer needs to reconstruct exactly when a CloudWatch alarm changed state during the p
- SOA-C03-d1s1: A team wants to know exactly how often CloudWatch invokes the actions configured on an alarm, because their ru
- SOA-C03-d1s1: An on-call engineer gets no page for a CPU alarm that has shown ALARM for ten minutes. The alarm's action targ
- SOA-C03-d1s1: An alarm watches DynamoDB ThrottledRequests, a metric that only publishes data points when throttling actually
- SOA-C03-d1s1: A team wants an alarm on error patterns inside its Lambda logs without writing a metric filter for every possi
- SOA-C03-d1s1: A managed service provider must raise alarms on metrics that live in each customer account, while keeping the 
- SOA-C03-d1s1: A shared-services team creates cross-account alarms that combine two metrics with a math expression, and the c
- SOA-C03-d1s1: An operations team installs the CloudWatch agent on EC2 instances that already publish the standard EC2 metric
- SOA-C03-d1s1: The team manages the CloudWatch agent with a version-controlled JSON configuration file that they copy to ever
- SOA-C03-d1s1: The operations team wants one dashboard summarising metrics and alarms from twelve accounts in three Regions, 
- SOA-C03-d1s1: On a shared dashboard, one widget shows an alarm that has not reported any data for the past two hours, and th
- SOA-C03-d1s1: A compliance reviewer asks two questions about application logs before the audit: how long they are kept by de
- SOA-C03-d1s1: A team wants to watch the CPU of every instance in a fleet and be told when it stays above a threshold for ten
- SOA-C03-d1s2: An operations team needs one EventBridge rule that fans a compliance event out to a Lambda function and an Ama
- SOA-C03-d1s2: A rule sends CloudTrail events to an API destination that expects only two fields, but the raw event carries a
- SOA-C03-d1s2: After a bad release, the team wants to replay the exact events that were published before the defect appeared,
- SOA-C03-d1s2: A team wants to remediate a common operating problem, but the AWS-maintained runbooks do not match their inter
- SOA-C03-d1s2: A remediation runbook should skip the restart step when the instance tag says the host is already healthy, and
- SOA-C03-d1s2: The team needs a runbook step that runs a small Python function on the managed node, because no Automation act
- SOA-C03-d1s2: A central team fires a remediation automation across two hundred instances in one account and the console repo
- SOA-C03-d1s2: A platform team runs many rate control automations that fan a patching job out across a large fleet, and they 
- SOA-C03-d1s2: A burst of failures triggers the team's remediation runbook, and the platform owner wants the runbook to start
- SOA-C03-d1s2: A change to production must be approved by a human before the automation applies it, and the audit trail has t
- SOA-C03-d1s2: A patching automation is running against a fleet, and the team wants the runbook to abandon its work if the he
- SOA-C03-d1s2: A runbook takes a database identifier as an input, and the platform team wants Automation to reject anything t
- SOA-C03-d1s2: A team wants a single schedule for hundreds of one-off API invocations with retry limits and a maximum retenti
- SOA-C03-d1s2: The security team must react to any call that stopped a CloudTrail log delivery, and they want a rule that mat
- SOA-C03-d1s2: A team must find the one failed request among millions of log lines, and must then act on it without a person 
- SOA-C03-d1s3: A database workload needs far more random IOPS than throughput, and the team must choose an EBS volume family 
- SOA-C03-d1s3: A tightly coupled distributed system needs the lowest possible network latency between its nodes, and every no
- SOA-C03-d1s3: An Auto Scaling group launches burstable T instances that are then throttled below their expected CPU performa
- SOA-C03-d1s3: A team uploads 500 GB objects to Amazon S3 and network interruptions repeatedly restart the transfer from the 
- SOA-C03-d1s3: A bucket accumulates thousands of part sets from uploads that never completed, and the storage team wants to c
- SOA-C03-d1s3: Users on another continent report slow uploads into an Amazon S3 bucket, and the network team wants the accele
- SOA-C03-d1s3: An EFS file system holds a large archive that is read a few times a year, and the owner wants the storage bill
- SOA-C03-d1s3: A file system is serving a latency sensitive workload, and the team must choose an EFS performance mode and a 
- SOA-C03-d1s3: An RDS instance becomes slow, and the team must identify which SQL statement is responsible for the wait time 
- SOA-C03-d1s3: A serverless application opens thousands of short database connections, and the database reaches its connectio
- SOA-C03-d1s3: A quarterly review finds that many EC2 instances are running far above their measured utilisation, and the fin
- SOA-C03-d1s3: A team wants Compute Optimizer to look further back than the default window when it sizes instances, and the p
- SOA-C03-d1s3: An operations team wants a CloudWatch alarm that covers every instance tagged with a specific application name
- SOA-C03-d1s3: A team is sizing storage for an EFS file system and must pick a throughput mode, and the reviewer asks which t
- SOA-C03-d1s3: A team must reduce the latency of a database that is read-heavy and of a batch job that is CPU-bound, and it m
- SOA-C03-d2s1: A team runs a stateless API tier that must stay between two and twelve instances, and the reviewer asks how th
- SOA-C03-d2s1: An operations team wants the web tier spread evenly across three Availability Zones so that a single zone fail
- SOA-C03-d2s1: An instance in an Auto Scaling group is running but the application on it stopped responding, and the team wan
- SOA-C03-d2s1: The team wants one reviewed definition of the instance configuration for every environment, and they ask which
- SOA-C03-d2s1: A team wants the Auto Scaling group to hold CPU utilisation near a target value and asks who creates the Cloud
- SOA-C03-d2s1: A platform team is setting a target tracking policy and asks how the target value and the metric interval affe
- SOA-C03-d2s1: A load balancer sits in front of an Auto Scaling group, and the platform owner asks what happens to the target
- SOA-C03-d2s1: A reporting application runs the same expensive aggregate query for every page view, and the database CPU is s
- SOA-C03-d2s1: The cache that fronts the session store is currently a single node, and the team needs the data to survive a n
- SOA-C03-d2s1: A team wants a cache that scales without capacity planning for a workload with unpredictable traffic, and the 
- SOA-C03-d2s1: A read-heavy reporting workload is saturating the primary RDS instance, and the team wants to scale the reads 
- SOA-C03-d2s1: A review asks how the team can prove that a Multi-AZ standby is a high availability feature and not a read sca
- SOA-C03-d2s1: A new serverless application needs a table that absorbs unexpected traffic with no capacity planning, and the 
- SOA-C03-d2s1: A finance team wants to bound what a single on-demand DynamoDB table can cost, and the platform owner asks whi
- SOA-C03-d2s1: A team runs provisioned DynamoDB tables and sees the provisioned throughput grow and shrink with traffic, and 
- SOA-C03-d2s1: A fleet must add instances when demand rises and remove them when it falls, and the team must not have to size
- SOA-C03-d2s2: A team's Application Load Balancer marks a slow instance as healthy for far too long, and the reviewer asks wh
- SOA-C03-d2s2: An application returns HTTP 404 for its health check path even though it is serving customers correctly, and t
- SOA-C03-d2s2: An engineer investigating an unhealthy target group finds an instance that is running fine but shows the unuse
- SOA-C03-d2s2: A company runs an active-passive pair of websites and wants DNS to move traffic to the standby when the primar
- SOA-C03-d2s2: A traffic team wants Route 53 to answer queries with several healthy endpoints rather than one, so that client
- SOA-C03-d2s2: A global application serves users from three Regions and the team wants each user sent to the Region that give
- SOA-C03-d2s2: A company wants to send all European user traffic to its Frankfurt endpoint while keeping other users on the d
- SOA-C03-d2s2: A security team wants to insert a third party firewall into the traffic path so that every packet is inspected
- SOA-C03-d2s2: After adding a second listener to an Application Load Balancer, the new listener times out on every request, a
- SOA-C03-d2s2: An RDS instance runs in one Availability Zone and the business wants the database to survive the loss of that 
- SOA-C03-d2s2: A reviewer asks which health check path a gRPC target group uses by default, since the service answers on a cu
- SOA-C03-d2s2: A platform team needs the strongest availability guarantee for a critical database and the architect compares 
- SOA-C03-d2s2: A team running an internal service in a private hosted zone wants Route 53 to shift traffic to a standby recor
- SOA-C03-d2s2: An operations group wants to know which health state a registered target shows when the target group itself is
- SOA-C03-d2s2: A team must keep users away from a web server that has stopped answering, and must be told when that happens s
- SOA-C03-d2s3: A company wants one backup policy applied to every resource tagged backup critical across several AWS services
- SOA-C03-d2s3: An auditor asks which AWS Backup resource type stores recovery points for Amazon RDS database instances, Amazo
- SOA-C03-d2s3: A regulated company must prove that nobody can delete its recovery points, including the account owner, and th
- SOA-C03-d2s3: A database engineer restores an RDS instance to a point in time and notices that the original instance is stil
- SOA-C03-d2s3: An on-call engineer asks how far behind the current time the latest restorable point of an RDS instance can be
- SOA-C03-d2s3: A deployment overwrote an object in a reporting bucket, and the data owner wants the earlier copy back without
- SOA-C03-d2s3: A team has enabled versioning on a bucket and asks what happens when an object is deleted, since the complianc
- SOA-C03-d2s3: A table stores millions of objects and the storage owner asks whether enabling versioning on the bucket would 
- SOA-C03-d2s3: A team enables point-in-time recovery on a DynamoDB table and the reviewer asks what the restore actually prod
- SOA-C03-d2s3: A finance team notices the point-in-time recovery charge on a DynamoDB table and asks why shortening the recov
- SOA-C03-d2s3: A business sets a maximum acceptable downtime of thirty minutes and a maximum acceptable data loss of five min
- SOA-C03-d2s3: A team wants to understand what AWS Backup stores for a given resource over time and the storage owner asks ho
- SOA-C03-d2s3: A storage team deletes an EC2 instance but needs its EBS data back, and the reviewer asks how AWS Backup treat
- SOA-C03-d2s3: A team discovers that some resources in their estate are backed up with the native tooling of their own servic
- SOA-C03-d2s3: A team must be able to recover objects after an accidental deletion and must keep a copy of them in a second R
- SOA-C03-d3s1: A platform team patches its fleet images every month by hand and wants the work automated with a repeatable de
- SOA-C03-d3s1: A team needs the same hardened image delivered to three Regions, and the reviewer asks which part of an Image 
- SOA-C03-d3s1: A team wants a container image pipeline that publishes to Amazon ECR in two Regions, and the reviewer asks wha
- SOA-C03-d3s1: A team has a template that creates a load balancer, an Auto Scaling group and a database, and the reviewer ask
- SOA-C03-d3s1: A change to a production template must be reviewed by a second engineer before it runs, and the team asks whic
- SOA-C03-d3s1: An operator changed a security group directly in the console and the template no longer matches reality, and t
- SOA-C03-d3s1: A growing estate repeats the same three subnet and routing configuration in every template, and the reviewer a
- SOA-C03-d3s1: A developer team prefers writing infrastructure in a general-purpose programming language rather than editing 
- SOA-C03-d3s1: A reviewer compares a CloudFormation template with a CDK application and asks what the fundamental difference 
- SOA-C03-d3s1: A team wants to cut the boilerplate in its CDK application and the reviewer asks what the constructs in the CD
- SOA-C03-d3s1: A central platform team must roll out the same baseline stack into many accounts and Regions, and the reviewer
- SOA-C03-d3s1: A team runs an organization in AWS Organizations and wants StackSets to create the IAM roles it needs in the m
- SOA-C03-d3s1: A reviewer asks why a CloudFormation template is kept in a version control repository, and the architect quote
- SOA-C03-d3s1: A team provisions the same application across several Regions and the reviewer asks how CloudFormation helps t
- SOA-C03-d3s1: An operator opens the CloudFormation console and sees that a stack instance in one Region has no stack, and th
- SOA-C03-d3s1: A platform team must create a whole environment from a reviewed template, and must be able to undo a change th
- SOA-C03-d3s2: A company runs four accounts and has been copying the same transit gateway configuration into each of them by 
- SOA-C03-d3s2: A security reviewer asks what a team gains by sharing a resource with RAM rather than granting permissions wit
- SOA-C03-d3s2: A release manager asks which deployment types AWS CodeDeploy supports for an application running on EC2 instan
- SOA-C03-d3s2: A team deploys an Amazon ECS service with CodeDeploy and asks which deployment type it must use, given that in
- SOA-C03-d3s2: A team wants a blue/green release on EC2 and the reviewer asks what CodeDeploy creates before it moves traffic
- SOA-C03-d3s2: A platform team runs an in-place deployment to nine EC2 instances and wants the release to reach only part of 
- SOA-C03-d3s2: A team runs an ECS service behind a Network Load Balancer and the reviewer asks which predefined CodeDeploy de
- SOA-C03-d3s2: A team wants to release a new task set for an ECS service and shift ten percent of the production traffic firs
- SOA-C03-d3s2: A reviewer asks what CodeDeploy packages into a revision before it is sent to a deployment group, and the arch
- SOA-C03-d3s2: A company wants to govern a growing set of accounts against a set of company wide rules, and the reviewer asks
- SOA-C03-d3s2: A governance team wants every new member account to be created with the same approved configuration, and the r
- SOA-C03-d3s2: A platform team runs CloudFormation templates in some accounts and Terraform elsewhere, and the reviewer asks 
- SOA-C03-d3s2: A central platform team runs an organization and wants new accounts to receive the baseline stack automaticall
- SOA-C03-d3s2: A reviewer asks how a deployment group for an Amazon ECS service decides when to reroute traffic and when to r
- SOA-C03-d3s2: A team must roll a release out to a fleet gradually so that a problem is spotted early, and must be able to se
- SOA-C03-d3s3: A reviewer asks which Systems Manager document types exist, and the platform team wants to name the document t
- SOA-C03-d3s3: A team stores a small number of configuration values in Parameter Store and the reviewer asks which limits app
- SOA-C03-d3s3: A developer wants to store a database password so that it is encrypted and can be rotated automatically, and t
- SOA-C03-d3s3: A security team wants to define which patches count as approved for the estate before anything is installed, a
- SOA-C03-d3s3: A compliance team wants to see which managed nodes are missing security patches before anything is changed on 
- SOA-C03-d3s3: A company runs managed nodes in nine accounts across three Regions and wants one patch policy to cover all of 
- SOA-C03-d3s3: A change advisory board wants every production change request to be routed through approved runbooks with a re
- SOA-C03-d3s3: A retail business freezes changes during its busiest trading week, and the reviewer asks which Systems Manager
- SOA-C03-d3s3: A team wants a Lambda function to run the moment an object lands in an S3 bucket, and the reviewer asks how La
- SOA-C03-d3s3: A reviewer asks why an event source mapping batches records before invoking a function, and the architect expl
- SOA-C03-d3s3: A team consumes an Amazon SQS queue with Lambda and wants the function to run as soon as a message arrives rat
- SOA-C03-d3s3: An automation runbook needs to run a shell command across a fleet of managed nodes, and the reviewer asks whic
- SOA-C03-d3s3: A reviewer asks how the parameters of a Session Manager shell session are defined, and the architect points to
- SOA-C03-d3s3: A company wants the same operational change reviewed and applied across many accounts from one place, and the 
- SOA-C03-d3s3: A team must apply a configuration change across a fleet from a stored procedure, and must give an engineer a s
- SOA-C03-d4s1: An auditor asks what the password rules are for IAM users in an account where nobody has changed the default s
- SOA-C03-d4s1: A reviewer asks which credentials the IAM password policy actually governs, and the architect checks the AWS d
- SOA-C03-d4s1: A security team wants to stop staff from cycling through the same three passwords and asks which password poli
- SOA-C03-d4s1: A company tightens its password policy today and the reviewer asks when the new minimum length and character r
- SOA-C03-d4s1: An auditor reviews a service control policy and asks what it can do to the permissions of an IAM role in a mem
- SOA-C03-d4s1: A platform team wants to apply a service control policy across an organization and asks which entities the pol
- SOA-C03-d4s1: Staff already have identities in the corporate directory and the team wants to give them AWS access without cr
- SOA-C03-d4s1: A reviewer asks how the company should federate its workforce identities, and the architect quotes the AWS rec
- SOA-C03-d4s1: A security team wants to know whether any S3 bucket or SQS queue is exposed outside the account. The reviewer 
- SOA-C03-d4s1: A reviewer asks which concept the external access analyzer uses to decide whether a resource is exposed to acc
- SOA-C03-d4s1: A developer wants to know what a new IAM policy would allow before it is attached to a role. The reviewer asks
- SOA-C03-d4s1: A compliance team wants to deploy two managed rules and their remediation actions to every account in an organ
- SOA-C03-d4s1: A reviewer asks how a team can deploy the same conformance pack to many organizational units without clicking 
- SOA-C03-d4s1: A team plans a global compliance rollout and the reviewer asks what AWS publishes about regional availability 
- SOA-C03-d4s1: An auditor asks which identity an access control must cover to be effective in an account that still has IAM u
- SOA-C03-d4s1: A security team wants the findings from several security services in one place so they can be triaged, and wan
- SOA-C03-d4s2: A developer attaches a wide IAM policy to a role that reads a customer managed KMS key, and the key still refu
- SOA-C03-d4s2: An auditor asks which principal holds permissions to a KMS key by default, and the security team checks the AW
- SOA-C03-d4s2: A reviewer asks how a key policy differs from an IAM policy when the key protects data in two Regions, and the
- SOA-C03-d4s2: A team enables automatic key rotation on a customer managed KMS key and the reviewer asks what happens when AW
- SOA-C03-d4s2: An auditor asks how a team can prove that a key has been rotated, and the reviewer points at the AWS documenta
- SOA-C03-d4s2: A reviewer asks what guarantees an organisation gets from the keys it creates in AWS KMS, and the architect qu
- SOA-C03-d4s2: A team needs one key that encrypts data in two Regions and decrypts it in either, and the reviewer asks which 
- SOA-C03-d4s2: A team is issuing certificates for an internal service mesh that needs mutual TLS between microservices, and t
- SOA-C03-d4s2: A reviewer asks why a team would choose a public certificate over a private one for its customer facing websit
- SOA-C03-d4s2: A team stores a credential in Secrets Manager and wants it replaced on a schedule without changing the applica
- SOA-C03-d4s2: A reviewer asks what a service gains by moving a credential from Parameter Store to Secrets Manager, and the a
- SOA-C03-d4s2: A security analyst reviews a GuardDuty finding named Trojan:EC2/DNSDataExfiltration and the reviewer asks whic
- SOA-C03-d4s2: A reviewer asks what Amazon Inspector reports on an EC2 fleet and how often part of that work happens, and the
- SOA-C03-d4s2: A team wants to know how the software inventory is collected for an Inspector package vulnerability scan, and 
- SOA-C03-d4s2: A compliance rule reports a resource that does not meet the standard, and the team wants the fix applied and r
- SOA-C03-d4s2: A team must stop hard-coding the database password in the application and must replace it on a schedule withou
- SOA-C03-d4s2: A team must encrypt the objects in a bucket with a key it manages itself, and must let a partner service decry
- SOA-C03-d5s1: A company runs private subnets in three Availability Zones and one NAT gateway, and the reviewer asks what hap
- SOA-C03-d5s1: A platform team wants to make its private subnets resilient to a zonal failure and the reviewer asks which cha
- SOA-C03-d5s1: A reviewer asks which protocols and address families a NAT gateway supports, and the architect quotes the AWS 
- SOA-C03-d5s1: A reviewer asks how much traffic a single NAT gateway can carry before the team has to spread it across severa
- SOA-C03-d5s1: An architect designs an IPv6 only VPC and the reviewer asks which component lets private subnets reach the int
- SOA-C03-d5s1: A team moves a bulk transfer workload into a private subnet and wants it to reach Amazon S3 without traversing
- SOA-C03-d5s1: A reviewer asks how an application in one VPC reaches a service hosted in another account privately, and the a
- SOA-C03-d5s1: A reviewer asks what a VPC peering connection gives a team that needs to reach a workload in another Region wi
- SOA-C03-d5s1: A company has twenty VPCs and several on-premises connections and wants one place to control the routing betwe
- SOA-C03-d5s1: A reviewer asks which transit gateway pattern a team should use when two business units must not reach each ot
- SOA-C03-d5s1: A security team suspects that a compromised instance is exfiltrating data through DNS lookups, and the reviewe
- SOA-C03-d5s1: A reviewer asks how a team tunes the DNS filtering once the rules are in place, and the architect describes th
- SOA-C03-d5s1: Private subnets must reach an AWS service without the traffic leaving the VPC, and the team must publish its o
- SOA-C03-d5s2: A team wants Route 53 to answer with several healthy addresses so that a client can try another one when a sin
- SOA-C03-d5s2: A reviewer asks which routing policy a team should choose when every query should be answered by the Region th
- SOA-C03-d5s2: A team wants to move ten percent of the traffic to a new version of the service and keep watching the metrics 
- SOA-C03-d5s2: A reviewer asks how a team would configure an active-passive pair of sites so that Route 53 moves traffic when
- SOA-C03-d5s2: A platform team needs DNS to resolve an internal service name inside the VPC only, and the reviewer asks which
- SOA-C03-d5s2: A reviewer asks how CloudFront chooses the cache behaviour for an incoming request when several path patterns 
- SOA-C03-d5s2: A reviewer asks why a distribution needs a cache behaviour for each origin it uses, and the architect refers t
- SOA-C03-d5s2: A reviewer asks what the minimum TTL setting on a cache behaviour does when the origin sends its own Cache-Con
- SOA-C03-d5s2: A team updates its assets often and a reviewer asks which approach AWS recommends for controlling which versio
- SOA-C03-d5s2: A reviewer asks how a team changes the cached content of a CloudFront distribution after a deployment, and the
- SOA-C03-d5s2: A global application is slow for users on another continent and the reviewer asks which service routes the tra
- SOA-C03-d5s2: A reviewer asks how a team would offer a specific destination to a defined group of users, and the architect d
- SOA-C03-d5s2: A team wants static assets served from a location near each visitor, and wants to know how a request reaches t
- SOA-C03-d5s3: A service cannot reach its database and the reviewer asks which tool identifies the exact component that is bl
- SOA-C03-d5s3: A reviewer asks what kind of answer Reachability Analyzer gives when the two resources cannot reach each other
- SOA-C03-d5s3: A reviewer asks how a security group rule set can remove access to a port, and the architect refers to the sec
- SOA-C03-d5s3: A private subnet cannot reach the internet and the reviewer asks what the route table is likely to be missing,
- SOA-C03-d5s3: A reviewer asks what a VPC flow log records and where the records are published, and the architect quotes the 
- SOA-C03-d5s3: A reviewer asks what an engineer should expect right after a flow log is created for a subnet, and the archite
- SOA-C03-d5s3: A customer reports slow responses and the reviewer asks which log shows whether the request reached the load b
- SOA-C03-d5s3: After a deployment, users still see the previous version of an image and the reviewer asks what determines whe
- SOA-C03-d5s3: A reviewer asks how a team should ensure that a frequently updated asset is never served from a stale copy beh
- SOA-C03-d5s3: A reviewer asks how a private hosted zone resolves an internal service name for an instance in the VPC, and th
- SOA-C03-d5s3: A reviewer asks which CloudWatch data a team correlates with the incident window to explain what the network w
- SOA-C03-d5s3: A hybrid deployment team cannot reach an on-premises network from a VPC and the reviewer asks which AWS featur
- SOA-C03-d5s3: A service in a private subnet cannot reach the internet, and the team must find which rule is blocking the tra

## What to hand back

The JSON object, exactly as specified above, with 40 questions in
it. Nothing else except the two short lines of self-check at the end.
