# GCP-PCDEV — Professional Cloud Developer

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

- **Exam code:** GCP-PCDEV
- **Course slug:** gcp-pcdev
- **Examining body:** Google Cloud
- **The bank has 222 questions. The floor is 300, so it needs 78 more — this round should bring 40.**

## The published blueprint

Designing highly scalable, secure, and reliable cloud-native applications (~32%)
Building and testing applications (~23%)
Configuring cloud-native applications for deployment (~24%)
Integrating applications with Google Cloud services (~21%)

## Where the facts come from

- examGuide: https://services.google.com/fh/files/misc/professional_cloud_developer_exam_guide_english.pdf
- sampleQuestions: https://docs.google.com/forms/d/e/1FAIpQLSfFeB8zBNi2q-ar0V7iIguhk2e6P-UkrJ8OJfg6n0k6HcYLDQ/viewform
- certificationPage: https://cloud.google.com/certification/cloud-developer

Write questions that fit the blueprint above. If a question needs a fact the blueprint
does not cover, it does not belong in this bank.

## The lessons, and where the questions go

Put every question into one of these lessons using its source key in "k". Spread the
questions across the lessons in proportion to how much of the syllabus each one covers,
and give every lesson at least one.

- d1s1 — 1.1 Designing high-performing applications and APIs   (domain: Domain 1: Designing highly scalable, secure, and reliable cloud-native applications (~32%); 16 questions already)
- d1s2 — 1.2 Designing secure applications   (domain: Domain 1: Designing highly scalable, secure, and reliable cloud-native applications (~32%); 16 questions already)
- d1s3 — 1.3 Protecting data, workloads and service identities   (domain: Domain 1: Designing highly scalable, secure, and reliable cloud-native applications (~32%); 17 questions already)
- d1s4 — 1.4 Storing and accessing data   (domain: Domain 1: Designing highly scalable, secure, and reliable cloud-native applications (~32%); 16 questions already)
- d2s1 — 2.1 Setting up your development environment   (domain: Domain 2: Building and testing applications (~23%); 17 questions already)
- d2s2 — 2.2 Building   (domain: Domain 2: Building and testing applications (~23%); 17 questions already)
- d2s3 — 2.3 Testing   (domain: Domain 2: Building and testing applications (~23%); 17 questions already)
- d3s1 — 3.1 Deploying and configuring services on Cloud Run   (domain: Domain 3: Configuring cloud-native applications for deployment (~24%); 14 questions already)
- d3s2 — 3.2 Triggers, traffic and API security on Cloud Run   (domain: Domain 3: Configuring cloud-native applications for deployment (~24%); 13 questions already)
- d3s3 — 3.3 Creating GKE clusters and deploying workloads   (domain: Domain 3: Configuring cloud-native applications for deployment (~24%); 14 questions already)
- d3s4 — 3.4 Health checks, scaling and operating GKE   (domain: Domain 3: Configuring cloud-native applications for deployment (~24%); 14 questions already)
- d4s1 — 4.1 Connecting applications to databases and object storage   (domain: Domain 4: Integrating applications with Google Cloud services (~21%); 14 questions already)
- d4s2 — 4.2 Consuming Google Cloud APIs   (domain: Domain 4: Integrating applications with Google Cloud services (~21%); 12 questions already)
- d4s3 — 4.3 Messaging with Pub/Sub and application errors   (domain: Domain 4: Integrating applications with Google Cloud services (~21%); 13 questions already)
- d4s4 — 4.4 Tracing, metrics and logs   (domain: Domain 4: Integrating applications with Google Cloud services (~21%); 12 questions already)

## The questions already in the bank

Do not write these again. They are cut short so you can see the angle each one takes.

- d1s1: A platform team is choosing where to run a stateless HTTP API that has to scale to zero between traffic bursts
- d1s1: A service on Cloud Run is averaging 30 requests per second and the team wants fewer instances to lower cost. T
- d1s1: An API in a Cloud Run deployment sometimes calls a downstream service that takes just over four minutes to ans
- d1s1: A Cloud Run service handles image resizing and each container currently gets one vCPU. The team wants to raise
- d1s1: A Cloud Run service takes twelve seconds to start and its cold starts are visible to users. The team wants to 
- d1s1: A payments team enables session affinity on a Cloud Run revision that is also behind a global external Applica
- d1s1: A team wants to test a new search implementation against the live one for a small slice of traffic before deci
- d1s1: A team has moved a stateful billing service to a zonal backend so that its calls to a nearby database stay und
- d1s1: An API spends most of its time waiting on a repeated database lookup that has not changed in an hour. The team
- d1s1: A partner is allowed two thousand API calls per day against the retailer's order API, and the partner occasion
- d1s1: A team wants an event-driven design in which a write to a Cloud Storage bucket triggers a Cloud Run job, and t
- d1s1: A team needs to run a nightly reconciliation that calls four services in a fixed order, retries a failed step,
- d1s1: A team exposes a gRPC service internally and a REST service to a partner portal. Both services need to be reac
- d1s1: A Cloud Run service has no maximum instances setting and a traffic spike once a quarter takes it far beyond it
- d1s1: A Cloud Run service for a mobile app backend is idle overnight. The team wants the service to keep a single in
- d1s1: A containerised API on Cloud Run must stay responsive during a traffic spike and must not scale to zero betwee
- d1s2: An application needs a third-party API key that the provider rotates every thirty days. The team wants the rot
- d1s2: A team encrypts customer records with Cloud KMS and must rotate the key yearly without re-encrypting every exi
- d1s2: A GKE cluster currently mounts a service account key file into every pod so the pods can read a Cloud Storage 
- d1s2: A developer runs a service locally against a real Google Cloud project and the client library reports that no 
- d1s2: A support engineer must run one administrative command as a production service account. The team does not want
- d1s2: An application running on Cloud Run connects to a Cloud SQL instance that has no public IP address. The team w
- d1s2: An internal reporting application on a Compute Engine instance must be reachable by employees but not by anyon
- d1s2: After a release, the security team wants to know whether the new web application exposes common flaws such as 
- d1s2: A pipeline builds a container image that bundles an open source library with a published vulnerability. The te
- d1s2: A release pipeline builds an image, signs an attestation that records its digest, and the cluster should only 
- d1s2: A production incident means the only signed image available fails the Binary Authorization policy. The inciden
- d1s2: A bucket holds nightly exports that are read once and then never again, but the finance rule says they must be
- d1s2: A Cloud Storage lifecycle rule must delete any object that was overwritten twice and is more than thirty days 
- d1s2: A regulator requires that a bucket of customer records is kept for seven years, and that the retention period 
- d1s2: An investigation must stop objects in a bucket from being deleted for two weeks, and the retention policy on t
- d1s2: An application needs a database password and a signing key, and the security team forbids both from sitting in
- d1s3: A GKE cluster hosts a payment service and an internal reporting service, and the team wants a pod on the repor
- d1s3: A GKE cluster must reach a private Cloud SQL instance without exposing the database to the internet or adding 
- d1s3: A team wants mutual TLS and request level telemetry between services in a GKE cluster, and does not want to ch
- d1s3: A consumer application needs users to sign in with an email address and a second factor, and the team must not
- d1s3: An audit finds that a service account for a nightly job holds the Editor role on the project, which is far mor
- d1s3: A retailer's public API is hammered by a flash sale, and each request fans out to three back ends. The team wa
- d1s3: A company exposes a partner-facing API through Cloud API Gateway. The partner's application sends a body that 
- d1s3: A team must roll out a new revision of a Cloud Run service to a small percentage of traffic, watch error rates
- d1s3: A load balancer must serve an internal microservice that is only reachable from inside the corporate network, 
- d1s3: A Cloud Run service scales out on CPU utilisation, but the team's container is mostly waiting on I/O and the u
- d1s3: A team reads a catalogue repeatedly and has found that a newly written object occasionally cannot be seen by a
- d1s3: A partner portal must let a user download one invoice PDF for a week, and the finance team does not want to gr
- d1s3: A media team uploads nightly masters that are read about once a year for the archive review, and the finance r
- d1s3: A backend must write 200 gigabytes of raw sensor files a day to object storage and later process them, and the
- d1s3: A support engineer overwrote a report in a bucket, and the compliance rule needs the original recovered exactl
- d1s3: A team must let a partner's backend read one specific export each night for a month, and it must not create or
- d1s3: A workload running outside Google Cloud must call a BigQuery table without any key file being deployed with it
- d1s4: A team stores a 40 terabyte table of time series telemetry with high write throughput, and it already runs an 
- d1s4: A payments service runs in three continents and must never show a stale balance to a customer, even during a r
- d1s4: A mobile field-service app for a customer must keep working when the device loses signal, write records locall
- d1s4: An analyst queries two years of clickstream events in BigQuery, and every query scans the whole table even tho
- d1s4: After partitioning a BigQuery table by date, queries still scan a lot of data because they also filter on cust
- d1s4: A retailer wants to predict churn from the same event data its analysts already query in BigQuery, without mov
- d1s4: A payments system on Cloud SQL must keep serving if one zone of its region fails, and the team wants the recov
- d1s4: A developer stores application profile documents in Firestore and has to design the schema before writing any 
- d1s4: A design review covers both online transactions and heavy reporting over the same PostgreSQL data, and the tea
- d1s4: A global payments company must keep writes available across three continents with no manual failover step, and
- d1s4: A team must decide where to place a bucket that serves users in Europe, Asia and North America, and it wants t
- d1s4: A company wants its developers to keep reading a product catalogue that changes a few times a day, and it want
- d1s4: An application reads a customer's profile and their last ten orders, and it must never show an order that belo
- d1s4: A service must write telemetry to Cloud Storage, index it for querying, and then train a model on it, and the 
- d1s4: A reviewer notes that a BigQuery query over a partitioned table costs far more than expected and reads every p
- d1s4: An application writes user uploads to Cloud Storage and later lists and serves them, and the objects must not 
- d2s1: A team's unit tests write to Firestore and must run on a developer laptop without touching a real project. Whi
- d2s1: A developer needs the environment variables that point an application at a local emulator and does not want to
- d2s1: An engineer opens Cloud Shell for the first time and finds the Google Cloud CLI already authenticated to their
- d2s1: A team wants a development machine where the home directory survives between days, with a generous disk, a cho
- d2s1: A team wants the same Google Cloud deployment workflow in Visual Studio Code, in a JetBrains IDE and in the br
- d2s1: A developer wants Gemini to suggest a completion that matches the code already in the repository rather than a
- d2s1: A developer wants an assistant to be able to act on a live Cloud Run project, for example to list services and
- d2s1: A CI script runs a series of gcloud commands and the first one acts on the wrong project because a previous de
- d2s1: A developer needs a command that the CLI only exposes as a preview feature, and the team also wants an extra g
- d2s1: An engineer wants the browser to show a running local web application on a public address, so that a colleague
- d2s1: A developer works in Cloud Shell every day and needs the source files they create to still be there tomorrow m
- d2s1: A local integration test publishes messages to a real topic, and the developer does not want the test to creat
- d2s1: A team wants a developer to run a service locally with the same debugging experience as production, including 
- d2s1: A developer is tired of looking up the exact gcloud flag for a deployment command and would rather describe th
- d2s1: A team has moved from a monolith to thirty services and now wants to run a few of them together on one machine
- d2s1: A new engineer joins a team that works entirely in Cloud Shell and needs the same gcloud behaviour as the rest
- d2s1: A developer must debug a service running in a GKE cluster before it is deployed, and the fix must not need por
- d2s2: A team wants one build config file that works for every branch, and each build must stamp the commit it came f
- d2s2: A build produces a jar file and a Python wheel as well as a container image, and the team wants each output st
- d2s2: A repository has only a Dockerfile and no build config file at all, and the team wants Cloud Build to compile 
- d2s2: A build needs to write the first seven characters of the commit identifier into a version file, so that the lo
- d2s2: A pull request trigger needs to label the image with the branch the change is proposed from and the branch it 
- d2s2: A build step needs a database password, and the security review will not accept a secret written into the buil
- d2s2: A release pipeline publishes an event to a topic and expects a build to start automatically, and the team does
- d2s2: A team uses a source repository host that Google Cloud does not connect to directly, and it wants a build to s
- d2s2: A security team wants proof of where each deployed image came from, which build system produced it and what wa
- d2s2: A team wants the provenance of its images to satisfy a supply chain standard, and the reviewer asks which SLSA
- d2s2: A team turned provenance on for every build, but some of the artefacts produced by those builds have no attest
- d2s2: A pipeline pushes a container image to Artifact Registry and the deploy step that follows needs the exact addr
- d2s2: A build needs to reach a Maven repository and a Python package repository as well as a Docker registry, and th
- d2s2: A security review finds that the build running inside the pipeline inherits broad permissions from the identit
- d2s2: A team wants the outcome of every build step to be searchable in the same place as the rest of the service log
- d2s2: A test fails on the pipeline every time but passes on a developer machine, and the team needs to see exactly w
- d2s2: A team must build the container image and run the unit tests before anything is published, and the same pipeli
- d2s3: A team wants to write unit tests for a service that talks to Firestore, and the developer needs help producing
- d2s3: A build has a step that starts the Firestore emulator and a later step that runs the integration suite against
- d2s3: A build config step has a name field set to a builder image and an args field listing the flags. The team also
- d2s3: An integration test in Cloud Build runs a script that exits with status one when an assertion fails. What does
- d2s3: A team wants its integration tests to run against a local Firestore rather than a real project, so that the pi
- d2s3: A team wants a smoke test that proves the deployed service actually answers requests, and the deployment happe
- d2s3: A developer wants to run the same Cloud Build test definition from a terminal before pushing the change, and t
- d2s3: A test needs to reach a database that only exists inside the corporate network, and the pipeline is not allowe
- d2s3: A build produces a coverage report as a file, and the team wants it kept with the build record rather than onl
- d2s3: A reviewer asks which identity the test code ran as, because the test created a resource in the project during
- d2s3: A team runs a unit test suite and an integration test suite in the same pipeline, and the integration tests ne
- d2s3: A developer wants a test that fails whenever a schema change breaks the contract with the mobile client, and t
- d2s3: A pipeline has a step that needs the artefact produced by an earlier step, and the earlier step has no id of i
- d2s3: A company wants every pull request to be validated by the full integration suite before it is merged, and a fa
- d2s3: A pipeline's build must reach an artifact repository that sits inside the corporate network and has no public 
- d2s3: A release pipeline needs the built image pushed to Artifact Registry and then deployed to Cloud Run, and the t
- d2s3: A pipeline must prove that the image it deploys is the one it built, and the team must be able to pull that ex
- d3s1: A team has a Python repository and wants Cloud Run to build the container and deploy it in a single command fr
- d3s1: A service must call a private Cloud SQL instance and an internal API inside the corporate VPC, and neither of 
- d3s1: An engineer wants a partner application to call a Cloud Run service over HTTPS without the partner holding any
- d3s1: A Cloud Run service reads an API token that must not appear in the container image or in the deployment comman
- d3s1: A nightly reconciliation takes twenty minutes per run, and the team does not want it to sit behind an HTTP end
- d3s1: A job processes two thousand records and the team wants at most fifty of them handled at a time, with each rec
- d3s1: A team needs to publish a new revision of a service, verify it against real traffic for ten percent of users, 
- d3s1: A service is invokable by another service in the same project, and the team wants the call to travel on an aut
- d3s1: A service is invokable by another service in the same project, and the team wants the call to travel on an aut
- d3s1: A container image starts its own HTTP server on a fixed port, and the service returns a connection refused err
- d3s1: A service is called only by another service in the same project, and the team wants the service itself to reje
- d3s1: A file arrives in a Cloud Storage bucket and must trigger a small service that processes the new object as soo
- d3s1: A nightly report must be triggered at two in the morning without keeping a server running, and the report itse
- d3s1: A Cloud Run service slows down under load because each container handles many requests at the same time, and t
- d3s2: A service has to read a configuration value that changes without a redeploy, and the team wants the value to c
- d3s2: A deployment must be reproducible and auditable, so the team wants the exact image that was reviewed to be the
- d3s2: A service takes forty seconds to become ready, and the platform keeps sending requests to it before it can ans
- d3s2: A team is moving a service that needs the second generation runtime features, such as CPU boost and parallel r
- d3s2: A company runs its own API in front of a Cloud Run service and wants the API to enforce quotas, attach API key
- d3s2: A team wants a Pub/Sub subscription to deliver messages straight to a Cloud Run service over HTTPS, and the se
- d3s2: A team wants to keep a report service private and still have Cloud Scheduler start it at a set time each night
- d3s2: A developer has a container image in Artifact Registry and wants to deploy it to Cloud Run in a chosen region 
- d3s2: A team has built a new version of a service and wants to check the first revision against the second before pr
- d3s2: A service must write to a Cloud Storage bucket that lives in another project, and the platform team wants the 
- d3s2: A team wants a Cloud Run job to be triggered by a bucket object change rather than by a schedule, and the job 
- d3s2: A reviewer asks how the team would confirm that the container in production is the same artefact that passed t
- d3s2: A team wants a service to expose an API to a partner and to record which partner called which endpoint, and th
- d3s3: A team wants its GKE cluster to survive the loss of a single zone without changing anything about how the work
- d3s3: A team wants to test a new Kubernetes version in production first, and they need the new features before the c
- d3s3: A team no longer wants to size node pools, patch nodes or plan upgrades, and it is happy to request resources 
- d3s3: A Pod in an Autopilot cluster asks for fifty megabytes of memory, and the platform applies a default because t
- d3s3: A team moves to Autopilot and wants to know what it will be charged for each month, since the cost model diffe
- d3s3: A developer has just created a GKE cluster and the kubectl command cannot reach it with a connection error. Wh
- d3s3: A workload must be scaled between one and ten replicas as the queue depth changes, and the team wants a five m
- d3s3: A workload scales to ten replicas during the day and back to none at night, and the team wants no Pod running 
- d3s3: A workload must scale on the depth of a message queue rather than on CPU, and the queue depth is published as 
- d3s3: Pods are pending because the cluster has no node with room for them, and the workload's own replica count is a
- d3s3: A team has moved its cluster to a VPC native configuration and its Pods can no longer reach an internal servic
- d3s3: A team must make sure that only the payments namespace may reach the database pods, and the cluster runs the s
- d3s3: A team wants to roll out a new version of a Deployment and to stop and revert it if the error rate climbs. Whi
- d3s3: A team runs a stateless API on GKE, and the platform team owns the cluster while the application team owns how
- d3s4: A container takes ninety seconds to become ready, and the liveness probe is failing during that time, so the p
- d3s4: A workload keeps a database per Pod with a stable identity and a stable network address across rescheduling. W
- d3s4: A team needs a DaemonSet that collects logs from every node in the cluster, but the workload will run in an Au
- d3s4: A Pod in a GKE cluster has to call a Google Cloud API, and the security review will not accept a service accou
- d3s4: A team wants the cluster's own metrics and the workload's custom metrics in the same Cloud Monitoring project,
- d3s4: A team must be able to roll a cluster back to the previous Kubernetes version after an upgrade causes a regres
- d3s4: A service in a cluster is scaled from one replica to five by the autoscaler, and the team wants to see the rep
- d3s4: A cluster is created without any node pool configuration, and the platform has to place a Pod that asks for a 
- d3s4: A team wants to see the difference between the cluster autoscaler and the horizontal pod autoscaler, and the w
- d3s4: A team has a workload that must keep at least four Pods running while nodes are drained for maintenance, and i
- d3s4: A developer applies a manifest and the Pods stay in the Pending state with a message that the cluster has no n
- d3s4: A team has a workload that needs to reach an internal API in another project over private addressing, and the 
- d3s4: A team has several GKE clusters in different projects, and a developer wants to know which one a kubectl comma
- d3s4: A GKE workload must add pods when it is busy and must not add cluster nodes when it is not, and the team wants
- d4s1: A Cloud SQL instance has no public IP, and the application runs on a Compute Engine instance in the same proje
- d4s1: A team wants the database password to leave the application entirely, so that the connection is authenticated 
- d4s1: Two services update the same Firestore document, and the team wants the second write to fail rather than overw
- d4s1: A Firestore transaction sends a confirmation email inside its callback, and the team sees several confirmation
- d4s1: A field-service application must keep recording inspections while a tablet is out of signal, and the records h
- d4s1: An application uploads a four gigabyte file and the transfer fails at ninety percent, so the user has to start
- d4s1: An application must write a two hundred megabyte object and the team wants the upload to be as fast as the net
- d4s1: A reviewer asks why the application code should not implement its own retry loop around a Firestore call, and 
- d4s1: A service calls a Google Cloud API from a Cloud Run revision, and the review asks how the call is authenticate
- d4s1: A partner calls a Google Cloud API directly from a browser application, and the data is public so no principal
- d4s1: A team's calls to a Google Cloud API fail with a permission denied error, and the code is correct and the proj
- d4s1: A team wants its own service to call a Google Cloud API with a token that expires in an hour and is then fetch
- d4s1: A team wants its service to produce spans, metrics and log entries that the platform stores for the team dashb
- d4s1: An application on Cloud Run must reach a Cloud SQL instance privately, and it must not open a fresh database c
- d4s2: A service calls an API that returns a hundred fields but only uses three of them, and the response is slow to 
- d4s2: A service must list every project in the organisation, and the list has thousands of entries in it. What must 
- d4s2: A worker writes one record per message to a Google Cloud API and the round trip latency dominates the processi
- d4s2: A service polls an API every minute for a resource that changes rarely, and the response body is large. Which 
- d4s2: A call fails with a rate limit error, and the team wants the client to recover without hammering the service a
- d4s2: A call fails with an invalid argument error, and the client is configured to retry every failure it sees. What
- d4s2: Two internal services exchange large structured payloads several times a second, and the team wants the lowest
- d4s2: A developer needs to know the exact request body a Google Cloud API expects before writing any of the client c
- d4s2: A service publishes thousands of events a second to a topic, and the team must know how far behind the subscri
- d4s2: A team is charged for the calls its service makes to Google Cloud APIs, and the bill is much larger than the t
- d4s2: A call returns a resource exhausted error because the project has hit its quota for that API. How should the c
- d4s2: A reviewer asks why the code sets a Cache-Control header on the request for a resource that rarely changes. Wh
- d4s3: A service consumes a Pub/Sub topic, and it wants the service to deliver each message to its own HTTPS endpoint
- d4s3: A subscriber takes thirty seconds to process a message, and the default acknowledgment deadline is only ten se
- d4s3: A subscription processes messages for the same customer account, and the team must be sure that the updates fo
- d4s3: A team enables exactly-once delivery on a pull subscription and writes the subscriber so that it acknowledges 
- d4s3: A subscription keeps failing on one malformed message and the other messages are being held up behind it. Wher
- d4s3: A regulatory rule says that a message that has not been acknowledged must be recoverable for a full month. Wha
- d4s3: A publisher writes to a topic from several instances of a service, and the team wants to be sure that a messag
- d4s3: A team reads a stack trace out of the log entries and wants to jump straight to the trace of the request that 
- d4s3: A service throws the same exception several hundred times a day, and the team wants one place to see the failu
- d4s3: A team's application catches an unhandled exception and the failure disappears because nothing reports it to t
- d4s3: A team must find out how much of a request's latency is spent in the database rather than in the application c
- d4s3: An application makes a call and needs to know which of the service's own components is the slow one. What shou
- d4s3: A producer publishes events that a consumer reads at least once, and the team must be able to see why a partic
- d4s4: A service is slow and the team can see that the latency has risen, but they cannot tell which service in the c
- d4s4: A team must pass the trace of a request from one service to the next, and the reviewer wants the modern header
- d4s4: An application still propagates the older trace header because a partner system only understands that form, an
- d4s4: A team wants to alert when a service returns an error more than a hundred times an hour, and the service alrea
- d4s4: A team wants an alert to reach the on-call engineer at three in the morning without sending the alert to a sha
- d4s4: A service has a written objective that ninety nine percent of its requests succeed within three hundred millis
- d4s4: The compliance team needs every log entry from the production project in a bucket that its own analysts can se
- d4s4: A chatty service fills the shared log bucket with thousands of entries a minute, and the other teams complain 
- d4s4: A team's log entries are all written at the default level, and the monitoring system treats a failed payment t
- d4s4: A team already instruments its services with OpenTelemetry and does not want to adopt another Google Cloud spe
- d4s4: An on-call engineer has a service that is failing intermittently and reading raw logs by hand is slow. What do
- d4s4: A service produces a span for every request, and the team wants to keep the volume of traces affordable while 

## What to hand back

The JSON object, exactly as specified above, with 40 questions in
it. Nothing else except the two short lines of self-check at the end.
