# GCP-ADP — Associate Data Practitioner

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

- **Exam code:** GCP-ADP
- **Course slug:** gcp-adp
- **Examining body:** Google Cloud
- **The bank has 232 questions. The floor is 300, so it needs 68 more — this round should bring 40.**

## The published blueprint

Data Preparation and Ingestion (~30%)
Data Analysis and Presentation (~27%)
Data Pipeline Orchestration (~18%)
Data Management (~25%)

## Where the facts come from

- examGuide: https://services.google.com/fh/files/misc/v1.0_associate_data_practitioner_exam_guide_english.pdf
- sampleQuestions: https://docs.google.com/forms/d/e/1FAIpQLScnT9BGAkP_XzaGCtpUqKktIXhr65VkeJrxEL4jT3cMvwYZmw/viewform
- certificationPage: https://cloud.google.com/learn/certification/data-practitioner

Write questions that fit the blueprint above. If a question needs a fact the blueprint
does not cover, it does not belong in this bank.

## The lessons, and where the questions go

Put every question into one of these lessons using its source key in "k". Spread the
questions across the lessons in proportion to how much of the syllabus each one covers,
and give every lesson at least one.

- GCP-ADP-d1s1 — 1.1 Prepare and process data   (domain: Domain 1: Data Preparation and Ingestion; 22 questions already)
- GCP-ADP-d1s2 — 1.2 Extract and load data into storage systems   (domain: Domain 1: Data Preparation and Ingestion; 22 questions already)
- GCP-ADP-d2s1 — 2.1 Analyze data with BigQuery and Jupyter notebooks   (domain: Domain 2: Data Analysis and Presentation; 21 questions already)
- GCP-ADP-d2s2 — 2.2 Visualize data and create dashboards in Looker   (domain: Domain 2: Data Analysis and Presentation; 21 questions already)
- GCP-ADP-d2s3 — 2.3 Define, train, evaluate and use ML models   (domain: Domain 2: Data Analysis and Presentation; 21 questions already)
- GCP-ADP-d3s1 — 3.1 Design and implement simple data pipelines   (domain: Domain 3: Data Pipeline Orchestration; 21 questions already)
- GCP-ADP-d3s2 — 3.2 Schedule, automate and monitor data processing tasks   (domain: Domain 3: Data Pipeline Orchestration; 21 questions already)
- GCP-ADP-d4s1 — 4.1 Configure access control and governance   (domain: Domain 4: Data Management; 21 questions already)
- GCP-ADP-d4s2 — 4.2 Configure lifecycle management   (domain: Domain 4: Data Management; 20 questions already)
- GCP-ADP-d4s3 — 4.3 Identify high availability and disaster recovery strategies   (domain: Domain 4: Data Management; 21 questions already)
- GCP-ADP-d4s4 — 4.4 Apply security measures and ensure compliance   (domain: Domain 4: Data Management; 21 questions already)

## The questions already in the bank

Do not write these again. They are cut short so you can see the angle each one takes.

- GCP-ADP-d1s1: A data engineer receives raw clickstream event files and lands them unchanged in BigQuery. The team then uses 
- GCP-ADP-d1s1: An operations analyst is designing a pipeline that must clean and standardize records before the results enter
- GCP-ADP-d1s1: A governance team requires a staging area for source records, then a separate curated layer for analysts. The 
- GCP-ADP-d1s1: A business analyst needs to combine files from several systems, map fields, and schedule the flow without writ
- GCP-ADP-d1s1: An engineering team must run one Apache Beam codebase for both scheduled batch jobs and continuous event strea
- GCP-ADP-d1s1: During a customer data quality review, you find that 12% of records have no postal code. Which data quality di
- GCP-ADP-d1s1: While reconciling customer records from two source systems, you find that the same customer has different spel
- GCP-ADP-d1s1: A data preparation check identifies three rows in an orders table that share the same order ID. Which data qua
- GCP-ADP-d1s1: You are preparing a customer summary and need a query that returns each distinct row only once. Which SQL clau
- GCP-ADP-d1s1: During report preparation, a customer phone field contains NULL values. You need a SQL function that supplies 
- GCP-ADP-d1s1: A data practitioner has received a new source dataset and must assess its quality before building downstream t
- GCP-ADP-d1s1: A records-management team finds that country labels such as USA, U.S., and United States refer to the same cou
- GCP-ADP-d1s1: A warehouse table contains repeated customer keys and timestamps. The team must remove duplicate rows while re
- GCP-ADP-d1s1: A publisher needs to clean a continuous stream of incoming messages before each event is written to BigQuery. 
- GCP-ADP-d1s1: A Data Fusion user needs to inspect sampled rows and design data-cleaning transformations before placing them 
- GCP-ADP-d1s1: A data practitioner is preparing a customer dataset for downstream analytics and needs evidence about its stru
- GCP-ADP-d1s1: A healthcare analyst must clean a dataset containing patient identifiers while retaining the ability to join r
- GCP-ADP-d1s1: A data engineer is validating a pipeline that may be retried after a transient failure. Repeated executions mu
- GCP-ADP-d1s1: A data team must move several petabytes from an on-premises data center to a cloud environment. The available 
- GCP-ADP-d1s1: A cloud data engineer must configure recurring transfers from an Amazon S3 bucket into a destination Cloud Sto
- GCP-ADP-d1s1: A team must pull data from a MySQL database and a Cloud Storage bucket into BigQuery, and the business wants t
- GCP-ADP-d1s1: A cleansing pipeline must run every hour and then hand its clean output to several downstream jobs, and the bu
- GCP-ADP-d1s2: A data practitioner is preparing a large clickstream export for BigQuery and needs a storage format that suppo
- GCP-ADP-d1s2: A streaming service emits records independently and needs a row-based file format that carries its own schema 
- GCP-ADP-d1s2: A reporting team receives a flat, plain-text table from a business partner. The file has delimited rows and he
- GCP-ADP-d1s2: An application team is reviewing semi-structured event payloads that operators need to read and troubleshoot. 
- GCP-ADP-d1s2: A data practitioner has a local CSV file and must load its contents into a BigQuery table while retaining cont
- GCP-ADP-d1s2: A data engineer at a retail company must upload a nested local report directory to a Cloud Storage bucket for 
- GCP-ADP-d1s2: A logistics company needs to transfer 500 TB from an on-premises data center over a slow network link. The tea
- GCP-ADP-d1s2: An analyst must configure recurring loads from Cloud Storage and a supported SaaS application into BigQuery da
- GCP-ADP-d1s2: A database administrator must migrate an on-premises MySQL database to Cloud SQL while keeping cutover time lo
- GCP-ADP-d1s2: A global retailer needs a relational database that distributes data across regions, supports synchronous repli
- GCP-ADP-d1s2: Which database is a managed document database for mobile and web apps?
- GCP-ADP-d1s2: Which service is a wide-column NoSQL database for high-throughput key-based access?
- GCP-ADP-d1s2: An application team must operate relational database instances for MySQL, PostgreSQL, and SQL Server with Goog
- GCP-ADP-d1s2: A data engineering team needs a low-cost location for raw files in any format before downstream analytics. The
- GCP-ADP-d1s2: A compliance policy requires a workload to remain within one selected geographic region while gaining replicat
- GCP-ADP-d1s2: A data engineering team must store a regulated dataset in two customer-selected geographic regions. The archit
- GCP-ADP-d1s2: A cloud architect is placing a latency-sensitive application resource in a single zone. The deployment must re
- GCP-ADP-d1s2: A reporting team must query CSV files already stored in Cloud Storage without creating a managed copy in BigQu
- GCP-ADP-d1s2: A telemetry platform needs to send a continuous, high-volume event stream into BigQuery. The ingestion design 
- GCP-ADP-d1s2: A data platform stores source files in a Cloud Storage bucket and creates BigQuery external tables over them. 
- GCP-ADP-d1s2: A partner drops a 200 GB CSV each night into a Cloud Storage bucket, and the analytics team needs the rows in 
- GCP-ADP-d1s2: A business wants click events in BigQuery within seconds of the browser reporting them, and it also wants the 
- GCP-ADP-d2s1: A BigQuery analyst summarizes sales by product category and needs to retain only groups whose total revenue ex
- GCP-ADP-d2s1: A data practitioner combines customer records with qualifying order records in BigQuery. The team needs one ou
- GCP-ADP-d2s1: A reporting team must preserve every customer row while enriching it with recent order details from a second B
- GCP-ADP-d2s1: An analyst ranks transactions within each account partition and needs a distinct sequential position for every
- GCP-ADP-d2s1: A BigQuery query first calculates regional revenue in a subquery, then joins that result to customer details. 
- GCP-ADP-d2s1: An analyst is building a BigQuery report that ranks orders within each customer account and then keeps only th
- GCP-ADP-d2s1: A BigQuery query receives a column containing several tags, such as ["priority", "online", "gift"]. The analys
- GCP-ADP-d2s1: A reporting query needs to preserve several order values from each customer as one array rather than as separa
- GCP-ADP-d2s1: A trend report groups sales events by calendar month, but the event table stores full timestamps. The analyst 
- GCP-ADP-d2s1: A data pipeline contains a text field that may include values incompatible with the target numeric type. The t
- GCP-ADP-d2s1: A data analyst must estimate the cost of a large BigQuery query before running it in production. The query sho
- GCP-ADP-d2s1: An analyst runs SELECT * FROM orders LIMIT 10 and notices that the bytes scanned remain the same as before the
- GCP-ADP-d2s1: A data practitioner is optimizing a BigQuery report that currently uses SELECT *. Replacing the wildcard with 
- GCP-ADP-d2s1: How does a filter on a partitioned column reduce query cost?
- GCP-ADP-d2s1: A BigQuery table contains repeated values in a country column, and analysts frequently filter by country. A pr
- GCP-ADP-d2s1: A data analyst opens a managed Jupyter notebook in Google Cloud and needs to run BigQuery queries with Google 
- GCP-ADP-d2s1: An analyst is working in a Jupyter notebook and wants to execute a BigQuery SQL statement, then load its retur
- GCP-ADP-d2s1: A data practitioner has a pandas DataFrame containing analysis results and needs to create a chart that appear
- GCP-ADP-d2s1: A practitioner finishes an analysis in a Jupyter notebook and needs teammates to access the results later with
- GCP-ADP-d2s1: A BigQuery query must estimate the number of distinct values across a very large table while keeping memory an
- GCP-ADP-d2s1: An analyst explores a partitioned BigQuery table interactively from a notebook, and the team needs to know the
- GCP-ADP-d2s2: An analyst needs a governed semantic layer with reusable dimensions, measures, joins, and access rules defined
- GCP-ADP-d2s2: A product team wants to launch a self-service dashboard quickly using a connected spreadsheet or BigQuery tabl
- GCP-ADP-d2s2: While reviewing a LookML project, a developer encounters a field intended to group results or filter records, 
- GCP-ADP-d2s2: A LookML model needs a calculated field that returns an aggregate, such as total revenue or the number of orde
- GCP-ADP-d2s2: During a LookML review, a developer finds primary_key: yes on a dimension used in a view. What does this setti
- GCP-ADP-d2s2: As a Looker administrator, you need to identify the LookML object that provides a queryable starting point by 
- GCP-ADP-d2s2: As a Looker developer, you are creating a logical table with dimensions, measures, and joins. Which LookML fil
- GCP-ADP-d2s2: A Looker analyst needs to add a measure that counts rows in a view, with the ability to count distinct records
- GCP-ADP-d2s2: While developing a LookML field, a developer needs to specify the database expression that Looker should use w
- GCP-ADP-d2s2: A Looker report displays revenue and margin values, and the analyst wants currency and percentage formats appl
- GCP-ADP-d2s2: A Looker dashboard user clicks a measure to inspect the records behind its value. Which LookML parameter shoul
- GCP-ADP-d2s2: A Looker analyst must ensure that each viewer sees only rows permitted by a user attribute. Which LookML param
- GCP-ADP-d2s2: A Looker explore must exclude archived records whenever it is queried, including queries generated from dashbo
- GCP-ADP-d2s2: A Looker data practitioner is creating a LookML view whose derived query is used by several dashboards and wou
- GCP-ADP-d2s2: Before releasing a LookML change to a production project, a data practitioner needs to catch syntax errors, in
- GCP-ADP-d2s2: A data analyst is building a Looker Studio chart for a regional sales report. The chart must combine approved 
- GCP-ADP-d2s2: A Looker Studio author needs a report field that calculates revenue per order by dividing an existing revenue 
- GCP-ADP-d2s2: A sales operations lead wants stakeholders to receive the same Looker dashboard automatically each Monday morn
- GCP-ADP-d2s2: A regional manager is viewing a Looker dashboard and wants to focus the applicable tiles on a selected quarter
- GCP-ADP-d2s2: An enterprise is standardizing metrics used by finance, sales, and operations. The organization wants shared, 
- GCP-ADP-d2s2: Business users must build their own dashboards over the company's BigQuery tables, and the numbers they see ha
- GCP-ADP-d2s3: A data practitioner must create a supervised model in BigQuery ML from a labeled training query. The team need
- GCP-ADP-d2s3: A retail analyst is building a BigQuery ML model to estimate future revenue, a continuous numeric value, from 
- GCP-ADP-d2s3: A customer data team must build a BigQuery ML classifier to estimate whether each account will churn, producin
- GCP-ADP-d2s3: A marketing analyst is exploring customer segments in BigQuery ML without a target column. The goal is to grou
- GCP-ADP-d2s3: A demand-planning analyst must select a BigQuery ML model for a historical series that shows repeating seasona
- GCP-ADP-d2s3: A data analyst has trained a BigQuery ML classification model and must verify its quality before deployment. W
- GCP-ADP-d2s3: After training a BigQuery ML model on customer data, an analyst needs to score each new customer record with a
- GCP-ADP-d2s3: An analyst has built an ARIMA_PLUS time-series model in BigQuery ML and now needs to project demand for the ne
- GCP-ADP-d2s3: A pricing analyst has built a regression model and needs one metric to summarize prediction error in the targe
- GCP-ADP-d2s3: A forecasting analyst is comparing a regression model with a baseline that predicts the mean target and needs 
- GCP-ADP-d2s3: An associate data practitioner is comparing four metrics for a binary classification project. The team needs t
- GCP-ADP-d2s3: An associate data practitioner trains a classifier and receives strong results on the training set but substan
- GCP-ADP-d2s3: A data practitioner is building a BigQuery ML classifier and must reserve part of the labeled dataset to asses
- GCP-ADP-d2s3: A data practitioner is defining a BigQuery ML model and wants to include scaling or another feature-transforma
- GCP-ADP-d2s3: How does BigQuery ML connect to a Vertex AI LLM endpoint?
- GCP-ADP-d2s3: A data practitioner must submit a customer-support question to a hosted large language model and capture the g
- GCP-ADP-d2s3: A machine-learning team needs one governed place to review BigQuery ML models, compare their versions, inspect
- GCP-ADP-d2s3: An analytics team has labeled records in BigQuery and wants AutoML to choose and tune a model without manually
- GCP-ADP-d2s3: After training a model in BigQuery ML, a team must score thousands of records in its warehouse and obtain pred
- GCP-ADP-d2s3: A production serving job must keep referring to an approved BigQuery ML model even when the registry receives 
- GCP-ADP-d2s3: A data practitioner must train a classification model on a BigQuery table and then score new rows inside the s
- GCP-ADP-d3s1: A data team needs to deploy Apache Beam jobs that process both historical files and continuous event streams, 
- GCP-ADP-d3s1: A data engineering team must run an existing Apache Spark and Hadoop application on Google Cloud without build
- GCP-ADP-d3s1: A business analyst must create a data integration workflow that connects cloud storage, databases, and SaaS ap
- GCP-ADP-d3s1: A platform team is setting up recurring DAGs that coordinate dependent tasks, schedules, and retries across se
- GCP-ADP-d3s1: A data analytics engineer needs to organize SQL-based BigQuery transformations, express dependencies between m
- GCP-ADP-d3s1: A data team must run the same streaming pipeline for several regional datasets while keeping runtime inputs co
- GCP-ADP-d3s1: A streaming pipeline groups orders into event-time windows and must decide when each window is complete. Durin
- GCP-ADP-d3s1: A streaming pipeline closes a time window after its watermark advances. The team must allow a configurable per
- GCP-ADP-d3s1: Which Pub/Sub feature writes messages directly into a BigQuery table without a subscriber application?
- GCP-ADP-d3s1: A cloud operations team must respond to supported Google Cloud events, including audit log entries and Cloud S
- GCP-ADP-d3s1: A data engineering team needs a repeatable sequence of Spark and Hadoop jobs on Dataproc. The jobs must be def
- GCP-ADP-d3s1: A data team must run a Spark workload without maintaining a persistent Dataproc cluster. The platform should m
- GCP-ADP-d3s1: An analytics team is creating an Apache Airflow workflow in Cloud Composer. It needs to represent the processi
- GCP-ADP-d3s1: A Dataform project must prevent a table from being published when a transformation violates a required data co
- GCP-ADP-d3s1: A Dataform model reads a staging model and needs Dataform to recognize that relationship so it can build the d
- GCP-ADP-d3s1: A data team must ingest daily source records into BigQuery and transform them there with SQL models. Which pat
- GCP-ADP-d3s1: A publisher sends events through Pub/Sub that require streaming windowed aggregation with exactly-once process
- GCP-ADP-d3s1: A Pub/Sub subscription repeatedly fails to process certain messages, preventing normal processing. What is the
- GCP-ADP-d3s1: After correcting a pipeline's aggregation logic, the team must rebuild results for several past date ranges wi
- GCP-ADP-d3s1: In a Cloud Composer DAG, a task must pause until a source file appears in cloud storage, then allow downstream
- GCP-ADP-d3s1: A pipeline reads events from Pub/Sub, aggregates them over time windows, and writes the results to BigQuery, a
- GCP-ADP-d3s2: A data operations team needs to run a recurring SQL statement in BigQuery without deploying an application. Th
- GCP-ADP-d3s2: An operations team must call an internal HTTP endpoint every weekday at a specific time. The trigger should ru
- GCP-ADP-d3s2: A platform engineer is designing a managed orchestration layer in Google Cloud. Tasks must have explicit depen
- GCP-ADP-d3s2: A data engineering team must submit several dependent Dataproc jobs as one managed sequence that can also be l
- GCP-ADP-d3s2: A cloud engineer needs a serverless orchestration service for a multi-step workflow stored as YAML or JSON. Th
- GCP-ADP-d3s2: A data platform team stores incoming files in a Cloud Storage bucket and must launch a data pipeline whenever 
- GCP-ADP-d3s2: A reporting team publishes records to Pub/Sub and wants BigQuery to ingest them without building or operating 
- GCP-ADP-d3s2: During an active Dataflow streaming job, an engineer must examine the pipeline graph, processing steps, per-st
- GCP-ADP-d3s2: An operations analyst investigating an intermittent service failure needs to search and inspect individual log
- GCP-ADP-d3s2: A production pipeline has a failure-rate metric in Cloud Monitoring. The on-call engineer must be notified thr
- GCP-ADP-d3s2: A scheduled pipeline writes records to a warehouse table, and the operations team may retry the job after a tr
- GCP-ADP-d3s2: A source system delivered records late, and a pipeline fix must be applied to dates that were already processe
- GCP-ADP-d3s2: A daily BigQuery table has a freshness objective based on when its latest data should become available. The op
- GCP-ADP-d3s2: Which logs record who changed a BigQuery dataset configuration?
- GCP-ADP-d3s2: During an investigation, a data engineer must determine which upstream sources and transformations produced a 
- GCP-ADP-d3s2: A data team schedules a BigQuery query that refreshes a reporting table. When the query completes, the team ne
- GCP-ADP-d3s2: A company operates reports across regions and schedules daily jobs with a cron expression. The business day be
- GCP-ADP-d3s2: An Apache Airflow pipeline loads a record into an external database. The task fails because the database is te
- GCP-ADP-d3s2: A nightly pipeline finishes with a success status, but the expected data table contains zero new rows. The ope
- GCP-ADP-d3s2: A data engineer is redesigning a workflow that coordinates BigQuery jobs, Dataflow processing, and scheduled t
- GCP-ADP-d3s2: A team must refresh a summary table every morning at seven and be told when the run fails, and nobody should h
- GCP-ADP-d4s1: You are assigning access for a new cloud data analyst. Google has already curated permissions for a particular
- GCP-ADP-d4s1: Your organization needs a project-wide role family that includes Owner and Editor. Review the available IAM ch
- GCP-ADP-d4s1: An analytics team will query sensitive datasets. Each worker has a different responsibility, and the security 
- GCP-ADP-d4s1: Your analyst must submit BigQuery queries, but a data owner wants table-reading rights granted separately on t
- GCP-ADP-d4s1: A data consumer needs to inspect tables in a BigQuery dataset, but the dataset owner does not want the consume
- GCP-ADP-d4s1: A data analyst needs permission to update and delete rows in a BigQuery table while working within an existing
- GCP-ADP-d4s1: A cloud engineer must let a support team read objects in a Cloud Storage bucket, but the team should not creat
- GCP-ADP-d4s1: An organization is reviewing access controls for a Cloud Storage bucket and wants permissions applied consiste
- GCP-ADP-d4s1: A security engineer is hardening a Cloud Storage bucket that stores customer-uploaded files. The organization 
- GCP-ADP-d4s1: A product team must share one Cloud Storage object with a contractor for a limited period without altering IAM
- GCP-ADP-d4s1: A data provider wants to share selected BigQuery datasets with another organization without moving the data. W
- GCP-ADP-d4s1: A BigQuery table contains customer records, and the team must restrict access to one sensitive column while le
- GCP-ADP-d4s1: A regional analyst may query only BigQuery rows matching their assigned territory, and the rule must apply dir
- GCP-ADP-d4s1: A company needs to give outside analysts access to an approved subset of a BigQuery table, but it does not wan
- GCP-ADP-d4s1: A production Dataflow pipeline must read from BigQuery during scheduled runs. The security team requires a non
- GCP-ADP-d4s1: During a Google Cloud review, a data team must let analysts read a specific bucket only when a request contain
- GCP-ADP-d4s1: A healthcare organization separates duties between engineers who administer the Google Cloud platform and anal
- GCP-ADP-d4s1: An application needs a narrow set of BigQuery and Cloud Storage permissions that is not provided by any predef
- GCP-ADP-d4s1: After a security review, a Google Cloud administrator must give a BigQuery analytics group access to one datas
- GCP-ADP-d4s1: A governance team is deciding how access should be enforced for a Cloud Storage bucket after enabling uniform 
- GCP-ADP-d4s1: Analysts must read one dataset, engineers must be able to update it, and everyone else must stay out of a seco
- GCP-ADP-d4s2: A data practitioner is selecting a Cloud Storage class for production records that applications read and rewri
- GCP-ADP-d4s2: A data practitioner is planning a lifecycle rule for reports that are opened roughly monthly. The team needs a
- GCP-ADP-d4s2: A data practitioner is setting a lifecycle policy for records retrieved about once per quarter. The selected c
- GCP-ADP-d4s2: A data practitioner is archiving regulatory records that the business expects to retrieve about once per year 
- GCP-ADP-d4s2: A data practitioner deletes a Cloud Storage object that was placed in a class with a minimum storage duration.
- GCP-ADP-d4s2: A cloud engineer must reduce storage costs for a Cloud Storage bucket whose object access patterns vary over t
- GCP-ADP-d4s2: A data practitioner is building a Cloud Storage lifecycle rule for objects that have remained in the bucket fo
- GCP-ADP-d4s2: A data practitioner is reviewing a Cloud Storage bucket policy after a compliance review. The team needs a lif
- GCP-ADP-d4s2: A data practitioner is designing a Cloud Storage lifecycle rule to lower costs for objects that are accessed l
- GCP-ADP-d4s2: A data practitioner is writing a Cloud Storage lifecycle rule with several conditions on one rule. Before the 
- GCP-ADP-d4s2: A data engineer uploads a report object to Cloud Storage, then replaces it with corrected data. The team needs
- GCP-ADP-d4s2: An organization must protect invoice objects in Cloud Storage from accidental deletion during a fixed complian
- GCP-ADP-d4s2: After setting a retention period on a Cloud Storage bucket, an administrator enables bucket lock. The business
- GCP-ADP-d4s2: A support analyst accidentally deletes recently uploaded customer files from a Cloud Storage bucket. The files
- GCP-ADP-d4s2: A data governance team wants BigQuery tables to be removed automatically when their retention deadline passes,
- GCP-ADP-d4s2: A data engineer maintains a date-partitioned BigQuery table for event records that are valuable for 30 days. T
- GCP-ADP-d4s2: A BigQuery analyst needs to query a table as it existed near the end of the previous workweek. The dataset use
- GCP-ADP-d4s2: A finance team reviews BigQuery storage charges and notices that inactive table and partition data has remaine
- GCP-ADP-d4s2: A records-management team has a BigQuery table that is queried rarely and must be retained for several years a
- GCP-ADP-d4s2: An operations team reviews a BigQuery dataset that is queried about once each month and wants to control stora
- GCP-ADP-d4s3: Which Cloud Storage location type replicates data across zones within one region?
- GCP-ADP-d4s3: A financial services team needs Cloud Storage replication between two selected regions to control replica plac
- GCP-ADP-d4s3: Which Cloud Storage location type distributes data across a broad geographic area such as the United States?
- GCP-ADP-d4s3: What does turbo replication provide for a dual-region bucket?
- GCP-ADP-d4s3: Which Cloud SQL configuration provides automatic failover to a standby in another zone?
- GCP-ADP-d4s3: A cloud operations team must recover its Cloud SQL instance to a business-approved moment after an accidental 
- GCP-ADP-d4s3: A database administrator is planning capacity relief for a read-heavy Cloud SQL workload. The team wants repli
- GCP-ADP-d4s3: After a regional service disruption, an organization needs a Cloud SQL copy in a separate region so it can con
- GCP-ADP-d4s3: A business continuity team is defining recovery targets for a Cloud SQL service. One target must specify how f
- GCP-ADP-d4s3: What does RTO measure?
- GCP-ADP-d4s3: Which BigQuery location choice improves geographic resilience?
- GCP-ADP-d4s3: Which BigQuery feature preserves a point-in-time copy of a table for later restore?
- GCP-ADP-d4s3: Which recovery method provides an independent copy outside BigQuery?
- GCP-ADP-d4s3: A workload requires a secondary environment to remain operational at reduced capacity so recovery can scale it
- GCP-ADP-d4s3: Which disaster recovery pattern has the lowest cost but the longest RTO?
- GCP-ADP-d4s3: A Cloud SQL administrator needs to schedule instance maintenance so it occurs during a low-traffic period for 
- GCP-ADP-d4s3: A Cloud Storage bucket holds records that may be accidentally overwritten during an application deployment. Wh
- GCP-ADP-d4s3: An application uses a Google Cloud deployment whose resources are assigned to one specific zone. A facilities 
- GCP-ADP-d4s3: Before approving a disaster recovery plan for a Cloud SQL database, a team needs to confirm that its backups c
- GCP-ADP-d4s3: During a Cloud SQL high availability review, the team maps common infrastructure failures to suitable controls
- GCP-ADP-d4s3: A team stores regulatory records in Cloud Storage and must keep a copy that survives the loss of a whole regio
- GCP-ADP-d4s4: A cloud engineer is reviewing a new Google Cloud project and must confirm its baseline protection for stored d
- GCP-ADP-d4s4: A security lead is choosing an encryption key model for regulated data stored across several Google Cloud serv
- GCP-ADP-d4s4: A data owner is selecting an encryption approach for a Google Cloud workload and understands that key loss cou
- GCP-ADP-d4s4: A security administrator needs to create a controlled key for encrypting objects in Google Cloud. The organiza
- GCP-ADP-d4s4: A cloud administrator is organizing a new encryption key hierarchy in Cloud KMS and needs a logical container 
- GCP-ADP-d4s4: A security analyst reviews a Google Cloud KMS key used by a production application. During scheduled key rotat
- GCP-ADP-d4s4: A cloud architect designs an envelope encryption scheme for a regulated data platform. The design separates a 
- GCP-ADP-d4s4: A payments team connects its web application to an external service over HTTPS. A reviewer asks which protocol
- GCP-ADP-d4s4: A compliance analyst reviews a storage architecture and needs to distinguish protections for data at rest from
- GCP-ADP-d4s4: A Google Cloud administrator must reduce the risk of sensitive information leaving approved services. The desi
- GCP-ADP-d4s4: A VM in a private subnet has no external IP address, but it must call a Google API such as Cloud Storage. The 
- GCP-ADP-d4s4: A compliance analyst must identify personal information, including email addresses and credit card numbers, in
- GCP-ADP-d4s4: An operations team must protect a customer account number in reports while retaining its expected formatting. 
- GCP-ADP-d4s4: A healthcare application must separate patient identifiers from application data. The privacy team wants each 
- GCP-ADP-d4s4: A security reviewer must confirm who changed firewall rules, service accounts, and other Google Cloud configur
- GCP-ADP-d4s4: A security analyst must trace who read sensitive tables in a BigQuery dataset and provide evidence of each acc
- GCP-ADP-d4s4: A cloud administrator is preparing a compliance package and needs evidence that Google personnel access to cus
- GCP-ADP-d4s4: A development team is moving application passwords and API keys out of source code before deployment. The sele
- GCP-ADP-d4s4: A multinational company must keep regulated datasets within approved jurisdictions. Architects can select regi
- GCP-ADP-d4s4: A BigQuery table contains a sensitive customer column, but analysts still need to query the table for approved
- GCP-ADP-d4s4: A regulated customer requires that the data held in BigQuery is encrypted with keys the customer controls, and

## What to hand back

The JSON object, exactly as specified above, with 40 questions in
it. Nothing else except the two short lines of self-check at the end.
