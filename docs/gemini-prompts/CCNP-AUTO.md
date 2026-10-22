# CCNP-AUTO — CCNP Automation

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

- **Exam code:** CCNP-AUTO
- **Course slug:** ccnp-auto
- **Examining body:** Cisco
- **The bank has 211 questions. The floor is 300, so it needs 89 more — this round should bring 40.**

## The published blueprint

Network Automation (30%)
Infrastructure as Code (30%)
Operations (20%)
AI in Automation (20%)

## Where the facts come from

- certificationPage: https://www.cisco.com/site/us/en/learn/training-certifications/exams/autocor.html
- examTopics: https://learningnetwork.cisco.com/s/autocor-exam-topics
- examTopicsPdf: https://learningcontent.cisco.com/documents/marketing/exam-topics/350-901-AUTOCOR-v2.0-7-9-2025.pdf
- examTutorial: https://learningnetwork.cisco.com/s/certification-exam-tutorials

Write questions that fit the blueprint above. If a question needs a fact the blueprint
does not cover, it does not belong in this bank.

## The lessons, and where the questions go

Put every question into one of these lessons using its source key in "k". Spread the
questions across the lessons in proportion to how much of the syllabus each one covers,
and give every lesson at least one.

- CCNP-AUTO-d1s1 — 1.1 Build a Network Automation Solution with Ansible   (domain: Domain 1: Network Automation (30%) - Infrastructure as Code Frameworks; 12 questions already)
- CCNP-AUTO-d1s2 — 1.2 Build a Network Automation Solution with Terraform   (domain: Domain 1: Network Automation (30%) - Infrastructure as Code Frameworks; 12 questions already)
- CCNP-AUTO-d2s1 — 1.3 Build a Network Automation Solution with RESTCONF and YANG   (domain: Domain 1: Network Automation (30%) - APIs, Scripting and Approach Selection; 13 questions already)
- CCNP-AUTO-d2s2 — 1.4 Build a Network Automation Solution with Python   (domain: Domain 1: Network Automation (30%) - APIs, Scripting and Approach Selection; 12 questions already)
- CCNP-AUTO-d2s3 — 1.5 Select the Right Network Automation Approach   (domain: Domain 1: Network Automation (30%) - APIs, Scripting and Approach Selection; 12 questions already)
- CCNP-AUTO-d2s4 — 1.6 Consume REST APIs Reliably from an Automation Solution   (domain: Domain 1: Network Automation (30%) - APIs, Scripting and Approach Selection; 11 questions already)
- CCNP-AUTO-d3s1 — 2.1 Use Version Control Operations with Git   (domain: Domain 2: Infrastructure as Code (30%) - Version Control and CI/CD; 12 questions already)
- CCNP-AUTO-d3s2 — 2.2 Diagnose GitLab CE CI/CD Pipeline Failures   (domain: Domain 2: Infrastructure as Code (30%) - Version Control and CI/CD; 11 questions already)
- CCNP-AUTO-d3s3 — 2.3 Construct a GitLab CE CI/CD Pipeline for Network Automation   (domain: Domain 2: Infrastructure as Code (30%) - Version Control and CI/CD; 12 questions already)
- CCNP-AUTO-d4s1 — 2.4 Construct a Network Simulation with Cisco Modeling Labs   (domain: Domain 2: Infrastructure as Code (30%) - Simulation, Containers and Source of Truth; 11 questions already)
- CCNP-AUTO-d4s2 — 2.5 Interpret a Docker Compose File for an Automation Stack   (domain: Domain 2: Infrastructure as Code (30%) - Simulation, Containers and Source of Truth; 11 questions already)
- CCNP-AUTO-d4s3 — 2.6 Integrate a Source of Truth and Model Configuration as YAML or JSON   (domain: Domain 2: Infrastructure as Code (30%) - Simulation, Containers and Source of Truth; 12 questions already)
- CCNP-AUTO-d5s1 — 3.1 Describe the Architecture of Model-Driven Telemetry   (domain: Domain 3: Operations (20%); 11 questions already)
- CCNP-AUTO-d5s2 — 3.2 Build a Logging Strategy and Diagnose Automation Failures   (domain: Domain 3: Operations (20%); 10 questions already)
- CCNP-AUTO-d5s3 — 3.3 Implement Change Validation with pyATS CLI Tools   (domain: Domain 3: Operations (20%); 10 questions already)
- CCNP-AUTO-d5s4 — 3.4 Obtain CA-Signed TLS Certificates and Apply Secure Coding Practices   (domain: Domain 3: Operations (20%); 9 questions already)
- CCNP-AUTO-d6s1 — 4.1 Assess AI-Assisted Code Development for Network Automation   (domain: Domain 4: AI in Automation (20%); 10 questions already)
- CCNP-AUTO-d6s2 — 4.2 Interpret Security Risks in an AI-Based Automation Solution   (domain: Domain 4: AI in Automation (20%); 10 questions already)
- CCNP-AUTO-d6s3 — 4.3 Build an MCP Server and a Conversational Agent with FastMCP   (domain: Domain 4: AI in Automation (20%); 10 questions already)

## The questions already in the bank

Do not write these again. They are cut short so you can see the angle each one takes.

- CCNP-AUTO-d1s1: A network engineer has just built a fresh Linux controller and wants to configure VLANs on Cisco IOS XE switch
- CCNP-AUTO-d1s1: A play is written to add VLAN 20 to two leaf switches and to leave every other VLAN alone. Which combination o
- CCNP-AUTO-d1s1: A playbook collects device facts and then waits, because the second task expects VLAN data that never arrives.
- CCNP-AUTO-d1s1: An engineer keeps a Jinja2 template inside the src parameter of ios_config and has read that this pattern will
- CCNP-AUTO-d1s1: A play applies a template to a live switch every night, and the nightly change report always shows the same li
- CCNP-AUTO-d1s1: Before a change window opens on a branch of 400 switches, the engineer wants to see what the playbook would al
- CCNP-AUTO-d1s1: The credential file for the branch inventory sits in the same Git repository as the playbooks and has been com
- CCNP-AUTO-d1s1: A change will be pushed to 400 access switches. One device rejects the configuration and the engineer wants th
- CCNP-AUTO-d1s1: An engineer wants to write one play that reads a value from the device and then uses it to build a command. Wh
- CCNP-AUTO-d1s1: The automation account on the switches only has the privileges needed to read interface state, but the play al
- CCNP-AUTO-d1s1: A platform team has written one playbook per device type and now cannot tell which collection a module came fr
- CCNP-AUTO-d1s1: A team must roll the same interface configuration to three hundred branch routers and then prove that running 
- CCNP-AUTO-d1s2: A network engineer wants to use Terraform to manage sites in Cisco Catalyst Center. Which component carries th
- CCNP-AUTO-d1s2: Before an apply is run against Catalyst Center, the engineer wants the change set reviewed by a colleague. Whi
- CCNP-AUTO-d1s2: Two engineers run Terraform against the same Catalyst Center instance from their own workstations, each with a
- CCNP-AUTO-d1s2: A Terraform configuration for Catalyst Center names the provider source and version, and then supplies a usern
- CCNP-AUTO-d1s2: An engineer wants to know which versions of Terraform and Go the published Cisco Catalyst Center provider is b
- CCNP-AUTO-d1s2: A team wants to push a temporary traffic filter to 60 branch routers during an incident and remove it again on
- CCNP-AUTO-d1s2: The engineer wants to bring the devices that already exist in Catalyst Center into the configuration so that T
- CCNP-AUTO-d1s2: A platform engineer explains why the Catalyst Center Terraform provider is published separately for each Cisco
- CCNP-AUTO-d1s2: A change to a network profile must be rolled back after a failed rollout across the estate. Which single artef
- CCNP-AUTO-d1s2: The team wants the network configuration and the playbooks that operate it reviewed by the same colleague in o
- CCNP-AUTO-d1s2: A new engineer joins the team and asks which file in a Terraform project tells the tool where the Catalyst Cen
- CCNP-AUTO-d1s2: The team wants to describe the wanted state of the campus fabric as code, review the change before it reaches 
- CCNP-AUTO-d2s1: A network engineer writes a RESTCONF client against a Cisco IOS XE switch and cannot find a path for a piece o
- CCNP-AUTO-d2s1: A team wants to stream interface counters to a collector every ten seconds and also make one-off configuration
- CCNP-AUTO-d2s1: An engineer must add one new interface entry to a container that already holds ten interfaces on a switch, and
- CCNP-AUTO-d2s1: Before writing any RESTCONF client, an engineer wants to know exactly which YANG models and which model versio
- CCNP-AUTO-d2s1: A team wants to read the running configuration of a switch as structured data that matches the models a RESTCO
- CCNP-AUTO-d2s1: A RESTCONF request to a switch returns no answer at all and the connection is refused. The engineer has alread
- CCNP-AUTO-d2s1: A client sends a RESTCONF request and receives a success status code, but the value on the device is not the v
- CCNP-AUTO-d2s1: A platform team wants one automation client to cover configuration, streaming telemetry and a future intent-ba
- CCNP-AUTO-d2s1: A junior engineer asks why the RESTCONF path for a VLAN list includes both a module name and a container name 
- CCNP-AUTO-d2s1: An engineer needs to compare the configuration a device holds now with the configuration it held an hour ago, 
- CCNP-AUTO-d2s1: A team has a RESTCONF client that works against one switch and now must cover a mixed estate of IOS XE, IOS XR
- CCNP-AUTO-d2s1: A developer asks which encoding to pick for a RESTCONF client that will also be reused by a team working with 
- CCNP-AUTO-d2s1: A program has to read a switch configuration and then change it through a model-driven interface, and the plat
- CCNP-AUTO-d2s2: A network team needs a Python solution that reads interface counters from a fleet of switches every minute and
- CCNP-AUTO-d2s2: A Python automation script pushes an access control list to 50 switches. On the third switch the connection ti
- CCNP-AUTO-d2s2: A reviewer asks for one change to the Python automation solution: the rule that decides which devices get a co
- CCNP-AUTO-d2s2: A new switch must be provisioned before it has a management address or a route back to the controller. Which C
- CCNP-AUTO-d2s2: An engineer has read that Python support inside the IOS XE on-box container changed in a later software releas
- CCNP-AUTO-d2s2: A Python automation script is committed to a Git repository and contains the switch password in a variable nea
- CCNP-AUTO-d2s2: A Python script appends one access control list entry to every switch each time the weekly job runs, and the s
- CCNP-AUTO-d2s2: A team wants to assert that a device is behaving correctly after a change, using the Cisco test and automation
- CCNP-AUTO-d2s2: A network engineer has a device that only speaks NETCONF and a controller that only publishes an HTTP interfac
- CCNP-AUTO-d2s2: A change window closes and the reviewer asks which switches were actually updated by the automation script and
- CCNP-AUTO-d2s2: A lead engineer will not let a new Python script anywhere near the production estate until it has run once in 
- CCNP-AUTO-d2s2: A team wants to reuse the parsers and the device models that Cisco already ships rather than writing their own
- CCNP-AUTO-d2s3: A retailer must automate changes across a mixed estate of Cisco switches, third-party firewalls and cloud gate
- CCNP-AUTO-d2s3: A team of engineers writes no code at all and needs to standardise the configuration of 200 branch routers fro
- CCNP-AUTO-d2s3: A bank already runs a controller for the simple changes and now needs a workflow that pulls device state from 
- CCNP-AUTO-d2s3: A change board asks why the recommendation is an infrastructure as code framework rather than the controller t
- CCNP-AUTO-d2s3: An organisation runs a controller for small changes, a framework for bulk configuration and one bespoke servic
- CCNP-AUTO-d2s3: A platform team is asked to recommend an automation approach for the estate, and the director asks what that r
- CCNP-AUTO-d2s3: A reviewer is checking a recommendation for a 400 device estate and asks which of the statements that follow i
- CCNP-AUTO-d2s3: A controller is chosen for the network because it gives one place to see the estate, but the estate now holds 
- CCNP-AUTO-d2s3: A recommendation document names the winning automation approach but says nothing at all about the other two ca
- CCNP-AUTO-d2s3: A platform engineer writes that a new controller will automate the estate because it is simple to use. Which r
- CCNP-AUTO-d2s3: A change board approves an automation recommendation and then asks the team to revisit the choice if the size 
- CCNP-AUTO-d2s3: A company has 12 network engineers, none of whom write code, and a requirement to standardise branch configura
- CCNP-AUTO-d2s4: A Python script fetches the device inventory from Cisco Catalyst Center, prints a count of 200 devices and rep
- CCNP-AUTO-d2s4: A long-running script against Cisco Catalyst Center starts receiving HTTP status 429 responses after ten minut
- CCNP-AUTO-d2s4: An automation run against Catalyst Center lasts ninety minutes and starts failing with an authorisation error 
- CCNP-AUTO-d2s4: A script sends a request to Cisco Catalyst Center and the platform rejects the body with a 400 status, naming 
- CCNP-AUTO-d2s4: A run against Cisco Catalyst Center authenticates once for every single request it makes across a fleet of fou
- CCNP-AUTO-d2s4: A run writes every request and every response to a debug log that is stored centrally and read by a wide team 
- CCNP-AUTO-d2s4: An engineer adds retries to every failed request in a run, including the ones the platform rejected with a cle
- CCNP-AUTO-d2s4: A team wants its automation script to authenticate once and then keep using that credential for the whole leng
- CCNP-AUTO-d2s4: An engineer wants to know which of the four extended interface attributes the Catalyst Center work they are ab
- CCNP-AUTO-d2s4: A client sends a request to a platform that is temporarily overloaded and the request times out without an ans
- CCNP-AUTO-d2s4: A review finds that the automation script sends an identical request twice for the same device and the platfor
- CCNP-AUTO-d3s1: A feature branch carries twelve working commits and the release branch must receive one reviewable change. The
- CCNP-AUTO-d3s1: Two engineers changed the same lines of a configuration template on different branches, and the merge stops wi
- CCNP-AUTO-d3s1: A release branch must receive one small fix from a long feature branch, and none of the other work carried on 
- CCNP-AUTO-d3s1: An engineer has committed a change to a feature branch by mistake, has not pushed it anywhere, and wants to re
- CCNP-AUTO-d3s1: A commit has already been pushed to a branch that three other engineers are working from, and it has to be und
- CCNP-AUTO-d3s1: A developer needs to see the state of the repository exactly as it was at an earlier commit, without creating 
- CCNP-AUTO-d3s1: An engineer has a clean working tree and wants to look at a different branch without losing the branch pointer
- CCNP-AUTO-d3s1: A team has a policy that every change to the automation repository is reviewed as a single unit, and the repos
- CCNP-AUTO-d3s1: A junior engineer asks why the same undo is done with two different commands in the same repository, and which
- CCNP-AUTO-d3s1: A reviewer wants to confirm that the configuration a branch introduces will be applied to the devices and not 
- CCNP-AUTO-d3s1: A student asks which of the Git operations neither changes a branch pointer nor adds a commit to the history. 
- CCNP-AUTO-d3s1: Two engineers changed the same file on the same branch and the merge stopped with a conflict that has to be se
- CCNP-AUTO-d3s2: A pipeline job fails and the log ends with a message that a required collection cannot be found. The repositor
- CCNP-AUTO-d3s2: A job log reports that a component requires a version that conflicts with the version the job installs. Which 
- CCNP-AUTO-d3s2: The last stage of a network automation pipeline failed and the reviewer asks which failure caused it. The pipe
- CCNP-AUTO-d3s2: An engineer fixes a failed job by installing the missing collection by hand on the runner, and the pipeline go
- CCNP-AUTO-d3s2: A pipeline shows green overall, but the job that verifies the configuration on the devices was marked as allow
- CCNP-AUTO-d3s2: A job log prints several lines of context and then the message that the tool could not find a package. Where s
- CCNP-AUTO-d3s2: A test in the pipeline fails after a change to the access control list template, and the same test passed on t
- CCNP-AUTO-d3s2: A job fails because the collector it installs needs a newer version of the platform than the one the devices i
- CCNP-AUTO-d3s2: An engineer retries a failed job three times and it fails in exactly the same way each time. What does that ou
- CCNP-AUTO-d3s2: A reviewer asks why the job that publishes an artefact is declared with an artefact setting in the pipeline de
- CCNP-AUTO-d3s2: A pipeline for a network automation change runs the same play against a lab estate on every commit that arrive
- CCNP-AUTO-d3s3: A team builds a pipeline for network automation and asks which stage is allowed to change the configuration on
- CCNP-AUTO-d3s3: A reviewer asks why the blueprint requires a prevalidation stage and a post-validation stage rather than one v
- CCNP-AUTO-d3s3: A pipeline for a branch router change runs on every commit and takes eleven minutes, so engineers start mergin
- CCNP-AUTO-d3s3: A team writes a pipeline whose build job connects to the branch routers to check that the new playbook parses 
- CCNP-AUTO-d3s3: A deploy job applies a change to 200 branch routers and stops at the first device that refuses it. What does t
- CCNP-AUTO-d3s3: An automation team wants the same tested artefact promoted to a second estate without rebuilding it. Which pip
- CCNP-AUTO-d3s3: A pipeline runs the change against a lab estate before the deploy stage, and the lab is the only place the cha
- CCNP-AUTO-d3s3: A reviewer finds that the pipeline continues past a failed validation and still reports success at the end. Wh
- CCNP-AUTO-d3s3: A network automation pipeline applies a VLAN change to a branch and then reads the switch back to confirm the 
- CCNP-AUTO-d3s3: A pipeline has to be safe to run against production on every commit, and the team wants the pipeline definitio
- CCNP-AUTO-d3s3: A lead engineer wants the deploy stage to apply a change to a large branch estate without a single mistake tak
- CCNP-AUTO-d3s3: The pipeline that ships a network change has a build stage, a prevalidation stage, a deploy stage and a post-v
- CCNP-AUTO-d4s1: A team must prove a new OSPF area before the change reaches the branch routers, and every commit runs the auto
- CCNP-AUTO-d4s1: A change passes in the lab on every commit and the team deploys it to production the same evening. A reviewer 
- CCNP-AUTO-d4s1: The lab is built by hand for each test and the team has started complaining that the results vary from one run
- CCNP-AUTO-d4s1: A pipeline creates a lab, applies the change, reads the result and then tears the lab down on every commit. Wh
- CCNP-AUTO-d4s1: The automation run against the lab fails on one node while every other node is fine. The engineer changes the 
- CCNP-AUTO-d4s1: A reviewer asks why the team exports the lab definition into the same repository as the automation rather than
- CCNP-AUTO-d4s1: A lab has been left running for a fortnight and an engineer uses it as the target of an automation run without
- CCNP-AUTO-d4s1: A team writes the automation so that it can run against either the lab or the production estate. Which design 
- CCNP-AUTO-d4s1: An engineer claims that a change that passes in the lab can be deployed to production without further checking
- CCNP-AUTO-d4s1: A lab must contain a device that behaves like a real branch router with several routed interfaces and routing 
- CCNP-AUTO-d4s1: A team wants every commit to be tested against the same lab without a person rebuilding it by hand each time. 
- CCNP-AUTO-d4s2: A network automation stack is described in a Docker Compose file with a collector, a database and the automati
- CCNP-AUTO-d4s2: The device inventory for a containerised automation must reach the container in a versioned and reviewable way
- CCNP-AUTO-d4s2: A reviewer finds a links key in a new Docker Compose file and asks why it should be replaced in new work. Whic
- CCNP-AUTO-d4s2: The automation stack is defined in a Compose file that carries the switch password as a literal value in the e
- CCNP-AUTO-d4s2: A Compose file publishes port 8080 on the collector and the automation service calls the collector by its name
- CCNP-AUTO-d4s2: A team moves the same automation image from the lab into production and finds that the collector address is wr
- CCNP-AUTO-d4s2: A reviewer asks which change to a Compose file would reduce the exposure of the automation stack without chang
- CCNP-AUTO-d4s2: An engineer claims that because the Compose file describes the whole stack, no other artefact is needed to reb
- CCNP-AUTO-d4s2: The collector service has to keep the telemetry it gathers after the container is recreated. Which storage cho
- CCNP-AUTO-d4s2: A pipeline needs to know exactly what the automation stack will do before it runs it against the lab. Which co
- CCNP-AUTO-d4s2: Two Compose projects run on the same host and both contain a service called collector. An automation in one pr
- CCNP-AUTO-d4s3: A team keeps the desired VLAN list in one file, the desired routing in a slide and the interface settings in a
- CCNP-AUTO-d4s3: An engineer writes a configuration for the interfaces model and leaves out the name of the module at the top l
- CCNP-AUTO-d4s3: A configuration lists six interface entries, and the tool reports that the sixth one is a new interface rather
- CCNP-AUTO-d4s3: A team has to represent a modelled configuration for two different consumers: a reviewer in a repository and a
- CCNP-AUTO-d4s3: A reviewer asks what the practical benefit is of writing the configuration against a model rather than as a li
- CCNP-AUTO-d4s3: The desired configuration for a branch is committed to the same repository as the automation that applies it. 
- CCNP-AUTO-d4s3: A network team wants the desired configuration written so that a person can read it during a review, and a too
- CCNP-AUTO-d4s3: A junior engineer asks how a container in the model is told apart from a leaf in the data that represents it. 
- CCNP-AUTO-d4s3: A configuration file for a modelled object has been written by hand and the team wants to know whether it is r
- CCNP-AUTO-d4s3: A review finds that the source of truth for the branch configuration is stored on a file server that no one ve
- CCNP-AUTO-d4s3: A tool reads the source of truth and applies it to the devices every night. What property must the application
- CCNP-AUTO-d4s3: The team wants one authoritative description of the campus that people review and the tooling reads, and every
- CCNP-AUTO-d5s1: A network engineer is designing a telemetry system for a branch estate and wants to name the parts of it. Whic
- CCNP-AUTO-d5s1: A team wants the interface counters of a branch switch streamed every thirty seconds, and the link state strea
- CCNP-AUTO-d5s1: The branch routers sit behind a firewall and the collector cannot reach them, but the routers can make outboun
- CCNP-AUTO-d5s1: A reviewer asks why the telemetry stream on a branch switch carries Protocol Buffers rather than plain command
- CCNP-AUTO-d5s1: A team enables the gNMI server on a branch switch and the collector cannot connect on the expected port. Which
- CCNP-AUTO-d5s1: A telemetry collector is being designed and the team is arguing about where the data should be turned into som
- CCNP-AUTO-d5s1: An engineer writes a sensor path for the operational state of the interfaces and asks what makes that path dif
- CCNP-AUTO-d5s1: A team replaces a collector that polls every device every minute with a telemetry subscription. Which operatio
- CCNP-AUTO-d5s1: A reviewer asks which of the two gNMI services on Cisco IOS XE belongs in a production design, and what the di
- CCNP-AUTO-d5s1: A team wants the collector to receive telemetry from a device that has never been told where the collector is.
- CCNP-AUTO-d5s1: The operations team wants the device counters to stream to a collector as they change, rather than being pulle
- CCNP-AUTO-d5s2: A change window runs a deployment across two hundred devices and the team wants the people on the window to kn
- CCNP-AUTO-d5s2: The output of forty automation runs in a day has to be searched to answer one question about a single device l
- CCNP-AUTO-d5s2: A run against a branch fails and the operator has to find out why within the change window. Which three things
- CCNP-AUTO-d5s2: An automation run writes the device credentials into its own log so that an operator can see which account was
- CCNP-AUTO-d5s2: A job log ends with a message that a package could not be resolved, and the automation record shows the intend
- CCNP-AUTO-d5s2: A team keeps the output of an automation run only for as long as the job is running, and an operator asks thre
- CCNP-AUTO-d5s2: An operator reads a log line that says a device rejected the value 20 as invalid, and the intended value was 3
- CCNP-AUTO-d5s2: A team sends the entire output of a two hundred device run into a chat channel so that everyone can see what h
- CCNP-AUTO-d5s2: A reviewer asks what a logging strategy has to decide, beyond the obvious question of where the output is sent
- CCNP-AUTO-d5s2: A run against the estate has finished and one device did not take the change. An operator opens the automation
- CCNP-AUTO-d5s3: A team is building a change validation step and wants to know which part of the Cisco pyATS solution to write 
- CCNP-AUTO-d5s3: A validation test asserts on the text that a device printed rather than on a parsed object, and it fails becau
- CCNP-AUTO-d5s3: A validation run reports that eleven devices did not pass after a deployment, and the operator finds that ten 
- CCNP-AUTO-d5s3: A team wants the change validation to run automatically after every deployment in the pipeline rather than bei
- CCNP-AUTO-d5s3: A reviewer asks what a change validation test is really asserting, and which of these answers is the strongest
- CCNP-AUTO-d5s3: A team writes a validation that checks the device is reachable and stops there, and the run reports that every
- CCNP-AUTO-d5s3: A change has just been applied to a branch estate and the validation is about to run. Which ordering of the ch
- CCNP-AUTO-d5s3: A validation test is written by hand for a one-off change and is never added to the repository. What is the co
- CCNP-AUTO-d5s3: A reviewer asks which Cisco layer of the pyATS solution the validation test is written against, and which laye
- CCNP-AUTO-d5s3: After a change has been applied, the team has to prove that the device now behaves as the design expects it to
- CCNP-AUTO-d5s4: A branch switch needs a certificate that the gNMI secure server can present to a collector. Which sequence of 
- CCNP-AUTO-d5s4: A reviewer asks why the device generates its own key pair instead of being given one. Which answer gives the s
- CCNP-AUTO-d5s4: The certificate on the branch switch expires next month and the collector starts refusing the gNMI session. Wh
- CCNP-AUTO-d5s4: An automation script builds a command from a device name that came out of a change ticket. What does secure co
- CCNP-AUTO-d5s4: A connection to a device fails with a certificate name mismatch, and a colleague proposes to turn off certific
- CCNP-AUTO-d5s4: A reviewer finds the device password written into an automation script that is committed to the repository. Wh
- CCNP-AUTO-d5s4: The automation account on the estate is given the same rights as a network administrator, and it is shared bet
- CCNP-AUTO-d5s4: An automation run fails to reach a device because the client certificate was presented but the device could no
- CCNP-AUTO-d5s4: A team writes an automation script that prints the whole request it is about to send, including the header tha
- CCNP-AUTO-d6s1: A network team starts using an AI assistant to draft the automation that manages its branch routers. Which sta
- CCNP-AUTO-d6s1: An engineer pastes the running configuration of a branch router into a hosted assistant to ask how to rewrite 
- CCNP-AUTO-d6s1: A reviewer reads a generated function that calls an endpoint which does not exist on the target platform, and 
- CCNP-AUTO-d6s1: A team wants to get the drafting help of an assistant without giving it the estate. Which request keeps the us
- CCNP-AUTO-d6s1: A lead engineer says that changes written with an assistant should skip review because the assistant is faster
- CCNP-AUTO-d6s1: An assistant is asked how to add an interface to a branch router in the estate, and it gives an answer with th
- CCNP-AUTO-d6s1: A team has used an assistant for a quarter and wants to know where it is safe to rely on it. Which practice gi
- CCNP-AUTO-d6s1: A security review asks which part of an automation script must be written and read by a person rather than dra
- CCNP-AUTO-d6s1: A legal review asks what an organisation has to settle before its engineers start pasting configuration into a
- CCNP-AUTO-d6s1: A team has decided that generated code must be reviewable before it reaches the estate. Which change to the wa
- CCNP-AUTO-d6s2: An agent reads a change ticket and then applies a configuration to a branch router on the strength of what the
- CCNP-AUTO-d6s2: A team is building an agent that answers questions about the network estate. Which design decision reduces the
- CCNP-AUTO-d6s2: A reviewer asks what an audit record of an agent has to contain that the audit record of a script does not. Wh
- CCNP-AUTO-d6s2: An agent is given the ticket text, the device inventory and the credentials of the automation account so that 
- CCNP-AUTO-d6s2: A team writes the instructions that tell its agent how to behave. A reviewer says these instructions are part 
- CCNP-AUTO-d6s2: An organisation decides that an agent may propose changes but never apply them. Which statement describes the 
- CCNP-AUTO-d6s2: A team grants an agent a write tool that can apply a configuration to any device in the estate. Which control 
- CCNP-AUTO-d6s2: An engineer wants to know what the MCP Inspector in the Cisco Code Exchange is for before the team builds its 
- CCNP-AUTO-d6s2: A security review asks what a team should do about the text that reaches an agent from a system it does not co
- CCNP-AUTO-d6s2: An AI agent is now connected to the network and can act on the devices, and the security team has to set the b
- CCNP-AUTO-d6s3: A network team wants an AI assistant to answer questions about the estate using the devices' own data. What do
- CCNP-AUTO-d6s3: A developer has written a tool on an MCP server and the agent keeps calling it with arguments the server canno
- CCNP-AUTO-d6s3: A team is about to expose its production estate to an agent that can change devices. Which design choice gives
- CCNP-AUTO-d6s3: A team wants to measure whether the agent gives correct answers about the network. Which method produces a mea
- CCNP-AUTO-d6s3: A conversational agent answers a question about a link that is down. Which part of the design decides which in
- CCNP-AUTO-d6s3: A reviewer asks why an agent that can call tools has to have a bounded loop and a recorded log of the calls. W
- CCNP-AUTO-d6s3: A team uses an agent to propose a configuration change and then applies the proposal without a review. Which c
- CCNP-AUTO-d6s3: A team has published an MCP server that lets an assistant search the Cisco DevNet API documentation. What does
- CCNP-AUTO-d6s3: A developer is about to publish an MCP server that exposes read only network information to assistants. Which 
- CCNP-AUTO-d6s3: The team wants a conversational agent that can answer questions about the network without handing it a shell o

## What to hand back

The JSON object, exactly as specified above, with 40 questions in
it. Nothing else except the two short lines of self-check at the end.
