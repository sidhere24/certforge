# SF-APPB — Salesforce Certified Platform App Builder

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

- **Exam code:** SF-APPB
- **Course slug:** sf-appb-salesforce-certified-platform-app-builder
- **Examining body:** Salesforce
- **The bank has 199 questions. The floor is 300, so it needs 101 more — this round should bring 40.**

## The published blueprint

Salesforce Fundamentals (18%)
Data Modeling and Management (20%)
Business Logic and Process Automation (32%)
User Interface (17%)
App Deployment (13%)

## Where the facts come from

- certificationPage: https://trailhead.salesforce.com/credentials/platformappbuilder
- examGuide: https://help.salesforce.com/s/articleView?id=005298964&language=en_US&type=1
- examTopics: https://trailhead.salesforce.com/content/learn/trails/prepare-for-your-salesforce-platform-app-builder-certification
- sampleQuestions: https://trailhead.salesforce.com/content/learn/modules/administrator-certification-prep-applications-activities-and-mobile/review-sales-and-marketing-applications

Write questions that fit the blueprint above. If a question needs a fact the blueprint
does not cover, it does not belong in this bank.

## The lessons, and where the questions go

Put every question into one of these lessons using its source key in "k". Spread the
questions across the lessons in proportion to how much of the syllabus each one covers,
and give every lesson at least one.

- SF-APPB-d1s1 — Platform architecture and declarative vs programmatic   (domain: Domain 1: Salesforce Fundamentals; 16 questions already)
- SF-APPB-d1s2 — License types, profiles, permission sets, and sharing   (domain: Domain 1: Salesforce Fundamentals; 17 questions already)
- SF-APPB-d1s3 — Reports and dashboards   (domain: Domain 1: Salesforce Fundamentals; 14 questions already)
- SF-APPB-d2s1 — Objects, fields, and relationship types   (domain: Domain 2: Data Modeling and Management; 15 questions already)
- SF-APPB-d2s2 — Schema Builder, field dependencies, and record types   (domain: Domain 2: Data Modeling and Management; 14 questions already)
- SF-APPB-d2s3 — Data import, export, and external objects   (domain: Domain 2: Data Modeling and Management; 13 questions already)
- SF-APPB-d3s1 — Formula fields, roll-up summaries, and validation rules   (domain: Domain 3: Business Logic and Process Automation; 17 questions already)
- SF-APPB-d3s2 — Flow Builder fundamentals and flow types   (domain: Domain 3: Business Logic and Process Automation; 17 questions already)
- SF-APPB-d3s3 — Approval processes and automation pitfalls   (domain: Domain 3: Business Logic and Process Automation; 17 questions already)
- SF-APPB-d4s1 — Lightning App Builder and page types   (domain: Domain 4: User Interface; 16 questions already)
- SF-APPB-d4s2 — Compact layouts, record types, App Manager, and mobile   (domain: Domain 4: User Interface; 16 questions already)
- SF-APPB-d5s1 — Sandboxes, packages, and deployment planning   (domain: Domain 5: App Deployment; 13 questions already)
- SF-APPB-d5s2 — Deployment tools and change sets   (domain: Domain 5: App Deployment; 14 questions already)

## The questions already in the bank

Do not write these again. They are cut short so you can see the angle each one takes.

- SF-APPB-d1s1: A Salesforce administrator explains the platform to a new analyst who joined the team this week. Which stateme
- SF-APPB-d1s1: A business sponsor asks why the finished customisation is described as metadata rather than as configuration o
- SF-APPB-d1s1: A service company wants a Lightning record page that draws a live map of every depot using a third-party mappi
- SF-APPB-d1s1: A business analyst asks the app builder to work out a commission tier for each rep from tenure, region and pro
- SF-APPB-d1s1: An operations manager wants a case to be routed to a queue of triage reps as soon as it is created, and the co
- SF-APPB-d1s1: A clinic is short-staffed and wants a scheduling, reminders and billing package from a vendor rather than buil
- SF-APPB-d1s1: A company installs a packaged application from AgentExchange and then tries to change the business logic behin
- SF-APPB-d1s1: A consultant is moving a set of custom objects, fields and flows that her agency built for one customer into t
- SF-APPB-d1s1: Before a packaged solution reaches production, the app builder plans to install it into a sandbox first. What 
- SF-APPB-d1s1: A finance director wants a dashboard that shows total pipeline value against the quarterly target, plus open o
- SF-APPB-d1s1: An app builder is asked whether a small consultancy should publish the configuration it built for a client as 
- SF-APPB-d1s1: A sponsor asks why the team cannot simply keep editing the customisation directly in the production org while 
- SF-APPB-d1s1: A support team wants the org to email a customer a knowledge article whenever a case of type Billing is closed
- SF-APPB-d1s1: A partner agency wins a contract to deliver a branded customer portal that its client will resell to many end 
- SF-APPB-d1s1: A retailer compares two routes to a returns portal: buying a published package, or building the capability its
- SF-APPB-d1s1: A manufacturer's operations team needs a printed pick list for each work order, generated by a button on the w
- SF-APPB-d1s2: A wholesaler wants three finance analysts to reach one custom Invoice object. The analysts already have a prof
- SF-APPB-d1s2: A hospital must keep the Salary field on its Employee records visible to payroll staff only, while every other
- SF-APPB-d1s2: A sales org wants each regional manager to see the opportunities owned by the reps who report to them, but the
- SF-APPB-d1s2: A logistics company creates a custom object for Shipments. After the object is created, its records are visibl
- SF-APPB-d1s2: An auditor must see every Account record in one country and nothing else in the org. The audit team's own user
- SF-APPB-d1s2: A clinic stores unopened case notes that only the clinical team may read, while reception staff need to see th
- SF-APPB-d1s2: A support organisation wants new web-originated cases to sit in a shared pool that any support rep can claim, 
- SF-APPB-d1s2: A non-profit adds a volunteer coordinator role to twelve users. The coordinator needs extra object access and 
- SF-APPB-d1s2: A university gives every student a Salesforce login for a portal project. The university does not want to buy 
- SF-APPB-d1s2: A project manager is given an extra permission set and, two weeks later, asked to remove it again from the use
- SF-APPB-d1s2: A manufacturer wants a sales rep to see the Account records the rep owns, and also the Accounts of the two col
- SF-APPB-d1s2: A reviewer asks why a new hire who has just been given a brand-new profile can already see every Lead in the o
- SF-APPB-d1s2: A service desk wants the cases that arrive from the website to be routed to the right support team by region a
- SF-APPB-d1s2: A clinic's patient records are owned by clinicians, and the front desk must see the appointment fields of thos
- SF-APPB-d1s2: A manufacturer's owner-based sharing rule on Project gives every project owner sight of the projects they own.
- SF-APPB-d1s2: A publisher has eight freelance editors who need temporary access to draft articles and nothing else in the ed
- SF-APPB-d1s2: An app builder must give one team access to a new custom object without changing what any other user in the or
- SF-APPB-d1s3: A finance manager wants one report that lists every expense by department, and a second report that shows tota
- SF-APPB-d1s3: A regional director wants her dashboard to show only her own region's pipeline, while the very same dashboard 
- SF-APPB-d1s3: An operations analyst is asked to build a report that shows open work orders together with the customer, the s
- SF-APPB-d1s3: A director wants a single page showing pipeline value against the quarterly target, a chart of value by stage,
- SF-APPB-d1s3: A charity's board must see a report of donations, but the staff who run the gift entry are not permitted to op
- SF-APPB-d1s3: A sales operations analyst is asked to build a report the whole company can run, and the report must be visibl
- SF-APPB-d1s3: A retailer wants a weekly sales report that always covers the seven days up to today, without anyone having to
- SF-APPB-d1s3: A manager opens a report and sees a grouped list of accounts with a total value column, then wants to drill in
- SF-APPB-d1s3: A hospital builds a report on cases. Some staff can run it while others see it greyed out in the shared report
- SF-APPB-d1s3: A user opens a shared dashboard every morning without ever choosing it from the menu first. Which dashboard be
- SF-APPB-d1s3: A hardware maker wants a report that lists every installed device at a customer site, together with the site a
- SF-APPB-d1s3: A support director wants the morning dashboard to show the number of open tickets, the oldest open ticket, and
- SF-APPB-d1s3: A business analyst wants to know whether a report can show the customer name on every invoice line, and is tol
- SF-APPB-d1s3: A user wants a report that lists every invoice with its amount, and another that adds the amounts up by custom
- SF-APPB-d2s1: A wholesaler wants to track maintenance visits to customer sites, and no standard object in the org holds that
- SF-APPB-d2s1: A clinic's appointment records must point at a patient, and the clinic also books walk-in visits that have no 
- SF-APPB-d2s1: A project manager asks what happens to the child records when a master-detail parent is deleted from the org, 
- SF-APPB-d2s1: An accountant wants the number of open invoices shown on each Customer record. The invoices are linked to cust
- SF-APPB-d2s1: A user opens an invoice record and finds the Customer name already on the page, and the invoice cannot have an
- SF-APPB-d2s1: A training company records which employee took which course: each employee takes many courses, and each course
- SF-APPB-d2s1: A charity wants each Employee record to point at the Employee record belonging to that person's manager, so th
- SF-APPB-d2s1: A builder is adding relationships to a new custom object and notices that the platform accepts a limited numbe
- SF-APPB-d2s1: A case manager reports that she can open a ticket but not the customer record that the ticket points at, even 
- SF-APPB-d2s1: A director wants a report of invoices that shows the customer's name and their country on every row, without a
- SF-APPB-d2s1: A manufacturer has a Job record that must always belong to exactly one Works Order, and the works order is del
- SF-APPB-d2s1: A clinic splits its Case object into two processes, one for clinical matters and one for administrative reques
- SF-APPB-d2s1: An energy company maps its sites to parent sites so that a roll-up of consumption can travel up the chain of a
- SF-APPB-d2s1: A publisher wants the customers of one account to see the invoices of that account, and the delivery team has 
- SF-APPB-d2s1: Invoice lines must belong to their invoice and roll their value up, while each line still points at a customer
- SF-APPB-d2s2: A builder has to add three fields to a new custom object, then relate that object to an existing custom object
- SF-APPB-d2s2: A logistics firm uses the same list of values for Shipment Status on three different objects, and that list ch
- SF-APPB-d2s2: A support team wants every new ticket to open with the Standard record type, but a different team wants their 
- SF-APPB-d2s2: A form asks a user to pick a Country and then a City, and the list of cities should show only the cities in th
- SF-APPB-d2s2: A builder tries to convert a text field that holds values such as 12A, 15C and 9B into a number field, and the
- SF-APPB-d2s2: A field holds several selections per record and the business now wants a single selection only. The builder co
- SF-APPB-d2s2: A risk analyst wants to change the type of a numeric field, and that field is referenced by a formula, a valid
- SF-APPB-d2s2: A seller creates an Opportunity from an Account whose record type is Customer, and the Opportunity opens with 
- SF-APPB-d2s2: A builder wants a custom object to carry record types, and the setup screen asks for a business process and a 
- SF-APPB-d2s2: A flow updates a Status field, and the business wants that flow blocked from setting a value that a user could
- SF-APPB-d2s2: A new record type has been created for the Opportunity object and appears in the setup list, but users still c
- SF-APPB-d2s2: A field on a Project must hold a number that is worked out from two other fields on the same record, and nobod
- SF-APPB-d2s2: A builder is asked to widen a number field into a currency field on an object that already holds a thousand re
- SF-APPB-d2s2: Support wants a case form that offers only laptop, phone and tablet as the device type, and only then asks for
- SF-APPB-d2s3: A cooperative has 180,000 member records to load from a spreadsheet into a new custom object, and the load has
- SF-APPB-d2s3: A support team loads contact records from a spreadsheet every week, and keeps creating a second copy of every 
- SF-APPB-d2s3: A finance analyst needs an extract of every Account record with its revenue for a board pack, and the file is 
- SF-APPB-d2s3: A university's student system stays in its own database and remains the source of record. The app builder want
- SF-APPB-d2s3: A partner needs the sales team to look up a customer in their own CRM from inside a Salesforce record, and to 
- SF-APPB-d2s3: An import file has 20,000 rows and the first 200 of them all fail with the same message about a required field
- SF-APPB-d2s3: A charity loads donor records and finds donors already in the org with matching names and postcodes. Which Sal
- SF-APPB-d2s3: A company imports into two different objects in one night, and the same source spreadsheet holds both customer
- SF-APPB-d2s3: A manufacturer marks a field on the Product object as an external ID and loads the product list nightly from a
- SF-APPB-d2s3: A publisher is moving 60,000 archived article records out of a production org and into a warehouse, and needs 
- SF-APPB-d2s3: An analyst wires up an external object for the supplier catalogue and finds the supplier names are visible on 
- SF-APPB-d2s3: A support team wants the invoice total in a Salesforce record to be checked against the customer's live balanc
- SF-APPB-d2s3: A business analyst wants to bring customer data from a partner's database into a scratch project object, then 
- SF-APPB-d3s1: An accountant wants the number of open invoices shown on each Account record, and the invoices are joined to a
- SF-APPB-d3s1: A builder wants a roll-up summary of the contract value on each Account record. Where does the roll-up summary
- SF-APPB-d3s1: A manager needs three things from an Order: the number of lines it has, the total of their values, and a figur
- SF-APPB-d3s1: A team wants a roll-up summary of type formula on the Order, and the formula would need the customer's region,
- SF-APPB-d3s1: A user opens an invoice that is a child of a master-detail link to a customer, and finds that the invoice reco
- SF-APPB-d3s1: A builder creates a formula field that multiplies the order quantity by the unit price, and a user asks where 
- SF-APPB-d3s1: A field labelled Days Since Order uses TODAY in its formula, and the team notices the number changes every day
- SF-APPB-d3s1: A builder wants a formula on the Order that shows the customer's tier, and the tier value is stored on the Acc
- SF-APPB-d3s1: A sales director wants the Contract records she owns to display the value of their related Orders on the contr
- SF-APPB-d3s1: A rep must not be able to save a Discounted Order whose discount percentage is above the limit set on their pr
- SF-APPB-d3s1: A partner loads Contact records through the API and notices that records which break the org's validation rule
- SF-APPB-d3s1: A validation rule blocks the finance team's own month-end corrections, but it must still stop the sales team f
- SF-APPB-d3s1: A developer asks when a validation rule runs in the sequence of things that happen when a record is saved, and
- SF-APPB-d3s1: A rule should stop a save when the End Date on a record is earlier than the Start Date, and both of those fiel
- SF-APPB-d3s1: A consultant is asked to tidy up the org's validation rules and finds several that the platform marks as requi
- SF-APPB-d3s1: A firm's sales reps occasionally save a discount above the permitted level, and a record-triggered flow checks
- SF-APPB-d3s1: A business wants the order total to show on the customer record, and wants a rule that stops an order line bei
- SF-APPB-d3s2: A user opens a guided form on a record to raise a credit note, and the form collects the reason and the amount
- SF-APPB-d3s2: A business rule says that the Description field on a Case must be normalised to upper case before the record i
- SF-APPB-d3s2: A finance team needs every customer's credit limit recalculated once every night, including the customers whos
- SF-APPB-d3s2: A developer has written an Apex class that needs to start a background process on a record, and the class is t
- SF-APPB-d3s2: A flow gathers every open Case into a list and then does the same three steps on each one of them. Which two e
- SF-APPB-d3s2: A developer builds a reusable flow that another flow calls, and the caller needs the calculated total back onc
- SF-APPB-d3s2: A flow has been saved several times from the builder, and the team is not sure which of those versions is the 
- SF-APPB-d3s2: A flow was built and tested in a sandbox and then deployed to production through a change set. What state does
- SF-APPB-d3s2: A flow that worked yesterday is no longer running, and the builder cannot find a logic error anywhere in it. W
- SF-APPB-d3s2: A builder wants to test a flow that sends a notification without changing any of the real records while the te
- SF-APPB-d3s2: A flow ran on a specific case and took the wrong branch, and the team wants to see exactly which elements the 
- SF-APPB-d3s2: A screen flow must be available to users from an app, a Lightning page and a community, and the builder wants 
- SF-APPB-d3s2: A user clicks a button on a record to run a flow that asks three questions and then saves the answers to the r
- SF-APPB-d3s2: A flow must wait three days after a case is closed before it runs a follow-up step on the same case. Which ele
- SF-APPB-d3s2: A flow must react to a platform event published by another system, and it has to run without a user starting i
- SF-APPB-d3s2: A business rule says a case must be routed to the team for its product line the moment it is saved, with no us
- SF-APPB-d3s2: A builder must update a parent record whenever a child record is saved, and must offer a guided form when a us
- SF-APPB-d3s3: A purchase order is approved, and a final action then sets a Status field that the submitting buyer has no per
- SF-APPB-d3s3: A compliance rule routes a large purchase to a named officer and a small purchase to a budget holder, and the 
- SF-APPB-d3s3: A business wants an approval built in Flow Builder, with one stage for the budget holder and a second stage fo
- SF-APPB-d3s3: An approver needs to see the approval waiting for them while they are on the record itself, and to act on it w
- SF-APPB-d3s3: A record-triggered flow updates the very record that started it, and the org's records keep changing the field
- SF-APPB-d3s3: A flow hard-codes the identifier of the record it works on, and the flow breaks the first time that record is 
- SF-APPB-d3s3: A business wants the org to stop an order being saved when the quantity on it is negative, and the rule must a
- SF-APPB-d3s3: An approval request has been submitted and the approver has not yet decided on it. The business wants the requ
- SF-APPB-d3s3: A flow has run successfully for months and the requirement behind it has now been retired from the business. W
- SF-APPB-d3s3: A flow fails on a single record with a message about the record being locked, and the builder's logic looks co
- SF-APPB-d3s3: A business wants the people who approve requests to be able to reassign a request that has landed on their des
- SF-APPB-d3s3: A business wants the approver to be able to change the Amount field on the request while they are reviewing it
- SF-APPB-d3s3: A team has a rule that a request may be sent to a named group of approvers rather than to one person, and a se
- SF-APPB-d3s3: A business is deciding between a classic approval process and an approval built in Flow Builder. Which conside
- SF-APPB-d3s3: A support team wants an assistant that sits inside Setup and can carry out configuration tasks on their behalf
- SF-APPB-d3s3: A builder is weighing two designs for the same requirement and asks which one keeps the flow's logic in one pl
- SF-APPB-d3s3: A manager must approve any discount above twenty per cent, and the request must stay with them until they act.
- SF-APPB-d4s1: A depot team wants a tab inside their existing app that shows today's consignments and a filter for overdue on
- SF-APPB-d4s1: A builder has created a record page for the Consignment object and the team can see it in the App Builder list
- SF-APPB-d4s1: A team wants a record page to appear only on cases of type Escalation and to leave every other case on the sta
- SF-APPB-d4s1: A page built in a sandbox for a new Claims app is not visible to the business users in the production org. Wha
- SF-APPB-d4s1: A requirement asks for a live map of every service location on the record page, and no standard Lightning comp
- SF-APPB-d4s1: A sales team needs a record page that shows the Opportunity fields, but only the ones that matter for a Closed
- SF-APPB-d4s1: A record page needs to show the list of related pallets for a consignment, and the list differs depending on w
- SF-APPB-d4s1: A builder wants the address, the delivery window and the customer contact on the highlights panel of a consign
- SF-APPB-d4s1: A user wants a page in the Accounts app that lists the accounts they own and lets them filter that list, built
- SF-APPB-d4s1: A team needs two different app pages inside the same app, one for inbound deliveries and one for collections, 
- SF-APPB-d4s1: A manager wants a standard Lightning component, such as the one that shows accounts on a map, placed on a cust
- SF-APPB-d4s1: A business wants a component on the record page that only appears when the record's Stage field says Escalated
- SF-APPB-d4s1: A record page for a Job record needs the standard tabs for related objects, so the user can jump from the job 
- SF-APPB-d4s1: A business wants a Visualforce page embedded inside a Lightning record page, and the App Builder component lis
- SF-APPB-d4s1: A retailer builds a record page for the Product object and wants the product's image, its price and a chart of
- SF-APPB-d4s1: A builder wants a working tab on the Account record and a page that sits in the app navigation beside the stan
- SF-APPB-d4s2: A field consultant opens a consignment on a phone and sees the delivery address, the delivery window and the c
- SF-APPB-d4s2: A user picks a customer in a lookup dialog on a new case and sees only the customer name, the account number a
- SF-APPB-d4s2: A contact centre agent wants a New Task action that appears on the Account record and starts with the account'
- SF-APPB-d4s2: A business wants a Create New Invoice action that opens a form with the customer, the amount and the payment t
- SF-APPB-d4s2: A manufacturer wants a clickable label on the Equipment record that opens its maintenance history in a web pag
- SF-APPB-d4s2: A team needs the same external web address available from a button on a page and from a link used in a list vi
- SF-APPB-d4s2: A business has a Logistics app with tabs for Deliveries, Routes and Vehicles, and it wants a fifth tab added w
- SF-APPB-d4s2: A field engineer on a phone taps a consignment record and opens the Log a Call action from it. Where does that
- SF-APPB-d4s2: A business wants a field on a custom object to be visible on the phone, and it does not appear on any mobile r
- SF-APPB-d4s2: A depot manager opens the Salesforce mobile app and wants to land on a list of today's deliveries rather than 
- SF-APPB-d4s2: A business wants a quick action that can be launched from anywhere in the app, such as a New Contact button on
- SF-APPB-d4s2: A housing provider needs two different sets of details on a tenancy record, one for the tenant and one for the
- SF-APPB-d4s2: A business builds a Home page for the org and a separate App page for the Operations app, and then adds the Op
- SF-APPB-d4s2: A company gives its mobile engineers a Salesforce app with only the tabs they need, and it does not want the s
- SF-APPB-d4s2: A field service company wants the record's key details to be visible in the highlights panel and wants the sam
- SF-APPB-d4s2: Reps work from a phone and complain that the record page is slow and shows fields they never use. Which TWO ch
- SF-APPB-d5s1: A customer services team must reproduce a data problem reported by a customer, including the real records that
- SF-APPB-d5s1: A developer has built a small feature in a sandbox and wants the environment to match production again, with n
- SF-APPB-d5s1: A team has a feature working in a sandbox, and a colleague in production adds a new field to the same object a
- SF-APPB-d5s1: A software firm publishes its field service product to customers, each customer installing it under the firm's
- SF-APPB-d5s1: A consultant wants to move a set of objects, fields and flows she built for one customer into that customer's 
- SF-APPB-d5s1: A distributor's release adds a custom object, three fields on it, a validation rule that uses one of the field
- SF-APPB-d5s1: A business wants 400 records loaded into a new custom object before go-live, and the object and its fields hav
- SF-APPB-d5s1: A company is consolidating five years of history for its sales team to see, and it wants a full copy of produc
- SF-APPB-d5s1: A team is choosing an environment for a fortnight-long integration test that needs a realistic org with the pr
- SF-APPB-d5s1: A publisher's managed package names its objects with a prefix, and a customer's report breaks after an upgrade
- SF-APPB-d5s1: A customer has an app installed from a managed package and wants a small change to one of its fields, and the 
- SF-APPB-d5s1: A company wants to maintain its own internal app in version control, release it to its own developers, and lat
- SF-APPB-d5s1: A team is choosing between a Full sandbox and a scratch org for a piece of work that has to run against real c
- SF-APPB-d5s2: A release moves a new object, three fields, a validation rule and a page layout from a sandbox into production
- SF-APPB-d5s2: A builder is deploying a change set from a sandbox to production for the first time and the send does not work
- SF-APPB-d5s2: A team has a change set ready in production and the release window has opened for the evening. What should the
- SF-APPB-d5s2: A change set deployment fails on one component, and the release manager asks what state the production org is 
- SF-APPB-d5s2: A flow was deployed to production through a change set and the automation does not run, although the very same
- SF-APPB-d5s2: A team adds a field to a change set and the platform lists several other components that depend on it. What sh
- SF-APPB-d5s2: A release manager wants a deployment that is repeatable across four environments and that can be reviewed befo
- SF-APPB-d5s2: A business wants a deployment pipeline that its own business users can set up and run without learning the com
- SF-APPB-d5s2: A builder wants to know which orgs a change set can be sent to, and the source and the target turn out to belo
- SF-APPB-d5s2: A team has just validated a change set successfully, and the release window opens tomorrow. Which deployment a
- SF-APPB-d5s2: A team wants to remove a custom field that the business no longer needs, and an ordinary change set does not a
- SF-APPB-d5s2: A company is moving its configuration to a new org and wants each release to be scripted from a manifest in ve
- SF-APPB-d5s2: A change set has been deployed successfully and the business asks whether the 200 records they loaded separate
- SF-APPB-d5s2: A team must get a metadata change from a sandbox to production and wants it checked before it lands. Which TWO

## What to hand back

The JSON object, exactly as specified above, with 40 questions in
it. Nothing else except the two short lines of self-check at the end.
