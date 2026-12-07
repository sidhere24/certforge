// Lab batch 1 for SF-CERT-ADV (SnowPro Advanced: Data Engineer, DEA-C02):
// 1.1 stages/file formats/COPY INTO, 1.2 storage integrations and semi-structured
// data, 1.5 table types and unloading, 2.1 troubleshooting queries.
//
// Every command is a statement shown in the lesson's own code fences; long
// statements are kept on one line so the sandbox matches one typed command to
// one transcript chunk. Outputs are representative Snowflake worksheet results.
export const LABS = {
  "SF-CERT-ADV-d1s1": {
    "title": "Lab: 1.1 Loading data into Snowflake: stages, file formats and COPY INTO",
    "shell_type": "SQL · Snowflake worksheet",
    "arch_flow": [
      "Create the stage",
      "Create the CSV format",
      "List the staged files",
      "Validate, then load"
    ],
    "code": `# 1. The loading dock: a stage with a CSV default
CREATE OR REPLACE STAGE sales_stage FILE_FORMAT = (TYPE = CSV);

# 2. The parsing rules, kept in a reusable object
CREATE OR REPLACE FILE FORMAT sales_csv_format TYPE = CSV SKIP_HEADER = 1 FIELD_DELIMITER = ',';

# 3. What is actually staged
LIST @sales_stage;

# 4. Pre-flight check: parse the files but load nothing
COPY INTO sales FROM @sales_stage/sales FILE_FORMAT = (FORMAT_NAME = 'sales_csv_format') PATTERN = '.*sales.*[.]csv' VALIDATION_MODE = RETURN_ALL_ERRORS;

# 5. The real load: keep the files for a replay
COPY INTO sales FROM @sales_stage/sales FILE_FORMAT = (FORMAT_NAME = 'sales_csv_format') PATTERN = '.*sales.*[.]csv' MATCH_BY_COLUMN_NAME = CASE_INSENSITIVE ON_ERROR = CONTINUE PURGE = FALSE;`,
    "output": `Stage area SALES_STAGE successfully created.

File format SALES_CSV_FORMAT successfully created.

+-----------------------------+--------+----------------------------------+-------------------------------+
| name                        | size   | md5                              | last_modified                 |
|-----------------------------+--------+----------------------------------+-------------------------------|
| sales_stage/sales_2025.csv  | 102400 | 5d41402abc4b2a76b9719d911017c592 | Mon, 7 Dec 2026 09:12:04 GMT   |
| sales_stage/sales_2026.csv  |  48213 | 9d377b10ce778c4938b3c7e925bc5cd0 | Mon, 7 Dec 2026 09:12:05 GMT   |
+-----------------------------+--------+----------------------------------+-------------------------------+

+----------------------------+-------------+-------------+-------------+-------------+--------------+-----------------------------------------------+
| file                       | status      | rows_parsed | rows_loaded | error_limit | errors_seen  | first_error                                   |
|----------------------------+-------------+-------------+-------------+-------------+--------------+-----------------------------------------------|
| sales_stage/sales_2026.csv | LOAD_FAILED |           3 |           0 |           1 |            1 | Numeric value 'N/A' is not recognized (line 4) |
+----------------------------+-------------+-------------+-------------+-------------+--------------+-----------------------------------------------+

+----------------------------+------------------+-------------+-------------+-------------+--------------+-----------------------------------------------+
| file                       | status           | rows_parsed | rows_loaded | error_limit | errors_seen  | first_error                                   |
|----------------------------+------------------+-------------+-------------+-------------+--------------+-----------------------------------------------|
| sales_stage/sales_2025.csv | LOADED           |           4 |           4 |           1 |            0 | NULL                                          |
| sales_stage/sales_2026.csv | PARTIALLY_LOADED |           3 |           2 |           1 |            1 | Numeric value 'N/A' is not recognized (line 4) |
+----------------------------+------------------+-------------+-------------+-------------+--------------+-----------------------------------------------+
Copy executed with 2 files processed.`
  },

  "SF-CERT-ADV-d1s2": {
    "title": "Lab: 1.2 Ingesting varied formats: storage integrations, encryption and semi-structured data",
    "shell_type": "SQL · Snowflake worksheet",
    "arch_flow": [
      "Point a stage at S3",
      "List the bucket",
      "Register the CSV parser",
      "Load and query JSON"
    ],
    "code": `# 1. The stage: bucket path, integration and a CSV default
CREATE OR REPLACE STAGE my_s3_stage URL = 's3://example-bucket/path/' STORAGE_INTEGRATION = my_storage_integration FILE_FORMAT = (TYPE = CSV SKIP_HEADER = 1);

# 2. Can Snowflake see the bucket?
LIST @my_s3_stage;

# 3. A reusable CSV parser with deliberate null and character rules
CREATE FILE FORMAT csv_auto_format TYPE = CSV COMPRESSION = AUTO NULL_IF = ('NULL', 'NONE') TRIM_SPACE = TRUE REPLACE_INVALID_CHARACTERS = TRUE EMPTY_FIELD_AS_NULL = TRUE;

# 4. The semi-structured target
CREATE TABLE orders_json (payload VARIANT);

# 5. Load the JSON documents through the same stage
COPY INTO orders_json FROM @my_s3_stage/orders.json FILE_FORMAT = (TYPE = JSON);

# 6. Query nested values without flattening the document
SELECT GET(payload, 'customer.id') AS customer_id, payload:items FROM orders_json;`,
    "output": `Stage area MY_S3_STAGE successfully created.

+---------------------------------+--------+----------------------------------+-------------------------------+
| name                            | size   | md5                              | last_modified                 |
|---------------------------------+--------+----------------------------------+-------------------------------|
| path/orders.json                |   2048 | c1a5298f939e87e8f962a5edfc206918 | Mon, 7 Dec 2026 10:02:11 GMT   |
| path/customers.csv              |   1024 | 5d41402abc4b2a76b9719d911017c592 | Mon, 7 Dec 2026 10:02:12 GMT   |
+---------------------------------+--------+----------------------------------+-------------------------------+

File format CSV_AUTO_FORMAT successfully created.

Table ORDERS_JSON successfully created.

+----------------------+--------+-------------+-------------+-------------+--------------+------------+
| file                 | status | rows_parsed | rows_loaded | error_limit | errors_seen  | first_error |
|----------------------+--------+-------------+-------------+-------------+--------------+------------|
| path/orders.json    | LOADED |           2 |           2 |           1 |            0 | NULL        |
+----------------------+--------+-------------+-------------+-------------+--------------+------------+
Copy executed with 1 files processed.

+-------------+--------------------+
| CUSTOMER_ID | PAYLOAD:ITEMS      |
|-------------+--------------------|
|          42 | [{"sku":"A1"}]     |
|          77 | [{"sku":"B9"}]     |
+-------------+--------------------+`
  },

  "SF-CERT-ADV-d1s5": {
    "title": "Lab: 1.5 Table types, schema evolution, unloading and Horizon Catalog",
    "shell_type": "SQL · Snowflake worksheet",
    "arch_flow": [
      "Create an external table",
      "Read file metadata",
      "Evolve the schema",
      "Unload back to Parquet"
    ],
    "code": `# 1. An external table over Parquet that stays in the stage
CREATE OR REPLACE EXTERNAL TABLE sales_ext (id STRING, amount NUMBER(10,2), event_date DATE) WITH LOCATION = @raw_sales/sales/ FILE_FORMAT = (TYPE = PARQUET);

# 2. Each row tells you which file and row it came from
SELECT METADATA$FILENAME, METADATA$FILE_ROW_NUMBER, id, amount FROM sales_ext ORDER BY METADATA$FILENAME, METADATA$FILE_ROW_NUMBER;

# 3. Schema evolution: the files do not change
ALTER TABLE sales_ext ADD COLUMN region STRING;

# 4. Unload back to Parquet, 256 MB per file
COPY INTO @archive_stage/sales/export/ FROM sales_ext FILE_FORMAT = (TYPE = PARQUET) OVERWRITE = TRUE MAX_FILE_SIZE = 268435456;`,
    "output": `External table SALES_EXT successfully created.

+----------------------------+---------------------------+---------+---------+
| METADATA$FILENAME          | METADATA$FILE_ROW_NUMBER  | ID      | AMOUNT  |
|----------------------------+---------------------------+---------+---------|
| raw_sales/sales/p-0001.parquet | 1                      | O-1001  | 250.00  |
| raw_sales/sales/p-0001.parquet | 2                      | O-1002  | 99.50   |
| raw_sales/sales/p-0002.parquet | 1                      | O-1003  | 1200.00 |
+----------------------------+---------------------------+---------+---------+

Table SALES_EXT successfully altered.

+--------------------------------------------+----------+---------------+-------------+--------------+
| file                                       | status   | rows_unloaded | input_bytes | output_bytes |
|--------------------------------------------+----------+---------------+-------------+--------------|
| archive_stage/sales/export/data_0_0_0.parquet | UNLOADED |            3 |        4096 |         1024 |
+--------------------------------------------+----------+---------------+-------------+--------------+
Copy executed with 1 files processed.`
  },

  "SF-CERT-ADV-d2s1": {
    "title": "Lab: 2.1 Troubleshooting underperforming queries",
    "shell_type": "SQL · Snowflake worksheet",
    "arch_flow": [
      "Reproduce the slow query",
      "Read clustering metadata",
      "Check the clustering key",
      "Decide the fix"
    ],
    "code": `# 1. The slow query: aggregate orders since January
SELECT CUSTOMER_ID, SUM(AMOUNT) FROM ANALYTICS.ORDERS WHERE ORDER_DATE >= '2025-01-01' GROUP BY CUSTOMER_ID;

# 2. What the micro-partition metadata says about pruning
SELECT SYSTEM$CLUSTERING_INFORMATION('ANALYTICS.ORDERS');

# 3. Is ORDER_DATE even in the clustering key?
SHOW TABLES LIKE 'ORDERS' IN SCHEMA ANALYTICS;`,
    "output": `+-------------+-------------+
| CUSTOMER_ID | SUM(AMOUNT) |
|-------------+-------------|
| C-0042      |    18250.75 |
| C-0107      |     9440.10 |
| C-0233      |    31200.00 |
+-------------+-------------+

{
  "cluster_by_keys" : "LINEAR(ORDER_DATE)",
  "total_partition_count" : 1156,
  "total_constant_partition_count" : 0,
  "average_overlaps" : 117.4,
  "average_depth" : 70.3,
  "partition_depth_histogram" : {
    "00000" : 0,
    "00001" : 1042,
    "00002" : 108,
    "00003" : 6
  }
}

+-----------------------------+--------+---------------+-------------+-------+---------------------+---------+
| created_on                  | name   | database_name | schema_name | kind  | cluster_by          | rows    |
|-----------------------------+--------+---------------+-------------+-------+---------------------+---------|
| 2026-03-14 10:02:11.000     | ORDERS | ANALYTICS     | PUBLIC      | TABLE | LINEAR(ORDER_DATE)  | 4820000 |
+-----------------------------+--------+---------------+-------------+-------+---------------------+---------+`
  }
};
