# CT-DATASYS-PLUS — CompTIA DataSys+ (Database Administrator)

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

- **Exam code:** CT-DATASYS-PLUS
- **Course slug:** ct-datasys-plus
- **Examining body:** CompTIA
- **The bank has 205 questions. The floor is 300, so it needs 95 more — this round should bring 40.**

## The published blueprint

Database Fundamentals (19%)
Database Deployment (17%)
Database Management and Maintenance (18%)
Data and Database Security (19%)
Business Continuity (14%)
Data Integration (13%)

## Where the facts come from

- examGuide: https://www.comptia.org/en-us/certifications/datasys/v2/
- objectives: null
- sampleQuestions: null

Write questions that fit the blueprint above. If a question needs a fact the blueprint
does not cover, it does not belong in this bank.

## The lessons, and where the questions go

Put every question into one of these lessons using its source key in "k". Spread the
questions across the lessons in proportion to how much of the syllabus each one covers,
and give every lesson at least one.

- CT-DATASYS-PLUS-d1s1 — 1.1 Compare Database Types and Data Types   (domain: Domain 1: Database Fundamentals; 13 questions already)
- CT-DATASYS-PLUS-d1s2 — 1.2 Develop, Modify and Run SQL Code   (domain: Domain 1: Database Fundamentals; 12 questions already)
- CT-DATASYS-PLUS-d1s3 — 1.3 Stored Procedures, Functions and Views   (domain: Domain 1: Database Fundamentals; 12 questions already)
- CT-DATASYS-PLUS-d1s4 — 1.4 Scripting Methods and Programming Impact   (domain: Domain 1: Database Fundamentals; 12 questions already)
- CT-DATASYS-PLUS-d2s1 — 2.1 Planning, Requirements and System Design   (domain: Domain 2: Database Deployment; 12 questions already)
- CT-DATASYS-PLUS-d2s2 — 2.2 Design and Documentation Techniques   (domain: Domain 2: Database Deployment; 12 questions already)
- CT-DATASYS-PLUS-d2s3 — 2.3 Connectivity, Cloud Environments and Load Balancing   (domain: Domain 2: Database Deployment; 12 questions already)
- CT-DATASYS-PLUS-d3s1 — 3.1 Monitoring, Reporting and System Health   (domain: Domain 3: Database Management and Maintenance; 12 questions already)
- CT-DATASYS-PLUS-d3s2 — 3.2 Maintenance: Patching, Integrity Checks, Log Reviews and Tuning   (domain: Domain 3: Database Management and Maintenance; 12 questions already)
- CT-DATASYS-PLUS-d3s3 — 3.3 Data Management: Structures, Relationships, Indexing and Normalization   (domain: Domain 3: Database Management and Maintenance; 12 questions already)
- CT-DATASYS-PLUS-d4s1 — 4.1 Encryption, Key Management, Masking and Auditing   (domain: Domain 4: Data and Database Security; 12 questions already)
- CT-DATASYS-PLUS-d4s2 — 4.2 Governance, Retention, Privacy and Regulatory Standards   (domain: Domain 4: Data and Database Security; 12 questions already)
- CT-DATASYS-PLUS-d4s3 — 4.3 Authentication, Authorization, Identity and Zero Trust   (domain: Domain 4: Data and Database Security; 12 questions already)
- CT-DATASYS-PLUS-d5s1 — 5.1 Backup Strategies, Validation and Restoration   (domain: Domain 5: Business Continuity; 12 questions already)
- CT-DATASYS-PLUS-d5s2 — 5.2 Disaster Recovery, Failover and Fault Tolerance   (domain: Domain 5: Business Continuity; 12 questions already)
- CT-DATASYS-PLUS-d6s1 — 6.1 ETL/ELT, Data Sources and Connectivity Methods   (domain: Domain 6: Data Integration; 12 questions already)
- CT-DATASYS-PLUS-d6s2 — 6.2 Data Quality, Schema Mismatches, and AI in Integration   (domain: Domain 6: Data Integration; 12 questions already)

## The questions already in the bank

Do not write these again. They are cut short so you can see the angle each one takes.

- CT-DATASYS-PLUS-d1s1: A retail company caches rendered product pages, and each lookup must resolve by product identifier in a single
- CT-DATASYS-PLUS-d1s1: A retail company stores catalogs from hundreds of suppliers, and each supplier adds its own fields, so records
- CT-DATASYS-PLUS-d1s1: A finance team stores ledger entries in a table where every row has the same declared columns - entry_id, amou
- CT-DATASYS-PLUS-d1s1: Your team keeps a preferences column in the customer table. Each row holds a JSON document, and the fields ins
- CT-DATASYS-PLUS-d1s1: A support archive keeps customer emails, voice recordings and scanned receipts. No consistent schema is define
- CT-DATASYS-PLUS-d1s1: A finance company must place an order, decrement stock and write a ledger entry as one all-or-nothing unit, an
- CT-DATASYS-PLUS-d1s1: A search team wants the products most similar to a photo a customer uploads, and it already generates a numeri
- CT-DATASYS-PLUS-d1s1: A trading company keeps its live order book in an in-memory database so that reads do not touch disk. The engi
- CT-DATASYS-PLUS-d1s1: A mobile app stores each user profile as one record, and the application team needs to query on nested fields 
- CT-DATASYS-PLUS-d1s1: A supplier portal adds a new attribute to the records it receives every few weeks, and the release cycle canno
- CT-DATASYS-PLUS-d1s1: During a vendor objectives review session, a candidate is asked how CompTIA separates relational from non-rela
- CT-DATASYS-PLUS-d1s1: A health application records every appointment in its system of record but also serves a cached patient sessio
- CT-DATASYS-PLUS-d1s1: A notification service writes millions of small independent status records per minute, each written and read b
- CT-DATASYS-PLUS-d1s2: A support analyst must change every customer row whose phone prefix is 601 to 901, leaving all other columns i
- CT-DATASYS-PLUS-d1s2: A reporting query returns the same customer three times because that customer has three orders, and the report
- CT-DATASYS-PLUS-d1s2: A report must list every customer, including those who have never placed an order, alongside the order details
- CT-DATASYS-PLUS-d1s2: A reporting analyst wants to speed up a slow customer report by adding a database index, and asks which statem
- CT-DATASYS-PLUS-d1s2: A nightly job must load new rows from a staging table, update rows that already exist in the target table, and
- CT-DATASYS-PLUS-d1s2: A transfer moves money between two customer accounts and the write to the second account fails. The database m
- CT-DATASYS-PLUS-d1s2: A finance team runs a multi-statement transaction and then decides the figures are wrong before any other sess
- CT-DATASYS-PLUS-d1s2: A reconciliation report needs every order and every invoice, including the orders that were never invoiced and
- CT-DATASYS-PLUS-d1s2: A manager wants only the customers whose total order value exceeds 5000, and that total is calculated by summi
- CT-DATASYS-PLUS-d1s2: A schema has an orders table whose customer_id column must always reference a row that already exists in the c
- CT-DATASYS-PLUS-d1s2: Two analysts run conflicting transactions against the same customer table at the same time, and one of them se
- CT-DATASYS-PLUS-d1s2: A reporting team needs a new status column on an existing orders table, with a default value applied to the ro
- CT-DATASYS-PLUS-d1s3: A developer needs a reusable expression that calculates the discount for an order line, so that it can be used
- CT-DATASYS-PLUS-d1s3: A team wants a single named, parameterised object that the operations staff can run to close a billing period,
- CT-DATASYS-PLUS-d1s3: A report needs a reusable list of active customers showing only id, name and signup month, and the team wants 
- CT-DATASYS-PLUS-d1s3: A dashboard queries the same join of sales and product tables on every page refresh, and the reporting team wa
- CT-DATASYS-PLUS-d1s3: A support analyst updates a customer phone number through an existing view that selects from the base table, a
- CT-DATASYS-PLUS-d1s3: A reporting group must query customer contact details, but the business wants the underlying tables and the ot
- CT-DATASYS-PLUS-d1s3: A report needs the order total recalculated whenever a line item changes, and that calculation is used both in
- CT-DATASYS-PLUS-d1s3: A DBA drops a customer table that a live reporting view depends on, and the nightly job then fails to recreate
- CT-DATASYS-PLUS-d1s3: A nightly job must load a file, update three tables and write an audit record, then report the row counts back
- CT-DATASYS-PLUS-d1s3: A team keeps one copy of the monthly revenue query and needs it to run for any month that the user picks in th
- CT-DATASYS-PLUS-d1s3: A view joins five tables and wraps the join in a filter, and a dashboard that runs it across many pages each d
- CT-DATASYS-PLUS-d1s3: A DBA must create a new stored procedure that the application will call at runtime. Which statement category s
- CT-DATASYS-PLUS-d1s4: A .NET application team wants to work with database rows as strongly typed objects instead of writing SQL by h
- CT-DATASYS-PLUS-d1s4: A Java development team wants to map Java classes onto database tables so that object code can persist rows wi
- CT-DATASYS-PLUS-d1s4: A reporting script runs on a user's laptop, connects over the network and sends each query to the database for
- CT-DATASYS-PLUS-d1s4: A team runs 500 separate round trips from a client tool to apply a change across many rows in the database. Mo
- CT-DATASYS-PLUS-d1s4: A customer page shows 200 orders, and the ORM issues one query for the orders and then 200 more to load each o
- CT-DATASYS-PLUS-d1s4: A DBA wants to write a script that reads a CSV export, validates each row and loads it into a reporting table,
- CT-DATASYS-PLUS-d1s4: A Windows-based data team schedules a job that restarts a service, checks a replica's status and writes a log 
- CT-DATASYS-PLUS-d1s4: A report over 50 million rows runs for 40 minutes through the ORM's generated SQL, and the team believes the g
- CT-DATASYS-PLUS-d1s4: A developer hands over a new reporting query that has not yet been run against the production schema or a copy
- CT-DATASYS-PLUS-d1s4: A team using an ORM sees each page load issue dozens of separate queries, and the same parent and child record
- CT-DATASYS-PLUS-d1s4: A developer proposes running a large reporting join inside the OLTP engine during business hours. Which concer
- CT-DATASYS-PLUS-d1s4: A team wants a routine that runs inside the database engine and is available to every client that connects, ra
- CT-DATASYS-PLUS-d2s1: A retailer is starting a new customer database and the business has given a one-line description of the projec
- CT-DATASYS-PLUS-d2s1: A company must choose between running its database on virtual machines that it manages itself and using a mana
- CT-DATASYS-PLUS-d2s1: A design review asks how the customer database will handle a tenfold growth in rows over the next two years, a
- CT-DATASYS-PLUS-d2s1: A new database is about to go live and the design promised that it would handle ten times the current load. Wh
- CT-DATASYS-PLUS-d2s1: A team must confirm that the new booking system holds up when a promotions campaign drives traffic far above t
- CT-DATASYS-PLUS-d2s1: A developer has delivered the table definitions for the new orders system, and the DBA must confirm they match
- CT-DATASYS-PLUS-d2s1: A team applies schema changes straight to the live database every Friday night, so nobody can tell what change
- CT-DATASYS-PLUS-d2s1: The application has been pointed at the new database host after last weekend's cutover, and every connection i
- CT-DATASYS-PLUS-d2s1: A company wants a database that the provider patches and backs up, while the business still controls the schem
- CT-DATASYS-PLUS-d2s1: A deployment plan lists the phases as installing, configuring, provisioning and validating, and the team is ar
- CT-DATASYS-PLUS-d2s1: A company runs its transactional database on-premises and moves analytics to a cloud service, and the two must
- CT-DATASYS-PLUS-d2s1: A deployment plan must prove that the new database behaves the same as the legacy system it replaces, and the 
- CT-DATASYS-PLUS-d2s2: A new team joins a project and cannot tell what the customer_reference column in the billing table actually ho
- CT-DATASYS-PLUS-d2s2: A business analyst wants to confirm that each order belongs to exactly one customer while a customer can hold 
- CT-DATASYS-PLUS-d2s2: A DBA is asked to record the logical structure of the sales system, and the business changes how a discount is
- CT-DATASYS-PLUS-d2s2: The on-call engineer has to restore a corrupt database at three in the morning and has never done that task be
- CT-DATASYS-PLUS-d2s2: A company stores cardholder details, and an auditor asks how the team proves that the data is retained only fo
- CT-DATASYS-PLUS-d2s2: The team wants to record the stored procedures, views and functions that the application depends on, so that a
- CT-DATASYS-PLUS-d2s2: Two diagrams of the same customer database exist: one shows entities and business relationships, and the other
- CT-DATASYS-PLUS-d2s2: A reporting warehouse has a fact_sales table with more than one measure, and analysts keep arguing about what 
- CT-DATASYS-PLUS-d2s2: The team's schema documentation is edited by hand in a shared drive, and changes are lost when two people save
- CT-DATASYS-PLUS-d2s2: A new standard operating procedure for patching a database engine must be usable by somebody outside the team,
- CT-DATASYS-PLUS-d2s2: An auditor asks whether personal data is being collected for a purpose that has never been agreed, and the tea
- CT-DATASYS-PLUS-d2s2: After a cutover, the team finds that the only record of the old connection settings was a chat message from th
- CT-DATASYS-PLUS-d2s3: A busy application opens more database connections than the server was sized for, and users see timeouts while
- CT-DATASYS-PLUS-d2s3: A database server listens on a specific network port and the application connects to that port across the netw
- CT-DATASYS-PLUS-d2s3: An application opens and closes a new database connection for every single query it runs, and the server spend
- CT-DATASYS-PLUS-d2s3: Reporting queries are slowing down the transactional database, and the team already has a read replica in plac
- CT-DATASYS-PLUS-d2s3: A company keeps its database in a cloud service and must reach it from an on-premises network without exposing
- CT-DATASYS-PLUS-d2s3: The database runs in a cloud region on the other side of the world, and each query in a page of results takes 
- CT-DATASYS-PLUS-d2s3: A new database is deployed, but the application's configuration file still points at the old host that was dec
- CT-DATASYS-PLUS-d2s3: A company must keep its primary database on-premises and run a second copy in the cloud for failover, and the 
- CT-DATASYS-PLUS-d2s3: Two database servers sit behind one address, and the team wants clients to keep working when one server is tak
- CT-DATASYS-PLUS-d2s3: The database port is reachable from one subnet and refused from the application subnet, and the DBA suspects a
- CT-DATASYS-PLUS-d2s3: A hybrid estate has an on-premises database and a cloud reporting service, and the security team wants the dat
- CT-DATASYS-PLUS-d2s3: A managed database service is configured with a storage limit and a compute tier, and the design says the syst
- CT-DATASYS-PLUS-d3s1: A database administrator needs to know which signal to watch so that a problem is spotted before users report 
- CT-DATASYS-PLUS-d3s1: The DBA wants to be told automatically when the number of open connections reaches 90 percent of the server li
- CT-DATASYS-PLUS-d3s1: After an incident, the team must reconstruct the exact order of the statements that ran during the failure win
- CT-DATASYS-PLUS-d3s1: Users report that the application cannot log in, and the DBA sees a spike in the number of sessions waiting to
- CT-DATASYS-PLUS-d3s1: The monthly report to the board must show whether the database service met its availability target last month,
- CT-DATASYS-PLUS-d3s1: A report takes four times longer than it did last quarter, and the team needs to establish which part of the c
- CT-DATASYS-PLUS-d3s1: The DBA proposes turning on detailed statement logging on the busiest production engine so that more evidence 
- CT-DATASYS-PLUS-d3s1: Three alerts fire every afternoon and the on-call engineer has started ignoring all of them, and the service m
- CT-DATASYS-PLUS-d3s1: A database is reported as 90 percent busy, and the team cannot tell whether the problem is a slow query or a s
- CT-DATASYS-PLUS-d3s1: A weekly sales report takes three hours to run and locks a table that the order service needs. Which change ad
- CT-DATASYS-PLUS-d3s1: Before a high-traffic promotion weekend, the team wants a clear statement of the database's current condition 
- CT-DATASYS-PLUS-d3s1: A company runs its primary database on-premises and a reporting replica in the cloud, and the team must spot a
- CT-DATASYS-PLUS-d3s2: The vendor has released a security fix for the database engine, and the team must apply it during the agreed m
- CT-DATASYS-PLUS-d3s2: A team has three database servers, and the patch release notes state that the engine must be updated before th
- CT-DATASYS-PLUS-d3s2: A team applies a vendor patch straight to the production engine after reading the release notes, and a nightly
- CT-DATASYS-PLUS-d3s2: After a storage fault, the DBA must confirm that the pages still hold consistent rows and that the relationshi
- CT-DATASYS-PLUS-d3s2: An integrity check reports a problem on one table while the rest of the database checks out cleanly in the sam
- CT-DATASYS-PLUS-d3s2: A DBA reviews the transaction log every morning looking for entries that do not belong to the normal batch pat
- CT-DATASYS-PLUS-d3s2: A report that used to finish in four minutes now takes thirty, and the team suspects the recent change to the 
- CT-DATASYS-PLUS-d3s2: A query filters on two columns and then sorts the result, and it scans the whole table before returning a few 
- CT-DATASYS-PLUS-d3s2: A database has grown from 200 GB to 900 GB in two years, and the team must decide what to buy before the next 
- CT-DATASYS-PLUS-d3s2: An index rebuild on the largest table would hold locks that block the order service for the duration of the re
- CT-DATASYS-PLUS-d3s2: A team skipped index maintenance for a year because queries were fast at the time. Which maintenance process s
- CT-DATASYS-PLUS-d3s2: The DBA team performs the same monthly maintenance in a slightly different order every time, and the new joine
- CT-DATASYS-PLUS-d3s3: A table repeats the customer address on every order row, and a customer who moves leaves stale copies behind t
- CT-DATASYS-PLUS-d3s3: A table stores a comma-separated list of customer phone numbers in a single column, and the team needs to sear
- CT-DATASYS-PLUS-d3s3: A new table stores order lines and must link each one to a valid order, and the last batch inserted 40 lines t
- CT-DATASYS-PLUS-d3s3: One supplier can supply many products, and every product has exactly one supplier, but the current schema reco
- CT-DATASYS-PLUS-d3s3: The customer total is stored on the order row as well as being calculated from the order lines, and on some or
- CT-DATASYS-PLUS-d3s3: An order row stores the customer, the customer's city, and the city's country, so the country depends on the c
- CT-DATASYS-PLUS-d3s3: Reporting users need a list of customers with the number of orders each has, and the count has to be current e
- CT-DATASYS-PLUS-d3s3: Adding an index speeds up a slow report, and the same table is also written to constantly by the order service
- CT-DATASYS-PLUS-d3s3: A column must hold a customer's date of birth, and the team wants the database itself to reject a date that is
- CT-DATASYS-PLUS-d3s3: An order line is identified by the order it belongs to plus the line number within that order, and neither par
- CT-DATASYS-PLUS-d3s3: A bulk correction must update the account code on 500000 order rows, and the reporting snapshot must stay cons
- CT-DATASYS-PLUS-d3s3: A report on a 40 million row table was fast last year and is slow now, although the query itself has not chang
- CT-DATASYS-PLUS-d4s1: A security review asks the DBA to show that customer data is protected both while it travels over the network 
- CT-DATASYS-PLUS-d4s1: The database is encrypted, and the key that protects it has to be rotated on a schedule and kept separate from
- CT-DATASYS-PLUS-d4s1: A reviewer notes that the encryption key for the customer table is stored in a configuration table inside the 
- CT-DATASYS-PLUS-d4s1: Support staff need to reproduce a production issue in a test environment, and the policy forbids personal data
- CT-DATASYS-PLUS-d4s1: An investigator needs to know which user read a particular customer's record, and when that read happened. Whi
- CT-DATASYS-PLUS-d4s1: The auditor wants proof that the production data used to build the test environment was sanitised before it le
- CT-DATASYS-PLUS-d4s1: A company replicates its customer database into a cloud service, and the network between the two sites is a pr
- CT-DATASYS-PLUS-d4s1: A company's data classification policy says that records are labelled public, internal or confidential, and th
- CT-DATASYS-PLUS-d4s1: A record reaches the end of its retention period, and the business wants it removed in a way that it cannot be
- CT-DATASYS-PLUS-d4s1: A company stores card numbers in one table, and the requirement is that the data on disk is encrypted, includi
- CT-DATASYS-PLUS-d4s1: The policy says that the encryption key for the customer data must be replaced on a schedule, so that a key th
- CT-DATASYS-PLUS-d4s1: The audit trail on the customer database has grown to fill the storage allocated to it, and the team has to de
- CT-DATASYS-PLUS-d4s2: A company has a written policy that customer records are kept for a defined period and then removed, and the b
- CT-DATASYS-PLUS-d4s2: A customer asks for a copy of everything held about them, and the response must include the records that are d
- CT-DATASYS-PLUS-d4s2: A payment company holds both cardholder details and customer contact data, and the compliance team must apply 
- CT-DATASYS-PLUS-d4s2: A business rule says that card numbers must never be sent to a personal email address, and the team needs a co
- CT-DATASYS-PLUS-d4s2: The team has been asked to apply different access rules to different records, and the first step is deciding h
- CT-DATASYS-PLUS-d4s2: A company is asked what personal data it holds, where that data goes, and who has accessed it, and the answers
- CT-DATASYS-PLUS-d4s2: An assessor wants to see that the company followed the controls in its payment card standard, rather than simp
- CT-DATASYS-PLUS-d4s2: The orders table stores a full card number because the original design included it, and the business now wants
- CT-DATASYS-PLUS-d4s2: A company sells to customers in the European Economic Area and stores their details in a cloud service located
- CT-DATASYS-PLUS-d4s2: A customer asks what personal data the company holds about them, and the company must find every copy of it ac
- CT-DATASYS-PLUS-d4s2: A new feature would collect the browsing history of the website's visitors, and the business wants to know wha
- CT-DATASYS-PLUS-d4s2: Records are labelled confidential at one level and internal at another, and the business wants the access rule
- CT-DATASYS-PLUS-d4s3: A user has proved who they are with a second factor, and the database still refuses the query. Which of the tw
- CT-DATASYS-PLUS-d4s3: An account used by the reporting tool can read every table in the database, including the ones it never uses. 
- CT-DATASYS-PLUS-d4s3: An organisation wants to require longer passwords, block reuse of the last five and force a change after a set
- CT-DATASYS-PLUS-d4s3: Staff join, move teams and leave, and the database grants must follow the person rather than being set up by h
- CT-DATASYS-PLUS-d4s3: A web form concatenates what a visitor types straight into a SQL statement, and an attacker has entered a quot
- CT-DATASYS-PLUS-d4s3: Several staff receive a message that appears to come from the chief executive, asking them to confirm their ba
- CT-DATASYS-PLUS-d4s3: A security policy states that the database must verify every request on its own merits, with no assumption tha
- CT-DATASYS-PLUS-d4s3: A published vulnerability affects the database engine version that the company runs, and no traffic from outsi
- CT-DATASYS-PLUS-d4s3: The DBA sees thousands of failed logon attempts against one service account, and they all come from the same a
- CT-DATASYS-PLUS-d4s3: Every request in the application checks the user's role in code, and one service has been found to forget that
- CT-DATASYS-PLUS-d4s3: A security policy requires restricted physical access to the server room and locked network ports on the datab
- CT-DATASYS-PLUS-d4s3: The team must protect a customer database from an attack that floods it with expensive queries until legitimat
- CT-DATASYS-PLUS-d5s1: A company runs full backups every Sunday, and the database is now large enough that each one takes the whole w
- CT-DATASYS-PLUS-d5s1: A business says it can afford to lose one hour of transactions, but it must have the service back within two h
- CT-DATASYS-PLUS-d5s1: A company has a small database and its plan consists only of full backups, with no incremental or differential
- CT-DATASYS-PLUS-d5s1: The restore test has never been run because the production database is too large to copy, and the team is argu
- CT-DATASYS-PLUS-d5s1: The company keeps every backup on the same storage array as the production database, so a failure of that arra
- CT-DATASYS-PLUS-d5s1: A transaction ran at 14:05 and corrupted a table, and the team must bring the database back to a state that pr
- CT-DATASYS-PLUS-d5s1: A database is backed up fully on Sunday, and the team wants Monday's run to be small, then to rebuild quickly 
- CT-DATASYS-PLUS-d5s1: A restore has completed onto the test system and the team is about to declare the backup good. Which check act
- CT-DATASYS-PLUS-d5s1: The recovery plan calls for a copy that survives the loss of the primary data centre, and the team needs to de
- CT-DATASYS-PLUS-d5s1: The backup volume is doubling every quarter because each full copy is kept for a year, and the storage team ha
- CT-DATASYS-PLUS-d5s1: After a major outage, several services are queued for restoration and there is not enough time for all of them
- CT-DATASYS-PLUS-d5s1: Backups from two years ago are still being kept and are consuming most of the archive, but the retention polic
- CT-DATASYS-PLUS-d5s2: A company has never lost its primary data centre, and the team is writing its first disaster recovery plan. Wh
- CT-DATASYS-PLUS-d5s2: The recovery plan has been written and signed off, and the business wants confidence that it would actually wo
- CT-DATASYS-PLUS-d5s2: A critical database runs on two servers, and when the active one fails the standby is promoted automatically a
- CT-DATASYS-PLUS-d5s2: The business needs the ordering service to stay up while one server is patched, and it will not accept a singl
- CT-DATASYS-PLUS-d5s2: The site has a second data centre, but the network link between the two is the only route and it failed last m
- CT-DATASYS-PLUS-d5s2: A company must be able to bring the ordering service back in a different city after a regional failure, and it
- CT-DATASYS-PLUS-d5s2: The business demands an RPO of five minutes and an RTO of one hour, and the architect knows that meeting both 
- CT-DATASYS-PLUS-d5s2: A business impact analysis is being carried out and the team is asking which systems matter most to the busine
- CT-DATASYS-PLUS-d5s2: A company depends on a third-party payment service to take payment for every order, and the business wants to 
- CT-DATASYS-PLUS-d5s2: The risk assessment has listed the systems whose failure would hurt the business most, and the next step is to
- CT-DATASYS-PLUS-d5s2: A candidate is asked to separate high availability from fault tolerance during a design review of a clustered 
- CT-DATASYS-PLUS-d5s2: A recovery plan was written eighteen months ago and the estate has changed since, so the team is unsure whethe
- CT-DATASYS-PLUS-d6s1: A team loads raw source data into the warehouse first and then transforms it in place, using the compute that 
- CT-DATASYS-PLUS-d6s1: An extract from the billing system lands in a staging table before the transformation rules are applied to it.
- CT-DATASYS-PLUS-d6s1: A pipeline pulls from a transactional database, a set of flat files dropped each night, and a third-party appl
- CT-DATASYS-PLUS-d6s1: One feed delivers a record every second and must be processed as it arrives, while another is a file that land
- CT-DATASYS-PLUS-d6s1: A full extract of a large source table takes four hours, and the pipeline only needs the rows that changed sin
- CT-DATASYS-PLUS-d6s1: The pipeline pulls campaign performance figures from a third-party system that exposes a documented web interf
- CT-DATASYS-PLUS-d6s1: A source table has one row with a value that breaks the transformation rule, and the whole nightly load fails 
- CT-DATASYS-PLUS-d6s1: The business rules that decide how a raw figure becomes a reported figure change twice a year, and the pipelin
- CT-DATASYS-PLUS-d6s1: The pipeline reads a source whose column names differ from the target's, and every load has to be corrected by
- CT-DATASYS-PLUS-d6s1: A nightly job extracts the entire customer table even though only a few hundred rows change a day, and the ext
- CT-DATASYS-PLUS-d6s1: A pipeline has failed silently twice because nobody noticed that the load had stopped, and both were found wee
- CT-DATASYS-PLUS-d6s1: An old source system has no interface, and its database can only be read by a fixed report tool that writes a 
- CT-DATASYS-PLUS-d6s2: A report is rejected because a third of the rows have no customer identifier at all, and the team must describ
- CT-DATASYS-PLUS-d6s2: The source sends a customer's date of birth as text in one format, and the target column is a date type that r
- CT-DATASYS-PLUS-d6s2: The source stores the order amount in cents as an integer and the target stores it in pounds and pence as a de
- CT-DATASYS-PLUS-d6s2: Two feeds both carry the customer record for the same person, and the target now holds a duplicate for almost 
- CT-DATASYS-PLUS-d6s2: A feed has failed the completeness check because a post code is missing on a small share of the rows, and the 
- CT-DATASYS-PLUS-d6s2: The pipeline can reach the source server but every read times out, and the firewall team confirms that the por
- CT-DATASYS-PLUS-d6s2: A team runs 60 nearly identical pipeline jobs, and each one is triggered by hand when a file lands in the inco
- CT-DATASYS-PLUS-d6s2: A team wants to classify incoming support tickets into categories automatically, and a labelled set of past ti
- CT-DATASYS-PLUS-d6s2: A pipeline is choosing a tool to score incoming records against patterns found in historic data rather than ag
- CT-DATASYS-PLUS-d6s2: A team wants to find the support tickets that are about the same problem as a newly submitted one, and it has 
- CT-DATASYS-PLUS-d6s2: A team wants to use a model to decide which records are loaded automatically, and the business asks what happe
- CT-DATASYS-PLUS-d6s2: A source system adds a new column every release, and the pipeline's mapping breaks each time the extra column 

## What to hand back

The JSON object, exactly as specified above, with 40 questions in
it. Nothing else except the two short lines of self-check at the end.
