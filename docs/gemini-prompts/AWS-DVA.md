# AWS-DVA — AWS Certified Developer – Associate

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

- **Exam code:** AWS-DVA
- **Course slug:** aws-developer-associate
- **Examining body:** AWS
- **The bank has 212 questions. The floor is 300, so it needs 88 more — this round should bring 40.**

## The published blueprint

Development with AWS Services (32%)
Security (26%)
Deployment (24%)
Troubleshooting and Optimization (18%)

## Where the facts come from

- examGuide: https://docs.aws.amazon.com/aws-certification/latest/developer-associate-02/developer-associate-02.html
- sampleQuestions: https://d1.awsstatic.com/training-and-certification/docs-dev-associate/AWS-Certified-Developer-Associate_Sample-Questions.pdf
- practiceExam: https://skillbuilder.aws/category/exam-prep/developer-associate-DVA-C02

Write questions that fit the blueprint above. If a question needs a fact the blueprint
does not cover, it does not belong in this bank.

## The lessons, and where the questions go

Put every question into one of these lessons using its source key in "k". Spread the
questions across the lessons in proportion to how much of the syllabus each one covers,
and give every lesson at least one.

- AWS-DVA-d1s1 — Develop code for applications hosted on AWS   (domain: Development with AWS Services (32%); 18 questions already)
- AWS-DVA-d1s2 — Develop code for AWS Lambda   (domain: Development with AWS Services (32%); 17 questions already)
- AWS-DVA-d1s3 — Use data stores in application development   (domain: Development with AWS Services (32%); 17 questions already)
- AWS-DVA-d2s1 — Implement authentication and authorization for applications and AWS services   (domain: Security (26%); 17 questions already)
- AWS-DVA-d2s2 — Implement encryption by using AWS services   (domain: Security (26%); 16 questions already)
- AWS-DVA-d2s3 — Manage sensitive data in application code   (domain: Security (26%); 16 questions already)
- AWS-DVA-d3s1 — Prepare application artifacts to be deployed to AWS   (domain: Deployment (24%); 16 questions already)
- AWS-DVA-d3s2 — Test applications in development environments   (domain: Deployment (24%); 15 questions already)
- AWS-DVA-d3s3 — Automate deployment testing   (domain: Deployment (24%); 16 questions already)
- AWS-DVA-d3s4 — Deploy code by using AWS CI/CD services   (domain: Deployment (24%); 16 questions already)
- AWS-DVA-d4s1 — Assist in a root cause analysis   (domain: Troubleshooting and Optimization (18%); 16 questions already)
- AWS-DVA-d4s2 — Instrument code for observability   (domain: Troubleshooting and Optimization (18%); 16 questions already)
- AWS-DVA-d4s3 — Optimize applications by using AWS services and features   (domain: Troubleshooting and Optimization (18%); 16 questions already)

## The questions already in the bank

Do not write these again. They are cut short so you can see the angle each one takes.

- AWS-DVA-d1s1: An order-processing team has each AWS service publish an event when its work finishes, while other services su
- AWS-DVA-d1s1: A web application runs behind an AWS load balancer, and its instances keep no per-user session data locally. R
- AWS-DVA-d1s1: A checkout service must call a pricing service, and the team is deciding how the caller's execution and the re
- AWS-DVA-d1s1: A producer service currently invokes a worker service directly. To tolerate failures and independent scaling, 
- AWS-DVA-d1s1: An AWS SDK call is rejected intermittently with throttling errors. The application must recover quickly while 
- AWS-DVA-d1s1: An application team must reject malformed API calls with an HTTP 400 validation response before traffic reache
- AWS-DVA-d1s1: A developer is preparing a Lambda function and wants to run its handler locally with a sample event before any
- AWS-DVA-d1s1: A background worker reads an order event from an Amazon SQS queue, then crashes before it can delete the messa
- AWS-DVA-d1s1: An order-processing service publishes one event whenever an order is created. Each of three independent consum
- AWS-DVA-d1s1: A Lambda function uses the AWS SDK to send a message to Amazon SQS. The function has an execution role with th
- AWS-DVA-d1s1: A retail application must keep clickstream records for 24 hours so downstream consumers can reprocess recent a
- AWS-DVA-d1s1: During a code review, a developer highlights an unfamiliar AWS Lambda function in the IDE and asks Amazon Q De
- AWS-DVA-d1s1: Partner teams publish custom events to AWS, and the application team wants them decoupled from consumers. A La
- AWS-DVA-d1s1: A checkout service calls a third-party payments API that has been failing for 30 minutes. The team wants calls
- AWS-DVA-d1s1: A background queue delivers each message at least once. The handler charges a customer card, and the team know
- AWS-DVA-d1s1: An application invokes a non-proxy API Gateway integration. The backend returns HTTP 200, but its body contain
- AWS-DVA-d1s1: A team must expose a REST API in front of its Lambda functions so that the browser of any user can call it ove
- AWS-DVA-d1s1: A web service slows whenever the downstream job takes a long time, and the team wants the page to answer witho
- AWS-DVA-d1s2: A Lambda function runs image processing and is configured with 1024 MB of memory instead of 128 MB. Which addi
- AWS-DVA-d1s2: What is the maximum timeout a single Lambda function invocation can be configured with?
- AWS-DVA-d1s2: A developer deploys a Python Lambda function from app.py, where the entry-point function is named handler. Whi
- AWS-DVA-d1s2: How are a Lambda function's environment variables encrypted at rest by default?
- AWS-DVA-d1s2: A retail application invokes its Lambda function asynchronously to process orders. After the function complete
- AWS-DVA-d1s2: A payments team must prove that a Lambda function's IAM role can write to DynamoDB. The team wants an automate
- AWS-DVA-d1s2: A latency-sensitive Lambda function handles sudden traffic spikes. The operations team wants execution environ
- AWS-DVA-d1s2: A Lambda function is attached to private subnets in a VPC and must call a public HTTPS endpoint on the interne
- AWS-DVA-d1s2: An ecommerce service uses an SQS-triggered Lambda function. One invocation receives ten messages, processes se
- AWS-DVA-d1s2: A media application stores uploaded images in Amazon S3 and runs image processing in Lambda. The team needs th
- AWS-DVA-d1s2: A production Lambda function has reserved concurrency set to 5. During a traffic spike, 1,000 asynchronous eve
- AWS-DVA-d1s2: A Lambda function that only reads DynamoDB through its public endpoint was recently given VPC settings. Its co
- AWS-DVA-d1s2: A production Lambda function is triggered by Kinesis. One malformed record repeatedly fails and blocks its sha
- AWS-DVA-d1s2: An order-processing service uses an SQS FIFO queue and Lambda. Orders for each customer must remain ordered, w
- AWS-DVA-d1s2: After a deployment, an AWS SDK-based Lambda function shows high P99 latency because its handler creates a new 
- AWS-DVA-d1s2: A developer must share one set of libraries between several functions of the same service and keep the deploym
- AWS-DVA-d1s2: A team's API runs on Lambda, and the first request after a quiet period is far too slow for the people who use
- AWS-DVA-d1s3: A retail application must review every record in a DynamoDB table during a nightly reconciliation. The develop
- AWS-DVA-d1s3: A DynamoDB application reads one 4 KB item frequently. The developer can choose an eventually consistent read 
- AWS-DVA-d1s3: A DynamoDB table uses a partition key and a sort key. The developer must list related records under one custom
- AWS-DVA-d1s3: An application's DynamoDB partition key has only three distinct values, while write traffic continues to incre
- AWS-DVA-d1s3: An application team reads order records from DynamoDB and needs to choose a consistency setting for each reque
- AWS-DVA-d1s3: A cloud application makes frequent DynamoDB requests for product details and needs a managed cache that preser
- AWS-DVA-d1s3: A DynamoDB table stores session records with an expiration timestamp. The team needs the service to remove eli
- AWS-DVA-d1s3: A reporting job uses DynamoDB Scan with a FilterExpression to locate 200 orders in a table containing 50 milli
- AWS-DVA-d1s3: A game leaderboard service writes each player's score to Amazon DynamoDB and must display the newly saved scor
- AWS-DVA-d1s3: A Node.js developer stores each object as a stringified JSON attribute. What is the main drawback?
- AWS-DVA-d1s3: An online store lets shoppers search product descriptions with typos, natural-language terms, and ranked resul
- AWS-DVA-d1s3: A production DynamoDB table receives continuous updates during the trading day. Operations must be able to res
- AWS-DVA-d1s3: A telemetry service records sensor events in a DynamoDB table whose partition key is region, covering five act
- AWS-DVA-d1s3: A gaming application stores match records in DynamoDB with GameID as the partition key and timestamp as the so
- AWS-DVA-d1s3: After a payment service writes a transaction item to a DynamoDB table, an application immediately queries the 
- AWS-DVA-d1s3: An application runs a DynamoDB Query against a 100-item result set. The FilterExpression retains only two matc
- AWS-DVA-d1s3: An application reads the same hot items from a DynamoDB table thousands of times a second, and the table is re
- AWS-DVA-d2s1: A development team must give an existing EC2 application access to AWS APIs without storing long-lived credent
- AWS-DVA-d2s1: A backend service sends requests to several AWS service APIs. Security reviewers require each request to be au
- AWS-DVA-d2s1: A web and mobile product needs customer accounts with registration, sign-in, and password recovery, while the 
- AWS-DVA-d2s1: After a user signs in through an Amazon Cognito user pool, the application must call its API on later requests
- AWS-DVA-d2s1: A Lambda function in AWS account A must read objects from an S3 bucket in account B. The architecture team wan
- AWS-DVA-d2s1: A backend service must assume an IAM role through AWS STS before reading objects from S3. After the role is as
- AWS-DVA-d2s1: A company’s employees authenticate through its corporate SAML identity provider. The company wants one sign-on
- AWS-DVA-d2s1: A mobile app lets users sign in with Google and then upload objects directly to S3 using temporary AWS credent
- AWS-DVA-d2s1: A serverless API authenticates users through an Amazon Cognito user pool. The team wants each request checked 
- AWS-DVA-d2s1: An identity policy permits s3:* for all buckets, while an applicable organization policy includes an explicit 
- AWS-DVA-d2s1: A multi-tenant SaaS backend runs on Lambda and serves records for many customers. Each request should access o
- AWS-DVA-d2s1: A team must create a least-privilege IAM policy for an application whose API usage is not yet fully documented
- AWS-DVA-d2s1: Microservice A in AWS account X must call service B in account Y using its service identity rather than an end
- AWS-DVA-d2s1: A partner SaaS provider uses one AWS role for many customer integrations and must access resources in your acc
- AWS-DVA-d2s1: An HTTP API exposes an /admin route that should accept only Cognito tokens carrying the admin.write scope. Whi
- AWS-DVA-d2s1: An application on Amazon EC2 must call other AWS services as part of its work, and the team must not leave any
- AWS-DVA-d2s1: A product must let end users sign up and sign in with their own accounts before they use the application at al
- AWS-DVA-d2s2: A healthcare provider uploads patient records to an Amazon S3 bucket over HTTPS and relies on the bucket's def
- AWS-DVA-d2s2: An internal application uses an Application Load Balancer with an HTTPS listener, but its target group sends r
- AWS-DVA-d2s2: A company operates internal microservices that require TLS certificates signed by a private certificate author
- AWS-DVA-d2s2: A company imports an ACM certificate for use with a CloudFront distribution. Its administrators are deciding w
- AWS-DVA-d2s2: An application downloads an object from Amazon S3 where the object was stored using SSE-S3. The team must iden
- AWS-DVA-d2s2: A company’s compliance policy requires the cloud provider to have no access to uploaded document plaintext. Wh
- AWS-DVA-d2s2: A team uses AWS KMS to encrypt many application records with envelope encryption. It needs to minimize KMS req
- AWS-DVA-d2s2: An application must encrypt a 5 GB file on its own host with AWS KMS. It should obtain key material from KMS, 
- AWS-DVA-d2s2: Before launching an EC2 instance, a developer wants to use an existing SSH key pair created on the local works
- AWS-DVA-d2s2: A product team is deploying an internal TLS service backed by AWS Private CA. Before the CA can issue the serv
- AWS-DVA-d2s2: A team in account A must encrypt S3 uploads with a customer-managed KMS key owned by account B. Which permissi
- AWS-DVA-d2s2: A developer enables automatic rotation for a symmetric customer-managed KMS key used by a production applicati
- AWS-DVA-d2s2: Account B owns a shared KMS customer-managed key used by account A. After rotating the key, account B schedule
- AWS-DVA-d2s2: An S3 bucket uses SSE-KMS and receives a high volume of GET requests. KMS request charges are a major expense,
- AWS-DVA-d2s2: An application calls GenerateDataKey to encrypt a local file, stores the ciphertext, and later needs to recove
- AWS-DVA-d2s2: A team must encrypt the objects it stores with a key that it manages itself, and must be able to audit which k
- AWS-DVA-d2s3: A hospital’s telehealth platform stores patient diagnoses, treatment records, and identifiers in a clinical da
- AWS-DVA-d2s3: An application stores nonsecret settings and database configuration in Lambda environment variables. The secur
- AWS-DVA-d2s3: A Lambda function must read a database password that changes every 30 days. The developer needs a storage patt
- AWS-DVA-d2s3: A container running on ECS Fargate must call a third-party API with a secret key. The platform team must keep 
- AWS-DVA-d2s3: A search page renders user-supplied query strings inside HTML. A security engineer must prevent injected marku
- AWS-DVA-d2s3: A support engineer is troubleshooting a failed transaction and needs to correlate the event with a customer’s 
- AWS-DVA-d2s3: A shared DynamoDB table stores records for 200 tenants. The team needs a query design that reduces cross-tenan
- AWS-DVA-d2s3: Several tenants store private documents in one Amazon S3 bucket. The security team wants an IAM design that as
- AWS-DVA-d2s3: An AWS Lambda function writes customer email addresses to its CloudWatch log events. Security testing identifi
- AWS-DVA-d2s3: Fifty microservices need to read the same 10 MB JSON configuration that changes monthly. The file is too large
- AWS-DVA-d2s3: A company stores database credentials in AWS Secrets Manager and wants automatic rotation for an Amazon RDS in
- AWS-DVA-d2s3: A security team must find credit card numbers accidentally stored in S3 objects. Which service does this nativ
- AWS-DVA-d2s3: A SaaS application must keep each tenant's records in that tenant's own AWS account while one deployed applica
- AWS-DVA-d2s3: A microservice in account B must read a secret stored in account A. What must be configured?
- AWS-DVA-d2s3: An analytics team needs stable pseudonymous identifiers for customer email addresses, while authorized support
- AWS-DVA-d2s3: A developer has put a database password in the source code and it has to be replaced before the next release o
- AWS-DVA-d3s1: A Python Lambda function uses a package listed in requirements.txt, and the team needs the deployment package 
- AWS-DVA-d3s1: A developer starts from the standard SAM project scaffold and runs CLI commands from the project directory. Wh
- AWS-DVA-d3s1: A Lambda function includes native binaries, and its full dependency tree makes a ZIP deployment package exceed
- AWS-DVA-d3s1: A Lambda function needs additional processing capacity, but the team can adjust only the function's configurat
- AWS-DVA-d3s1: A production service must update feature-flag values without rebuilding or redeploying its application code, a
- AWS-DVA-d3s1: A platform engineer is setting up a deployment repository for a new AWS service. The team wants source control
- AWS-DVA-d3s1: Five application services share a repository, but each team must build, version, and deploy its service withou
- AWS-DVA-d3s1: Invalid values in a production configuration caused an outage. Before releasing an AppConfig profile version, 
- AWS-DVA-d3s1: A containerized workload runs on AWS Fargate, and the platform requirement states that every task must receive
- AWS-DVA-d3s1: A Node.js service is moving through development, testing, and production, while its configuration values diffe
- AWS-DVA-d3s1: A platform team maintains one helper library used by ten Lambda functions across multiple services. The team w
- AWS-DVA-d3s1: A company publishes a shared Lambda layer in account A. Functions in account B must reference that exact layer
- AWS-DVA-d3s1: A Lambda function requires 8 GB of temporary storage for processing files and additional CPU capacity for its 
- AWS-DVA-d3s1: An organization needs configuration changes without redeploying code, validation before rollout, automatic rol
- AWS-DVA-d3s1: A release pipeline must promote one tested application artifact unchanged through development, testing, and pr
- AWS-DVA-d3s1: A developer must define the function and the resources around it in code, so that the same stack can be built 
- AWS-DVA-d3s2: A team maintains one REST API in Amazon API Gateway and needs a /dev URL that remains separate from the existi
- AWS-DVA-d3s2: Before releasing a new AWS Lambda function, a developer must run its handler in a local container with a test 
- AWS-DVA-d3s2: An integration suite must verify a payment workflow while keeping provider traffic and side effects outside th
- AWS-DVA-d3s2: A Lambda function processes Amazon S3 object-created notifications. Before deployment, a developer needs to ex
- AWS-DVA-d3s2: A SAM application runs in production and also needs an isolated staging deployment. Each environment must use 
- AWS-DVA-d3s2: A platform team needs every commit to run a hosted pytest suite before changes can be merged. Which AWS servic
- AWS-DVA-d3s2: A development stage must send requests for /search to a Lambda alias that differs from production. How should 
- AWS-DVA-d3s2: A team needs a fast unit test suite that verifies S3 behavior without contacting AWS or depending on network l
- AWS-DVA-d3s2: A developer needs to test a SAM application locally by sending curl requests through its API routes and Lambda
- AWS-DVA-d3s2: During a production stack update, the developer expects the CloudFormation template to replace the database in
- AWS-DVA-d3s2: A third-party API supplies an OpenAPI specification, and your team must detect behavioral changes before depen
- AWS-DVA-d3s2: A DynamoDB stream triggers a Lambda function, and the staging test must exercise that flow without accessing p
- AWS-DVA-d3s2: During a CloudFormation stack update, the database tier may be replaced. The team needs a policy setting that 
- AWS-DVA-d3s2: A development API must be reachable only from workloads inside a VPC for a security review. The design should 
- AWS-DVA-d3s2: Integration tests intermittently leave conflicting records in a shared staging table, making failures difficul
- AWS-DVA-d3s3: A developer is preparing a Lambda release and repeatedly invokes the handler from the console using JSON that 
- AWS-DVA-d3s3: After a release candidate passes its test suite, the team must invoke the approved Lambda code while another d
- AWS-DVA-d3s3: An ECS service was updated last week, and the team now needs to restore the container image used by the prior 
- AWS-DVA-d3s3: A company uses AWS SAM to deploy one application to development, staging, and production, but each environment
- AWS-DVA-d3s3: A team maintains development and production stages for one REST API in API Gateway. Developers publish a chang
- AWS-DVA-d3s3: A team is building an event-driven pipeline on AWS. Before enabling a consumer, the engineer must define which
- AWS-DVA-d3s3: A delivery pipeline currently tests the Lambda alias prod, which points to version 4. After validation, the te
- AWS-DVA-d3s3: A production team runs containerized workloads on Amazon ECS Fargate. The service must use the container image
- AWS-DVA-d3s3: A product team uses AWS Amplify to host an application and wants its staging environment to follow a release-c
- AWS-DVA-d3s3: A platform team maintains infrastructure as code with AWS CloudFormation. During a planned stack update, a res
- AWS-DVA-d3s3: An ECS service deployment is blocked after new tasks repeatedly fail their container health checks. Before rol
- AWS-DVA-d3s3: During a release readiness review, a developer has an existing AWS Lambda handler and needs unit test cases dr
- AWS-DVA-d3s3: Before a release advances to the next environment, the team must ensure its automated deployment test controls
- AWS-DVA-d3s3: A deployment test must exercise an S3 event handler with a representative notification for a specific bucket a
- AWS-DVA-d3s3: Before traffic moves to production, a team requires consistent test evidence from staging and production, whil
- AWS-DVA-d3s3: A team wants every commit to be built, tested, and promoted automatically through the environments before it r
- AWS-DVA-d3s4: A team must deploy a 900 MB unzipped Lambda package containing native binaries, but the artifact exceeds the f
- AWS-DVA-d3s4: At a retail company, callers must invoke the REST API through api.acme.com without a stage name in the request
- AWS-DVA-d3s4: A company stores application source in CodeCommit and uses CodePipeline to validate each change before deploym
- AWS-DVA-d3s4: During a production release of a web application, the release policy requires zero user-facing errors and a ra
- AWS-DVA-d3s4: A service team sends 10% of production traffic to a new application version for a defined bake period while da
- AWS-DVA-d3s4: During a canary release of a new application version, a configured CodeDeploy alarm breaches its threshold. Th
- AWS-DVA-d3s4: A company is designing an AWS CI/CD workflow for a web service. As the architect, you must assign source, buil
- AWS-DVA-d3s4: A release includes infrastructure changes: the team must add an SQS queue and grant an additional IAM permissi
- AWS-DVA-d3s4: A developer pushes a commit to a feature branch in a repository used by a CI/CD pipeline. The release policy c
- AWS-DVA-d3s4: One Lambda deployment must call different backend APIs in development, staging, and production. The team wants
- AWS-DVA-d3s4: A release team needs a documented approval before its application can reach production. The pipeline currently
- AWS-DVA-d3s4: An Elastic Beanstalk environment must move to a new application version quickly. If the environment's health b
- AWS-DVA-d3s4: A product team has one tested release candidate that must be validated in a development environment before pro
- AWS-DVA-d3s4: During a deployment review, a developer notices that the new Amazon ECS task definition points to a container 
- AWS-DVA-d3s4: A development team is setting up an AWS CodePipeline workflow and needs a managed Git repository to store appl
- AWS-DVA-d3s4: A team deploys a container service and must shift the tasks gradually while the service stays available to the
- AWS-DVA-d4s1: A production API backed by Lambda returns 502 responses through API Gateway. Support needs the underlying erro
- AWS-DVA-d4s1: After a production release, a developer must identify every AWS Lambda invocation on Tuesday that ran longer t
- AWS-DVA-d4s1: An order-processing service must publish a custom count for every processed order, but the team does not want 
- AWS-DVA-d4s1: During a traffic spike, some Lambda requests are being rejected before their handlers execute. The team suspec
- AWS-DVA-d4s1: A request spanning Lambda, DynamoDB, and an external service takes 8 seconds end to end. The team needs to det
- AWS-DVA-d4s1: During a CodeDeploy deployment to an EC2 fleet, the Install lifecycle hook exits with an error. The operations
- AWS-DVA-d4s1: A CloudFormation stack update returns a failure status. The developer needs to determine which resource caused
- AWS-DVA-d4s1: An ECS service starts a task, but the task stops shortly afterward. The developer needs the specific runtime c
- AWS-DVA-d4s1: A Lambda function running in private VPC subnets times out while calling a DynamoDB table in the same AWS Regi
- AWS-DVA-d4s1: A developer must compare Lambda error counts for separate function versions over the previous seven days and p
- AWS-DVA-d4s1: A production service emits multiline stack traces that make incident queries difficult. The team needs a measu
- AWS-DVA-d4s1: Following a production deployment, a team must receive an automated notification when the application's error 
- AWS-DVA-d4s1: An API running in one AWS account intermittently receives AccessDenied while reading objects from an S3 bucket
- AWS-DVA-d4s1: A Lambda function's error rate begins rising immediately after a new version is deployed, while request traffi
- AWS-DVA-d4s1: A Lambda function named processor is invoked through its LIVE alias by an order-processing service. After a fa
- AWS-DVA-d4s1: A request through the application is slow, and the team must find which of the downstream calls is responsible
- AWS-DVA-d4s2: A support engineer is diagnosing a distributed application that spans multiple services. The team needs to det
- AWS-DVA-d4s2: A developer needs to find every X-Ray trace associated with a particular user ID after an application request 
- AWS-DVA-d4s2: An Application Load Balancer routes requests to EC2 instances, but one instance is failing its target health c
- AWS-DVA-d4s2: A team wants prompt notification when utilization of an AWS service quota is approaching its limit. Which moni
- AWS-DVA-d4s2: A service must retain searchable records of individual user actions for later investigation. Which CloudWatch 
- AWS-DVA-d4s2: A production worker must publish its QueueDepth metric to CloudWatch every minute, and the team wants to use t
- AWS-DVA-d4s2: A team is instrumenting a Node.js application with the AWS X-Ray SDK and wants the service to receive trace se
- AWS-DVA-d4s2: A distributed application handles an order in Lambda, places it on SQS, and processes it in another Lambda tha
- AWS-DVA-d4s2: A production application generates routine operational events, but engineers need detailed diagnostic data dur
- AWS-DVA-d4s2: A newly deployed service is rolling back because its load balancer targets are reported unhealthy during the f
- AWS-DVA-d4s2: A support engineer is investigating a production 502 spike and must identify the single request that triggered
- AWS-DVA-d4s2: During an operations review, an engineer needs to reduce trace volume while retaining representative request v
- AWS-DVA-d4s2: A release pipeline must notify the company chat channel after each production deployment completes, including 
- AWS-DVA-d4s2: Intermittent latency affects requests passing through API Gateway, Lambda, and DynamoDB. The team must determi
- AWS-DVA-d4s2: A SaaS platform wants to alert when daily user-action volume becomes abnormal, including seasonal patterns, wi
- AWS-DVA-d4s2: A team must collect the logs of the functions it runs and search them quickly when something goes wrong in pro
- AWS-DVA-d4s3: A platform team needs one critical Lambda function to keep predictable capacity during traffic spikes without 
- AWS-DVA-d4s3: A multilingual documentation service uses a CDN cache, and the same URL returns English, French, or German con
- AWS-DVA-d4s3: A Lambda function handles sudden traffic bursts but reports slow cold starts and missed response deadlines whi
- AWS-DVA-d4s3: A Kinesis stream feeds separate analytics and audit consumers. The analytics consumer needs every record, whil
- AWS-DVA-d4s3: A Lambda handler's P95 execution time is well below its configured timeout, yet the monthly bill shows a high 
- AWS-DVA-d4s3: During a production incident, a Lambda function responds slowly and the team must identify which downstream de
- AWS-DVA-d4s3: A read-heavy product catalog sends repeated DynamoDB queries to the same items at high request rates. The team
- AWS-DVA-d4s3: A CloudFront distribution serves stable objects, yet its cache hit rate remains low. The team suspects that re
- AWS-DVA-d4s3: One Lambda function in a shared account is exhausting concurrency and degrading unrelated functions. Operation
- AWS-DVA-d4s3: A team must select the smallest Lambda memory allocation that still meets its response-time target. The worklo
- AWS-DVA-d4s3: An ECS service normally uses 20% CPU, but brief traffic bursts push utilization to 95% and requests are thrott
- AWS-DVA-d4s3: A payments service recently began performing a 300 ms cache lookup before each database read, and end-to-end l
- AWS-DVA-d4s3: A batch consumer falls behind because it receives many records that the workload does not use, then discards t
- AWS-DVA-d4s3: After a change, a Lambda function's duration remains stable, but memory used increases with every invocation i
- AWS-DVA-d4s3: A REST API has normal p99 latency during the day, but sharp p99 spikes occur at day boundaries in one deployme
- AWS-DVA-d4s3: A database is slow because the storage cannot keep up with the reads, and the team must fix it without changin

## What to hand back

The JSON object, exactly as specified above, with 40 questions in
it. Nothing else except the two short lines of self-check at the end.
