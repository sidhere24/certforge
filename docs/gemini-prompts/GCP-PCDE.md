# GCP-PCDE — Professional Cloud Database Engineer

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

- **Exam code:** GCP-PCDE
- **Course slug:** gcp-pcde
- **Examining body:** Google Cloud
- **The bank has 178 questions. The floor is 300, so it needs 122 more — this round should bring 40.**

## The published blueprint

Design innovative, scalable, and highly available cloud database solutions
Manage a solution that can span multiple database technologies
Migrate data solutions
Deploy scalable and highly available databases in Google Cloud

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

- GCP-PCDE-d1s1 — 1.1 Database capacity and usage planning   (domain: Domain 1: Design innovative, scalable, and highly available cloud database solutions; 17 questions already)
- GCP-PCDE-d1s2 — 1.2 High availability and disaster recovery options   (domain: Domain 1: Design innovative, scalable, and highly available cloud database solutions; 17 questions already)
- GCP-PCDE-d1s3 — 1.3 Application connectivity, encryption, and security   (domain: Domain 1: Design innovative, scalable, and highly available cloud database solutions; 17 questions already)
- GCP-PCDE-d1s4 — 1.4 Evaluating and selecting database services on Google Cloud   (domain: Domain 1: Design innovative, scalable, and highly available cloud database solutions; 18 questions already)
- GCP-PCDE-d2s1 — 2.1 Database connectivity, IAM, and user access management   (domain: Domain 2: Manage a solution that can span multiple database technologies; 14 questions already)
- GCP-PCDE-d2s2 — 2.2 Database monitoring, troubleshooting, and diagnostics   (domain: Domain 2: Manage a solution that can span multiple database technologies; 14 questions already)
- GCP-PCDE-d2s3 — 2.3 Database backup and recovery solutions   (domain: Domain 2: Manage a solution that can span multiple database technologies; 14 questions already)
- GCP-PCDE-d2s4 — 2.4 Optimizing database cost and performance in Google Cloud   (domain: Domain 2: Manage a solution that can span multiple database technologies; 16 questions already)
- GCP-PCDE-d2s5 — 2.5 Automating common database tasks   (domain: Domain 2: Manage a solution that can span multiple database technologies; 14 questions already)
- GCP-PCDE-d3s1 — 3.1 Designing and implementing data migration and replication   (domain: Domain 3: Migrate data solutions; 20 questions already)
- GCP-PCDE-d4s1 — 4.1 Deploying scalable and highly available databases in Google Cloud   (domain: Domain 4: Deploy scalable and highly available databases in Google Cloud; 17 questions already)

## The questions already in the bank

Do not write these again. They are cut short so you can see the angle each one takes.

- GCP-PCDE-d1s1: You are sizing a production Cloud SQL for PostgreSQL instance for an on-premises migration. Based on workload 
- GCP-PCDE-d1s1: A production Cloud SQL for PostgreSQL instance is approaching its storage limit while inserts continue through
- GCP-PCDE-d1s1: An AlloyDB for PostgreSQL cluster serves transactional applications and occasional heavy analytics over operat
- GCP-PCDE-d1s1: A cloud architect is reviewing Cloud Spanner capacity and needs to convert an estimated node count into proces
- GCP-PCDE-d1s1: A Bigtable cluster ingests a high-volume IoT event stream while also serving sustained application reads. The 
- GCP-PCDE-d1s1: During a Memorystore for Redis cache review, the 6 GB working set is projected to grow, and the team must pres
- GCP-PCDE-d1s1: A single-zone Cloud SQL instance currently reaches 70% CPU at peak, but the database must remain available thr
- GCP-PCDE-d1s1: Your team is evaluating a candidate database configuration before production promotion. Which monitoring appro
- GCP-PCDE-d1s1: A retail database normally handles a stable load, but Black Friday traffic is expected to reach five times the
- GCP-PCDE-d1s1: After cache warm-up, several PostgreSQL queries still perform full scans against a large table. As the databas
- GCP-PCDE-d1s1: A cloud architect must give a Cloud SQL for MySQL instance a defined vCPU and memory allocation for a producti
- GCP-PCDE-d1s1: A finance team requests a monthly forecast of database spending while the workload's future growth remains unc
- GCP-PCDE-d1s1: A reporting pipeline reads from a Cloud SQL instance and times out during the busiest period. The team must re
- GCP-PCDE-d1s1: During a capacity review, an engineer notes that Cloud SQL disk consumption is approaching its configured limi
- GCP-PCDE-d1s1: A team sizes a new Cloud SQL instance using only metrics collected during a quiet weekend. The architect must 
- GCP-PCDE-d1s1: A financial services team is preparing an AlloyDB cluster for low-latency PostgreSQL traffic. Its workload cha
- GCP-PCDE-d1s1: A Cloud SQL instance's data is growing and the team must plan the disk headroom, because the guidance asks for
- GCP-PCDE-d1s2: A production analytics workload runs in a Google Cloud zone when that zone becomes unavailable, terminating it
- GCP-PCDE-d1s2: A cloud architect is designing a financial application on Cloud Spanner. The service-level agreement must supp
- GCP-PCDE-d1s2: During a disaster recovery exercise, a Cloud SQL primary region is lost and a cross-region read replica is pro
- GCP-PCDE-d1s2: A data engineering team runs a production analytics pipeline that can tolerate ten minutes of planned downtime
- GCP-PCDE-d1s2: A write-heavy ordering service originates most transactions in Tokyo, while a smaller Frankfurt market generat
- GCP-PCDE-d1s2: An aging on-premises database serving a production workload has failed, and its configured Cloud SQL secondary
- GCP-PCDE-d1s2: A database architect must match two Google Cloud services to documented availability designs. The review requi
- GCP-PCDE-d1s2: Before approving a production database architecture, a cloud engineer must determine which validation activity
- GCP-PCDE-d1s2: A company policy requires each database server to use regional high availability and allows maintenance only d
- GCP-PCDE-d1s2: A nightly batch application can tolerate at most 30 seconds of hard outage. Most users are in Tokyo, write vol
- GCP-PCDE-d1s2: A production database in one region has been damaged, and recovery must use a backup restore rather than repli
- GCP-PCDE-d1s2: A live mobile game uses Firestore and must meet a 99.999% availability design target while tolerating loss of 
- GCP-PCDE-d1s2: An application must remain available when an entire region becomes inaccessible. The architect is comparing ma
- GCP-PCDE-d1s2: An operations team must staff on-call coverage for upcoming Cloud SQL maintenance without learning about plann
- GCP-PCDE-d1s2: A Bigtable deployment handles heavy reads from clusters in two distant regions. If one cluster becomes unavail
- GCP-PCDE-d1s2: During a planned failover drill of a Cloud SQL regional HA instance, which statement describes the topology ac
- GCP-PCDE-d1s2: A regional Cloud SQL instance must survive the loss of a whole region, and the business can accept that the fa
- GCP-PCDE-d1s3: A retail platform hosts its PostgreSQL orders database in Cloud SQL. Security policy permits database traffic 
- GCP-PCDE-d1s3: Developers work from their own workstations but must reach a Cloud SQL PostgreSQL instance without manually ma
- GCP-PCDE-d1s3: A compliance team is preparing a new Spanner database and requires that its storage encryption use customer-ma
- GCP-PCDE-d1s3: An application opens a new database connection on each request. During traffic bursts, the Cloud SQL instance 
- GCP-PCDE-d1s3: During a compliance review of a Google Cloud project, you see Admin Activity audit logs for configuration chan
- GCP-PCDE-d1s3: A partner must connect to a Cloud SQL for MySQL instance over the public internet. The security requirement sa
- GCP-PCDE-d1s3: A Cloud SQL database uses a customer-managed encryption key from Cloud KMS. During key maintenance, an adminis
- GCP-PCDE-d1s3: A public application must connect to Cloud SQL without placing database IP addresses on an allowlist. The team
- GCP-PCDE-d1s3: A healthcare compliance team must investigate who viewed protected patient rows in a production PostgreSQL fle
- GCP-PCDE-d1s3: A partner application connects to a Cloud SQL instance with a static public IP from a fixed on-premises CIDR r
- GCP-PCDE-d1s3: A batch importer has opened 4,000 long-running sessions against one Cloud SQL primary, leaving the OLTP applic
- GCP-PCDE-d1s3: A containerized application must connect to an AlloyDB cluster with automated TLS and identity-based database 
- GCP-PCDE-d1s3: A fintech team operates a Cloud SQL for PostgreSQL instance for its production application. It must prevent cl
- GCP-PCDE-d1s3: A cloud platform team is reviewing logging charges for a Google Cloud project that contains Cloud SQL instance
- GCP-PCDE-d1s3: An app writes session-level state (temporary tables, SET variables) per user, then bursts across thousands of 
- GCP-PCDE-d1s3: A team relaxed a Cloud SQL instance's SSL requirement for troubleshooting and retained its public IP address w
- GCP-PCDE-d1s3: An application must reach a Cloud SQL instance without exposing it to the internet, and the security team want
- GCP-PCDE-d1s4: A trading platform on Google Cloud must expand its database as order flow doubles each year and maintain exter
- GCP-PCDE-d1s4: A mobile messaging app syncs offline and lets several users edit a shared document-style feed during intermitt
- GCP-PCDE-d1s4: A retrieval-augmented GenAI assistant stores product embeddings and requires low-latency similarity search bes
- GCP-PCDE-d1s4: A database team is comparing a fleet it will operate on Compute Engine with Google Cloud managed database serv
- GCP-PCDE-d1s4: A regulated enterprise needs to run a proprietary database engine with its existing commercial license on high
- GCP-PCDE-d1s4: A data team runs nightly analytics over CSV files delivered to Cloud Storage, with most queries occurring in s
- GCP-PCDE-d1s4: A company permits database resources in only two specified regions and prohibits public IP addresses for Cloud
- GCP-PCDE-d1s4: A regulated workload requires customer-managed encryption keys and complete read-auditing evidence for every s
- GCP-PCDE-d1s4: An application depends on an Oracle data center that can provide only small batch extracts because the complet
- GCP-PCDE-d1s4: A wiki application stores its primary data in a relational table and experiences repeated read traffic for rec
- GCP-PCDE-d1s4: A media analytics team must ingest timestamped playback events at high volume and later scan them by time. Whi
- GCP-PCDE-d1s4: After a project review, an application has 12 ms reads, acceptable write performance for its current order vol
- GCP-PCDE-d1s4: A cloud architect is comparing database offerings in Google Cloud Marketplace with Google's own managed databa
- GCP-PCDE-d1s4: A team is planning to migrate proprietary stored-procedure logic from an existing database engine to PostgreSQ
- GCP-PCDE-d1s4: A team serves embeddings for a copilot-style app: reads spike for night lookups, batch writes refresh nightly,
- GCP-PCDE-d1s4: An enterprise policy prevents creation of service-account keys but permits workload identity federation. A bac
- GCP-PCDE-d1s4: A schema-heavy financial application relies on PostgreSQL triggers and row-level security, while recurring col
- GCP-PCDE-d1s4: A team is choosing a database service for a new application and has read the Google Cloud databases portfolio 
- GCP-PCDE-d2s1: A developer must connect to one Cloud SQL instance for an approved application task and receive no broader adm
- GCP-PCDE-d2s1: An application running in Kubernetes must connect to its Cloud SQL instance without storing or rotating a data
- GCP-PCDE-d2s1: A contractor must administer only the Bigtable tables identified by a specific cluster name family during a tw
- GCP-PCDE-d2s1: A legacy MySQL application uses accounts restricted to designated source hosts. During migration to Cloud SQL 
- GCP-PCDE-d2s1: A database administrator must let a support team update database flags and add users on an existing Cloud SQL 
- GCP-PCDE-d2s1: An application connects to a Cloud SQL for PostgreSQL instance through the Auth Proxy. Users authenticate thro
- GCP-PCDE-d2s1: A shared analytics job runs under one service account with broad read access across several databases. To meet
- GCP-PCDE-d2s1: A Cloud SQL for PostgreSQL administrator is reviewing who may use built-in administrative accounts. Which desc
- GCP-PCDE-d2s1: Access review flags one broken-permission pattern: analysts can connect but see only schema metadata, no table
- GCP-PCDE-d2s1: A security policy requires every database credential to expire and be regenerated each quarter. The platform t
- GCP-PCDE-d2s1: A Spanner database supports many read-heavy applications and only a small number of writers. Operations requir
- GCP-PCDE-d2s1: A support bot must read monitoring metrics for databases in one specified project. It must not modify data, ad
- GCP-PCDE-d2s1: A Cloud SQL for PostgreSQL administrator has verified that a user's IAM grant is in place, but the user still 
- GCP-PCDE-d2s1: A data platform must let analysts read one table in a database and keep every other object closed to them, and
- GCP-PCDE-d2s2: After a traffic increase, users report intermittent slow queries on a production Cloud SQL for PostgreSQL inst
- GCP-PCDE-d2s2: A production query on Cloud SQL for PostgreSQL regularly takes about 40 seconds. An administrator needs query-
- GCP-PCDE-d2s2: During a scheduled batch, a Cloud SQL for PostgreSQL workload shows lock waits, and selected rows delay other 
- GCP-PCDE-d2s2: An operations team supports 200 Cloud SQL instances and needs one Google Cloud console surface for a fleet-wid
- GCP-PCDE-d2s2: A production database in a shared project begins refusing writes. Diagnostics attribute the refusals to projec
- GCP-PCDE-d2s2: An analyst runs an ad-hoc SELECT that joins four tables, and all required schema is present. The execution pla
- GCP-PCDE-d2s2: An application team adds several execution tags to identify its database workload. The database administrator 
- GCP-PCDE-d2s2: A database replica remains several seconds behind its source, and restarting it eventually clears the delay. T
- GCP-PCDE-d2s2: A database reliability engineer must alert a Cloud SQL PostgreSQL team on both failed connections and lock wai
- GCP-PCDE-d2s2: A DBA is repeatedly searching raw text logs for lock-wait messages. The team wants the fastest supported view 
- GCP-PCDE-d2s2: An operations team tracks connection counts for its PostgreSQL instance but does not measure the share of data
- GCP-PCDE-d2s2: A Cloud SQL for MySQL instance shows modest CPU use, ample memory, and steady IOPS, yet users report intermitt
- GCP-PCDE-d2s2: AlloyDB plus a data pipeline writing nightly exhibits this: brief CPU spikes at load time but empty tables don
- GCP-PCDE-d2s2: Alert fatigue is hurting response. Which tuning action is the documented remedy to keep pages meaningful rathe
- GCP-PCDE-d2s3: A database administrator must recover analytics tables deleted at 14:02 yesterday without losing later product
- GCP-PCDE-d2s3: An application team specifies daily snapshots with transaction logs retained for point-in-time recovery within
- GCP-PCDE-d2s3: Which noteworthy difference distinguishes Spanner's managed backups from Cloud SQL exports to Cloud Storage?
- GCP-PCDE-d2s3: A PostgreSQL database on Google Cloud contains 2 TB of data. Its restore target completes about 20 minutes per
- GCP-PCDE-d2s3: A Cloud SQL design team finds nightly database exports consume serving resources and the notes mention a serve
- GCP-PCDE-d2s3: A financial services team must retain transaction records for seven years in an immutable form for regulatory 
- GCP-PCDE-d2s3: A streaming pipeline stages events in Bigtable before downstream processing. Operations wants regional-failure
- GCP-PCDE-d2s3: A workload uses hourly point-in-time recovery and relies on retained transaction logs. During an audit, the DB
- GCP-PCDE-d2s3: A scheduled backup job must export database data to Cloud Storage and trigger backup operations. Its service a
- GCP-PCDE-d2s3: A DBA schedules monthly full backups and weekly incremental backups for a production database. A test restore 
- GCP-PCDE-d2s3: During a post-incident review of a busy failover exercise, the team learns that automated backups ran only onc
- GCP-PCDE-d2s3: A data team writes nightly CSV exports to Cloud Storage and plans to query them through a BigQuery external ta
- GCP-PCDE-d2s3: A backup tool that exports Spanner data is restricted to one service account, and a credential rotation broke 
- GCP-PCDE-d2s3: A regulated database must be recoverable to any moment in the recent past, and the recovery itself must be pro
- GCP-PCDE-d2s4: A Cloud SQL primary is running at 85% CPU with 200 active connections, while IOPS remain healthy. Reads genera
- GCP-PCDE-d2s4: Writes on a single-region Cloud SQL instance have outgrown its capacity. The application requires only local o
- GCP-PCDE-d2s4: A database fleet is being evaluated for a one-year committed use discount. The team wants an honest workload p
- GCP-PCDE-d2s4: A cloud cost-management pipeline reports that 30% of instances have remained idle since the last audit. The te
- GCP-PCDE-d2s4: An analyst runs a large SELECT * query every hour against a wide Google Cloud analytical table, and the bill i
- GCP-PCDE-d2s4: A data analyst runs a recurring revenue report against a Spanner database. The query scans a large dataset, an
- GCP-PCDE-d2s4: A caching layer keeps hot product rows in Memorystore, and the origin DB saw a 90% CPU reduction. Ops asks wha
- GCP-PCDE-d2s4: A database administrator must move a read-heavy Bigtable cluster from HDD to SSD to satisfy a latency SLA. Sto
- GCP-PCDE-d2s4: A database team has run the same Spanner workload in production for 18 months with a steady 10-node baseline. 
- GCP-PCDE-d2s4: A homepage request takes 30 ms, and 28 ms comes from the same small hot SELECT against a lookup table. The que
- GCP-PCDE-d2s4: A Cloud SQL database serves users across Asia and Europe, and traffic is shifting from a single region to mult
- GCP-PCDE-d2s4: A Cloud SQL operations team currently resizes instances each Monday after checking limited utilization data. F
- GCP-PCDE-d2s4: A Cloud SQL read replica is handling a 40-minute refresh job, so the team proposes moving the job and removing
- GCP-PCDE-d2s4: An executive brief reports database cost after subtracting egress and cross-region movement. Before reducing t
- GCP-PCDE-d2s4: A Cloud SQL data product concentrates writes in one region while users read from two regions. The architect wa
- GCP-PCDE-d2s4: A reporting query on a Cloud SQL instance has become slow, and the team must find the cause without restarting
- GCP-PCDE-d2s5: A retail team runs Cloud SQL and needs a copy of its transactional data in Cloud Storage every night for repor
- GCP-PCDE-d2s5: A Cloud SQL team wants updates to follow a predictable schedule while keeping control over when database maint
- GCP-PCDE-d2s5: An application team currently uses nightly DBA scripts to export index statistics and selected query fragments
- GCP-PCDE-d2s5: A Cloud SQL for PostgreSQL team wants routine statistics collection and space maintenance to proceed without d
- GCP-PCDE-d2s5: A platform team compares a Cloud SQL instance with PostgreSQL running on a self-managed Compute Engine VM. The
- GCP-PCDE-d2s5: A service team reviews quarterly reliability targets and wants a signal that comes from the SLO itself rather 
- GCP-PCDE-d2s5: During a production incident review, an index is heavily bloated and cached plans are no longer producing effi
- GCP-PCDE-d2s5: A platform team will create six new database instances each quarter and needs repeatable provisioning plus vis
- GCP-PCDE-d2s5: A Cloud SQL lead is planning a major engine version upgrade for a production database and must document that t
- GCP-PCDE-d2s5: A database team must execute SQL maintenance commands overnight, with the job constrained to protect productio
- GCP-PCDE-d2s5: A nightly database export job has failed intermittently, and the team only discovers the problem when a restor
- GCP-PCDE-d2s5: A database administrator is reviewing routine automation for a managed SQL service. Which pair of tasks should
- GCP-PCDE-d2s5: During a daily review, an engineer finds that a scheduled export job is writing test records into the producti
- GCP-PCDE-d2s5: A notification reports that a maintenance upgrade will affect a multi-regional database cluster next Tuesday. 
- GCP-PCDE-d3s1: A production team must migrate an on-premises MySQL database to Cloud SQL for MySQL while keeping service inte
- GCP-PCDE-d3s1: An engineering team is moving an Oracle database containing stored procedures, triggers, and native sequences 
- GCP-PCDE-d3s1: After its data cutover, an application team must keep the source online and retain a fallback during validatio
- GCP-PCDE-d3s1: A company is planning an on-premises MySQL migration to Spanner and needs a schema assessment plus a streaming
- GCP-PCDE-d3s1: An analytics group must capture continuous changes from an on-premises Oracle data warehouse and load them int
- GCP-PCDE-d3s1: During a migration, the application is offline for a two-hour DDL window. The lead wants to schedule it on the
- GCP-PCDE-d3s1: After an OLTP cutover, the target accepts new writes while the source remains briefly available in a throttled
- GCP-PCDE-d3s1: A migration requires database changes and operational work, including application updates, DNS changes, and ne
- GCP-PCDE-d3s1: During a large application-centric migration, a post-cutover query shows different row counts for several regi
- GCP-PCDE-d3s1: The schema document identifies one migration item that may require both DDL and DML conversion. When the DBA i
- GCP-PCDE-d3s1: A database team is moving an application-connected PostgreSQL source to Google Cloud and needs a fallback if t
- GCP-PCDE-d3s1: A data team must move an on-premises PostgreSQL source to Cloud SQL for PostgreSQL with minimal manual effort.
- GCP-PCDE-d3s1: A systems lead is comparing Database Migration Service, Datastream, and the Spanner migration tool while revie
- GCP-PCDE-d3s1: A cloud architect is documenting which Google Cloud migration tool fits each workload. The plan includes movin
- GCP-PCDE-d3s1: A migration plan has a one-sentence fallback section, and the technical lead needs objective evidence before f
- GCP-PCDE-d3s1: During a cloud migration, the source database slows while a CDC job streams changes to its destination. The te
- GCP-PCDE-d3s1: A Chinese enterprise has completed an Oracle-to-cloud data migration. After a separate decision on the OLTP cu
- GCP-PCDE-d3s1: A company must move an on-premises MySQL estate into Cloud SQL with minimal downtime, then keep the source and
- GCP-PCDE-d3s1: A migration team needs to rehearse the schema changes before they touch production, and to see how the convert
- GCP-PCDE-d3s1: A retailer must move a SQL Server estate to Cloud SQL for PostgreSQL, changing the schema as it goes, and it m
- GCP-PCDE-d4s1: A retail platform must run one Cloud SQL primary, a synchronous standby in another zone, and read scaling with
- GCP-PCDE-d4s1: An application uses a connection pool against Cloud SQL with regional high availability enabled. During a fail
- GCP-PCDE-d4s1: A mobile Firebase application serves hundreds of thousands of Firestore users. Before launch, the team must me
- GCP-PCDE-d4s1: After a regional outage, the service must cut over to another region, while database reads may not remain more
- GCP-PCDE-d4s1: A read replica repeatedly exceeds its lag threshold during evening traffic peaks. Read volume is high, write p
- GCP-PCDE-d4s1: A platform team must deploy one Cloud SQL instance, a replica, and alerts to many new projects, then apply the
- GCP-PCDE-d4s1: During a multi-region database review, one region stops reporting normally. The team needs an early warning th
- GCP-PCDE-d4s1: An external replica feeds a reporting pipeline, and replication lag varies below 30 seconds only after recent 
- GCP-PCDE-d4s1: A customer requires a 99.999% availability SLA and application-side checks for latency near user writes. The t
- GCP-PCDE-d4s1: During an AlloyDB architecture review, the team needs a replica arrangement that supports disaster recovery an
- GCP-PCDE-d4s1: A cloud database engineer validates a production Cloud SQL regional HA deployment after an alert. Which Cloud 
- GCP-PCDE-d4s1: During a design review, a team presents a multi-region application that places replica endpoints in the same c
- GCP-PCDE-d4s1: During a Cloud Shell failover exercise for a production App Engine web application, requests repeatedly fail t
- GCP-PCDE-d4s1: Before enabling regional HA on a production Cloud SQL instance, a database engineer must recommend a preparati
- GCP-PCDE-d4s1: An architect compares Cloud SQL cross-region replicas with Spanner multi-region replication for regional recov
- GCP-PCDE-d4s1: A transactional application must survive the loss of a zone, and its database must keep growing as orders accu
- GCP-PCDE-d4s1: A read-heavy reporting workload has pushed the primary Cloud SQL instance to its limits, and the team must add

## What to hand back

The JSON object, exactly as specified above, with 40 questions in
it. Nothing else except the two short lines of self-check at the end.
