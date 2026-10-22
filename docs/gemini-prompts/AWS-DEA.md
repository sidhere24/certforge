# AWS-DEA — AWS Certified Data Engineer – Associate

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

- **Exam code:** AWS-DEA
- **Course slug:** aws-data-engineer-associate
- **Examining body:** AWS
- **The bank has 226 questions. The floor is 300, so it needs 74 more — this round should bring 40.**

## The published blueprint

Data Ingestion and Transformation (34%)
Data Store Management (26%)
Data Operations and Support (22%)
Data Security and Governance (18%)

## Where the facts come from

- examGuide: https://docs.aws.amazon.com/aws-certification/latest/data-engineer-associate-01/data-engineer-associate-01.html
- practiceExam: https://skillbuilder.aws/category/exam-prep/data-engineer-associate-DEA-C01

Write questions that fit the blueprint above. If a question needs a fact the blueprint
does not cover, it does not belong in this bank.

## The lessons, and where the questions go

Put every question into one of these lessons using its source key in "k". Spread the
questions across the lessons in proportion to how much of the syllabus each one covers,
and give every lesson at least one.

- DEA-C01-d1s1 — 1.1 Perform data ingestion   (domain: Domain 1: Data Ingestion and Transformation (34%); 14 questions already)
- DEA-C01-d1s2 — 1.2 Transform and process data   (domain: Domain 1: Data Ingestion and Transformation (34%); 14 questions already)
- DEA-C01-d1s3 — 1.3 Orchestrate data pipelines   (domain: Domain 1: Data Ingestion and Transformation (34%); 13 questions already)
- DEA-C01-d1s4 — 1.4 Apply programming concepts   (domain: Domain 1: Data Ingestion and Transformation (34%); 13 questions already)
- DEA-C01-d2s1 — 2.1 Choose a data store   (domain: Domain 2: Data Store Management (26%); 13 questions already)
- DEA-C01-d2s2 — 2.2 Understand data cataloging systems   (domain: Domain 2: Data Store Management (26%); 14 questions already)
- DEA-C01-d2s3 — 2.3 Manage the lifecycle of data   (domain: Domain 2: Data Store Management (26%); 13 questions already)
- DEA-C01-d2s4 — 2.4 Design data models and schema evolution   (domain: Domain 2: Data Store Management (26%); 14 questions already)
- DEA-C01-d3s1 — 3.1 Automate data processing by using AWS services   (domain: Domain 3: Data Operations and Support (22%); 13 questions already)
- DEA-C01-d3s2 — 3.2 Analyze data by using AWS services   (domain: Domain 3: Data Operations and Support (22%); 12 questions already)
- DEA-C01-d3s3 — 3.3 Maintain and monitor data pipelines   (domain: Domain 3: Data Operations and Support (22%); 13 questions already)
- DEA-C01-d3s4 — 3.4 Ensure data quality   (domain: Domain 3: Data Operations and Support (22%); 13 questions already)
- DEA-C01-d4s1 — 4.1 Apply authentication mechanisms   (domain: Domain 4: Data Security and Governance (18%); 13 questions already)
- DEA-C01-d4s2 — 4.2 Apply authorization mechanisms   (domain: Domain 4: Data Security and Governance (18%); 14 questions already)
- DEA-C01-d4s3 — 4.3 Ensure data encryption and masking   (domain: Domain 4: Data Security and Governance (18%); 14 questions already)
- DEA-C01-d4s4 — 4.4 Prepare logs for audit   (domain: Domain 4: Data Security and Governance (18%); 14 questions already)
- DEA-C01-d4s5 — 4.5 Understand data privacy and governance   (domain: Domain 4: Data Security and Governance (18%); 12 questions already)

## The questions already in the bank

Do not write these again. They are cut short so you can see the angle each one takes.

- DEA-C01-d1s1: A telemetry team is sizing a new Amazon Kinesis Data Streams pipeline in provisioned mode. The design must abs
- DEA-C01-d1s1: A payments team streams order events into Amazon Kinesis Data Streams and must process every event for a given
- DEA-C01-d1s1: An application polls a Kinesis Data Streams shard and reads records in batches. The engineer must size the rea
- DEA-C01-d1s1: A compliance analyst must be able to replay a Kinesis Data Streams event history for a full year after an inci
- DEA-C01-d1s1: A DynamoDB table backs an operational dashboard, and the team wants every item change replicated into a downst
- DEA-C01-d1s1: A clickstream publisher writes records to an Amazon Data Firehose delivery stream with an Amazon S3 destinatio
- DEA-C01-d1s1: A delivery stream receives order events that each carry a customer identifier. The data team wants every custo
- DEA-C01-d1s1: A backfill must run exactly once at 03:00 UTC on a future date, and the pipeline team does not want a recurrin
- DEA-C01-d1s1: An Amazon S3 bucket notification triggers a Lambda function that writes each uploaded object into a downstream
- DEA-C01-d1s1: A sales organisation keeps pipeline data in Salesforce and the analytics group wants it in Amazon Redshift wit
- DEA-C01-d1s1: A Lambda function must consume records from an Amazon Kinesis data stream, and the operations team wants the f
- DEA-C01-d1s1: A producer publishes each order event once, and three independent consumer applications must each receive thei
- DEA-C01-d1s1: A fleet of vehicles must stream position updates into a data lake every second, and the team wants a service t
- DEA-C01-d1s1: A team must bring an on-premises Oracle database into an AWS database and keep the two in step with each other
- DEA-C01-d1s2: A data team must transform a 60 TB historical dataset with Apache Spark, and the business needs full control o
- DEA-C01-d1s2: A nightly job must read a legacy relational database and write the result into an Amazon S3 data lake. The eng
- DEA-C01-d1s2: An analytics team queries the same 2 TB dataset daily with Amazon Athena. The queries select six of forty colu
- DEA-C01-d1s2: A pipeline transforms records one at a time as they arrive, and the business wants the transformation logic to
- DEA-C01-d1s2: A logistics firm receives telemetry from 200,000 vehicles. The same records must be joined with a slowly chang
- DEA-C01-d1s2: A product team has an Excel export of customer records and wants a repeatable job that reads it, renames colum
- DEA-C01-d1s2: A downstream team needs the processed daily dataset delivered over HTTPS rather than granting them read access
- DEA-C01-d1s2: A streaming platform carries 5,000 records per second of structured orders, 200 events per second of unstructu
- DEA-C01-d1s2: A support team wants to classify free-text customer tickets into a fixed set of categories using a foundation 
- DEA-C01-d1s2: A Glue job fails intermittently with a class cast error, and the team suspects one malformed record among many
- DEA-C01-d1s2: A transformation on Amazon Redshift repeatedly times out because it joins a large fact table to itself with th
- DEA-C01-d1s2: An engineer profiles a transformation job and sees that it spends most of its time opening thousands of very s
- DEA-C01-d1s2: A reporting team wants a single logical view of order lines joined to customer names, and the join currently r
- DEA-C01-d1s2: A team must clean and reshape terabytes of clickstream data every night and load the result into a data lake, 
- DEA-C01-d1s3: A publisher needs a pipeline that reconciles 30 million records every night and must be auditable months later
- DEA-C01-d1s3: A team needs a state machine that validates every upload into a regulated bucket, and the control team require
- DEA-C01-d1s3: A Glue workflow should crawl a new S3 prefix, then load, transform, and publish the data, and the team wants t
- DEA-C01-d1s3: An analytics group already writes its dependency graphs as Python DAGs with Apache Airflow and wants AWS to ru
- DEA-C01-d1s3: A nightly pipeline must keep processing after one record fails validation, and the operations team wants the f
- DEA-C01-d1s3: A pipeline runs 900 independent partition jobs, each taking 30 seconds, and the business wants the total time 
- DEA-C01-d1s3: A streaming pipeline receives device events continuously and the operations team wants a workflow that starts 
- DEA-C01-d1s3: A data platform team wants every pipeline to be serverless so that no servers are patched or scaled, and the t
- DEA-C01-d1s3: A pipeline must alert the on-call engineer the moment a nightly load fails, and the alert must reach several c
- DEA-C01-d1s3: A pipeline team wants to describe a DAG where a failed load does not block the publish step, but the publish s
- DEA-C01-d1s3: A platform team wants a pipeline that must run for months with an auditable history of every state transition,
- DEA-C01-d1s3: A pipeline team must know whether a failed task can be retried safely without duplicating the rows it already 
- DEA-C01-d1s3: A data team needs a scheduler that runs a pipeline of dependent jobs, retries the steps that fail, and shows t
- DEA-C01-d1s4: A Lambda function processes records from a queue and its bursty workload is now throttling other functions in 
- DEA-C01-d1s4: A Lambda function spends most of its time in memory-sensitive work, and the reviewer notes that raising memory
- DEA-C01-d1s4: A Lambda function writes intermediate files that several concurrent invocations must read and update, and the 
- DEA-C01-d1s4: A team wants to define a Lambda function, an Amazon SQS queue, and an AWS IAM role in one declarative document
- DEA-C01-d1s4: A data engineering team has three environments that must have identical resources, and a new engineer created 
- DEA-C01-d1s4: A pipeline team wants every change to the transformation library to be compiled, unit tested, and deployed to 
- DEA-C01-d1s4: An Apache Spark transformation on Amazon EMR takes 90 minutes because one stage groups 40 TB of records by a c
- DEA-C01-d1s4: A pipeline must produce a daily report of the same shape each morning, and the current implementation walks a 
- DEA-C01-d1s4: A team tracks how a source table's data flows through transformation stages into a published report, and wants
- DEA-C01-d1s4: A pipeline runs on a schedule and each run must be identifiable so the team can correlate a load with its code
- DEA-C01-d1s4: A transformation reads a large file and writes one output object per input file, and the runtime is dominated 
- DEA-C01-d1s4: A team's engineers write pipeline logic in Python, SQL, and Bash, and the review board wants a single standard
- DEA-C01-d1s4: A team must write transformation code for a managed pipeline and wants to know what the service expects of tha
- DEA-C01-d2s1: A reporting team wants a warehouse for hourly analytics, and the business cannot predict its query volume beca
- DEA-C01-d2s1: A mobile application backs its user profiles with DynamoDB and its traffic tripled overnight after a marketing
- DEA-C01-d2s1: A retailer keeps five years of clickstream logs as Parquet in Amazon S3 and now wants to run ad-hoc SQL over t
- DEA-C01-d2s1: A Redshift warehouse holds reporting data, but the customer master now lives in an Amazon RDS for PostgreSQL i
- DEA-C01-d2s1: A data lake team must restrict analysts so that one group sees only three columns of a customer table while an
- DEA-C01-d2s1: A data engineering team grants a principal CREATE_TABLE on a database in Lake Formation, and the team still wa
- DEA-C01-d2s1: A support team needs to find the nearest previous support ticket for each new ticket and the search must stay 
- DEA-C01-d2s1: A vector search team must choose between two index families for approximate nearest-neighbour lookup and wants
- DEA-C01-d2s1: A gaming service keeps session state that must be read in microseconds and can tolerate losing the last few se
- DEA-C01-d2s1: A platform team stores table data in Amazon S3 and wants to add transactional updates, schema evolution, and t
- DEA-C01-d2s1: A Redshift table is being reloaded while the analytics team runs the evening dashboard, and the dashboard must
- DEA-C01-d2s1: A partner uploads large shipment files every night over a managed file transfer protocol, and the security tea
- DEA-C01-d2s1: A company stores a graph of suppliers, parts, and orders, and must answer questions that follow many relations
- DEA-C01-d2s2: A data lake has 3,000 Parquet files across 40 S3 prefixes, and no one has written down the schema of any of th
- DEA-C01-d2s2: A nightly crawler finds that a source table has gained two new columns since the previous run, and the analyst
- DEA-C01-d2s2: A table is partitioned by event date and holds two years of daily partitions in the Data Catalog. A query filt
- DEA-C01-d2s2: A company already runs an Apache Hive metastore for its existing tables and wants Lake Formation to govern acc
- DEA-C01-d2s2: Analysts struggle to find the right dataset because they search for business terms like revenue rather than ta
- DEA-C01-d2s2: A Glue job must read from a newly onboarded operational database that is not yet registered in the catalog, an
- DEA-C01-d2s2: A team runs the same queries from Amazon Athena and from an AWS Glue job, and analysts complain that the two d
- DEA-C01-d2s2: A security team needs the metadata in the Data Catalog encrypted at rest with a customer managed AWS KMS key, 
- DEA-C01-d2s2: An AWS Glue crawler stores inferred column statistics for a 500-column fact table, and the query planner uses 
- DEA-C01-d2s2: A governance team wants to control who may read the catalog metadata itself, and it must distinguish readers o
- DEA-C01-d2s2: A new engineer wants to know which tables the data lake exposes, which partitions exist for one of them, and w
- DEA-C01-d2s2: A crawler must reach a data source that the Lake Formation administrator registered as a data location, and th
- DEA-C01-d2s2: The catalog holds 40,000 tables across 300 databases, and engineers complain that listing the contents of a da
- DEA-C01-d2s2: A team has thousands of files in S3 and needs a single catalogue that describes the tables so that Athena can 
- DEA-C01-d2s3: A lake holds seven years of telemetry in Amazon S3, and analysts query the last 30 days daily while older data
- DEA-C01-d2s3: A bucket has S3 Versioning enabled and the pipeline deletes an object before the agreed retention period ends.
- DEA-C01-d2s3: A DynamoDB table stores session rows with an expiry epoch timestamp, and the team wants expired rows removed w
- DEA-C01-d2s3: A warehouse team has finished curating a table and must place the result back in the lake so that the analytic
- DEA-C01-d2s3: A data lake keeps raw extracts from a partner who signed a five-year retention term, and the compliance team m
- DEA-C01-d2s3: A legal hold is placed on a set of objects while an investigation is open, and the business must be able to se
- DEA-C01-d2s3: A pipeline's output objects are read every day for a month and then never again, and the owners cannot predict
- DEA-C01-d2s3: A bucket is versioned and holds objects with current and noncurrent versions. The business wants old versions 
- DEA-C01-d2s3: A Redshift table holds two years of events and the team must archive 18 months of them to the lake while keepi
- DEA-C01-d2s3: A regulated dataset must be recoverable from a second Region within four hours after a regional failure, and t
- DEA-C01-d2s3: A platform team must remove customer records that a privacy request covers, but the same objects also hold aud
- DEA-C01-d2s3: An operations review asks whether the nightly load has been running on time for the last quarter. The data tea
- DEA-C01-d2s3: A compliance team must keep seven years of records, read them rarely, and restore them within minutes rather t
- DEA-C01-d2s4: A 4 TB Redshift fact table is queried every hour with a filter on event_date and joined to a 200 GB dimension 
- DEA-C01-d2s4: A producer team wants to add a new column to a table that four downstream consumers read. The team must know b
- DEA-C01-d2s4: A team is moving an on-premises Oracle data warehouse into Amazon Redshift and must reproduce the tables, type
- DEA-C01-d2s4: A DynamoDB table serves a mobile app that always looks up an account by its tenant identifier and then by the 
- DEA-C01-d2s4: A data platform team must show a regulator which source records fed a published report after a rule change. Th
- DEA-C01-d2s4: A search team wants to find documents that mean something similar to a question, and the documents must be emb
- DEA-C01-d2s4: A team stores customer documents in Amazon S3 and wants a grounded assistant that answers questions from those
- DEA-C01-d2s4: A lakehouse table is read with a date filter every hour, and each day of data is stored in its own S3 prefix. 
- DEA-C01-d2s4: A team has a source table whose schema has grown a nullable column, and consumers must keep working while the 
- DEA-C01-d2s4: A warehouse team is choosing how to distribute a 9 TB fact table across a Redshift cluster, and the fact rows 
- DEA-C01-d2s4: A Redshift table stores a wide set of numeric columns that are mostly zero or absent, and each scan reads far 
- DEA-C01-d2s4: A governance lead wants a table registered so that only two columns are visible to one group and the full tabl
- DEA-C01-d2s4: A team must trace which upstream column values produced an incorrect figure in a published table, and the pipe
- DEA-C01-d2s4: A team wants the catalogue to describe new partitions of an existing table as the data lands, without hand-wri
- DEA-C01-d3s1: A team has 40 scheduled pipelines already written as Apache Airflow DAGs in Python, and they want AWS to run t
- DEA-C01-d3s1: A scheduled MWAA DAG failed at 02:00 and the on-call engineer needs to know which task failed and why. The tea
- DEA-C01-d3s1: A Lambda function must list the objects in a bucket and then start an AWS Glue job, and the team refuses to st
- DEA-C01-d3s1: A team must run a large Apache Spark transformation with full control over the cluster, the instance types, an
- DEA-C01-d3s1: A Redshift cluster loads and transforms data with a Python function defined inside the warehouse. The team has
- DEA-C01-d3s1: A data platform team publishes a daily dataset to a partner application and must version the contract, throttl
- DEA-C01-d3s1: A pipeline receives raw survey responses with inconsistent column names and mixed date formats, and the team m
- DEA-C01-d3s1: An analyst needs an answer about last quarter's revenue without provisioning anything, and the query must read
- DEA-C01-d3s1: A team needs one small function to run every hour and write a summary row to Amazon S3, and it must not requir
- DEA-C01-d3s1: A team must reconcile the nightly warehouse load, and the business wants the cost to stay close to zero on the
- DEA-C01-d3s1: An analyst asks why a scheduled load did not run. The team uses EventBridge to start the job and must prove wh
- DEA-C01-d3s1: A Glue job fails because the source table gained a column, and the team needs the job to read the new column w
- DEA-C01-d3s1: A team wants each new file that lands in S3 to start the correct pipeline automatically, with several stages c
- DEA-C01-d3s2: An analyst needs an ad-hoc answer about last month's orders in files stored in Amazon S3, and the result must 
- DEA-C01-d3s2: A data scientist needs to join two large datasets with custom Python logic and has run out of plain SQL, but t
- DEA-C01-d3s2: A reporting team runs the same nightly aggregate on a large Redshift table and wants the result computed once 
- DEA-C01-d3s2: A business team needs a dashboard that refreshes each morning from the daily orders table, and the analysts mu
- DEA-C01-d3s2: A dataset has a column that should never be blank, and the team wants the pipeline to stop when the rule is br
- DEA-C01-d3s2: A team must average the last seven days of revenue for every customer on every day of the year, and the figure
- DEA-C01-d3s2: A finance team reports revenue by month and by product, and the analyst wants one row per month with a separat
- DEA-C01-d3s2: A team is choosing between a serverless query service and a provisioned warehouse for a workload with a fixed 
- DEA-C01-d3s2: A pipeline loads daily orders into Amazon S3 and the analysts must confirm that no order_id is missing and tha
- DEA-C01-d3s2: A nightly load writes rows whose event_date column holds several different formats, and the queries break when
- DEA-C01-d3s2: An Athena workgroup must keep the newest engine version without a manual upgrade each quarter, and the analyst
- DEA-C01-d3s2: A team must confirm that a source table and a reference table agree before a report is published, and it must 
- DEA-C01-d3s3: A compliance auditor asks for the evidence of every data export that ran in the last six months, and the team 
- DEA-C01-d3s3: A pipeline team must be told within a minute when the nightly Glue job fails, and the on-call engineer does no
- DEA-C01-d3s3: A Glue job's runtime has doubled since last week, and the engineer must find the stage that is responsible wit
- DEA-C01-d3s3: An EMR cluster processes a large workload and the team must keep every log for seven years to satisfy an audit
- DEA-C01-d3s3: A security reviewer asks who changed the schedule of a production Glue job last week. The team needs the API c
- DEA-C01-d3s3: A nightly Glue workflow fails because the crawler never registered the new partition. The engineer must confir
- DEA-C01-d3s3: A team must analyse a year of application logs stored in Amazon S3 with SQL, without moving the files or provi
- DEA-C01-d3s3: An operations team wants the API calls of every account in its organization written to one place, and a compli
- DEA-C01-d3s3: A data platform must record its own configuration decisions so that an auditor can reconstruct who changed the
- DEA-C01-d3s3: An engineer must investigate an application failure across many log groups at once and needs to search by a fi
- DEA-C01-d3s3: A security team needs to search the organisation's API activity with SQL rather than downloading event files, 
- DEA-C01-d3s3: An EMR job is failing with a permissions error on an S3 path, and the team must confirm which service principa
- DEA-C01-d3s3: A team must know when a nightly pipeline has failed and be able to show the history of the API calls that chan
- DEA-C01-d3s4: A nightly load writes a customer_id column that must always be populated, and the team wants bad rows quaranti
- DEA-C01-d3s4: A data team must formalise an expectation that every order has a customer_id and that every order_id appears e
- DEA-C01-d3s4: A pipeline has two tables that should agree, and analysts report occasional mismatches on the same customer. T
- DEA-C01-d3s4: An ETL job must check that the orders table has no duplicate order_id before publishing it, and the rule has t
- DEA-C01-d3s4: A team must check a 40 TB table for a rule that almost always holds, but a full scan of every row is too expen
- DEA-C01-d3s4: A Spark job groups 3 billion records by customer_id, and 90 percent of the runtime is spent on a single very l
- DEA-C01-d3s4: A join between a 3 TB fact table and a 40 MB dimension table on Amazon EMR runs slowly because the fact table 
- DEA-C01-d3s4: A ruleset that checks order counts is passing, but the counts suddenly fall by half for three days and then re
- DEA-C01-d3s4: A team must state a rule that a column contains no more than 200 distinct values, and a second rule that the c
- DEA-C01-d3s4: A profile job on a 12 TB table must finish inside the nightly window, and the team wants a representative view
- DEA-C01-d3s4: A DQDL rule failed on 0.5 percent of rows and the team wants those rows removed from the published table rathe
- DEA-C01-d3s4: A streaming pipeline must reject records whose amount field is negative before they reach the sink, and the ch
- DEA-C01-d3s4: A pipeline must stop publishing a dataset when its completeness drops, and the rules have to be written in a l
- DEA-C01-d4s1: A pipeline's AWS Glue job reads one bucket and writes to another, and the platform team wants no access key in
- DEA-C01-d4s1: A team stores a database password in AWS Secrets Manager and must rotate it on a schedule without anyone editi
- DEA-C01-d4s1: An analytics endpoint in a private subnet must accept connections only from the pipeline subnet and nothing el
- DEA-C01-d4s1: Several analysts need the same read access to a reporting bucket, and the team wants to manage that grant once
- DEA-C01-d4s1: A security team wants to give a partner account access to objects in a specific prefix of a shared bucket, wit
- DEA-C01-d4s1: A team is choosing between running a database on Amazon EC2 and using a managed service, and the deciding fact
- DEA-C01-d4s1: A data science group needs a shared place for notebooks, shared datasets, and shared compute, and it must be p
- DEA-C01-d4s1: An AWS Lambda function needs to read one table in Amazon DynamoDB, and the team wants the function's permissio
- DEA-C01-d4s1: A pipeline connects to a third-party API from inside a VPC, and the network team wants the traffic to leave th
- DEA-C01-d4s1: A deployment pipeline authenticates to AWS from a CI runner, and the team wants no long-lived access key store
- DEA-C01-d4s1: An application reads a configuration value that is not a secret, and the team wants it stored centrally with t
- DEA-C01-d4s1: A team has two services that each need to call a third service, and the platform group wants a single place to
- DEA-C01-d4s1: An audit asks how the team knows which principal signed a request to an AWS service last quarter, and who that
- DEA-C01-d4s2: A role's policy allows s3:GetObject on one bucket and a resource policy on a second bucket also allows the rol
- DEA-C01-d4s2: A team wants analysts to read objects under the reports prefix of a bucket and nothing else, and the AWS manag
- DEA-C01-d4s2: A lakehouse has 4,000 tables, and the security team must let every table tagged with its data owner remain rea
- DEA-C01-d4s2: A regulatory rule says analysts may see the country column of a customer table but not the date of birth colum
- DEA-C01-d4s2: A warehouse team must let a reporting role read one schema of an Amazon Redshift cluster, and the role must be
- DEA-C01-d4s2: A data engineer must let an Athena query read a table whose data is stored in Amazon S3. The engineer already 
- DEA-C01-d4s2: A team must connect a Java service to a PostgreSQL database in Amazon RDS, and the credentials must not sit in
- DEA-C01-d4s2: A reviewer challenges a policy that allows s3:PutObject, s3:DeleteObject, and s3:GetObject on a bucket because
- DEA-C01-d4s2: A principal can reach a bucket through two paths, and one of them is blocked by a permission boundary on the r
- DEA-C01-d4s2: A governance team wants a rule that lets a principal reach a resource only when the principal's team tag match
- DEA-C01-d4s2: A catalog has 30 databases, and each one is granted to a different set of teams by the data lake administrator
- DEA-C01-d4s2: A principal calls an AWS API and no policy explicitly denies the call, but the applicable policies contain no 
- DEA-C01-d4s2: An application server reads a secret at run time, and the team wants the secret's value to be encrypted at res
- DEA-C01-d4s2: A data platform team must let analysts reach the curated tables without giving each of them full access to the
- DEA-C01-d4s3: A compliance rule says only the data security team may decrypt the objects, and the key policy that enforces i
- DEA-C01-d4s3: A partner account must decrypt objects that a producer account shares with it, but the producer does not want 
- DEA-C01-d4s3: A bucket encrypts every object with a customer managed KMS key, and the KMS request charges have become the la
- DEA-C01-d4s3: A report must show a customer's region but never their date of birth, and the column must stay in the output s
- DEA-C01-d4s3: A pipeline moves data from an on-premises database to Amazon S3 and the security team requires that the payloa
- DEA-C01-d4s3: A team must encrypt the objects it writes with its own key, and the policy on that key must allow a specific K
- DEA-C01-d4s3: A team needs to sign data with a private key and let any recipient verify it with a public key that the recipi
- DEA-C01-d4s3: A security review asks whether the objects in a shared bucket remain encrypted for the partner account that re
- DEA-C01-d4s3: A data engineer needs to encrypt a local file before sending it to an S3 bucket, and the key must be one that 
- DEA-C01-d4s3: An audit requires that every object written to a bucket be encrypted and that the key used for it is visible i
- DEA-C01-d4s3: A pipeline reads from a private endpoint inside a VPC, and the team must prove that the payload was protected 
- DEA-C01-d4s3: A pipeline must copy masked customer identifiers into a dataset that a wider team can read, and the source col
- DEA-C01-d4s3: A team holds a customer managed KMS key that encrypts 40 buckets, and the audit asks how the usage of that key
- DEA-C01-d4s3: A team must find personal data scattered across an S3 bucket and protect the bucket's objects with a key that 
- DEA-C01-d4s4: A reviewer asks for the API calls that were made against an Amazon S3 bucket over the last year, and the team 
- DEA-C01-d4s4: An application writes structured logs to Amazon CloudWatch Logs, and the support team needs to find every line
- DEA-C01-d4s4: A compliance team wants the API activity of every account in the organization written to a single place, and t
- DEA-C01-d4s4: An EMR cluster writes a large volume of framework logs, and the audit requires them to be kept for seven years
- DEA-C01-d4s4: The compliance team keeps the log files of retired pipelines in an Amazon S3 bucket and now wants to run ad-ho
- DEA-C01-d4s4: A team must search recent application logs by a structured field and then plot the counts over time in a dashb
- DEA-C01-d4s4: An auditor asks whether the pipeline's own writes to a protected bucket were attempted during a given period. 
- DEA-C01-d4s4: An application writes its own diagnostics to Amazon CloudWatch Logs, and the compliance team wants those entri
- DEA-C01-d4s4: A compliance rule requires that every API call that changes a role in a protected account is written somewhere
- DEA-C01-d4s4: A team must react to security-relevant API calls as they happen, and the reaction must run inside the account 
- DEA-C01-d4s4: A platform team must centralise the logs of many pipelines in one searchable place, and the volumes are large 
- DEA-C01-d4s4: An auditor asks what the platform did at 03:14 on a particular night, and the answer must come from the pipeli
- DEA-C01-d4s4: A team must prove that a compliance query was answered from the original log data rather than from a summary t
- DEA-C01-d4s4: A regulator asks for seven years of API activity that the company must be able to query and prove was never al
- DEA-C01-d4s5: A retailer stores customer records in Amazon S3 and must find out where personal data sits across those bucket
- DEA-C01-d4s5: A legal analyst needs to detect a company-specific employee identifier format that Macie does not recognise ou
- DEA-C01-d4s5: A hospital group must let a research partner query its patient outcomes dataset without the hospital copying t
- DEA-C01-d4s5: A customer requires that its data and every copy of it stay inside an approved set of Regions, and the pipelin
- DEA-C01-d4s5: An auditor asks to see when the encryption setting of a reporting bucket was changed and who made the change a
- DEA-C01-d4s5: A data science group must share a defined set of catalogues, datasets, and models with a partner team without 
- DEA-C01-d4s5: A company operates in two countries and must keep each country's data in its own jurisdiction, with the abilit
- DEA-C01-d4s5: A governance team must let a consumer read shared Redshift data without being able to write to it or to read t
- DEA-C01-d4s5: A privacy lead has found personal data in a bucket and must ensure that only approved analysts can query it, w
- DEA-C01-d4s5: A governance framework must state who owns each dataset, what it may be used for, and who approved the sharing
- DEA-C01-d4s5: A company must show that personal data found in an S3 bucket was not reachable by an unintended account during
- DEA-C01-d4s5: A governance framework must state how each dataset is classified, which sharing pattern its classification per

## What to hand back

The JSON object, exactly as specified above, with 40 questions in
it. Nothing else except the two short lines of self-check at the end.
