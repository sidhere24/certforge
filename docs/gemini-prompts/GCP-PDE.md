# GCP-PDE — Professional Data Engineer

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

- **Exam code:** GCP-PDE
- **Course slug:** gcp-pde
- **Examining body:** Google Cloud
- **The bank has 240 questions. The floor is 300, so it needs 60 more — this round should bring 40.**

## The published blueprint

Designing data processing systems (~22%)
Ingesting and processing the data (~25%)
Storing the data (~20%)
Preparing and using data for analysis (~15%)
Maintaining and automating data workloads (~18%)

## Where the facts come from

- examGuide: https://services.google.com/fh/files/misc/professional_data_engineer_exam_guide_english.pdf
- sampleQuestions: https://docs.google.com/forms/d/e/1FAIpQLSfkWEzBCP0wQ09ZuFm7G2_4qtkYbfmk_0getojdnPdCYmq37Q/viewform
- certificationPage: https://cloud.google.com/certification/data-engineer

Write questions that fit the blueprint above. If a question needs a fact the blueprint
does not cover, it does not belong in this bank.

## The lessons, and where the questions go

Put every question into one of these lessons using its source key in "k". Spread the
questions across the lessons in proportion to how much of the syllabus each one covers,
and give every lesson at least one.

- GCP-PDE-d1s1 — 1.1 Designing for security and compliance   (domain: Domain 1: Designing data processing systems (~22%); 13 questions already)
- GCP-PDE-d1s2 — 1.2-1.3 Designing for reliability, fidelity, flexibility, and portability   (domain: Domain 1: Designing data processing systems (~22%); 25 questions already)
- GCP-PDE-d1s3 — 1.4 Designing data migrations   (domain: Domain 1: Designing data processing systems (~22%); 13 questions already)
- GCP-PDE-d2s1 — 2.1 Planning the data pipelines   (domain: Domain 2: Ingesting and processing the data (~25%); 13 questions already)
- GCP-PDE-d2s2 — 2.2 Building the pipelines   (domain: Domain 2: Ingesting and processing the data (~25%); 13 questions already)
- GCP-PDE-d2s3 — 2.3 Deploying and operationalizing the pipelines   (domain: Domain 2: Ingesting and processing the data (~25%); 13 questions already)
- GCP-PDE-d3s1 — 3.1 Selecting storage systems   (domain: Domain 3: Storing the data (~20%); 13 questions already)
- GCP-PDE-d3s2 — 3.2 Planning for using a data warehouse   (domain: Domain 3: Storing the data (~20%); 13 questions already)
- GCP-PDE-d3s3 — 3.3 Using a data lake   (domain: Domain 3: Storing the data (~20%); 12 questions already)
- GCP-PDE-d3s4 — 3.4 Designing for a data platform   (domain: Domain 3: Storing the data (~20%); 12 questions already)
- GCP-PDE-d4s1 — 4.1 Preparing data for visualization   (domain: Domain 4: Preparing and using data for analysis (~15%); 13 questions already)
- GCP-PDE-d4s2 — 4.2 Preparing data for AI and ML   (domain: Domain 4: Preparing and using data for analysis (~15%); 12 questions already)
- GCP-PDE-d4s3 — 4.3 Sharing data   (domain: Domain 4: Preparing and using data for analysis (~15%); 13 questions already)
- GCP-PDE-d5s1 — 5.1 Optimizing resources   (domain: Domain 5: Maintaining and automating data workloads (~18%); 13 questions already)
- GCP-PDE-d5s2 — 5.2 Designing automation and repeatability   (domain: Domain 5: Maintaining and automating data workloads (~18%); 13 questions already)
- GCP-PDE-d5s3 — 5.3 Organizing workloads based on business requirements   (domain: Domain 5: Maintaining and automating data workloads (~18%); 12 questions already)
- GCP-PDE-d5s4 — 5.4 Monitoring and troubleshooting processes   (domain: Domain 5: Maintaining and automating data workloads (~18%); 12 questions already)
- GCP-PDE-d5s5 — 5.5 Maintaining awareness of failures and mitigating impact   (domain: Domain 5: Maintaining and automating data workloads (~18%); 12 questions already)

## The questions already in the bank

Do not write these again. They are cut short so you can see the angle each one takes.

- GCP-PDE-d1s1: Your company is onboarding a new analytics team that must read curated sales tables in BigQuery but must not c
- GCP-PDE-d1s1: Your team stores customer records in Cloud Storage and BigQuery and the security team requires that encryption
- GCP-PDE-d1s1: Your marketing team wants to analyse customer purchase history in BigQuery, but you need to find, classify, an
- GCP-PDE-d1s1: Your company, a European insurer, must store policyholder records inside the European Union and restrict remot
- GCP-PDE-d1s1: Your organisation must prevent any project from storing data in a region where its regulatory regime does not 
- GCP-PDE-d1s1: Your company runs analytics for four business units and the governance team must grant access to one unit's cu
- GCP-PDE-d1s1: Your team wants to test a new transformation against realistic data before it runs in production, and the risk
- GCP-PDE-d1s1: Your customer contract requires that your organisation control the full lifecycle of the encryption keys prote
- GCP-PDE-d1s1: Your company stores regulated customer records in BigQuery and Cloud Storage, and a leaked credential could le
- GCP-PDE-d1s1: A security review of your warehouse and object store found that data is encrypted by default at rest, but you 
- GCP-PDE-d1s1: Your security team, following a data leak report, must show which principal read which BigQuery table, from wh
- GCP-PDE-d1s1: Your team of eight analysts reads daily order and revenue tables every morning and occasionally needs to run a
- GCP-PDE-d1s1: A data team must give analysts read access to one dataset, keep everyone else out of a second dataset holding 
- GCP-PDE-d1s2: Your team wants SQL transformations over BigQuery tables to be version-controlled, reviewed like code, and exe
- GCP-PDE-d1s2: Your company runs one pipeline that ingests hourly files and another that reacts to events as they arrive, and
- GCP-PDE-d1s2: Your analytics team includes people who do not write code, and you need to connect a dozen SaaS and on-premise
- GCP-PDE-d1s2: Your engineers want to speed up a migration of legacy SQL from another database engine into BigQuery standard 
- GCP-PDE-d1s2: Your team runs forty scheduled pipelines and has been surprised twice by silent failures that left stale data 
- GCP-PDE-d1s2: Your data platform must survive the loss of an entire region, and the business has agreed recovery targets tha
- GCP-PDE-d1s2: Your platform settles supplier invoices and debits customer balances, and you need a state where a payment is 
- GCP-PDE-d1s2: Your warehouse feeds payroll, and you need the pipeline to fail loudly when a source file arrives with an unex
- GCP-PDE-d1s2: A Dataflow job fails on a transient error after processing two hours of a large window, and you need it to res
- GCP-PDE-d1s2: The steering committee asks whether the data platform can be trusted, and your team needs an objective answer 
- GCP-PDE-d1s2: Your streaming pipeline aggregates click events into one-minute windows, and some events arrive minutes late b
- GCP-PDE-d1s2: The finance team discovers that a supplier feed began sending amounts in a different currency code last month,
- GCP-PDE-d1s2: Your company is about to approve a two-year spend on a new data platform, and the review board wants to know h
- GCP-PDE-d1s2: A corporate rule says your analytical platform must be able to move to another cloud provider, and the data mu
- GCP-PDE-d1s2: Your team rebuilds a pipeline every time it lands on a new platform, and the next target is an on-premises Kub
- GCP-PDE-d1s2: Your analysts complain they cannot find the right table, do not know which one is authoritative, and cannot te
- GCP-PDE-d1s2: Your company keeps data in BigQuery, Cloud Storage, and Bigtable, and the data team needs one place to search 
- GCP-PDE-d1s2: Before a new model is trained on the customer table, you need to know how the data is distributed, which colum
- GCP-PDE-d1s2: Your analytics team wants to keep a durable copy of raw events in a data lake so that a future platform, or an
- GCP-PDE-d1s2: Your platform is being built for the next two years of growth, the business expects two new sources and a four
- GCP-PDE-d1s2: A new analyst joins and spends three weeks finding data, guessing which version is current, and building a rep
- GCP-PDE-d1s2: Your team wants to move its analytics from one Google Cloud region to another without rewriting the pipelines,
- GCP-PDE-d1s2: Your data team is building a catalogue so that every dataset can be understood without opening it, and the rev
- GCP-PDE-d1s2: Your analytics platform must absorb a new regulatory report next year, a second source of orders, and a differ
- GCP-PDE-d1s2: A streaming pipeline must keep running when its source pauses, must not lose records, and the team must be abl
- GCP-PDE-d1s3: Your company plans to move a customer data platform from an on-premises warehouse to Google Cloud, and the ste
- GCP-PDE-d1s3: Your reporting team runs a Teradata warehouse and the target is BigQuery, and you need the load to repeat on a
- GCP-PDE-d1s3: Your team must move a production PostgreSQL database to Cloud SQL with a cutover measured in minutes, and the 
- GCP-PDE-d1s3: Your organisation has 90 terabytes of historical data on tape in an off-site facility, and you need a transfer
- GCP-PDE-d1s3: Your source of truth is a transactional database that keeps running during the migration, and you need every i
- GCP-PDE-d1s3: Your migration will move 40 terabytes a week from a partner site over a 200 megabit link, and you need the dat
- GCP-PDE-d1s3: The bulk copy has finished and the cutover is scheduled for Friday. Before anyone changes a connection string,
- GCP-PDE-d1s3: The on-premises platform serves customers every minute of the day, and you can accept only a short interruptio
- GCP-PDE-d1s3: Three weeks into the migration, a defect is found in the transformed data on the new platform, and you need to
- GCP-PDE-d1s3: The estate includes twelve data sources with different owners, and you need the first one in production within
- GCP-PDE-d1s3: The data has landed in BigQuery and the reports are running, but you have seen response times grow and the cos
- GCP-PDE-d1s3: The migration touches reporting for four departments, and the finance team has been told twice that the cutove
- GCP-PDE-d1s3: A company must move an on-premises data lake into a managed lakehouse, and during the cutover the nightly repo
- GCP-PDE-d2s1: Your team is designing a new pipeline and has to answer two questions in the design review: where the data wil
- GCP-PDE-d2s1: Two analysts propose different logic for the same revenue calculation, and the business owner has a written ru
- GCP-PDE-d2s1: Your pipeline must read a Cloud SQL instance, write to BigQuery, and reach a partner endpoint over private IP,
- GCP-PDE-d2s1: Your security sign-off requires that pipeline data is protected wherever it is written and wherever it travels
- GCP-PDE-d2s1: The fraud team wants a decision on each transaction within a second, the finance team is content with a nightl
- GCP-PDE-d2s1: A scheduled load fails halfway, the team reruns it, and they discover the target table now contains every cust
- GCP-PDE-d2s1: The producer adds a new column to its events every release, and two consumer teams upgrade at different times,
- GCP-PDE-d2s1: Your nightly job has six stages, and you need the fourth one to wait for the third while the first two run in 
- GCP-PDE-d2s1: Your streaming pipeline's consumers fall behind, the subscription backlog grows to millions of messages, and t
- GCP-PDE-d2s1: Your warehouse feeds a customer statement, a batch of records fails the reconciliation check because the sourc
- GCP-PDE-d2s1: Your finance lead wants a monthly cost estimate for a new pipeline before it is built, and the largest surpris
- GCP-PDE-d2s1: An engineer on another team is paged at 2 a.m. because a pipeline has stopped, and the original author is on h
- GCP-PDE-d2s1: An events pipeline must keep the updates for one customer in the order they were produced, so the consumer can
- GCP-PDE-d2s2: Your team has an existing Apache Spark codebase that must keep running, and the business does not want to oper
- GCP-PDE-d2s2: Your team of analysts needs to join a CRM export, a legacy mainframe file, and a spreadsheet into one curated 
- GCP-PDE-d2s2: Devices across the country send an event every few seconds, and your processing fleet scales in and out, so yo
- GCP-PDE-d2s2: Your streaming job reports the number of clicks per minute and per hour, and one customer needs sessions that 
- GCP-PDE-d2s2: A payment confirmation arrives two minutes after the window it belongs to has closed, and you need the finance
- GCP-PDE-d2s2: Your product team wants every support ticket to carry a sentiment score, the named organisations, and a vector
- GCP-PDE-d2s2: The feed from the partner contains the same transaction twice, a missing customer identifier on some rows, and
- GCP-PDE-d2s2: Your team wants to reshape a large join in SQL, then store the result in BigQuery for analysts, and to run the
- GCP-PDE-d2s2: Your team wants one pipeline definition that can run on Google Cloud today and on a different execution engine
- GCP-PDE-d2s2: A new source has to be onboarded: you need a way to pull from it, a mapping from its fields to yours, and conf
- GCP-PDE-d2s2: Your nightly job rebuilds a two-terabyte fact table from the source extracts, and you need the business to hav
- GCP-PDE-d2s2: Your import step pulls thousands of files from the source system every night, and you need the warehouse to st
- GCP-PDE-d2s2: A Dataflow pipeline must read from Pub/Sub, apply a windowed aggregation to the stream, and write the results 
- GCP-PDE-d2s3: Your team needs a single place that runs a nightly sequence of forty steps, each waiting for the previous one,
- GCP-PDE-d2s3: Your release process calls a series of Google Cloud APIs in a fixed order, takes a couple of minutes, and you 
- GCP-PDE-d2s3: Your team releases pipeline changes twice a week and the last release took the reporting layer down for an hou
- GCP-PDE-d2s3: The environment for the new pipeline has to exist in dev, staging, and prod, and you need it built the same wa
- GCP-PDE-d2s3: Four engineers currently start the same nightly load by hand, which takes twenty minutes each and goes wrong w
- GCP-PDE-d2s3: A change to the transformation logic has to be proved safe before it reaches the production tables, and you ne
- GCP-PDE-d2s3: A transformation defect is traced to a change made last month, and you need to revert it quickly without guess
- GCP-PDE-d2s3: Your pipeline calls a partner API with a credential, and the secret is currently sitting in the source reposit
- GCP-PDE-d2s3: A pipeline is slow on some days and your team cannot tell whether the delay is in the source, the transform, o
- GCP-PDE-d2s3: A downstream system is briefly unavailable, the pipeline now retries the same call in a tight loop, and you ne
- GCP-PDE-d2s3: A release has gone wrong in production and you need to put the previous working version back within minutes, w
- GCP-PDE-d2s3: A logic error in a transformation was found only after it had written wrong numbers into the reporting tables 
- GCP-PDE-d2s3: Data workflows must run on a schedule, retry after a failure, and be operated by a team that does not want to 
- GCP-PDE-d3s1: Your team must store a new dataset and you have eight managed services to choose from, and the review board wa
- GCP-PDE-d3s1: Your analysts need to scan terabytes of structured history every month and run SQL that joins five fact tables
- GCP-PDE-d3s1: Your telemetry service writes a billion key-value records a day, reads them all by a partition key within mill
- GCP-PDE-d3s1: Your payments service runs in twelve countries, writes a transaction to every region, and you need a single gl
- GCP-PDE-d3s1: Your team runs a PostgreSQL application and wants to keep the same SQL and drivers, but move off Cloud SQL bec
- GCP-PDE-d3s1: Your organisation is building a data lake, and you need the raw zone to hold petabytes of files that other eng
- GCP-PDE-d3s1: Your mobile application stores a chat thread per conversation, a profile per user, and settings per device, an
- GCP-PDE-d3s1: Your pricing service computes a recommendation from a customer profile on every page view, the same profile is
- GCP-PDE-d3s1: Your analysts want to query the raw Parquet files that already sit in a Cloud Storage lake with BigQuery SQL, 
- GCP-PDE-d3s1: Your lake holds eight years of raw events, and you need the cost of storage and retrieval modelled before the 
- GCP-PDE-d3s1: Regulators require that telemetry be kept for two years and then removed, and your raw zone also holds an inte
- GCP-PDE-d3s1: Your team has several applications with relational schemas, needs automated backups and patching, and does not
- GCP-PDE-d3s1: A team holds raw clickstream files, structured events in tables, and a small set of reference lookups, and it 
- GCP-PDE-d3s2: Your company is building a warehouse and there are many ways to model it, and the review wants the design to f
- GCP-PDE-d3s2: Your warehouse holds customer, order, and product data that is updated in many places, the reporting layer has
- GCP-PDE-d3s2: Your largest table holds two years of events, a dashboard that filters on the event date is scanning the whole
- GCP-PDE-d3s2: A table is already partitioned, the remaining slow queries filter on customer id and order status rather than 
- GCP-PDE-d3s2: The same monthly revenue aggregate is recomputed by forty different dashboards, each one scans the fact table 
- GCP-PDE-d3s2: Your BI tool issues thousands of interactive queries a day, the warehouse slots are contended by them, and you
- GCP-PDE-d3s2: Your reporting layer needs order facts joined to customer, product, and date attributes, and you need the same
- GCP-PDE-d3s2: A customer's segment changes, and you need to know which segment each sale was made under, not just today's se
- GCP-PDE-d3s2: Your company has a single enterprise warehouse, the finance team keeps asking for a small set of curated table
- GCP-PDE-d3s2: Your analysts are queuing for query capacity, the finance team has asked for a fixed monthly commitment rather
- GCP-PDE-d3s2: Your dimension tables are heavily joined, the reporting layer is slow because of the number of joins per query
- GCP-PDE-d3s2: Your finance analysts must see a column of customer data that the rest of the business is not allowed to see, 
- GCP-PDE-d3s2: A warehouse query is slow and the team needs to find out why before rewriting the SQL that produces it. Which 
- GCP-PDE-d3s3: Your organisation wants a data lake that will still be readable in five years, when the current platform may b
- GCP-PDE-d3s3: Your lake has grown to four petabytes, nobody can find a dataset, the permissions are ad hoc, and you need the
- GCP-PDE-d3s3: Your lake holds raw events in Parquet, and you need to clean them, join them, and publish a curated layer for 
- GCP-PDE-d3s3: Your lake is being used by more teams each quarter, and you need to know how much it will cost next month and 
- GCP-PDE-d3s3: New files land in your lake every hour, analysts keep finding and cleaning the same files by hand every week, 
- GCP-PDE-d3s3: Your lake runs several writers at once, a job sometimes has to read the state of a table as it was last week, 
- GCP-PDE-d3s3: Your lake holds seven years of data, most of it read once when it arrives and never touched again, and you nee
- GCP-PDE-d3s3: New analysts arrive every month and spend weeks guessing which table holds the current version of the data, th
- GCP-PDE-d3s3: Your lake holds regulated customer records, a leaked credential could copy them out into a public project tomo
- GCP-PDE-d3s3: Files land in the raw zone of your lake with no checks at all, the curated tables are built from them, and you
- GCP-PDE-d3s3: Your team wants the flexibility of a lake, with the SQL and governance of a warehouse, over the same files, wi
- GCP-PDE-d3s3: Your lake has grown across four teams and four regions, each team keeps its own spreadsheet of tables, owners,
- GCP-PDE-d3s4: Your company wants a single data platform to serve analytics, engineering, and machine learning teams, and the
- GCP-PDE-d3s4: Your platform has a metastore in one project, a catalogue in another, and policies in a third, and you need on
- GCP-PDE-d3s4: The central data team sets the standards, the product teams own the data they produce, and you need them to pu
- GCP-PDE-d3s4: Your platform has to take a file from a source system, turn it into a governed table, and serve it to both ana
- GCP-PDE-d3s4: Two hundred analysts now use the platform and the hardest question they ask is which table to trust and which 
- GCP-PDE-d3s4: Your platform serves eleven teams and there is no single place that shows whether the data is fresh, the jobs 
- GCP-PDE-d3s4: Your platform bill has tripled and the finance team wants to know which team and which pipeline is responsible
- GCP-PDE-d3s4: Your platform is becoming a critical dependency for the business, and you need a single security baseline appl
- GCP-PDE-d3s4: Usage on your platform tripled in a quarter after a new product launch, and you need the design to absorb that
- GCP-PDE-d3s4: Your platform publishes three hundred tables, the same defect keeps appearing in different domains, and you ne
- GCP-PDE-d3s4: Your analysts wait a week for the central data team to build them a table, the backlog is growing faster than 
- GCP-PDE-d3s4: Two engineers join your platform team this month and the first question they get asked is which pipeline produ
- GCP-PDE-d4s1: Your analysts want a dashboard that opens in seconds, and you need the numbers behind it to stop being recompu
- GCP-PDE-d4s1: Your BI tool issues thousands of interactive queries every day, and they are queued behind the scheduled workl
- GCP-PDE-d4s1: Your monthly revenue tile recomputes the same aggregate from a large fact table on every refresh, and you need
- GCP-PDE-d4s1: A dashboard query that used to finish in four seconds now takes ninety, and you need to know what changed sinc
- GCP-PDE-d4s1: A column holds national identity numbers, and you need to show a masked form in the dashboard while keeping th
- GCP-PDE-d4s1: The compliance team suspects that your free-text support notes contain credit card numbers, and the notes are 
- GCP-PDE-d4s1: Your reporting team needs to read the revenue dataset, the finance team needs the ledger, and nobody else in t
- GCP-PDE-d4s1: The business measures margin percentage, every dashboard calculates it slightly differently, and you need two 
- GCP-PDE-d4s1: Your analysts want the dashboards to query the warehouse live rather than against a nightly export, and you ne
- GCP-PDE-d4s1: The BI bills have grown and you need the warehouse bill to fall without removing a single dashboard or changin
- GCP-PDE-d4s1: Three teams report the number of active customers, each has its own SQL, and you need the board to receive one
- GCP-PDE-d4s1: Your executive dashboard takes forty seconds to open because it recomputes several large aggregates for every 
- GCP-PDE-d4s1: A dashboard keeps re-running the same expensive query over the same tables, and the team wants the answers bac
- GCP-PDE-d4s2: Your team is about to train a churn model on two years of customer history, and the data team has to prepare t
- GCP-PDE-d4s2: Your data team knows SQL but not Python, and you need a demand forecast model by the end of the quarter withou
- GCP-PDE-d4s2: The raw event log has device identifiers, timestamps, and purchase flags, and you need a numeric age, a recenc
- GCP-PDE-d4s2: Your assistant has to answer questions from thousands of policy documents, and each one is far longer than a p
- GCP-PDE-d4s2: Your assistant answers customer questions by looking up policy text, and you need the answer grounded in your 
- GCP-PDE-d4s2: Your support team wants to find the ten stored conversations most similar to a new complaint, so they can sugg
- GCP-PDE-d4s2: Your churn model performs well on last year's customers and badly on this year's, and you need the training se
- GCP-PDE-d4s2: Ninety-five per cent of the transactions are legitimate and five per cent are fraudulent, and you need the mod
- GCP-PDE-d4s2: Your model scores almost perfectly in testing and then performs badly in production, and you need to know what
- GCP-PDE-d4s2: Your model is trained offline on a table of features and scored in production against features built by a diff
- GCP-PDE-d4s2: Your training set contains names, addresses, and dates of birth, and the data protection officer has to sign o
- GCP-PDE-d4s2: Your model has to be judged before it is released to the business, and you have one labelled year of customer 
- GCP-PDE-d4s3: Your marketing team wants the customer table from the warehouse, and the data owner has to decide who receives
- GCP-PDE-d4s3: Your analytics team has finished a model of campaign performance and the marketing team in another business un
- GCP-PDE-d4s3: A partner firm needs your order history for a joint analysis that neither of you can run alone, and you need a
- GCP-PDE-d4s3: Your company publishes a Looker dashboard that draws on a table containing national identity numbers, and the 
- GCP-PDE-d4s3: Two insurers want to study claims together to spot shared fraud patterns, the regulator permits the collaborat
- GCP-PDE-d4s3: The marketing agency that receives your campaign data should have it for the duration of the engagement and no
- GCP-PDE-d4s3: Your analysis has to include the historical order table that already sits in a partner's cloud bucket, and you
- GCP-PDE-d4s3: The business unit that owns the customer table will not give the other units access to the table itself, but y
- GCP-PDE-d4s3: After a partner was given access to the customer data, the security team has to show exactly what was read, by
- GCP-PDE-d4s3: A research partner has to receive customer-level data, and the legal team has said that personal data must not
- GCP-PDE-d4s3: The shared dataset is queried by dozens of consumers through the same dashboards, and you need the response ti
- GCP-PDE-d4s3: The data council has to approve a proposal to share the customer dataset with a new partner, and you need to k
- GCP-PDE-d4s3: A supplier must let an analyst firm query curated datasets without a copy of the data moving between them, and
- GCP-PDE-d5s1: Your data platform budget is under review and the head of finance wants to know what each pound of the data es
- GCP-PDE-d5s1: Your team runs a Spark job every hour on Dataproc and a long-lived cluster for ad hoc analysis, and you need t
- GCP-PDE-d5s1: Your payroll pipeline has to finish inside its window every month, and last month it queued for most of the ni
- GCP-PDE-d5s1: Your warehouse bill rose after a new set of dashboards was published, and you need to bring it down without ch
- GCP-PDE-d5s1: Your virtual machines that run the ingestion workers have been on the same instance type for two years, and th
- GCP-PDE-d5s1: Your lake now holds six years of raw events, only the last month is ever read, and you need the estate to stop
- GCP-PDE-d5s1: Your estate runs a steady baseline every hour of every day, finance has offered a discount if that commitment 
- GCP-PDE-d5s1: Your ingestion fleet runs flat for twenty hours a day and then has to absorb a four-hour peak, and you need to
- GCP-PDE-d5s1: Your quarterly optimisation review needs to know where the money goes and which resources are not being used, 
- GCP-PDE-d5s1: Your processing bill is the second largest line in the budget and the team has not changed a line of pipeline 
- GCP-PDE-d5s1: Your business has grown sixty per cent a year and the month-end run now overlaps with the daily run, so you ne
- GCP-PDE-d5s1: Last quarter your platform bill tripled in a single week and nobody noticed until the invoice arrived in the p
- GCP-PDE-d5s1: A team runs steady, predictable queries every hour and wants to pay for a known amount of compute rather than 
- GCP-PDE-d5s2: Your nightly Airflow DAG has to wait for a BigQuery export to land before it starts, and you need the relation
- GCP-PDE-d5s2: Your platform has to run the same load every morning at two in the clock, and you also need to re-run a specif
- GCP-PDE-d5s2: Your monthly job failed at two in the morning because of a transient error, it was retried at four, and the fi
- GCP-PDE-d5s2: The same pipeline runs in development, staging, and production, each one has a different source table and a di
- GCP-PDE-d5s2: Your team checks the reconciliation between two tables by hand every morning, and they missed a break for a wh
- GCP-PDE-d5s2: A task in the DAG fails because a downstream service is briefly unavailable, and you need it to try again with
- GCP-PDE-d5s2: A new engineer has to take over the overnight pipeline in three months, and the current documentation is a sin
- GCP-PDE-d5s2: A change to the DAG file broke the morning run for two days, and the fix was made directly on the server where
- GCP-PDE-d5s2: The morning report was wrong for three days and nobody spotted it, because the job that produces it kept succe
- GCP-PDE-d5s2: Your team has to stand up the same automated pipeline in a new region, and the last time they did it by hand i
- GCP-PDE-d5s2: Your pipeline reads a partner API with a credential, and that credential is committed to the DAG repository an
- GCP-PDE-d5s2: Two of the nightly pipelines have failed on different days, and each time it took a day to find out who to ask
- GCP-PDE-d5s2: Workflows must be created from templates rather than by hand, and the team must be able to see which runs fail
- GCP-PDE-d5s3: Your team has to buy the warehouse capacity for next year and the review board wants to know what the platform
- GCP-PDE-d5s3: Your analysts type a query and expect an answer while they wait, and the finance team runs a four-hour aggrega
- GCP-PDE-d5s3: Your warehouse team is choosing how to buy capacity for the next financial year, and the proposal has to expla
- GCP-PDE-d5s3: A monthly report that took four minutes now takes twenty-five, because an ad hoc exploration started running o
- GCP-PDE-d5s3: Your data platform team is writing the plan for next year's capacity, and the budget has to show what each gro
- GCP-PDE-d5s3: Three teams share the warehouse, one of them runs a job that would take the whole service down if it ran at th
- GCP-PDE-d5s3: The night-time aggregation takes six hours and finishes well before the morning deadline, while the dashboard 
- GCP-PDE-d5s3: Your analysts complain that their queries wait for a queue, and the finance team is paying for capacity that i
- GCP-PDE-d5s3: The board is funding a new analytics platform and asks your team to explain what has actually been bought with
- GCP-PDE-d5s3: One integration team ran a loop of two hundred exploratory queries and the whole warehouse slowed down for eve
- GCP-PDE-d5s3: Your team believes a query is slow because of a subquery, but the change they made last month made no differen
- GCP-PDE-d5s3: The head of data wants your estate arranged so that the work the business depends on is served first, and you 
- GCP-PDE-d5s4: Your platform team has to answer three questions at once: is the system healthy, what exactly went wrong in th
- GCP-PDE-d5s4: Your platform was budgeted to run four hundred batches a month and it ran nine hundred, and nobody noticed unt
- GCP-PDE-d5s4: A Dataflow job failed overnight with an exception the team has never seen before, and the error message in the
- GCP-PDE-d5s4: The finance team says the platform bill rose sharply and wants to know which service, which project, and which
- GCP-PDE-d5s4: A partner integration suddenly starts calling a service far more often than it did before, and the calls are b
- GCP-PDE-d5s4: A single BigQuery query has been running for six hours and is holding a large share of the available slots, an
- GCP-PDE-d5s4: The team wants to be told when a specific error appears in the logs of a hundred separate services, rather tha
- GCP-PDE-d5s4: The same ad hoc query is run every morning by four analysts, and each one costs more than the dashboard that d
- GCP-PDE-d5s4: The warehouse has been unavailable for four hours, and the people who need to know are the trading desk, the f
- GCP-PDE-d5s4: After the four-hour outage the team held a review, and the only conclusion recorded was that the engineer on c
- GCP-PDE-d5s4: The nightly load has been failing quietly for a week, and the dashboards still show yesterday's numbers, so no
- GCP-PDE-d5s4: The on-call rota has eighty alerts a night and the team has started ignoring the channel, and last week's real
- GCP-PDE-d5s5: Your data platform is the system of record for the business, and the board wants to know what happens if part 
- GCP-PDE-d5s5: The platform serves customers from Europe and the Americas, and the business needs the service to keep running
- GCP-PDE-d5s5: A supplier's file was truncated on the way in, and the rows that were written contain values that do not match
- GCP-PDE-d5s5: The source system skipped a two-hour window of events, and the warehouse is now missing them with nothing to s
- GCP-PDE-d5s5: The business wants a second copy of the data in another location, and the platform team has to explain what th
- GCP-PDE-d5s5: The transactional database that the ordering system runs on has to keep serving if a zone is taken out for mai
- GCP-PDE-d5s5: The application reads the same cached customer profile thousands of times a second, and the cache node has to 
- GCP-PDE-d5s5: The business has written down that the platform must be back within four hours and may lose at most fifteen mi
- GCP-PDE-d5s5: The compliance team has found backups that were written years ago and never restored, and the data centre they
- GCP-PDE-d5s5: The team has never tested what happens when a zone disappears, and the engineers have argued about the failove
- GCP-PDE-d5s5: The primary and its replica are healthy but the replica is nine minutes behind, and the application reads stal
- GCP-PDE-d5s5: The failover procedure has been written but never executed, and the engineers believe it will work because the

## What to hand back

The JSON object, exactly as specified above, with 40 questions in
it. Nothing else except the two short lines of self-check at the end.
