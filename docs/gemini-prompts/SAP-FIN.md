# SAP-FIN — Financial Accounting in SAP S/4HANA (C_FI)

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

- **Exam code:** SAP-FIN
- **Course slug:** sap-fin-sap-s4hana-financial-accounting
- **Examining body:** SAP
- **The bank has 200 questions. The floor is 300, so it needs 100 more — this round should bring 40.**

## The published blueprint

Create a new Document Type (11-20%)
Accounts Payable (21-30%)
Perform Value Adjustments for Overdue Receivables (≤10%)
Accounts Receivable (≤10%)
Create a House Bank, Configure and Execute the Payment Run (≤10%)
Perform Customizing, Acquisition, and Depreciation Postings (≤10%)
Asset Accounting (≤10%)
Establish a new Company Code (≤10%)
General Ledger (≤10%)

## Where the facts come from

- examGuide: https://learning.sap.com/certifications/sap-certified-associate-sap-s-4hana-for-financial-accounting
- examTopics: null
- sampleQuestions: null

Write questions that fit the blueprint above. If a question needs a fact the blueprint
does not cover, it does not belong in this bank.

## The lessons, and where the questions go

Put every question into one of these lessons using its source key in "k". Spread the
questions across the lessons in proportion to how much of the syllabus each one covers,
and give every lesson at least one.

- SAP-FIN-d1s1 — 1.1 Document types, number ranges and document header control   (domain: Create a new Document Type (11-20%); 12 questions already)
- SAP-FIN-d1s2 — 1.2 Posting keys, line-item field status and document reversal   (domain: Create a new Document Type (11-20%); 12 questions already)
- SAP-FIN-d2s1 — 2.1 Vendor master data, reconciliation accounts and payment terms   (domain: Accounts Payable (21-30%); 12 questions already)
- SAP-FIN-d2s2 — 2.2 Posting vendor invoices, document parking and clearing with tolerances   (domain: Accounts Payable (21-30%); 12 questions already)
- SAP-FIN-d2s3 — 2.3 Automatic payment program: proposal, bank selection and payment media   (domain: Accounts Payable (21-30%); 12 questions already)
- SAP-FIN-d3s1 — 3.1 Individual and flat-rate value adjustments for overdue receivables   (domain: Perform Value Adjustments for Overdue Receivables (≤10%); 12 questions already)
- SAP-FIN-d4s1 — 4.1 Customer master data, billing documents and credit management   (domain: Accounts Receivable (≤10%); 12 questions already)
- SAP-FIN-d4s2 — 4.2 Dunning program, dunning procedures and correspondence   (domain: Accounts Receivable (≤10%); 12 questions already)
- SAP-FIN-d5s1 — 5.1 House banks, bank accounts and the bank reconciliation account   (domain: Create a House Bank, Configure and Execute the Payment Run (≤10%); 11 questions already)
- SAP-FIN-d5s2 — 5.2 Configuring and executing the payment run   (domain: Create a House Bank, Configure and Execute the Payment Run (≤10%); 12 questions already)
- SAP-FIN-d6s1 — 6.1 Asset accounting customizing: chart of depreciation, asset classes and depreciation areas   (domain: Perform Customizing, Acquisition, and Depreciation Postings (≤10%); 11 questions already)
- SAP-FIN-d6s2 — 6.2 Acquisition, depreciation and retirement postings   (domain: Perform Customizing, Acquisition, and Depreciation Postings (≤10%); 12 questions already)
- SAP-FIN-d7s1 — 7.1 Asset master data, asset types and time dependent data   (domain: Asset Accounting (≤10%); 12 questions already)
- SAP-FIN-d7s2 — 7.2 Periodic asset processing, reporting and legacy data transfer   (domain: Asset Accounting (≤10%); 12 questions already)
- SAP-FIN-d8s1 — 8.1 Creating a company code and its organizational structure   (domain: Establish a new Company Code (≤10%); 11 questions already)
- SAP-FIN-d9s1 — 9.1 G/L master data, charts of accounts and ledgers   (domain: General Ledger (≤10%); 11 questions already)
- SAP-FIN-d9s2 — 9.2 Period and year end close, financial statements and the closing cockpit   (domain: General Ledger (≤10%); 12 questions already)

## The questions already in the bank

Do not write these again. They are cut short so you can see the angle each one takes.

- SAP-FIN-d1s1: Your company is adding a supplier invoice document type for a newly acquired entity, and the document numbers 
- SAP-FIN-d1s1: You are configuring a document type for a new company code and want to allow postings to vendor and G/L accoun
- SAP-FIN-d1s1: Your team is auditing a new system and wants to confirm where SAP stores the document types that control posti
- SAP-FIN-d1s1: Your company keeps its statutory books in a non-leading ledger and needs a separate document number series the
- SAP-FIN-d1s1: You are asked to prepare a company code for sample documents and recurring entry documents, and SAP requires s
- SAP-FIN-d1s1: A colleague claims that every document type should be assigned a number range in the range 01 to 90 in transac
- SAP-FIN-d1s1: Your company posts customer invoices in the leading ledger and also books adjustments in a non-leading ledger,
- SAP-FIN-d1s1: You are asked how the number range for accounting documents is administered in a new S/4HANA system, and a col
- SAP-FIN-d1s1: Your project plan has a task called create a new document type, and the reviewer wants to know what makes a do
- SAP-FIN-d1s1: You notice that two document types in the same company code issue numbers from the same interval, and the audi
- SAP-FIN-d1s1: A new document type is needed for manual journal entries that must not be reversed automatically, and the cons
- SAP-FIN-d1s1: Your rollout plan has two work packages, one for a customer invoice type and one for a supplier invoice type, 
- SAP-FIN-d1s2: Your project needs line items on a new document type to be posted to customer accounts only as credits. Which 
- SAP-FIN-d1s2: An auditor asks how SAP makes sure a journal entry is complete before it reaches the ledger, and which configu
- SAP-FIN-d1s2: A customer has paid an invoice by mistake and the finance team wants the original document to stay visible wit
- SAP-FIN-d1s2: A tester reverses a supplier invoice that was posted with the new document type and finds the reversal in a di
- SAP-FIN-d1s2: The finance lead wants one posting key for customer credits that also permits a general ledger offset, and ask
- SAP-FIN-d1s2: Your team is writing a design note that explains which fields of a financial document live in the header and w
- SAP-FIN-d1s2: An implementer asks how the system decides which account types a line item on a customer invoice may use, and 
- SAP-FIN-d1s2: Your company wants journal entries to be created only by users who hold a specific authorization, and the new 
- SAP-FIN-d1s2: A posting is rejected because the user is not authorized to post in the period that the posting date falls int
- SAP-FIN-d1s2: The tester reports that a line item on the new document type will not accept the account number, and the team 
- SAP-FIN-d1s2: Your company is rolling out a new document type and the business wants the header to require a reference so th
- SAP-FIN-d1s2: During a retrospective project the tester finds a document type that was created without the reversal referenc
- SAP-FIN-d2s1: You are setting up a new supplier in the business partner master and the finance lead asks which company code 
- SAP-FIN-d2s1: A document splitting rule for a vendor invoice requires the vendor special general ledger item category, and t
- SAP-FIN-d2s1: Your team has to model a partner that is both a customer and a supplier, and the architect asks how SAP suppor
- SAP-FIN-d2s1: Your company buys on terms of 2 % discount within 10 days and net within 30 days, and the buyer asks which fie
- SAP-FIN-d2s1: A supplier offers a cash discount and the finance team wants the discount calculated on a defined base rather 
- SAP-FIN-d2s1: Your team reviews the vendor master and finds that several suppliers have no reconciliation account, so their 
- SAP-FIN-d2s1: A tester asks which object in the Financial Accounting customizing defines which fields a business partner rec
- SAP-FIN-d2s1: Your company records transactions in a group currency and reports in the local currency, and the architect ask
- SAP-FIN-d2s1: A new legal entity needs its own set of general ledger accounts that follow a local regulation, while the grou
- SAP-FIN-d2s1: Your project plan calls for the general ledger accounts of a new company code to be entered one by one and the
- SAP-FIN-d2s1: The tester asks how a vendor invoice gets the document number it needs when the vendor master record holds no 
- SAP-FIN-d2s1: Your company runs a central purchasing function and the business wants the same supplier master maintained onc
- SAP-FIN-d2s2: Your finance team wants invoices reviewed before they reach the ledger, and the reviewer asks how a parked doc
- SAP-FIN-d2s2: A customer paid EUR 100 but sent EUR 99.50, and the system refuses to clear the open item automatically. Which
- SAP-FIN-d2s2: Your company grants small cash discounts and sometimes accepts a small payment difference, and the tester asks
- SAP-FIN-d2s2: A payment of EUR 100 arrives against an invoice of EUR 100.50, which is above the partner tolerance, and the a
- SAP-FIN-d2s2: Your supplier invoice is short by a small amount and the system should post the difference automatically, and 
- SAP-FIN-d2s2: The finance team asks which elements a posting key and a document type each contribute to a supplier invoice, 
- SAP-FIN-d2s2: A supplier invoice is posted and the business wants the reviewer to see that the vendor subledger and the gene
- SAP-FIN-d2s2: Your project needs the parking workflow to route an invoice to a reviewer who can release it, and the architec
- SAP-FIN-d2s2: Your company receives a bank statement showing a payment that does not match any open item, and the analyst as
- SAP-FIN-d2s2: The clearing run has produced a residual item after a partial payment, and the finance lead asks how the due d
- SAP-FIN-d2s2: Your company is configuring a tolerance group and the architect asks which additional settings the group carri
- SAP-FIN-d2s2: A customer account is set to receive one payment reminder only, while other customers receive a three level du
- SAP-FIN-d2s3: Your team runs the payment program and the treasury analyst asks what the system produces during the run befor
- SAP-FIN-d2s3: A developer asks which key fields SAP documents for the bank account selection that is used in a payment run o
- SAP-FIN-d2s3: Your company wants to pay a supplier by electronic transfer rather than by check, and the configurator asks wh
- SAP-FIN-d2s3: The payment run has finished and the treasury team expects the payment advice files for the banks to be produc
- SAP-FIN-d2s3: Your project plan includes configuring the payment medium formats, and the developer wants to know which activ
- SAP-FIN-d2s3: The payment proposal shows a supplier item that the treasury team does not want to pay this week. Which action
- SAP-FIN-d2s3: Your company collects customer payments by direct debit from the customers of the group and the architect asks
- SAP-FIN-d2s3: The payment run is scheduled weekly and the administrator wants it to run unattended, and asks which parameter
- SAP-FIN-d2s3: Your project is setting up a house bank for a new company code and the tester asks which account must exist be
- SAP-FIN-d2s3: The treasury lead wants the supplier payment files to be generated automatically as soon as the payment run ha
- SAP-FIN-d2s3: Your company is configuring payment methods and the architect wants to know at which level SAP maintains them 
- SAP-FIN-d2s3: A supplier has changed its bank account and the accounts payable clerk needs to update the destination of the 
- SAP-FIN-d3s1: At the period end close the controller wants a doubtful customer invoice written down, and the specialist asks
- SAP-FIN-d3s1: Your team posts an individual value adjustment of 1500 against a customer account that carries doubtful receiv
- SAP-FIN-d3s1: The controller wants the flat-rate adjustment to include the individual value adjustments that were already po
- SAP-FIN-d3s1: Your team configures the flat-rate value adjustment and the customer should be written down by 10 % once an in
- SAP-FIN-d3s1: The valuation program has produced a proposal for the overdue customer items and the controller wants to chang
- SAP-FIN-d3s1: Your project has a reporting requirement for the doubtful receivables, and the developer asks why the adjustme
- SAP-FIN-d3s1: The auditor asks which subledger records can be valued during the period-end closing, and the analyst is unsur
- SAP-FIN-d3s1: Your team wants to see where the customizing for the flat-rate value adjustment and the discount on long-term 
- SAP-FIN-d3s1: The finance lead asks how the flat-rate valuation is used after the closing run, and mentions regrouping the r
- SAP-FIN-d3s1: A reviewer checks a posting that wrote down a customer receivable and asks why the customer account still show
- SAP-FIN-d3s1: The controller asks for a written-down receivable to be visible in the reporting for the overdue period, and t
- SAP-FIN-d3s1: Your project is rolling out the flat-rate value adjustment and the tester wants to see the percentage applied 
- SAP-FIN-d4s1: A customer exceeds the credit limit and the order is blocked, and the analyst asks which organizational object
- SAP-FIN-d4s1: Your customer record holds the reconciliation account and the payment terms in the company code specific area,
- SAP-FIN-d4s1: A billing document is posted to a customer and the accountant asks which general ledger account receives the r
- SAP-FIN-d4s1: A customer posts an invoice and the finance team wants to know which date the system uses as the starting poin
- SAP-FIN-d4s1: Your project has to let a partner in the new entity be a customer and a supplier at the same time, and the bus
- SAP-FIN-d4s1: The controller asks which master data on the customer record drives the reminders a customer receives, and men
- SAP-FIN-d4s1: Your new company code needs a credit control area, and the tester asks which organizational unit the credit ch
- SAP-FIN-d4s1: The accounts receivable clerk wants to see only the open items of one customer of the new company code, and th
- SAP-FIN-d4s1: Your customer master record has a field that must not be completed for a customer but is mandatory for a vendo
- SAP-FIN-d4s1: The customer disputes an invoice and the finance team needs a written confirmation of the balance, and the clo
- SAP-FIN-d4s1: A customer balance has grown over the year and the auditor wants to know which value the receivables are repor
- SAP-FIN-d4s1: Your closing plan has to regroup the receivables and payables of two affiliated companies, and the architect a
- SAP-FIN-d4s2: Your dunning run is producing the wrong reminders, and the analyst asks which object decides how many days in 
- SAP-FIN-d4s2: A customer has a credit balance on one item and a debit balance on another, and the tester asks which item the
- SAP-FIN-d4s2: Your company sends dunning letters in two languages and wants a different text for each dunning level so that 
- SAP-FIN-d4s2: The dunning run is producing reminders for amounts that are too small to be worth chasing, and the consultant 
- SAP-FIN-d4s2: Your company charges a fee for the dunning letters, and the finance team wants the fee posted to a dedicated a
- SAP-FIN-d4s2: The dunning run has created a proposal and the analyst wants to hold back one customer before the notices are 
- SAP-FIN-d4s2: Your project wants the dunning program to pick up only the standard receivables, and the architect asks how th
- SAP-FIN-d4s2: The accounts receivable team wants to stop the reminders for one customer for a month while a payment plan is 
- SAP-FIN-d4s2: A business analyst wants a reminder letter to be produced automatically when a payment advice is received from
- SAP-FIN-d4s2: The dunning program decides which accounts to dun, and the business wants the dunning to start only after a gr
- SAP-FIN-d4s2: Your finance team wants a written statement of the customer balance before the year end audit, and the closing
- SAP-FIN-d4s2: A tester asks how the dunning program decides which of the dunning procedures that your company has configured
- SAP-FIN-d5s1: Your company has just opened a second bank account and the treasury analyst wants to use it for the outgoing p
- SAP-FIN-d5s1: The tester wants to attach the general ledger account to a house bank account and the account does not exist y
- SAP-FIN-d5s1: Your payment run has to pay from the correct bank for each payment method, and the developer asks which fields
- SAP-FIN-d5s1: Your project is moving to SAP S/4HANA Finance for cash management and the lead wants to know what has to happe
- SAP-FIN-d5s1: The migration team wants to use the automatic migration of the house bank accounts rather than the report, and
- SAP-FIN-d5s1: Your company operates two banks and the payment run pays some suppliers from one and some from the other. Whic
- SAP-FIN-d5s1: The cash manager reports that the balance of the bank account in the general ledger no longer matches the bank
- SAP-FIN-d5s1: The payment run has paid a supplier from the wrong house bank and the analyst asks which key made that selecti
- SAP-FIN-d5s1: Your company wants to reuse the historic cash data in the Cash Management apps after the migration, and the ad
- SAP-FIN-d5s1: Your company has a house bank in two currencies, and the treasurer wants the payment run to select the right a
- SAP-FIN-d5s1: The new company code will pay its suppliers from a bank account that the group shares, and the architect asks 
- SAP-FIN-d5s2: The treasury analyst wants to run the automatic outgoing payment for a single company code and one payment met
- SAP-FIN-d5s2: Your payment run has produced its files and the finance team wants to review the payments that were actually m
- SAP-FIN-d5s2: The bank expects the payment files in a specific format, and the administrator has to create that format befor
- SAP-FIN-d5s2: The payment run has to post the payment documents on a date that is offset from the run date, and the schedule
- SAP-FIN-d5s2: Your scheduler wants to see the items that would be paid without actually paying them, and the analyst asks wh
- SAP-FIN-d5s2: The business wants the payments that are due in one run to be grouped per house bank so that each bank receive
- SAP-FIN-d5s2: The payment advice has been produced for the run, and the business wants the format that SAP maintains for the
- SAP-FIN-d5s2: A duplicate payment file was produced for one run of the payment program, and the administrator wants to remov
- SAP-FIN-d5s2: The compliance team wants the payment proposal to be screened for suspicious activity before the money leaves,
- SAP-FIN-d5s2: Your company runs the payment program for more than one company code, and the scheduler asks what happens when
- SAP-FIN-d5s2: The payment run has been executed and the accounts payable clerk wants to confirm which vendor items were paid
- SAP-FIN-d5s2: The company wants to send the payment advice to the supplier by email as well as on the printed media, and the
- SAP-FIN-d6s1: You are setting up asset accounting for a new company code and the architect asks which organizational object 
- SAP-FIN-d6s1: Your project creates a new asset class and the tester wants to know which general ledger accounts the system w
- SAP-FIN-d6s1: The tester asks which fields of the asset master record the user has to complete for a particular asset class,
- SAP-FIN-d6s1: A statutory auditor needs the assets valued differently for the statutory accounts and for the group reporting
- SAP-FIN-d6s1: The project has to value an asset under two accounting principles at the same time, and the consultant asks wh
- SAP-FIN-d6s1: Your company acquires a vehicle and a building and needs different depreciation behaviour for each, and the co
- SAP-FIN-d6s1: The developer asks which SAP transaction is used to assign the calculation methods to a depreciation key, and 
- SAP-FIN-d6s1: The asset reporting has to line up with the financial statements of the new company code, and the architect as
- SAP-FIN-d6s1: The project needs assets under construction and low value assets to be handled differently from the main asset
- SAP-FIN-d6s1: The new asset class has to produce the same field layout as an existing one, and the administrator asks which 
- SAP-FIN-d6s1: Your company reports the assets of the new company code per segment, and the tester asks which organizational 
- SAP-FIN-d6s2: The controller asks where the depreciation run keeps its results before they are posted to the general ledger 
- SAP-FIN-d6s2: A new machine is booked directly in asset accounting without a purchase order, and the specialist wants to kno
- SAP-FIN-d6s2: The depreciation has to start in the middle of a month for one asset, and the analyst asks which data the syst
- SAP-FIN-d6s2: The company wants the depreciation of an asset to be allocated to a cost center that is entered in the asset m
- SAP-FIN-d6s2: A vehicle is sold and half of its value is written off in the middle of the year, and the accountant asks whic
- SAP-FIN-d6s2: The plant is built over two years and the spending is capitalised as it is made, and the controller wants it r
- SAP-FIN-d6s2: The project team wants to see every posting that was made to one asset of the new company code and the values 
- SAP-FIN-d6s2: An asset has been fully depreciated and the business wants the depreciation to continue for the statutory acco
- SAP-FIN-d6s2: The finance team has to see how the value of one asset developed over its whole life, and the closing consulta
- SAP-FIN-d6s2: Your company runs the depreciation for the statutory and for the group books at the same time on the same asse
- SAP-FIN-d6s2: The controller wants to write an asset down outside the regular depreciation at the year end close, and the sp
- SAP-FIN-d6s2: Your project has to transfer a vehicle from one company code of the group to another, and the analyst asks whi
- SAP-FIN-d7s1: Your company has changed the useful life of a fleet of vehicles, and the accountant asks how SAP keeps the ear
- SAP-FIN-d7s1: The tester asks which terms the time dependent valuation data of an asset record holds, and the consultant nam
- SAP-FIN-d7s1: Your new asset class should number its assets in a dedicated series that does not mix with the other classes, 
- SAP-FIN-d7s1: A maintenance team has 600 assets that all need the same cost center change after a reorganisation, and the co
- SAP-FIN-d7s1: The plant manager wants the asset record to show the equipment that it serves, and the developer asks which SA
- SAP-FIN-d7s1: The tester asks where the responsible cost center of an asset is stored, and the consultant mentions that the 
- SAP-FIN-d7s1: Your company has a policy that the asset number must come from the fixed asset accounting system rather than f
- SAP-FIN-d7s1: The analyst wants to see which depreciation areas a single asset of the group is valued in and which ledger ea
- SAP-FIN-d7s1: The tester asks which object the analyst uses to analyse the transactions that were posted to one asset of the
- SAP-FIN-d7s1: Your new asset class needs its own screen layout for the depreciation areas that differ from the standard one,
- SAP-FIN-d7s1: The finance team wants the standard depreciation of a group of assets to be allocated to the work breakdown st
- SAP-FIN-d7s1: Your project has to correct the useful life of an asset and the accounting rules require the effect on the ear
- SAP-FIN-d7s2: The year end closing team has to roll the asset values into the new fiscal year, and the consultant asks which
- SAP-FIN-d7s2: The treasurer wants to see what the depreciation of one asset will be over the coming periods before the run i
- SAP-FIN-d7s2: Your company is indexing the acquisition value of its assets with an interest and use index series to calculat
- SAP-FIN-d7s2: The project has to bring the assets of the acquired entity into the new system without losing the depreciation
- SAP-FIN-d7s2: The reporting team wants to run the standard asset reports with a saved sorting and totaling variant so that t
- SAP-FIN-d7s2: The project team asks which SAP topic explains how the analytical reporting on the asset data is built in S/4H
- SAP-FIN-d7s2: The group funds its assets with debt and the financial controller wants the assets to be reported net of the f
- SAP-FIN-d7s2: The tester asks which unit of the SAP asset accounting content covers the reporting of the value development o
- SAP-FIN-d7s2: The finance manager wants a report that lists the assets of the company code with their values and lets the an
- SAP-FIN-d7s2: The migrated company code has 4,000 assets that were capitalised over many years, and the project lead asks ho
- SAP-FIN-d7s2: The plant manager asks whether the interest and use index series that the group uses for the replacement value
- SAP-FIN-d7s2: Your closing checklist has an item for the year end closing in asset accounting of the new company code, and t
- SAP-FIN-d8s1: Your company opens a second company code for the new country and the consultant has to give it a chart of acco
- SAP-FIN-d8s1: The project has to choose the fiscal calendar for the new company code before the first posting, and the lead 
- SAP-FIN-d8s1: The tester wants the new company code to run on the standard calendar year without any further work, and the a
- SAP-FIN-d8s1: Your company runs a fiscal year that starts in July and the tester asks how many posting periods and how many 
- SAP-FIN-d8s1: The cost accounting lead asks which organizational unit the new company code has to be assigned to so that its
- SAP-FIN-d8s1: Your new company code has to report its results to the outside, and the group wants the external financial sta
- SAP-FIN-d8s1: The consultant has finished the company code and the reviewer wants to know which objects the new company code
- SAP-FIN-d8s1: Your company has 30 company codes and the finance manager wants to open the first posting period of the new ye
- SAP-FIN-d8s1: The new company code records its transactions in euro, and the analyst asks which object holds that currency f
- SAP-FIN-d8s1: The architect asks how the consultants should keep the many transaction variants of the implementation under c
- SAP-FIN-d8s1: Your new company code is complete and the acceptance test posts a journal entry, but the finance analyst wants
- SAP-FIN-d9s1: Your country requires a chart of accounts with accounts that meet the local legal reporting rules, and the arc
- SAP-FIN-d9s1: The tester wants to classify the general ledger accounts of the new company code so that document splitting ca
- SAP-FIN-d9s1: The finance developer wants to know which tables hold an accounting document in the Universal Journal, and the
- SAP-FIN-d9s1: Your project has to maintain the G/L account master records in a controlled way, and the consultant asks which
- SAP-FIN-d9s1: Your company has 400 accounts to maintain and the consultant wants to avoid entering them one at a time in the
- SAP-FIN-d9s1: The document splitting for your business transaction needs the mandatory item categories to be present, and th
- SAP-FIN-d9s1: Your reporting team needs the statutory and the group books to run in parallel, and the architect asks which o
- SAP-FIN-d9s1: The consultant is preparing the chart of accounts for a new entity and the developer asks which table holds th
- SAP-FIN-d9s1: Your company wants a profit center and a segment for the new company code before the go live, and the analyst 
- SAP-FIN-d9s1: The developer asks how the chart of accounts supports the company code specific data, and the architect mentio
- SAP-FIN-d9s1: The new chart of accounts has to reflect the changes the group makes to its accounts, and the architect asks h
- SAP-FIN-d9s2: The controller asks which closing activities belong to the technical, organizational and documentary group in 
- SAP-FIN-d9s2: Your company posts to a special period for the year end closing of the new company code, and the tester asks w
- SAP-FIN-d9s2: The reporting team wants the asset postings to appear on the same structure as the other financial statements,
- SAP-FIN-d9s2: The finance team has to accrue the costs of goods received but not invoiced, and the analyst asks which SAP ca
- SAP-FIN-d9s2: The group runs a parallel accounting and the closing consultant asks which postings have to be produced for a 
- SAP-FIN-d9s2: The closing manager wants one place to see the status of every step of the period close and the order in which
- SAP-FIN-d9s2: The year end close is running for the new company code and the analyst asks how the document types are carried
- SAP-FIN-d9s2: The tester asks which closing activities belong to the fixed and current assets unit of the closing procedure 
- SAP-FIN-d9s2: The general ledger balance carryforward has to be executed for the new company code at the year end, and the a
- SAP-FIN-d9s2: The tester wants to know which tools the SAP financial statements activity covers when the statements are prep
- SAP-FIN-d9s2: The group closes the books for two entities and wants the matching of the group accounts to be prepared, and t
- SAP-FIN-d9s2: The close team wants to understand why one posting to the new company code produced several line items, and th

## What to hand back

The JSON object, exactly as specified above, with 40 questions in
it. Nothing else except the two short lines of self-check at the end.
