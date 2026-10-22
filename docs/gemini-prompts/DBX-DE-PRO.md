# DBX-DE-PRO — Databricks Certified Data Engineer - Professional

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

- **Exam code:** DBX-DE-PRO
- **Course slug:** dbx-de-pro-databricks-certified-data-engineer-professional
- **Examining body:** Databricks
- **The bank has 212 questions. The floor is 300, so it needs 88 more — this round should bring 40.**

## The published blueprint

Developing Code for Data Processing using Python and SQL (23%)
Data Ingestion & Acquisition (12%)
Data Manipulation (12%)
Monitoring and Alerting (10%)
Cost & Performance Optimization (15%)
Ensuring Data Security and Compliance (8%)
Data Governance (5%)
Debugging and Deploying (10%)
Data Modeling (5%)

## Where the facts come from

- examGuide: https://www.databricks.com/sites/default/files/2026-10/Databricks-Certified-Data-Engineer-Professional-Exam-Guide-9-Oct-2026.pdf
- certificationPage: https://www.databricks.com/learn/certification/data-engineer-professional
- faq: https://www.databricks.com/learn/certification/faq

Write questions that fit the blueprint above. If a question needs a fact the blueprint
does not cover, it does not belong in this bank.

## The lessons, and where the questions go

Put every question into one of these lessons using its source key in "k". Spread the
questions across the lessons in proportion to how much of the syllabus each one covers,
and give every lesson at least one.

- DBX-DE-PRO-d1s1 — 1.1 Declarative Automation Bundles, project structure and dependency troubleshooting   (domain: Domain 1: Developing Code for Data Processing using Python and SQL; 12 questions already)
- DBX-DE-PRO-d1s2 — 1.2 User-defined functions and testing data processing code   (domain: Domain 1: Developing Code for Data Processing using Python and SQL; 13 questions already)
- DBX-DE-PRO-d1s3 — 1.3 Lakeflow Pipelines, Auto Loader and streaming execution models   (domain: Domain 1: Developing Code for Data Processing using Python and SQL; 13 questions already)
- DBX-DE-PRO-d1s4 — 1.4 Lakeflow Jobs, control flow, compute choice and stateful streaming   (domain: Domain 1: Developing Code for Data Processing using Python and SQL; 13 questions already)
- DBX-DE-PRO-d2s1 — 2.1 Multi-format ingestion, Auto Loader schema evolution and incremental CDC   (domain: Domain 2: Data Ingestion & Acquisition; 10 questions already)
- DBX-DE-PRO-d2s2 — 2.2 Sharing, federation and managed connectors for external systems   (domain: Domain 2: Data Ingestion & Acquisition; 13 questions already)
- DBX-DE-PRO-d3s1 — 3.1 Advanced transformations with window functions, joins and aggregations   (domain: Domain 3: Data Manipulation; 13 questions already)
- DBX-DE-PRO-d3s2 — 3.2 VARIANT, AI functions and data quality expectations   (domain: Domain 3: Data Manipulation; 12 questions already)
- DBX-DE-PRO-d4s1 — 4.1 System tables for cost, auditing and workload monitoring   (domain: Domain 4: Monitoring and Alerting; 11 questions already)
- DBX-DE-PRO-d4s2 — 4.2 API, CLI, event logs and Lakehouse alerts   (domain: Domain 4: Monitoring and Alerting; 12 questions already)
- DBX-DE-PRO-d5s1 — 5.1 Managed tables, predictive optimization and Delta layout choices   (domain: Domain 5: Cost & Performance Optimization; 13 questions already)
- DBX-DE-PRO-d5s2 — 5.2 Caching, change data feed, query profiles and clustering versus partitioning   (domain: Domain 5: Cost & Performance Optimization; 12 questions already)
- DBX-DE-PRO-d6s1 — 6.1 Least-privilege access control, ABAC and governed tags   (domain: Domain 6: Ensuring Data Security and Compliance; 10 questions already)
- DBX-DE-PRO-d6s2 — 6.2 Masking, anonymisation, PII controls and retention purging   (domain: Domain 6: Ensuring Data Security and Compliance; 10 questions already)
- DBX-DE-PRO-d7s1 — 7.1 Unity Catalog tags, comments and the permission inheritance model   (domain: Domain 7: Data Governance; 11 questions already)
- DBX-DE-PRO-d8s1 — 8.1 Diagnosing failures and repairing failed job runs   (domain: Domain 8: Debugging and Deploying; 12 questions already)
- DBX-DE-PRO-d8s2 — 8.2 Deploying with bundles, Git folders and CI/CD   (domain: Domain 8: Debugging and Deploying; 10 questions already)
- DBX-DE-PRO-d9s1 — 9.1 Table layout design and dimensional models for analytics   (domain: Domain 9: Data Modeling; 12 questions already)

## The questions already in the bank

Do not write these again. They are cut short so you can see the angle each one takes.

- DBX-DE-PRO-d1s1: A platform team wants one job and one pipeline definition deployed identically to dev, staging and prod from s
- DBX-DE-PRO-d1s1: An engineer declares a job in a bundle and now wants the job cluster size and catalog name to differ between t
- DBX-DE-PRO-d1s1: A data engineering team prefers to define bundle jobs and pipelines as Python objects so that complex configur
- DBX-DE-PRO-d1s1: A job task needs three Python packages: one published on PyPI, one built locally as a wheel file, and one inst
- DBX-DE-PRO-d1s1: A security review flags that job libraries are being installed from the DBFS root, where any workspace user ca
- DBX-DE-PRO-d1s1: A Lakeflow pipeline imports a helper package that the team installs from a notebook at runtime, and the update
- DBX-DE-PRO-d1s1: A pipeline needs a JVM library because it calls a legacy JDBC sink. The platform team insists the pipeline mus
- DBX-DE-PRO-d1s1: A production pipeline breaks after a Databricks Runtime upgrade because the upgrade silently changed the prein
- DBX-DE-PRO-d1s1: A bundle ships a Python wheel that the team builds locally before every deployment. Which artifacts mapping ex
- DBX-DE-PRO-d1s1: A team standardises on uv and pyproject.toml for Python dependency management inside a bundle that also contai
- DBX-DE-PRO-d1s1: A notebook job runs on serverless compute and needs the preinstalled libraries from the machine learning runti
- DBX-DE-PRO-d1s1: A data team wants to manage its Databricks jobs and pipelines with source control, code review and CI/CD, and 
- DBX-DE-PRO-d1s2: A data engineer needs a reusable function that parses a messy customer name into first and last name parts, an
- DBX-DE-PRO-d1s2: A transformation converts a nested JSON column into flat columns using pandas operations, and the same transfo
- DBX-DE-PRO-d1s2: A QA engineer wants to confirm that a refactored transformation still produces the same rows and the same colu
- DBX-DE-PRO-d1s2: A team wants a single transformation function to be unit tested and then reused unchanged by a pipeline and a 
- DBX-DE-PRO-d1s2: A team writes Python unit tests in a Git folder and wants the framework to find them automatically on every ru
- DBX-DE-PRO-d1s2: A reviewer objects that the unit test suite runs its assertions against the production customer table in the m
- DBX-DE-PRO-d1s2: A data engineer writes a helper that returns either the matching table name or a boolean flag depending on the
- DBX-DE-PRO-d1s2: A team wants SQL UDFs that several analysts can call from SQL notebooks, and they ask where the functions and 
- DBX-DE-PRO-d1s2: After running pytest from a notebook cell, the engineering lead cannot find the pass and fail results in the w
- DBX-DE-PRO-d1s2: An engineer wants the same SQL UDF callable from a job task, a pipeline and a BI dashboard so that a business 
- DBX-DE-PRO-d1s2: A reviewer asks why the team stores testable functions outside notebooks instead of in a notebook cell next to
- DBX-DE-PRO-d1s2: A QA pipeline runs a transformation that normalises phone numbers, and the test asserts the result matches a f
- DBX-DE-PRO-d1s2: A team has a validation rule that the built-in functions cannot express, and it runs in an ad hoc query over a
- DBX-DE-PRO-d1s3: A streaming ingest job reads JSON files from cloud storage into a Delta table every five minutes. After a driv
- DBX-DE-PRO-d1s3: A pipeline ingests a high volume of small files and the team notices cloud storage listing costs dominating th
- DBX-DE-PRO-d1s3: Files arrive at an ingestion path out of order, and the pipeline that consumes them computes per-file totals f
- DBX-DE-PRO-d1s3: A gold layer object in a Lakeflow pipeline aggregates daily order totals from a bronze source, and dashboards 
- DBX-DE-PRO-d1s3: A streaming table ingests click events and the team later changes the query to uppercase a field. Existing row
- DBX-DE-PRO-d1s3: A source table is updated and deleted in place by the upstream system, and the pipeline target must reflect th
- DBX-DE-PRO-d1s3: A customer dimension must keep the full history of every address with valid-from and valid-to columns, and the
- DBX-DE-PRO-d1s3: A pipeline runs on a schedule and the team wants to cut compute spend while accepting that new data is picked 
- DBX-DE-PRO-d1s3: A team runs a pipeline that must ingest continuously with the lowest operational overhead and no cluster to si
- DBX-DE-PRO-d1s3: A streaming query in Structured Streaming must apply a MERGE into a Delta target, and the team asks how to get
- DBX-DE-PRO-d1s3: A Structured Streaming query performs an event-time windowed aggregation and the team must bound state growth 
- DBX-DE-PRO-d1s3: An engineer wants the new Lakeflow pipelines framework to interoperate with Spark Declarative Pipelines that t
- DBX-DE-PRO-d1s3: A team must ingest millions of new files a day from cloud storage, and it wants the pipeline to pick them up a
- DBX-DE-PRO-d1s4: A job must load one database partition per iteration, and each iteration should receive a different parameter 
- DBX-DE-PRO-d1s4: A pipeline should run the full refresh task only when the validation task succeeds, and should send a notifica
- DBX-DE-PRO-d1s4: A team wants analysts to run one job for a specific reporting date without editing the job definition. Which m
- DBX-DE-PRO-d1s4: A multi-task job fails in the middle of a nightly run. The team wants to re-run only the failed task and its d
- DBX-DE-PRO-d1s4: A failed task wrote half of its rows before the error, and the team plans to repair the run rather than rerun 
- DBX-DE-PRO-d1s4: A notebook task needs the reporting date, and the team wants that value to be available to the notebook code a
- DBX-DE-PRO-d1s4: A team wants a task that is switched off for one release, but it must keep its configuration and its run histo
- DBX-DE-PRO-d1s4: A team wants a structured streaming query to write the current aggregate into a Unity Catalog managed table on
- DBX-DE-PRO-d1s4: A streaming query must restart cleanly after a driver failure without replaying data it has already written. W
- DBX-DE-PRO-d1s4: A team changes the number of Kafka topics a streaming query subscribes to and then the query fails to restart 
- DBX-DE-PRO-d1s4: An engineer asks where to see how many tasks a job run completed, which ones failed, and how long the run took
- DBX-DE-PRO-d1s4: A production job fails on a job cluster because the cluster specification was too small for the workload. Whic
- DBX-DE-PRO-d1s4: A team runs an ETL job that must scale up for a heavy load and back down to nothing overnight, and it also nee
- DBX-DE-PRO-d2s1: A producer starts sending an extra JSON field after the ingestion pipeline has already run for a week. The tea
- DBX-DE-PRO-d2s1: A bronze table stores raw JSON payloads of varying shape in one string column, and the team wants fast field e
- DBX-DE-PRO-d2s1: A lakehouse table stores payloads in a VARIANT column and the team wants to cluster it by a frequently queried
- DBX-DE-PRO-d2s1: A pipeline reads CSV files whose amount column arrives as text on the first batch and as a whole number on lat
- DBX-DE-PRO-d2s1: A managed database connector is deployed against SQL Server and the team wants to know what runs continuously 
- DBX-DE-PRO-d2s1: A team is sizing the storage cost of a Lakeflow Connect managed database pipeline and wants to know how long e
- DBX-DE-PRO-d2s1: Two companies must analyse each other's sensitive customer data without either side seeing the other's rows. W
- DBX-DE-PRO-d2s1: A platform team wants analysts to query a Snowflake catalog that already holds years of curated tables, withou
- DBX-DE-PRO-d2s1: A pipeline must consume events from Amazon Kinesis and from Google Pub/Sub without writing custom connector co
- DBX-DE-PRO-d2s1: A team wants the source and the target of a CDC pipeline to stay in Iceberg format while the pipeline applies 
- DBX-DE-PRO-d2s2: A source database truncates its change log every hour, and the team needs every change to reach the lakehouse.
- DBX-DE-PRO-d2s2: A security review requires that no database password is stored in a pipeline definition. Which Lakeflow Connec
- DBX-DE-PRO-d2s2: A compliance team wants an audit trail of who read a shared table and when, plus usage tracking for both sides
- DBX-DE-PRO-d2s2: In a clean room, a collaborator can see the column names and column types of the other party's table but not t
- DBX-DE-PRO-d2s2: A law firm has a maximum of eight partner organisations to collaborate with in a sensitive-data project, and t
- DBX-DE-PRO-d2s2: A security review asks whether analysts can write back to the operational database they now query through Lake
- DBX-DE-PRO-d2s2: An engineer must set up federated access to a PostgreSQL server and wants the correct order of objects. Which 
- DBX-DE-PRO-d2s2: A team runs federated queries against a remote MySQL server and notices each query runs on both the Databricks
- DBX-DE-PRO-d2s2: A company wants to share a subset of tables from its Unity Catalog metastore with another Databricks workspace
- DBX-DE-PRO-d2s2: An operations team wants to ingest an Apache Kafka topic continuously using a managed connector with no custom
- DBX-DE-PRO-d2s2: A reviewer asks which OpenSharing capabilities the Databricks-to-Open protocol deliberately leaves out. Which 
- DBX-DE-PRO-d2s2: A platform team must give analysts read access to a federated operational database while keeping the source cr
- DBX-DE-PRO-d2s2: A team must ingest from a PostgreSQL source without writing a pipeline of its own, and the result has to be go
- DBX-DE-PRO-d3s1: A reporting query must show each order row with the running total of spend for that customer in date order. Wh
- DBX-DE-PRO-d3s1: A ranking query orders employees by salary within each department, and two employees share the same salary. Th
- DBX-DE-PRO-d3s1: A nightly query joins a 2-million-row fact table to two dimension tables and the runtime is spending most of i
- DBX-DE-PRO-d3s1: A team must produce identical results from a Spark SQL definition and a PySpark implementation of the same tra
- DBX-DE-PRO-d3s1: A pipeline query joins a very large fact table to a small dimension table and the review asks whether the opti
- DBX-DE-PRO-d3s1: A team wants to reuse one aggregation expression in three different pipelines and unit test it, rather than co
- DBX-DE-PRO-d3s1: A query mixes a high-cardinality customer dimension with a low-cardinality region dimension, and the reviewer 
- DBX-DE-PRO-d3s1: A team applies the same source pattern twice in one pipeline and the second copy drifts from the first after a
- DBX-DE-PRO-d3s1: A data engineer needs a daily revenue figure per region plus each region's share of the total, and the total m
- DBX-DE-PRO-d3s1: A review of a large aggregation finds that the optimizer struggles to plan the query because it combines many 
- DBX-DE-PRO-d3s1: A team is told that one of its queries includes a cross join, and the platform review wants it removed before 
- DBX-DE-PRO-d3s1: An engineer wants a transformation used by two pipelines to behave identically in both, and the reviewer asks 
- DBX-DE-PRO-d3s1: A join over several tables is slow and the team wants to speed it up without changing the data model or the wa
- DBX-DE-PRO-d3s2: A bronze table stores raw JSON payloads of varying shape in one string column, and the team wants efficient st
- DBX-DE-PRO-d3s2: A query reads a nested field out of a VARIANT column, and the team wants the query to return NULL instead of f
- DBX-DE-PRO-d3s2: A team stores a rare event payload in a VARIANT column and wants to filter reports on it every day. Which limi
- DBX-DE-PRO-d3s2: A pipeline must score every incoming support ticket with a sentiment model and store the result in a column of
- DBX-DE-PRO-d3s2: A team calls ai_query against a custom model serving endpoint and receives a permission error. What does the D
- DBX-DE-PRO-d3s2: A pipeline writes support tickets, and the team wants records with a null ticket_id quarantined rather than lo
- DBX-DE-PRO-d3s2: A pipeline dataset has a fail expectation on a not-null count, and an invalid record stops the update. Which s
- DBX-DE-PRO-d3s2: A pipeline owner wants to express a data quality rule in SQL rather than Python. Which syntax applies a constr
- DBX-DE-PRO-d3s2: A reviewer asks which AI function the team should reach for when it needs general model inference against any 
- DBX-DE-PRO-d3s2: A team wants to store an XML document in a semi-structured column and then read a field from it. Which pair of
- DBX-DE-PRO-d3s2: A team wants to keep invalid records for later investigation while still protecting the target table, and the 
- DBX-DE-PRO-d3s2: A pipeline query enriches rows with a model call and the reviewer asks how the response text becomes a column 
- DBX-DE-PRO-d4s1: A data engineer's team must attribute last month's DBU spend to specific jobs and SQL warehouses and find the 
- DBX-DE-PRO-d4s1: An analyst with SELECT on system.billing.usage still gets an error when querying the system catalog. Which gra
- DBX-DE-PRO-d4s1: An administrator wants to reduce the retention period of the billing system table from 365 days to 90 days. Wh
- DBX-DE-PRO-d4s1: An analyst queries system.query.history and every statement_text value comes back as redacted. Which condition
- DBX-DE-PRO-d4s1: A performance engineer wants to know how much of a table each statement actually scanned, including the files 
- DBX-DE-PRO-d4s1: A security team must prove that a specific user read a governed table last quarter and needs a record of every
- DBX-DE-PRO-d4s1: A platform team wants to list every warehouse in the account together with the clusters and pools that back it
- DBX-DE-PRO-d4s1: A compliance analyst wants to know the status of every statement executed in a workspace, including whether it
- DBX-DE-PRO-d4s1: An administrator wants to give the operations team visibility into pipeline health across every workspace in a
- DBX-DE-PRO-d4s1: A reviewer asks whether the region a system table covers includes account-level events as well as workspace-le
- DBX-DE-PRO-d4s1: The platform team must see what the account is spending, audit security events and track job performance acros
- DBX-DE-PRO-d4s2: A platform team wants a scheduled check that pages the on-call engineer when a job's task fails, and it must r
- DBX-DE-PRO-d4s2: An engineer wants to monitor job runs from a terminal in a GitHub Actions job rather than from the workspace U
- DBX-DE-PRO-d4s2: A data engineering team wants to build a monitoring service in Python that inspects job run states and pipelin
- DBX-DE-PRO-d4s2: A reviewer asks which source of truth to query when the team needs historical update outcomes, data quality tr
- DBX-DE-PRO-d4s2: A finance team wants an alert when yesterday's daily spend on serverless jobs exceeds a threshold, and they wa
- DBX-DE-PRO-d4s2: An engineer has just created an alert and wants to check it would fire with today's data before the team relie
- DBX-DE-PRO-d4s2: A team wants to monitor SQL warehouse query health and needs the alert to run on a warehouse that is already p
- DBX-DE-PRO-d4s2: An engineer wants to know whether the notifications for a recurring alert keep firing while the condition stay
- DBX-DE-PRO-d4s2: A team wants an alert that watches a job branch and tells them when the branch took the unexpected path. Which
- DBX-DE-PRO-d4s2: A governance lead wants to confirm that each scheduled alert evaluation ran and whether its notification was d
- DBX-DE-PRO-d4s2: A team wants to monitor streaming lag for a Kafka-backed pipeline and see how far behind the target table is. 
- DBX-DE-PRO-d4s2: A platform team wants the pipeline to call their own runbook automatically when a specific event occurs, witho
- DBX-DE-PRO-d5s1: A data platform team is tired of scheduling compaction jobs by hand and chasing file growth across 200 managed
- DBX-DE-PRO-d5s1: A table carries a ZORDER on its event_date column and the team asks why predictive optimization does not compa
- DBX-DE-PRO-d5s1: A regulated team needs 30 days of time travel on a table before predictive optimization cleans up old files. W
- DBX-DE-PRO-d5s1: A large Delta table receives frequent small MERGE operations that update and delete individual rows, and the t
- DBX-DE-PRO-d5s1: A team is choosing a layout for a table whose access patterns change every quarter, and they do not want to ha
- DBX-DE-PRO-d5s1: A team wants to switch an existing partitioned Delta table over to liquid clustering without a long outage for
- DBX-DE-PRO-d5s1: A platform team manages Iceberg tables and notices that the clustering conversion command is rejected. What do
- DBX-DE-PRO-d5s1: A table was clustered on two columns and the business now only queries on one of them. Which statement describ
- DBX-DE-PRO-d5s1: A team no longer benefits from clustering on a table and wants to simplify it before handover. Which clause re
- DBX-DE-PRO-d5s1: A reviewer asks how the team can confirm that a clustering conversion actually applied to the table. Which two
- DBX-DE-PRO-d5s1: A team wants the simplest table type so that Databricks handles storage, file upgrades and maintenance without
- DBX-DE-PRO-d5s1: A query filters on a column that is neither a partition key nor a clustering key, and the review asks why the 
- DBX-DE-PRO-d5s1: A new table is being designed and the team wants a data layout that can evolve as the analytics change, withou
- DBX-DE-PRO-d5s2: A dashboard repeatedly reads the same narrow slice of a very wide Delta table, and the team wants the repeated
- DBX-DE-PRO-d5s2: A dashboard job runs on a SQL warehouse and the team expects CACHE SELECT to speed it up, but the command has 
- DBX-DE-PRO-d5s2: A downstream job must react to rows that were updated and deleted upstream, not just to new inserts. Which Del
- DBX-DE-PRO-d5s2: A streaming consumer reads the change data feed and must resume exactly where it left off after a restart. Whi
- DBX-DE-PRO-d5s2: A performance engineer finds that a filtered query is reading far more data than it needs, and wants to know h
- DBX-DE-PRO-d5s2: A team is comparing layouts for a table whose query filters changed twice in the last year and which is curren
- DBX-DE-PRO-d5s2: A team wants to read the change feed of a table only once, over a fixed range of versions, with a single batch
- DBX-DE-PRO-d5s2: A reviewer asks which consumers the change data feed supports, and mentions a partner that reads the shared da
- DBX-DE-PRO-d5s2: A team runs a large fact table with 2,000 daily partitions and finds that most queries scan far more files tha
- DBX-DE-PRO-d5s2: An engineer is told that liquid clustering is not compatible with one of the older layout mechanisms. Which me
- DBX-DE-PRO-d5s2: A team plans to cache a subset of a wide table so that a dashboard only pays for the columns it renders. Which
- DBX-DE-PRO-d5s2: A pipeline must process only the rows that changed since its last run, and the audit team needs to know what w
- DBX-DE-PRO-d6s1: A security team must restrict access to a single governed table to the smallest possible group, and the report
- DBX-DE-PRO-d6s1: A data engineer grants SELECT on a catalog to the analysts group, and new schemas and tables are created in th
- DBX-DE-PRO-d6s1: An organisation has hundreds of tables holding personal data and needs one centrally managed rule that masks a
- DBX-DE-PRO-d6s1: A policy author wants to restrict a masking rule to one data steward group while applying it to everyone else.
- DBX-DE-PRO-d6s1: A team wants one masking policy to cover every catalog in the metastore rather than attaching it to each catal
- DBX-DE-PRO-d6s1: A policy condition needs to match tables in any schema tagged for human resources, including schemas tagged la
- DBX-DE-PRO-d6s1: A reviewer asks which mechanism implements the filtering and masking logic inside an ABAC policy. Which answer
- DBX-DE-PRO-d6s1: A workspace has been enabled for Unity Catalog automatically, and a reviewer asks which privileges every works
- DBX-DE-PRO-d6s1: A governance team wants the person who writes a masking policy and the person who manages the data to be diffe
- DBX-DE-PRO-d6s1: The security team wants one rule to protect sensitive data across a whole schema, and it must apply automatica
- DBX-DE-PRO-d6s2: A data engineer applies a column mask whose function takes a STRING parameter to a column stored as INT, and t
- DBX-DE-PRO-d6s2: A masked table slows down after a mask was added to one more column, and the reviewer asks how to limit the pe
- DBX-DE-PRO-d6s2: A company wants to replace customer email addresses with a stable token so that analysts can join on them with
- DBX-DE-PRO-d6s2: A regulated team needs to find every column holding personal data across the catalogue without tagging each on
- DBX-DE-PRO-d6s2: A pipeline must mask personal data as it lands, without a human tagging each column first. Which combination d
- DBX-DE-PRO-d6s2: A compliance team needs to show that records deleted under a right-to-erasure request are no longer retrievabl
- DBX-DE-PRO-d6s2: A reviewer asks what the default retention threshold is for data files removed by VACUUM, and how a team chang
- DBX-DE-PRO-d6s2: A team stores a Structured Streaming checkpoint inside a Delta table directory and finds that VACUUM removes i
- DBX-DE-PRO-d6s2: A team must delete rows automatically once they pass a retention window, and it does not want to schedule a ni
- DBX-DE-PRO-d6s2: A team must combine a per-table column mask with a central rule for many other tables, and the documentation w
- DBX-DE-PRO-d7s1: A governance lead wants analysts to find every table that belongs to a given business area using workspace sea
- DBX-DE-PRO-d7s1: A team tags a catalog with a domain marker and expects the tables inside it to be matched by an ABAC policy. W
- DBX-DE-PRO-d7s1: A reviewer asks which objects in Unity Catalog accept tags. Which list matches the documented set of securable
- DBX-DE-PRO-d7s1: A security team wants to stop analysts from applying their own tags to tables so that the tags used by policie
- DBX-DE-PRO-d7s1: A governance review needs to trace a reported figure in a dashboard back to the tables it came from. Which Uni
- DBX-DE-PRO-d7s1: A reviewer asks which of two grants gives a wider reach, and why. Which comparison matches the inheritance mod
- DBX-DE-PRO-d7s1: A data platform team wants a single place to define who may read a domain, and it expects tables created next 
- DBX-DE-PRO-d7s1: A reviewer asks what a table owner can do that a user holding only SELECT on that table cannot. Which answer m
- DBX-DE-PRO-d7s1: A platform team wants to control how long the files backing a securable object are kept at the storage layer. 
- DBX-DE-PRO-d7s1: A new analyst joins and asks how to work out which assets they should be using. Which combination does the doc
- DBX-DE-PRO-d7s1: The data team wants to organize its Unity Catalog objects so that they can be found and filtered, and it must 
- DBX-DE-PRO-d8s1: A nightly job fails in one task and the team wants the earliest possible confirmation of the cause. Which sour
- DBX-DE-PRO-d8s1: A job runs four tasks and only the second one fails. The team wants to recover with the least extra compute. W
- DBX-DE-PRO-d8s1: A failed task wrote part of its output before the error, and the team is about to run a repair. Which warning 
- DBX-DE-PRO-d8s1: A team needs to re-run a failed load with a different target path, and it wants to change that setting only fo
- DBX-DE-PRO-d8s1: A failed job needs to be re-run against a different partition, and the analyst asks how to pass that value for
- DBX-DE-PRO-d8s1: A shared job cluster is used by three tasks in a failed run, and the team notices a new cluster name in the re
- DBX-DE-PRO-d8s1: A user wants to re-run a job that contains a single task and the repair option is greyed out in the UI. What d
- DBX-DE-PRO-d8s1: A performance engineer suspects a job is spending its time on one stage reading far more data than the filter 
- DBX-DE-PRO-d8s1: A team needs to see which notebooks and tasks failed across a whole workspace over the last month, not only in
- DBX-DE-PRO-d8s1: A notebook task produced its output and the team needs to find the log file that holds the run output, includi
- DBX-DE-PRO-d8s1: A reviewer asks what the Spark UI guidance provides when a driver is the bottleneck. Which entry in the docume
- DBX-DE-PRO-d8s1: A job run has failed and the team must find out which task broke and why, before it goes on to repair the run 
- DBX-DE-PRO-d8s2: A team wants every environment to receive the same job and pipeline definitions from source control, with only
- DBX-DE-PRO-d8s2: An engineer runs bundle deploy for the first time and the CLI reports that the bundle command is not recognise
- DBX-DE-PRO-d8s2: A platform team wants a standard starting point for new projects that already carries the right permissions, s
- DBX-DE-PRO-d8s2: A team wants the configuration in the workspace to stay in step with the bundle files in source control, and i
- DBX-DE-PRO-d8s2: A data platform team is designing its promotion path and needs a place where a merged change lands before prod
- DBX-DE-PRO-d8s2: An engineer has pushed a change from a user Git folder and wants it to reach the production folder after revie
- DBX-DE-PRO-d8s2: A security review flags the long-lived credential stored in the CI pipeline secret store. Which capability doe
- DBX-DE-PRO-d8s2: A team wants a pull request to trigger a bundle deployment for the staging target. Which approach does the bun
- DBX-DE-PRO-d8s2: A developer opens the workspace and wants to version control a notebook so that the change history lives in th
- DBX-DE-PRO-d8s2: A team wants a job to perform Git operations such as syncing a production folder automatically, without a pers
- DBX-DE-PRO-d9s1: A team is designing the gold layer of a lakehouse and wants facts and dimensions to sit in the model the BI to
- DBX-DE-PRO-d9s1: A team must build a fact table and a customer dimension in a Lakeflow pipeline and wants the right dataset typ
- DBX-DE-PRO-d9s1: A dimension key is derived with sha2(natural_key) and the review raises the table layout. What does the docume
- DBX-DE-PRO-d9s1: A team wants an IDENTITY column as the dimension surrogate key and plans to full refresh the dimension every n
- DBX-DE-PRO-d9s1: A table is written incrementally and its files have grown small and uneven in size, which is slowing the queri
- DBX-DE-PRO-d9s1: A reporting team computes net revenue with slightly different SQL in each dashboard and the numbers disagree. 
- DBX-DE-PRO-d9s1: An analyst is building a metric view and asks which components the definition is made of. Which set matches th
- DBX-DE-PRO-d9s1: A team wants to expose a metric that joins an orders table to a customer table and aggregates order counts and
- DBX-DE-PRO-d9s1: A team wants to use a materialized view as the source of a metric view and asks whether that is supported. Whi
- DBX-DE-PRO-d9s1: A lakehouse table is partitioned on a column that does not match the grain of the data, and thousands of tiny 
- DBX-DE-PRO-d9s1: A data modelling review asks how a fact table should reference a dimension, and the team is tempted to copy th
- DBX-DE-PRO-d9s1: A team is shaping its gold layer so that analysts can query it easily, and it wants the events separated from 

## What to hand back

The JSON object, exactly as specified above, with 40 questions in
it. Nothing else except the two short lines of self-check at the end.
