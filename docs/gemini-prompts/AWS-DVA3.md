# AWS-DVA3 — AWS Certified Developer - Associate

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

- **Exam code:** AWS-DVA3
- **Course slug:** aws-developer-associate-dva-c03
- **Examining body:** AWS
- **The bank has 184 questions. The floor is 300, so it needs 116 more — this round should bring 40.**

## The published blueprint

Development with AWS Services (30%)
Security (26%)
Testing and Deployment (22%)
Troubleshooting and Optimization (22%)

## Where the facts come from

- certificationPage: https://aws.amazon.com/certification/certified-developer-associate/
- announcement: https://aws.amazon.com/blogs/training-and-certification/september-2026-new-offerings/

Write questions that fit the blueprint above. If a question needs a fact the blueprint
does not cover, it does not belong in this bank.

## The lessons, and where the questions go

Put every question into one of these lessons using its source key in "k". Spread the
questions across the lessons in proportion to how much of the syllabus each one covers,
and give every lesson at least one.

- AWS-DVA3-d1s1 — Develop code for applications hosted on AWS compute and containers   (domain: Development with AWS Services (30%); 14 questions already)
- AWS-DVA3-d1s2 — Develop serverless applications with AWS Lambda and API Gateway   (domain: Development with AWS Services (30%); 14 questions already)
- AWS-DVA3-d1s3 — Access data stores and event services from application code   (domain: Development with AWS Services (30%); 14 questions already)
- AWS-DVA3-d1s4 — Integrate generative AI and agentic services into applications   (domain: Development with AWS Services (30%); 14 questions already)
- AWS-DVA3-d2s1 — Implement authentication and authorization for applications and AWS services   (domain: Security (26%); 12 questions already)
- AWS-DVA3-d2s2 — Implement encryption by using AWS services   (domain: Security (26%); 12 questions already)
- AWS-DVA3-d2s3 — Manage sensitive data in application code   (domain: Security (26%); 12 questions already)
- AWS-DVA3-d2s4 — Secure AI services and agent interactions   (domain: Security (26%); 12 questions already)
- AWS-DVA3-d3s1 — Prepare application artifacts and container images to be deployed to AWS   (domain: Testing and Deployment (22%); 10 questions already)
- AWS-DVA3-d3s2 — Test applications in development environments   (domain: Testing and Deployment (22%); 10 questions already)
- AWS-DVA3-d3s3 — Automate testing and deployment verification in CI/CD workflows   (domain: Testing and Deployment (22%); 10 questions already)
- AWS-DVA3-d3s4 — Deploy code by using AWS CI/CD services   (domain: Testing and Deployment (22%); 10 questions already)
- AWS-DVA3-d4s1 — Assist in a root cause analysis   (domain: Troubleshooting and Optimization (22%); 10 questions already)
- AWS-DVA3-d4s2 — Instrument code for observability   (domain: Troubleshooting and Optimization (22%); 10 questions already)
- AWS-DVA3-d4s3 — Optimize compute and container workloads   (domain: Troubleshooting and Optimization (22%); 10 questions already)
- AWS-DVA3-d4s4 — Optimize data, storage and messaging performance   (domain: Troubleshooting and Optimization (22%); 10 questions already)

## The questions already in the bank

Do not write these again. They are cut short so you can see the angle each one takes.

- AWS-DVA3-d1s1: A team ships container images to Amazon ECS from a shared CI server. The team must not store long-term AWS cre
- AWS-DVA3-d1s1: A platform team supports 40 independent teams that each need their own deployment pipeline, namespaces and ser
- AWS-DVA3-d1s1: A developer needs to change the memory limit, the environment variables and the log configuration of an existi
- AWS-DVA3-d1s1: A team runs stateless HTTP workers on Amazon ECS. The team wants to remove instance patching and capacity plan
- AWS-DVA3-d1s1: A security team requires that a container image with a critical vulnerability is blocked before it reaches a p
- AWS-DVA3-d1s1: A team's container images are 1.4 GB because the compiler toolchain and the package manager are baked into the
- AWS-DVA3-d1s1: An Amazon EKS cluster runs pods that write to Amazon S3. The security team forbids IAM role service account an
- AWS-DVA3-d1s1: A team deploys a container that must keep exactly four copies running, replace any that fail and add more when
- AWS-DVA3-d1s1: Tasks on an Amazon ECS service run in a private subnet with no route to the internet. The service must pull it
- AWS-DVA3-d1s1: A team has no infrastructure experience and wants to deploy a Java web application to AWS while keeping the ab
- AWS-DVA3-d1s1: A team runs Amazon ECS tasks that call Amazon DynamoDB and Amazon S3. The team wants each task to have its own
- AWS-DVA3-d1s1: A developer needs to run AWS commands locally against a development account and must not be able to delete pro
- AWS-DVA3-d1s1: An Amazon ECS service runs on EC2 instances in one availability zone. A single zone failure takes the whole se
- AWS-DVA3-d1s1: A company wants its pipeline to build a container image, scan it, and only then promote it to a production clu
- AWS-DVA3-d1s2: A developer is tuning an AWS Lambda function that processes a 12 MB image. The function times out at 3 seconds
- AWS-DVA3-d1s2: An API built on AWS Lambda must keep responding quickly when traffic spikes. The team also wants to protect th
- AWS-DVA3-d1s2: A Lambda function is triggered by Amazon S3 event notifications. Some objects are processed twice, and a few a
- AWS-DVA3-d1s2: A Lambda function reads records from an Amazon SQS queue in batches of ten. One malformed record in each batch
- AWS-DVA3-d1s2: A team must be able to roll back a Lambda function within seconds after a bad release, without changing the Am
- AWS-DVA3-d1s2: An internal service calls an Amazon API Gateway HTTP API. The caller is another Lambda function in the same ac
- AWS-DVA3-d1s2: A Lambda function reads from an Amazon RDS database in a private subnet. The function has no VPC configuration
- AWS-DVA3-d1s2: A Lambda function is attached to a VPC that has private subnets only and no route out to the internet. The fun
- AWS-DVA3-d1s2: A workflow has six steps, two of which take several minutes, and each step must be retried independently and r
- AWS-DVA3-d1s2: A Lambda function needs a database password that is rotated every 30 days. The team wants the rotation to reac
- AWS-DVA3-d1s2: A team runs a Lambda function that is invoked asynchronously. The team wants to find out which invocations fai
- AWS-DVA3-d1s2: A Lambda function in a private subnet writes its logs to Amazon CloudWatch Logs. The team wants the log calls 
- AWS-DVA3-d1s2: A payment Lambda function is triggered by an Amazon SQS queue and reads a row from Amazon DynamoDB to decide w
- AWS-DVA3-d1s2: A team deploys a Lambda function written in Python with a 20 MB dependency. The package must be reproducible, 
- AWS-DVA3-d1s3: A developer stores customer orders in Amazon DynamoDB. Each customer has many orders, and the application must
- AWS-DVA3-d1s3: An Amazon DynamoDB table has 40 million items. A report needs every order placed in a given month across all c
- AWS-DVA3-d1s3: Two workers read the same DynamoDB item showing a stock level of 10, then both decrement it. The business requ
- AWS-DVA3-d1s3: A web application must let a user upload a large file directly to Amazon S3 without the file passing through t
- AWS-DVA3-d1s3: A team processes purchase orders from an Amazon SQS queue. The orders must be processed in the order they were
- AWS-DVA3-d1s3: An application publishes a domain event when an order is placed, and three separate services need to react to 
- AWS-DVA3-d1s3: A service must run an AWS Step Functions workflow whenever a new file lands in an Amazon S3 bucket, and the te
- AWS-DVA3-d1s3: A new service has unpredictable traffic on Amazon DynamoDB and the team does not yet know its read and write p
- AWS-DVA3-d1s3: An application uploads 5 GB objects to Amazon S3 through the AWS SDK. One part fails partway through, and the 
- AWS-DVA3-d1s3: A DynamoDB table must feed a downstream data lake. The team needs the changes in near real time and needs to r
- AWS-DVA3-d1s3: An application writes to an Amazon SQS FIFO queue and needs each message processed once, in order, and the sam
- AWS-DVA3-d1s3: A developer calls the Amazon DynamoDB Query operation and receives a validation exception because the result s
- AWS-DVA3-d1s3: A team stores millions of small objects in one Amazon S3 bucket and the listing operation is slow. The team ma
- AWS-DVA3-d1s3: A developer must land clickstream records from mobile devices into Amazon S3 every minute. The devices are unr
- AWS-DVA3-d1s4: A developer calls a foundation model from a Node.js service and needs the model text answer as a string. The m
- AWS-DVA3-d1s4: An application sends a request to a foundation model through the Bedrock Runtime and the answers are typically
- AWS-DVA3-d1s4: A developer wants to generate a unit test for an existing Java method, and then to get a review of the generat
- AWS-DVA3-d1s4: A team wants each new feature to start from a written specification that produces the design, the tasks and th
- AWS-DVA3-d1s4: A developer has built an agent in Python with an open-source framework and now needs to run it in AWS with ses
- AWS-DVA3-d1s4: A developer is adding an AI feature to an application on AWS. The team must not ship a shared credential to cl
- AWS-DVA3-d1s4: An application calls a foundation model and must block any response that contains a phone number. The block mu
- AWS-DVA3-d1s4: An application needs the foundation model to return a JSON object with a customer identifier and a sentiment l
- AWS-DVA3-d1s4: A company wants its own users to ask questions of an internal knowledge base through a chat interface in its o
- AWS-DVA3-d1s4: A team calls a foundation model from a workload in one AWS region and needs to handle a burst of traffic that 
- AWS-DVA3-d1s4: An agent built by a developer needs to call an existing internal REST API that the team already runs. The deve
- AWS-DVA3-d1s4: A developer wants to use AI to write unit tests for a service and then to have the generated tests reviewed be
- AWS-DVA3-d1s4: A security team requires that all foundation model traffic from a VPC stays on the AWS network and does not cr
- AWS-DVA3-d1s4: A developer is choosing between Amazon Bedrock and Amazon Bedrock AgentCore for a new feature in an existing a
- AWS-DVA3-d2s1: An Amazon EC2 application reads objects from an Amazon S3 bucket. The security team forbids long-lived access 
- AWS-DVA3-d2s1: Account A must read objects in a bucket owned by account B. The developer has created a role in account B and 
- AWS-DVA3-d2s1: A company wants every account in its organisation to be prevented from ever disabling Amazon CloudTrail, even 
- AWS-DVA3-d2s1: A company with 300 staff and 40 AWS accounts wants one set of corporate credentials to open the console in any
- AWS-DVA3-d2s1: An IAM policy grants s3:GetObject on a bucket. The same principal is covered by a service control policy that 
- AWS-DVA3-d2s1: A service on Amazon EC2 must call an Amazon S3 API, and the developer has read that the request has to be sign
- AWS-DVA3-d2s1: A mobile application must let end users sign up with an email address and a password, and the application then
- AWS-DVA3-d2s1: A bucket in account A must be readable by one specific IAM role in account B, and by no other principal. The t
- AWS-DVA3-d2s1: A security review finds that a workload can read every object in an Amazon S3 bucket across the whole company,
- AWS-DVA3-d2s1: A company reviews its AWS accounts and finds the root user used for daily administration by several engineers.
- AWS-DVA3-d2s1: A workload in account A must read a table in account B. The team wants the access to expire on its own so that
- AWS-DVA3-d2s1: A developer needs to call three Amazon S3 APIs on one bucket and nothing else, and the role currently holds fa
- AWS-DVA3-d2s2: A team stores customer documents in Amazon S3 and needs encryption at rest with a key the company manages and 
- AWS-DVA3-d2s2: A developer creates a KMS key and attaches an IAM policy granting a role the kms:Decrypt action. The key polic
- AWS-DVA3-d2s2: A team must encrypt a 5 GB video file that is too large to encrypt inside the application. The team wants one 
- AWS-DVA3-d2s2: A team creates a new Amazon EBS volume and attaches it to an instance. The security policy requires every volu
- AWS-DVA3-d2s2: An application talks to an Amazon S3 bucket over the public internet, and the security team requires that data
- AWS-DVA3-d2s2: A company has a customer managed KMS key that encrypts a large data estate and the policy requires the key mat
- AWS-DVA3-d2s2: A Lambda function must read a DynamoDB table encrypted with a customer managed KMS key. The function role allo
- AWS-DVA3-d2s2: A security engineer reviews a company storage estate. Which of these are encryption controls that AWS applies 
- AWS-DVA3-d2s2: A team needs to store a database password that AWS rotates automatically, and it must be able to audit who fet
- AWS-DVA3-d2s2: An application behind an Amazon API Gateway must serve HTTPS with a certificate that renews itself before it e
- AWS-DVA3-d2s2: A developer must let a Lambda function read one secret from AWS Secrets Manager, and the function must not be 
- AWS-DVA3-d2s2: A company stores data in two AWS regions and needs one key that works in both, so that a single policy and a s
- AWS-DVA3-d2s3: A developer has hard-coded the database password into a Lambda function so that the deployment stays simple. T
- AWS-DVA3-d2s3: A team rotates a database credential in AWS Secrets Manager. During the rotation the application must keep wor
- AWS-DVA3-d2s3: An application writes a structured log line that includes the whole request body, and that body carries a cust
- AWS-DVA3-d2s3: A team wants the application to reach an Amazon RDS database without a stored password anywhere in its configu
- AWS-DVA3-d2s3: A code review looks for places where a secret could leak from an application that runs on AWS, and the team ha
- AWS-DVA3-d2s3: A Lambda function calls AWS Secrets Manager once per request to read a database password. The function handles
- AWS-DVA3-d2s3: A backend service calls another backend service over HTTPS and must present a credential that expires within a
- AWS-DVA3-d2s3: A company stores personal data in an Amazon DynamoDB table and wants to reduce what a compromised application 
- AWS-DVA3-d2s3: A team must pass a non-secret configuration value, such as the name of the queue to read, to a Lambda function
- AWS-DVA3-d2s3: An application reads three secrets from AWS Secrets Manager, and a security review finds that the role can als
- AWS-DVA3-d2s3: An application logs full request payloads, and the payloads contain values that match a sensitive data pattern
- AWS-DVA3-d2s3: A developer copies a full customer record into the application log so that support can diagnose issues. The re
- AWS-DVA3-d2s4: A Lambda function calls a foundation model in Amazon Bedrock and the call is refused with an access denied err
- AWS-DVA3-d2s4: A company sends customer support transcripts to a foundation model in Amazon Bedrock. The legal team requires 
- AWS-DVA3-d2s4: A customer can put free text into a support application, and that text is later sent to a foundation model. Th
- AWS-DVA3-d2s4: An AI agent can call an internal API that issues refunds. The security team wants the agent to call it, but to
- AWS-DVA3-d2s4: Two users talk to the same AI agent at the same time. One user conversation history must not appear in the oth
- AWS-DVA3-d2s4: A company is building an AI feature on AWS and the security team has written a short list of requirements for 
- AWS-DVA3-d2s4: A company wants every foundation model call in its application to be filtered against a set of internal topics
- AWS-DVA3-d2s4: A team turns on Bedrock model invocation logging so that it can review what users sent to the model. The promp
- AWS-DVA3-d2s4: An agent hosted on Amazon Bedrock AgentCore has to call an internal API protected by the company identity prov
- AWS-DVA3-d2s4: A reviewer checks a design that calls a foundation model from an application inside a VPC. Which of these two 
- AWS-DVA3-d2s4: A company has a policy that foundation model traffic must not leave the AWS network, and that the data sent to
- AWS-DVA3-d2s4: A customer-facing assistant can send an email to the customer with a summary of their case. The business wants
- AWS-DVA3-d3s1: A Java build on AWS CodeBuild downloads the same 400 dependency packages on every build, and the builds are sl
- AWS-DVA3-d3s1: A team wants its CodeBuild project to install dependencies, run the unit tests and package the application in 
- AWS-DVA3-d3s1: A team deploys from a pipeline that tags every image as latest, and an incident was traced to a rollout that p
- AWS-DVA3-d3s1: A team wants the infrastructure and the application to be deployed from one repository with one command. The t
- AWS-DVA3-d3s1: A CodeBuild project needs a database password to run its integration tests against a staging database. The val
- AWS-DVA3-d3s1: A team is preparing a release artefact for AWS and the security review asks how the artefact can be tied back 
- AWS-DVA3-d3s1: A team has an AWS SAM template and a Lambda function in the same repository. The team wants a single command t
- AWS-DVA3-d3s1: A CodeBuild project rebuilds the same dependencies on every run, and the team wants to reuse the cached packag
- AWS-DVA3-d3s1: A pipeline pushes a container image to Amazon ECR and then deploys it to Amazon EKS. The security policy says 
- AWS-DVA3-d3s1: A pipeline uploads the build output to Amazon S3 and the deployment stage downloads it. The team must be sure 
- AWS-DVA3-d3s2: A team runs its integration tests against the production database because the staging database does not hold t
- AWS-DVA3-d3s2: A team deploys the same Lambda package to a development stage and a production stage, and the two stages must 
- AWS-DVA3-d3s2: A build produces a test report, and the pipeline must decide from that report alone whether to continue to the
- AWS-DVA3-d3s2: A team wants every pull request to be tested against its own copy of the environment, and wants that copy remo
- AWS-DVA3-d3s2: The code under test calls an internal service that the team does not own, and the service is slow and sometime
- AWS-DVA3-d3s2: A team wants the pipeline to roll the release back by itself when the new version breaches an agreed error-rat
- AWS-DVA3-d3s2: A service is deployed to three environments, and the team needs a different database name, a different feature
- AWS-DVA3-d3s2: A developer wants to run a Lambda function against a test event before it is deployed, and to see the result w
- AWS-DVA3-d3s2: A team has one development environment that all the developers share, and two of them are typically blocking e
- AWS-DVA3-d3s2: A test suite has 4,000 cases and takes 40 minutes, so the feedback to the developer is slow and the pipeline i
- AWS-DVA3-d3s3: A pipeline has a build stage, a test stage and a deploy stage, and the team has noticed that the deploy stage 
- AWS-DVA3-d3s3: A regulated service must not deploy to production until a named release manager approves it, and the team want
- AWS-DVA3-d3s3: A team wants to reduce the risk of a release to its payment service. The new version should serve a small shar
- AWS-DVA3-d3s3: A canary deployment is running and the error rate on the new version breaches the alarm threshold that the tea
- AWS-DVA3-d3s3: A pipeline fails because a migration step timed out while applying a schema change to the production database,
- AWS-DVA3-d3s3: A release pipeline for a web application must not promote a build to production when the automated checks fail
- AWS-DVA3-d3s3: A team has 300 end-to-end tests that take 25 minutes to run, and the release is blocked for most of that time.
- AWS-DVA3-d3s3: A team uses Amazon Q Developer to write unit tests for a service and now wants to prove that the new tests cat
- AWS-DVA3-d3s3: A team runs its service in two AWS accounts and wants the pipeline to deploy to the development account automa
- AWS-DVA3-d3s3: A team wants every release to be recorded with the commit it came from, the artefact that was deployed and the
- AWS-DVA3-d3s4: A team wants to send 10 percent of the requests to a new version of a Lambda function for an hour, while keepi
- AWS-DVA3-d3s4: An Amazon ECS service keeps failing to reach a steady state during a deployment because the new task version c
- AWS-DVA3-d3s4: A team wants a blue and green deployment for an Amazon ECS service, with the new environment created in the sa
- AWS-DVA3-d3s4: A team runs a Kubernetes deployment on Amazon EKS and needs to replace the pods with a new image while keeping
- AWS-DVA3-d3s4: A team has an application bundle and wants AWS to create the load balancer, the instances and the deployment p
- AWS-DVA3-d3s4: A team is choosing how to roll out a change to a service that runs on AWS Lambda behind an Amazon API Gateway.
- AWS-DVA3-d3s4: A team wants a pipeline that builds an image, pushes it to Amazon ECR and then deploys it to an Amazon ECS ser
- AWS-DVA3-d3s4: A team wants to switch a feature on for a small group of users without rebuilding or redeploying the applicati
- AWS-DVA3-d3s4: A deployment to an Amazon ECS service is failing and the pipeline needs to put the service back on the last wo
- AWS-DVA3-d3s4: A pipeline deploys the same image to three environments, and each environment needs its own database name and 
- AWS-DVA3-d4s1: A request from a customer to an API times out after 30 seconds, and the support team has no idea where the tim
- AWS-DVA3-d4s1: Since yesterday morning, requests from one customer get an AccessDenied error while every other customer succe
- AWS-DVA3-d4s1: A Lambda function throws a NullPointerException only for requests that include a particular field. The team ha
- AWS-DVA3-d4s1: After a release, 5 percent of the requests to a service started failing with a permissions error, and the erro
- AWS-DVA3-d4s1: A support engineer needs to confirm that a private subnet in one VPC can reach a database in a second VPC, and
- AWS-DVA3-d4s1: A developer pastes a stack trace and a log excerpt into Amazon Q Developer and gets a suggestion about a null 
- AWS-DVA3-d4s1: An investigator needs to prove that one particular request was served by one particular version of the code, a
- AWS-DVA3-d4s1: An incident review finds that the service was slow for eleven minutes and then recovered on its own, with no d
- AWS-DVA3-d4s1: A team can not tell which of three microservices caused a slow response, the services are called by many diffe
- AWS-DVA3-d4s1: A pipeline is deploying a change that introduces a new error, and the team wants to compare the behaviour of t
- AWS-DVA3-d4s2: A team can see that a service is slow but can not tell which downstream service is responsible for the time, a
- AWS-DVA3-d4s2: A developer wants to chart the number of orders placed per minute, and that number is only known inside the ap
- AWS-DVA3-d4s2: A team writes log lines as sentences, and a query for the failed requests has to match on wording that may cha
- AWS-DVA3-d4s2: An application runs on Amazon EC2 and the team wants the host metrics and the application logs collected witho
- AWS-DVA3-d4s2: A service calls five other services and the team wants to know which of those calls is slow. The team turns on
- AWS-DVA3-d4s2: A team wants to know which dependency of a service with forty components is failing right now, and it can not 
- AWS-DVA3-d4s2: Two logs describe the same request, but the investigation can not join them because one of them carries a requ
- AWS-DVA3-d4s2: A log line contains a customer email address, and a support engineer wants to read the line during an investig
- AWS-DVA3-d4s2: A business team asks how many orders were placed in each minute of last week, and the number has to be right. 
- AWS-DVA3-d4s2: A team wants to compare the latency of a service before and after a release, and the metric mixes the two toge
- AWS-DVA3-d4s3: A team pays for forty large instances that run at fifteen percent CPU on average. The finance team wants the b
- AWS-DVA3-d4s3: A batch job runs on Amazon EC2 Spot Instances and finishes each job in twenty minutes. Today it sometimes rest
- AWS-DVA3-d4s3: A team must run a compute intensive workload and it can be ported to an ARM processor. The workload is stable 
- AWS-DVA3-d4s3: A team runs functions on AWS Lambda and the monthly cost is larger than expected. The team has no utilisation 
- AWS-DVA3-d4s3: A Lambda function is slower than its latency target, the team suspects that it is CPU bound rather than waitin
- AWS-DVA3-d4s3: A team wants to cut the compute cost of a service that reads the same product records for every visitor of the
- AWS-DVA3-d4s3: A service on Amazon EC2 opens a new TLS connection to a downstream API for every request it handles. The team 
- AWS-DVA3-d4s3: A team runs a workload on Amazon ECS and wants to run it on AWS Fargate, but the tasks need a specific operati
- AWS-DVA3-d4s3: A developer asks Amazon Q Developer for advice on making a function faster, and the answer that comes back sug
- AWS-DVA3-d4s3: An Auto Scaling group has a target tracking policy on average CPU. The service starts throwing errors when the
- AWS-DVA3-d4s4: A team has a DynamoDB table whose traffic pattern nobody can predict, and the table currently runs on a small 
- AWS-DVA3-d4s4: A DynamoDB table is slow, and the metrics show that one partition key value takes the great majority of the re
- AWS-DVA3-d4s4: A team adds a global secondary index to a DynamoDB table so that a new query by a different attribute becomes 
- AWS-DVA3-d4s4: A bucket holds product images that are read every day by the website and a large archive of historical records
- AWS-DVA3-d4s4: A consumer polls an Amazon SQS queue in a tight loop, and the cost report for the account shows a large number
- AWS-DVA3-d4s4: A consumer takes four minutes to process a message from an Amazon SQS queue, and the visibility timeout on tha
- AWS-DVA3-d4s4: A team runs an application in a VPC that reads objects from an Amazon S3 bucket, and the monthly bill shows a 
- AWS-DVA3-d4s4: A team reads the same product record from DynamoDB for every single request that reaches the service, and the 
- AWS-DVA3-d4s4: A team stores an application access log in Amazon S3 and reads it only occasionally, but the audit policy requ
- AWS-DVA3-d4s4: A team copies its primary database data into a second region so that it has a disaster recovery plan, and the 

## What to hand back

The JSON object, exactly as specified above, with 40 questions in
it. Nothing else except the two short lines of self-check at the end.
