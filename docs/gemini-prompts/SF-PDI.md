# SF-PDI — Salesforce Certified Platform Developer (was Platform Developer I)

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

- **Exam code:** SF-PDI
- **Course slug:** sf-pdi-salesforce-certified-platform-developer-i
- **Examining body:** Salesforce
- **The bank has 229 questions. The floor is 300, so it needs 71 more — this round should bring 40.**

## The published blueprint

Developer Fundamentals (27%)
Process Automation and Logic (28%)
User Interface (25%)
Testing, Debugging, and Deployment (20%)

## Where the facts come from

- certificationPage: https://trailhead.salesforce.com/credentials/platformdeveloperi
- examGuide: https://help.salesforce.com/s/articleView?id=005298965&language=en_US&type=1
- examTopics: https://trailhead.salesforce.com/content/learn/modules/platform-developer-i-certification-prep-fundamentals-and-database-modeling/pd1-1-get-started
- sampleQuestions: https://trailhead.salesforce.com/content/learn/trails/prepare-for-your-salesforce-platform-developer-i-credential
- legacySampleQuestions: https://developer.salesforce.com/resources2/certification-site/files/SGCertifiedPlatformDeveloperI.pdf

Write questions that fit the blueprint above. If a question needs a fact the blueprint
does not cover, it does not belong in this bank.

## The lessons, and where the questions go

Put every question into one of these lessons using its source key in "k". Spread the
questions across the lessons in proportion to how much of the syllabus each one covers,
and give every lesson at least one.

- SF-PDI-d1s1 — 1.1 Multitenant Architecture, MVC, and Design Frameworks   (domain: Domain 1: Developer Fundamentals (27%); 15 questions already)
- SF-PDI-d1s2 — 1.2 Declarative vs Programmatic Customization and Governor Limits   (domain: Domain 1: Developer Fundamentals (27%); 16 questions already)
- SF-PDI-d1s3 — 1.3 Data Model: Objects, Fields, Relationships, and External IDs   (domain: Domain 1: Developer Fundamentals (27%); 16 questions already)
- SF-PDI-d1s4 — 1.4 Agentforce for Developers: Use Cases and Limitations   (domain: Domain 1: Developer Fundamentals (27%); 15 questions already)
- SF-PDI-d2s1 — 2.1 Declarative Process Automation Features   (domain: Domain 2: Process Automation and Logic (28%); 12 questions already)
- SF-PDI-d2s2 — 2.2 Apex Variables, Constants, Methods, and Control Flow   (domain: Domain 2: Process Automation and Logic (28%); 12 questions already)
- SF-PDI-d2s3 — 2.3 SOQL, SOSL, and DML   (domain: Domain 2: Process Automation and Logic (28%); 13 questions already)
- SF-PDI-d2s4 — 2.4 Exceptions and Governor Limits in Apex   (domain: Domain 2: Process Automation and Logic (28%); 12 questions already)
- SF-PDI-d2s5 — 2.5 Apex Classes, Triggers, and Save Order of Execution   (domain: Domain 2: Process Automation and Logic (28%); 13 questions already)
- SF-PDI-d3s1 — 3.1 User Interface and Data Access Security Vulnerabilities   (domain: Domain 3: User Interface (25%); 14 questions already)
- SF-PDI-d3s2 — 3.2 Custom UI Components: Lightning Components, Flow, and Visualforce   (domain: Domain 3: User Interface (25%); 13 questions already)
- SF-PDI-d3s3 — 3.3 Lightning Web Component Framework: Benefits and Events   (domain: Domain 3: User Interface (25%); 15 questions already)
- SF-PDI-d3s4 — 3.4 Implementing Apex with Lightning Web Components, Flow, and Agentforce   (domain: Domain 3: User Interface (25%); 12 questions already)
- SF-PDI-d4s1 — 4.1 Testing Frameworks, Requirements, and Test Data   (domain: Domain 4: Testing, Debugging, and Deployment (20%); 13 questions already)
- SF-PDI-d4s2 — 4.2 Executing Tests and Debugging System Issues   (domain: Domain 4: Testing, Debugging, and Deployment (20%); 12 questions already)
- SF-PDI-d4s3 — 4.3 Deployment Environments, Requirements, and Process   (domain: Domain 4: Testing, Debugging, and Deployment (20%); 13 questions already)
- SF-PDI-d4s4 — 4.4 Salesforce DX, Salesforce CLI, and the Developer Console   (domain: Domain 4: Testing, Debugging, and Deployment (20%); 13 questions already)

## The questions already in the bank

Do not write these again. They are cut short so you can see the angle each one takes.

- SF-PDI-d1s1: You are new to the Salesforce platform and have to explain to a non-technical stakeholder how a customer's org
- SF-PDI-d1s1: Your team is mapping the Salesforce platform onto the Model-View-Controller pattern during an architecture rev
- SF-PDI-d1s1: A developer on your team has written a trigger that performs a SOQL query inside a loop over 200 records. Whic
- SF-PDI-d1s1: Your company needs to add reporting dashboards that were built by another vendor, and it must be done without 
- SF-PDI-d1s1: Before promoting a new Apex class from a sandbox to your production org, you want an isolated copy of producti
- SF-PDI-d1s1: A stakeholder asks why a custom field you added appears automatically in a sandbox after you deployed metadata
- SF-PDI-d1s1: Your team is designing the front end of a Lightning page and wants reusable, encapsulated UI that runs on the 
- SF-PDI-d1s1: Your team wants one reusable Lightning Web Component that shows a record's details and can be dropped into sev
- SF-PDI-d1s1: A platform engineer is reviewing how the Lightning Platform shares finite resources between thousands of custo
- SF-PDI-d1s1: Your team must show Account, Contact, and Opportunity data on one Lightning page, and the same data on a secon
- SF-PDI-d1s1: A developer claims that the shared Salesforce instance gives every org its own reserved CPU quota, so one org'
- SF-PDI-d1s1: You are choosing between a Lightning page built with Lightning Web Components and a Visualforce page for a new
- SF-PDI-d1s1: Your architecture group is documenting the platform for new joiners and wants to state the role of the Lightni
- SF-PDI-d1s1: A stakeholder asks how the platform's shared tenancy affects a developer writing Apex in one org. The stakehol
- SF-PDI-d1s1: Your team is documenting the objects that ship with every Salesforce org so that developers know what they can
- SF-PDI-d1s2: A business requirement asks for a field update and an email alert when a case is closed, with no calculation t
- SF-PDI-d1s2: Your team is writing a synchronous Apex transaction that performs 100 SOQL queries, 160 DML statements, and on
- SF-PDI-d1s2: You need to send an HTTP request to a payment provider from a trigger after updating a record. Which Apex feat
- SF-PDI-d1s2: A developer is planning to process roughly 500,000 records in a nightly job and wants each transaction to stay
- SF-PDI-d1s2: Your team has a requirement that can only be met by calling an external REST service and parsing its response 
- SF-PDI-d1s2: Your team is planning a nightly job that must start at 02:00 and then chain a second job after the first compl
- SF-PDI-d1s2: A reviewer tells you that the two automated approaches you are choosing between should be picked by asking one
- SF-PDI-d1s2: Your team must keep a derived number on a parent account that totals the value of its related child opportunit
- SF-PDI-d1s2: A governance review wants to know what happens to a synchronous Apex transaction that reaches its CPU time cei
- SF-PDI-d1s2: Your team is moving a legacy automation that used workflow rules into a new org, and the reviewer asks why the
- SF-PDI-d1s2: A developer needs to stop a user from saving a record when a numeric field falls outside an approved range, an
- SF-PDI-d1s2: Your team is running an asynchronous Apex job that keeps failing in production, and you need to see the status
- SF-PDI-d1s2: A reviewer points out that an Apex trigger on Account updates its parent records, which triggers the same trig
- SF-PDI-d1s2: Your team must compute a value from two other fields on the same record and show it on the record page, and th
- SF-PDI-d1s2: Your team is comparing an Apex transaction that runs on a schedule with one that runs in the background after 
- SF-PDI-d1s2: A requirement can be met by a roll-up summary field, or by Apex that queries the child records on every save. 
- SF-PDI-d1s3: A university wants to track every student enrolled on many courses, and each course can have many students, wi
- SF-PDI-d1s3: Your team is choosing between a lookup and a master-detail relationship for a child record that must always ha
- SF-PDI-d1s3: An integration team needs to load records every night and match them to existing Salesforce records using the 
- SF-PDI-d1s3: A support team wants the total value of all open cases on an account to appear on the account record, and they
- SF-PDI-d1s3: Your team is adding a field to an Opportunity that must show the account's billing city on every opportunity w
- SF-PDI-d1s3: A reporting requirement needs one contact for each customer, but some customers have several contacts and a fe
- SF-PDI-d1s3: Your team must import 50,000 records into a sandbox for performance testing, and the data has to be matched ag
- SF-PDI-d1s3: A data model review asks which Salesforce relationship type exists only on the User object and is used to buil
- SF-PDI-d1s3: Your team stores a training course with its code, duration, and instructor in a new custom object, and it must
- SF-PDI-d1s3: A developer asks how to stop two accounts from holding the same tax registration number. The registration numb
- SF-PDI-d1s3: A performance review of a nightly Apex job shows a query against Opportunity filtering only on a description f
- SF-PDI-d1s3: Your architect is reviewing a design where an invoice header must always have a customer, and the customer's i
- SF-PDI-d1s3: A developer reports that a SOQL query in a nightly batch returns far more records than the job can process, an
- SF-PDI-d1s3: Your team is adding a status field to Case that may only hold one of four fixed values, and business users wil
- SF-PDI-d1s3: A governance review asks you to confirm that deleting a parent record removes its dependent child records auto
- SF-PDI-d1s3: A nightly job loads records from a legacy system and has to match them to existing records by the legacy key. 
- SF-PDI-d1s4: Your team wants an AI agent to reuse a pricing calculation that already exists as an Apex class. The class is 
- SF-PDI-d1s4: A security reviewer asks which code an AI agent on the platform is able to invoke on a user's behalf. The revi
- SF-PDI-d1s4: Your team needs an agent to apply a refund policy that has financial consequences, and the business insists th
- SF-PDI-d1s4: A developer is choosing how a Lightning Web Component should let an agent act on the record the user is viewin
- SF-PDI-d1s4: Your team wants the agent's response to be typed and to return structured data that a component can bind to, r
- SF-PDI-d1s4: An architect is writing a rule for when a project should use an agent rather than a plain Apex trigger. The ru
- SF-PDI-d1s4: Your team is adding an agent to an org and needs to see which actions the agent may reason over before releasi
- SF-PDI-d1s4: A developer asks how an agent obtains the record identifier of the case the user is currently working in, so i
- SF-PDI-d1s4: Your team wants the developer experience improvements that Salesforce publishes for coding with AI assistance 
- SF-PDI-d1s4: A governance review asks what must be true before a developer turns on the generative AI assistance in their e
- SF-PDI-d1s4: Your team is planning an agent that can both answer a question and change the record it is answering about. Th
- SF-PDI-d1s4: A team lead is writing guidance for developers who will ship an agent to customers. The guidance is shared wit
- SF-PDI-d1s4: Your team wants the agent to reuse a service that already exists and is already covered by Apex tests, so that
- SF-PDI-d1s4: A release checklist for an agent feature asks which parts of the delivery are governed by the platform rather 
- SF-PDI-d1s4: A developer wants an agent to look up a customer's recent orders and raise a case, using their own Apex. Which
- SF-PDI-d2s1: Your team must create contracts automatically whenever a high-value opportunity reaches Closed Won. Which Flow
- SF-PDI-d2s1: A developer is assembling a flow and needs to hold a constant value that several elements will reference. The 
- SF-PDI-d2s1: Your architect is explaining Flow Builder to a colleague who has never used it. The colleague has written Apex
- SF-PDI-d2s1: A business rule requires a record to be locked while it waits for approval, so nobody can edit it in the meant
- SF-PDI-d2s1: Your team is comparing a record-triggered flow with a record-triggered Apex trigger for the same requirement. 
- SF-PDI-d2s1: A developer asks which flow type runs when a platform event message arrives in the org. The events are publish
- SF-PDI-d2s1: Your team must notify a seller that a submitted opportunity needs their attention, and a Flow element should s
- SF-PDI-d2s1: A governance review asks why the team should build new automation in Flow rather than extending the older work
- SF-PDI-d2s1: Your team has an automation requirement that involves complex calculations across several records, which the d
- SF-PDI-d2s1: A tester opens a screen flow and notices that the flow asks the user to pick one option from a stored set of v
- SF-PDI-d2s1: Your team must stop users saving a record when a required field is empty, and the rule has to apply to every w
- SF-PDI-d2s1: Your team is choosing between building a flow that reacts to record changes and one that runs on a schedule, a
- SF-PDI-d2s2: A developer writes a method that must not change the value of the account identifier once it has been assigned
- SF-PDI-d2s2: A developer stores account identifiers in a collection and needs to look one up directly by its identifier val
- SF-PDI-d2s2: Your team is porting Java code to Apex and the ported logic reads the first element of a list of accounts. The
- SF-PDI-d2s2: A developer needs to run a block of Apex once for each opportunity in a collection, and the block needs both t
- SF-PDI-d2s2: A reviewer explains that Apex treats identifiers and keywords without regard to letter case. The reviewer is a
- SF-PDI-d2s2: Your team needs a class method that can be called without an instance of the class, for example from a trigger
- SF-PDI-d2s2: Your team has a requirement that must run when a record is saved, and it needs a fixed value such as a default
- SF-PDI-d2s2: A developer wants to group values so that duplicates are removed automatically, because the same account ident
- SF-PDI-d2s2: A developer is writing a method that must branch on whether an opportunity is closed won, and the two branches
- SF-PDI-d2s2: Your team is reviewing code that reads a value from a map without first checking whether the key is present. T
- SF-PDI-d2s2: A developer needs to expose a calculation to a Lightning Web Component and to a flow action, and it must run w
- SF-PDI-d2s2: Your team wants to add behaviour to an existing service without copying its code, so that the original keeps w
- SF-PDI-d2s3: A developer needs to retrieve the account name and the related opportunity amounts for one account, and to tot
- SF-PDI-d2s3: A developer builds a query whose filter value comes from a user-entered account name, and a security reviewer 
- SF-PDI-d2s3: A requirement is to search for a term across accounts, contacts, and leads at once, and to return the matching
- SF-PDI-d2s3: A nightly job must update a million opportunity records, and the team wants a failed record to be reported whi
- SF-PDI-d2s3: A developer needs to insert a record and, if it already exists, update it instead, matching on an external ide
- SF-PDI-d2s3: A developer needs the last 30 days of cases relative to today, and the requirement says the window must follow
- SF-PDI-d2s3: A developer runs a query that returns far more records than the transaction can process, and the query is exec
- SF-PDI-d2s3: Your team needs the five most recently created opportunities for one account, and the developer is unsure how 
- SF-PDI-d2s3: A developer needs to build a query at run time because the object and the filter vary by request. The request 
- SF-PDI-d2s3: Your team must delete records that were restored by mistake, and the platform offers a specific DML operation 
- SF-PDI-d2s3: A developer wants to read the fields of a related account while querying opportunities, without issuing a seco
- SF-PDI-d2s3: A search requirement looks for a term in the name and email fields of both contacts and leads. The search box 
- SF-PDI-d2s3: A developer must find contacts by part of an address held in an email field, and then update the accounts they
- SF-PDI-d2s4: A service method performs three steps, and the middle step may fail while the first step should stay committed
- SF-PDI-d2s4: A developer needs to know how many SOQL queries the current transaction has used so far, in order to decide wh
- SF-PDI-d2s4: A trigger performs DML on records in a batch of 200, and a reviewer wants one DML statement for the batch inst
- SF-PDI-d2s4: Your team wants its own exception type so that callers can distinguish a business rule failure from other erro
- SF-PDI-d2s4: A nightly job processes records one batch at a time and a single batch fails because of a bad record. The job 
- SF-PDI-d2s4: A developer's class runs a query and then inserts records, and the insert fails because of a duplicate rule. T
- SF-PDI-d2s4: Your team is writing code that must tell a caller exactly which field caused a DML failure. The message is sho
- SF-PDI-d2s4: A governance review asks what happens to the caller's data when a limit is reached inside a trigger that runs 
- SF-PDI-d2s4: A developer writes a method that should run only when the code is executing inside a test, and skip its extra 
- SF-PDI-d2s4: A developer needs to reuse the same failure handling in several classes, so that the error message and the rec
- SF-PDI-d2s4: A reviewer notes that the nightly job performs 120 SOQL queries and 900 DML statements in a single transaction
- SF-PDI-d2s4: Your team is writing code that calls an external service and the call must not leave the database transaction 
- SF-PDI-d2s5: A trigger needs to know which records it is acting on and whether it runs before or after the database change.
- SF-PDI-d2s5: A developer must prevent a trigger from running its own logic a second time when it updates the same records a
- SF-PDI-d2s5: Your team needs a trigger that reacts to inserts and to deletes on the same object, and the developer wants a 
- SF-PDI-d2s5: A reviewer asks which step of the save order of execution runs before validation rules evaluate the record. Th
- SF-PDI-d2s5: A developer is working on an object that already has a trigger, and the requirement is to add logic without a 
- SF-PDI-d2s5: A bulk load inserts 200 accounts, and the trigger on Account performs a query for every record in the loop. Th
- SF-PDI-d2s5: Your team wants the same business logic shared by a trigger, a Lightning Web Component controller, and a sched
- SF-PDI-d2s5: A developer needs the previous values of the accounts in an update trigger so that it can compare old and new 
- SF-PDI-d2s5: A nightly batch processes a large volume and needs to send a summary email when it finishes, including the num
- SF-PDI-d2s5: Your team wants a trigger to look up related opportunities for the accounts it is handling, and it must be abl
- SF-PDI-d2s5: A developer asks which interface a class must implement so the platform can run it as a job on a schedule. The
- SF-PDI-d2s5: A reviewer notes that a trigger updates the parent account, and the parent update fires a second trigger that 
- SF-PDI-d2s5: A developer must fill a field before a record is saved and act on the new value after the save. Which TWO cont
- SF-PDI-d3s1: A developer renders a user supplied case comment inside a Visualforce page, and a security reviewer worries th
- SF-PDI-d3s1: Your team is reviewing an Apex class that inserts accounts on behalf of the running user, and the reviewer wan
- SF-PDI-d3s1: A security review finds an Apex class that queries and updates records on behalf of the current user, and the 
- SF-PDI-d3s1: A developer writes a SOQL query in a class that runs with the user's permissions, and a reviewer wants the que
- SF-PDI-d3s1: Your team must write records to the org on behalf of users who are not entitled to see the fields the records 
- SF-PDI-d3s1: A developer writes a class with a constructor that queries opportunities, and the class is instantiated by a t
- SF-PDI-d3s1: Your team is asked whether a user with read access on the Account object can always read the revenue field on 
- SF-PDI-d3s1: A governance review asks how a record's access is decided in an org where a private organisation-wide default 
- SF-PDI-d3s1: A test must prove that an Apex class only returns the records a restricted user is entitled to see, and the te
- SF-PDI-d3s1: Your team must assemble a query whose filter value comes from a text box on a Lightning page, and the security
- SF-PDI-d3s1: A user reports that a page action fails with an error indicating they do not have access to the records it tri
- SF-PDI-d3s1: Your team is writing an Apex class for a managed package that customers install with different permission sets
- SF-PDI-d3s1: A reviewer asks why the code that renders a case list on a Lightning page must not rely on the record permissi
- SF-PDI-d3s1: A reviewer finds code that builds a SOQL query by joining a value that came from the user. Which TWO changes c
- SF-PDI-d3s2: A customer still relies on a Visualforce page that was built years ago, and the business wants to surface it i
- SF-PDI-d3s2: A Visualforce page needs to read and update the record the user is working on, and the team wants the platform
- SF-PDI-d3s2: Your team is putting a Lightning Web Component on a Lightning page and needs the component to read a record th
- SF-PDI-d3s2: A Lightning Web Component must be told which record to display, and the page that hosts it already holds that 
- SF-PDI-d3s2: Your team wants the standard record layout and the standard save behaviour for a Lightning record form, and it
- SF-PDI-d3s2: A developer notices that a base component used on the page performs client-side validation before the user pre
- SF-PDI-d3s2: A business process collects an address, checks it, and then updates a record, and the process must be embedded
- SF-PDI-d3s2: A developer is checking whether the Lightning Component Framework follows the same model as the other major we
- SF-PDI-d3s2: A component needs to show a child's value to its parent, and the parent decides what to do with it. The child 
- SF-PDI-d3s2: A Lightning page hosts several components that are not related in the component tree, and the team wants them 
- SF-PDI-d3s2: A reviewer asks why a component should request only the fields it needs from the record UI API rather than ask
- SF-PDI-d3s2: A component renders a large list of records and the page becomes slow in orgs with a lot of data. The list com
- SF-PDI-d3s2: A team is choosing between Lightning Web Components and Visualforce for a new internal console and wants to kn
- SF-PDI-d3s3: A developer wants a component to keep a local value that is used in its template, and the value has to update 
- SF-PDI-d3s3: A developer needs a value that the component fetches from the platform, and the component should receive it au
- SF-PDI-d3s3: A page displays a list that the user can sort and filter, and the component already holds the records on the c
- SF-PDI-d3s3: A reviewer asks why a component that fetches a large result set should set a limit on the query it sends. The 
- SF-PDI-d3s3: Your team uses a third-party JavaScript library inside a Lightning Web Component, and a reviewer asks how the 
- SF-PDI-d3s3: A developer wants the framework to handle the creation, insertion into the page, rendering, and removal of a c
- SF-PDI-d3s3: A component needs to fetch data only after the user presses a button, and the developer wants the component to
- SF-PDI-d3s3: A component displays wired data, and after an Apex method saves a record the display still shows the old value
- SF-PDI-d3s3: A reviewer asks why a component should not request the richer record call that includes layout metadata when i
- SF-PDI-d3s3: Your team wants a component to show data that the user will probably never open, and Salesforce's guidance sug
- SF-PDI-d3s3: A developer is choosing where to put a child component on a parent page and wants the parent to react when the
- SF-PDI-d3s3: A page shows a component that is slow to appear because it fetches a large record set as soon as the user open
- SF-PDI-d3s3: A component must navigate the user to a record page after it saves a new case. The user expects to be able to 
- SF-PDI-d3s3: A developer reviews a component that renders a list of 200 accounts on a page where the user only ever looks a
- SF-PDI-d3s3: A component must show a record when the page loads and refresh it after a save, and a button must fetch a reco
- SF-PDI-d3s4: A Lightning Web Component needs data from the platform, and the developer has written an Apex class that retur
- SF-PDI-d3s4: A component calls an Apex method that only reads data and is bound declaratively with a wire adapter. The meth
- SF-PDI-d3s4: A component must save a record and then show the user a confirmation, and the developer wants to run the save 
- SF-PDI-d3s4: A developer wants a component to create a record with the standard record APIs rather than with a custom Apex 
- SF-PDI-d3s4: A flow has to run a piece of business logic that already exists in an Apex class, and the team does not want t
- SF-PDI-d3s4: The opposite direction also matters, because an Apex service has to start a flow and hand values into it. The 
- SF-PDI-d3s4: Your team has one piece of business logic that a Lightning Web Component, a flow, and an agent all need to run
- SF-PDI-d3s4: A reviewer asks whether the Apex behind a component should enforce the record access rules of the signed-in us
- SF-PDI-d3s4: A component must pass the identifier of the record the user is viewing to an Apex method, and the developer wa
- SF-PDI-d3s4: A developer wants an Apex method to return several values to a component, such as a total, a currency code, an
- SF-PDI-d3s4: An imperative Apex call from a component fails and the component shows a blank panel with no message for the u
- SF-PDI-d3s4: Your team wants an agent to be able to ask a question about a record and then update it, and the same Apex cla
- SF-PDI-d4s1: A developer is about to write the first test for a new Apex service and needs to place the test code so the pl
- SF-PDI-d4s1: A reviewer checks a new test method and finds that it takes a parameter and returns a value. The method was co
- SF-PDI-d4s1: A test class has five test methods that each need the same account record, and creating it in every method mak
- SF-PDI-d4s1: A test needs to assert that the new account was created with the expected name, and the reviewer wants the fai
- SF-PDI-d4s1: A release manager asks what has to be true before Apex code can be deployed to production, and the team wants 
- SF-PDI-d4s1: A test measures the governor limit usage of the code under test, and the developer notices that the limit is a
- SF-PDI-d4s1: A service class calls an external payment provider, and the test must run without reaching the network and wit
- SF-PDI-d4s1: A reviewer points out that one test method depends on records that another test method created. The class pass
- SF-PDI-d4s1: A team has a test utility class that builds account records for many test classes, and the reviewer confirms t
- SF-PDI-d4s1: A reviewer challenges a test that achieves high coverage but only ever exercises the successful path. The team
- SF-PDI-d4s1: A test must prove that a class respects the permissions of a user who can only read accounts. The class was wr
- SF-PDI-d4s1: A tester needs to verify that a trigger behaves correctly when two hundred records are processed at once, and 
- SF-PDI-d4s1: A developer has a trigger and a controller, and the coverage report shows sixty per cent. Which TWO steps do t
- SF-PDI-d4s2: A production error is hard to reproduce, and the support engineer needs to see what the platform did during th
- SF-PDI-d4s2: A developer needs to see the values of a variable at a particular line while a record page is open in the Deve
- SF-PDI-d4s2: A developer needs to run a short piece of Apex against the org to check a record value before writing a full c
- SF-PDI-d4s2: A nightly job keeps failing in production and the team needs to see whether the queued jobs completed. The fai
- SF-PDI-d4s2: A query on the Account object is slow in production, and the developer wants to compare its cost with an alter
- SF-PDI-d4s2: A developer adds a filter that ends with a leading wildcard, and the query plan shows the platform scanning th
- SF-PDI-d4s2: A nightly job is slower than expected, and the developer suspects that a query runs inside a loop. The job pro
- SF-PDI-d4s2: A support engineer needs the debug logs of a specific user's session from yesterday, and the log volume is lar
- SF-PDI-d4s2: A bug was reported against a request that ran yesterday, and the engineer has since fixed the code. The custom
- SF-PDI-d4s2: A developer wants to see only the detailed platform output for one transaction while leaving the org's general
- SF-PDI-d4s2: A team is diagnosing a slow page and finds that the component fetches the same records twice on the same inter
- SF-PDI-d4s2: A tester runs a subset of the tests in the Developer Console and the coverage figures do not match what the te
- SF-PDI-d4s3: Your team wants to check whether a set of metadata components would deploy cleanly into the target org before 
- SF-PDI-d4s3: A release manager asks which environments a release should move through before it reaches production users. Tw
- SF-PDI-d4s3: A developer needs to describe exactly which components a deployment should carry, so that the same set is depl
- SF-PDI-d4s3: A release is being prepared and the reviewer asks which tests the deployment will run against the components b
- SF-PDI-d4s3: A developer has to confirm that a new Apex class meets the platform's deployment requirement before the releas
- SF-PDI-d4s3: Your team releases changes through a sandbox and wants the promotion to production to be repeatable and review
- SF-PDI-d4s3: A release manager asks what the team must have written down before the production deployment window opens. The
- SF-PDI-d4s3: A deployment runs and the status shows that it completed with errors. The status screen lists the run but not 
- SF-PDI-d4s3: Your team needs an isolated org that mirrors the configuration of production but can be refreshed from it on a
- SF-PDI-d4s3: A team wants the deployment to run the org's local Apex tests before it applies anything to production. A fail
- SF-PDI-d4s3: A reviewer asks why a release should be rolled back when a check fails, and what the rollback plan must contai
- SF-PDI-d4s3: A developer must deploy a change to production while keeping the command sequence identical on every environme
- SF-PDI-d4s3: A release adds a new Apex class, a permission set and a Lightning page, and it has to reach production on Frid
- SF-PDI-d4s4: A developer is starting a new project and needs the Salesforce CLI to create the folder structure and configur
- SF-PDI-d4s4: A developer needs a clean org that matches the definition file in the project, so that a feature can be develo
- SF-PDI-d4s4: A developer reads a command reference and sees that some options take a value and others are simply switches. 
- SF-PDI-d4s4: A project contains local files that must never be sent to a target org, such as scratch org definitions and lo
- SF-PDI-d4s4: A reviewer asks how the CLI is structured, given a command that starts with the sf prefix and is followed by t
- SF-PDI-d4s4: A developer is running the org's Apex tests from the command line against a sandbox and wants the coverage rep
- SF-PDI-d4s4: A developer wants to work on a feature and then throw the org away when it is finished, so that no shared envi
- SF-PDI-d4s4: A developer wants to write a quick piece of Apex against the org and read the result without deploying anythin
- SF-PDI-d4s4: A developer's team shares the Developer Console through screen sharing, and the team wants a standard place wh
- SF-PDI-d4s4: A team wants to work on an existing project in a modern code editor with the Salesforce extensions installed, 
- SF-PDI-d4s4: A developer needs to see how a class is covered by the tests that ran, and the figure appears in a specific pl
- SF-PDI-d4s4: A reviewer's team has been creating change sets by hand and deploying them with clicks, and they want to move 
- SF-PDI-d4s4: A developer works from a local project folder and needs to send a change to a sandbox and then check it withou

## What to hand back

The JSON object, exactly as specified above, with 40 questions in
it. Nothing else except the two short lines of self-check at the end.
