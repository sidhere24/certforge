# SN-CSA — ServiceNow Certified System Administrator (CSA)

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

- **Exam code:** SN-CSA
- **Course slug:** sn-csa
- **Examining body:** ServiceNow
- **The bank has 193 questions. The floor is 300, so it needs 107 more — this round should bring 40.**

## The published blueprint

Platform Overview and Navigation (7%)
Instance Configuration (10%)
Configuring Applications for Collaboration (20%)
Self Service & Automation (20%)
Database Management and Platform Security (30%)
Data Migration and Integration (13%)

## Where the facts come from

- examGuide: https://learning.servicenow.com/kb?id=kb_article_view&sysparm_article=KB0011554
- examSpecification: https://www.servicenow.com/community/s/cgfwn76974/attachments/cgfwn76974/it-service-management-forum/145073/1/servicenow-sys-admin-exam-specs.pdf
- sampleQuestions: https://learning.servicenow.com/kb?id=kb_article_view&sysparm_article=KB0011554

Write questions that fit the blueprint above. If a question needs a fact the blueprint
does not cover, it does not belong in this bank.

## The lessons, and where the questions go

Put every question into one of these lessons using its source key in "k". Spread the
questions across the lessons in proportion to how much of the syllabus each one covers,
and give every lesson at least one.

- SN-CSA-d1s1 — 1.1 Platform Overview and Next Experience Navigation   (domain: Domain 1: Platform Overview and Navigation; 14 questions already)
- SN-CSA-d1s2 — 1.2 Unified Navigation: Filter, Favorites, Global Search, and Notifications   (domain: Domain 1: Platform Overview and Navigation; 12 questions already)
- SN-CSA-d2s1 — 2.1 Installing Applications, Plugins, and Products   (domain: Domain 2: Instance Configuration; 13 questions already)
- SN-CSA-d2s2 — 2.2 Personalizing the Instance: System Properties, Appearance, and Common Interfaces   (domain: Domain 2: Instance Configuration; 10 questions already)
- SN-CSA-d3s1 — 3.1 Lists, Filters, and Tags   (domain: Domain 3: Configuring Applications for Collaboration; 14 questions already)
- SN-CSA-d3s2 — 3.2 List and Form Anatomy, Form Configuration, and Templates   (domain: Domain 3: Configuring Applications for Collaboration; 12 questions already)
- SN-CSA-d3s3 — 3.3 Task Management, Visual Task Boards, Notifications, and Dashboards   (domain: Domain 3: Configuring Applications for Collaboration; 13 questions already)
- SN-CSA-d4s1 — 4.1 Knowledge Management and the Service Catalog   (domain: Domain 4: Self Service & Automation; 14 questions already)
- SN-CSA-d4s2 — 4.2 Workflow Studio and Virtual Agent   (domain: Domain 4: Self Service & Automation; 15 questions already)
- SN-CSA-d5s1 — 5.1 Data Schema: Tables, Fields, and the System Dictionary   (domain: Domain 5: Database Management and Platform Security; 10 questions already)
- SN-CSA-d5s2 — 5.2 Users, Groups, Roles, and Access Control Lists   (domain: Domain 5: Database Management and Platform Security; 11 questions already)
- SN-CSA-d5s3 — 5.3 Importing Data: Import Sets and Transform Maps   (domain: Domain 5: Database Management and Platform Security; 10 questions already)
- SN-CSA-d5s4 — 5.4 CMDB and CSDM   (domain: Domain 5: Database Management and Platform Security; 9 questions already)
- SN-CSA-d5s5 — 5.5 Security Center and the Shared Responsibility Model   (domain: Domain 5: Database Management and Platform Security; 12 questions already)
- SN-CSA-d6s1 — 6.1 UI Policies and Business Rules   (domain: Domain 6: Data Migration and Integration; 12 questions already)
- SN-CSA-d6s2 — 6.2 System Update Sets and Scripting in ServiceNow   (domain: Domain 6: Data Migration and Integration; 12 questions already)

## The questions already in the bank

Do not write these again. They are cut short so you can see the angle each one takes.

- SN-CSA-d1s1: You are scoping a ServiceNow purchase for a finance team that has only ever used a spreadsheet process. They a
- SN-CSA-d1s1: You are the solution architect for a customer who wants employees to request services from a portal and to tal
- SN-CSA-d1s1: You are supporting a company that runs several ServiceNow instances and an engineer asks how to tell productio
- SN-CSA-d1s1: You are explaining the architecture to a customer who asked whether several companies share one database behin
- SN-CSA-d1s1: You are onboarding a trainee who keeps mixing up the vocabulary of the platform. The new administrator starts 
- SN-CSA-d1s1: You are preparing a training deck for a customer whose team remembers older material that mentions Core UI and
- SN-CSA-d1s1: You are the administrator of a domain-separated instance where an incident domain sits below the global domain
- SN-CSA-d1s1: You want the configuration data in your instance to match the model that ServiceNow products expect to read. T
- SN-CSA-d1s1: You are describing the four capability areas of the platform to a customer and want to point them at the docum
- SN-CSA-d1s1: You are training an agent who opens a record in the Next Experience and wants to move between the workspace an
- SN-CSA-d1s1: You are asked which visual options the platform offers for tracking work, and you answer with the personalizat
- SN-CSA-d1s1: You are explaining to a customer how a module and a table fit together on the platform, because the two words 
- SN-CSA-d1s1: You are in a procurement review comparing the platform building blocks and need to separate a plugin from an a
- SN-CSA-d1s1: A new administrator is reading the platform's landing page and needs the tiles that cover the interfaces peopl
- SN-CSA-d1s2: You are an administrator who wants to jump straight to the list of system properties without walking the navig
- SN-CSA-d1s2: You are helping a service desk analyst who needs the user form for a colleague rather than the whole list of u
- SN-CSA-d1s2: You are reviewing why a user typing a partial module name still finds the right module in the filter field, an
- SN-CSA-d1s2: You are configuring the workspace for a team so that two modules stay reachable from every page they work on. 
- SN-CSA-d1s2: You are tidying the navigation for an agent after a reorganisation, and the modules they use most need to sit 
- SN-CSA-d1s2: You are helping a field engineer who works from a list in the classic environment and wants that list availabl
- SN-CSA-d1s2: You notice that two colleagues on the same instance and release see different controls in the Unified Navigati
- SN-CSA-d1s2: You are comparing the Next Experience Unified Navigation with the older global header that sat across the top 
- SN-CSA-d1s2: You are asked to stop approval reminders reaching one user inside the product while keeping that user's other 
- SN-CSA-d1s2: You are told that in-product notifications appear both as a banner and inside a menu, and asked where a user s
- SN-CSA-d1s2: You are building a filter on the open task list that the team will use every morning, and you want to know how
- SN-CSA-d1s2: You want a saved task filter offered to the whole company, but the instance carries a custom rule that restric
- SN-CSA-d2s1: A customer has licensed capability that is missing from their instance, and you are asked which component of t
- SN-CSA-d2s1: You are adding a licensed application to a domain-separated instance where the incident domain sits below the 
- SN-CSA-d2s1: You are asked which roles qualify to install a licensed application or plugin on a customer instance before yo
- SN-CSA-d2s1: You are reviewing the repair capability in Application Manager after a customer's application was damaged, and
- SN-CSA-d2s1: You are installing a licensed application for a customer and the screen shows a drop-down listing the versions
- SN-CSA-d2s1: You are explaining to a customer why plugins are a normal part of running the platform rather than something b
- SN-CSA-d2s1: You find that a plugin a customer expects is missing from their instance and want the documented next step. Th
- SN-CSA-d2s1: You have installed a licensed application for a customer and notice that some entries offer a Remove option wh
- SN-CSA-d2s1: You are asked where licensed applications that the organisation has not installed yet appear inside the platfo
- SN-CSA-d2s1: You are running three environments for one customer and want the same capability available in each with the sa
- SN-CSA-d2s1: You are asked to move an installed application to a newer version without removing it first, and you want the 
- SN-CSA-d2s1: You are asked how the instance decides that a particular plugin is even present in the customer's estate, and 
- SN-CSA-d2s1: A customer buys an application from the ServiceNow Store and installs it, and it then appears in the navigatio
- SN-CSA-d2s2: You need to store a setting that a business unit changes every week, and you are considering a system property
- SN-CSA-d2s2: You want a dark theme enabled across the workspaces of your instance but not in the classic environment. Your 
- SN-CSA-d2s2: You want fewer fields on a task form for yourself, without changing that form for anybody else in your team. T
- SN-CSA-d2s2: Your company runs development, test, and production instances side by side and wants staff to recognise each o
- SN-CSA-d2s2: You need to know which areas of your instance the system property catalogue actually reaches, so that a config
- SN-CSA-d2s2: A developer needs to reference a system property that does not appear in the list of available properties for 
- SN-CSA-d2s2: You are building a personal dashboard of charts, images, and lists for a team of analysts in the Next Experien
- SN-CSA-d2s2: You are explaining the common platform interfaces to a new joiner, including workspaces, the Service Catalog, 
- SN-CSA-d2s2: A group of employees needs a graphical board of task cards and lanes, and the administrator is asked which int
- SN-CSA-d2s2: You are on an upgraded instance and the Visual Task Boards plugin is not installed, while a colleague on a new
- SN-CSA-d3s1: You are writing a handover note for the service desk team and need to describe the structure of the list of as
- SN-CSA-d3s1: An analyst explains why a column in a task list shows the name of the assignment group rather than a reference
- SN-CSA-d3s1: You are showing a new team member how to build a filter and want to name the four parts of one condition line 
- SN-CSA-d3s1: A manager builds a filter with three lines on the incident list and is not sure which records will appear. The
- SN-CSA-d3s1: You want a filter condition on an assignment group so that the analyst sees the group's name rather than its i
- SN-CSA-d3s1: Your team needs to include records whose related child table also meets a condition, and you have read that li
- SN-CSA-d3s1: A team lead wants a saved task filter available to the whole company, but the instance carries a custom rule r
- SN-CSA-d3s1: Your team tags records so that a running theme can be spotted across the estate, and every user should see the
- SN-CSA-d3s1: Two agents create tags with the same name, and one makes the tag private while the other makes it visible to a
- SN-CSA-d3s1: A reporting developer needs to find where the labels applied to records and pages are stored, so that a query 
- SN-CSA-d3s1: A large task list sometimes shows a small processing-time icon in its footer, and you need to explain what it 
- SN-CSA-d3s1: Your incident list contains sublists grouped under a parent record, and the administrator asks what the docume
- SN-CSA-d3s1: A business analyst wants to reuse the exact filter a colleague built on the incident list, including its condi
- SN-CSA-d3s1: A manager wants a saved filter on the incident list that shows only open incidents for her own group, and she 
- SN-CSA-d3s2: A trainee asks what a form shows, having just learned that lists show sets of records, and you want the docume
- SN-CSA-d3s2: You are asked to explain the purpose of each region of a task form to a new analyst joining the team. The form
- SN-CSA-d3s2: A user wants a large task form to show only the fields relevant to their daily work, without changing the form
- SN-CSA-d3s2: A user asks exactly how to reach the Personalize Form option on a record they have open. The user has never pe
- SN-CSA-d3s2: Your team creates the same kinds of record every week and wants the fields filled in automatically each time. 
- SN-CSA-d3s2: You are asked where the Form Templates component lives in the interface and who configures it for the workspac
- SN-CSA-d3s2: You are writing training notes and need to be precise about where the classic list and form documentation appl
- SN-CSA-d3s2: You are asked what a section on a record form is for, because a task form in your team is spread across severa
- SN-CSA-d3s2: A new analyst keeps looking in the wrong place for the work items attached to a parent record, and you need to
- SN-CSA-d3s2: A developer asks which of two approaches is configuration and which is personalisation, and wants the document
- SN-CSA-d3s2: Your team wants to reuse a form layout it has already agreed, so that new agents see the same fields in the sa
- SN-CSA-d3s2: You are asked which of these is a genuine form element that an administrator can configure on a record page, r
- SN-CSA-d3s3: You are a change manager who needs to add the work items for planning, implementing, and testing a change requ
- SN-CSA-d3s3: A change task form opens read-only for one of the administrators on your team, and you need the documented rea
- SN-CSA-d3s3: A team lead wants a board where members can drag in any task record, including their personal tasks, and can a
- SN-CSA-d3s3: A board owner wants a team view showing only the incidents that match a saved filter, with cards that disappea
- SN-CSA-d3s3: A developer needs a flow step that emails a fixed set of recipients with prewritten content whenever a record 
- SN-CSA-d3s3: A service owner wants employees to receive an in-product message with a custom title and body when a request i
- SN-CSA-d3s3: An agent reports that approval notifications never reach them in the agent workspace they use. The agent works
- SN-CSA-d3s3: Your service desk wants to understand both performance and how work actually flows through the team, and the a
- SN-CSA-d3s3: A business owner wants a shareable view of the operational numbers for the team, built from charts, filters, a
- SN-CSA-d3s3: An analyst builds a dashboard in the inline editor and loses work because the browser closed. The analyst was 
- SN-CSA-d3s3: Your analyst team wants to build dashboards in the Platform Analytics library and asks who is allowed to do th
- SN-CSA-d3s3: A business owner wants alerts when a key metric crosses a threshold and asks which Platform Analytics feature 
- SN-CSA-d3s3: A team lead wants a board that shows the group's work as columns by state, and a list of the same work with it
- SN-CSA-d4s1: You are configuring self-service content for a service desk and need the steps the platform documents for sett
- SN-CSA-d4s1: A knowledge lead asks what the review and approval flows inside a knowledge base are for, so the team can publ
- SN-CSA-d4s1: A support analyst wants to publish a fix they found on a resolved incident as a knowledge article for the self
- SN-CSA-d4s1: A manager tries to create a second knowledge article from an incident that already produced one, and the platf
- SN-CSA-d4s1: Your team publishes a different resolution every week and the knowledge lead wants a consistent structure for 
- SN-CSA-d4s1: A business unit wants employees to request a new laptop, a password reset, or a new desk from a portal without
- SN-CSA-d4s1: A catalog manager wants a guided way to build catalog items and record producers with predefined values and re
- SN-CSA-d4s1: Your service desk wants employees to log an incident from the portal with a short, friendly form instead of th
- SN-CSA-d4s1: An administrator is asked which tables a record producer can be built against in your instance. The record pro
- SN-CSA-d4s1: A requester reports that the service portal shows the catalog but the order button is greyed out, and you chec
- SN-CSA-d4s1: A knowledge manager wants published articles to be discoverable from the employee portal as well as from the k
- SN-CSA-d4s1: You are configuring a knowledge base and need to know how it decides who can reach the articles it stores. The
- SN-CSA-d4s1: A customer success team wants one place where employees can request help, read articles, and chat with an assi
- SN-CSA-d4s1: A service desk wants staff to find an approved answer quickly, and wants employees to order a standard service
- SN-CSA-d4s2: Your team needs one place to design and monitor automation instead of switching between several tools in the i
- SN-CSA-d4s2: An automation team must decide between a flow and a playbook for a new process in your instance. The new proce
- SN-CSA-d4s2: A service manager wants a first draft of a flow without hand-building every step, and asks which Workflow Stud
- SN-CSA-d4s2: A developer needs custom logic inside a flow that the standard actions cannot cover. The business applies a di
- SN-CSA-d4s2: A company wants employees to ask a question in a chat window and get an answer without waiting for an agent to
- SN-CSA-d4s2: A service desk manager wants to see how often employees are helped without an agent, and asks what Virtual Age
- SN-CSA-d4s2: A business wants the assistant to answer questions that match no hand-written topic, using the content the com
- SN-CSA-d4s2: An automation team asks which building blocks a flow designer can assemble, and wants the documented answer fo
- SN-CSA-d4s2: Your instance still carries many classic business rules, and the platform owner asks where new automation shou
- SN-CSA-d4s2: A service manager wants a flow to email a customer when a case reaches the resolved state, and needs to know w
- SN-CSA-d4s2: A chatbot programme wants the assistant to behave in the company's own voice and to route a specific message t
- SN-CSA-d4s2: An automation group wants a complex process standardised across several teams rather than rebuilt by each one.
- SN-CSA-d4s2: A project team wants to measure the effect of a new Virtual Agent rollout, and the analyst asks where the dash
- SN-CSA-d4s2: A developer asks how a flow hands work to a reusable set of steps that other flows also call. The same three s
- SN-CSA-d4s2: A designer builds a flow that must look up a record and set a field on it, and another that must call a short 
- SN-CSA-d5s1: You are checking how a field on your company's custom table is configured and open the system dictionary to fi
- SN-CSA-d5s1: A developer wants to extend the incident table with a field, and you have warned them about editing the base t
- SN-CSA-d5s1: A developer adds a field to the incident table and finds the same field on every table that extends incident. 
- SN-CSA-d5s1: Your team needs to store a company's own application data in the instance, and the account manager asks you to
- SN-CSA-d5s1: A reporting developer needs the table that holds one record for every table defined in the instance. The devel
- SN-CSA-d5s1: A new administrator asks why the documentation advises creating tables with the platform's application-buildin
- SN-CSA-d5s1: You are explaining to a developer why the dictionary is the place to change a field label for every user of a 
- SN-CSA-d5s1: A developer is about to rename a field on a heavily used platform table and asks how reversible that change wo
- SN-CSA-d5s1: You are asked how a list, a form, and the dictionary relate to one another in the platform's data model. The d
- SN-CSA-d5s1: An administrator reviews a change to a sys_ prefixed table before it goes to production and wants the document
- SN-CSA-d5s2: A manager asks how the platform decides who may sign in to the instance and what they may reach. A new joiner 
- SN-CSA-d5s2: A service desk lead wants every member of the network team to reach the same set of modules without managing t
- SN-CSA-d5s2: An administrator asks what the Type field on a group record is for, since all assignment groups look alike in 
- SN-CSA-d5s2: You create a new role for a customer and find that it grants access to nothing yet. The customer expects the r
- SN-CSA-d5s2: An auditor needs evidence that permissions in your instance have not been altered quietly. The audit covers th
- SN-CSA-d5s2: An administrator asks how base system roles differ from the other system roles in the access model. A new join
- SN-CSA-d5s2: A security reviewer asks what the platform's access control category is meant to verify on an instance. The re
- SN-CSA-d5s2: You want to reduce how long a valid anti-CSRF token stays usable after it is issued on your instance. The secu
- SN-CSA-d5s2: An administrator needs to let new joiners obtain their own accounts without building every record by hand. The
- SN-CSA-d5s2: An administrator must find out why a user can reach a module they should not have, and wants to follow the doc
- SN-CSA-d5s2: A consultant must be able to read the CMDB table but not change it, and the delivery group must read the incid
- SN-CSA-d5s3: You are explaining to a customer what happens to data during an import into the instance. The customer loads f
- SN-CSA-d5s3: A performance engineer explains why large imports are faster than they used to be on the platform. The nightly
- SN-CSA-d5s3: An administrator is asked who benefits from the improved transformation behaviour in the instance. The custome
- SN-CSA-d5s3: A developer is building an ETL transform map and the tooling refuses the data source they selected. The source
- SN-CSA-d5s3: A consultant is asked what the guided setup in the ETL transform map assistant actually does for the person bu
- SN-CSA-d5s3: A data steward wants to know what a transform map contributes to an import, having seen the staging rows arriv
- SN-CSA-d5s3: You import ten thousand rows and then find that several were rejected instead of inserted into the target tabl
- SN-CSA-d5s3: A team loads reference data from an external source into a staging table every night. The reference data is ch
- SN-CSA-d5s3: A platform architect explains why staged imports are handled in blocks rather than one row at a time. The arch
- SN-CSA-d5s3: A team loads customer records from a spreadsheet every night and does not want duplicates. Which TWO parts of 
- SN-CSA-d5s4: A service owner asks what the CMDB is actually for in their estate, and the administrator answers in the terms
- SN-CSA-d5s4: An administrator examines a relationship between two configuration items in the CMDB and wants the documented 
- SN-CSA-d5s4: A customer wants the relationships in the CMDB to stay accurate without typing them all in by hand. The estate
- SN-CSA-d5s4: A team wants to know which CMDB features help them monitor data integrity and manage the life cycle of configu
- SN-CSA-d5s4: A product manager wants the CMDB to feed the applications that read it, and asks what data model ServiceNow pr
- SN-CSA-d5s4: An implementer asks what a CSDM product view gives them for the product they are about to configure. The imple
- SN-CSA-d5s4: An auditor asks where the health of the configuration estate is reviewed, having heard that CMDB Health is rea
- SN-CSA-d5s4: A reviewer reads that the CMDB holds details about assets and services and asks what those details are called 
- SN-CSA-d5s4: An estate manager wants a map of how the components of a service fit together, from a server up to the applica
- SN-CSA-d5s5: A security lead asks what a tool set on their instance is meant to achieve for the organisation. The customer'
- SN-CSA-d5s5: An administrator is asked how Security Center reaches customers and whether they need to install it themselves
- SN-CSA-d5s5: An administrator wants to prove that the instance grants and denies access according to a defined permission m
- SN-CSA-d5s5: A hardening review identifies a risky instance setting that should be turned off, such as allowing inbound ema
- SN-CSA-d5s5: An organisation wants a register of recommended security settings that it can filter and track against its own
- SN-CSA-d5s5: A service owner asks who is responsible for the security of a ServiceNow deployment in their company. The cust
- SN-CSA-d5s5: A compliance officer asks how the instance's security posture is presented for review and evidence. The office
- SN-CSA-d5s5: An administrator wants to know who on the instance holds elevated privileges, as part of a security review. Th
- SN-CSA-d5s5: A security manager wants findings turned into tracked remediation work rather than sitting in a report. The fi
- SN-CSA-d5s5: A platform owner asks whether the platform or the customer protects the permissions once the customer starts c
- SN-CSA-d5s5: An administrator wants to give the security team granular control over what the security tooling itself allows
- SN-CSA-d5s5: A security lead wants to see where the instance falls short of the platform's recommended controls, and to kno
- SN-CSA-d6s1: A developer wants a field to become mandatory as soon as another field is set to Escalated, and the team is ch
- SN-CSA-d6s1: A tester asks whether a UI policy still reacts to a field that the end user never sees on the task form. The f
- SN-CSA-d6s1: An administrator discovers that a UI policy has been configured against a search screen rather than a record f
- SN-CSA-d6s1: A platform owner wants a declarative form rule and a scripted equivalent to coexist so that the scripted one c
- SN-CSA-d6s1: An administrator is creating a classic business rule and needs to know where the rule is allowed to run. The r
- SN-CSA-d6s1: A developer asks which operations a classic business rule can react to in your instance. The rule sets a field
- SN-CSA-d6s1: Your team maintains a large estate of classic business rules and the platform owner asks where new automation 
- SN-CSA-d6s1: An administrator needs to place a rule in a private application scope rather than the global scope, and asks w
- SN-CSA-d6s1: A reviewer looks at a classic business rule and wants to confirm where it lives and whether it is active. The 
- SN-CSA-d6s1: A developer asks where in the interface a classic business rule is created, and what the entry point is called
- SN-CSA-d6s1: An architect compares the two classic automation mechanisms on an incident table and asks what actually execut
- SN-CSA-d6s1: A developer needs a server-side script that runs when a specific platform event fires, for example to act on a
- SN-CSA-d6s2: A change manager reviews an update set before promoting it and wants to know what the update set scan will act
- SN-CSA-d6s2: An administrator is preparing to promote a workflow change between instances and has read that workflows are h
- SN-CSA-d6s2: Your team has dozens of work-in-progress update sets before a clone and wants to preserve them in a sensible s
- SN-CSA-d6s2: You review an update set and notice that a record was changed after it was added. The record was edited again 
- SN-CSA-d6s2: A developer needs server-side logic that runs when a platform event fires, and the platform team wants a docum
- SN-CSA-d6s2: An automation designer needs custom logic inside a flow that the standard actions cannot cover. The business r
- SN-CSA-d6s2: A reviewer asks which roles may create a script action in the platform. The reviewer is checking the permissio
- SN-CSA-d6s2: A developer asks how a script action is wired to the platform in a customer's instance. The developer is setti
- SN-CSA-d6s2: A customer asks why the platform offers several ways of adding logic, and which of them runs on the server aga
- SN-CSA-d6s2: A developer writes a script step inside a flow and asks whether that logic runs in the user's browser. The flo
- SN-CSA-d6s2: A team wants to check configuration problems in the records it is about to promote between instances. The team
- SN-CSA-d6s2: A developer writes a script that runs on the server and stores its result on the record, and another that runs

## What to hand back

The JSON object, exactly as specified above, with 40 questions in
it. Nothing else except the two short lines of self-check at the end.
