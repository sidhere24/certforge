# OR-OCAAP-1067 — Oracle AI Database Administration Professional (1Z0-183)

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

- **Exam code:** OR-OCAAP-1067
- **Course slug:** or-ocaap-1067-oracle-database-administrator-professional
- **Examining body:** Oracle
- **The bank has 200 questions. The floor is 300, so it needs 100 more — this round should bring 40.**

## The published blueprint

- the body publishes no domain list for this examination

## Where the facts come from

- examGuide: https://education.oracle.com/oracle-database-23ai-administration-professional/pexam_1Z0-183
- examInformation: null
- sampleQuestions: null

Write questions that fit the blueprint above. If a question needs a fact the blueprint
does not cover, it does not belong in this bank.

## The lessons, and where the questions go

Put every question into one of these lessons using its source key in "k". Spread the
questions across the lessons in proportion to how much of the syllabus each one covers,
and give every lesson at least one.

- OR-OCAAP-1067-d1s1 — 1.1 Create a CDB and its pluggable databases   (domain: Domain 1: Managing Multitenant Architecture (20%); 12 questions already)
- OR-OCAAP-1067-d1s2 — 1.2 Administer CDBs and PDBs and secure multitenant databases   (domain: Domain 1: Managing Multitenant Architecture (20%); 11 questions already)
- OR-OCAAP-1067-d1s3 — 1.3 Use application containers, relocate PDBs and upgrade them   (domain: Domain 1: Managing Multitenant Architecture (20%); 12 questions already)
- OR-OCAAP-1067-d2s1 — 2.1 Configure RMAN and define the backup strategy   (domain: Domain 2: Performing Backup and Recovery (20%); 15 questions already)
- OR-OCAAP-1067-d2s2 — 2.2 Diagnose failures and run restore and recovery   (domain: Domain 2: Performing Backup and Recovery (20%); 14 questions already)
- OR-OCAAP-1067-d2s3 — 2.3 Use Flashback, transport data and duplicate databases   (domain: Domain 2: Performing Backup and Recovery (20%); 13 questions already)
- OR-OCAAP-1067-d3s1 — 3.1 Apply basic tuning and diagnostics with metrics and baselines   (domain: Domain 3: Managing and Tuning Performance (25%); 15 questions already)
- OR-OCAAP-1067-d3s2 — 3.2 Use the AWR based tools and reports   (domain: Domain 3: Managing and Tuning Performance (25%); 12 questions already)
- OR-OCAAP-1067-d3s3 — 3.3 Understand SQL statement processing and optimization   (domain: Domain 3: Managing and Tuning Performance (25%); 14 questions already)
- OR-OCAAP-1067-d3s4 — 3.4 Manage SQL performance and test changes with Real Application Testing   (domain: Domain 3: Managing and Tuning Performance (25%); 13 questions already)
- OR-OCAAP-1067-d4s1 — 4.1 Install Grid Infrastructure and create databases with DBCA   (domain: Domain 4: Deploying, Patching and Upgrades (15%); 14 questions already)
- OR-OCAAP-1067-d4s2 — 4.2 Patch the software, configure Oracle Restart and upgrade   (domain: Domain 4: Deploying, Patching and Upgrades (15%); 14 questions already)
- OR-OCAAP-1067-d5s1 — 5.1 Implement AI Vector Search   (domain: Domain 5: New Features in Oracle AI Database (20%); 11 questions already)
- OR-OCAAP-1067-d5s2 — 5.2 Enhance the OLTP and core database features   (domain: Domain 5: New Features in Oracle AI Database (20%); 10 questions already)
- OR-OCAAP-1067-d5s3 — 5.3 Introduce the new availability features   (domain: Domain 5: New Features in Oracle AI Database (20%); 9 questions already)
- OR-OCAAP-1067-d5s4 — 5.4 Improve manageability, performance and security   (domain: Domain 5: New Features in Oracle AI Database (20%); 11 questions already)

## The questions already in the bank

Do not write these again. They are cut short so you can see the angle each one takes.

- OR-OCAAP-1067-d1s1: A financial services company is consolidating 400 legacy schemas into a single container database, and the arc
- OR-OCAAP-1067-d1s1: A platform team runs 60 pluggable databases in one container database on Oracle RAC, and a reviewer asks where
- OR-OCAAP-1067-d1s1: An architect wants a CDB whose root uses a character set outside the recommended list, and the team must repea
- OR-OCAAP-1067-d1s1: A healthcare provider must guarantee that every pluggable database in its container uses one consistent charac
- OR-OCAAP-1067-d1s1: A provisioning pipeline has to build a container database on 40 hosts without any interactive prompts, and the
- OR-OCAAP-1067-d1s1: A DBA is writing a DBCA silent mode script and wants the exact command form that the Oracle documentation show
- OR-OCAAP-1067-d1s1: A retail group wants a repeatable container build whose data files differ from the Oracle supplied template, s
- OR-OCAAP-1067-d1s1: An administrator creates a pluggable database from the PDB seed and then checks the catalog. According to the 
- OR-OCAAP-1067-d1s1: A DBA issues CREATE PLUGGABLE DATABASE inside a container database root and the statement completes successful
- OR-OCAAP-1067-d1s1: After a pluggable database is created from the seed, an operator wants to confirm where it stands before openi
- OR-OCAAP-1067-d1s1: An operations team wants to create the container database with the SQL statement rather than the graphical ass
- OR-OCAAP-1067-d1s1: A service desk engineer has just finished creating a container database and wants to confirm the instance stat
- OR-OCAAP-1067-d1s2: A service account used by the deployment pipeline must be able to read deployment metadata in every pluggable 
- OR-OCAAP-1067-d1s2: An application owner reports that a privileged local user in one pluggable database can still patch a table wh
- OR-OCAAP-1067-d1s2: A support engineer connects to a pluggable database and runs SHOW CONTAINER, which reports the root container 
- OR-OCAAP-1067-d1s2: A DBA must open a pluggable database read write after a change window, and the session currently holds only th
- OR-OCAAP-1067-d1s2: A PDB is currently open read write and a change window requires it to be closed without waiting for the sessio
- OR-OCAAP-1067-d1s2: A release engineer needs the pluggable database to reopen in read write while a deployment script is still con
- OR-OCAAP-1067-d1s2: A middleware team connects by service name and expects the session to land in a specific pluggable database. W
- OR-OCAAP-1067-d1s2: After a finance team drops four pluggable databases during a cleanup, the service owner still sees their servi
- OR-OCAAP-1067-d1s2: A DBA grants a role across every container of a container database and has noticed the change reached applicat
- OR-OCAAP-1067-d1s2: A junior DBA asks which accounts can start a CDB instance and which can only work inside one container in that
- OR-OCAAP-1067-d1s2: A container database must open its pluggable databases in a defined order so that the billing application beco
- OR-OCAAP-1067-d1s3: A software vendor wants to ship one application to two hundred customers with a single code base, and each cus
- OR-OCAAP-1067-d1s3: A vendor stores shared lookup data in the application root and wants each customer database to append its own 
- OR-OCAAP-1067-d1s3: An application architect asks which clause turns a newly created pluggable database into an application contai
- OR-OCAAP-1067-d1s3: A DBA runs CREATE PLUGGABLE DATABASE in the CDB root of an application container in a customer environment tha
- OR-OCAAP-1067-d1s3: A test team needs a throwaway copy of a production pluggable database inside the same container database so it
- OR-OCAAP-1067-d1s3: A reporting copy must track the changes made to its source database without a full rebuild every night in the 
- OR-OCAAP-1067-d1s3: A DBA relocates a pluggable database into a second container database while the source is still serving live a
- OR-OCAAP-1067-d1s3: A DBA prepares to move a pluggable database between container databases and wants to confirm the connectivity 
- OR-OCAAP-1067-d1s3: A tenant database is retired and the DBA plugs a replacement container into the same root. Which statement fro
- OR-OCAAP-1067-d1s3: An application root holds a template that lets the team create a new customer container in seconds. What is th
- OR-OCAAP-1067-d1s3: A DBA is comparing the supported ways of bringing an existing application into an application container. Which
- OR-OCAAP-1067-d1s3: A new pluggable database is created in an application root and the DBA wants to confirm where it stands before
- OR-OCAAP-1067-d2s1: A DBA has to restore a single data file after a media failure without touching the rest of the customer databa
- OR-OCAAP-1067-d2s1: A hospital runs its production database in NOARCHIVELOG mode, and the DBA takes a hot backup with RMAN every n
- OR-OCAAP-1067-d2s1: An operations team wants the nightly backup to run with no downtime and still be fully recoverable afterwards.
- OR-OCAAP-1067-d2s1: After an unrelated outage the DBA discovers that the control file and every backup of the production database 
- OR-OCAAP-1067-d2s1: A consulting firm supports many customers and wants one RMAN repository to hold the backup history of each cus
- OR-OCAAP-1067-d2s1: A small customer has no spare database to host a recovery catalog and accepts a single point of failure for ba
- OR-OCAAP-1067-d2s1: A backup job writes to two tape libraries and the throughput is half of what the team expected from the hardwa
- OR-OCAAP-1067-d2s1: A performance engineer wants to work out which stage of a backup job is the constraint before adding more chan
- OR-OCAAP-1067-d2s1: A regulated bank wants every backup to be restorable to the same point in time without applying archived redo 
- OR-OCAAP-1067-d2s1: A team has finished its backup policy and wants to record it once, so that every scheduled job applies the sam
- OR-OCAAP-1067-d2s1: A support engineer has been asked to confirm that a backup taken last week still exists and is usable before a
- OR-OCAAP-1067-d2s1: An audit team asks the DBA to prove that the nightly backup could actually be restored rather than just confir
- OR-OCAAP-1067-d2s1: A team plans to back up an entire database on a schedule and wants to know which files the BACKUP command can 
- OR-OCAAP-1067-d2s1: A DBA needs to recover a single corrupt block inside one data file while the rest of the database stays in pro
- OR-OCAAP-1067-d2s1: A DBA is auditing the backup window and has noticed one backup set listed with pieces whose status is not AVAI
- OR-OCAAP-1067-d2s2: A production database lost two data files to a failed storage array and the DBA wants the database back withou
- OR-OCAAP-1067-d2s2: A DBA has restored a damaged data file and must now bring it level with the rest of the database. According to
- OR-OCAAP-1067-d2s2: After a storage incident the DBA restored the control file from a backup, and no data files need restoring. Wh
- OR-OCAAP-1067-d2s2: A data corruption alert appears on an encrypted tablespace and the DBA starts media recovery for that tablespa
- OR-OCAAP-1067-d2s2: A DBA wants to check which data files will need media recovery after a failure incident, before deciding what 
- OR-OCAAP-1067-d2s2: A storage failure corrupted a handful of blocks in one data file while the rest of the database stayed online 
- OR-OCAAP-1067-d2s2: A backup set needed for a recovery has been deleted from the repository, and RMAN reports that the required ba
- OR-OCAAP-1067-d2s2: An operations team wants to confirm each night that the backup it just took could actually be restored, withou
- OR-OCAAP-1067-d2s2: A DBA is preparing the runbook for a media failure and needs to know which archived redo logs the recovery wil
- OR-OCAAP-1067-d2s2: A company runs its database on a single instance and the team wants to rehearse a full restore on a spare host
- OR-OCAAP-1067-d2s2: A DBA runs RMAN and sees that the backup pieces required by a restore are recorded in the repository but the m
- OR-OCAAP-1067-d2s2: A team wants to shorten the time needed to restore a data file whose contents are intact apart from a few corr
- OR-OCAAP-1067-d2s2: A DBA has finished a complete recovery of a production database and is about to open it for service. Which det
- OR-OCAAP-1067-d2s2: A storage administrator replaced a failed disk array and the DBA must recover the customer database that was r
- OR-OCAAP-1067-d2s3: A DBA needs to undo an accidental mass delete from a production database and wants the fastest route back to a
- OR-OCAAP-1067-d2s3: A DBA is asked to configure the customer database so that it can be rewound in place after a mistake has happe
- OR-OCAAP-1067-d2s3: A team discovers a serious corruption incident at 02:00 and asks whether enabling flashback logging now would 
- OR-OCAAP-1067-d2s3: A CDB hosts twelve pluggable databases for the customer estate and one of them has corrupted data. The DBA wan
- OR-OCAAP-1067-d2s3: A DBA must rewind one pluggable database to a known state and is choosing between a PDB restore point and a CD
- OR-OCAAP-1067-d2s3: A DBA wants to rehearse an upgrade on a copy of the production database before the change window opens. What d
- OR-OCAAP-1067-d2s3: A DBA is planning a duplication of the customer production database and wonders how far the resulting copy can
- OR-OCAAP-1067-d2s3: A team copies a database with operating system utilities instead of the DUPLICATE command and then wants to re
- OR-OCAAP-1067-d2s3: A customer must move a tablespace from a little endian server to a big endian server. Which RMAN command does 
- OR-OCAAP-1067-d2s3: A DBA is preparing the RMAN script that will place converted data files in a new directory on the destination 
- OR-OCAAP-1067-d2s3: A DBA must move a subset of a database to a new server as part of a migration as part of a migration and has b
- OR-OCAAP-1067-d2s3: A DBA is choosing between an RMAN database point-in-time recovery and a Flashback Database operation for a mis
- OR-OCAAP-1067-d2s3: A DBA takes a full backup of a running database and later restores it after an outage in the data centre where
- OR-OCAAP-1067-d3s1: A support engineer is asked why yesterday afternoon slowed down in production without anyone reproducing the l
- OR-OCAAP-1067-d3s1: An incident review asks a senior DBA what ADDM reports back to the team besides the problems that it found in 
- OR-OCAAP-1067-d3s1: A team turns STATISTICS_LEVEL down to BASIC on a busy instance to reduce overhead, and later finds that a manu
- OR-OCAAP-1067-d3s1: Cloud Control is unavailable in one of the data centres that the team supports, and the DBA has to create a ba
- OR-OCAAP-1067-d3s1: A DBA compares the moving window baseline against the AWR retention setting on a new instance in that environm
- OR-OCAAP-1067-d3s1: A baseline is needed for a period that the default moving window does not reach back to cover. What does the O
- OR-OCAAP-1067-d3s1: A team wants the database to redistribute memory between the SGA and the instance PGA on its own rather than f
- OR-OCAAP-1067-d3s1: A DBA sets MEMORY_TARGET to 5 GB and INMEMORY_SIZE to 1 GB on a customer instance that also runs the memoptimi
- OR-OCAAP-1067-d3s1: A developer builds a database with DBCA using the basic installation option during a platform refresh and asks
- OR-OCAAP-1067-d3s1: A DBA has to find which parts of a session are waiting before any tuning work can begin on a new system in tha
- OR-OCAAP-1067-d3s1: A DBA wants the cumulative service time of each wait class over the period since the instance was started. Whi
- OR-OCAAP-1067-d3s1: A container database holds forty pluggable databases and a DBA needs to understand exactly what a CDB level sn
- OR-OCAAP-1067-d3s1: A DBA wants to keep performance history for longer than the default period so that a seasonal pattern can be c
- OR-OCAAP-1067-d3s1: An administrator needs the diagnostic data that the workload repository holds moved to another system for cent
- OR-OCAAP-1067-d3s1: A team asks where the ADDM findings that the DBA sees in a report are stored so that they can be queried later
- OR-OCAAP-1067-d3s2: A DBA without access to Cloud Control needs to take an AWR snapshot by hand during an incident. What does the 
- OR-OCAAP-1067-d3s2: An operations team needs to know how finely the workload history is sampled and how far back that history reac
- OR-OCAAP-1067-d3s2: A DBA is asked to produce an AWR report for a customer who insists on running it from the command line rather 
- OR-OCAAP-1067-d3s2: A CDB administrator wants a single snapshot that covers the root and every pluggable database at once for the 
- OR-OCAAP-1067-d3s2: A team supports an Active Data Guard standby database alongside its primary and wonders whether the standby co
- OR-OCAAP-1067-d3s2: A company centralises its monitoring and wants one central host to gather the workload history from many datab
- OR-OCAAP-1067-d3s2: A DBA wants to understand which parts of the workload consumed the most time during a busy reporting window in
- OR-OCAAP-1067-d3s2: A DBA reviews the AWR history and wants a named, preserved record of a known good period so that later compari
- OR-OCAAP-1067-d3s2: An administrator needs to reduce the space that the workload history occupies on a tight data volume without l
- OR-OCAAP-1067-d3s2: A DBA asks what the Automatic Workload Repository actually stores, given that many other diagnostic tools read
- OR-OCAAP-1067-d3s2: A team wants the snapshot interval to match a short incident window so that the resulting report shows more de
- OR-OCAAP-1067-d3s2: A customer reports that the AWR reports on their standby database show less than the reports taken on the prim
- OR-OCAAP-1067-d3s3: A developer asks which stages the database goes through between the moment a statement is issued and the rows 
- OR-OCAAP-1067-d3s3: An application team wants to cut the parse overhead on a high volume reporting API that runs the same shape of
- OR-OCAAP-1067-d3s3: A DBA is asked what a cursor actually is in the context of a parse call, and where the memory behind it lives 
- OR-OCAAP-1067-d3s3: An investigation needs to correlate one statement across two instances that run the same release of the databa
- OR-OCAAP-1067-d3s3: A DBA sees a high hard parse count on an OLTP instance during the morning peak and wonders which statements co
- OR-OCAAP-1067-d3s3: A batch job runs a series of DDL statements each night in the batch environment in the batch environment and t
- OR-OCAAP-1067-d3s3: A performance review finds many sessions waiting on latches during the morning peak window on a busy instance.
- OR-OCAAP-1067-d3s3: A query plan looks wrong to the DBA and the team suspects that the optimizer is working from old information a
- OR-OCAAP-1067-d3s3: A DBA is asked what the optimizer actually does with the statistics that it holds on the objects in the query 
- OR-OCAAP-1067-d3s3: A team wants to understand how the optimizer treats the distribution of values in a column before it picks an 
- OR-OCAAP-1067-d3s3: An analyst wants to compare the statistics that the optimizer used last month with the statistics that are in 
- OR-OCAAP-1067-d3s3: A DBA wants to see the plan that the optimizer actually chose for a statement rather than the plan that it wou
- OR-OCAAP-1067-d3s3: A support engineer is asked how the optimizer can be steered towards a better plan without rewriting the state
- OR-OCAAP-1067-d3s3: A DBA notices that one SQL ID shows several different plan hash values in the shared pool of the instance. Wha
- OR-OCAAP-1067-d3s4: A DBA has a high load statement that runs badly in production and wants a documented recommendation for the cu
- OR-OCAAP-1067-d3s4: A DBA asks which product the SQL Tuning Advisor belongs to before the licensing team reviews the cost of the e
- OR-OCAAP-1067-d3s4: A team applies a SQL Tuning Advisor recommendation and the advisor lists several actions alongside the plan ch
- OR-OCAAP-1067-d3s4: A DBA is preparing to test an index change and needs a fixed set of statements that both the old and the new c
- OR-OCAAP-1067-d3s4: A DBA wants to know exactly what a complete SQL Performance Analyzer analysis has to contain before running on
- OR-OCAAP-1067-d3s4: A DBA compares two SQL Performance Analyzer trials and finds that the statements differed between them, so the
- OR-OCAAP-1067-d3s4: Cloud Control is not available in the environment where the team must run a SQL Performance Analyzer compariso
- OR-OCAAP-1067-d3s4: A team wants to test whether a change to the application logic causes a regression when the real production wo
- OR-OCAAP-1067-d3s4: A DBA is about to replay a captured workload on a test system and wants to know what state the test data must 
- OR-OCAAP-1067-d3s4: A DBA wants to turn on the Database In-Memory column store on a production instance for the customer workload 
- OR-OCAAP-1067-d3s4: A container database holds many pluggable databases and the team wants to give one of them a smaller share of 
- OR-OCAAP-1067-d3s4: A DBA is sizing the Database In-Memory Base Level for the customer container database and needs the documented
- OR-OCAAP-1067-d3s4: A DBA needs the IM column store enabled on a busy customer instance and cannot take a restart during the busin
- OR-OCAAP-1067-d4s1: A platform team installs a single-instance database on a bare host and wants the instance, the listener and th
- OR-OCAAP-1067-d4s1: A DBA is asked which components Oracle Restart puts under its control on a standalone server in the customer e
- OR-OCAAP-1067-d4s1: A support engineer wants to know how Oracle Restart decides that a component needs restarting after a host fai
- OR-OCAAP-1067-d4s1: A DBA runs Oracle Real Application Clusters and asks whether Oracle Restart is the component that restarts the
- OR-OCAAP-1067-d4s1: A DBA wants the standby database in an Oracle Data Guard pair to fail over connections automatically in a Grid
- OR-OCAAP-1067-d4s1: A provisioning team wants every database in the estate to share one repeatable data file layout. What does the
- OR-OCAAP-1067-d4s1: An automation team wants to build a container database on thirty hosts with no operator present and no credent
- OR-OCAAP-1067-d4s1: A DBA must move an existing database into a new Oracle home so that the new release can be proved before it is
- OR-OCAAP-1067-d4s1: After the database has been moved into the new Oracle home, the DBA checks which software the registered servi
- OR-OCAAP-1067-d4s1: An estate is being moved to a new Oracle home for the release, and the team wants the configuration of the sou
- OR-OCAAP-1067-d4s1: A platform team is preparing a new standalone host and needs the Grid Infrastructure layer in place before the
- OR-OCAAP-1067-d4s1: A DBA is documenting the components that Oracle Restart supervises on the host and needs to explain what happe
- OR-OCAAP-1067-d4s1: An engineer has moved a database to a new Oracle home and now wants the change confirmed with a documented che
- OR-OCAAP-1067-d4s1: A team installs a database with DBCA on a host that already runs Oracle Restart for another database. What doe
- OR-OCAAP-1067-d4s2: A customer asks how the quarterly updates now reach a running Oracle AI Database installation in their own dat
- OR-OCAAP-1067-d4s2: A DBA is choosing between the two delivery formats for a Release Update and wants to know what each one implie
- OR-OCAAP-1067-d4s2: A team wants to prove a new Release Update before the estate adopts it, and keeps the old home intact in case 
- OR-OCAAP-1067-d4s2: A DBA has to apply a Release Update to a clustered customer estate and wants the database instances to keep ru
- OR-OCAAP-1067-d4s2: A DBA plans a zero-downtime patch for a cluster and wants to know which release level the estate has to be at 
- OR-OCAAP-1067-d4s2: A customer plans a zero-downtime patch and asks what happens to the database and Grid Infrastructure listeners
- OR-OCAAP-1067-d4s2: A DBA reads that a zero-downtime patch may stop part way through and wants to know the condition that triggers
- OR-OCAAP-1067-d4s2: A platform team wants to understand what a Grid Infrastructure upgrade actually changes on a running cluster. 
- OR-OCAAP-1067-d4s2: A DBA is planning a Grid Infrastructure upgrade and wants the nodes to stay in service while the change happen
- OR-OCAAP-1067-d4s2: A DBA wants to install the new Grid Infrastructure release beside the current one so that the old home stays a
- OR-OCAAP-1067-d4s2: A cluster will not start after a failed upgrade and the DBA needs to patch it back into service on the node. W
- OR-OCAAP-1067-d4s2: A DBA has finished a Grid Infrastructure upgrade and wants to apply a patch to the deployment afterwards. What
- OR-OCAAP-1067-d4s2: A DBA has applied a zero-downtime Grid Infrastructure patch and finds that the operating system drivers are st
- OR-OCAAP-1067-d4s2: A platform team wants to know whether they can apply a Release Update while the Grid Infrastructure is being i
- OR-OCAAP-1067-d5s1: A retailer wants to search its product catalogue by meaning rather than by keywords, and the architect wants t
- OR-OCAAP-1067-d5s1: A search team compares two embedding approaches and wonders which one to use for legal documents where exact t
- OR-OCAAP-1067-d5s1: A DBA must explain to an application team why a vector search returns an approximate rather than an exact answ
- OR-OCAAP-1067-d5s1: A developer wants one index that serves both keyword searches and semantic similarity queries against the same
- OR-OCAAP-1067-d5s1: A DBA has a partitioned table with a vector column and wants queries that filter on the partition key to stay 
- OR-OCAAP-1067-d5s1: A platform team creates an HNSW vector index and finds that the creation fails for lack of memory in the pool 
- OR-OCAAP-1067-d5s1: A DBA wants the vector pool to follow the size of the HNSW indexes as the base tables change underneath it in 
- OR-OCAAP-1067-d5s1: An application team wants to run a vector similarity query together with a relational filter in one statement 
- OR-OCAAP-1067-d5s1: A customer asks how to run a search that combines a keyword match with a meaning based match in a single reque
- OR-OCAAP-1067-d5s1: A DBA is asked which SQL constructs the current release adds for working with vectors inside the customer data
- OR-OCAAP-1067-d5s1: An architect is deciding how the application will reach the vector features for the customer workload for the 
- OR-OCAAP-1067-d5s2: A booking system has several sessions updating the same seat row for the customer service for the customer ser
- OR-OCAAP-1067-d5s2: An architect wants to store the features of a machine learning model as attributes in one de-normalised custom
- OR-OCAAP-1067-d5s2: A data engineering team had to split a transaction because a parallel update on one table blocked later statem
- OR-OCAAP-1067-d5s2: A loading job writes rows directly into a hybrid columnar table and the team complains that the compression ov
- OR-OCAAP-1067-d5s2: A DBA has a scheduled job in the customer estate that picks LOB segments with Segment Advisor and shrinks them
- OR-OCAAP-1067-d5s2: A DBA wants the analytics tables to be scannable in a columnar format in every storage tier of the customer es
- OR-OCAAP-1067-d5s2: A DBA notices that the System Monitor process is the bottleneck for temporary space housekeeping on a busy mul
- OR-OCAAP-1067-d5s2: A container database hosts several pluggable databases and one tenant is generating so much redo that the othe
- OR-OCAAP-1067-d5s2: A team loads data into the rowstore at high speed and wants to combine that with the in-memory column store. W
- OR-OCAAP-1067-d5s2: A DBA is asked which release change reduces the overall storage used by the index organized tables in the cust
- OR-OCAAP-1067-d5s3: A retailer wants to serve its catalogue browsing traffic from a fast in-memory cache in front of the customer 
- OR-OCAAP-1067-d5s3: A Java application wants some of its read-only code paths served from True Cache without the team rewriting th
- OR-OCAAP-1067-d5s3: A database has a heavy write workload and the DBA finds that flashback logging slows the customer instance dow
- OR-OCAAP-1067-d5s3: A security officer wants to know how the release protects the customer backups against an administrator who ha
- OR-OCAAP-1067-d5s3: A DBA has a database where one badly behaved transaction is holding up the recovery of all the others after a 
- OR-OCAAP-1067-d5s3: A sharded database must place a customer record in the location chosen by the business at the time of insert r
- OR-OCAAP-1067-d5s3: A platform team wants replication in a globally distributed database without adding GoldenGate or Data Guard t
- OR-OCAAP-1067-d5s3: A sharded application needs customer rows that are identical on every shard and are updated together with the 
- OR-OCAAP-1067-d5s3: A database administrator wants the flashback logs to stop competing with the data files for the same fast disk
- OR-OCAAP-1067-d5s4: A DBA has to patch an open pluggable database while highly privileged local users are still signed in to it. W
- OR-OCAAP-1067-d5s4: A platform team wants the billing pluggable database to open before the reporting ones when the container data
- OR-OCAAP-1067-d5s4: A consolidated host runs several container databases and the finance tenant is taking CPU that the other tenan
- OR-OCAAP-1067-d5s4: A support team wants to see the SQL that ran in a short lived session but does not want to turn on full real-t
- OR-OCAAP-1067-d5s4: A security team wants to know where SQL Firewall sits in the architecture and what it is able to inspect on th
- OR-OCAAP-1067-d5s4: A DBA is hardening the connection path to the database and wants to know which session context SQL Firewall us
- OR-OCAAP-1067-d5s4: An estate is moving to the current release and the security team wants to know what changed in how the listene
- OR-OCAAP-1067-d5s4: A DBA wants the older certificate matching behaviour back for one legacy application during a migration window
- OR-OCAAP-1067-d5s4: A bank wants the tamper evidence of a blockchain table to be scoped to a single customer account rather than t
- OR-OCAAP-1067-d5s4: A team stores an audit trail of its application tables and wants the trail to be tamper evident. What does the
- OR-OCAAP-1067-d5s4: An application team wants one statement that returns relational rows as a JSON document without changing how t

## What to hand back

The JSON object, exactly as specified above, with 40 questions in
it. Nothing else except the two short lines of self-check at the end.
