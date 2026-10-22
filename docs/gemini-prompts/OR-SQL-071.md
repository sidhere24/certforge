# OR-SQL-071 — Oracle Database SQL (1Z0-071)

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

- **Exam code:** OR-SQL-071
- **Course slug:** or-sql-071
- **Examining body:** Oracle
- **The bank has 219 questions. The floor is 300, so it needs 81 more — this round should bring 40.**

## The published blueprint

- the body publishes no domain list for this examination

## Where the facts come from

- examGuide: https://education.oracle.com/oracle-database-sql/pexam_1Z0-071
- examInformation: null
- sampleQuestions: null

Write questions that fit the blueprint above. If a question needs a fact the blueprint
does not cover, it does not belong in this bank.

## The lessons, and where the questions go

Put every question into one of these lessons using its source key in "k". Spread the
questions across the lessons in proportion to how much of the syllabus each one covers,
and give every lesson at least one.

- OR-SQL-071-d1s1 — Tables, Keys and Storage   (domain: Domain 1: Relational Database Concepts; 10 questions already)
- OR-SQL-071-d2s1 — SELECT Fundamentals: Aliases and Arithmetic   (domain: Domain 2: Retrieving Data Using the SQL SELECT Statement; 10 questions already)
- OR-SQL-071-d2s2 — Concatenation, Literals and DISTINCT   (domain: Domain 2: Retrieving Data Using the SQL SELECT Statement; 8 questions already)
- OR-SQL-071-d3s1 — Restricting Rows: WHERE, Operators and Precedence   (domain: Domain 3: Restricting and Sorting Data; 10 questions already)
- OR-SQL-071-d3s2 — Sorting Rows and SQL*Plus Substitution Variables   (domain: Domain 3: Restricting and Sorting Data; 8 questions already)
- OR-SQL-071-d4s1 — Character Functions   (domain: Domain 4: Using Single-Row Functions to Customize Output; 10 questions already)
- OR-SQL-071-d4s2 — Number and Date Functions   (domain: Domain 4: Using Single-Row Functions to Customize Output; 10 questions already)
- OR-SQL-071-d5s1 — Implicit and Explicit Conversion, TO_CHAR, TO_NUMBER and TO_DATE   (domain: Domain 5: Using Conversion Functions and Conditional Expressions; 8 questions already)
- OR-SQL-071-d5s2 — NVL, NVL2, NULLIF, COALESCE, CASE and DECODE   (domain: Domain 5: Using Conversion Functions and Conditional Expressions; 8 questions already)
- OR-SQL-071-d6s1 — Group Functions, GROUP BY and HAVING   (domain: Domain 6: Reporting Aggregated Data Using Group Functions; 12 questions already)
- OR-SQL-071-d7s1 — Join Types: Equijoins, ANSI Syntax and Non-Equijoins   (domain: Domain 7: Displaying Data from Multiple Tables; 10 questions already)
- OR-SQL-071-d7s2 — Outer Joins, Self-Joins and Cartesian Products   (domain: Domain 7: Displaying Data from Multiple Tables; 8 questions already)
- OR-SQL-071-d8s1 — Single-Row, Multi-Row and Correlated Subqueries   (domain: Domain 8: Using Subqueries to Solve Queries; 12 questions already)
- OR-SQL-071-d9s1 — UNION, UNION ALL, INTERSECT and MINUS   (domain: Domain 9: Using SET Operators; 10 questions already)
- OR-SQL-071-d10s1 — Insert, Update, Delete, Multi-Table Insert and Merge   (domain: Domain 10: Managing Tables Using DML Statements; 10 questions already)
- OR-SQL-071-d10s2 — Transactions, Savepoints and Locking   (domain: Domain 10: Managing Tables Using DML Statements; 8 questions already)
- OR-SQL-071-d11s1 — Indexes, Sequences and Synonyms   (domain: Domain 11: Managing Indexes, Synonyms and Sequences; 10 questions already)
- OR-SQL-071-d12s1 — Creating and Altering Tables   (domain: Domain 12: Using DDL to Manage Tables and Their Relationships; 10 questions already)
- OR-SQL-071-d12s2 — Constraints   (domain: Domain 12: Using DDL to Manage Tables and Their Relationships; 10 questions already)
- OR-SQL-071-d13s1 — Creating and Restricting Views   (domain: Domain 13: Managing Views; 9 questions already)
- OR-SQL-071-d14s1 — System Privileges, Object Privileges and Roles   (domain: Domain 14: Controlling User Access; 10 questions already)
- OR-SQL-071-d15s1 — Dictionary Views for Tables, Columns, Constraints and More   (domain: Domain 15: Managing Objects with Data Dictionary Views; 8 questions already)
- OR-SQL-071-d16s1 — Session Time, Time Zones and INTERVAL Types   (domain: Domain 16: Managing Data in Different Time Zones; 10 questions already)

## The questions already in the bank

Do not write these again. They are cut short so you can see the angle each one takes.

- OR-SQL-071-d1s1: A reporting team is designing an ORDERS table and needs one column set that identifies each order row uniquely
- OR-SQL-071-d1s1: A design team is mapping an entity-relationship diagram onto a new reporting schema and must decide which diag
- OR-SQL-071-d1s1: A data quality report shows that some EMPLOYEE rows have no commission recorded, and the analyst must explain 
- OR-SQL-071-d1s1: A university reporting project has a requirement to support many-to-many enrolment between STUDENT and COURSE.
- OR-SQL-071-d1s1: A training document for a customer team must separate the theoretical vocabulary of the relational model from 
- OR-SQL-071-d1s1: A database administrator at a customer site must explain to the operations team how a single table is stored o
- OR-SQL-071-d1s1: A customer is replacing a legacy reporting tool and the team must describe to the business what language the n
- OR-SQL-071-d1s1: A customer schema holds one row per customer in CUSTOMER and several order rows per customer in ORDER. The rep
- OR-SQL-071-d1s1: A design review at a customer site has identified three column sets that uniquely identify rows in the PERSON 
- OR-SQL-071-d1s1: A support engineer at a customer site is asked why a query on a heap-organized table returns rows in an order 
- OR-SQL-071-d2s1: An HR analyst needs a report that displays each employee’s salary multiplied by 12, with the column heading An
- OR-SQL-071-d2s1: A developer at a customer site runs a SQL expression to calculate 91 plus 15 in Oracle Database 19c. The expre
- OR-SQL-071-d2s1: A trainee in a customer training session evaluates an arithmetic expression in Oracle Database 19c by running 
- OR-SQL-071-d2s1: A payroll query selects an employee whose salary is 100 and whose commission_pct is NULL. The report calculate
- OR-SQL-071-d2s1: A schema developer is choosing a column alias for a payroll report and wants to write it without double quotes
- OR-SQL-071-d2s1: A developer building a report needs to evaluate an expression and return one result row from an Oracle Databas
- OR-SQL-071-d2s1: A query for the quarterly report gives one selected expression the alias quarterly_total, and the analyst want
- OR-SQL-071-d2s1: A support analyst at a customer site runs SELECT * FROM departments to inspect the structure of one table befo
- OR-SQL-071-d2s1: An analyst limits a query to employee_id, department_id, and job_id while querying the employees table for a c
- OR-SQL-071-d2s1: A developer at a customer site runs SELECT first_name FROM employees WHERE 1 + NULL = 2; against an Oracle Dat
- OR-SQL-071-d2s2: A customer report runs SELECT 'Mr. ' || first_name FROM employees to build a greeting for each row. For a row 
- OR-SQL-071-d2s2: A developer at a customer site needs a SQL literal containing the apostrophe in the sentence It's done, and th
- OR-SQL-071-d2s2: A customer employee report must display one column per row that combines last_name, the literal phrase ' earns
- OR-SQL-071-d2s2: A manager at a customer site requests a listing with SELECT DISTINCT department_id, job_id FROM employees for 
- OR-SQL-071-d2s2: A data-cleaning analyst at a customer site uses SELECT TRIM(BOTH 'x' FROM 'xxSQLxx') FROM dual; to remove a de
- OR-SQL-071-d2s2: A payroll analyst runs SELECT DISTINCT department_id FROM employees ORDER BY job_id to list unique departments
- OR-SQL-071-d2s2: An analyst selects only department_id with DISTINCT from a table in which several employees have no department
- OR-SQL-071-d2s2: A release engineer needs a query expression for the customer release note that returns the exact text Oracle 1
- OR-SQL-071-d3s1: An analyst at a customer site must filter an employee roster to include salaries from 2500 through 3500, inclu
- OR-SQL-071-d3s1: A report writer at a customer site uses WHERE commission_pct = NULL while identifying employees whose commissi
- OR-SQL-071-d3s1: A company needs to identify the employees who do not have a manager recorded in the employee table, for a cust
- OR-SQL-071-d3s1: An HR report for a customer uses WHERE department_id = 10 OR department_id = 20 AND salary > 5000. Which group
- OR-SQL-071-d3s1: A developer at a customer site needs a LIKE pattern for employee names whose second character is the letter a,
- OR-SQL-071-d3s1: A customer reporting query must locate the account code SA_01 exactly, even though many account codes contain 
- OR-SQL-071-d3s1: An application queries employees with department_id 10 or 20, and the table also includes several employees wh
- OR-SQL-071-d3s1: A salary report currently uses NOT (salary < 5000), including rows for non-null salaries. The analyst wants a 
- OR-SQL-071-d3s1: You are reviewing an unparenthesized WHERE clause that combines comparisons, NOT, AND, and OR. To predict whic
- OR-SQL-071-d3s1: A payroll report query uses WHERE salary BETWEEN 2500 AND 3500 to select a defined salary band. The report sho
- OR-SQL-071-d3s2: An analyst runs a report ordered by commission_pct. The report includes employees whose commission_pct is NULL
- OR-SQL-071-d3s2: A payroll analyst must sort employee records from the lowest salary upward while placing rows with a missing s
- OR-SQL-071-d3s2: A customer reporting query selects employee_id, last_name, and salary, then includes ORDER BY 2. The analyst w
- OR-SQL-071-d3s2: A developer selects department_id and salary from the employees table, then adds ORDER BY last_name to sort ea
- OR-SQL-071-d3s2: A support analyst at a customer site repeatedly runs a SQL*Plus command that references &department_id. The an
- OR-SQL-071-d3s2: A support analyst runs a parameterized SQL*Plus report while diagnosing a production query. With SET VERIFY ON
- OR-SQL-071-d3s2: An administrator at a customer site needs a SQL*Plus session variable named dept whose value is 20. The value 
- OR-SQL-071-d3s2: A developer at a customer site runs SELECT salary*12 AS ann FROM employees ORDER BY ann; and the statement suc
- OR-SQL-071-d4s1: During a data-quality review, an analyst runs SELECT SUBSTR('Database', -4, 2) FROM dual; on Oracle Database. 
- OR-SQL-071-d4s1: A reporting developer evaluates SELECT SUBSTR('Oracle', 0, 2) FROM dual; while testing edge cases for Oracle D
- OR-SQL-071-d4s1: An application developer at a customer site uses SELECT INSTR('Mississippi', 'ss') FROM dual; to locate a char
- OR-SQL-071-d4s1: A formatting procedure calls SELECT LPAD('SQL', 6, '*') FROM dual; to prepare a fixed-width value for an Oracl
- OR-SQL-071-d4s1: A data-cleaning analyst at a customer site uses SELECT TRIM(BOTH 'x' FROM 'xxSQLxx') FROM dual; to remove a de
- OR-SQL-071-d4s1: A data analyst at a customer site runs SELECT RPAD('SQL', 6, '+') FROM dual to format a short code value withi
- OR-SQL-071-d4s1: During a query review, a developer asks how Oracle evaluates a chain of single-row functions, such as LENGTH(T
- OR-SQL-071-d4s1: While normalizing a location value in a customer data set, an analyst runs SELECT REPLACE('Mississippi', 'ss',
- OR-SQL-071-d4s1: A customer reporting query checks SELECT LENGTH('') FROM dual because the column may sometimes contain an empt
- OR-SQL-071-d4s1: A developer at a customer site uses SELECT INSTR('Mississippi', 'ss', 1, 2) FROM dual to locate the second occ
- OR-SQL-071-d4s2: A database analyst needs a whole-unit value for a reconciliation report and runs SELECT ROUND(45.926) FROM dua
- OR-SQL-071-d4s2: A reporting query must round a measurement to the nearest ten. The analyst executes SELECT ROUND(45.926, -1) F
- OR-SQL-071-d4s2: A finance analyst needs a monetary expression with exactly two decimal places and runs SELECT TRUNC(45.926, 2)
- OR-SQL-071-d4s2: A support analyst uses SELECT MOD(11, 5) FROM dual while checking how many items remain after grouping them in
- OR-SQL-071-d4s2: A scheduling report must show the current Oracle date and time plus exactly 90 minutes. Which expression shoul
- OR-SQL-071-d4s2: A reporting analyst compares two Oracle DATE column values for the customer report and needs to calculate the 
- OR-SQL-071-d4s2: During a month-end Oracle SQL report, an analyst runs SELECT MONTHS_BETWEEN('01-FEB-2025', '01-JAN-2025') FROM
- OR-SQL-071-d4s2: An Oracle SQL developer at a customer site must shift a month-end transaction date forward by one calendar mon
- OR-SQL-071-d4s2: A scheduler needs the final working calendar date of February 2025 for a downstream Oracle SQL report. The que
- OR-SQL-071-d4s2: An Oracle analyst rounds a DATE containing a time component but supplies no format model, and the value is 15-
- OR-SQL-071-d5s1: A customer application filters employees with employee_id = '101', where the EMPLOYEE_ID column is defined as 
- OR-SQL-071-d5s1: A customer report must display the current weekday using SYSDATE and a format model. A developer proposes TO_C
- OR-SQL-071-d5s1: A customer invoice report must print a numeric amount of 1234.56 with a currency sign and a thousands separato
- OR-SQL-071-d5s1: A customer report needs a date printed without any padding, and the developer uses TO_CHAR(TO_DATE('01-JAN-202
- OR-SQL-071-d5s1: A customer data feed stores a monetary amount as the text '1,234.56' and the developer loads it with SELECT TO
- OR-SQL-071-d5s1: A customer migration script must interpret a legacy two-digit year with Oracle's RR format model. Given that t
- OR-SQL-071-d5s1: A customer batch job converts character dates with TO_DATE but the developer omitted the format model. Assumin
- OR-SQL-071-d5s1: A customer query compares the NUMBER column employee_id with the character literal '101A'. The developer expec
- OR-SQL-071-d5s2: A payroll analyst at a customer site is building a query against a table whose SALARY column is NUMBER. The an
- OR-SQL-071-d5s2: A reporting analyst evaluates NVL2(c, c + 1, 0) for a numeric column c. For a row in which c is NULL, the anal
- OR-SQL-071-d5s2: A data analyst tests a literal expression with SELECT and dual. The expression combines two NULL literals, the
- OR-SQL-071-d5s2: A developer at a customer site writes a searched CASE expression containing several WHEN predicates and an ELS
- OR-SQL-071-d5s2: An application tester at a customer site runs SELECT NULLIF('X', 'X') FROM dual to inspect the result of a NUL
- OR-SQL-071-d5s2: A payroll analyst at a customer site runs a CASE expression to grade employee salaries: CASE WHEN salary > 100
- OR-SQL-071-d5s2: An application queries commission_pct, which is NULL, using SELECT DECODE(commission_pct, NULL, 'none', 0, 'ze
- OR-SQL-071-d5s2: A customer reporting query uses SELECT DECODE(status, 1, 'open', 2, 'closed') FROM dual, but the current row h
- OR-SQL-071-d6s1: A reporting analyst examines a 12-row employee table in which commission_pct is populated for 8 rows and conta
- OR-SQL-071-d6s1: In a 12-row employee table, commission_pct is non-NULL in 8 rows and NULL in 4 rows. A compensation analyst mu
- OR-SQL-071-d6s1: A data analyst builds a grouped report of employee counts by department. After employees are grouped and COUNT
- OR-SQL-071-d6s1: A developer at a customer site writes a query that compares each employee row with AVG(salary) in the WHERE cl
- OR-SQL-071-d6s1: A data analyst at a customer site writes SELECT job_id, department_id, COUNT(*) FROM employees GROUP BY job_id
- OR-SQL-071-d6s1: During a reporting task, an analyst writes SELECT salary*12 AS ann FROM employees and needs to sort the displa
- OR-SQL-071-d6s1: An analyst at a customer site tests SELECT AVG(SUM(salary)) FROM employees on Oracle Database. The query retur
- OR-SQL-071-d6s1: When preparing a workforce report, an analyst evaluates MIN(hire_date) for rows from the employees table. Assu
- OR-SQL-071-d6s1: In an employees table, 12 rows represent staff assigned across 3 repeating department_id values. An analyst us
- OR-SQL-071-d6s1: An analyst runs a grouped report that includes GROUP BY but no ORDER BY. After Oracle Database combines matchi
- OR-SQL-071-d6s1: An analyst runs a query that counts employees by department after excluding salaries of 5000 or less. The repo
- OR-SQL-071-d6s1: A customer reporting query labels each hire year as hired and counts employees with the same formatted year. T
- OR-SQL-071-d7s1: An analyst at a customer site joins tables a and b with FROM a JOIN b ON a.x = b.x and finds that rows lacking
- OR-SQL-071-d7s1: A database administrator must join employees and departments without specifying a join condition, and the desi
- OR-SQL-071-d7s1: A report combines employees e and departments d with USING (department_id). The query must return each employe
- OR-SQL-071-d7s1: An analyst at a customer site must match every employee salary to the salary grade whose lower and upper bound
- OR-SQL-071-d7s1: During a customer reporting test, table a contains 8 rows and table b contains 4. A developer runs SELECT * FR
- OR-SQL-071-d7s1: An administrator at a customer site must combine employees, departments, and jobs in one query. The business r
- OR-SQL-071-d7s1: An analyst writes SELECT * FROM employees JOIN departments USING (department_id); and reviews the result struc
- OR-SQL-071-d7s1: A report query joins employees e to departments d by requiring e.department_id to equal d.department_id. A dev
- OR-SQL-071-d7s1: A customer reporting query joins employees with departments, and both tables expose a column named department_
- OR-SQL-071-d7s1: An analyst at a customer site joins employees e to departments d with a classic Oracle FROM clause. One depart
- OR-SQL-071-d7s2: A reporting analyst at a customer site must retain each employee row while finding its related department. The
- OR-SQL-071-d7s2: An analyst at a customer site changes an Oracle query to retain employees even when a department is missing, u
- OR-SQL-071-d7s2: Two Oracle tables in a customer schema contain several columns with identical names, and the analyst needs an 
- OR-SQL-071-d7s2: An analyst at a customer site uses a LEFT OUTER JOIN to combine a parent table with a child table. One parent 
- OR-SQL-071-d7s2: An analyst at a customer site runs SELECT * FROM employees e, departments d without a WHERE clause or explicit
- OR-SQL-071-d7s2: An HR analyst at a customer site must list each employee beside that employee's manager by joining the employe
- OR-SQL-071-d7s2: During a customer reporting query, the employees table appears twice so each worker can be compared with the m
- OR-SQL-071-d7s2: An auditor at a customer site compares employees with departments and must retain every employee and every dep
- OR-SQL-071-d8s1: A payroll analyst at a customer site runs a query that filters employees with WHERE salary = (SELECT salary FR
- OR-SQL-071-d8s1: An HR report filters employees with WHERE salary = (SELECT salary FROM managers WHERE manager_id = 9001). The 
- OR-SQL-071-d8s1: A compensation review uses salary > ALL (SELECT salary FROM employees WHERE job_id = 'SALES') to identify empl
- OR-SQL-071-d8s1: A recruiter at a customer site uses salary < ANY (SELECT salary FROM jobs WHERE job_family = 'SALES') to find 
- OR-SQL-071-d8s1: A customer reporting query filters records with WHERE department_id NOT IN (SELECT department_id FROM departme
- OR-SQL-071-d8s1: During a payroll audit at a customer site, a developer writes a subquery that uses each employee's department_
- OR-SQL-071-d8s1: HR at a customer site must award a 10% salary increase to each employee whose current salary is below the aver
- OR-SQL-071-d8s1: A recruiter at a customer site must list the three highest salaries in the employees table in descending order
- OR-SQL-071-d8s1: A customer departmental summary groups employees by department_id and must retain only groups whose average sa
- OR-SQL-071-d8s1: A customer report places a scalar subquery in the SELECT list, and the subquery returns a single numeric value
- OR-SQL-071-d8s1: As an HR data administrator at a customer site, you need to remove employee records whose department key has n
- OR-SQL-071-d8s1: A reporting analyst at a customer site is building an Oracle query and must identify where a subquery cannot b
- OR-SQL-071-d9s1: During a nightly reporting job for a customer, a DBA combines employee extracts from two regional databases. T
- OR-SQL-071-d9s1: A developer at a customer site builds a compound query. The first branch selects a VARCHAR2 department_name an
- OR-SQL-071-d9s1: A report combines employee and department information in a compound query with multiple branches. The develope
- OR-SQL-071-d9s1: While reconciling customer accounts, a SQL developer compares two result sets. The report must include each ro
- OR-SQL-071-d9s1: A quality-control analyst at a customer site compares two product lookup result sets and needs the values that
- OR-SQL-071-d9s1: A reporting analyst combines two SELECT statements with UNION. One branch returns 12 columns, while the other 
- OR-SQL-071-d9s1: A data steward at a customer site compares two employee extracts with UNION. Each extract contains one matchin
- OR-SQL-071-d9s1: A migration team builds a compound report in Oracle Database and must select comparable columns from multiple 
- OR-SQL-071-d9s1: A dashboard developer creates a UNION of customer and account lookups. The branches use different aliases, but
- OR-SQL-071-d9s1: A SQL developer combines customer, order, and exception queries in one compound statement using (q1 UNION q2) 
- OR-SQL-071-d10s1: At a customer site, an application inserts a new department with only department_id and department_name. The t
- OR-SQL-071-d10s1: A DBA at a customer site must copy the c1 and c2 values from every row in t1 into the target table, t2. The ta
- OR-SQL-071-d10s1: A support analyst runs UPDATE employees SET salary = salary * 1.1; to apply a salary increase at a customer si
- OR-SQL-071-d10s1: A data engineer uses a multi-table INSERT to route each source row into one or more target tables in the custo
- OR-SQL-071-d10s1: During a MERGE at a customer site, a target row is matched through a join condition in the ON clause. The WHEN
- OR-SQL-071-d10s1: A support analyst runs DELETE FROM customer_order without issuing COMMIT, then asks a second database session 
- OR-SQL-071-d10s1: A developer at a customer site must insert a row while allowing Oracle to supply the declared default value fo
- OR-SQL-071-d10s1: An Oracle developer needs a pseudocolumn that identifies the physical storage location of a row in a customer 
- OR-SQL-071-d10s1: After several data-changing statements, a database administrator at a customer site must remove all rows from 
- OR-SQL-071-d10s1: A data engineer at a customer site must load each source row into the first matching target branch in one Orac
- OR-SQL-071-d10s2: During a data-repair task at a customer site, an analyst must correct several rows without abandoning earlier 
- OR-SQL-071-d10s2: An application developer at a customer site is adding a recovery marker before running conditional updates in 
- OR-SQL-071-d10s2: In one Oracle transaction at a customer site, a developer creates savepoint SP1 and then establishes two later
- OR-SQL-071-d10s2: At a customer site, session A changes a row but has not committed its change. Session B then submits a DELETE 
- OR-SQL-071-d10s2: Session A starts a long-running SELECT against table t at a customer site. While the query is executing, Sessi
- OR-SQL-071-d10s2: During a production cleanup at a customer site, an application must remove selected customer rows from an orde
- OR-SQL-071-d10s2: A DBA is explaining session behavior to an application team at a customer site whose client does not issue exp
- OR-SQL-071-d10s2: During error handling at a customer site, a developer must distinguish a full transaction rollback from a roll
- OR-SQL-071-d11s1: A DBA at a customer site runs CREATE INDEX ix ON orders (region) after reviewing the table and wants to identi
- OR-SQL-071-d11s1: During a schema review at a customer site, a database administrator asks which pair of constraint declarations
- OR-SQL-071-d11s1: An analyst at a customer site reports that a query on a large orders table uses a predicate that matches only 
- OR-SQL-071-d11s1: A customer reporting system stores a status flag with only a few possible values, and many concurrent sessions
- OR-SQL-071-d11s1: In an application session at a customer site, sequence s exists, but the code calls s.CURRVAL before any call 
- OR-SQL-071-d11s1: A support analyst is reviewing a customer batch job that assigns order numbers from an Oracle sequence. After 
- OR-SQL-071-d11s1: An application developer at a customer site needs to generate a key from an Oracle sequence while inserting a 
- OR-SQL-071-d11s1: A DBA at a customer site creates a public synonym for HR.EMPLOYEES so analysts can refer to the employees tabl
- OR-SQL-071-d11s1: A DBA at a customer site drops a primary key constraint and must know what happens to the index that the const
- OR-SQL-071-d11s1: An operations team at a customer site compares two plans for a reporting query over a large employee table. On
- OR-SQL-071-d12s1: A schema at a customer site defines a column as VARCHAR2(50) without specifying CHAR or BYTE semantics, and th
- OR-SQL-071-d12s1: A finance team at a customer site must store monetary amounts such as 19.99 and 125.50 without introducing rou
- OR-SQL-071-d12s1: An operations team at a customer site records events submitted from offices in different regions and must pres
- OR-SQL-071-d12s1: A DBA at a customer site adds a status column to an existing orders table by executing ALTER TABLE orders ADD 
- OR-SQL-071-d12s1: A database administrator at a customer site must retire a column from normal use while avoiding the immediate 
- OR-SQL-071-d12s1: A DBA at a customer site must empty a large Oracle table during a maintenance window. The table has dependent 
- OR-SQL-071-d12s1: A customer report uses a global temporary table created with ON COMMIT DELETE ROWS, and the rows must disappea
- OR-SQL-071-d12s1: A customer data integration team registers a CSV source as an Oracle external table and needs to query its rec
- OR-SQL-071-d12s1: A developer at a customer site must build a new table from the result of a query without copying constraints o
- OR-SQL-071-d12s1: A DBA at a customer site receives a change request to update the identifier of an existing table while retaini
- OR-SQL-071-d12s2: As a database administrator at a customer site, you are defining constraints for an Oracle table and need one 
- OR-SQL-071-d12s2: A schema designer at a customer site must identify a primary key that combines employee_id and department_id. 
- OR-SQL-071-d12s2: A data architect at a customer site is reviewing a table definition and needs to determine the permitted numbe
- OR-SQL-071-d12s2: A support analyst at a customer site compares a UNIQUE constraint with a PRIMARY KEY on a nullable employee_em
- OR-SQL-071-d12s2: A parent order table at a customer site is referenced by a child order_line table through a foreign key. The d
- OR-SQL-071-d12s2: While creating an EMPLOYEES table at a customer site, a developer proposes four CHECK expressions for the sche
- OR-SQL-071-d12s2: A designer at a customer site defines a DEFERRABLE INITIALLY DEFERRED constraint on a transactional table. Row
- OR-SQL-071-d12s2: An administrator at a customer site disables the foreign-key constraint named FK_EMP on an EMP table. A develo
- OR-SQL-071-d12s2: A customer schema declares a foreign key with ON DELETE SET NULL, and the parent row is removed during the tra
- OR-SQL-071-d12s2: A developer at a customer site creates constraints on a table but omits explicit constraint names. After the t
- OR-SQL-071-d13s1: An application team at a customer site must refresh the definition of an existing view named ev, which exposes
- OR-SQL-071-d13s1: A DBA at a customer site must deploy a view definition before the employees table has been created, because th
- OR-SQL-071-d13s1: A developer at a customer site builds a report on top of a view and needs to know whether rows can be changed 
- OR-SQL-071-d13s1: A view named sales_view at a customer site selects employees whose job is SALES and includes WITH CHECK OPTION
- OR-SQL-071-d13s1: A database administrator at a customer site places WITH READ ONLY on a customer_summary view to prevent users 
- OR-SQL-071-d13s1: A DBA at a customer site removes a reporting view after a dashboard is retired. The view selects columns from 
- OR-SQL-071-d13s1: A developer at a customer site must expose a filtered customer list for reporting without duplicating rows in 
- OR-SQL-071-d13s1: While creating a restricted view at a customer site, a developer adds WITH CHECK OPTION and names that conditi
- OR-SQL-071-d13s1: A reporting analyst at a customer site writes a query that embeds a subquery inside the FROM clause to sort th
- OR-SQL-071-d14s1: A DBA at a customer site prepares a new schema for an application team. Which grant is a system privilege beca
- OR-SQL-071-d14s1: A developer at a customer site needs Scott to read and modify rows in the employees table. The DBA writes GRAN
- OR-SQL-071-d14s1: In a customer security review, Scott grants SELECT on table t to Mark WITH GRANT OPTION, and Mark then grants 
- OR-SQL-071-d14s1: An administrator at a customer site grants a system privilege to a user WITH ADMIN OPTION, and that user grant
- OR-SQL-071-d14s1: During a database security review at a customer site, an administrator identifies several standard authorities
- OR-SQL-071-d14s1: An application team at a customer site must let another database user retrieve the next value from a sequence 
- OR-SQL-071-d14s1: After a security review at a customer site, an administrator runs GRANT SELECT ANY TABLE TO u for a reporting 
- OR-SQL-071-d14s1: A schema owner at a customer site must delegate access to the employees table without listing every applicable
- OR-SQL-071-d14s1: A support engineer at a customer site is asked to expose one table named t for read-only inspection by all dat
- OR-SQL-071-d14s1: A database administrator at a customer site removes UPDATE authority on table t from user u and confirms the R
- OR-SQL-071-d15s1: As a database developer at a customer site, you need a dictionary view that lists only the tables, views, and 
- OR-SQL-071-d15s1: During schema review, you must retrieve the names, data types, and lengths of columns belonging to tables in y
- OR-SQL-071-d15s1: A support analyst at a customer site checks a sequence definition in USER_SEQUENCES after values have been iss
- OR-SQL-071-d15s1: A schema analyst at a customer site is querying USER_CONSTRAINTS to identify table constraints that enforce re
- OR-SQL-071-d15s1: After a customer review of the constraint metadata available to your user account, you need to determine which
- OR-SQL-071-d15s1: As a database administrator at a customer site, you are reviewing the schema objects owned by your Oracle acco
- OR-SQL-071-d15s1: During a schema review, a developer runs DESCRIBE employees and needs a dictionary query that returns comparab
- OR-SQL-071-d15s1: While compiling objects in your own schema at a customer site, you need to inspect the problems Oracle recorde
- OR-SQL-071-d16s1: An application at a customer site must display the current Oracle database time without applying a time-zone c
- OR-SQL-071-d16s1: A customer reporting query must capture the current instant in a way that preserves the session's time-zone in
- OR-SQL-071-d16s1: An administrator at a customer site checks the active session's time-zone information and needs the numeric of
- OR-SQL-071-d16s1: A developer at a customer site needs the time-zone offset for the named region Asia/Kolkata and must supply it
- OR-SQL-071-d16s1: A stored variable at a customer site contains a TIMESTAMP representing a local event, and the application must
- OR-SQL-071-d16s1: A customer reporting application needs a literal that represents five years and three months. Which interval l
- OR-SQL-071-d16s1: A customer data pipeline must add a fixed duration to the current session timestamp, including two days, six h
- OR-SQL-071-d16s1: An analyst at a customer site needs one numeric component from today's date for a dashboard filter. Which resu
- OR-SQL-071-d16s1: Two database sessions at a customer site use different session time zones. They evaluate CURRENT_TIMESTAMP dur
- OR-SQL-071-d16s1: A legacy customer application stores a DATE and needs to display the same calendar moment in another named tim

## What to hand back

The JSON object, exactly as specified above, with 40 questions in
it. Nothing else except the two short lines of self-check at the end.
