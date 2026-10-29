import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

const ROOT = process.cwd();
const FILE = path.join(ROOT, 'seed', 'courses', 'dp-600.json');
const DB_PATH = path.join(ROOT, 'data', 'lms.db');

const dp600Data = {
  exam: "DP-600",
  slug: "dp-600-fabric-analytics-engineer",
  source: "authored",
  title: "DP-600: Microsoft Certified: Fabric Analytics Engineer Associate",
  summary: "Design, implement, and optimize enterprise analytics solutions using Microsoft Fabric, OneLake, Delta Lake, Direct Lake, and DAX.",
  description: "Comprehensive preparation for Microsoft DP-600. Covers Fabric capacity planning, workspace governance, Git integration, deployment pipelines, Dataflows Gen2, Lakehouse architecture, Delta table optimization, Direct Lake semantic modeling, advanced DAX, and Fabric performance monitoring.",
  modules: [
    {
      title: "Plan, implement, and manage analytics solutions (10-15%)",
      summary: "Fabric architecture, Lakehouse vs. Warehouse decisions, workspace administration, Git version control, and multi-stage deployment pipelines.",
      lessons: [
        {
          title: "Analytics solution architecture: Lakehouse vs Warehouse",
          overview: "Evaluate architectural tradeoffs between Microsoft Fabric Lakehouse and Data Warehouse to choose the optimal storage, compute, and ingestion path.",
          content: `## What this is
Microsoft Fabric unifies enterprise data warehousing, lakehouses, real-time analytics, and business intelligence on top of a single shared storage layer called OneLake. In Fabric, data engineers face a fundamental design decision: whether to build around a Lakehouse or a Data Warehouse. Both write data in open Delta Parquet format, but their compute engines, transaction semantics, and developer experiences serve different patterns.

This lesson covers how to evaluate Lakehouse versus Warehouse workloads, when to use OneLake shortcuts to unify external data lakes without data movement, and how to structure a Medallion architecture inside Fabric.

## What you will be able to do
- Distinguish between Lakehouse and Warehouse capabilities in Microsoft Fabric
- Decide when to use Apache Spark versus the T-SQL query engine
- Configure OneLake shortcuts across ADLS Gen2, Amazon S3, and Dataverse
- Architect Bronze, Silver, and Gold Medallion layers using Delta tables
- Plan schema enforcement and schema evolution policies for analytical datasets

## The key ideas
**OneLake is the unified storage layer.** OneLake is the single SaaS data lake for your entire tenant, built on Azure Data Lake Storage (ADLS) Gen2. Instead of creating multiple storage accounts and copying data between silos, Fabric workloads share OneLake files.

**Lakehouse combines Spark flexibility with T-SQL read access.** A Lakehouse item in Fabric provides a file store (Files section) and a relational table store (Tables section). It is optimized for data engineers using Apache Spark notebooks and Python/Scala, while automatically exposing a read-only **SQL Analytics Endpoint** that allows T-SQL analysts to query tables without data duplication.

**Warehouse provides full ACID T-SQL write capability.** A Fabric Data Warehouse supports standard relational DDL, DML (INSERT, UPDATE, DELETE), transactions, and cross-database queries using the distributed T-SQL query engine. Choose Warehouse when your engineering team relies on traditional SQL procedures and complex multi-table transactional updates.

**OneLake shortcuts avoid data duplication.** Shortcuts are embedded references in OneLake that point to other storage locations—such as external ADLS Gen2 containers, Amazon S3 buckets, or Dataverse. Shortcuts appear as local folders or tables inside a Lakehouse without copying or moving physical data.

**The Medallion pattern cleanses data progressively.** 
- **Bronze (Raw):** Ingested data stored in original format or raw Delta tables.
- **Silver (Cleansed/Enriched):** Validated, deduplicated, and normalized tabular data.
- **Gold (Curated Business Data):** Optimized star-schema dimensional models ready for Direct Lake semantic modeling and executive reporting.

## Key terms
- **OneLake** - The unified SaaS storage foundation for all Microsoft Fabric items, storing data in Delta Parquet.
- **Lakehouse** - A Fabric storage item supporting unstructured files and structured Delta tables, operated via Spark and SQL Analytics Endpoint.
- **Data Warehouse** - A Fabric analytics item providing full T-SQL transaction support (DDL/DML) over Delta Parquet tables.
- **Shortcut** - A virtual pointer in OneLake that references internal or external storage (ADLS Gen2, AWS S3) without copying data.
- **SQL Analytics Endpoint** - The automatically generated read-only T-SQL interface for querying Lakehouse Delta tables.
- **V-Order** - A write-time sorting optimization applied to Parquet files that enables lightning-fast read operations in Power BI and T-SQL.

## In practice
**Creating a Lakehouse and configuring an external S3 Shortcut.**
1. In the Microsoft Fabric portal, select an enabled workspace and choose **+ New item > Lakehouse**. Name it \`lh_curated\`.
2. In the Lakehouse explorer, right-click the **Tables** folder and select **New shortcut**.
3. Select **Amazon S3** as the external source. Enter the S3 bucket path and AWS access keys or IAM role credentials.
4. Name the shortcut \`s3_telemetry\`. Once created, the external Delta tables appear directly inside your Lakehouse tables list.
5. Open a Fabric notebook, attach \`lh_curated\`, and query the shortcut table:
\`\`\`python
df = spark.read.table("s3_telemetry")
display(df.groupBy("region").count())
\`\`\`
6. Switch to the **SQL analytics endpoint** to run standard T-SQL queries over the same data without any ingestion pipeline.

## Common mistakes
- **Creating ETL copies instead of OneLake shortcuts.** Copying multi-terabyte data from ADLS Gen2 or S3 into Fabric duplicates storage costs and introduces synchronization lag. Use shortcuts for zero-copy virtualization.
- **Attempting DML updates on the SQL Analytics Endpoint.** The SQL Analytics Endpoint of a Lakehouse is strictly read-only. Data modifications must be executed via Spark, Dataflows Gen2, or inside a Fabric Warehouse.
- **Using Warehouse for streaming or unstructured data.** Warehouse only accepts tabular Delta tables. Unstructured files (JSON, CSV, Parquet, images) belong in the Lakehouse Files section.

## Where to read more
- Microsoft Learn: Microsoft Fabric decision guide - choose between Lakehouse and Warehouse
- Microsoft Learn: OneLake shortcuts overview and best practices
- Microsoft Learn: Medallion lakehouse architecture in Microsoft Fabric`,
          doc_url: "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/dp-600",
          doc_label: "Microsoft Learn: Fabric Decision Guide",
          est_minutes: 35,
          tasks: [
            "In a Fabric workspace, create a Lakehouse and inspect the Tables and Files folders.",
            "Create a OneLake shortcut to an external storage location and verify its schema.",
            "Switch to the SQL Analytics Endpoint and execute a cross-table T-SQL query."
          ],
          questions: [
            {
              prompt: "A data engineering team must ingest streaming IoT JSON files, run Python transformations to build a curated dimensional model, and allow business analysts to query the finished tables using standard T-SQL without duplicating data. Which Microsoft Fabric architecture best satisfies these requirements?",
              options: [
                "Ingest into an Azure SQL Database and mirror to Power BI",
                "Ingest into a Fabric Lakehouse, transform with Spark notebooks, and query via the SQL Analytics Endpoint",
                "Ingest directly into a Fabric Data Warehouse using T-SQL INSERT statements",
                "Ingest into Azure Blob Storage and build a DirectQuery model"
              ],
              correct: 1,
              difficulty: 3,
              explanation: "A Fabric Lakehouse accepts unstructured and streaming files in the Files section, allows Python/Spark transformations to create Delta tables in the Tables section, and automatically provides a read-only SQL Analytics Endpoint for T-SQL analysts without data duplication.",
              optionReasons: [
                "Wrong: Azure SQL Database requires managing a separate PaaS database service and data movement.",
                "Correct: A Lakehouse supports file ingestion, Spark transformations, and auto-generates a read-only SQL endpoint for T-SQL reporting.",
                "Wrong: Fabric Data Warehouse requires structured tabular input and does not natively host raw JSON files or Python Spark execution.",
                "Wrong: DirectQuery over Blob Storage does not provide an integrated Spark transformation environment or unified OneLake management."
              ],
              source: "Microsoft Learn: Fabric decision guide"
            },
            {
              prompt: "An enterprise has 40 TB of historical transactions stored in Delta format within an AWS S3 bucket. The data team wants to make this data queryable within Microsoft Fabric Lakehouse without paying data transfer fees or maintaining scheduled ingestion pipelines. What should the analytics engineer configure?",
              options: [
                "A Dataflows Gen2 pipeline with scheduled hourly refresh",
                "A OneLake shortcut to the Amazon S3 bucket",
                "A Fabric Data Pipeline with a Copy Data activity",
                "An Azure Event Hub with Kafka mirror streaming"
              ],
              correct: 1,
              difficulty: 2,
              explanation: "OneLake shortcuts provide zero-copy virtualization. Pointing a shortcut at an S3 bucket allows Fabric compute engines (Spark, SQL, Direct Lake) to read the Delta files in place without incurring data movement pipelines.",
              optionReasons: [
                "Wrong: Dataflows Gen2 copies data across the network into OneLake, incurring egress and duplicate storage costs.",
                "Correct: A OneLake shortcut virtualizes external S3 Delta tables in the Lakehouse with zero data movement.",
                "Wrong: A Copy Data activity duplicates the 40 TB of data into Fabric storage.",
                "Wrong: Azure Event Hub is a message broker for event streaming, not a batch storage virtualization mechanism."
              ],
              source: "Microsoft Learn: OneLake shortcuts overview"
            }
          ]
        },
        {
          title: "Fabric administration, security, and capacity management",
          overview: "Configure Microsoft Fabric capacity units, workspace roles, item permissions, and tenant-level governance to secure analytics assets.",
          content: `## What this is
Microsoft Fabric resources are powered by **Fabric Capacities**, purchased as F-SKUs (from F2 up to F2048) or provisioned via Power BI Premium (P-SKUs). A single capacity provides a pool of compute (Capacity Units or CUs) that powers all Spark notebooks, warehouses, data pipelines, and Power BI semantic models across assigned workspaces.

This lesson covers how capacity units are consumed and smoothed, how workspace security roles enforce separation of duties, and how to grant granular item-level sharing.

## What you will be able to do
- Calculate Fabric Capacity Unit (CU) requirements and assign workspaces to capacities
- Distinguish between the four workspace roles: Admin, Member, Contributor, and Viewer
- Implement item-level permissions (Read, ReadData, Build) without granting workspace access
- Monitor capacity throttling, background job smoothing, and interactive consumption
- Configure workspace managed private endpoints and tenant security switches

## The key ideas
**Capacities pool compute across all workloads.** In legacy architectures, you sized Synapse pools, Databricks clusters, and Power BI capacities independently. In Fabric, one unified capacity powers all engines.

**Smoothing prevents temporary spikes from causing throttling.** Fabric smooths capacity consumption over time. Interactive operations (such as running a Power BI report or interactive query) are smoothed over 5 minutes. Background operations (such as Spark notebook runs and data pipelines) are smoothed over 24 hours. This smoothing ensures that an intense 10-minute ETL job does not immediately throttle user reports.

**Workspace roles enforce administrative boundaries.**
- **Admin:** Can update/delete the workspace, assign roles, and manage workspace settings.
- **Member:** Can add members, create and edit items, and manage permissions.
- **Contributor:** Can create, edit, and delete items (notebooks, lakehouses, reports), but cannot modify membership.
- **Viewer:** Can view and run reports, but cannot edit items or view underlying code.

**Item permissions grant granular least-privilege access.** To allow an analyst to build reports against a semantic model without seeing notebooks or staging tables, grant the **Build** permission on that specific semantic model rather than adding them as a workspace Member.

## Key terms
- **Capacity Unit (CU)** - The unified measure of compute throughput in Microsoft Fabric.
- **Smoothing** - The Fabric mechanism that averages interactive compute over 5 minutes and background compute over 24 hours to prevent throttling.
- **Throttling** - The temporary rejection or delay of new operations when a capacity exceeds its CU quota.
- **Item Permissions** - Specific rights (Read, ReadData, Build, Execute) granted on a single item.
- **Workspace Identity** - A system-managed identity assigned to a workspace to access secured Azure storage without user credentials.

## In practice
**Assigning workspace roles and granting specific Build permissions:**
1. Open the Fabric workspace and select **Workspace access**.
2. Add data engineers as **Contributors** so they can create Lakehouses, Pipelines, and Notebooks without altering workspace security.
3. For business report creators who only need to consume certified semantic models, do NOT add them to the workspace.
4. Instead, navigate to the certified semantic model, click **... > Manage permissions**, and grant **Read** and **Build** permissions. This allows them to create reports in their personal workspaces while shielding engineering assets.

## Common mistakes
- **Adding report consumers as workspace Viewers.** Viewers can see every item in the workspace (including staging notebooks and pipelines). To provide a curated experience, distribute reports via Fabric Apps or share individual items.
- **Overlooking background job smoothing.** Because background jobs are averaged over 24 hours, heavy compute jobs scheduled close together can accumulate deficit carry-forward, leading to unexpected throttling hours later.

## Where to read more
- Microsoft Learn: Microsoft Fabric capacity concepts and licensing
- Microsoft Learn: Roles in Microsoft Fabric workspaces`,
          doc_url: "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/dp-600",
          doc_label: "Microsoft Learn: Fabric Capacities",
          est_minutes: 30,
          tasks: [
            "Review Fabric capacity usage in the Microsoft Fabric Capacity Metrics app.",
            "Configure workspace permissions using the Contributor and Viewer roles.",
            "Share a semantic model with Build permission to a non-workspace user."
          ],
          questions: [
            {
              prompt: "A security lead wants business analysts to build custom Power BI reports from a curated Gold Lakehouse semantic model. The analysts must not be able to view, edit, or execute the underlying Spark notebooks or staging lakehouses in the engineering workspace. What is the least-privilege configuration?",
              options: [
                "Assign the analysts the Viewer role in the engineering workspace",
                "Assign the analysts the Contributor role in the engineering workspace",
                "Grant the analysts Read and Build permissions specifically on the semantic model without adding them to the workspace",
                "Create a separate capacity and copy the Gold tables using a pipeline"
              ],
              correct: 2,
              difficulty: 2,
              explanation: "Granting Read and Build permissions directly on the semantic model allows analysts to connect and build new reports without granting any visibility or access to other items (notebooks, lakehouses) inside the workspace.",
              optionReasons: [
                "Wrong: The Viewer role allows viewing all items in the workspace, including notebooks and data pipelines.",
                "Wrong: The Contributor role allows editing and deleting engineering items.",
                "Correct: Item-level Read and Build permissions allow report authoring while completely isolating engineering assets.",
                "Wrong: Creating a duplicate capacity and copying data introduces unnecessary cost and maintenance overhead."
              ],
              source: "Microsoft Learn: Manage semantic model permissions"
            }
          ]
        },
        {
          title: "Version control with Git integration and deployment pipelines",
          overview: "Implement enterprise ALM in Microsoft Fabric using Azure DevOps Git integration and deployment pipelines across dev, test, and prod.",
          content: `## What this is
Enterprise analytics solutions require structured Application Lifecycle Management (ALM). In Microsoft Fabric, workspaces can be synchronized with an Azure DevOps or GitHub Git repository, tracking changes to notebooks, semantic models, reports, and lakehouses as human-readable source code files.

This lesson covers configuring Git integration, branch workflows, deployment pipelines, and managing environment-specific parameterization.

## What you will be able to do
- Connect a Microsoft Fabric workspace to an Azure DevOps or GitHub Git repository
- Commit, branch, review, and merge Fabric item definitions
- Configure Fabric Deployment Pipelines with Development, Test, and Production stages
- Apply deployment parameter rules to redirect data sources between environments
- Resolve synchronization conflicts between workspace items and remote Git branches

## The key ideas
**Items are serialized into source code definitions.** When an item is committed to Git, Fabric serializes it into open metadata formats (e.g., TMDL for semantic models, PBIR for Power BI reports, and IPYNB for Spark notebooks). This enables standard pull requests, code reviews, and change tracking.

**Git integration operates at the workspace level.** A single workspace connects to a specific branch in a Git repository. Developers work in feature workspaces connected to personal branches, merge into the main branch via Pull Requests, and sync to higher-level workspaces.

**Deployment pipelines automate stage promotions.** Fabric deployment pipelines provide a visual UI to compare and promote artifacts across three stages: Development, Test, and Production.

**Deployment rules handle environment variables.** When promoting a semantic model from Test to Production, deployment parameter rules automatically update connection strings—redirecting queries from the test database to the production data lakehouse without manual code modifications.

## Key terms
- **Fabric Git Integration** - Native bidirectional synchronization between a Fabric workspace and an Azure DevOps / GitHub repository.
- **TMDL (Tabular Model Definition Language)** - Human-readable, folder-based syntax for defining Power BI semantic models in source control.
- **PBIR (Power BI Report Format)** - The enhanced source-control-friendly report definition format.
- **Deployment Pipeline** - A Fabric feature that manages release stages (Dev, Test, Prod) and automates item promotion.
- **Deployment Rule** - A parameter mapping configured on a deployment pipeline stage that changes connection strings upon promotion.

## In practice
**Connecting a workspace to Azure DevOps Git:**
1. In workspace settings, select **Git integration**.
2. Select your Azure DevOps organization, project, repository, and branch (e.g., \`features/dp600-dev\`).
3. Set the Git folder path to \`/workspace-dev\` and click **Connect and sync**.
4. The workspace status bar displays the Git status. When you modify a notebook or model, click **Source control** in the top bar, enter a commit message, and click **Commit**.
5. Create a Pull Request in Azure DevOps to merge changes into the \`main\` branch.

## Common mistakes
- **Editing production workspaces directly.** Direct edits in production bypass code review and break Git synchronization. Enforce all production updates via deployment pipeline promotions.
- **Hardcoding connection strings in semantic models.** Hardcoded server names break when promoted to production. Always use parameters in Power Query / Direct Lake so deployment rules can substitute production targets.

## Where to read more
- Microsoft Learn: Microsoft Fabric Git integration overview
- Microsoft Learn: Get started with deployment pipelines in Fabric`,
          doc_url: "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/dp-600",
          doc_label: "Microsoft Learn: Fabric ALM",
          est_minutes: 35,
          tasks: [
            "Connect a development workspace to a Git branch.",
            "Commit a notebook change and inspect the serialized IPYNB definition.",
            "Create a 3-stage Deployment Pipeline and configure a data source deployment rule."
          ],
          questions: [
            {
              prompt: "An analytics team needs to promote a Direct Lake semantic model from a Test workspace to a Production workspace using a Fabric deployment pipeline. The model in Test connects to \`lh_test\`, but in Production it must automatically point to \`lh_prod\`. How should the engineer configure the pipeline?",
              options: [
                "Manually modify the semantic model M parameters in the Production workspace after deployment",
                "Create a deployment rule for data sources on the Production stage of the deployment pipeline",
                "Hardcode conditional logic inside the DAX measures using an IF statement",
                "Clone the workspace and re-run all ingestion notebooks"
              ],
              correct: 1,
              difficulty: 2,
              explanation: "Deployment rules defined on the target pipeline stage automatically substitute parameters or data source connection strings during promotion, eliminating manual edits in production.",
              optionReasons: [
                "Wrong: Manual edits in production bypass ALM and cause schema drift.",
                "Correct: Deployment rules on the pipeline stage automatically switch data sources from Test to Production.",
                "Wrong: DAX measures calculate aggregations and cannot change underlying database connection parameters.",
                "Wrong: Cloning the workspace breaks pipeline tracking and duplicates environments."
              ],
              source: "Microsoft Learn: Fabric deployment rules"
            }
          ]
        }
      ]
    },
    {
      title: "Prepare and serve data in OneLake (40-45%)",
      summary: "Dataflows Gen2, Spark notebooks, Medallion architecture, Delta table optimization, V-Order, and compaction.",
      lessons: [
        {
          title: "Data transformation and ingestion with Dataflows Gen2",
          overview: "Build visual, reusable data pipelines using Dataflows Gen2, compute engines, and output destinations in Fabric.",
          content: `## What this is
Dataflows Gen2 is the low-code, visual data preparation engine in Microsoft Fabric, powered by the familiar Power Query interface. Unlike legacy Power BI Dataflows, Dataflows Gen2 allows writing transformed data directly to analytical output destinations—including OneLake Lakehouses, Fabric Warehouses, Azure SQL Databases, and Azure Synapse.

This lesson covers configuring Dataflows Gen2 transformations, selecting appropriate output destinations, managing staging storage, and optimizing refresh throughput.

## What you will be able to do
- Ingest diverse on-premises and cloud data sources using Dataflows Gen2
- Configure Lakehouse and Warehouse output destinations with automatic schema mapping
- Distinguish between Replace and Append update modes
- Optimize Power Query transformations to achieve query folding to source systems
- Leverage the enhanced compute engine for fast transformations

## The key ideas
**Dataflows Gen2 can write to any Fabric destination.** Legacy dataflows only wrote to internal Power BI CDM folders. Dataflows Gen2 outputs natively to Delta tables inside your Lakehouse or Warehouse.

**Staging storage powers high-performance transformation.** When a Dataflow Gen2 runs, it ingests data into temporary internal staging storage before performing joins, aggregations, and loads. This decouples transformation load from the source systems.

**Query folding dramatically reduces refresh duration.** Query folding translates Power Query transformation steps into native SQL queries executed directly by the source database (e.g., SQL Server or Oracle). Steps that break query folding (such as complex custom text parsing or non-foldable functions) force Fabric to pull all raw rows across the network and execute transformations in memory.

**Append vs. Replace destination settings:**
- **Replace:** Drops and recreates the destination table on each refresh (ideal for dimensional dimensions).
- **Append:** Adds new rows to the existing table (ideal for immutable time-series logs and event tables).

## Key terms
- **Dataflows Gen2** - Next-generation Power Query data preparation engine in Fabric supporting external destinations.
- **Query Folding** - The ability of Power Query to push data transformations back to the source database as native queries.
- **Output Destination** - The target repository (Lakehouse, Warehouse, KQL database) where transformed tables are saved.
- **Staging** - Temporary internal workspace storage used to optimize compute during multi-step data transformations.

## In practice
**Configuring a Dataflow Gen2 with Lakehouse destination:**
1. In a Fabric workspace, choose **+ New item > Dataflow Gen2**.
2. Select **Get data > SQL Server** and enter database credentials.
3. Apply transformations: filter active customers, remove deprecated columns, and rename fields. Verify that the step indicators show active query folding.
4. On the final query, click **Add data destination** in the bottom right corner and choose **Lakehouse**.
5. Select your target Lakehouse (\`lh_curated\`), set the table name to \`dim_customer\`, and choose **Replace**.
6. Publish the dataflow and inspect the resulting Delta table in the Lakehouse explorer.

## Common mistakes
- **Placing non-foldable steps at the beginning of a query.** Putting custom Python or text manipulations first stops query folding immediately. Always place filtering and column pruning steps first so the source database filters the bulk of the data.

## Where to read more
- Microsoft Learn: Dataflows Gen2 overview in Microsoft Fabric
- Microsoft Learn: Query folding in Power Query`,
          doc_url: "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/dp-600",
          doc_label: "Microsoft Learn: Dataflows Gen2",
          est_minutes: 30,
          tasks: [
            "Create a Dataflow Gen2 and connect to a sample data source.",
            "Verify query folding on initial filter and join steps.",
            "Configure a Lakehouse Delta table output destination."
          ],
          questions: [
            {
              prompt: "An engineer is designing a Dataflows Gen2 query to ingest 20 million records from an enterprise Azure SQL Database into a Lakehouse. The refresh is currently taking 45 minutes because the initial steps use custom text transformations that break query folding. How should the engineer restructure the query to optimize performance?",
              options: [
                "Move filter and column selection steps to the very beginning of the query so they fold back to the database engine before text manipulation",
                "Disable staging on the Dataflow Gen2 query",
                "Switch the output destination from Lakehouse to a CSV file",
                "Increase the Power BI Gateway buffer size"
              ],
              correct: 0,
              difficulty: 3,
              explanation: "Placing filter and column pruning steps first allows Power Query to fold those operations into a native SQL WHERE/SELECT clause, transmitting only the necessary records and columns to Fabric before non-foldable steps execute.",
              optionReasons: [
                "Correct: Ordering foldable operations (filtering, column selection) first minimizes data transfer and leverages source database indexing.",
                "Wrong: Disabling staging does not resolve the lack of query folding on the source database.",
                "Wrong: Outputting to CSV does not optimize transformation performance and breaks Delta table integration.",
                "Wrong: Gateway buffer changes do not fix inefficient query logic on cloud Azure SQL databases."
              ],
              source: "Microsoft Learn: Query folding best practices"
            }
          ]
        },
        {
          title: "Delta table optimization: V-Order, liquid clustering, and compaction",
          overview: "Optimize Delta Lake storage in Microsoft Fabric using V-Order sorting, file compaction with OPTIMIZE, and VACUUM cleanups.",
          content: `## What this is
All structured tables in Microsoft Fabric are stored in open **Delta Lake** format. While Delta Lake provides ACID transactions and time travel, sub-optimal file sizing (the "small file problem") and unsorted Parquet row groups can degrade query performance by orders of magnitude.

This lesson covers how to optimize Delta tables in Fabric using **V-Order write optimization**, table compaction with **OPTIMIZE**, and managing snapshot retention with **VACUUM**.

## What you will be able to do
- Explain how Microsoft Fabric V-Order sorting accelerates read queries
- Identify the small file problem and resolve it using bin-compaction
- Execute OPTIMIZE commands in PySpark and T-SQL to consolidate Parquet files
- Configure VACUUM commands to purge stale snapshots without corrupting active readers
- Implement partition strategies and Liquid Clustering for high-cardinality tables

## The key ideas
**V-Order is a proprietary sorting algorithm applied to standard Parquet.** V-Order reorders row groups and dictionary encodings inside standard Parquet files at write time. Any Parquet reader can read V-Ordered files, but Microsoft engines (Power BI Direct Lake, Fabric SQL Analytics Endpoint, and Fabric Spark) achieve sub-second vector search performance. V-Order is enabled by default in all Fabric write engines.

**The Small File Problem destroys read performance.** When data is ingested via frequent micro-batches or distributed writes across 100 Spark cores, thousands of tiny 50 KB Parquet files are created. Each file requires independent metadata parsing and network I/O, crippling Direct Lake query performance.

**OPTIMIZE compacts small files into optimal chunks.** Running the \`OPTIMIZE\` command consolidates small files into large Parquet files (typically 500 MB to 1 GB), dramatically speeding up reads.

**VACUUM removes expired historical files.** Because Delta Lake supports time travel, modifying or compacting files leaves old Parquet files on disk. The \`VACUUM\` command permanently purges unreferenced files older than the retention threshold (default 7 days).

## Key terms
- **V-Order** - A write-time sort optimization applied to Parquet files that accelerates query performance in Fabric engines.
- **Compaction** - The process of merging numerous small Parquet files into fewer, larger files using \`OPTIMIZE\`.
- **VACUUM** - A Delta Lake maintenance command that deletes files no longer referenced by the current table state after a retention threshold.
- **Delta Log (_delta_log)** - The JSON-based transaction log tracking ACID commits and active Parquet file lists.
- **Liquid Clustering** - Modern Delta Lake data clustering that replaces traditional static hive-partitioning.

## In practice
**Running OPTIMIZE and VACUUM in a Fabric Spark Notebook:**
\`\`\`python
# Compact small files into large V-Ordered Parquet files
spark.sql("OPTIMIZE lh_curated.fact_sales")

# Remove obsolete files older than 7 days
spark.sql("VACUUM lh_curated.fact_sales RETAIN 168 HOURS")
\`\`\`

## Common mistakes
- **Running VACUUM with zero retention.** Running \`VACUUM\` with a retention period of 0 hours can delete files that are currently being read by an active query, causing concurrent query failures.
- **Over-partitioning tables.** Partitioning a table by a high-cardinality column (such as Customer ID or Date with only 10,000 rows per day) creates thousands of empty or tiny folders. Use Liquid Clustering or keep tables unpartitioned until data volume exceeds 1 TB.

## Where to read more
- Microsoft Learn: Delta Lake table optimization and V-Order in Fabric
- Microsoft Learn: Delta Lake compaction and vacuum`,
          doc_url: "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/dp-600",
          doc_label: "Microsoft Learn: Delta Lake Optimization",
          est_minutes: 35,
          tasks: [
            "Inspect the file size distribution of a Lakehouse Delta table.",
            "Execute an OPTIMIZE command to consolidate small Parquet files.",
            "Verify V-Order metadata on written Delta tables."
          ],
          questions: [
            {
              prompt: "A Power BI Direct Lake semantic model experiences slow visual rendering after streaming IoT data writes thousands of 20 KB Parquet files to a Lakehouse table every hour. What maintenance task should the data engineer run to restore sub-second report performance?",
              options: [
                "Run an OPTIMIZE command on the Delta table to compact small files into large V-Ordered Parquet files",
                "Re-create the table as a CSV file in the Files section",
                "Execute VACUUM with a retention period of 0 hours",
                "Switch the semantic model from Direct Lake to DirectQuery mode"
              ],
              correct: 0,
              difficulty: 2,
              explanation: "The issue is the small file problem. Running the OPTIMIZE command consolidates thousands of tiny files into large (500MB-1GB) V-Ordered Parquet files, allowing the VertiPaq engine in Direct Lake mode to page data directly into memory efficiently.",
              optionReasons: [
                "Correct: Compacting small files with OPTIMIZE restores optimal read performance for Direct Lake.",
                "Wrong: CSV files do not support Delta transaction logs or Direct Lake mode.",
                "Wrong: VACUUM deletes unreferenced files but does not compact existing active files.",
                "Wrong: DirectQuery mode is much slower than Direct Lake and will still struggle over uncompacted small files."
              ],
              source: "Microsoft Learn: Delta Lake table optimization"
            }
          ]
        }
      ]
    },
    {
      title: "Implement and manage semantic models (20-25%)",
      summary: "Direct Lake storage mode, star schema design, advanced DAX, Time Intelligence, and security (RLS/OLS).",
      lessons: [
        {
          title: "Semantic model storage modes: Direct Lake vs Import vs DirectQuery",
          overview: "Architect high-performance Power BI semantic models in Fabric by mastering Direct Lake mode and fallback prevention.",
          content: `## What this is
Microsoft Fabric introduces **Direct Lake mode**, a groundbreaking storage mode for Power BI semantic models. In traditional BI architectures, engineers chose between **Import mode** (blazing fast in-memory query speed, but requires scheduled refreshes and duplicates data) and **DirectQuery mode** (live connection to source database, but notoriously slow query latency).

Direct Lake mode provides the blazing in-memory speed of Import mode *without* copying data. The Power BI VertiPaq engine loads Delta Parquet files directly from OneLake storage into memory on demand.

This lesson covers how Direct Lake works, sizing limitations, and diagnosing fallback to DirectQuery.

## What you will be able to do
- Distinguish between Direct Lake, Import, and DirectQuery storage modes
- Identify scenarios where Direct Lake automatically falls back to DirectQuery
- Configure memory paging and Direct Lake guardrails in Fabric capacities
- Build a custom Direct Lake semantic model from a Fabric Lakehouse or Warehouse
- Use DAX Studio to verify that queries execute entirely in Direct Lake mode

## The key ideas
**Direct Lake reads Delta Parquet directly into the VertiPaq cache.** When a report queries a Direct Lake model, Power BI bypasses relational query translation. It reads the columnar Parquet files from OneLake and loads columns into VertiPaq memory on demand.

**No scheduled refresh is required.** When upstream ETL pipelines commit new Delta transactions to OneLake, the semantic model automatically detects the new snapshot. Framing or manual framing can be used to coordinate when report users see refreshed data.

**Fallback occurs when guardrails are exceeded.** If a query exceeds the capacity's Direct Lake memory limit, or if the model relies on features not supported by Direct Lake (such as complex calculated tables or certain Power Query transformations), the query automatically falls back to **DirectQuery mode**, resulting in slower execution times.

## Key terms
- **Direct Lake** - Groundbreaking Power BI storage mode loading Delta Parquet files directly into VertiPaq memory.
- **VertiPaq** - The highly compressed, in-memory columnar database engine powering Power BI.
- **Fallback** - Automatic regression of a Direct Lake query to DirectQuery mode when capacity limits or unsupported features are met.
- **Framing** - The process of binding a Direct Lake model to a specific Delta transaction snapshot to ensure read consistency during ETL.

## In practice
**Creating a custom Direct Lake semantic model:**
1. In your Fabric workspace, open your curated Gold Lakehouse (\`lh_curated\`).
2. In the top ribbon, click **New semantic model**.
3. Select the curated dimensional tables: \`fact_sales\`, \`dim_customer\`, \`dim_date\`, \`dim_product\`.
4. Define standard 1-to-many relationships from dimension tables to fact tables.
5. In Power BI Desktop or the web modeling view, verify the storage mode shows **Direct Lake**.

## Common mistakes
- **Adding calculated tables in Direct Lake models.** Direct Lake models do not support DAX calculated tables (such as \`CALENDAR()\` or summarized tables). All dimensional tables and date tables must be materialized in Delta format in the Lakehouse before modeling.

## Where to read more
- Microsoft Learn: Learn about Direct Lake in Power BI and Microsoft Fabric`,
          doc_url: "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/dp-600",
          doc_label: "Microsoft Learn: Direct Lake Mode",
          est_minutes: 35,
          tasks: [
            "Create a Direct Lake semantic model from a Lakehouse.",
            "Connect DAX Studio to verify Direct Lake execution.",
            "Verify relationship cardinality and ensure zero calculated tables exist in the model."
          ],
          questions: [
            {
              prompt: "An analytics engineer designs a Power BI semantic model using Direct Lake mode on Microsoft Fabric. Report users report that queries on a particular visual are suddenly taking 15 seconds instead of 300 milliseconds. Reviewing the performance logs in DAX Studio reveals that the query executed as DirectQuery. What is the most likely cause of this fallback?",
              options: [
                "The memory required to load the queried columns exceeded the Fabric capacity's Direct Lake memory guardrail",
                "The semantic model was configured with an incremental refresh policy",
                "The Lakehouse Delta table was optimized using V-Order",
                "The users have Read permissions instead of Build permissions"
              ],
              correct: 0,
              difficulty: 3,
              explanation: "Direct Lake models automatically fall back to DirectQuery mode when a query attempts to load columns that exceed the allocated capacity's Direct Lake memory limit.",
              optionReasons: [
                "Correct: Exceeding capacity memory guardrails triggers automatic fallback to DirectQuery.",
                "Wrong: Incremental refresh is an Import mode feature and is not configured on standard Direct Lake models.",
                "Wrong: V-Order optimization accelerates Direct Lake reads and does not cause fallback.",
                "Wrong: User permissions govern report access, not storage engine fallback behavior."
              ],
              source: "Microsoft Learn: Direct Lake fallback"
            }
          ]
        },
        {
          title: "Star schema design and advanced DAX modeling",
          overview: "Implement optimal dimensional star schemas, write robust DAX measures, and leverage Time Intelligence functions in Fabric.",
          content: `## What this is
The architectural foundation of high-performance analytics remains the **Star Schema** (Ralph Kimball). In Microsoft Fabric, whether using Direct Lake or Import mode, flat wide tables and snowflake hierarchies degrade VertiPaq compression and relationship traversal.

This lesson covers star schema design, configuring relationship cardinality, writing scalable DAX measures using \`CALCULATE\`, and implementing time-intelligence patterns without calculated tables.

## What you will be able to do
- Design pure star schemas with single-direction 1-to-many relationships
- Avoid bi-directional filtering and many-to-many relationship traps
- Implement standard Time Intelligence calculations (YTD, QTD, Prior Year, Rolling 12M)
- Master evaluation context: Row Context versus Filter Context in DAX
- Use \`USERELATIONSHIP\` for role-playing dimensions (Order Date vs Ship Date)

## The key ideas
**Star schemas optimize VertiPaq columnar compression.** A central Fact table holding numerical metrics connects directly to surrounding Dimension tables holding descriptive attributes. Avoid snowflake designs where dimensions chain into further sub-dimensions.

**Avoid bi-directional cross-filtering.** Bi-directional filtering introduces ambiguous relationship paths, slows query performance, and can cause unpredictable filter propagation. Always favor single-direction filtering (\`1 -> *\`).

**Time Intelligence requires a continuous Date dimension.** In Direct Lake models, generate a dedicated \`dim_date\` table in your Lakehouse using SQL or PySpark covering all days from the earliest transaction to the future without gaps. Mark it as a Date Table in the semantic model.

## Key terms
- **Star Schema** - Relational data model consisting of a central fact table surrounded by denormalized dimension tables.
- **Filter Context** - The set of filters applied to the data model during visual evaluation (slicers, row/column headers, page filters).
- **CALCULATE** - The core DAX function that modifies or overwrites the current filter context.
- **Time Intelligence** - DAX functions that evaluate calculations over specific date intervals (e.g. \`SAMEPERIODLASTYEAR\`, \`DATESYTD\`).

## In practice
**Implementing Prior Year Sales using CALCULATE and SAMEPERIODLASTYEAR:**
\`\`\`dax
Total Sales = SUM(fact_sales[sales_amount])

Sales Prior Year = 
CALCULATE(
    [Total Sales],
    SAMEPERIODLASTYEAR(dim_date[date_key])
)

Sales YoY Growth % = 
DIVIDE(
    [Total Sales] - [Sales Prior Year],
    [Sales Prior Year],
    0
)
\`\`\`

## Common mistakes
- **Using bi-directional relationships to filter dimensions.** Instead of bi-directional filters, use \`CALCULATE\` with \`CROSSFILTER\` inside explicit measures.

## Where to read more
- Microsoft Learn: Understand star schema and the importance for Power BI
- Microsoft Learn: DAX basics in Power BI`,
          doc_url: "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/dp-600",
          doc_label: "Microsoft Learn: Star Schema Modeling",
          est_minutes: 35,
          tasks: [
            "Structure fact and dimension tables into a single-direction star schema.",
            "Create a continuous Date dimension table in the Lakehouse.",
            "Write YoY and YTD time intelligence DAX measures."
          ],
          questions: [
            {
              prompt: "A semantic model has a \`fact_sales\` table containing \`order_date_key\` and \`ship_date_key\`, both referencing the \`dim_date\` dimension. The business requires reports showing sales by Order Date as the default, but a specific visual must display sales by Ship Date. What is the recommended modeling approach?",
              options: [
                "Create two active relationships between \`fact_sales\` and \`dim_date\`",
                "Create an active relationship on \`order_date_key\` and an inactive relationship on \`ship_date_key\`, then use \`USERELATIONSHIP\` in a measure",
                "Duplicate the entire \`fact_sales\` table for shipping analysis",
                "Set the relationship cross-filter direction to Both"
              ],
              correct: 1,
              difficulty: 2,
              explanation: "Power BI allows only one active relationship between two tables. Role-playing dimensions should use an inactive relationship activated on-demand inside specific DAX measures using the \`USERELATIONSHIP\` function.",
              optionReasons: [
                "Wrong: Power BI does not allow multiple active relationships between the same two tables.",
                "Correct: Keeping an inactive relationship and activating it via \`USERELATIONSHIP\` is the standard role-playing dimension pattern.",
                "Wrong: Duplicating the fact table doubles storage and memory consumption unnecessarily.",
                "Wrong: Setting cross-filter direction to Both does not activate a second relationship between the same columns."
              ],
              source: "Microsoft Learn: Role-playing dimensions in DAX"
            }
          ]
        },
        {
          title: "Semantic model security: Row-Level Security (RLS) and Object-Level Security (OLS)",
          overview: "Enforce enterprise data governance by configuring dynamic Row-Level Security (RLS) and Object-Level Security (OLS) on Fabric semantic models.",
          content: `## What this is
Enterprise analytics platforms must ensure that users only see the data they are authorized to access. In Microsoft Fabric, **Row-Level Security (RLS)** restricts data row access based on user identity (e.g., regional sales managers only see transactions in their region), while **Object-Level Security (OLS)** hides entire sensitive tables or columns (such as employee salaries or social security numbers).

This lesson covers configuring static and dynamic RLS, leveraging \`USERPRINCIPALNAME()\`, configuring OLS, and testing security roles in Fabric.

## What you will be able to do
- Configure static security roles with DAX filter rules
- Implement dynamic Row-Level Security using \`USERPRINCIPALNAME()\` and entitlement mapping tables
- Apply Object-Level Security (OLS) to conceal sensitive columns and tables from unauthorized roles
- Validate security rules using the "Test as role" feature in the Fabric portal
- Understand how workspace permissions interact with RLS (Viewer vs Contributor)

## The key ideas
**RLS filters rows; OLS hides columns and tables.**
- **RLS:** The user queries the table and receives only permitted rows. Measures like \`SUM(Sales)\` automatically calculate totals over permitted rows only.
- **OLS:** The column or table is completely obscured from the schema. If an unauthorized user attempts to query an OLS-protected column, a query error is returned.

**Dynamic RLS leverages security mapping tables.** Instead of creating 50 static roles for 50 regions, dynamic RLS uses a single role. The DAX filter matches \`USERPRINCIPALNAME()\` against an internal user security access table:
\`\`\`dax
[email] = USERPRINCIPALNAME()
\`\`\`

**Workspace roles bypass RLS.** Users assigned **Admin**, **Member**, or **Contributor** roles in a workspace have full edit access and bypass RLS entirely. RLS is ONLY enforced for users with the **Viewer** role or users accessing the model via shared apps / direct item permissions!

## Key terms
- **Row-Level Security (RLS)** - Security feature filtering data rows returned by queries based on user group membership.
- **Object-Level Security (OLS)** - Security feature obscuring entire tables or columns from unauthorized roles.
- **USERPRINCIPALNAME()** - DAX function returning the current logged-in user's corporate email address.
- **Test as role** - The Fabric modeling feature enabling administrators to simulate the report experience as a specific user or role.

## In practice
**Implementing Dynamic RLS on a Fabric Semantic Model:**
1. In the Lakehouse, create a security mapping table \`security_user_region\` mapping employee emails to region codes.
2. Create an active relationship between \`security_user_region\` and \`dim_region\`.
3. In the semantic model, open **Manage roles** and create a new role named \`RegionalEmployee\`.
4. Add a DAX filter rule to the \`security_user_region\` table:
\`\`\`dax
[email] = USERPRINCIPALNAME()
\`\`\`
5. Open **Test as role**, select \`RegionalEmployee\`, and enter an employee email address to verify that data rows filter to their region.

## Common mistakes
- **Assigning users as Contributors and expecting RLS to work.** Contributors have write access and ignore RLS. To test or enforce RLS, users must have Viewer permissions or consume the report via an App.

## Where to read more
- Microsoft Learn: Row-level security (RLS) with Power BI
- Microsoft Learn: Object-level security (OLS) in semantic models`,
          doc_url: "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/dp-600",
          doc_label: "Microsoft Learn: Semantic Model Security",
          est_minutes: 30,
          tasks: [
            "Create a dynamic RLS role using USERPRINCIPALNAME().",
            "Test RLS filter evaluation using the 'Test as role' simulator.",
            "Verify that workspace Contributors bypass RLS while Viewers are restricted."
          ],
          questions: [
            {
              prompt: "A company implements dynamic Row-Level Security on a sales semantic model using the DAX expression \`[user_email] = USERPRINCIPALNAME()\`. An external auditor who is assigned the Contributor role in the Fabric workspace opens the report and notices they can see global sales data across all regions instead of only their assigned region. What is the cause of this behavior?",
              options: [
                "Workspace Contributors have edit permissions and automatically bypass Row-Level Security",
                "The DAX expression is missing the CALCULATE function",
                "The semantic model must be converted from Direct Lake to Import mode",
                "USERPRINCIPALNAME() only works on on-premises Power BI Report Server"
              ],
              correct: 0,
              difficulty: 2,
              explanation: "In Microsoft Fabric and Power BI, users with Admin, Member, or Contributor permissions in a workspace bypass Row-Level Security by design because they have write access to the underlying assets. RLS only applies to users with Viewer permissions or those consuming shared reports.",
              optionReasons: [
                "Correct: Contributors have write access to workspace items and bypass RLS evaluation.",
                "Wrong: The DAX expression is syntactically valid and does not require CALCULATE.",
                "Wrong: Direct Lake fully supports Row-Level Security.",
                "Wrong: USERPRINCIPALNAME() is standard across all Power BI and Fabric cloud deployments."
              ],
              source: "Microsoft Learn: Row-level security permissions"
            }
          ]
        }
      ]
    },
    {
      title: "Explore and analyze data (20-25%)",
      summary: "T-SQL query optimization, PySpark notebooks, Delta Lake time travel, semantic link (sempy), and Data Activator.",
      lessons: [
        {
          title: "Querying Lakehouse data with T-SQL via the SQL Analytics Endpoint",
          overview: "Execute high-performance analytical queries, cross-database joins, and create views using the read-only SQL Analytics Endpoint.",
          content: `## What this is
Every Microsoft Fabric Lakehouse automatically provisions a **SQL Analytics Endpoint**. This endpoint exposes the Delta tables created by Spark, Dataflows, or pipelines as relational tables that can be queried with standard T-SQL dialect, connecting via SQL Server Management Studio (SSMS), Azure Data Studio, or the web query editor.

This lesson covers querying Lakehouse data with T-SQL, creating database views and table-valued functions, executing cross-lakehouse queries, and optimizing analytical performance.

## What you will be able to do
- Connect to the SQL Analytics Endpoint using SSMS and standard SQL connection strings
- Execute multi-table analytical joins and window functions over Delta tables
- Create T-SQL views and functions to encapsulate business logic
- Run cross-lakehouse and cross-warehouse queries within the same Fabric workspace
- Analyze query execution plans to identify performance bottlenecks

## The key ideas
**The SQL Analytics Endpoint is automatically generated and read-only.** You do not need to configure or start a SQL compute cluster. When Delta tables are committed in the Lakehouse, metadata is synced automatically to the endpoint within seconds.

**Cross-database queries connect multiple Fabric items.** The SQL endpoint supports three-part naming (\`item_name.schema_name.table_name\`). In a single T-SQL query, an engineer can join tables from \`lh_sales\` and \`wh_finance\` located in the same workspace.

**Views abstract complex relationships without data duplication.** Create standard T-SQL views on the endpoint to encapsulate joins or pre-filter historical records.

## Key terms
- **SQL Analytics Endpoint** - The auto-generated read-only T-SQL interface for querying Lakehouse Delta tables.
- **Three-Part Naming** - T-SQL syntax (\`database.schema.table\`) enabling cross-item joins in Fabric.
- **Metadata Synchronization** - The automated background process that updates SQL catalog definitions when Spark modifies Delta tables.

## In practice
**Executing a cross-item query in the SQL Query Editor:**
\`\`\`sql
-- Query joining Lakehouse sales data with Warehouse financial targets
SELECT 
    s.product_id,
    s.region,
    SUM(s.quantity) AS total_units_sold,
    t.target_revenue
FROM lh_curated.dbo.fact_sales s
JOIN wh_finance.dbo.annual_targets t
    ON s.region = t.region AND s.fiscal_year = t.fiscal_year
GROUP BY s.product_id, s.region, t.target_revenue
HAVING SUM(s.quantity) > 500;
\`\`\`

## Common mistakes
- **Attempting to execute INSERT, UPDATE, or DELETE on the SQL Analytics Endpoint.** The endpoint is strictly read-only. Data writes must occur through Spark notebooks, Dataflows, or inside a Fabric Data Warehouse.

## Where to read more
- Microsoft Learn: What is the SQL analytics endpoint for a lakehouse?`,
          doc_url: "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/dp-600",
          doc_label: "Microsoft Learn: SQL Analytics Endpoint",
          est_minutes: 30,
          tasks: [
            "Open the SQL Analytics Endpoint in the Fabric portal.",
            "Write a T-SQL query using window functions over a Delta table.",
            "Create a view encapsulating a cross-lakehouse join."
          ],
          questions: [
            {
              prompt: "An engineer needs to write a T-SQL query that combines real-time sensor metrics stored in \`lh_iot\` with reference equipment metadata stored in a separate \`wh_inventory\` warehouse in the same workspace. How should the engineer execute this query?",
              options: [
                "Connect to the SQL analytics endpoint of \`lh_iot\` and use three-part naming to join \`wh_inventory.dbo.equipment\`",
                "Export both tables to CSV files in Azure Blob Storage and run a PowerShell script",
                "Use a Data Factory copy pipeline to merge the tables into a single database",
                "Cross-database queries between Lakehouses and Warehouses are not supported in Microsoft Fabric"
              ],
              correct: 0,
              difficulty: 2,
              explanation: "Microsoft Fabric natively supports cross-item T-SQL queries within the same workspace using standard three-part naming (\`item_name.schema_name.table_name\`) from any SQL analytics endpoint or Warehouse.",
              optionReasons: [
                "Correct: Three-part naming allows seamless cross-lakehouse and warehouse queries without data movement.",
                "Wrong: Exporting to CSV and using PowerShell introduces unnecessary latency and complexity.",
                "Wrong: Copy pipelines duplicate data and introduce scheduled batch latency.",
                "Wrong: Cross-item querying is a core feature of the Fabric distributed T-SQL engine."
              ],
              source: "Microsoft Learn: Cross-database queries in Fabric"
            }
          ]
        },
        {
          title: "Advanced data exploration with PySpark and Delta Lake Time Travel",
          overview: "Analyze historical data, inspect schema evolution, and query earlier table versions using PySpark notebooks and Delta Lake Time Travel.",
          content: `## What this is
Apache Spark notebooks in Microsoft Fabric provide a powerful environment for large-scale data exploration, machine learning preparation, and data engineering. Because Fabric tables are built on Delta Lake, every table maintains a transaction log (\`_delta_log\`) that enables **Time Travel**—the ability to query earlier versions or timestamps of a table to audit changes or rollback accidental deletions.

This lesson covers exploring data with PySpark, querying historical table versions, analyzing Delta metadata, and configuring schema enforcement versus schema evolution.

## What you will be able to do
- Use PySpark to read, inspect, and summarize multi-terabyte Delta tables
- Execute Delta Lake Time Travel queries using version numbers and timestamps
- Restore an accidentally overwritten Delta table to a prior commit using \`RESTORE\`
- Configure schema evolution (\`mergeSchema\`) when appending new attributes
- Inspect Delta transaction history using the \`DESCRIBE HISTORY\` command

## The key ideas
**Delta Lake records an immutable log of all transactions.** Every write, update, or deletion creates a new commit in the \`_delta_log\` folder. Earlier Parquet files are retained until removed by \`VACUUM\`.

**Time travel queries reconstruct historical states.** Analysts can query a table as it existed yesterday at 5:00 PM or at specific version commit 14:
\`\`\`python
# Read table as of version 3
df_v3 = spark.read.option("versionAsOf", 3).table("lh_curated.fact_sales")

# Read table as of specific timestamp
df_yesterday = spark.read.option("timestampAsOf", "2026-10-28 17:00:00").table("lh_curated.fact_sales")
\`\`\`

**RESTORE rolls back table states instantly.** If a flawed pipeline update overwrites customer records, the engineer can restore the table in seconds without restoring from backup:
\`\`\`python
spark.sql("RESTORE TABLE lh_curated.dim_customer TO VERSION AS OF 12")
\`\`\`

## Key terms
- **Time Travel** - Delta Lake feature enabling querying of historical table snapshots using versions or timestamps.
- **_delta_log** - The internal JSON transaction log tracking all table changes in sequence.
- **RESTORE** - Delta Lake command rolling a table back to a previous valid transaction state.
- **Schema Evolution** - The ability to add new columns to an existing Delta table during writes using \`.option("mergeSchema", "true")\`.

## In practice
**Inspecting table history and restoring a previous version:**
\`\`\`python
# 1. View all historical commits on the table
display(spark.sql("DESCRIBE HISTORY lh_curated.dim_customer"))

# 2. Revert the table to the commit prior to the bad batch
spark.sql("RESTORE TABLE lh_curated.dim_customer TO VERSION AS OF 8")
\`\`\`

## Common mistakes
- **Expecting time travel to work after running VACUUM with low retention.** If \`VACUUM\` was executed with a 24-hour retention, querying versions older than 24 hours fails because the underlying historical Parquet files were physically deleted.

## Where to read more
- Microsoft Learn: Explore Delta Lake tables in Spark notebooks`,
          doc_url: "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/dp-600",
          doc_label: "Microsoft Learn: Delta Time Travel",
          est_minutes: 35,
          tasks: [
            "Run DESCRIBE HISTORY on a Lakehouse Delta table.",
            "Query a prior snapshot using versionAsOf in a Spark notebook.",
            "Test table rollback using the RESTORE command."
          ],
          questions: [
            {
              prompt: "An engineer discovers that a morning ETL notebook accidentally deleted 5,000 active customer rows from a Lakehouse table at 09:30 AM. The table has not been vacuumed and is at version 15. What is the fastest way to recover the deleted rows without restoring backups from storage?",
              options: [
                "Execute the command: \`RESTORE TABLE dim_customer TO VERSION AS OF 14\` in a Spark notebook",
                "Re-run the ingestion pipeline from the raw source files",
                "Open a support ticket with Microsoft Azure to restore the OneLake snapshot",
                "Download the Parquet files and use Excel to recover the missing rows"
              ],
              correct: 0,
              difficulty: 2,
              explanation: "Delta Lake Time Travel allows rolling a table back to any prior commit instantly using the \`RESTORE TABLE\` command, provided the historical files have not been purged by \`VACUUM\`.",
              optionReasons: [
                "Correct: \`RESTORE TABLE ... TO VERSION AS OF 14\` instantly rolls back the table to the state prior to the accidental deletion.",
                "Wrong: Re-running ingestion from raw sources takes substantial compute time and risks duplicate records.",
                "Wrong: OneLake does not require support tickets to restore individual Delta table versions.",
                "Wrong: Parquet files are binary columnar files and cannot be restored manually in Excel."
              ],
              source: "Microsoft Learn: Delta Lake restore"
            }
          ]
        }
      ]
    }
  ]
};

// Write enriched DP-600 seed file
fs.writeFileSync(FILE, JSON.stringify(dp600Data, null, 2) + '\n', 'utf8');
console.log('[OK] Successfully updated seed/courses/dp-600.json with comprehensive, authentic content!');

// Now sync into data/lms.db
const db = new DatabaseSync(DB_PATH);

// Find course ID
const courseRow = db.prepare('SELECT id FROM courses WHERE slug = ?').get('dp-600-fabric-analytics-engineer');
if (courseRow) {
  const courseId = courseRow.id;
  db.prepare('UPDATE courses SET title = ?, summary = ?, description = ? WHERE id = ?').run(
    dp600Data.title, dp600Data.summary, dp600Data.description, courseId
  );

  // Clear old modules/lessons/questions for this course
  const existingModules = db.prepare('SELECT id FROM modules WHERE course_id = ?').all(courseId);
  for (const m of existingModules) {
    const lessons = db.prepare('SELECT id FROM lessons WHERE module_id = ?').all(m.id);
    for (const l of lessons) {
      db.prepare('DELETE FROM questions WHERE lesson_id = ?').run(l.id);
    }
    db.prepare('DELETE FROM lessons WHERE module_id = ?').run(m.id);
  }
  db.prepare('DELETE FROM modules WHERE course_id = ?').run(courseId);

  // Insert new enriched modules, lessons, and questions
  let modPos = 0;
  for (const mod of dp600Data.modules) {
    modPos++;
    const modRes = db.prepare(`
      INSERT INTO modules(course_id, title, summary, position)
      VALUES(?, ?, ?, ?)
    `).run(courseId, mod.title, mod.summary || '', modPos);
    const moduleId = Number(modRes.lastInsertRowid);

    let lessPos = 0;
    for (const less of mod.lessons) {
      lessPos++;
      const lessRes = db.prepare(`
        INSERT INTO lessons(module_id, title, overview, content, doc_url, doc_label, est_minutes, position)
        VALUES(?, ?, ?, ?, ?, ?, ?, ?)
      `).run(
        moduleId, less.title, less.overview, less.content, less.doc_url, less.doc_label, less.est_minutes || 30, lessPos
      );
      const lessonId = Number(lessRes.lastInsertRowid);

      // Tasks
      if (Array.isArray(less.tasks)) {
        let taskPos = 0;
        for (const t of less.tasks) {
          taskPos++;
          db.prepare('INSERT INTO lesson_tasks(lesson_id, position, text) VALUES(?, ?, ?)').run(lessonId, taskPos, t);
        }
      }

      // Questions
      if (Array.isArray(less.questions)) {
        let qPos = 0;
        for (const q of less.questions) {
          qPos++;
          db.prepare(`
            INSERT INTO questions(lesson_id, position, prompt, options, correct_index, correct_indices, difficulty, explanation, option_reasons, source)
            VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
          `).run(
            lessonId,
            qPos,
            q.prompt,
            JSON.stringify(q.options),
            q.correct,
            JSON.stringify(q.correctIndices || []),
            q.difficulty || 2,
            q.explanation || '',
            JSON.stringify(q.optionReasons || []),
            q.source || 'Microsoft Learn: DP-600'
          );
        }
      }
    }
  }
  console.log('[OK] Successfully refreshed and populated DP-600 in live SQLite database data/lms.db!');
} else {
  console.log('[WARN] Course dp-600-fabric-analytics-engineer not found in DB.');
}

db.close();
