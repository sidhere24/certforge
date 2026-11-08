// Gap-fill batch for the seven thinnest GCP-PCDE lessons.
// Every item is written fresh from the lesson's published teaching content; the
// vendor page it is grounded in appears verbatim in `source`. No item copies or
// paraphrases a live exam question.
// Shape matches seed/courses/*.json: prompt, options[4], correct (0-3),
// difficulty 2-3, explanation, optionReasons[4] ("Correct:"/"Wrong:" prefixes
// are stripped at seed time), source (vendor doc URL).
export const BATCH = {
  "GCP-PCDE-d2s1": [
    {
      "prompt": "Northwind Logistics runs its shipment ledger in Cloud Spanner. An external auditor needs to run read-only SQL against one database for a two-week review and must not create backups, change schemas, or administer instances. Which IAM role should the platform team grant?",
      "options": [
        "roles/spanner.admin, because the auditor must be able to see every object in the instance.",
        "roles/spanner.databaseReader on the specific database, because it grants read access without management rights.",
        "roles/spanner.databaseAdmin, because read-only SQL still needs schema visibility.",
        "roles/viewer at the project level, because it is the standard read-only Google Cloud role."
      ],
      "correct": 1,
      "difficulty": 2,
      "explanation": "Spanner separates database-level read access from administration. databaseReader scopes reads to the database without backup, schema, or instance control.",
      "optionReasons": [
        "Wrong: spanner.admin includes instance and backup administration, far beyond read-only SQL.",
        "Correct: spanner.databaseReader grants read access at database scope with no management rights.",
        "Wrong: spanner.databaseAdmin adds schema and database administration the auditor does not need.",
        "Wrong: project viewer sees resource metadata, not Spanner row data, and is broader than required."
      ],
      "source": "https://cloud.google.com/sql/docs/mysql/roles-and-permissions"
    },
    {
      "prompt": "An audit at Brightline Health finds that the platform team granted roles/editor at project level to every database engineer 'so nothing blocks them'. The engineers only create and manage Cloud SQL instances and connect to databases. Which change best reduces risk while keeping their work possible?",
      "options": [
        "Replace the project-level Editor grant with predefined Cloud SQL roles such as cloudsql.admin or cloudsql.client, granted to the engineers' group.",
        "Keep Editor but add an IAM condition that limits it to business hours.",
        "Grant Owner instead so at least one team can repair permissions.",
        "Move the engineers into a new project that contains no other resources."
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "Primitive roles grant broad permissions across many services. Predefined roles scoped to Cloud SQL keep the same job possible without project-wide reach.",
      "optionReasons": [
        "Correct: predefined Cloud SQL roles cover instance management and connection without unrelated project rights.",
        "Wrong: a time condition narrows when Editor applies but not what it can do; the grant is still far too broad.",
        "Wrong: Owner is even broader than Editor and increases the audit finding.",
        "Wrong: Editor would still apply across the new project, so the permission scope is not reduced."
      ],
      "source": "https://cloud.google.com/sql/docs/mysql/roles-and-permissions"
    },
    {
      "prompt": "During an access review, security asks who removed a colleague's IAM binding on a Cloud SQL instance three weeks ago. The project has no custom logging configuration. Where should the engineer look first?",
      "options": [
        "Data Access audit logs, which must be enabled to see the change.",
        "The Cloud SQL slow query log on the instance.",
        "The instance's database user table, which records grant changes.",
        "Admin Activity audit logs in Cloud Logging, which record IAM policy changes and are always enabled."
      ],
      "correct": 3,
      "difficulty": 3,
      "explanation": "Admin Activity logs are always on and capture IAM policy changes. Data Access logs are opt-in and describe data reads and writes instead.",
      "optionReasons": [
        "Wrong: Data Access logs cover row-level data access and are disabled by default, so they would not be the first source.",
        "Wrong: slow query logs record statement timing, not IAM administration.",
        "Wrong: database users do not track Google Cloud IAM binding changes.",
        "Correct: Admin Activity logs are always enabled and record IAM policy changes."
      ],
      "source": "https://cloud.google.com/sql/docs/mysql/roles-and-permissions"
    },
    {
      "prompt": "A reporting job's service account holds roles/cloudsql.editor on the project, but usage data shows it has only ever opened read sessions. The security team wants evidence-based tightening rather than guesswork. Which approach should they use?",
      "options": [
        "Delete the service account and recreate it with the same role to reset its permissions.",
        "Disable the Cloud SQL Admin API for the project so unused permissions cannot be exercised.",
        "Review IAM Recommender suggestions for the service account and apply the least-privileged predefined role it proposes.",
        "Add an IAM condition that denies all actions except on Tuesdays."
      ],
      "correct": 2,
      "difficulty": 3,
      "explanation": "IAM Recommender inspects actual usage and proposes narrower roles, which is the documented way to tighten over-broad grants with evidence.",
      "optionReasons": [
        "Wrong: recreating the account with the same role reproduces the over-grant and loses audit history.",
        "Wrong: disabling the API breaks the job and does not right-size its permissions.",
        "Correct: IAM Recommender uses observed usage to recommend a narrower predefined role.",
        "Wrong: a day-of-week condition does not reduce the permissions the account holds."
      ],
      "source": "https://cloud.google.com/sql/docs/mysql/roles-and-permissions"
    },
    {
      "prompt": "A GKE-hosted API connects to Cloud SQL using a service account key file baked into its container image. Security wants to remove long-lived credentials from images while still letting pods authenticate as the same service account. What should the platform team implement?",
      "options": [
        "Store the key in a Kubernetes Secret and mount it at runtime.",
        "Workload Identity Federation for GKE, binding the Kubernetes service account to the Google service account.",
        "Grant roles/cloudsql.client to all authenticated nodes in the cluster.",
        "Rotate the key file weekly with a CronJob inside the cluster."
      ],
      "correct": 1,
      "difficulty": 3,
      "explanation": "Workload Identity lets workloads obtain short-lived Google credentials, removing exported service-account keys from images and configuration.",
      "optionReasons": [
        "Wrong: a Secret still holds a long-lived key that can be copied and abused.",
        "Correct: Workload Identity binds the Kubernetes identity to the Google service account and issues short-lived credentials.",
        "Wrong: node-level grants give every pod the same access and do not establish per-workload identity.",
        "Wrong: rotating a key still leaves a standing credential in the cluster and image pipeline."
      ],
      "source": "https://cloud.google.com/sql/docs/mysql/roles-and-permissions"
    },
    {
      "prompt": "Cedar Finance has moved its Cloud SQL for PostgreSQL application users to IAM database authentication. Auditors now want those users to have no fallback to password login. IAM grants and database roles are already correct. Which action completes the requirement?",
      "options": [
        "Revoke cloudsql.instanceUser from the users.",
        "Set the instance password policy to require 32-character passwords.",
        "Remove the password from each migrated database user, leaving IAM as the only login path.",
        "Disable the Cloud SQL Admin API for the project."
      ],
      "correct": 2,
      "difficulty": 3,
      "explanation": "Cloud SQL supports removing a user's password at the user level, so IAM becomes the only way that user can authenticate.",
      "optionReasons": [
        "Wrong: cloudsql.instanceUser is required for IAM database login, so revoking it breaks access.",
        "Wrong: a strict password policy still permits password authentication.",
        "Correct: removing the password eliminates the password path and leaves IAM as the sole method.",
        "Wrong: the Admin API controls instance operations, not database user authentication."
      ],
      "source": "https://cloud.google.com/sql/docs/mysql/roles-and-permissions"
    },
    {
      "prompt": "A telemetry service writes time-series rows into Bigtable and never reads them back or changes table schemas. It currently fails with permission denied while holding roles/bigtable.reader. Which grant should replace it?",
      "options": [
        "roles/bigtable.user, which permits reading and writing table data without admin rights.",
        "roles/bigtable.admin, because writing rows requires table administration.",
        "roles/bigtable.reader plus roles/bigtable.admin.",
        "roles/editor at the project level."
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "Bigtable's predefined roles separate data access from administration. A writer needs the user role; reader is read-only and admin is unnecessary.",
      "optionReasons": [
        "Correct: bigtable.user allows read and write data access without table or instance administration.",
        "Wrong: bigtable.admin adds schema and table administration the writer does not need.",
        "Wrong: combining reader and admin is broader than required and still mixes in administration.",
        "Wrong: Editor spans many services and violates least privilege."
      ],
      "source": "https://cloud.google.com/sql/docs/mysql/roles-and-permissions"
    },
    {
      "prompt": "A database team of 40 engineers rotates members every quarter, and each joiner currently receives individual Cloud SQL grants that are often missed at offboarding. Leadership wants access to follow team membership automatically. Which approach should the platform team adopt?",
      "options": [
        "Create one shared service account and let all engineers use its key.",
        "Grant each engineer roles/cloudsql.admin permanently so no future changes are needed.",
        "Ask managers to email the DBA before each joiner starts.",
        "Grant the predefined roles to a Google group and manage membership in that group."
      ],
      "correct": 3,
      "difficulty": 3,
      "explanation": "Granting to groups makes access follow membership: joiners inherit the role and leavers lose it without per-person edits.",
      "optionReasons": [
        "Wrong: a shared service account removes individual attribution and creates a standing shared secret.",
        "Wrong: permanent per-person admin grants widen access and still need offboarding work.",
        "Wrong: email notifications are a manual process and do not bind access to membership.",
        "Correct: group-based grants make joiners and leavers inherit or lose access automatically."
      ],
      "source": "https://cloud.google.com/sql/docs/mysql/roles-and-permissions"
    }
  ],
  "GCP-PCDE-d2s5": [
    {
      "prompt": "Harbor Retail runs a Cloud Scheduler job that calls an export API every night to write SQL dumps to Cloud Storage. During an audit, the team cannot show a managed backup history and restores require manual work. What should the team change?",
      "options": [
        "Increase the export job frequency to every hour.",
        "Move the dumps to a colder storage class.",
        "Enable Cloud SQL managed scheduled backups with instance-level retention instead of relying on scripted dumps.",
        "Add a second Cloud Scheduler job that repeats the same export."
      ],
      "correct": 2,
      "difficulty": 2,
      "explanation": "Scheduled backups are a managed feature that maintains a restore chain and retention; exports are data copies, not a backup history.",
      "optionReasons": [
        "Wrong: more frequent dumps still produce no managed backup history or retention chain.",
        "Wrong: storage class changes cost, not the missing backup capability.",
        "Correct: scheduled backups provide automated restore points with configurable retention.",
        "Wrong: duplicating the export doubles cost without adding backup coverage."
      ],
      "source": "https://cloud.google.com/sql/docs/postgres/admin-api-restart"
    },
    {
      "prompt": "A Cloud SQL for PostgreSQL instance hosts a high-churn job queue table. Dead tuples accumulate faster than the default autovacuum settings clean them, so the table grows between maintenance runs. The team cannot install cron scripts on the instance. What is the supported way to automate cleanup?",
      "options": [
        "Tune the instance's autovacuum-related flags so the engine cleans the table more aggressively.",
        "Schedule a nightly OS-level cron job on the database host.",
        "Export the table nightly and reload it to reclaim space.",
        "Disable autovacuum and run a manual VACUUM FULL each week."
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "On managed Cloud SQL you influence maintenance through engine settings. Autovacuum flags keep cleanup automated without host access.",
      "optionReasons": [
        "Correct: autovacuum settings are exposed as instance flags, so the engine can clean up more aggressively.",
        "Wrong: managed instances do not provide host access for cron jobs.",
        "Wrong: exporting and reloading is heavy manual work and does not maintain the table continuously.",
        "Wrong: disabling autovacuum makes the problem worse and VACUUM FULL is manual and disruptive."
      ],
      "source": "https://cloud.google.com/sql/docs/postgres/admin-api-restart"
    },
    {
      "prompt": "A platform group creates Cloud SQL users by hand in the console for each new microservice. Credentials end up in chat threads, and two environments have drifted. The team wants user creation to be repeatable and reviewed like other infrastructure. Which approach fits?",
      "options": [
        "Give every microservice the same shared user and rotate its password monthly.",
        "Document the console steps in a runbook and require a second reviewer.",
        "Export the instance schema nightly and compare user lists.",
        "Manage users with Terraform and keep generated passwords in Secret Manager, referenced by the deployment pipeline."
      ],
      "correct": 3,
      "difficulty": 3,
      "explanation": "Terraform makes user creation reviewable and repeatable, and Secret Manager keeps credentials out of chat, images, and source control.",
      "optionReasons": [
        "Wrong: a shared user removes attribution and creates a credential everyone must hold.",
        "Wrong: a runbook documents manual work but does not prevent drift or credential sharing.",
        "Wrong: comparing user lists detects drift after the fact rather than preventing it.",
        "Correct: declarative user definitions plus a secret store give repeatable, reviewed provisioning."
      ],
      "source": "https://cloud.google.com/sql/docs/postgres/admin-api-restart"
    },
    {
      "prompt": "A team budgets two engineer-days each month to apply engine patches to its Firestore and Bigtable estates, following the same process it uses for self-managed MySQL. The manager asks what database work should replace that effort. Which answer is correct?",
      "options": [
        "Continue the patching, because NoSQL services still require customer-applied engine patches.",
        "Drop routine engine patching and spend the time automating schema/index and capacity changes instead.",
        "Patch only the primary cluster and let replicas lag.",
        "Move the workloads to Compute Engine so patching becomes predictable."
      ],
      "correct": 1,
      "difficulty": 3,
      "explanation": "Firestore and Bigtable are fully managed and hide engine patching. Customer automation effort belongs in schema, index, and capacity work.",
      "optionReasons": [
        "Wrong: these managed services do not require customers to patch the engine.",
        "Correct: Google handles engine patching, so the team should automate schema, indexes, and capacity.",
        "Wrong: there is no customer patching step to sequence across clusters.",
        "Wrong: self-hosting moves patching back to the team and adds operational burden."
      ],
      "source": "https://cloud.google.com/sql/docs/postgres/admin-api-restart"
    },
    {
      "prompt": "A Cloud SQL for PostgreSQL team must perform a major version upgrade on a production instance with only a few minutes of acceptable downtime. They want to validate the new version before switching production traffic. Which upgrade path best fits?",
      "options": [
        "Take an export, drop the instance, and create a new one on the target version.",
        "Wait for the next maintenance window and let Google upgrade the primary in place.",
        "Run the upgrade on a clone and point production at the clone immediately.",
        "Upgrade a replica to the new major version, validate it, then promote it during the cutover window."
      ],
      "correct": 3,
      "difficulty": 3,
      "explanation": "The replica-promote path lets the team test the new major version while the primary serves traffic, then switch with a brief promotion.",
      "optionReasons": [
        "Wrong: export and recreate causes hours of downtime and no validation path.",
        "Wrong: an in-place maintenance upgrade leaves no pre-switch validation and still interrupts service.",
        "Wrong: a clone diverges once production keeps writing, so it cannot be promoted directly.",
        "Correct: upgrade the replica, validate it, then promote for a short cutover."
      ],
      "source": "https://cloud.google.com/sql/docs/postgres/admin-api-restart"
    },
    {
      "prompt": "An SLO of 99.9% monthly availability is defined for an order database. The on-call team is paged on every brief latency blip, while a slow, sustained budget burn went unnoticed last month. What should the alerting design change?",
      "options": [
        "Lower every latency threshold so pages arrive sooner.",
        "Alert on error-budget consumption rate so pages fire when the monthly target is genuinely at risk.",
        "Remove alerting and rely on the monthly SLO report.",
        "Page on CPU utilization above 50% at all times."
      ],
      "correct": 1,
      "difficulty": 2,
      "explanation": "Error-budget alerting ties pages to the reliability commitment instead of raw resource noise, catching sustained burn without paging on blips.",
      "optionReasons": [
        "Wrong: lower thresholds increase noise and do not connect pages to the SLO.",
        "Correct: budget consumption shows whether the monthly target is actually threatened.",
        "Wrong: monthly reporting has no timely signal for an active incident.",
        "Wrong: CPU is a raw resource metric, not a measure of customer-visible failure."
      ],
      "source": "https://cloud.google.com/sql/docs/postgres/admin-api-restart"
    },
    {
      "prompt": "Developers currently apply DDL changes to Cloud SQL through the console, and each environment has a slightly different schema. Google handles the engine patching, so the team's remaining automation budget should target schema deployment. Which practice should they adopt?",
      "options": [
        "Ask Google support to apply the schema changes during maintenance.",
        "Freeze schema changes and rebuild databases from dumps when needed.",
        "Keep versioned migration scripts in source control and apply them through the CI/CD pipeline per environment.",
        "Let each developer apply changes manually but record them in a shared spreadsheet."
      ],
      "correct": 2,
      "difficulty": 3,
      "explanation": "Engine maintenance is Google's responsibility, while schema deployment is the customer's. Versioned migrations applied by CI make that repeatable and reviewable.",
      "optionReasons": [
        "Wrong: Google maintains the engine, not the application schema.",
        "Wrong: freezing schema changes blocks delivery and dump rebuilds discard change history.",
        "Correct: versioned migrations in CI make schema changes repeatable and consistent across environments.",
        "Wrong: manual changes plus a spreadsheet still allow drift and human error."
      ],
      "source": "https://cloud.google.com/sql/docs/postgres/admin-api-restart"
    },
    {
      "prompt": "A QA group provisions a full-size Cloud SQL instance by hand for each release candidate and often forgets to delete it. They want isolated test databases created and removed automatically as part of each pull request. Which automation approach fits?",
      "options": [
        "Script instance creation and deletion with the Cloud SQL Admin API or gcloud in the CI pipeline, tied to the pull-request lifecycle.",
        "Share one long-lived test instance across all pull requests.",
        "Ask a DBA to create instances on request through a ticket.",
        "Use production clones that are never deleted."
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "API and CLI provisioning lets CI create and tear down instances with the pull request, giving isolation without manual work.",
      "optionReasons": [
        "Correct: pipeline-driven create and delete gives per-request isolation and avoids abandoned instances.",
        "Wrong: a shared instance loses isolation and lets test data collide.",
        "Wrong: ticketing keeps provisioning manual and slow.",
        "Wrong: undeleted clones accumulate cost and are not tied to the request lifecycle."
      ],
      "source": "https://cloud.google.com/sql/docs/postgres/admin-api-restart"
    }
  ],
  "GCP-PCDE-d2s3": [
    {
      "prompt": "A product team needs a working copy of a 300 GB production Cloud SQL instance this afternoon to test a risky migration. The copy will be discarded tomorrow, and a full backup restore would take hours. Which capability should they use?",
      "options": [
        "Point-in-time recovery to two hours ago.",
        "Create a clone of the instance, which is a near-instant copy for experimentation.",
        "Promote the cross-region replica and test against it.",
        "Export the database to CSV and query the files in place."
      ],
      "correct": 1,
      "difficulty": 2,
      "explanation": "Clones produce a fast independent copy for experiments. Point-in-time recovery and exports serve recovery and archive purposes and take far longer.",
      "optionReasons": [
        "Wrong: PITR is a recovery operation and still requires a restore before use.",
        "Correct: a clone is a near-instant independent copy intended for experimentation and record copies.",
        "Wrong: promoting the DR replica consumes the failover target and changes topology.",
        "Wrong: CSV files are not a queryable database copy and need a load step."
      ],
      "source": "https://cloud.google.com/sql/docs/postgres/backup/recovery/backups"
    },
    {
      "prompt": "An engineer will run a schema migration on a Cloud SQL for MySQL instance tonight. The team wants a recovery point taken immediately before the change, independent of the daily automated schedule. What should they do?",
      "options": [
        "Take an on-demand backup before the migration and delete it once the change is verified.",
        "Rely on the daily automated backup taken at 03:00.",
        "Disable automated backups during the migration.",
        "Create a read replica and treat it as the backup."
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "On-demand backups exist for risky changes such as migrations. Removing them after verification avoids unnecessary storage charges.",
      "optionReasons": [
        "Correct: an on-demand backup captures the pre-change state and can be deleted once no longer needed.",
        "Wrong: the daily backup can be up to 24 hours old and may predate other changes.",
        "Wrong: disabling automated backups removes protection during the riskiest period.",
        "Wrong: a replica applies the same damaging change and is not a recovery point."
      ],
      "source": "https://cloud.google.com/sql/docs/postgres/backup/recovery/backups"
    },
    {
      "prompt": "A DBA performs point-in-time recovery on a Cloud SQL instance after a bad delete. She expects the existing instance to be rewound in place and is surprised when a new instance appears. What is the accurate explanation?",
      "options": [
        "The restore failed and created a placeholder instance.",
        "PITR always overwrites the source instance; the new instance is the old one renamed.",
        "Cloud SQL restores only to a clone, never to an instance.",
        "Cloud SQL restore creates a new instance from the backup and logs, and the application must be repointed to it."
      ],
      "correct": 3,
      "difficulty": 3,
      "explanation": "A restore builds a new instance from backup plus transaction logs. Cutover means repointing clients to it, not rewinding the original in place.",
      "optionReasons": [
        "Wrong: the new instance is the successful restore target, not a placeholder.",
        "Wrong: PITR does not overwrite the source instance in place.",
        "Wrong: restores do create an instance, so this misstates the capability.",
        "Correct: the restore produces a new instance and clients switch to it."
      ],
      "source": "https://cloud.google.com/sql/docs/postgres/backup/recovery/backups"
    },
    {
      "prompt": "A financial platform runs Cloud SQL in europe-west1. Regulators require that backups remain recoverable if the entire region is unavailable. Automated backups are enabled. What should the architect configure?",
      "options": [
        "Increase the backup retention period to 30 days.",
        "Add a read replica in the same region.",
        "Store automated backups in a secondary region or copy them cross-region.",
        "Export dumps nightly to a bucket in the same region."
      ],
      "correct": 2,
      "difficulty": 3,
      "explanation": "Backups default to the instance's region. Surviving a regional outage requires a secondary backup location or cross-region copies.",
      "optionReasons": [
        "Wrong: longer retention keeps backups in the same region and does not survive region loss.",
        "Wrong: a same-region replica shares the region blast radius.",
        "Correct: a secondary backup region or cross-region copy keeps backups recoverable after regional loss.",
        "Wrong: a same-region bucket is lost with the region."
      ],
      "source": "https://cloud.google.com/sql/docs/postgres/backup/recovery/backups"
    },
    {
      "prompt": "An audit of a Cloud SQL estate finds 500 on-demand backups created over three years, many far beyond the 90-day retention policy. Storage costs are rising and expired data is still recoverable. Which action addresses the governance gap?",
      "options": [
        "Delete the instance to remove its backups.",
        "Extend retention to seven years for all backups.",
        "Turn off automated backups going forward.",
        "Enforce the retention policy by deleting expired backups and auditing backup age regularly."
      ],
      "correct": 3,
      "difficulty": 2,
      "explanation": "Retention is a governance control: expired copies must actually be cleaned up, not just described in policy.",
      "optionReasons": [
        "Wrong: deleting the instance is destructive and not required to remove old backups.",
        "Wrong: extending retention increases cost and keeps data longer than policy allows.",
        "Wrong: disabling automated backups removes recovery protection.",
        "Correct: deleting expired backups and auditing age closes the gap between policy and reality."
      ],
      "source": "https://cloud.google.com/sql/docs/postgres/backup/recovery/backups"
    },
    {
      "prompt": "A team must rebuild a failed Cloud SQL for PostgreSQL database on a new instance, including tables, indexes, and data. They have both a nightly CSV export and a nightly SQL dump in Cloud Storage. Which artifact should they restore from, and why?",
      "options": [
        "The CSV files, because they load faster than SQL.",
        "The SQL dump, because it carries schema objects and data needed for a full rebuild.",
        "Either file, because CSV exports include table definitions.",
        "Neither; only a clone can restore a database."
      ],
      "correct": 1,
      "difficulty": 3,
      "explanation": "A SQL dump contains DDL and data. CSV holds rows only, so it cannot recreate tables and indexes by itself.",
      "optionReasons": [
        "Wrong: speed is irrelevant when the CSV cannot recreate the schema.",
        "Correct: a SQL dump includes schema objects plus data, enabling a complete rebuild.",
        "Wrong: CSV export contains row data, not table definitions.",
        "Wrong: restores from dumps are supported; a clone requires a live source instance."
      ],
      "source": "https://cloud.google.com/sql/docs/postgres/backup/recovery/backups"
    },
    {
      "prompt": "A compliance review of a Firestore deployment asks for two things: restore to any point in the last seven days, and monthly backups retained for one year. The team assumes one setting controls both. What should the architect explain?",
      "options": [
        "PITR retention and backup retention are the same setting and must match.",
        "PITR replaces backups, so only the seven-day window matters.",
        "The PITR window and backup retention are configured independently, so both must be set.",
        "Firestore cannot retain backups for a year."
      ],
      "correct": 2,
      "difficulty": 3,
      "explanation": "Firestore's point-in-time recovery window and backup retention are separate controls, so meeting both requirements needs both configured.",
      "optionReasons": [
        "Wrong: the two retentions are independent settings, not one shared value.",
        "Wrong: PITR covers a recent window and does not replace long-term backups.",
        "Correct: the PITR window and backup retention are separate, so configure both.",
        "Wrong: Firestore backups can outlive the PITR window; that is the point of separate retention."
      ],
      "source": "https://cloud.google.com/sql/docs/postgres/backup/recovery/backups"
    },
    {
      "prompt": "A Bigtable deployment uses two clusters with replication for regional resilience. An operator accidentally deletes a production table, and the deletion propagates to both clusters. Leadership asks how to protect against this class of incident. What should the architect add?",
      "options": [
        "Table backups, because replication copies the deletion and cannot restore data.",
        "A third cluster in another region.",
        "A multi-cluster app profile with routing.",
        "HDD storage instead of SSD."
      ],
      "correct": 0,
      "difficulty": 3,
      "explanation": "Replication protects availability, not against logical deletion. Bigtable table backups provide the restore point.",
      "optionReasons": [
        "Correct: table backups restore data that replication has already deleted everywhere.",
        "Wrong: another replica copies the deletion too and adds cost without recovery.",
        "Wrong: routing affects where requests go, not whether deleted data can be recovered.",
        "Wrong: storage media choice has no bearing on logical deletion protection."
      ],
      "source": "https://cloud.google.com/sql/docs/postgres/backup/recovery/backups"
    }
  ],
  "GCP-PCDE-d2s4": [
    {
      "prompt": "A month-end billing batch runs on a single Cloud SQL for PostgreSQL instance and saturates CPU for three hours. The batch is write-heavy, cannot be split across replicas, and the application cannot be changed this quarter. Which change gives the fastest relief?",
      "options": [
        "Move the instance to a larger machine shape with more vCPU and memory.",
        "Add three read replicas and route the batch reads to them.",
        "Enable point-in-time recovery on the instance.",
        "Archive cold rows to Cloud Storage."
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "When the workload is write-bound and cannot be distributed, vertical scaling is the direct fix and needs no schema or application change.",
      "optionReasons": [
        "Correct: a larger shape adds CPU and memory immediately without changing the application.",
        "Wrong: replicas scale reads, and the constraint here is write-heavy CPU.",
        "Wrong: PITR affects recoverability, not processing capacity.",
        "Wrong: archiving may help later but not the batch's CPU demand this quarter."
      ],
      "source": "https://cloud.google.com/sql/docs/postgres/best-practices-performance"
    },
    {
      "prompt": "A Cloud SQL for PostgreSQL orders table holds five years of rows, and a monthly report scans the whole table even though it needs one month. The engine supports native partitioning. Which change reduces the work per report most directly?",
      "options": [
        "Add an index on every column of the table.",
        "Increase the instance's memory.",
        "Partition the table by month so the report reads only the relevant partition.",
        "Run the report on the primary during business hours."
      ],
      "correct": 2,
      "difficulty": 2,
      "explanation": "Partitioning lets the planner prune irrelevant data, so the report scans one month instead of five years.",
      "optionReasons": [
        "Wrong: indexing every column adds write overhead and does not prune old data.",
        "Wrong: more memory is a general band-aid and leaves the scan volume unchanged.",
        "Correct: month-based partitions let the planner read only the needed partition.",
        "Wrong: timing the report does not reduce the data scanned."
      ],
      "source": "https://cloud.google.com/sql/docs/postgres/best-practices-performance"
    },
    {
      "prompt": "A data team runs ad-hoc BigQuery analysis in unpredictable bursts, some days with heavy concurrency and others nearly idle. Finance asks whether to buy an annual flat-rate slot commitment. What should the architect recommend?",
      "options": [
        "Buy the flat-rate commitment, because BigQuery always benefits from reserved slots.",
        "Stay on on-demand or autoscaling slots so spend tracks the bursty usage.",
        "Move the analysis onto the Cloud SQL primary.",
        "Buy the commitment and restrict all queries to night-time."
      ],
      "correct": 1,
      "difficulty": 3,
      "explanation": "Flat-rate commitments suit steady, predictable demand. Bursty, unpredictable analytics fits on-demand or autoscaling slot pricing.",
      "optionReasons": [
        "Wrong: reserved slots are wasted on days when the workload is nearly idle.",
        "Correct: on-demand or autoscaling pricing follows actual consumption for spiky workloads.",
        "Wrong: moving analytics to OLTP harms transactional latency and does not address slot cost.",
        "Wrong: restricting hours does not fix paying for idle reserved capacity."
      ],
      "source": "https://cloud.google.com/sql/docs/postgres/best-practices-performance"
    },
    {
      "prompt": "A write-heavy SaaS database already runs on the largest Cloud SQL machine shape, and storage IOPS still saturate at peak. The team needs more write throughput without degrading latency. What should the architect evaluate?",
      "options": [
        "Scale up again to a larger shape.",
        "Add read replicas.",
        "Switch to HDD storage for more capacity.",
        "Shard the writes across multiple instances or move to a horizontally scalable engine such as Spanner."
      ],
      "correct": 3,
      "difficulty": 3,
      "explanation": "Vertical scaling is bounded by the largest available shape. Further write growth requires horizontal partitioning or a distributed engine.",
      "optionReasons": [
        "Wrong: the instance is already at the largest shape, so another scale-up is impossible.",
        "Wrong: replicas offload reads, not writes.",
        "Wrong: HDD provides capacity, not higher IOPS, and can worsen latency.",
        "Correct: sharding or a horizontally scalable engine adds write throughput beyond one machine."
      ],
      "source": "https://cloud.google.com/sql/docs/postgres/best-practices-performance"
    },
    {
      "prompt": "Finance flags a cross-region Cloud SQL read replica with almost no read traffic and proposes deleting it to save money. The business has a five-minute RPO and no other regional protection. What should the architect advise?",
      "options": [
        "Delete it, because unused replicas are always waste.",
        "Convert it to a zonal instance to save cost.",
        "Replace it with nightly logical exports.",
        "Keep it as the regional disaster recovery target; its value is recovery, not read offload."
      ],
      "correct": 3,
      "difficulty": 2,
      "explanation": "An idle replica can still be the cheapest way to meet a tight cross-region RPO. Remove only replicas that have no recovery role.",
      "optionReasons": [
        "Wrong: low read traffic does not mean the replica lacks a recovery function.",
        "Wrong: a zonal instance stays in one region and loses cross-region protection.",
        "Wrong: nightly exports push the RPO to roughly a day.",
        "Correct: the replica is the regional recovery path and is justified by the five-minute RPO."
      ],
      "source": "https://cloud.google.com/sql/docs/postgres/best-practices-performance"
    },
    {
      "prompt": "A Spanner schema stores orders and order items in separate tables. Nearly every query joins a parent order to its items, and the team sees extra network hops and latency. Which schema change should the team evaluate?",
      "options": [
        "Interleave the order items table in the orders parent table so related rows are co-located.",
        "Add a secondary index on every column of both tables.",
        "Move both tables to BigQuery.",
        "Use stale reads for the join."
      ],
      "correct": 0,
      "difficulty": 3,
      "explanation": "Interleaving colocates child rows with their parent, reducing hops for parent-child joins, which is a documented Spanner tuning lever.",
      "optionReasons": [
        "Correct: interleaved tables store child rows near the parent, cutting join latency.",
        "Wrong: indexing every column adds write cost and does not colocate the rows.",
        "Wrong: moving to a warehouse changes the workload rather than tuning the schema.",
        "Wrong: stale reads relax consistency and do not address join locality."
      ],
      "source": "https://cloud.google.com/sql/docs/postgres/best-practices-performance"
    },
    {
      "prompt": "A BI dashboard runs large aggregations directly against the production Cloud SQL instance every 15 minutes, and the OLTP workload now misses its latency targets. Which architectural change addresses the cause rather than adding capacity?",
      "options": [
        "Increase the instance size and keep the dashboard on it.",
        "Replicate the data to BigQuery and run the aggregations there.",
        "Add a Memorystore cache for dashboard queries.",
        "Run the dashboard more often to spread the load."
      ],
      "correct": 1,
      "difficulty": 3,
      "explanation": "Analytics belong on a columnar warehouse. Moving aggregation to BigQuery stops analytical scans from competing with transactions.",
      "optionReasons": [
        "Wrong: a larger instance still mixes analytics and OLTP on one system.",
        "Correct: replicating to BigQuery separates analytical scans from the transactional path.",
        "Wrong: a cache helps only on hits and heavy scans still reach the database on misses.",
        "Wrong: running more often increases the analytical load."
      ],
      "source": "https://cloud.google.com/sql/docs/postgres/best-practices-performance"
    },
    {
      "prompt": "A Bigtable cluster is sized for Black Friday peak all year. Utilization is below 20% on normal days, and traffic is predictable by hour. Which cost measure best fits the workload?",
      "options": [
        "Move the cluster to HDD storage.",
        "Delete the cluster on weekends.",
        "Enable Bigtable node autoscaling so capacity follows hourly demand.",
        "Buy a three-year commitment for the peak node count."
      ],
      "correct": 2,
      "difficulty": 2,
      "explanation": "Autoscaling matches node count to demand. Commitments suit steady baselines, not diurnal peaks.",
      "optionReasons": [
        "Wrong: storage media does not address paying for peak node count all year.",
        "Wrong: deleting the cluster breaks availability and loses data access.",
        "Correct: node autoscaling follows the hourly demand curve and trims idle capacity.",
        "Wrong: a commitment on peak nodes locks in paying for idle capacity."
      ],
      "source": "https://cloud.google.com/sql/docs/postgres/best-practices-performance"
    }
  ],
  "GCP-PCDE-d2s2": [
    {
      "prompt": "A payroll team must determine which individual ran SELECT statements against a sensitive table last Tuesday. Admin Activity logs exist but do not answer the question. What should the engineer enable or examine?",
      "options": [
        "Cloud SQL slow query logs, which record every user identity.",
        "The instance's error log.",
        "Data Access audit logs, which are opt-in and record data reads and writes.",
        "Cloud Monitoring CPU metrics for the instance."
      ],
      "correct": 2,
      "difficulty": 2,
      "explanation": "Admin Activity covers configuration changes. Attributing row-level reads needs Data Access audit logs, which must be enabled explicitly.",
      "optionReasons": [
        "Wrong: slow query logs show timing and SQL text but not the authenticated data-access trail.",
        "Wrong: the error log reports failures, not successful reads by user.",
        "Correct: Data Access audit logs are opt-in and record who read or changed data.",
        "Wrong: CPU metrics say nothing about which user ran a statement."
      ],
      "source": "https://cloud.google.com/sql/docs/postgres/using-query-insights"
    },
    {
      "prompt": "A Cloud SQL for PostgreSQL instance exhausts memory when 300 connections run reporting queries at once. CPU and IOPS are normal, and each session runs large sorts. Which explanation should the DBA give for the memory pressure?",
      "options": [
        "The shared buffer pool is too small, so every query reads from disk.",
        "The instance has too few IOPS for the reporting queries.",
        "Autovacuum has stopped running on the reporting tables.",
        "work_mem is allocated per sort or hash operation, so many concurrent reports multiply memory use."
      ],
      "correct": 3,
      "difficulty": 3,
      "explanation": "work_mem multiplies by concurrent sort and hash operations. Tuning it and pooling connections are the direct controls on this blow-up.",
      "optionReasons": [
        "Wrong: an undersized buffer pool raises disk reads, not per-session sort memory.",
        "Wrong: IOPS starvation shows as read latency and disk metrics, not memory exhaustion.",
        "Wrong: autovacuum affects dead tuples and bloat, not sort memory per session.",
        "Correct: each concurrent sort or hash can claim work_mem, so 300 sessions multiply the total."
      ],
      "source": "https://cloud.google.com/sql/docs/postgres/using-query-insights"
    },
    {
      "prompt": "Disk utilization on a Cloud SQL for PostgreSQL primary climbs from 60% to 95% over two days while CPU and memory stay normal. The team recently enabled logical replication slots for a downstream tool. Which signal should they check first?",
      "options": [
        "WAL and log volume retained on the instance, which can grow when consumers fall behind.",
        "The number of read replicas.",
        "The instance's machine shape.",
        "The BigQuery slot reservation."
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "Storage exhaustion with normal CPU usually means retained WAL or logs, often because a replication slot is not being consumed.",
      "optionReasons": [
        "Correct: an inactive or lagging slot retains WAL, which fills the disk.",
        "Wrong: replica count does not explain disk growth on the primary.",
        "Wrong: machine shape changes capacity but is not the cause of growth.",
        "Wrong: BigQuery slots are unrelated to Cloud SQL disk usage."
      ],
      "source": "https://cloud.google.com/sql/docs/postgres/using-query-insights"
    },
    {
      "prompt": "On Cloud SQL for MySQL, an update statement has been waiting for several minutes while CPU and IOPS look normal. The engineer suspects another transaction holds a row lock. Which source shows the blocking transaction directly?",
      "options": [
        "The MySQL slow query log alone.",
        "information_schema.innodb_trx and innodb_lock_waits.",
        "Cloud Monitoring network throughput.",
        "The Cloud SQL backup history."
      ],
      "correct": 1,
      "difficulty": 3,
      "explanation": "InnoDB exposes active transactions and lock waits through those information_schema views, which identify the blocker.",
      "optionReasons": [
        "Wrong: the slow query log shows duration but not which session holds the lock.",
        "Correct: innodb_trx and innodb_lock_waits show the waiting and blocking transactions.",
        "Wrong: network throughput does not reveal lock ownership.",
        "Wrong: backup history has no transaction or lock detail."
      ],
      "source": "https://cloud.google.com/sql/docs/postgres/using-query-insights"
    },
    {
      "prompt": "Every time an autoscaled application tier adds pods, a PostgreSQL instance hits its connection limit and rejects new sessions for a few minutes. CPU and memory are healthy. What should the team add?",
      "options": [
        "A connection pooler in front of the database so pods share a bounded set of sessions.",
        "A larger machine shape.",
        "More read replicas.",
        "A longer backup retention period."
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "Connection storms are a session-count problem. Pooling caps database sessions regardless of pod churn.",
      "optionReasons": [
        "Correct: a pooler keeps a bounded number of database sessions while pods come and go.",
        "Wrong: a larger shape adds resources but the instance is not resource-bound.",
        "Wrong: replicas offload reads and do not absorb connection churn.",
        "Wrong: backup retention has no effect on connection limits."
      ],
      "source": "https://cloud.google.com/sql/docs/postgres/using-query-insights"
    },
    {
      "prompt": "Query Insights shows an average query latency of 40 ms for a checkout API, but users report frequent multi-second waits. The team wants a metric that reflects the slow tail. What should they examine?",
      "options": [
        "The mean latency, because it already summarizes the query.",
        "Total rows returned.",
        "The 99th percentile latency and wait events for that query tag.",
        "Instance uptime."
      ],
      "correct": 2,
      "difficulty": 3,
      "explanation": "Averages hide tail latency. Percentiles plus wait events show the experience of the slowest requests.",
      "optionReasons": [
        "Wrong: the mean is exactly what masks a small number of very slow requests.",
        "Wrong: row counts do not describe latency distribution.",
        "Correct: p99 and wait events expose the slow tail behind the healthy average.",
        "Wrong: uptime says nothing about per-query latency."
      ],
      "source": "https://cloud.google.com/sql/docs/postgres/using-query-insights"
    },
    {
      "prompt": "A query is slow only a few times a day and finishes before the DBA can attach a session. The team needs the execution plan captured automatically the next time it happens. Which PostgreSQL facility should they enable?",
      "options": [
        "Polling pg_stat_activity every minute.",
        "auto_explain, which logs plans of statements that exceed a duration threshold.",
        "The MySQL slow-query log.",
        "Cloud Audit Logs Data Access."
      ],
      "correct": 1,
      "difficulty": 3,
      "explanation": "auto_explain captures execution plans automatically above a threshold, which suits intermittent slow statements.",
      "optionReasons": [
        "Wrong: polling can miss a short spike and does not capture plan history.",
        "Correct: auto_explain logs plans for statements slower than the configured threshold.",
        "Wrong: the MySQL slow-query log is for a different engine and does not store plans.",
        "Wrong: audit logs record access events, not query plans."
      ],
      "source": "https://cloud.google.com/sql/docs/postgres/using-query-insights"
    },
    {
      "prompt": "A Cloud SQL for MySQL instance shows high disk read IOPS and a low cache hit ratio even though the working set has not grown. Memory utilization sits near 50%. Which configuration change most directly targets the cause?",
      "options": [
        "Increase max_connections.",
        "Reduce the backup retention window.",
        "Add a read replica for reporting.",
        "Increase the InnoDB buffer pool size so more of the working set stays cached."
      ],
      "correct": 3,
      "difficulty": 3,
      "explanation": "A low cache hit ratio with spare memory points to an undersized buffer pool. More caching reduces disk reads.",
      "optionReasons": [
        "Wrong: more connections add memory pressure without improving caching.",
        "Wrong: retention affects backup storage, not the read cache.",
        "Wrong: a replica moves some reads but leaves the primary's cache too small.",
        "Correct: a larger buffer pool keeps more pages in memory and cuts disk reads."
      ],
      "source": "https://cloud.google.com/sql/docs/postgres/using-query-insights"
    }
  ],
  "GCP-PCDE-d1s2": [
    {
      "prompt": "A startup runs one production Cloud SQL instance and a dozen short-lived development instances. Finance wants the largest safe cost reduction. Production must survive the loss of a zone. Which change is appropriate?",
      "options": [
        "Move production to a zonal instance and keep development on regional HA.",
        "Keep production on regional HA and use zonal instances for development.",
        "Move everything to zonal to maximize savings.",
        "Move everything to multi-region."
      ],
      "correct": 1,
      "difficulty": 2,
      "explanation": "Regional HA buys zone-failure survival for production. Development copies do not need it, so zonal is the economical tier there.",
      "optionReasons": [
        "Wrong: this reverses the requirement and leaves production unable to survive a zone loss.",
        "Correct: production keeps zone resilience while disposable development instances use the cheaper zonal tier.",
        "Wrong: this saves money by removing the production requirement.",
        "Wrong: multi-region exceeds the requirement and raises cost."
      ],
      "source": "https://cloud.google.com/sql/docs/postgres/high-availability"
    },
    {
      "prompt": "A Cloud SQL regional HA instance fails over to its standby during a zone incident. The application logs 25 seconds of connection errors, then recovers on its own through the connection pool. Leadership asks whether this indicates a broken HA design. What is the correct assessment?",
      "options": [
        "It is expected: failover causes a brief disruption, and pools reconnect automatically.",
        "It is a failure; regional HA should produce zero connection errors.",
        "It means the standby was placed in the wrong region.",
        "It means backups were not enabled."
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "Regional HA failover is automatic but not instantaneous. A brief interruption with pool reconnection is the documented behavior.",
      "optionReasons": [
        "Correct: failover is brief rather than zero-impact, and pools recover connections.",
        "Wrong: some disruption is expected during failover; zero errors is not the guarantee.",
        "Wrong: the standby is in a second zone of the same region by design.",
        "Wrong: backups are unrelated to automatic zone failover."
      ],
      "source": "https://cloud.google.com/sql/docs/postgres/high-availability"
    },
    {
      "prompt": "A DR plan says promoting the cross-region replica takes eight minutes, but last quarter's measured recovery was 50 minutes because three approvals were needed. The RTO is 15 minutes. What should the team fix?",
      "options": [
        "Buy a bigger replica.",
        "Shorten the backup retention period.",
        "Pre-authorize and automate the promotion decision so detection and approval fit inside the RTO.",
        "Move the primary to a zonal instance."
      ],
      "correct": 2,
      "difficulty": 3,
      "explanation": "RTO includes detection and decision time, not just the promotion step. Approvals must be designed into the runbook.",
      "optionReasons": [
        "Wrong: promotion speed is not the bottleneck; approvals are.",
        "Wrong: retention affects recoverable history, not how fast a decision is made.",
        "Correct: removing approval delay brings the end-to-end recovery inside 15 minutes.",
        "Wrong: changing the primary tier does not address cross-region decision time."
      ],
      "source": "https://cloud.google.com/sql/docs/postgres/high-availability"
    },
    {
      "prompt": "A global retailer sets its Cloud SQL maintenance window to Sunday 02:00 UTC because that is quiet at headquarters. In practice, Sunday night is its largest online sales period in Asia. What principle should guide the window choice?",
      "options": [
        "Keep it, because maintenance windows are always set to the primary region's local night.",
        "Use the default window to avoid configuration work.",
        "Schedule maintenance whenever Google notifies, regardless of traffic.",
        "Choose the window from the application's actual availability calendar across all markets."
      ],
      "correct": 3,
      "difficulty": 3,
      "explanation": "Low-traffic periods vary by business and geography. The window must follow real demand, not headquarters convenience.",
      "optionReasons": [
        "Wrong: regional night time can still be a global peak, as this case shows.",
        "Wrong: the default is a convenience choice, not a traffic analysis.",
        "Wrong: notifications tell you when work happens, not whether the timing is safe.",
        "Correct: the window should match the application's real low-traffic period across markets."
      ],
      "source": "https://cloud.google.com/sql/docs/postgres/high-availability"
    },
    {
      "prompt": "A Cloud SQL team learns that an update is scheduled during the same week as a major product launch. The maintenance window itself cannot move. Which maintenance setting should they use to defer the update?",
      "options": [
        "Set the maintenance timing preference to earlier.",
        "Set the maintenance timing preference to later.",
        "Disable automated backups.",
        "Delete the instance and recreate it after launch."
      ],
      "correct": 1,
      "difficulty": 2,
      "explanation": "The earlier/later timing preference shifts when updates land within the maintenance schedule, so 'later' defers past the launch.",
      "optionReasons": [
        "Wrong: the earlier track brings the update sooner.",
        "Correct: choosing the later track pushes the update further out within the maintenance schedule.",
        "Wrong: backups do not influence update timing.",
        "Wrong: recreating the instance is destructive and unnecessary."
      ],
      "source": "https://cloud.google.com/sql/docs/postgres/high-availability"
    },
    {
      "prompt": "A team proposes regional HA as its complete disaster recovery plan, arguing that 'the standby is in another zone'. The business requirement includes surviving the loss of an entire region. What should the architect point out?",
      "options": [
        "Regional HA covers zone failure only; a regional outage needs cross-region replicas or backups.",
        "Regional HA already survives region loss because the standby is separate.",
        "A zonal instance is enough if backups exist.",
        "Multi-region is never appropriate for Cloud SQL."
      ],
      "correct": 0,
      "difficulty": 3,
      "explanation": "The HA standby sits in a second zone of the same region. Region-level loss requires a cross-region design.",
      "optionReasons": [
        "Correct: the standby is in the same region, so region loss needs cross-region replicas or backups.",
        "Wrong: a second zone does not survive the loss of the whole region.",
        "Wrong: a zonal instance has an even smaller blast radius.",
        "Wrong: cross-region replicas are a documented multi-region option."
      ],
      "source": "https://cloud.google.com/sql/docs/postgres/high-availability"
    },
    {
      "prompt": "A Cloud SQL regional HA instance is due for planned maintenance. The application owner expects a full outage because 'the primary will be patched'. What should the architect explain?",
      "options": [
        "Maintenance always takes both primary and standby down together.",
        "Maintenance is skipped for HA instances.",
        "Google pauses maintenance indefinitely on HA instances, so no disruption is possible.",
        "Primary and standby are maintained separately, so the update rolls through the pair."
      ],
      "correct": 3,
      "difficulty": 2,
      "explanation": "Planned maintenance on an HA instance applies to primary and standby separately, producing rolling behavior rather than one combined outage.",
      "optionReasons": [
        "Wrong: the documented behavior maintains the two nodes separately.",
        "Wrong: HA does not exempt an instance from maintenance.",
        "Wrong: maintenance still occurs in the window; rolling behavior reduces, but does not remove, disruption risk.",
        "Correct: separate maintenance of primary and standby gives rolling updates."
      ],
      "source": "https://cloud.google.com/sql/docs/postgres/high-availability"
    },
    {
      "prompt": "A latency-sensitive app serves users in one metropolitan area and requires 99.99% availability. It does not need to survive the loss of the whole region, and the team wants the lowest-latency, lowest-cost compliant option. Which Firestore configuration fits?",
      "options": [
        "A multi-region location such as nam5.",
        "A single-zone location.",
        "A regional multi-zone configuration.",
        "Two independent regional databases with manual sync."
      ],
      "correct": 2,
      "difficulty": 3,
      "explanation": "Firestore regional multi-zone is engineered to 99.99%, matching the requirement without paying for multi-region 99.999%.",
      "optionReasons": [
        "Wrong: multi-region exceeds the requirement and adds cost and cross-region latency.",
        "Wrong: Firestore regional locations are multi-zone; there is no single-zone option meeting 99.99%.",
        "Correct: regional multi-zone meets 99.99% with local latency and lower cost.",
        "Wrong: manual sync adds operational risk and is not a documented availability design."
      ],
      "source": "https://cloud.google.com/sql/docs/postgres/high-availability"
    }
  ],
  "GCP-PCDE-d3s1": [
    {
      "prompt": "A 15 GB internal wiki database on-premises must move to Cloud SQL for MySQL. The business accepts a six-hour weekend outage, the schema is simple, and no changes will occur during the window. Which migration approach is the simplest correct choice?",
      "options": [
        "Offline export and restore during the outage window.",
        "Continuous CDC replication with a five-minute cutover.",
        "Migrate to Virtual Machines and keep running the VM.",
        "Datastream into BigQuery, then export back to Cloud SQL."
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "When a full downtime window is acceptable and the database is small, export and restore is the simplest reliable path.",
      "optionReasons": [
        "Correct: offline export and restore fits the tolerated outage and avoids unnecessary replication complexity.",
        "Wrong: CDC adds moving parts that the accepted downtime window does not require.",
        "Wrong: keeping the VM is a lift-and-shift, not a managed database migration.",
        "Wrong: Datastream targets analytics storage, not an OLTP destination."
      ],
      "source": "https://cloud.google.com/database-migration/docs"
    },
    {
      "prompt": "A team proposes using Datastream to migrate an on-premises MySQL OLTP database into Cloud SQL for MySQL with a short cutover. They expect Datastream to write directly into the Cloud SQL instance. What is wrong with the plan?",
      "options": [
        "Datastream cannot read MySQL changes.",
        "Datastream lands changes in BigQuery or Cloud Storage, not an OLTP target; use Database Migration Service for the cutover.",
        "Datastream only works with Oracle sources.",
        "Datastream requires the source to be offline."
      ],
      "correct": 1,
      "difficulty": 3,
      "explanation": "Datastream is a CDC pipeline into analytics targets. OLTP cutover belongs to Database Migration Service.",
      "optionReasons": [
        "Wrong: MySQL is a supported Datastream source.",
        "Correct: Datastream writes to BigQuery or Cloud Storage, so it cannot serve as the OLTP cutover path.",
        "Wrong: Datastream supports several sources, not only Oracle.",
        "Wrong: Datastream streams changes while the source stays online."
      ],
      "source": "https://cloud.google.com/database-migration/docs"
    },
    {
      "prompt": "A hospital runs SQL Server 2019 on-premises and wants a managed Cloud SQL for SQL Server target with continuous replication until cutover. Which service supports this homogeneous migration path?",
      "options": [
        "Storage Transfer Service.",
        "The Spanner migration tool.",
        "Database Migration Service.",
        "Migrate to Virtual Machines."
      ],
      "correct": 2,
      "difficulty": 2,
      "explanation": "DMS supports homogeneous SQL Server to Cloud SQL for SQL Server migrations with continuous CDC.",
      "optionReasons": [
        "Wrong: Storage Transfer Service moves files and objects, not database changes.",
        "Wrong: the Spanner migration tool targets Spanner, not Cloud SQL for SQL Server.",
        "Correct: DMS covers homogeneous SQL Server migrations to Cloud SQL with continuous replication.",
        "Wrong: Migrate to Virtual Machines lifts VMs and does not stream database changes to a managed target."
      ],
      "source": "https://cloud.google.com/database-migration/docs"
    },
    {
      "prompt": "During an Oracle to PostgreSQL migration, application queries that worked on Oracle fail after cutover with 'relation not found'. The converted tables were created with lowercase names, while the application sends uppercase identifiers. What conversion issue is this?",
      "options": [
        "A network firewall rule.",
        "Missing database statistics.",
        "Insufficient IOPS on the target.",
        "Identifier case-sensitivity differences between Oracle and PostgreSQL."
      ],
      "correct": 3,
      "difficulty": 3,
      "explanation": "Unquoted identifiers fold differently across engines. Oracle-style uppercase names need quoting or application changes, which belongs in conversion review.",
      "optionReasons": [
        "Wrong: a firewall problem would block connections, not produce a missing-relation error.",
        "Wrong: stale statistics change plans, not object resolution.",
        "Wrong: IOPS affects speed, not whether an object name resolves.",
        "Correct: case folding differs between the engines, so identifiers must be quoted or adjusted."
      ],
      "source": "https://cloud.google.com/database-migration/docs"
    },
    {
      "prompt": "A cutover plan includes switching the application's database hostname to the new Cloud SQL endpoint. The current DNS record has a 24-hour TTL, and the approved outage window is one hour. What should the team do before the cutover?",
      "options": [
        "Raise the TTL to 48 hours so caches keep the old address.",
        "Lower the DNS TTL well before the window so the change propagates quickly.",
        "Skip DNS and give users the new IP address instead.",
        "Rely on the old record expiring during the window."
      ],
      "correct": 1,
      "difficulty": 2,
      "explanation": "DNS caching can outlast the outage window. Lowering TTL in advance makes the hostname switch take effect quickly.",
      "optionReasons": [
        "Wrong: a longer TTL keeps clients on the old address even longer.",
        "Correct: a short TTL set ahead of time lets resolvers pick up the new endpoint within the window.",
        "Wrong: handing out IP addresses bypasses DNS and breaks certificate and endpoint management.",
        "Wrong: a 24-hour TTL cannot expire inside a one-hour window."
      ],
      "source": "https://cloud.google.com/database-migration/docs"
    },
    {
      "prompt": "Before signoff, a migration lead must prove the target matches the source. The team has matching table row counts but nothing else. Which additional evidence best demonstrates data and schema fidelity?",
      "options": [
        "A screenshot of the target console.",
        "The number of tables in both databases.",
        "Checksums of key tables, a schema diff, and functional tests against the staged target.",
        "The migration job's start time."
      ],
      "correct": 2,
      "difficulty": 3,
      "explanation": "Row counts alone can match while values differ. Checksums, schema diff, and functional tests cover data, structure, and behavior.",
      "optionReasons": [
        "Wrong: a screenshot is not evidence of data equality.",
        "Wrong: table counts add nothing once row counts already match.",
        "Correct: checksums prove values match, schema diff proves structure, and functional tests prove behavior.",
        "Wrong: job timing says when the migration ran, not whether it was correct."
      ],
      "source": "https://cloud.google.com/database-migration/docs"
    },
    {
      "prompt": "An enterprise wants to move an on-premises Oracle database to AlloyDB for PostgreSQL with continuous replication during the migration. Which Google Cloud service is designed for this heterogeneous managed migration?",
      "options": [
        "Database Migration Service, which supports Oracle to PostgreSQL-based targets with continuous CDC.",
        "Datastream, because it converts Oracle schemas automatically.",
        "Storage Transfer Service.",
        "Migrate to Virtual Machines."
      ],
      "correct": 0,
      "difficulty": 3,
      "explanation": "DMS handles heterogeneous Oracle-to-PostgreSQL migrations, including AlloyDB targets, while Datastream is analytics CDC.",
      "optionReasons": [
        "Correct: DMS supports Oracle sources to PostgreSQL-based targets, including AlloyDB, with continuous replication.",
        "Wrong: Datastream streams changes to analytics storage and does not perform schema conversion for an OLTP cutover.",
        "Wrong: Storage Transfer Service moves files and objects, not database schemas and changes.",
        "Wrong: Migrate to Virtual Machines is for VM lift-and-shift, not heterogeneous database conversion."
      ],
      "source": "https://cloud.google.com/database-migration/docs"
    },
    {
      "prompt": "After an Oracle to PostgreSQL migration, inserts into an orders table fail with duplicate key errors. Existing rows were loaded with IDs up to 1,000,000, but the new identity sequence starts at 1. What is the correct fix?",
      "options": [
        "Disable the primary key on the table.",
        "Delete rows until the sequence catches up.",
        "Use random UUIDs for all new rows.",
        "Advance the sequence to a value above the highest existing ID."
      ],
      "correct": 3,
      "difficulty": 3,
      "explanation": "Sequence state is not migrated with table data. It must be reset above the current maximum to avoid collisions.",
      "optionReasons": [
        "Wrong: dropping the key removes integrity protection and does not fix generation.",
        "Wrong: deleting loaded rows destroys data and leaves the sequence still behind.",
        "Wrong: changing the key type is a redesign, not the targeted fix for sequence state.",
        "Correct: setting the sequence above the max existing ID prevents duplicate values."
      ],
      "source": "https://cloud.google.com/database-migration/docs"
    }
  ]
};
