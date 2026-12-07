// Lab batch 3 for SF-CERT-ADV (SnowPro Advanced: Data Engineer, DEA-C02):
// 4.2 data protection policies, 5.1 UDFs/UDTFs, 5.2 external functions and
// procedures, 5.3 semi-structured data.
//
// Every command is a statement shown in the lesson's own code fences; long
// statements stay on one line so one typed command maps to one transcript
// chunk. Outputs are representative Snowflake worksheet results.
export const LABS = {
  "SF-CERT-ADV-d4s2": {
    "title": "Lab: 4.2 Establishing and maintaining data protection",
    "shell_type": "SQL · Snowflake worksheet",
    "arch_flow": [
      "Create the masking policy",
      "Attach it to the column",
      "See the masked value",
      "Constrain the SSN projection"
    ],
    "code": `# 1. As ACCOUNTADMIN: mask the email for ordinary readers
CREATE MASKING POLICY customer_email_mask ON (email STRING) RETURN CASE WHEN CURRENT_ROLE() = 'PRIVILEGED_ROLE' THEN email ELSE '***' END;

# 2. Attach it to the column
ALTER TABLE customers ALTER COLUMN email SET MASKING POLICY customer_email_mask;

# 3. An ordinary reader sees the mask
SELECT email FROM customers;

# 4. A projection policy hides the column from the result entirely
CREATE PROJECTION POLICY customer_ssn_projection AS (ssn STRING) RETURN PROJECTION_CONSTRAINT;

# 5. Apply it to the SSN column
ALTER TABLE customers ALTER COLUMN ssn SET PROJECTION POLICY customer_ssn_projection;

# 6. The column can no longer be selected
SELECT ssn FROM customers;`,
    "output": `Masking policy CUSTOMER_EMAIL_MASK successfully created.

Table CUSTOMERS successfully altered.

+---------------------+
| EMAIL               |
|---------------------|
| ***                 |
| ***                 |
| ***                 |
+---------------------+

Projection policy CUSTOMER_SSN_PROJECTION successfully created.

Table CUSTOMERS successfully altered.

Projection policy CUSTOMER_SSN_PROJECTION on column CUSTOMERS.SSN: SQL access control error: Insufficient privileges to operate on column SSN`
  },

  "SF-CERT-ADV-d5s1": {
    "title": "Lab: 5.1 User-defined functions, table functions and aggregate functions",
    "shell_type": "SQL · Snowflake worksheet",
    "arch_flow": [
      "Define a scalar UDF",
      "Call it",
      "Define a table function",
      "Query its rows"
    ],
    "code": `# 1. A scalar UDF: two numbers in, one number out
CREATE OR REPLACE FUNCTION tax_amount(amount NUMBER, rate NUMBER) RETURNS NUMBER LANGUAGE SQL AS $$ amount * rate $$;

# 2. Call it
SELECT tax_amount(100, 0.20) AS tax;

# 3. A table function returns rows, so call it with TABLE()
CREATE OR REPLACE FUNCTION number_range(start_value INTEGER, end_value INTEGER) RETURNS TABLE (number_value INTEGER) LANGUAGE SQL AS $$ SELECT value FROM TABLE(GENERATOR(ROWCOUNT => end_value - start_value + 1)) $$;

# 4. Three rows for (1, 3)
SELECT * FROM TABLE(number_range(1, 3));`,
    "output": `Function TAX_AMOUNT successfully created.

+-----+
| TAX |
|-----|
|  20 |
+-----+

Function NUMBER_RANGE successfully created.

+--------------+
| NUMBER_VALUE |
|--------------|
|            1 |
|            2 |
|            3 |
+--------------+`
  },

  "SF-CERT-ADV-d5s2": {
    "title": "Lab: 5.2 External functions, stored procedures and transaction management",
    "shell_type": "SQL · Snowflake worksheet",
    "arch_flow": [
      "Create the external function",
      "Call the remote API",
      "Create and run a procedure",
      "Commit one transaction"
    ],
    "code": `# 1. An external function that calls a remote API through an integration
CREATE OR REPLACE EXTERNAL FUNCTION sales_api(item_id VARCHAR) RETURNS VARIANT API_INTEGRATION = sales_api_integration AS 'https://api.example.com/orders' HEADERS = ('X-Environment' = 'training');

# 2. Call it like any other function
SELECT sales_api('A-1001');

# 3. A stored procedure wrapping a procedural step
CREATE OR REPLACE PROCEDURE sales.refresh_sales(period_id VARCHAR) RETURNS VARCHAR LANGUAGE SQL AS $$ BEGIN CALL sales.load_period(period_id); RETURN 'Loaded ' || period_id; END; $$;

# 4. Run it
CALL sales.refresh_sales('2026-01');

# 5. One unit of work across two statements
BEGIN TRANSACTION; UPDATE sales.orders SET status = 'PAID' WHERE order_id = 'A-1001'; INSERT INTO sales.paid_orders (order_id) VALUES ('A-1001'); COMMIT;`,
    "output": `Function SALES_API successfully created.

+------------------------------+
| SALES_API                    |
|------------------------------|
| {"status":"shipped","order_id":"A-1001"} |
+------------------------------+

Procedure SALES.REFRESH_SALES successfully created.

+----------------------+
| SALES.REFRESH_SALES  |
|----------------------|
| Loaded 2026-01       |
+----------------------+

Transaction started.
1 row updated.
1 row inserted.
Transaction committed.`
  },

  "SF-CERT-ADV-d5s3": {
    "title": "Lab: 5.3 Semi-structured and unstructured data, semantic views and Cortex",
    "shell_type": "SQL · Snowflake worksheet",
    "arch_flow": [
      "Create the VARIANT table",
      "Insert a JSON document",
      "Read one path",
      "Flatten the array"
    ],
    "code": `# 1. A VARIANT column keeps a changing document intact
CREATE OR REPLACE TABLE events (event_id STRING, payload VARIANT);

# 2. Insert a JSON document and parse it on the way in
INSERT INTO events VALUES ('E-1001', PARSE_JSON('{"type":"purchase","items":[{"sku":"A1"},{"sku":"B2"}],"total":42}'));

# 3. Read one nested value
SELECT GET_PATH(payload, 'total') AS total FROM events WHERE event_id = 'E-1001';

# 4. Expand the items array into rows
SELECT e.event_id, i.value FROM events AS e, LATERAL FLATTEN(GET_PATH(e.payload, 'items')) AS i;`,
    "output": `Table EVENTS successfully created.

1 row inserted.

+-------+
| TOTAL |
|-------|
|    42 |
+-------+

+----------+----------------+
| EVENT_ID | VALUE          |
|----------+----------------|
| E-1001   | {"sku":"A1"}   |
| E-1001   | {"sku":"B2"}   |
+----------+----------------+`
  }
};
