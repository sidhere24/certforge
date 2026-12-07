// Lab batch 2 for SF-CERT-ADV (SnowPro Advanced: Data Engineer, DEA-C02):
// 2.2 performance configuration, 3.1 data recovery, 3.2 clustering and cloning,
// 4.1 data monitoring and tagging.
//
// Every command is a statement shown in the lesson's own code fences or named
// verbatim by its tasks; long statements stay on one line so one typed command
// maps to one transcript chunk. Outputs are representative Snowflake results.
export const LABS = {
  "SF-CERT-ADV-d2s2": {
    "title": "Lab: 2.2 Configuring a solution for optimal performance",
    "shell_type": "SQL · Snowflake worksheet",
    "arch_flow": [
      "Create the reporting warehouse",
      "Create a Snowpark warehouse",
      "Cluster the events table",
      "Read the configuration"
    ],
    "code": `# 1. An auto-scaling, auto-suspending reporting warehouse
CREATE OR REPLACE WAREHOUSE REPORTING_WH WAREHOUSE_SIZE = 'MEDIUM' MIN_CLUSTER_COUNT = 1 MAX_CLUSTER_COUNT = 4 SCALING_POLICY = 'STANDARD' AUTO_SUSPEND = 60 INITIALLY_SUSPENDED = TRUE;

# 2. A Snowpark-optimized warehouse for memory-hungry work
CREATE OR REPLACE WAREHOUSE SPARK_WH WAREHOUSE_TYPE = 'SNOWPARK-OPTIMIZED' RESOURCE_CONSTRAINT = 'memory_16_x86_64';

# 3. A focused clustering key on the filters that repeat
ALTER TABLE EVENTS CLUSTER BY (REGION, EVENT_TYPE);`,
    "output": `Warehouse REPORTING_WH successfully created.

Warehouse SPARK_WH successfully created.

Table EVENTS successfully altered.`
  },

  "SF-CERT-ADV-d3s1": {
    "title": "Lab: 3.1 Data recovery: Time Travel, Fail-safe and replication",
    "shell_type": "SQL · Snowflake worksheet",
    "arch_flow": [
      "Read the retention",
      "Query a past version",
      "Restore the dropped table",
      "Raise the account default"
    ],
    "code": `# 1. The session's Time Travel retention
SELECT CURRENT_DATA_RETENTION_TIME_IN_DAYS;

# 2. The table as it was at a timestamp
SELECT * FROM SALES ORDER BY ORDER_ID AT(TIMESTAMP => '2024-01-15 09:00:00'::TIMESTAMP);

# 3. Restore the table that was dropped
UNDROP TABLE SALES;

# 4. Raise the account default (ACCOUNTADMIN)
ALTER ACCOUNT SET DATA_RETENTION_TIME_IN_DAYS = 7;`,
    "output": `+------------------------------------+
| CURRENT_DATA_RETENTION_TIME_IN_DAYS |
|------------------------------------|
|                                  1 |
+------------------------------------+

+----------+-------------+---------+---------------------+
| ORDER_ID | CUSTOMER_ID | AMOUNT  | ORDER_DATE          |
|----------+-------------+---------+---------------------|
| O-1001   | C-0042      |  250.00 | 2024-01-14 16:22:10 |
| O-1002   | C-0107      |   99.50 | 2024-01-14 18:05:44 |
| O-1003   | C-0042      | 1200.00 | 2024-01-15 08:41:02 |
+----------+-------------+---------+---------------------+

Table SALES successfully restored.

Account CERTFORGE_TRIAL successfully altered.`
  },

  "SF-CERT-ADV-d3s2": {
    "title": "Lab: 3.2 Micro-partition analysis, clustering and cloning for development environments",
    "shell_type": "SQL · Snowflake worksheet",
    "arch_flow": [
      "Create a clustered table",
      "Inspect the layout",
      "Clone and write",
      "Compare the counts"
    ],
    "code": `# 1. A clustered table with a key in filter order
CREATE OR REPLACE TABLE DEV_EVENTS (CUSTOMER_ID NUMBER, EVENT_TIME TIMESTAMP, EVENT_NAME VARCHAR) CLUSTER BY (CUSTOMER_ID, EVENT_TIME);

# 2. What Snowflake reports about the physical layout
SELECT SYSTEM$CLUSTERING_INFORMATION('DEV_EVENTS');

# 3. A zero-copy clone for the test environment
CREATE TABLE DEV_EVENTS_TEST CLONE DEV_EVENTS;

# 4. Writes to the clone do not touch the source
INSERT INTO DEV_EVENTS_TEST VALUES (101, CURRENT_TIMESTAMP(), 'test_event');

# 5. Count both sides
SELECT COUNT(*) FROM DEV_EVENTS;
SELECT COUNT(*) FROM DEV_EVENTS_TEST;`,
    "output": `Table DEV_EVENTS successfully created.

{
  "cluster_by_keys" : "LINEAR(CUSTOMER_ID, EVENT_TIME)",
  "total_partition_count" : 8,
  "total_constant_partition_count" : 0,
  "average_overlaps" : 1.0,
  "average_depth" : 1.2,
  "partition_depth_histogram" : {
    "00000" : 0,
    "00001" : 7,
    "00002" : 1
  }
}

Table DEV_EVENTS_TEST successfully created.

1 row inserted.

+----------+
| COUNT(*) |
|----------|
|     1250 |
+----------+

+----------+
| COUNT(*) |
|----------|
|     1251 |
+----------+`
  },

  "SF-CERT-ADV-d4s1": {
    "title": "Lab: 4.1 Monitoring data: tagging, classification, lineage and data quality",
    "shell_type": "SQL · Snowflake worksheet",
    "arch_flow": [
      "Define allowed values",
      "Create the tag",
      "Apply it to a table",
      "Read it back"
    ],
    "code": `# 1. A tag with a closed list of values
CREATE OR REPLACE TAG governance.classification ALLOWED_VALUES ('PUBLIC', 'INTERNAL', 'CONFIDENTIAL');

# 2. Label a table
ALTER TABLE SALES.ORDERS SET TAG governance.classification = 'INTERNAL';

# 3. Read the label back
SELECT SYSTEM$GET_TAG('SALES.ORDERS', 'governance.classification');`,
    "output": `Tag GOVERNANCE.CLASSIFICATION successfully created.

Table SALES.ORDERS successfully altered.

+-----------------+
| SYSTEM$GET_TAG  |
|-----------------|
| INTERNAL        |
+-----------------+`
  }
};
