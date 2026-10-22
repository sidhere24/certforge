# CT-AUTOOPS-PLUS — CompTIA AutoOps+ (Systems Engineer)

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

- **Exam code:** CT-AUTOOPS-PLUS
- **Course slug:** ct-autooops-plus
- **Examining body:** CompTIA
- **The bank has 200 questions. The floor is 300, so it needs 100 more — this round should bring 40.**

## The published blueprint

Automation Coding Concepts (31%)
System Configuration (25%)
Continuous Integration (24%)
Continuous Delivery (20%)

## Where the facts come from

- examGuide: https://www.comptia.org/en-us/certifications/autoops/
- objectives: null
- sampleQuestions: null

Write questions that fit the blueprint above. If a question needs a fact the blueprint
does not cover, it does not belong in this bank.

## The lessons, and where the questions go

Put every question into one of these lessons using its source key in "k". Spread the
questions across the lessons in proportion to how much of the syllabus each one covers,
and give every lesson at least one.

- CT-AUTOOPS-PLUS-d1s1 — 1.1 Use Code to Support Automation   (domain: Domain 1: Automation Coding Concepts (31%); 14 questions already)
- CT-AUTOOPS-PLUS-d1s2 — 1.2 Apply Source Control Techniques   (domain: Domain 1: Automation Coding Concepts (31%); 14 questions already)
- CT-AUTOOPS-PLUS-d1s3 — 1.3 Explain Concepts Related to Infrastructure as Code   (domain: Domain 1: Automation Coding Concepts (31%); 14 questions already)
- CT-AUTOOPS-PLUS-d1s4 — 1.4 Troubleshoot Common Issues with the Code Life Cycle   (domain: Domain 1: Automation Coding Concepts (31%); 14 questions already)
- CT-AUTOOPS-PLUS-d2s1 — 2.1 Use Configuration Management Techniques   (domain: Domain 2: System Configuration (25%); 15 questions already)
- CT-AUTOOPS-PLUS-d2s2 — 2.2 Compare and Contrast Approaches to Automation   (domain: Domain 2: System Configuration (25%); 15 questions already)
- CT-AUTOOPS-PLUS-d2s3 — 2.3 Interact with RESTful Systems   (domain: Domain 2: System Configuration (25%); 16 questions already)
- CT-AUTOOPS-PLUS-d2s4 — 2.4 Troubleshoot Common Configuration Issues   (domain: Domain 2: System Configuration (25%); 14 questions already)
- CT-AUTOOPS-PLUS-d3s1 — 3.1 Explain Environmental Factors Related to CI Management   (domain: Domain 3: Continuous Integration (24%); 15 questions already)
- CT-AUTOOPS-PLUS-d3s2 — 3.2 Explain Workflow Management Concepts in CI   (domain: Domain 3: Continuous Integration (24%); 15 questions already)
- CT-AUTOOPS-PLUS-d3s3 — 3.3 Analyze Configurations to Manage Basic Automation Pipelines   (domain: Domain 3: Continuous Integration (24%); 15 questions already)
- CT-AUTOOPS-PLUS-d4s1 — 4.1 Implement Techniques of Continuous Delivery   (domain: Domain 4: Continuous Delivery (20%); 12 questions already)
- CT-AUTOOPS-PLUS-d4s2 — 4.2 Explain Concepts Related to Application Service Levels   (domain: Domain 4: Continuous Delivery (20%); 13 questions already)
- CT-AUTOOPS-PLUS-d4s3 — 4.3 Compare and Contrast Methods to Secure Connections to Providers   (domain: Domain 4: Continuous Delivery (20%); 14 questions already)

## The questions already in the bank

Do not write these again. They are cut short so you can see the angle each one takes.

- CT-AUTOOPS-PLUS-d1s1: You are a Linux administrator writing your first automation script. It must print a greeting for every hostnam
- CT-AUTOOPS-PLUS-d1s1: A Windows systems administrator must automate event log collection and service restarts on Windows hosts only,
- CT-AUTOOPS-PLUS-d1s1: Your team has a script that disables a firewall rule on every host in the estate, and the rule name is written
- CT-AUTOOPS-PLUS-d1s1: A platform team has one script that checks disk usage on Linux hosts, and a second script that checks memory o
- CT-AUTOOPS-PLUS-d1s1: You are reviewing an automation script that provisions storage for new virtual machines. It should provision s
- CT-AUTOOPS-PLUS-d1s1: A script counts how many servers are currently online and then writes that number into a report. On one run th
- CT-AUTOOPS-PLUS-d1s1: Your team is ready to hand a new automation script over to the night shift, who have never written code. The s
- CT-AUTOOPS-PLUS-d1s1: Before a new automation script is allowed into the team's runbook, the lead engineer runs it against a staging
- CT-AUTOOPS-PLUS-d1s1: Your automation reads its settings from a configuration file that a human will edit during a change window, an
- CT-AUTOOPS-PLUS-d1s1: A nightly automation script is scheduled against a server farm, and the farm is resized every quarter. The scr
- CT-AUTOOPS-PLUS-d1s1: An operations team supports servers in three regions and runs the same checklist against each. Rather than thr
- CT-AUTOOPS-PLUS-d1s1: A developer pushes a change to a shared repository and the automated build fails. The log shows a line that do
- CT-AUTOOPS-PLUS-d1s1: Your team keeps its automation scripts in a repository and a colleague has just changed the value of a variabl
- CT-AUTOOPS-PLUS-d1s1: A junior engineer proposes moving all the logic in a working automation script into one long script with no fu
- CT-AUTOOPS-PLUS-d1s2: A developer has finished a change to an automation script on their own machine and wants the shared repository
- CT-AUTOOPS-PLUS-d1s2: Your team has released version 1.4.2 of its configuration automation and now needs to make a change that remov
- CT-AUTOOPS-PLUS-d1s2: Two engineers change the same lines of a shared configuration file on separate branches, and the merge cannot 
- CT-AUTOOPS-PLUS-d1s2: An operations team wants changes to reach the shared main branch only after another engineer has looked at the
- CT-AUTOOPS-PLUS-d1s2: A team is releasing a version of its automation and wants a stable name that always points at exactly the code
- CT-AUTOOPS-PLUS-d1s2: Two teams work on the same automation repository. Team A proposes trunk-based development with short-lived bra
- CT-AUTOOPS-PLUS-d1s2: An engineer has a working change on a feature branch and opens a pull request to merge it into main. A reviewe
- CT-AUTOOPS-PLUS-d1s2: Your team reviews automation changes before they run against production. A colleague argues that code review i
- CT-AUTOOPS-PLUS-d1s2: A release of your configuration automation is shipped to three customers, and support asks which exact version
- CT-AUTOOPS-PLUS-d1s2: Two automation repositories in the same organisation have adopted different naming for the same idea, and the 
- CT-AUTOOPS-PLUS-d1s2: A junior engineer asks why a change to an automation script has to go through a pull request when the pipeline
- CT-AUTOOPS-PLUS-d1s2: A configuration change is needed urgently on a production host, and the change was made directly on the host a
- CT-AUTOOPS-PLUS-d1s2: A team has two branches that both contain valid work, and the reviewer cannot decide which ordering of the two
- CT-AUTOOPS-PLUS-d1s2: A release of the automation is signed off and the team wants the name of that release to be able to answer the
- CT-AUTOOPS-PLUS-d1s3: A platform engineer runs the team's infrastructure as code tool twice in a row without changing the declaratio
- CT-AUTOOPS-PLUS-d1s3: An engineer changes the size of a virtual machine in the team's infrastructure as code declaration and the too
- CT-AUTOOPS-PLUS-d1s3: A team has four environments that each need the same network and compute setup with only a few values differin
- CT-AUTOOPS-PLUS-d1s3: A developer has built the estate's infrastructure by clicking through a cloud console, and the platform team n
- CT-AUTOOPS-PLUS-d1s3: Someone changes a firewall rule directly in the console of a production environment. On the next run the team'
- CT-AUTOOPS-PLUS-d1s3: A team is choosing the format for its infrastructure as code declarations so that they can be read by people, 
- CT-AUTOOPS-PLUS-d1s3: An engineer's IaC run reports that it will create four new virtual machines, and a colleague asks whether the 
- CT-AUTOOPS-PLUS-d1s3: A platform team keeps its infrastructure declarations in the same repository as its automation scripts, and bo
- CT-AUTOOPS-PLUS-d1s3: An engineer writes a configuration declaration that lists every setting the estate should have, and the tool w
- CT-AUTOOPS-PLUS-d1s3: A team wants a single reusable network definition used by three services, with the subnet size supplied per se
- CT-AUTOOPS-PLUS-d1s3: A platform team runs its infrastructure as code across two different cloud providers and wants the same review
- CT-AUTOOPS-PLUS-d1s3: A platform team's infrastructure declaration and its automation scripts are reviewed by different people, and 
- CT-AUTOOPS-PLUS-d1s3: An engineer's IaC declaration is reviewed and merged, but the pipeline then reports a difference between the d
- CT-AUTOOPS-PLUS-d1s3: A team is choosing between applying its estate's configuration from a file and typing the same configuration c
- CT-AUTOOPS-PLUS-d1s4: A configuration file will not load and the tool reports that it could not parse the file, pointing at line 14.
- CT-AUTOOPS-PLUS-d1s4: An automation script passes every check the pipeline runs before execution, then fails partway through with a 
- CT-AUTOOPS-PLUS-d1s4: Two branches of an automation repository changed the same block of a deployment script and the merge cannot co
- CT-AUTOOPS-PLUS-d1s4: A deployment pipeline fails at the same step on every run, and the step applies a configuration file that was 
- CT-AUTOOPS-PLUS-d1s4: A pipeline reaches the deployment stage and the provider rejects the request because the account has already u
- CT-AUTOOPS-PLUS-d1s4: A script runs successfully on the developer's laptop and fails on the build agent with a message that a creden
- CT-AUTOOPS-PLUS-d1s4: A team's deployment succeeds on one environment and fails on another with a message about the size of the reso
- CT-AUTOOPS-PLUS-d1s4: An engineer is reviewing a pipeline failure and wants to classify the problem correctly before deciding where 
- CT-AUTOOPS-PLUS-d1s4: A deployment fails intermittently: three runs succeed and the fourth fails, with no change to the code or the 
- CT-AUTOOPS-PLUS-d1s4: A build agent reports that a component the deployment expects no longer exists in the target environment, and 
- CT-AUTOOPS-PLUS-d1s4: A junior engineer has a script that fails and wants to know which of the three code life cycle error classes t
- CT-AUTOOPS-PLUS-d1s4: Two environment definitions in the same repository produce different results when the pipeline applies them, a
- CT-AUTOOPS-PLUS-d1s4: A deployment fails only for a partner organisation's environment, and the same declaration works in the team's
- CT-AUTOOPS-PLUS-d1s4: After a deployment fails, the engineer's first move is to reproduce the failure on a test environment with the
- CT-AUTOOPS-PLUS-d2s1: A security team patches three of forty servers by hand, and those three now run a different configuration from
- CT-AUTOOPS-PLUS-d2s1: Your team applies a configuration file to a fleet every night, and tonight the run reports that two of the for
- CT-AUTOOPS-PLUS-d2s1: A platform team uses a configuration management tool across three hundred servers. The tool needs to know whic
- CT-AUTOOPS-PLUS-d2s1: An operations group has never written configuration as code, and each engineer applies changes to the servers 
- CT-AUTOOPS-PLUS-d2s1: A compliance auditor asks the platform team how it can show that every production host ran the approved config
- CT-AUTOOPS-PLUS-d2s1: A team has moved its host configuration into a file, but the file is stored on a shared drive that only two en
- CT-AUTOOPS-PLUS-d2s1: A configuration file contains a database password because the tool cannot reach the secret store from the targ
- CT-AUTOOPS-PLUS-d2s1: A company is standardising on one tool for configuration management across a mixed estate, and wants a choice 
- CT-AUTOOPS-PLUS-d2s1: Your team wants the smallest possible change to how it works, and it already writes a short script that disabl
- CT-AUTOOPS-PLUS-d2s1: Two of a team's five hundred servers have a firewall configuration that differs from the rest, and the team wa
- CT-AUTOOPS-PLUS-d2s1: A team is reviewing a proposed change to the configuration of every web server in the estate, and the change t
- CT-AUTOOPS-PLUS-d2s1: A team has applied its declared configuration to the whole estate and wants to know which hosts actually match
- CT-AUTOOPS-PLUS-d2s1: A team has declared the state it wants for every host in the estate and now needs its tooling to work out the 
- CT-AUTOOPS-PLUS-d2s1: A team finds that a configuration file used to configure the estate has been edited outside the tool, and the 
- CT-AUTOOPS-PLUS-d2s1: An engineer is asked why the team keeps a record of what the configuration tool believes about each resource i
- CT-AUTOOPS-PLUS-d2s2: A company runs a configuration tool that opens a connection from its management server to every host in the es
- CT-AUTOOPS-PLUS-d2s2: A team writes down that each web server should have port 443 open, that the time service should be enabled, an
- CT-AUTOOPS-PLUS-d2s2: Your automation tool cannot reach a group of isolated servers directly, so each of those servers runs a schedu
- CT-AUTOOPS-PLUS-d2s2: A team wants to apply an urgent security change to four hundred hosts within a ten minute window, and it needs
- CT-AUTOOPS-PLUS-d2s2: A network team does not want an inbound management path open on its production servers, and it wants each serv
- CT-AUTOOPS-PLUS-d2s2: A team has a script that runs several commands in a fixed order to bring a host into line with a standard, and
- CT-AUTOOPS-PLUS-d2s2: A team moves from a hand-written script to a declared configuration, and it notices that the new approach can 
- CT-AUTOOPS-PLUS-d2s2: A company wants a single configuration tool for a mixed estate of five hundred servers, some reachable from th
- CT-AUTOOPS-PLUS-d2s2: Your team runs a short diagnostic script on a single jump host to collect data about that host itself, and no 
- CT-AUTOOPS-PLUS-d2s2: A platform engineer has been asked which single change would give the team the ability to report on configurat
- CT-AUTOOPS-PLUS-d2s2: A team is choosing between a management server that connects to each host to apply a change and a design where
- CT-AUTOOPS-PLUS-d2s2: A reviewer asks why a configuration tool that lists exact commands is harder to keep correct across five hundr
- CT-AUTOOPS-PLUS-d2s2: An automation team documents its design in one line: the tool runs on the central server, which connects to ea
- CT-AUTOOPS-PLUS-d2s2: A team has automated everything it can reach remotely, but it still has a handful of air-gapped hosts that are
- CT-AUTOOPS-PLUS-d2s2: An organisation standardises on one configuration approach, and later finds that a second tool in the estate w
- CT-AUTOOPS-PLUS-d2s3: Your automation needs to add a new virtual machine to a service catalogue through a REST API, and the request 
- CT-AUTOOPS-PLUS-d2s3: A team wants an automation that can be re-run safely after a failure part way through, so each request has to 
- CT-AUTOOPS-PLUS-d2s3: An automated call to a partner's API comes back with a 401 and the run stops, and the same request worked last
- CT-AUTOOPS-PLUS-d2s3: A pipeline calls the same API several hundred times in a few minutes and starts receiving 429 responses from t
- CT-AUTOOPS-PLUS-d2s3: A developer must build an automation that reads and updates resources in a cloud provider, and the organisatio
- CT-AUTOOPS-PLUS-d2s3: An engineer needs an API that returns one specific record rather than a whole collection of them, and the API 
- CT-AUTOOPS-PLUS-d2s3: A team integrates with a partner that offers a query-style API returning exactly the fields the caller asks fo
- CT-AUTOOPS-PLUS-d2s3: An automation lists every host in a large estate through a collection endpoint, and it receives only the first
- CT-AUTOOPS-PLUS-d2s3: A pipeline's create step runs against a catalogue API and the service responds with 201 and a body describing 
- CT-AUTOOPS-PLUS-d2s3: A delivery pipeline creates a service catalogue record with a name that another record already holds in the sa
- CT-AUTOOPS-PLUS-d2s3: A service account used by the delivery pipeline has been granted full administrative rights on the provider, a
- CT-AUTOOPS-PLUS-d2s3: An engineer's automation calls a provider's API over HTTPS, and it works from a laptop but fails from the buil
- CT-AUTOOPS-PLUS-d2s3: A team must read a large inventory from a provider's API before it can run a comparison job, and the documenta
- CT-AUTOOPS-PLUS-d2s3: A developer is choosing the HTTP method for each of the four CRUD operations that the AutoOps+ objective names
- CT-AUTOOPS-PLUS-d2s3: An engineer's script sends a request to create a resource in a service catalogue, and the service answers with
- CT-AUTOOPS-PLUS-d2s3: A delivery pipeline's API calls stop working after the organisation rotated its credentials, while a developer
- CT-AUTOOPS-PLUS-d2s4: A configuration run fails before the first API call is made, and the error names a certificate and says the na
- CT-AUTOOPS-PLUS-d2s4: An automation works from a managed workstation, but the same script fails on the build agent, which reports th
- CT-AUTOOPS-PLUS-d2s4: A configuration file for a fleet of servers will not load, and the tool reports a parse failure pointing at a 
- CT-AUTOOPS-PLUS-d2s4: A configuration file loads cleanly and the tool applies it across the estate, but the settings it sets point t
- CT-AUTOOPS-PLUS-d2s4: An automation calls an internal API that has recently moved to a new address, and every call now fails with a 
- CT-AUTOOPS-PLUS-d2s4: A deployment to a client environment fails with a message that the requested resource type is not offered in t
- CT-AUTOOPS-PLUS-d2s4: A platform team's automated run has failed every day since Monday with a message that the API key it presents 
- CT-AUTOOPS-PLUS-d2s4: A provider's service returns errors for every call routed through one of its regions, while calls to its other
- CT-AUTOOPS-PLUS-d2s4: A configuration run reports that the resource it wanted to create needs a larger size than the target environm
- CT-AUTOOPS-PLUS-d2s4: Two engineers report different results from the same configuration run on the same estate, and one of them is 
- CT-AUTOOPS-PLUS-d2s4: A team's automation connects to a service whose certificate is valid, but the service name the automation uses
- CT-AUTOOPS-PLUS-d2s4: A deployment fails with a message that the account has reached the number of resources it is allowed to hold i
- CT-AUTOOPS-PLUS-d2s4: A pipeline reports that a component its deployment expects has been withdrawn by the provider, while the team'
- CT-AUTOOPS-PLUS-d2s4: A configuration file sets a value using a variable that the file itself never defines, and the tool applies th
- CT-AUTOOPS-PLUS-d3s1: A team's deployment pipeline produces a container image, a package file and a database dump, and each one is p
- CT-AUTOOPS-PLUS-d3s1: A platform team has to choose where a build will publish the container images it produces, and the images cont
- CT-AUTOOPS-PLUS-d3s1: A developer commits a pipeline definition that contains the live credential for the service the deployment pip
- CT-AUTOOPS-PLUS-d3s1: A security review finds that the credential a delivery pipeline uses has been embedded in a script since the t
- CT-AUTOOPS-PLUS-d3s1: A team wants its deployment pipeline to authenticate to a cloud provider without storing a long-lived access k
- CT-AUTOOPS-PLUS-d3s1: A build team writes a single file that lists the compile, test and package steps in the order they must run, a
- CT-AUTOOPS-PLUS-d3s1: A build takes eleven minutes and most of that time is spent downloading the same dependency tree every time it
- CT-AUTOOPS-PLUS-d3s1: A pipeline builds an image, tests it and then deploys it, and the deployment stage is picking up an image prod
- CT-AUTOOPS-PLUS-d3s1: A delivery pipeline's identity can create servers and delete them, but it does not need to read the organisati
- CT-AUTOOPS-PLUS-d3s1: A company keeps the artefacts from every build for a year because nobody decided otherwise, and the storage co
- CT-AUTOOPS-PLUS-d3s1: A team's pipeline checks out the code, installs dependencies, compiles it, runs the unit tests and publishes a
- CT-AUTOOPS-PLUS-d3s1: A build publishes a virtual machine image and a container image from the same commit, and a later stage has to
- CT-AUTOOPS-PLUS-d3s1: Two pipelines from different teams both publish packages to the same artifact repository, and one team can pul
- CT-AUTOOPS-PLUS-d3s1: A deployment pipeline needs a credential to reach a private service, and the service offers a temporary access
- CT-AUTOOPS-PLUS-d3s1: A build produces a package that has to be reproducible later for an audit, and the team has changed the versio
- CT-AUTOOPS-PLUS-d3s2: A team's pipeline runs a build job, a unit test job and a security scan job, and the deploy job only starts on
- CT-AUTOOPS-PLUS-d3s2: A pipeline takes eleven minutes because its test job waits for a build job and a separate job that prepares th
- CT-AUTOOPS-PLUS-d3s2: A pipeline's test job failed overnight, but the deploy job ran anyway and pushed that build to the production 
- CT-AUTOOPS-PLUS-d3s2: A release has already been deployed to the production estate and is causing errors, so the team has declared a
- CT-AUTOOPS-PLUS-d3s2: A pipeline's deployment stage has failed after the new version reached half the estate, and the operations tea
- CT-AUTOOPS-PLUS-d3s2: A team keeps the pipeline definition in the same repository as the application it builds, and changes to it go
- CT-AUTOOPS-PLUS-d3s2: A team is asked how it can tell whether its continuous integration practice is meeting the requirement, rather
- CT-AUTOOPS-PLUS-d3s2: A pipeline publishes a build result to a chat channel that nobody in the team reads, and engineers only find o
- CT-AUTOOPS-PLUS-d3s2: A pipeline has a build stage, a test stage, a security scan stage and a deploy stage, and the security scan ha
- CT-AUTOOPS-PLUS-d3s2: A pipeline's deploy job is failing intermittently, and the team wants to narrow the fault down. Which change t
- CT-AUTOOPS-PLUS-d3s2: A team wants its pipeline to meet the requirement that the version it is about to ship into production is the 
- CT-AUTOOPS-PLUS-d3s2: A team has a pipeline that runs everything on every change, including a full regression suite that takes two h
- CT-AUTOOPS-PLUS-d3s2: An engineer has noticed that the pipeline's security scan job is defined but is not required by anything, and 
- CT-AUTOOPS-PLUS-d3s2: A company's pipeline is the only thing standing between an unreviewed change and the production estate, and th
- CT-AUTOOPS-PLUS-d3s2: A pipeline's rollback job restores the previous release after a failed deployment, and the team wants to be su
- CT-AUTOOPS-PLUS-d3s3: A team's pipeline runs every time a change is merged into the main branch, and it also runs nightly whether or
- CT-AUTOOPS-PLUS-d3s3: A developer opens a pull request for review and a build starts on the CI service even though nothing has been 
- CT-AUTOOPS-PLUS-d3s3: A team keeps its pipeline definition in the repository as a YAML file under a workflows directory, and a chang
- CT-AUTOOPS-PLUS-d3s3: A pipeline is taking forty minutes to run for every change, including changes that only edit a text file in th
- CT-AUTOOPS-PLUS-d3s3: A reviewer's pull request shows a red mark beside one of the checks, and clicking it opens a page showing that
- CT-AUTOOPS-PLUS-d3s3: An engineer is asked which continuous integration tools the CompTIA AutoOps+ material covers, so that the comp
- CT-AUTOOPS-PLUS-d3s3: A pipeline definition contains a job that checks out the code, runs the unit tests, and publishes a package, a
- CT-AUTOOPS-PLUS-d3s3: A developer pushes a branch to the shared repository and the server refuses the push with a message that comes
- CT-AUTOOPS-PLUS-d3s3: A company wants the engineers who write code to be able to start a release themselves, and it does not want a 
- CT-AUTOOPS-PLUS-d3s3: An engineer opens a pipeline definition and finds a job with a condition that names a branch, so that the job 
- CT-AUTOOPS-PLUS-d3s3: A pipeline is supposed to publish a package to a private repository, and the run fails at that step with a mes
- CT-AUTOOPS-PLUS-d3s3: A team has never set the current pipeline up themselves, and a new engineer needs to work out why a particular
- CT-AUTOOPS-PLUS-d3s3: A team's repository uses GitHub for source control and Jenkins for continuous integration, and the engineers r
- CT-AUTOOPS-PLUS-d3s3: A team wants its pipeline to run only for changes that touch the application code, and to skip the run entirel
- CT-AUTOOPS-PLUS-d3s3: A platform team is moving a pipeline definition out of the CI system's own settings screen and into the reposi
- CT-AUTOOPS-PLUS-d4s1: A team releases a new version to five per cent of real users for an hour, watches how it behaves, and then wid
- CT-AUTOOPS-PLUS-d4s1: A team runs two identical environments at all times, deploys the new version into the idle one, and moves the 
- CT-AUTOOPS-PLUS-d4s1: After a bad release has gone out across the estate, the team needs to put the previous version back quickly. W
- CT-AUTOOPS-PLUS-d4s1: A company runs a critical service and cannot afford a second full environment, but it wants a release to reach
- CT-AUTOOPS-PLUS-d4s1: A release changes both the application and the database table it reads from, and the old version cannot work a
- CT-AUTOOPS-PLUS-d4s1: A team wants the change to reach the estate in a way that keeps a small amount of extra capacity available thr
- CT-AUTOOPS-PLUS-d4s1: A service must stay available throughout a release, and the policy forbids taking the service out of use even 
- CT-AUTOOPS-PLUS-d4s1: A team has just switched its production traffic onto a new environment, and the health check has started faili
- CT-AUTOOPS-PLUS-d4s1: A company runs a consumer service and wants to catch a problem that affects only a small group of users before
- CT-AUTOOPS-PLUS-d4s1: A service has two environments running the same application, and the team changes the traffic weight from all 
- CT-AUTOOPS-PLUS-d4s1: A team is choosing between the four deployment strategies and its list of constraints is long. Which way of th
- CT-AUTOOPS-PLUS-d4s1: A regulated service must keep a record of exactly which version each customer is running, and it must be able 
- CT-AUTOOPS-PLUS-d4s2: A customer has a contractual commitment that the service will be available 99.9 per cent of the time, and the 
- CT-AUTOOPS-PLUS-d4s2: A service was unavailable for forty-three minutes during a thirty day month, and the team has to report the av
- CT-AUTOOPS-PLUS-d4s2: A team has automated its rollback so that a failed release is reverted in two minutes without a person being p
- CT-AUTOOPS-PLUS-d4s2: A team tracks a service against a target and notices that the amount of unreliability it is permitted has been
- CT-AUTOOPS-PLUS-d4s2: After every release the pipeline collects the error rate and the latency of the released version and compares 
- CT-AUTOOPS-PLUS-d4s2: A company has promised its customers 99.5 per cent availability with a financial penalty if it misses that, an
- CT-AUTOOPS-PLUS-d4s2: A team is asked which measure to report to a customer who wants to know how quickly the service comes back aft
- CT-AUTOOPS-PLUS-d4s2: A service is running at 99.7 per cent availability against an internal target of 99.9 per cent, and the team s
- CT-AUTOOPS-PLUS-d4s2: A team has a service that must meet a strict internal objective, and the error budget for the period is nearly
- CT-AUTOOPS-PLUS-d4s2: A team measures how long each incident took to resolve and publishes the average, and a second team measures t
- CT-AUTOOPS-PLUS-d4s2: A team has a monitoring dashboard that shows the service level figure, and nobody has changed anything because
- CT-AUTOOPS-PLUS-d4s2: A team has reduced the time between a fault being detected and the service being restored, and it wants to sho
- CT-AUTOOPS-PLUS-d4s2: A team is choosing the figure to hold itself to for a service, and it has the agreed commitment to the custome
- CT-AUTOOPS-PLUS-d4s3: A delivery pipeline needs to list, create and delete resources in a cloud provider, and the organisation's dev
- CT-AUTOOPS-PLUS-d4s3: A pipeline is authenticating with a cloud provider using a key that was created two years ago and has never be
- CT-AUTOOPS-PLUS-d4s3: A pipeline identity is granted a named role that allows it to create and delete servers, and a reviewer asks w
- CT-AUTOOPS-PLUS-d4s3: A team wants the pipeline's access to be one named entry in the quarterly access review, and it wants to be ab
- CT-AUTOOPS-PLUS-d4s3: A company gives its delivery pipeline an identity that holds a stored key, and the security team asks for a di
- CT-AUTOOPS-PLUS-d4s3: A delivery pipeline's access is limited to the resources in one environment, and a second pipeline in another 
- CT-AUTOOPS-PLUS-d4s3: A security reviewer asks which actions the delivery pipeline carried out in the provider last month, and who a
- CT-AUTOOPS-PLUS-d4s3: A delivery pipeline is being written by a team that has never run a provider's command line tool, and the oper
- CT-AUTOOPS-PLUS-d4s3: A pipeline's credential is held in a secret store, and a security review asks how long a copy of it would stay
- CT-AUTOOPS-PLUS-d4s3: A pipeline authenticates using a token that carries a permission scope, and a reviewer asks what stops that to
- CT-AUTOOPS-PLUS-d4s3: A company's engineers sign in to the cloud console with a second factor, and the delivery pipeline runs unatte
- CT-AUTOOPS-PLUS-d4s3: A team is told that no request should be trusted because of the network it came from, and that every request h
- CT-AUTOOPS-PLUS-d4s3: A review finds that a delivery pipeline's credential grants access to every environment, and it needs to reach
- CT-AUTOOPS-PLUS-d4s3: A company has a delivery pipeline that calls two providers, and the pipeline's identity is a member of a group

## What to hand back

The JSON object, exactly as specified above, with 40 questions in
it. Nothing else except the two short lines of self-check at the end.
