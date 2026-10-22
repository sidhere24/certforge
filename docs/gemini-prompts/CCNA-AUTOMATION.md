# CCNA-AUTOMATION — CCNA Automation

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

- **Exam code:** CCNA-AUTOMATION
- **Course slug:** ccna-automation
- **Examining body:** Cisco
- **The bank has 171 questions. The floor is 300, so it needs 129 more — this round should bring 40.**

## The published blueprint

Software Development and Design (15%)
Understanding and Using APIs (20%)
Cisco Platforms and Development (15%)
Application Deployment and Security (15%)
Infrastructure and Automation (20%)
Network Fundamentals (15%)

## Where the facts come from

- certificationPage: https://www.cisco.com/site/us/en/learn/training-certifications/exams/ccnaauto.html
- examTopics: https://learningnetwork.cisco.com/s/ccnaauto-exam-topics
- examTopicsPdf: https://learningcontent.cisco.com/documents/marketing/exam-topics/200-901-CCNAAUTO_v.1.1.pdf

Write questions that fit the blueprint above. If a question needs a fact the blueprint
does not cover, it does not belong in this bank.

## The lessons, and where the questions go

Put every question into one of these lessons using its source key in "k". Spread the
questions across the lessons in proportion to how much of the syllabus each one covers,
and give every lesson at least one.

- CCNA-AUTOMATION-d1s1 — 1.1 Data formats, parsing and the ways software gets built   (domain: Domain 1: Software Development and Design (15%); 13 questions already)
- CCNA-AUTOMATION-d1s2 — 1.2 Version control with Git, code organisation and design patterns   (domain: Domain 1: Software Development and Design (15%); 13 questions already)
- CCNA-AUTOMATION-d2s1 — 2.1 Building and reading REST API calls   (domain: Domain 2: Understanding and Using APIs (20%); 16 questions already)
- CCNA-AUTOMATION-d2s2 — 2.2 API styles, authentication and calling an API from Python   (domain: Domain 2: Understanding and Using APIs (20%); 16 questions already)
- CCNA-AUTOMATION-d3s1 — 3.1 Cisco SDKs and the platforms that manage the network   (domain: Domain 3: Cisco Platforms and Development (15%); 14 questions already)
- CCNA-AUTOMATION-d3s2 — 3.2 Collaboration, security and the model-driven interfaces   (domain: Domain 3: Cisco Platforms and Development (15%); 13 questions already)
- CCNA-AUTOMATION-d4s1 — 4.1 Where an application runs: deployment models and deployment types   (domain: Domain 4: Application Deployment and Security (15%); 14 questions already)
- CCNA-AUTOMATION-d4s2 — 4.2 Pipelines, containers and the security of a deployment   (domain: Domain 4: Application Deployment and Security (15%); 12 questions already)
- CCNA-AUTOMATION-d5s1 — 5.1 Model-driven automation, controllers and testing a change   (domain: Domain 5: Infrastructure and Automation (20%); 14 questions already)
- CCNA-AUTOMATION-d5s2 — 5.2 Writing the change: tools, workflows, diffs and review   (domain: Domain 5: Infrastructure and Automation (20%); 16 questions already)
- CCNA-AUTOMATION-d6s1 — 6.1 Addressing, components, topologies and the planes of a device   (domain: Domain 6: Network Fundamentals (15%); 15 questions already)
- CCNA-AUTOMATION-d6s2 — 6.2 IP services, protocol ports and why an application cannot connect   (domain: Domain 6: Network Fundamentals (15%); 15 questions already)

## The questions already in the bank

Do not write these again. They are cut short so you can see the angle each one takes.

- CCNA-AUTOMATION-d1s1: A retailer has to choose the format for the configuration file its network devices read at boot. People write 
- CCNA-AUTOMATION-d1s1: A scripts team writes a Python tool that reads a YAML file listing the sites in a network estate. The company 
- CCNA-AUTOMATION-d1s1: A university has an XML device inventory and a Python tool that must read it. The design review board meets on
- CCNA-AUTOMATION-d1s1: A developer is writing a parser that turns a device inventory into Python data structures. The customer notice
- CCNA-AUTOMATION-d1s1: A payments team is writing a feature and the lead insists that the test for it is written before the code. The
- CCNA-AUTOMATION-d1s1: A housing association has a fixed specification for a building management system, a fixed budget and a fixed d
- CCNA-AUTOMATION-d1s1: A bank's programme has to deliver a working release every two weeks, and the business expects priorities to ch
- CCNA-AUTOMATION-d1s1: A manufacturing company reviews its own process and finds that a third of the sprint is spent waiting for appr
- CCNA-AUTOMATION-d1s1: A security team writes a configuration file for the network devices it manages and wants a colleague to be abl
- CCNA-AUTOMATION-d1s1: A hospital runs a script that parses a JSON device file and the same data arrives in XML from a partner. The r
- CCNA-AUTOMATION-d1s1: A council has to hand a member of staff a file they can read and change without a programming background. The 
- CCNA-AUTOMATION-d1s1: An engineer claims that a project is test-driven because every function has a unit test. The review board want
- CCNA-AUTOMATION-d1s1: A charity has three teams building parts of the same service and the requirements will move as the pilot chang
- CCNA-AUTOMATION-d1s2: A network team writes one script that has grown to four thousand lines and nobody dares change it. The lead as
- CCNA-AUTOMATION-d1s2: A retail application keeps its order data in one component, draws it in another, and routes the keyboard and m
- CCNA-AUTOMATION-d1s2: A device platform registers many listeners and must tell each of them when the link state changes, without the
- CCNA-AUTOMATION-d1s2: A developer starts from scratch on a machine that has never held the project. The team has a policy for how th
- CCNA-AUTOMATION-d1s2: A team has finished a change on a branch and wants it on the main line, where two other people have also worke
- CCNA-AUTOMATION-d1s2: A junior engineer has edited a configuration script and wants the change saved so that it can be reviewed and 
- CCNA-AUTOMATION-d1s2: A security group has a branch for each change, and the lead wants to see exactly which lines differ between th
- CCNA-AUTOMATION-d1s2: A team member says a merge failed because two people changed the same lines, and the other says the repository
- CCNA-AUTOMATION-d1s2: An auditor asks why a change that was pushed yesterday cannot simply be edited in place today. The requirement
- CCNA-AUTOMATION-d1s2: A delivery team wants every change to be built and tested automatically as soon as it is committed, and tested
- CCNA-AUTOMATION-d1s2: A review board asks for the reasons a team keeps the history of its project rather than keeping only the curre
- CCNA-AUTOMATION-d1s2: A platform team has a device that changes state and many components that need to hear about it, and they want 
- CCNA-AUTOMATION-d1s2: A junior has staged two files, written a message that says only "changes", and is about to commit. The report 
- CCNA-AUTOMATION-d2s1: A script calls a documented endpoint to list the devices in a customer account and must send a token so the ca
- CCNA-AUTOMATION-d2s1: A script has to work out why a call failed. The response carries the number 404 and the documentation lists th
- CCNA-AUTOMATION-d2s1: An automation script starts receiving a 429 with a Retry-After header after it moves to a schedule that polls 
- CCNA-AUTOMATION-d2s1: A cloud provider documents its list endpoint as returning 100 records with a cursor, and a further 2400 record
- CCNA-AUTOMATION-d2s1: A service provider is about to push a notification to a customer system whenever a device changes state, and t
- CCNA-AUTOMATION-d2s1: A call returns a status code of 200 and the script treats the run as successful without reading the body. The 
- CCNA-AUTOMATION-d2s1: A security team is asked why a valid token still gets a 403 while a mistyped token gets a 401. The deployment 
- CCNA-AUTOMATION-d2s1: A retailer is writing a client against an API that allows 600 calls an hour per client. The audit trail has to
- CCNA-AUTOMATION-d2s1: A script posts a request to create a device record and the connection drops before the answer arrives. The scr
- CCNA-AUTOMATION-d2s1: A support engineer reads a response that says 503 and the provider's status page shows nothing. The incident h
- CCNA-AUTOMATION-d2s1: A health check script needs to know whether the service is up without pulling a full collection every minute. 
- CCNA-AUTOMATION-d2s1: A university writes a client for a device management API and the team wants to be sure that repeating a call t
- CCNA-AUTOMATION-d2s1: A healthcare provider audits the traffic between its integration platform and a partner service and needs to n
- CCNA-AUTOMATION-d2s1: A bank is told that its integration broke after the provider moved the endpoint to a new version in the path. 
- CCNA-AUTOMATION-d2s1: An automation team must not lose a device record because a webhook was delivered twice. The design of the esta
- CCNA-AUTOMATION-d2s1: A script has to read the answer from a call and decide what to do next, and it has to look in more than one pl
- CCNA-AUTOMATION-d2s2: A team is choosing between an API that names the objects it works on and one that names the operations it perf
- CCNA-AUTOMATION-d2s2: A retailer runs a job that takes forty minutes and the team does not want the script to sit there holding the 
- CCNA-AUTOMATION-d2s2: An integration must call a service that issues a short-lived credential which the client then presents on ever
- CCNA-AUTOMATION-d2s2: A security review finds a script that sends a user name and a password to an API over plain HTTP. The change w
- CCNA-AUTOMATION-d2s2: A contractor needs a script to read a customer calendar without ever being given the user password. The report
- CCNA-AUTOMATION-d2s2: A Python script calls an API and parses the body straight away without looking at the status code. The deploym
- CCNA-AUTOMATION-d2s2: A team reads a sequence diagram that shows the client asking the service for a credential, the service returni
- CCNA-AUTOMATION-d2s2: A developer has to write a script that lists every webex space in an organisation and the service documentatio
- CCNA-AUTOMATION-d2s2: A bank issues an API key to each partner company and rotates it twice a year. The incident happened in the cus
- CCNA-AUTOMATION-d2s2: A team needs to know which of the three mechanisms fits a partner that must read one specific customer record 
- CCNA-AUTOMATION-d2s2: An automation script has to read a list of devices and print the names, and the service returns its list as JS
- CCNA-AUTOMATION-d2s2: A service returns 401 after the token on the call has expired. The report has to name the deployment that was 
- CCNA-AUTOMATION-d2s2: A charity integrates with a service that publishes its own XML envelope for every message, and the team is tol
- CCNA-AUTOMATION-d2s2: An engineer says the requests library hides the HTTP details so the client never has to know about methods. Th
- CCNA-AUTOMATION-d2s2: A university teaches a course on API design and asks the students to explain the two shapes a call can take. T
- CCNA-AUTOMATION-d2s2: A security team must choose a mechanism for each of two integrations. The company has to document the requirem
- CCNA-AUTOMATION-d3s1: A company runs a branch estate of Cisco switches and routers and wants a script that lists every device it man
- CCNA-AUTOMATION-d3s1: A company has to manage sites from several vendors through one model and one workflow, and the exam describes 
- CCNA-AUTOMATION-d3s1: A developer must write a Python script against a Cisco product and the exam asks for the code to be built on t
- CCNA-AUTOMATION-d3s1: An estate runs a data centre fabric that the team describes with policies rather than with device configuratio
- CCNA-AUTOMATION-d3s1: A company wants one service that manages its data centre infrastructure from the racks through to the workload
- CCNA-AUTOMATION-d3s1: A team needs a Cisco environment to practise a script against without touching production. The deployment for 
- CCNA-AUTOMATION-d3s1: An engineer writes a script that reads a list of clients seen on a campus network and the exam asks which plat
- CCNA-AUTOMATION-d3s1: A team must find a working sample of a script that manages a collaboration space before it writes its own. The
- CCNA-AUTOMATION-d3s1: A script has to change how a collaboration space is set up, and the exam names the platform whose API does thi
- CCNA-AUTOMATION-d3s1: A company has to manage the servers, their fabric and their storage from a single manager inside the data cent
- CCNA-AUTOMATION-d3s1: An engineer claims that because a platform offers an SDK, the script no longer has to read the documentation. 
- CCNA-AUTOMATION-d3s1: A team wants to know which product manages the wide area network between its branches, with the control plane 
- CCNA-AUTOMATION-d3s1: A company wants its cloud-managed campus network and its data centre fabric to be reachable from one script, a
- CCNA-AUTOMATION-d3s1: A team has to choose the platform for each of two jobs. The design of the estate is documented and the review 
- CCNA-AUTOMATION-d3s2: A company must change how its call processing routes calls and read the configuration of the service. The cust
- CCNA-AUTOMATION-d3s2: A team has to decide which security platform decides what a laptop and a user may do on the network, based on 
- CCNA-AUTOMATION-d3s2: An engineer has to choose between the two model-driven interfaces for a script that reads one value from a swi
- CCNA-AUTOMATION-d3s2: A team prepares a change to a data centre switch over NETCONF and then the validation fails. The report to the
- CCNA-AUTOMATION-d3s2: A script needs to know which structures a device supports before it asks for them. The deployment for the cust
- CCNA-AUTOMATION-d3s2: A company has to read the list of clients seen on its network from the controller that holds the inventory. Th
- CCNA-AUTOMATION-d3s2: An engineer describes the device-level interfaces on IOS XE and NX-OS and says they are permanently open ports
- CCNA-AUTOMATION-d3s2: A security team has to find out which of the following is the platform that analyses suspicious files in a san
- CCNA-AUTOMATION-d3s2: A script has to create a space in a collaboration service, add a participant to it and post a message in it. T
- CCNA-AUTOMATION-d3s2: A company wants the protection that watches what runs on the laptops and phones of its staff, as a service fro
- CCNA-AUTOMATION-d3s2: A team must build a script that obtains a list of the network devices from one of the platforms the exam names
- CCNA-AUTOMATION-d3s2: A reviewer says that a team should build the configuration by sending a string of commands to the device inste
- CCNA-AUTOMATION-d3s2: A university asks students to explain what a YANG model is in one sentence. The design of the estate is docume
- CCNA-AUTOMATION-d4s1: A retailer runs a stock check that has to be answered while a customer waits at the till, and the stores sit o
- CCNA-AUTOMATION-d4s1: A company runs the reporting and finance systems in a provider datacentre and keeps a production system in its
- CCNA-AUTOMATION-d4s1: A team is choosing between a virtual machine and a container for a service that has to start quickly and be de
- CCNA-AUTOMATION-d4s1: A hospital needs an application to talk to a piece of hardware directly, with no virtualisation layer in the w
- CCNA-AUTOMATION-d4s1: A retailer has to roll out a new build of the store application to four hundred sites and has to be able to ta
- CCNA-AUTOMATION-d4s1: A security team must explain to the board who is responsible for the operating system of a customer instance i
- CCNA-AUTOMATION-d4s1: A company has an application that talks to a specialised sensor and needs the hardware timing to be exact. The
- CCNA-AUTOMATION-d4s1: A university asks its students to compare the three deployment types the exam names. The incident happened in 
- CCNA-AUTOMATION-d4s1: A company runs a workload in its own datacentre and another in a provider datacentre, and the two talk to each
- CCNA-AUTOMATION-d4s1: An architect must decide where to put an application that spends most of its life waiting on a database and is
- CCNA-AUTOMATION-d4s1: A chain of shops wants the same application build running on every till, with the option of putting a store ba
- CCNA-AUTOMATION-d4s1: A company has a mixed estate: a public cloud for the customer-facing service and a private cloud for the recor
- CCNA-AUTOMATION-d4s1: A developer asks why a container image is called immutable. The design of the estate is documented and the rev
- CCNA-AUTOMATION-d4s1: A retailer has to place the stock check, the reporting and the customer service application, and the team is d
- CCNA-AUTOMATION-d4s2: A developer commits a change and the pipeline builds the image and runs the tests before anything is deployed.
- CCNA-AUTOMATION-d4s2: A team has to make sure a function returns the right value for a given input before the change is allowed thro
- CCNA-AUTOMATION-d4s2: An engineer writes a Dockerfile and wants the rebuild to be fast. The report to the customer has to explain th
- CCNA-AUTOMATION-d4s2: A security review finds a database password written into the source and baked into the container image that is
- CCNA-AUTOMATION-d4s2: A service writes user input straight into a database query and the security team flags it. The audit trail has
- CCNA-AUTOMATION-d4s2: A web page on the booking site displays whatever a customer typed into a comment field, and the text is render
- CCNA-AUTOMATION-d4s2: An audit finds that the application servers are reachable directly from the internet, and the exam asks what s
- CCNA-AUTOMATION-d4s2: A team needs a value that the platform injects into a running container without it appearing in the image. The
- CCNA-AUTOMATION-d4s2: A company runs several instances of a service behind one address, and one instance fails during a busy hour. T
- CCNA-AUTOMATION-d4s2: A team writes automation in bash and needs to pass a configuration value to a script without writing it into t
- CCNA-AUTOMATION-d4s2: A team is asked why a change has to be encrypted in transit as well as at rest. The customer environment is sc
- CCNA-AUTOMATION-d4s2: An architect is asked what the application should do with the input it receives from a browser. The design of 
- CCNA-AUTOMATION-d5s1: A team has to apply the same routing change to three hundred branch devices and wants the change written once.
- CCNA-AUTOMATION-d5s1: A company has three hundred branch devices under a controller and needs to make a one-off change to a single d
- CCNA-AUTOMATION-d5s1: A team has to rehearse a routing change that will go to every branch before it reaches the customers. The repo
- CCNA-AUTOMATION-d5s1: A pipeline applies a change to a hundred devices and the team wants to check afterwards that the routing is wh
- CCNA-AUTOMATION-d5s1: An engineer writes the four stages of a pipeline for infrastructure in the wrong order and starts with the dep
- CCNA-AUTOMATION-d5s1: A bank keeps the configuration of its estate in a repository and rebuilds it from that source after a datacent
- CCNA-AUTOMATION-d5s1: A team argues about whether a change should be applied by a controller or directly to the device. The incident
- CCNA-AUTOMATION-d5s1: A university asks what the difference is between prevalidation and post-validation. The team is preparing the 
- CCNA-AUTOMATION-d5s1: An engineer says that an infrastructure pipeline is the same as an application pipeline because both have a bu
- CCNA-AUTOMATION-d5s1: A team has written the configuration for its estate and wants a reviewer to be able to see exactly what will c
- CCNA-AUTOMATION-d5s1: A change has been deployed and the routing on one device is wrong. The team finds the fault in minutes and fix
- CCNA-AUTOMATION-d5s1: A team must check the state of the devices after a change and has to write the check by hand every time. The d
- CCNA-AUTOMATION-d5s1: A company must change the configuration of every device in the estate and it has to be reviewed before it is a
- CCNA-AUTOMATION-d5s1: A team is choosing between a controller and a device-level interface for the work it has to do. The company ha
- CCNA-AUTOMATION-d5s2: A team has to install packages, create a service account and start a service on each device it manages. The ch
- CCNA-AUTOMATION-d5s2: A cloud team must create a storage bucket, a network and a group of compute instances, and it wants to see wha
- CCNA-AUTOMATION-d5s2: A reviewer asks a colleague to look at a change before it is merged, and the colleague notices a line that was
- CCNA-AUTOMATION-d5s2: A team is choosing where the desired state of its estate is written so that everything else can be derived fro
- CCNA-AUTOMATION-d5s2: A script has to read the configuration of one interface from a device over the model-driven interface. The req
- CCNA-AUTOMATION-d5s2: An engineer reads a diff between the running configuration of a device and the one in the repository. The inci
- CCNA-AUTOMATION-d5s2: A team wants one tool to drive routers and switches from three different vendors through a single model. The t
- CCNA-AUTOMATION-d5s2: A build host has to move an application archive into a directory and install it, and the script that does it r
- CCNA-AUTOMATION-d5s2: An organisation has decided that the desired state of its network lives in one repository and every tool works
- CCNA-AUTOMATION-d5s2: A script calls a controller API to obtain the list of devices it manages. The customer environment is schedule
- CCNA-AUTOMATION-d5s2: A company reviews its code review practice and finds that one person writes and merges all the changes to the 
- CCNA-AUTOMATION-d5s2: A diagram shows a client, a service and two arrows, with the first asking for a credential and the second usin
- CCNA-AUTOMATION-d5s2: A team runs its change tool twice in a row by accident and the second run makes no further change. The company
- CCNA-AUTOMATION-d5s2: An engineer has to choose between a tool that reaches each device and runs tasks on it and a tool that works f
- CCNA-AUTOMATION-d5s2: A team is deciding which of its automation tasks belongs to an Ansible playbook and which belongs to a Python 
- CCNA-AUTOMATION-d5s2: A company wants its estate to be rebuildable from a source and its changes to be reviewable before they are ap
- CCNA-AUTOMATION-d6s1: A company has to move an application into a new VLAN on the branch switch and the network engineer asks what t
- CCNA-AUTOMATION-d6s1: A host has the address 192.168.10.25 with a mask of 255.255.255.0, and it has to reach a host on a different n
- CCNA-AUTOMATION-d6s1: A team has to decide which device sits between the office switch and the provider link, and the exam lists fou
- CCNA-AUTOMATION-d6s1: A service runs on four servers behind one address, and the team must not lose the service when one server is d
- CCNA-AUTOMATION-d6s1: An automation script reads the configuration of a switch. The requirement is part of the company design standa
- CCNA-AUTOMATION-d6s1: A company has replaced its standalone switches with controller-based networking and the team asks what has mov
- CCNA-AUTOMATION-d6s1: A site uses 10.0.5.0 with a prefix of 24 on its internal network and the script has to work out the range of a
- CCNA-AUTOMATION-d6s1: An engineer is told that the internal servers use addresses from a private range and the customers reach them 
- CCNA-AUTOMATION-d6s1: A topology diagram shows a switch with three VLANs, a firewall at the edge and a pair of servers behind a load
- CCNA-AUTOMATION-d6s1: A script has to work out whether a host can reach a server directly or has to go through a router. The custome
- CCNA-AUTOMATION-d6s1: A university asks which statement about the MAC address and the IP address is correct. The design of the estat
- CCNA-AUTOMATION-d6s1: A team has to build a small lab with a switch, a router, a firewall and two servers, and the exam asks what th
- CCNA-AUTOMATION-d6s1: An engineer is asked how a host knows which of its neighbours to send a frame to, and the answer has to cover 
- CCNA-AUTOMATION-d6s1: A script has to work out how traffic will reach a server, and it has to reason about the local segment and abo
- CCNA-AUTOMATION-d6s1: A topology diagram shows a switch, a router, a firewall and a load balancer. The team has a deadline, because 
- CCNA-AUTOMATION-d6s2: A support engineer has to find out why an application cannot reach its service, and the exam lists four causes
- CCNA-AUTOMATION-d6s2: A script reads a configuration and finds a listener on port 830. The deployment for the customer was rolled ba
- CCNA-AUTOMATION-d6s2: A branch application can resolve the service name but the connection to the service port times out, and the es
- CCNA-AUTOMATION-d6s2: A security team sees that the logs of the application server and the firewall disagree about the order of even
- CCNA-AUTOMATION-d6s2: An application works with small requests but fails as soon as it sends a large one, and the path includes a wi
- CCNA-AUTOMATION-d6s2: An automation has to reach a service in another site and the estate uses a tunnel between the two. The team is
- CCNA-AUTOMATION-d6s2: A company wants to know how it can find out which devices are on the estate and what their counters are doing,
- CCNA-AUTOMATION-d6s2: An engineer has to describe what the domain name system does to a new member of the team. The report has to na
- CCNA-AUTOMATION-d6s2: A team has to decide what to do about a network constraint that makes a voice application sound broken even th
- CCNA-AUTOMATION-d6s2: A security review finds that the estate still allows remote access over Telnet. The design of the estate is do
- CCNA-AUTOMATION-d6s2: A script has to work out what a listener is doing, and the configuration shows port 443. The incident review b
- CCNA-AUTOMATION-d6s2: A company has an application that connects to a service through a proxy in the path, and the application is co
- CCNA-AUTOMATION-d6s2: An automation has to decide which of the two listeners in a configuration is the management interface. The con
- CCNA-AUTOMATION-d6s2: An application cannot reach its service and the team has to work out why. The team has a deadline, because the
- CCNA-AUTOMATION-d6s2: A team has to work out what a listener in a configuration is doing, and it has to recognise the services the e

## What to hand back

The JSON object, exactly as specified above, with 40 questions in
it. Nothing else except the two short lines of self-check at the end.
