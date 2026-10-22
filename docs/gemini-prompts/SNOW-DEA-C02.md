# SNOW-DEA-C02 — Snowflake Certified Data Engineer (SnowPro Advanced: Data Engineer, DEA-C02)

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

- **Exam code:** SNOW-DEA-C02
- **Course slug:** sf-cert-adv-snowflake-certified-advanced
- **Examining body:** Snowflake
- **The bank has 208 questions. The floor is 300, so it needs 92 more — this round should bring 40.**

## The published blueprint

Data Movement (28%)
Performance Optimization (19%)
Storage and Data Protection (14%)
Data Governance (14%)
Data Transformation (25%)

## Where the facts come from

- examGuide: https://learn.snowflake.com/en/certifications/snowpro-advanced-dataengineer-C02/
- examStudyGuide: https://learn.snowflake.com/en/certifications/snowpro-advanced-dataengineer-C02/?pdf_name=SnowProDataEngineerStudyGuide
- practiceExam: https://learn.snowflake.com/en/certifications/snowpro-practice-exams/
- sampleQuestions: null

Write questions that fit the blueprint above. If a question needs a fact the blueprint
does not cover, it does not belong in this bank.

## The lessons, and where the questions go

Put every question into one of these lessons using its source key in "k". Spread the
questions across the lessons in proportion to how much of the syllabus each one covers,
and give every lesson at least one.

- SF-CERT-ADV-d1s1 — 1.1 Loading data into Snowflake: stages, file formats and COPY INTO   (domain: Domain 1: Data Movement (28%); 13 questions already)
- SF-CERT-ADV-d1s2 — 1.2 Ingesting varied formats: storage integrations, encryption and semi-structured data   (domain: Domain 1: Data Movement (28%); 12 questions already)
- SF-CERT-ADV-d1s3 — 1.3 Building continuous pipelines: Snowpipe, Snowpipe Streaming, streams, tasks and dynamic tables   (domain: Domain 1: Data Movement (28%); 13 questions already)
- SF-CERT-ADV-d1s4 — 1.4 Connectors, the Snowflake SQL API and data sharing for consumption   (domain: Domain 1: Data Movement (28%); 13 questions already)
- SF-CERT-ADV-d1s5 — 1.5 Table types, schema evolution, unloading and Horizon Catalog   (domain: Domain 1: Data Movement (28%); 12 questions already)
- SF-CERT-ADV-d2s1 — 2.1 Troubleshooting underperforming queries   (domain: Domain 2: Performance Optimization (19%); 13 questions already)
- SF-CERT-ADV-d2s2 — 2.2 Configuring a solution for optimal performance   (domain: Domain 2: Performance Optimization (19%); 13 questions already)
- SF-CERT-ADV-d2s3 — 2.3 Monitoring continuous data pipelines   (domain: Domain 2: Performance Optimization (19%); 12 questions already)
- SF-CERT-ADV-d3s1 — 3.1 Data recovery: Time Travel, Fail-safe and replication   (domain: Domain 3: Storage and Data Protection (14%); 14 questions already)
- SF-CERT-ADV-d3s2 — 3.2 Micro-partition analysis, clustering and cloning for development environments   (domain: Domain 3: Storage and Data Protection (14%); 13 questions already)
- SF-CERT-ADV-d4s1 — 4.1 Monitoring data: tagging, classification, lineage and data quality   (domain: Domain 4: Data Governance (14%); 14 questions already)
- SF-CERT-ADV-d4s2 — 4.2 Establishing and maintaining data protection   (domain: Domain 4: Data Governance (14%); 13 questions already)
- SF-CERT-ADV-d5s1 — 5.1 User-defined functions, table functions and aggregate functions   (domain: Domain 5: Data Transformation (25%); 14 questions already)
- SF-CERT-ADV-d5s2 — 5.2 External functions, stored procedures and transaction management   (domain: Domain 5: Data Transformation (25%); 13 questions already)
- SF-CERT-ADV-d5s3 — 5.3 Semi-structured and unstructured data, semantic views and Cortex   (domain: Domain 5: Data Transformation (25%); 14 questions already)
- SF-CERT-ADV-d5s4 — 5.4 Development workflows, code management and Snowpark   (domain: Domain 5: Data Transformation (25%); 12 questions already)

## The questions already in the bank

Do not write these again. They are cut short so you can see the angle each one takes.

- SF-CERT-ADV-d1s1: A nightly bulk load of Parquet files started aborting the whole run because one file contains a malformed reco
- SF-CERT-ADV-d1s1: Your partner system writes a pipe-delimited text file whose first line holds the column names. You want Snowfl
- SF-CERT-ADV-d1s1: You are a data engineer who needs a file format for a JSON feed whose values arrive as strings but must land i
- SF-CERT-ADV-d1s1: Your team loads the same bucket every night from three different pipelines. Rather than repeating the bucket U
- SF-CERT-ADV-d1s1: Your team has just run a successful nightly load and the staging area is empty. A colleague asks whether the f
- SF-CERT-ADV-d1s1: You are validating a change to a file format before it touches production. You want COPY INTO to test the stag
- SF-CERT-ADV-d1s1: You are integrating a new upstream system that delivers JSON documents whose top-level keys match the columns 
- SF-CERT-ADV-d1s1: Your team writes a load job that names 400 individual files in the FILES list of a COPY INTO statement. A coll
- SF-CERT-ADV-d1s1: Your team must load six different source systems, some sending CSV, others JSON, Avro, Parquet and XML, and yo
- SF-CERT-ADV-d1s1: You are moving a large historical load out of a Snowflake table and into Parquet files on S3, and you want the
- SF-CERT-ADV-d1s1: You are a data engineer who needs to know exactly which rows in a staged CSV could not be parsed before decidi
- SF-CERT-ADV-d1s1: Your team runs two load pipelines into the same table from the same bucket, and the second pipeline's files ar
- SF-CERT-ADV-d1s1: A nightly job loads comma separated files from object storage into a table, and the last run rejected one of t
- SF-CERT-ADV-d1s2: Your team will not allow IAM key material to be stored in stage definitions, and the bucket is only reachable 
- SF-CERT-ADV-d1s2: Your partner writes files into a bucket that are always gzip compressed, and you want one file format definiti
- SF-CERT-ADV-d1s2: Your team must ingest an API feed whose JSON keys change every week, and the business wants history loaded wit
- SF-CERT-ADV-d1s2: You have loaded a JSON feed into a VARIANT column and now need one row per nested object so the data can be ag
- SF-CERT-ADV-d1s2: Your finance team receives text values such as N/A and UNKNOWN in a numeric sales column, and every load fails
- SF-CERT-ADV-d1s2: Your bucket holds files that were encrypted with a customer-managed key before upload. The team wants Snowflak
- SF-CERT-ADV-d1s2: A media company wants to analyse scanned PDFs, images and audio that live in cloud storage, and the business w
- SF-CERT-ADV-d1s2: Your partner feed arrives with a UTF-8 byte order mark at the start of every file, and Snowflake has been addi
- SF-CERT-ADV-d1s2: Your team receives values from an upstream source that are padded with spaces, and the numeric column keeps fa
- SF-CERT-ADV-d1s2: You are a data engineer who needs the raw source file name and the row number for every record the pipeline lo
- SF-CERT-ADV-d1s2: The compliance team asks how Snowflake reads a bucket it does not own, and the answer involves an object that 
- SF-CERT-ADV-d1s2: A governance team wants a single policy that governs how every source system registers its data, and it needs 
- SF-CERT-ADV-d1s3: A team must land files within minutes of arrival, but the cost model cannot include a virtual warehouse that r
- SF-CERT-ADV-d1s3: Files land in an S3 bucket and must be loaded without anyone calling a refresh. The team wants Snowflake to no
- SF-CERT-ADV-d1s3: A producer application already knows exactly which files it has written and must ask Snowflake to load only th
- SF-CERT-ADV-d1s3: You are integrating for a regulated payments platform that must ingest records from Kafka partitions with stri
- SF-CERT-ADV-d1s3: Your team is considering an append-only stream for a change data capture pipeline that reads a table the partn
- SF-CERT-ADV-d1s3: During your review a colleague claims that a Snowflake stream stores a copy of every changed row so that consu
- SF-CERT-ADV-d1s3: Your team wants the table behind a view to be readable by a stream, but the view was created before change tra
- SF-CERT-ADV-d1s3: A pipeline owner wants a declarative target that Snowflake keeps fresh without writing the scheduling logic by
- SF-CERT-ADV-d1s3: Your team wants Snowflake to reprocess only the rows that changed since the previous refresh of a large dynami
- SF-CERT-ADV-d1s3: Your platform team wants task execution to scale without sizing a virtual warehouse by hand, and it is choosin
- SF-CERT-ADV-d1s3: Your team has a root task that loads a dimension table and a child task that depends on it, and needs the grap
- SF-CERT-ADV-d1s3: You are a consumer of a Snowpipe Streaming pipeline and need the freshest possible answer, and the team is wri
- SF-CERT-ADV-d1s3: A pipeline has to react to rows as they arrive and then keep a summary table fresh without anyone running the 
- SF-CERT-ADV-d1s4: Your team must ingest a Kafka topic and keep deletions and updates in Snowflake in step with the source. Which
- SF-CERT-ADV-d1s4: You are integrating a Java service outside Snowflake that must run a query and read the result set without ins
- SF-CERT-ADV-d1s4: A healthcare provider must let a hospital query its patient records without moving the data out of the provide
- SF-CERT-ADV-d1s4: Your marketplace provider wants customers to be able to discover and subscribe to its dataset as a product, an
- SF-CERT-ADV-d1s4: Your business team wants colleagues to explore a Snowflake dataset through a small web application with filter
- SF-CERT-ADV-d1s4: Your team needs to move and transform data continuously between systems using a Snowflake-managed runtime rath
- SF-CERT-ADV-d1s4: A Spark job on a data engineering cluster must read a large Snowflake table into a DataFrame and write transfo
- SF-CERT-ADV-d1s4: You are integrating a Python application outside Snowflake that needs to open a session, run a query and fetch
- SF-CERT-ADV-d1s4: Your provider's finance team wants the consumer to run a query whose result depends on the consumer's own regi
- SF-CERT-ADV-d1s4: You are a data engineer who must move a very large table out of Snowflake to S3 as Parquet and wants the expor
- SF-CERT-ADV-d1s4: In your review you want to know whether a shared object can be exposed with a rule that limits which rows each
- SF-CERT-ADV-d1s4: Your team has a Kafka topic with 200 partitions and needs a Snowflake table that reflects both inserts and del
- SF-CERT-ADV-d1s4: A partner organisation has to query the data without taking a copy of it, and an internal service has to run s
- SF-CERT-ADV-d1s5: Your team has 40 TB of Parquet in S3 that must stay in the bucket, and they want Snowflake to query it with a 
- SF-CERT-ADV-d1s5: An analyst queries a large external table and each query scans many objects in the bucket, making the dashboar
- SF-CERT-ADV-d1s5: A reporting tool needs to show the source file name and the row number within that file for every record retur
- SF-CERT-ADV-d1s5: An application does read-modify-write on individual rows and needs the database to reject a duplicate key, whi
- SF-CERT-ADV-d1s5: A team wants the same Iceberg files to be written by Snowflake and read by another engine, and it needs a remo
- SF-CERT-ADV-d1s5: A Snowflake-managed Iceberg table is being replicated to another region and the data engineer must check where
- SF-CERT-ADV-d1s5: Your team must move a large table to cloud storage and needs the exported files to be a specific size so the d
- SF-CERT-ADV-d1s5: You are a data engineer who must reach data that still lives in Redshift, BigQuery and Databricks, and the pla
- SF-CERT-ADV-d1s5: A governance review notes that a team has declared NOT ENFORCED on the primary key of a table and asks whether
- SF-CERT-ADV-d1s5: Your team has files spread across a bucket prefix that already encodes the year and month, and the external ta
- SF-CERT-ADV-d1s5: Your team must give an external analytics engine access to the same Iceberg data Snowflake writes. The team is
- SF-CERT-ADV-d1s5: Your platform team wants the exact file names and version identifiers of the objects in a bucket to be visible
- SF-CERT-ADV-d2s1: Your team must find out why a nightly aggregate query has become slow, and you need to see how much data each 
- SF-CERT-ADV-d2s1: A colleague asks how long the per-query details that Snowsight shows for a query remain available for troubles
- SF-CERT-ADV-d2s1: You are a data engineer with a 2 TB fact table whose report filters on a single date column but still reads a 
- SF-CERT-ADV-d2s1: Your team suspects a large events table is poorly clustered and wants to measure how deeply its rows are sorte
- SF-CERT-ADV-d2s1: The clustering report for a 900 GB fact table shows a high average_overlaps value, and a colleague wants to kn
- SF-CERT-ADV-d2s1: Your BI workload is queuing during the 9 a.m. reporting peak, and the single large warehouse is already at its
- SF-CERT-ADV-d2s1: Your platform team wants queued queries to begin running as soon as possible rather than waiting for a busy cl
- SF-CERT-ADV-d2s1: Your team runs two identical aggregation queries back to back on the same warehouse, and the second returns al
- SF-CERT-ADV-d2s1: Your dashboard submits the same parameterised report every hour, and the underlying data has not changed since
- SF-CERT-ADV-d2s1: A data scientist needs Snowflake to recompute a report because reusing the cached result would hide a change s
- SF-CERT-ADV-d2s1: Your team runs a query that scans a very large table but returns only a handful of rows, and the warehouse is 
- SF-CERT-ADV-d2s1: Your finance lead wants a hard stop on spend from a runaway warehouse during a migration weekend, not just an 
- SF-CERT-ADV-d2s1: A report over a large fact table has become slow, and the query profile shows that almost every micro-partitio
- SF-CERT-ADV-d2s2: Your team runs a Python stored procedure that trains a model in memory and spills to disk on a standard wareho
- SF-CERT-ADV-d2s2: Your team has an existing warehouse and wants to convert it so that Python workloads get the extra memory per 
- SF-CERT-ADV-d2s2: Your team has a multi-terabyte events table and wants to filter it on event_date efficiently, so a clustering 
- SF-CERT-ADV-d2s2: A reviewer asks how many columns should go into the clustering key of a large table, and why the answer is not
- SF-CERT-ADV-d2s2: Your clustering key has two columns, region and customer_id, and a colleague proposes putting customer_id firs
- SF-CERT-ADV-d2s2: Your team cannot recluster a 4 TB table inside the nightly maintenance window, and the table is written to con
- SF-CERT-ADV-d2s2: Your team runs the same stable aggregation every hour for a dashboard, and the source table rarely changes bet
- SF-CERT-ADV-d2s2: Your support application looks up a customer record by primary key millions of times a day on a large, unclust
- SF-CERT-ADV-d2s2: Your warehouse's query acceleration setting lets it lease compute up to five times its own size, and finance i
- SF-CERT-ADV-d2s2: Your team wants a report of the credit consumption of each warehouse over the last quarter, covering only the 
- SF-CERT-ADV-d2s2: Your fact table stores far more columns than any report ever reads, and the finance team wants to understand w
- SF-CERT-ADV-d2s2: Your team can speed up a slow report either by doubling the warehouse size or by making the query selective, a
- SF-CERT-ADV-d2s2: One warehouse runs the night load and the morning reports, and the report users are complaining about the time
- SF-CERT-ADV-d2s3: A nightly task graph failed and you need to know which task broke and what the error was, without re-running t
- SF-CERT-ADV-d2s3: Your team set a TARGET_LAG of fifteen minutes on a dynamic table and the refresh has started taking forty minu
- SF-CERT-ADV-d2s3: Your pipeline needs an alert that fires when a dynamic table falls behind its target lag, without anyone check
- SF-CERT-ADV-d2s3: Your data quality lead wants a check that fails when a column suddenly contains too many nulls, and the team m
- SF-CERT-ADV-d2s3: Your team wants to monitor a metric that none of Snowflake's system data metric functions covers, so a custom 
- SF-CERT-ADV-d2s3: After a data quality check fails, the business needs to know without anyone polling the dashboard, and an on-c
- SF-CERT-ADV-d2s3: Your pipe has been running for a week and the team wants to confirm which files it loaded and when, plus what 
- SF-CERT-ADV-d2s3: A data engineer wants to know whether a stream still has unconsumed changes, because the pipeline's alert and 
- SF-CERT-ADV-d2s3: Your team wants the whole account's data quality health in one view rather than checking each table, and the d
- SF-CERT-ADV-d2s3: Your team wants to see the refresh history of a dynamic table, including when it last refreshed and what each 
- SF-CERT-ADV-d2s3: Your finance lead wants to know what the always-on pipeline is costing, and the pipeline runs on a warehouse t
- SF-CERT-ADV-d2s3: Your team has a task that must not run again until the previous run has finished, and the graph is currently o
- SF-CERT-ADV-d3s1: Your data engineer deleted a staging table by mistake at 09:15, and the audit needs the rows exactly as they w
- SF-CERT-ADV-d3s1: Your compliance team asks how much history a permanent table keeps by default in a standard account, and what 
- SF-CERT-ADV-d3s1: Your team dropped a schema by accident and needs it back, but the retention period on the objects inside it wa
- SF-CERT-ADV-d3s1: A regulator asks how a Snowflake customer recovers data that was permanently deleted once the ordinary retenti
- SF-CERT-ADV-d3s1: A colleague in your team believes that the Fail-safe window is simply a longer Time Travel period, and the rec
- SF-CERT-ADV-d3s1: Your organisation runs a primary Snowflake account in one region and must protect it against the loss of that 
- SF-CERT-ADV-d3s1: Your data engineer asks what a replicated object in a target account actually is, so the team can plan its acc
- SF-CERT-ADV-d3s1: Your compliance team asks whether Snowflake replication can move a warehouse's data between cloud providers, n
- SF-CERT-ADV-d3s1: Your team wants to keep a table's history for 45 days so that a quarterly audit can be answered, and the accou
- SF-CERT-ADV-d3s1: A DBA asks what happens to a table's history if a long-running query is still reading a historical version whi
- SF-CERT-ADV-d3s1: Your team wants to see the exact rows as they were at a given point in time, and a colleague suggests the BEFO
- SF-CERT-ADV-d3s1: Your platform team wants the 90-day retention of Enterprise Edition for a single reporting table without upgra
- SF-CERT-ADV-d3s1: Your team needs a second copy of a table in another account for read-only reporting, and it must not be expose
- SF-CERT-ADV-d3s1: A table was truncated by mistake and the team wants the rows back, and it also needs to know what happens to t
- SF-CERT-ADV-d3s2: Your team wants to know how much of a 3 TB table a filtered query actually has to read. Which storage property
- SF-CERT-ADV-d3s2: A reviewer asks why the storage bill for a wide table in your account is lower than the sum of its raw column 
- SF-CERT-ADV-d3s2: Your team has a poorly clustered fact table and wants the number that shows how much its micro-partitions over
- SF-CERT-ADV-d3s2: Your team must improve the clustering of a table that is written to continuously, and there is no maintenance 
- SF-CERT-ADV-d3s2: Your team needs a development copy of a 4 TB production table for a migration rehearsal and cannot wait for a 
- SF-CERT-ADV-d3s2: After cloning a table, your team changes rows in the clone and wants proof that the production table is untouc
- SF-CERT-ADV-d3s2: Your team clones a schema and the analyst who owns the clone reports that the table-level grants did not carry
- SF-CERT-ADV-d3s2: Your team wants a development environment that reflects production exactly as it was before last week's failed
- SF-CERT-ADV-d3s2: A developer asks why the clone they took at a point in time is missing a table that was created afterwards in 
- SF-CERT-ADV-d3s2: Your team cloned a database and noticed that the cloned table stages are empty, which surprised the engineers 
- SF-CERT-ADV-d3s2: Your team wants a report on how well a table's rows are clustered so that you can decide whether to change the
- SF-CERT-ADV-d3s2: Your team is adding a clustering key to a 3 TB table and a colleague proposes ordering the key columns by desc
- SF-CERT-ADV-d3s2: Your team wants a development environment where the clone shares the source's access model so that permission 
- SF-CERT-ADV-d4s1: Your team wants to label every table with the cost centre that owns it, and the values must be restricted to a
- SF-CERT-ADV-d4s1: An auditor asks which objects in the account a particular tag has been applied to, and whether dropping the ta
- SF-CERT-ADV-d4s1: Your compliance lead wants Snowflake to find sensitive columns on its own rather than relying on engineers to 
- SF-CERT-ADV-d4s1: Your team needs to detect a customer identifier that is not one of Snowflake's built-in categories, and the ru
- SF-CERT-ADV-d4s1: A regulator asks which named user read the customer table last week and which columns they touched, and the re
- SF-CERT-ADV-d4s1: Your data engineer is changing a base table and needs to know which views and downstream models would be affec
- SF-CERT-ADV-d4s1: Your team wants a check that fails when a column suddenly contains too many nulls, and the business has alread
- SF-CERT-ADV-d4s1: Your team needs a metric that none of Snowflake's system data metric functions measures, and the metric must b
- SF-CERT-ADV-d4s1: Your team is rolling out tagging across every schema and wants to know the existing tag assignments before del
- SF-CERT-ADV-d4s1: Your team configures classification from the Trust Center interface and wants to adjust the detection rules la
- SF-CERT-ADV-d4s1: Your team wants a single report showing data quality health across the whole account rather than checking each
- SF-CERT-ADV-d4s1: Your compliance team wants proof that a sensitive column was actually read by a named user last month, and nee
- SF-CERT-ADV-d4s1: Your team wants to know which views depend on a table that is about to be dropped, so the change does not brea
- SF-CERT-ADV-d4s1: The governance team must find every table that holds a customer's personal data and then show where that data 
- SF-CERT-ADV-d4s2: Your team must stop analysts from reading a national identity column while still allowing the compliance team 
- SF-CERT-ADV-d4s2: Your team has written a masking policy and now needs to put it on a column of a table in production. Which com
- SF-CERT-ADV-d4s2: A hospital must tokenise patient identifiers in a service outside Snowflake so that the raw value never enters
- SF-CERT-ADV-d4s2: Your team wants a policy that decides whether a sensitive column may appear in the final result set of a query
- SF-CERT-ADV-d4s2: Your multi-tenant application must show each customer only their own rows, and the rule depends on who is sign
- SF-CERT-ADV-d4s2: A data-sharing arrangement must prevent a statistic being reported for a group too small to protect an individ
- SF-CERT-ADV-d4s2: Your legal team wants a counterparty to run approved analyses over your data without ever querying your tables
- SF-CERT-ADV-d4s2: Your data engineering lead asks which Snowflake feature lets a provider share and federate data that lives out
- SF-CERT-ADV-d4s2: Your team has a masking policy that calls a user-defined function, and the policy is failing at query time. Wh
- SF-CERT-ADV-d4s2: A security reviewer asks whether a masking policy is available on the entry-level Snowflake edition, and a col
- SF-CERT-ADV-d4s2: Your team wants one masking policy to govern every column that carries a given tag, instead of applying a poli
- SF-CERT-ADV-d4s2: Your team wants to confirm which data protection policies are actually in force on a table, without reading ev
- SF-CERT-ADV-d4s2: Your team is designing a clean room and wants the results of a collaborative analysis to reach the other party
- SF-CERT-ADV-d5s1: Your team needs a reusable expression that upper-cases and trims a customer name wherever it is selected, with
- SF-CERT-ADV-d5s1: Your Python UDF behaves differently on the development machine and inside Snowflake, and you want the runtime 
- SF-CERT-ADV-d5s1: Your data platform team needs a function that returns several rows rather than a single value, and it must be 
- SF-CERT-ADV-d5s1: Your finance team needs a bespoke average that ignores negative values, and it must sit alongside SUM and COUN
- SF-CERT-ADV-d5s1: Your team must keep a business rule's implementation hidden from the analysts who use it, so that they can cal
- SF-CERT-ADV-d5s1: Your team wants the same transformation written once and used in SQL, JavaScript and Python pipelines, with th
- SF-CERT-ADV-d5s1: Your governance team wants to reuse a tokenisation routine inside a masking policy rather than duplicating the
- SF-CERT-ADV-d5s1: Your team needs a function that processes a very large input in batches to keep memory use flat, and Snowflake
- SF-CERT-ADV-d5s1: Your team is choosing between a user-defined function and a stored procedure for a multi-step job that must co
- SF-CERT-ADV-d5s1: Your team wants a function that returns one row per input row but also needs access to several input rows at o
- SF-CERT-ADV-d5s1: Your analysts ask whether a function that returns a value can be used inside a GROUP BY, and you need the answ
- SF-CERT-ADV-d5s1: Your team must apply the same masking rule to every column carrying a given tag, and the rule is implemented a
- SF-CERT-ADV-d5s1: Your team is deploying a new version of a business rule function and wants to replace the old one without chan
- SF-CERT-ADV-d5s1: A team has to call a Python function from inside a SQL expression and to combine the rows of a group in a way 
- SF-CERT-ADV-d5s2: Your team needs a Snowflake function that calls a model hosted behind an API Gateway, and the credentials for 
- SF-CERT-ADV-d5s2: A security reviewer asks what a secure external function hides from a user who does not own it, and the answer
- SF-CERT-ADV-d5s2: Your team writes a multi-step procedure with variables, loops and exception handling, and it must be a stored 
- SF-CERT-ADV-d5s2: Your data pipeline writes to two tables and must leave both unchanged if the second step fails part way throug
- SF-CERT-ADV-d5s2: A developer asks which statement starts an explicit transaction in Snowflake, and what the documentation recom
- SF-CERT-ADV-d5s2: Your procedure creates a table and then inserts rows, and the team wants the insert rolled back if it fails. W
- SF-CERT-ADV-d5s2: Your team is unsure whether AUTOCOMMIT is on in their account, because the behaviour of a failed load depends 
- SF-CERT-ADV-d5s2: A procedure writer wants to commit part of the work and roll back the rest, and asks whether Snowflake allows 
- SF-CERT-ADV-d5s2: Your team must call an external service from a Snowflake query, and the remote service expects a specific requ
- SF-CERT-ADV-d5s2: Your team wants a stored procedure to return tabular data that the calling worksheet can select from directly,
- SF-CERT-ADV-d5s2: Your team has a Python procedure that reads a file from a stage and writes rows to a table, and it must run in
- SF-CERT-ADV-d5s2: A colleague claims an external function and a Snowpark stored procedure are the same thing because both can ca
- SF-CERT-ADV-d5s2: A procedure has to reach a remote API to enrich the rows, and two tables have to be changed together or not at
- SF-CERT-ADV-d5s3: Your team ingests a JSON feed whose keys change without notice, and the business wants the whole document stor
- SF-CERT-ADV-d5s3: Your team stores a JSON document in a VARIANT column and must pull the value of a nested key such as customer.
- SF-CERT-ADV-d5s3: A reporting requirement is one row per element of a nested array inside a VARIANT column, so that the elements
- SF-CERT-ADV-d5s3: Your data pipeline reads a JSON feed into a VARCHAR column and the team now wants typed access to the values i
- SF-CERT-ADV-d5s3: Your team must analyse scanned contracts that stay in cloud storage, and the business wants Snowflake to categ
- SF-CERT-ADV-d5s3: Your analysts keep rebuilding the same join and the same revenue calculation for every report, and you want on
- SF-CERT-ADV-d5s3: Your team wants to call a large language model from inside a SQL query so that a pipeline can summarise custom
- SF-CERT-ADV-d5s3: Your team is adding Cortex calls to a nightly pipeline and finance wants to know how the resulting spend is co
- SF-CERT-ADV-d5s3: Your team must turn structured rows back into a JSON document for an API payload, and the column type has to c
- SF-CERT-ADV-d5s3: Your team has a JSON feed that mixes objects and arrays at the top level, and the column must be able to hold 
- SF-CERT-ADV-d5s3: Your team must flatten a JSON document into rows for a report, and the data engineer is about to use FLATTEN i
- SF-CERT-ADV-d5s3: Your semantic view must report revenue that is at most a day out of date, and the definition needs a freshness
- SF-CERT-ADV-d5s3: Your team must share a governed metric definition with a partner organisation so that both sides compute exact
- SF-CERT-ADV-d5s3: A column holds documents in JSON, and the report has to read one field and also list the items inside an array
- SF-CERT-ADV-d5s4: Your team wants its remote Git repository's SQL and notebooks available inside Snowflake with the same history
- SF-CERT-ADV-d5s4: Your analysts write a transformation in Python and want to run it against Snowflake without moving the data in
- SF-CERT-ADV-d5s4: Your pipeline needs to create a table and insert rows with SQL before continuing with a DataFrame transformati
- SF-CERT-ADV-d5s4: Your team wants its dbt models, their definitions and their run history managed inside Snowflake next to the d
- SF-CERT-ADV-d5s4: Your team wants interactive development inside Snowflake where analysts can write and run code against the acc
- SF-CERT-ADV-d5s4: Your team wants a familiar Python-style API over Snowflake data so that pandas code can be reused, without pul
- SF-CERT-ADV-d5s4: Your team must keep the transformation logic in version control and still let Snowflake run it on a schedule e
- SF-CERT-ADV-d5s4: Your platform team wants to know how Snowpark sessions are created so that an application can connect with the
- SF-CERT-ADV-d5s4: Your team has a Python transformation that needs a user-defined aggregate function, and it must be deployed wi
- SF-CERT-ADV-d5s4: Your team wants the same transformation logic to run from SQL, from a Snowpark DataFrame job and from a notebo
- SF-CERT-ADV-d5s4: Your team wants to check what changes a new dbt deployment has made to the warehouse, and the run history is t
- SF-CERT-ADV-d5s4: Your team is standardising on Git for its SQL and notebooks and wants to know which Snowflake commands manage 

## What to hand back

The JSON object, exactly as specified above, with 40 questions in
it. Nothing else except the two short lines of self-check at the end.
