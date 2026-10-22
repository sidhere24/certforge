# GCP-PDO — Professional Cloud DevOps Engineer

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

- **Exam code:** GCP-PDO
- **Course slug:** gcp-pdo
- **Examining body:** Google Cloud
- **The bank has 180 questions. The floor is 300, so it needs 120 more — this round should bring 40.**

## The published blueprint

Bootstrap and maintain a Google Cloud organization
Apply site reliability engineering practices
Build and implement CI/CD pipelines, including continuous testing, for application, infrastructure, and machine learning workloads
Implement observability practices and troubleshoot issues
Optimize performance and cost

## Where the facts come from

- examGuide: https://services.google.com/fh/files/misc/professional_cloud_database_engineer_exam_guide_english.pdf
- sampleQuestions: https://docs.google.com/forms/d/e/1FAIpQLSe55cAg8a3NzgV_QCJ2_F75NAyE44Z-XuVB6oPJXaWnI5UBIQ/viewform
- certificationPage: https://cloud.google.com/certification/cloud-database-engineer

Write questions that fit the blueprint above. If a question needs a fact the blueprint
does not cover, it does not belong in this bank.

## The lessons, and where the questions go

Put every question into one of these lessons using its source key in "k". Spread the
questions across the lessons in proportion to how much of the syllabus each one covers,
and give every lesson at least one.

- GCP-PDO-d1s1 — 1.1 Resource hierarchy: organization, folders, and projects   (domain: Bootstrap and maintain a Google Cloud organization; 9 questions already)
- GCP-PDO-d1s2 — 1.2 Organization policies and constraints   (domain: Bootstrap and maintain a Google Cloud organization; 9 questions already)
- GCP-PDO-d1s3 — 1.3 IAM setup: roles, groups, service accounts, and conditions   (domain: Bootstrap and maintain a Google Cloud organization; 9 questions already)
- GCP-PDO-d1s4 — 1.4 Running the organization at scale: quotas, labels, and notifications   (domain: Bootstrap and maintain a Google Cloud organization; 9 questions already)
- GCP-PDO-d2s1 — 2.1 Service level indicators and service level objectives   (domain: Apply site reliability engineering practices; 10 questions already)
- GCP-PDO-d2s2 — 2.2 Error budgets and the maths of reliability targets   (domain: Apply site reliability engineering practices; 8 questions already)
- GCP-PDO-d2s3 — 2.3 Toil, automation, and incident response   (domain: Apply site reliability engineering practices; 9 questions already)
- GCP-PDO-d2s4 — 2.4 Monitoring distributed systems and the four golden signals   (domain: Apply site reliability engineering practices; 9 questions already)
- GCP-PDO-d3s1 — 3.1 Cloud Build: build configuration, steps, and triggers   (domain: Build and implement CI/CD pipelines, including continuous testing, for application, infrastructure, and machine learning workloads; 9 questions already)
- GCP-PDO-d3s2 — 3.2 Artifact Registry and source code repositories   (domain: Build and implement CI/CD pipelines, including continuous testing, for application, infrastructure, and machine learning workloads; 9 questions already)
- GCP-PDO-d3s3 — 3.3 Cloud Deploy: strategies, verification, and rollout control   (domain: Build and implement CI/CD pipelines, including continuous testing, for application, infrastructure, and machine learning workloads; 8 questions already)
- GCP-PDO-d3s4 — 3.4 CI/CD for infrastructure as code and machine learning workloads   (domain: Build and implement CI/CD pipelines, including continuous testing, for application, infrastructure, and machine learning workloads; 10 questions already)
- GCP-PDO-d4s1 — 4.1 Cloud Monitoring: metrics, dashboards, and alerting policies   (domain: Implement observability practices and troubleshoot issues; 9 questions already)
- GCP-PDO-d4s2 — 4.2 Cloud Logging: log sinks, routing, and log-based metrics   (domain: Implement observability practices and troubleshoot issues; 9 questions already)
- GCP-PDO-d4s3 — 4.3 Cloud Trace: distributed tracing and latency analysis   (domain: Implement observability practices and troubleshoot issues; 9 questions already)
- GCP-PDO-d4s4 — 4.4 Troubleshooting a live system end to end   (domain: Implement observability practices and troubleshoot issues; 9 questions already)
- GCP-PDO-d5s1 — 5.1 Rightsizing and committed use discounts   (domain: Optimize performance and cost; 9 questions already)
- GCP-PDO-d5s2 — 5.2 Cost allocation, budgets, and billing data   (domain: Optimize performance and cost; 10 questions already)
- GCP-PDO-d5s3 — 5.3 Finding waste: the Recommender, idle resources, and Spot capacity   (domain: Optimize performance and cost; 8 questions already)
- GCP-PDO-d5s4 — 5.4 Performance tuning against cost   (domain: Optimize performance and cost; 9 questions already)

## The questions already in the bank

Do not write these again. They are cut short so you can see the angle each one takes.

- GCP-PDO-d1s1: A retailer runs 40 product teams, each owning one project, all inside a folder called Products. The security t
- GCP-PDO-d1s1: A platform team is drawing the Google Cloud resource hierarchy for a new organization and wants the documented
- GCP-PDO-d1s1: Finance wants a monthly cost report per product team. Each team already owns exactly one project, and all of t
- GCP-PDO-d1s1: A platform engineer moves a production project from the Legacy folder into the Platform folder. The Legacy fol
- GCP-PDO-d1s1: A startup signed up with Google Workspace and later bought a second Workspace domain for a subsidiary. The pla
- GCP-PDO-d1s1: A company now has a Google Cloud organization for its domain. A developer creates a project from a managed use
- GCP-PDO-d1s1: A platform engineer wants to enable the Resource Manager features that need a Google Cloud organization, and t
- GCP-PDO-d1s1: A platform architect is writing the onboarding section of a runbook for a new business unit joining an existin
- GCP-PDO-d1s1: A governance lead needs an inventory of every project, bucket, and cluster in the organization, with the label
- GCP-PDO-d1s2: A company has no organization policy written anywhere, yet a team reports that they cannot create a resource i
- GCP-PDO-d1s2: A platform engineer wants every resource in the organisation to be created only in the regions the company has
- GCP-PDO-d1s2: A security engineer wants to block serial port access on every virtual machine, but one hardware integration t
- GCP-PDO-d1s2: A folder policy constrains resource creation, and a project inside that folder also has a policy for the same 
- GCP-PDO-d1s2: A regulated customer needs a rule Google has not published a built-in constraint for: only virtual machines wi
- GCP-PDO-d1s2: A platform team wants to give the whole organisation one set of guardrails and still let individual product te
- GCP-PDO-d1s2: A developer cannot create a virtual machine in a region the company has never written any policy about, and th
- GCP-PDO-d1s2: A compliance team wants to prove that no virtual machine in the organization exposes a serial port, and wants 
- GCP-PDO-d1s2: A platform engineer is designing guardrails for a multi-team organisation and must pick the right mechanism fo
- GCP-PDO-d1s3: A platform team needs to give a new data pipeline permission to read one Cloud Storage bucket and to pull imag
- GCP-PDO-d1s3: An engineer joins the data platform team. The team already has a group with the right predefined role, and the
- GCP-PDO-d1s3: A deployment pipeline stores its service account key in the team configuration repository so that the build ca
- GCP-PDO-d1s3: A support team needs emergency read access to one production project for a two-hour incident window. The team 
- GCP-PDO-d1s3: A security reviewer wants to guarantee that no principal in the company can ever hold the ability to delete a 
- GCP-PDO-d1s3: An auditor reviews a project IAM policy and finds a binding that grants roles/owner to a single contractor who
- GCP-PDO-d1s3: A team runs two production workloads on the same platform. One uses the default service account that the runti
- GCP-PDO-d1s3: A platform engineer is choosing between a basic role, a predefined role, and a custom role for a new job funct
- GCP-PDO-d1s3: A service account on a project can authenticate with a downloaded key, but the team would rather not hold a st
- GCP-PDO-d1s4: A team Cloud Run workload starts failing with a quota error that it has never seen before, and asks the platfo
- GCP-PDO-d1s4: A platform team wants one filter that can find every resource belonging to a business unit that is being wound
- GCP-PDO-d1s4: A newly created project in the organisation has no notification recipients, so a security notice about a leake
- GCP-PDO-d1s4: A company wants to stop engineers enabling arbitrary APIs in production projects while still letting the platf
- GCP-PDO-d1s4: A compliance auditor asks who changed the roles granted on a production project last Thursday, and also wants 
- GCP-PDO-d1s4: A platform engineer is choosing where to apply an organization-wide setting so that every current and future p
- GCP-PDO-d1s4: A new platform policy requires every production resource to carry a cost-centre label. Which control guarantee
- GCP-PDO-d1s4: A platform engineer is writing a runbook for taking over an organisation that nobody has documented before. Wh
- GCP-PDO-d1s4: A developer reports that a service account key was created in their project without anyone on the team doing i
- GCP-PDO-d2s1: A product manager asks the team to sign up to a 99.99 per cent uptime target for the checkout API in the first
- GCP-PDO-d2s1: A stakeholder asks how the team can tell an SLO apart from an SLA during a quarterly review of the reliability
- GCP-PDO-d2s1: A team is defining an SLI for a request-serving API and wants to know what the denominator of the ratio should
- GCP-PDO-d2s1: A platform team reviews its service objectives and notices that every 30-day window contains a different numbe
- GCP-PDO-d2s1: A team has drafted an SLO for its search API, but the product manager and the on-call engineers have not signe
- GCP-PDO-d2s1: An audit asks the team to show that the reliability objective they report to the regulator is an SLO rather th
- GCP-PDO-d2s1: A data team needs a reliability objective for a nightly batch job rather than a request-serving API, and the u
- GCP-PDO-d2s1: A platform engineer is summarising the SRE guidance on objectives for a new team that has never set one before
- GCP-PDO-d2s1: A service has several important user journeys and no single request represents the whole experience. The SRE w
- GCP-PDO-d2s1: A team tracks its error budget daily but the leadership review only happens quarterly. The SRE guidance descri
- GCP-PDO-d2s2: A service has a 99.9 per cent SLO and receives 3 million requests over a four-week window. How many failed req
- GCP-PDO-d2s2: A single outage in the four-week window produced 1,500 failed requests for the 99.9 per cent payments API. Wha
- GCP-PDO-d2s2: The team on a payments API sees the error budget fall by 40 per cent in a single afternoon of peak traffic. Wh
- GCP-PDO-d2s2: A team has run out of error budget for the quarter and the product team wants to continue releasing features. 
- GCP-PDO-d2s2: A lead engineer claims the SLO cannot be met without the team working unsustainable hours. Which step does the
- GCP-PDO-d2s2: Two candidate reliability projects are on the table: automating rollbacks, and moving to a replicated data sto
- GCP-PDO-d2s2: A team writes an error budget policy but never takes it to the product manager or the developers for approval.
- GCP-PDO-d2s2: A team is designing the reliability objectives for a new service and is deciding what it may claim about them.
- GCP-PDO-d2s3: An on-call engineer spends twenty minutes every night running a reconciliation script by hand, and the number 
- GCP-PDO-d2s3: During a production incident the most experienced engineer starts debugging while also trying to decide what t
- GCP-PDO-d2s3: A service is overloaded and every request is timing out, with the fleet already running at its maximum size. W
- GCP-PDO-d2s3: A postmortem names the engineer who pushed the faulty change and the incident review ends there. A reviewer as
- GCP-PDO-d2s3: A team automates a nightly reconciliation with a script written quickly, and the script fails one night in ten
- GCP-PDO-d2s3: An incident runs for nine hours across a shift change, and the incoming engineer starts without knowing what h
- GCP-PDO-d2s3: A service is running slowly and the team suspects the service itself rather than its dependencies. What does t
- GCP-PDO-d2s3: A platform lead is reviewing how the team spends its on-call hours and wants to remove the work that is not wo
- GCP-PDO-d2s3: A team keeps finding that its incident reviews produce long documents that nobody reads and no actions are eve
- GCP-PDO-d2s4: A team can only afford four metrics on the front page of its dashboard for a user-facing service, and the plat
- GCP-PDO-d2s4: An engineer writes an alert rule that pages the team whenever the replica database is slow. The SRE Book says 
- GCP-PDO-d2s4: A service is returning errors quickly during an incident, and the team notices that its latency chart still lo
- GCP-PDO-d2s4: The on-call rota has started skimming pages and several real alerts went unread last month. The SRE Book descr
- GCP-PDO-d2s4: A platform team wants to know which saturation metric to watch so that they can act before errors appear in th
- GCP-PDO-d2s4: A rule fires whenever a stateless replica restarts, which the team considers normal operation for the service.
- GCP-PDO-d2s4: A team wants to instrument its service so that it can both watch user-visible behaviour from outside and under
- GCP-PDO-d2s4: A monitoring stack is so complex that only two people in the company can interpret a dashboard when a page fir
- GCP-PDO-d2s4: After a page fires, the on-call engineer spends twenty minutes opening dashboards to find which component is s
- GCP-PDO-d3s1: A team wants every push to the main branch to compile a container image and run the unit tests before the imag
- GCP-PDO-d3s1: A build configuration file is shared by three environments, and the engineers keep editing the file every time
- GCP-PDO-d3s1: A platform team needs a build to start when an image is pushed to a registry by another pipeline, and the trig
- GCP-PDO-d3s1: A build needs to pull a private image from a registry inside the corporate network, and the team does not want
- GCP-PDO-d3s1: A developer wants to run the same pipeline locally against a checkout before pushing a change, rather than wai
- GCP-PDO-d3s1: A security review finds that the build service account for a pipeline holds the Editor role on the project. Th
- GCP-PDO-d3s1: A team wants the build to authenticate to Google Cloud with short-lived credentials so that no key file has to
- GCP-PDO-d3s1: A platform engineer is describing how a Google Cloud build pipeline should be set up for a team that is starti
- GCP-PDO-d3s1: A team runs a scan of its own dependencies once a week and wants the pipeline to do it on a schedule rather th
- GCP-PDO-d3s2: A team has images in the old gcr.io registry and a deployment that still points at them. The build started fai
- GCP-PDO-d3s2: A team needs a repository for container images and another for its Maven dependencies, and it wants to know ho
- GCP-PDO-d3s2: A repository has 400 container images in it, most of them old tags from releases that nobody runs any more. Wh
- GCP-PDO-d3s2: A team is about to apply a cleanup policy that will delete several hundred artefacts, and some services may st
- GCP-PDO-d3s2: A platform team wants its users in several continents to pull container images with the lowest latency, and it
- GCP-PDO-d3s2: A new organisation wants to start using Cloud Source Repositories for the source code of its pipeline, and it 
- GCP-PDO-d3s2: A deployment script pulls the container image by the tag latest, and two services on the same tag are found ru
- GCP-PDO-d3s2: A platform engineer is summarising the Google Cloud options for storing the artefacts a pipeline produces. Whi
- GCP-PDO-d3s2: A build pushes a container image to a repository that lives in the same region as the build workers, and a run
- GCP-PDO-d3s3: A team has a delivery pipeline with a staging target and a production target, and a new release has been creat
- GCP-PDO-d3s3: A team wants the smallest share of real users to meet the new version first while everyone else stays on the c
- GCP-PDO-d3s3: A team configures a verification job for its production target, and the check fails on the canary phase of the
- GCP-PDO-d3s3: A regulated team requires a named service owner to approve every release into production, and the owner wants 
- GCP-PDO-d3s3: A release caused a spike in errors in production and the on-call engineer rolled back by hand, which took twen
- GCP-PDO-d3s3: A team runs Cloud Deploy against a Cloud Run service, and the platform lead describes that runtime as being se
- GCP-PDO-d3s3: A platform engineer is describing the Cloud Deploy model to a new team that has never used the service before 
- GCP-PDO-d3s3: A team uses a blue-green strategy for its production target, and the new version in the idle environment is fa
- GCP-PDO-d3s4: A team runs Terraform from a workstation when infrastructure has to change, and a reviewer approves the plan b
- GCP-PDO-d3s4: A team wants an infrastructure pipeline that can be re-run after a failure without causing a second set of cha
- GCP-PDO-d3s4: A platform team runs a Vertex AI pipeline every night to retrain a model, and the engineers cannot tell which 
- GCP-PDO-d3s4: A team registers a trained model and then hard-codes its version number into the code of three services. The p
- GCP-PDO-d3s4: A team has promoted a retrained model to production and the dashboards look normal, but customers complain tha
- GCP-PDO-d3s4: A machine learning team wants to specialise an existing general model on their own labelled examples rather th
- GCP-PDO-d3s4: A platform team wants to give the infrastructure pipeline the same review discipline as the application pipeli
- GCP-PDO-d3s4: A team is building a machine learning pipeline and wants the same guarantees the application pipeline gives th
- GCP-PDO-d3s4: An engineer has a stale copy of the Terraform state on a laptop and proposes to apply from it to save time. Wh
- GCP-PDO-d3s4: A team has just deployed a new model version to production and wants to know whether the live data still match
- GCP-PDO-d4s1: A team charts the total number of requests a service has served since it started, and reads the rising line as
- GCP-PDO-d4s1: A service writes no metrics at all for several minutes, and the team only finds out when a user complains. Whi
- GCP-PDO-d4s1: A team has one alerting policy that fires for everybody in the company, and the on-call rota cannot tell which
- GCP-PDO-d4s1: A service is meeting its objective, but a short error spike sends a page to the on-call engineer every few wee
- GCP-PDO-d4s1: A platform team runs Prometheus collectors on its own Kubernetes cluster and wants to keep the Prometheus metr
- GCP-PDO-d4s1: An application already knows how many items are sitting in its work queue, and the team wants to chart that nu
- GCP-PDO-d4s1: A platform engineer is advising a team on how to design alerting for a service that has never had an alerting 
- GCP-PDO-d4s1: A team is rebuilding a dashboard for a service and argues about which chart belongs on the first screen of it.
- GCP-PDO-d4s1: A team has a service that publishes a metric every minute, and the platform lead wants to spot the gap in the 
- GCP-PDO-d4s2: A team created a sink yesterday morning and finds that none of yesterday afternoon's log entries reached the d
- GCP-PDO-d4s2: An organisation wants every project to send its logs to one central destination, and the project teams should 
- GCP-PDO-d4s2: One service writes a hundred identical warning lines a second, and the log bill has become the largest line in
- GCP-PDO-d4s2: An auditor asks for evidence of who read a customer record last week. The team already has the Admin Activity 
- GCP-PDO-d4s2: A team wants to be paged when a specific error pattern appears in the application logs, and no metric is publi
- GCP-PDO-d4s2: Two teams share a log bucket, and each only wants to see the entries for its own services. Which Cloud Logging
- GCP-PDO-d4s2: A platform engineer is describing the Cloud Logging routing model to a new team that has never used the servic
- GCP-PDO-d4s2: A team must keep a complete record of every log entry the organisation produces for a regulator, and the entri
- GCP-PDO-d4s2: A team wants the entries that a sink sent to a destination in error to be recovered, and the sink was only fix
- GCP-PDO-d4s3: A request crosses a gateway, an order service and a payment service, and the trace shows one span that is far 
- GCP-PDO-d4s3: A team finds that the spans for one of its services never appear in a trace, even though the spans either side
- GCP-PDO-d4s3: An incident review two weeks after the event needs the trace for the failing request, and the console says the
- GCP-PDO-d4s3: A team is hunting a request failure that happens roughly once in ten thousand calls, and the tracing sample ra
- GCP-PDO-d4s3: A team wants to list every trace in a week that belongs to one particular service and that took longer than a 
- GCP-PDO-d4s3: A team has a slow request and wants to connect it to the log entries the service wrote while handling it. Whic
- GCP-PDO-d4s3: A platform engineer is describing Cloud Trace to a team that has never instrumented a service of its own befor
- GCP-PDO-d4s3: A team has instrumented only the entry point of a service and finds that its traces show the service was slow 
- GCP-PDO-d4s3: A platform team is comparing two ways of reading a single trace: the waterfall view of all the spans, and the 
- GCP-PDO-d4s4: An engineer opens an incident channel and writes that the database is overloaded and they need to scale it. Wh
- GCP-PDO-d4s4: A service is slow for users in one region only, and the latency charts show the fault is concentrated in one a
- GCP-PDO-d4s4: A fault began at 09:14 and the team has to find its cause, with the last known good release three weeks earlie
- GCP-PDO-d4s4: Only requests that arrive with a particular hostname fail, while the same service answers correctly for every 
- GCP-PDO-d4s4: An engineer has found a fault and wants to restart the failing component to see whether that clears it. What d
- GCP-PDO-d4s4: An engineer is scoping a fault and wants to know whether it is concentrated in one region, one version of the 
- GCP-PDO-d4s4: A fault affects requests that arrive from outside the network but not those coming from other services inside 
- GCP-PDO-d4s4: A team has been debugging for forty minutes and the fault is getting worse rather than better. What does the t
- GCP-PDO-d4s4: A platform engineer is describing a troubleshooting method to a team that has never run an incident of its own
- GCP-PDO-d5s1: A team is about to sign a three-year resource-based commitment for the compute capacity it runs today, and has
- GCP-PDO-d5s1: A team's monthly compute spend is steady, but which machines it runs on changes every week, and the service us
- GCP-PDO-d5s1: A nightly batch job takes four hours, can be retried safely, and currently runs on a standard virtual machine 
- GCP-PDO-d5s1: A team reads a high utilisation recommendation for one of its virtual machines, where the instance is also the
- GCP-PDO-d5s1: A team has a workload whose demand is steady at a known level all month, and it wants the largest discount for
- GCP-PDO-d5s1: A team has cut its cloud bill by a third and, three weeks later, its service misses its reliability objective 
- GCP-PDO-d5s1: A platform engineer is describing how a team should sequence a compute cost reduction on Google Cloud. Which t
- GCP-PDO-d5s1: A team bought a resource-based commitment and then shrank the fleet it was covering by half over the following
- GCP-PDO-d5s1: A team wants to run a service on capacity that is up to 91 per cent cheaper, and it has accepted that the inst
- GCP-PDO-d5s2: A company has 90 projects in one billing account and no cost attribution. Which combination of Google Cloud fe
- GCP-PDO-d5s2: A team sets an alerts-only budget on a project and the director expects the spend to stop when the threshold i
- GCP-PDO-d5s2: A platform engineer wants to know which of several scopes a budget can be attached to so that a team is warned
- GCP-PDO-d5s2: A team puts a network tag on its resources and expects the billing reports to group the spend by it. What does
- GCP-PDO-d5s2: A company has four business units and wants a cost report per unit, and each project currently carries a key c
- GCP-PDO-d5s2: A finance team wants to answer questions the monthly invoice cannot answer, such as which SKU a project was bi
- GCP-PDO-d5s2: A platform team is explaining cost allocation to engineers who assume that setting a label on a project is eno
- GCP-PDO-d5s2: A platform engineer is describing Google Cloud cost attribution to a finance team. Which two statements about 
- GCP-PDO-d5s2: A company links all 90 of its projects to one billing account and worries that the spend will be impossible to
- GCP-PDO-d5s2: A team has a budget on its main project and an alert fired three days before the month end. The service owner 
- GCP-PDO-d5s3: A platform team reads the Recommender for a project and sees both insights and recommendations listed in the c
- GCP-PDO-d5s3: A team finds that it has paid for reserved capacity that is not attached to any running instance, and wants to
- GCP-PDO-d5s3: A team is about to apply a cleanup policy to an Artifact Registry repository that holds the image a production
- GCP-PDO-d5s3: A platform team has removed a year of waste across the estate and exactly the same amount reappears two quarte
- GCP-PDO-d5s3: A team wants to find the waste across a hundred projects rather than one project at a time, and has to report 
- GCP-PDO-d5s3: A platform engineer is describing the Recommender to a team that has never used it before. Which two statement
- GCP-PDO-d5s3: A team has stopped and deleted an instance on the strength of a Recommender suggestion, and a service that dep
- GCP-PDO-d5s3: A team is looking for the quiet costs in its estate and has checked the running instances without finding much
- GCP-PDO-d5s4: A service is slow at peak, and the team is about to buy bigger machines for every instance in the fleet. What 
- GCP-PDO-d5s4: A service has a predictable daily traffic curve and currently runs enough capacity for the busiest hour of the
- GCP-PDO-d5s4: A team caches the response from a slow downstream service, and users are reporting results that are up to ten 
- GCP-PDO-d5s4: A team changed the service last week and the latency charts look much better, and the bill is lower too. What 
- GCP-PDO-d5s4: A business unit says the service may be down for two hours after a failure, and that it can accept losing fift
- GCP-PDO-d5s4: A team has a dataset of order records that are read a few times a month and written once, and the storage bill
- GCP-PDO-d5s4: A platform engineer is describing how a team should look for cost and performance improvements together. Which
- GCP-PDO-d5s4: A service runs across three availability zones behind a load balancer, and one instance is consistently slower
- GCP-PDO-d5s4: A team has cut its bill by moving to a serverless service, and the lead engineer wants to sign off the change.

## What to hand back

The JSON object, exactly as specified above, with 40 questions in
it. Nothing else except the two short lines of self-check at the end.
