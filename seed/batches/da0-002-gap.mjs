// Original scenario items for eight CompTIA Data+ lessons, written from the
// published lesson content in seed/courses/da0-002.json. No item reproduces a
// live exam question. Shape: prompt, options[4], correct (0-3), difficulty 2-3,
// explanation, optionReasons[4] ("Correct:"/"Wrong:" prefixes are stripped at
// seed time), source (lesson doc_url verbatim).
export const BATCH = {
  "d2s4": [
    {
      "prompt": "A hospital analytics team preparing a clinical research dataset must confirm that the patient identifier in the encounters table resolves to the patient master records before joining the tables. Which profiling category should the analyst run?",
      "options": [
        "Data content",
        "Data relationship",
        "Data structure",
        "Data observability"
      ],
      "correct": 2,
      "difficulty": 2,
      "explanation": "Relationship discovery validates primary and foreign keys, including whether child keys resolve into parent keys, before the tables are joined.",
      "optionReasons": [
        "Wrong: content discovery measures statistics and patterns such as min, max and distributions.",
        "Wrong: structure discovery focuses on schema, types and key candidates.",
        "Correct: relationship discovery validates foreign keys and inclusion relationships.",
        "Wrong: observability monitors runtime data quality pillars."
      ],
      "source": "https://www.comptia.org/certifications/data"
    },
    {
      "prompt": "A bank data team must verify that a customer identifier column is unique before it is used as a key in a new analytical table. How should profiling verify uniqueness?",
      "options": [
        "Check for NULL values only",
        "Compare the count of distinct values to the total row count",
        "Compute the mean and median of the column",
        "Run a z-score outlier test"
      ],
      "correct": 1,
      "difficulty": 3,
      "explanation": "A key column is unique when the count of distinct values equals the total row count and null values are excluded.",
      "optionReasons": [
        "Wrong: checking nulls alone does not prove uniqueness.",
        "Correct: comparing the distinct count to the total row count verifies uniqueness.",
        "Wrong: mean and median describe the distribution, not identity.",
        "Wrong: a z-score detects outliers rather than duplicate keys."
      ],
      "source": "https://www.comptia.org/certifications/data"
    },
    {
      "prompt": "A payments data team is merging a new transactions table into the warehouse and must verify that transaction customer keys exist in the customer dimension, even though no foreign key was declared. Which profiling category applies?",
      "options": [
        "Data content",
        "Data relationship",
        "Data structure",
        "Data observability"
      ],
      "correct": 2,
      "difficulty": 2,
      "explanation": "Relationship discovery covers primary keys, foreign keys and inclusion dependencies, and answers whether child values exist in parent keys.",
      "optionReasons": [
        "Wrong: content discovery measures statistics and patterns such as min, max and distributions.",
        "Wrong: structure discovery focuses on schema, types and key candidates.",
        "Correct: relationship discovery validates foreign keys and inclusion dependencies.",
        "Wrong: observability monitors runtime data quality pillars."
      ],
      "source": "https://www.comptia.org/certifications/data"
    },
    {
      "prompt": "A data scientist reviews an orders profile and sees the mean order value is far above the median, with the 75th percentile below the mean. How should the team characterise the distribution?",
      "options": [
        "Uniform",
        "Normal",
        "Bimodal",
        "Highly right-skewed"
      ],
      "correct": 3,
      "difficulty": 2,
      "explanation": "A long tail of large values pulling the mean above the median means the distribution is right-skewed, so the median is more representative.",
      "optionReasons": [
        "Wrong: a uniform distribution has constant values throughout.",
        "Wrong: a normal distribution is symmetric around the mean.",
        "Wrong: a bimodal distribution has two separate peaks.",
        "Correct: the mean being above the median with a long tail indicates a right-skewed distribution."
      ],
      "source": "https://www.comptia.org/certifications/data"
    },
    {
      "prompt": "A financial data platform marks a nightly revenue total check as Severity Error. What should the pipeline do when the check fails?",
      "options": [
        "Block the pipeline from promoting the data",
        "Quarantine the rows and continue",
        "Re-run the check after fixing the source",
        "Log the failure as Info"
      ],
      "correct": 0,
      "difficulty": 3,
      "explanation": "An Error severity blocks the pipeline from promoting data; a Warning alerts and an Info logs the issue.",
      "optionReasons": [
        "Correct: an Error severity blocks the pipeline from promoting the data.",
        "Wrong: quarantining rows and continuing does not enforce an error block.",
        "Wrong: re-running the check after a source fix is a later remediation step, not the immediate action for an error.",
        "Wrong: logging as Info would not enforce an error condition."
      ],
      "source": "https://www.comptia.org/certifications/data"
    },
    {
      "prompt": "A fulfilment team validates order records where the ship date must not precede the order date. Which quality dimension does this cross-field check assess?",
      "options": [
        "Accuracy",
        "Consistency",
        "Completeness",
        "Validity"
      ],
      "correct": 1,
      "difficulty": 2,
      "explanation": "Cross-field checks such as ship_date >= order_date verify consistency between related fields.",
      "optionReasons": [
        "Wrong: accuracy compares values against a ground truth.",
        "Correct: consistency checks that related fields do not contradict each other.",
        "Wrong: completeness measures missing values.",
        "Wrong: validity checks that values conform to format or range rules."
      ],
      "source": "https://www.comptia.org/certifications/data"
    },
    {
      "prompt": "A data quality team has quarantined suspect rows and applied fixes to the source data. Which step of the remediation loop comes next?",
      "options": [
        "Detect",
        "Triage",
        "Quarantine",
        "Correct"
      ],
      "correct": 2,
      "difficulty": 2,
      "explanation": "The data quality remediation loop runs Detect, Triage, Quarantine, Correct, Re-validate and Monitor in order.",
      "optionReasons": [
        "Wrong: Detect is the first step of the loop, not the step after quarantine.",
        "Wrong: Triage comes before quarantine.",
        "Correct: after quarantining suspect rows, the next step is to correct the data.",
        "Wrong: Correct is the step that follows quarantine, not the current one."
      ],
      "source": "https://www.comptia.org/certifications/data"
    },
    {
      "prompt": "A data quality team has corrected bad data at the source and must confirm the corrected records pass validation before closing the incident. Which remediation loop step follows the Correct phase?",
      "options": [
        "Detect",
        "Triage",
        "Quarantine",
        "Re-validate"
      ],
      "correct": 3,
      "difficulty": 2,
      "explanation": "After the Correct phase, the remediation loop moves to Re-validate before moving on to Monitor.",
      "optionReasons": [
        "Wrong: Detect opens the loop and is not the step after correcting.",
        "Wrong: Triage comes earlier in the loop.",
        "Wrong: Quarantine comes before Correct in the loop.",
        "Correct: Re-validate re-runs checks on corrected data before the issue is closed."
      ],
      "source": "https://www.comptia.org/certifications/data"
    }
  ],
  "d4s3": [
    {
      "prompt": "A global analytics team needs governed self-service BI with certified datasets and row-level security. Which tool category is the best fit?",
      "options": [
        "BI platforms for enterprise",
        "Spreadsheet",
        "Presentation software",
        "Specialized visualisation tool"
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "Enterprise BI platforms such as Tableau, Power BI and Looker are designed for governed self-service, dashboards and reporting with security controls.",
      "optionReasons": [
        "Correct: enterprise BI platforms support governed self-service with certified datasets and row-level security.",
        "Wrong: a spreadsheet is for ad-hoc analysis and quick charts, not governed enterprise self-service.",
        "Wrong: presentation software creates slides and decks, not governed BI.",
        "Wrong: a specialised visualisation tool such as Gephi focuses on a domain such as networks or geospatial data."
      ],
      "source": "https://www.comptia.org/certifications/data"
    },
    {
      "prompt": "A chart uses hover-only tooltips to convey values. How must the tooltip be made accessible?",
      "options": [
        "Hover only is acceptable",
        "Provide keyboard access such as focus plus Enter",
        "Use audio only",
        "Disable tooltips"
      ],
      "correct": 1,
      "difficulty": 2,
      "explanation": "Tooltips must be keyboard accessible via focus plus Enter rather than relying on hover alone.",
      "optionReasons": [
        "Wrong: hover-only information is not available to keyboard-only users.",
        "Correct: tooltips should be keyboard accessible through focus and Enter.",
        "Wrong: audio-only presentation removes visual context for sighted users.",
        "Wrong: disabling tooltips removes data insight entirely."
      ],
      "source": "https://www.comptia.org/certifications/data"
    },
    {
      "prompt": "Under WCAG 2.1 AA, what is the required contrast ratio for graphical objects such as chart lines and focus indicators?",
      "options": [
        "4.5:1",
        "7:1",
        "3:1",
        "1:1"
      ],
      "correct": 2,
      "difficulty": 3,
      "explanation": "WCAG 2.1 AA requires 4.5:1 for text and 3:1 for graphical objects and UI components such as chart lines and focus indicators.",
      "optionReasons": [
        "Wrong: 4.5:1 is the requirement for normal text, not graphics.",
        "Wrong: 7:1 is a higher contrast level, not the AA baseline.",
        "Correct: 3:1 is the required contrast for graphical objects under WCAG 2.1 AA.",
        "Wrong: 1:1 is no contrast at all and would fail accessibility."
      ],
      "source": "https://www.comptia.org/certifications/data"
    },
    {
      "prompt": "A team must verify how charts appear to people with colour vision deficiency. Which manual testing technique is used?",
      "options": [
        "Screen reader check",
        "Zoom check",
        "Keyboard navigation check",
        "Colour vision simulation"
      ],
      "correct": 3,
      "difficulty": 2,
      "explanation": "Manual testing includes a colour vision simulation, such as using Chrome DevTools to emulate vision deficiencies.",
      "optionReasons": [
        "Wrong: a screen reader check covers speech output, not colour perception.",
        "Wrong: a zoom check verifies reflow at larger sizes.",
        "Wrong: a keyboard navigation check verifies operability.",
        "Correct: colour vision simulation verifies charts for deficient users."
      ],
      "source": "https://www.comptia.org/certifications/data"
    },
    {
      "prompt": "A dashboard auto-refreshes every 30 seconds with new data and must remain accessible. What should the design provide?",
      "options": [
        "A pause control or static alternative",
        "Disable all motion",
        "Switch to audio",
        "Disable the dashboard"
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "Auto-updating content should be pauseable or have a static alternative so users who cannot process motion can still access the information.",
      "optionReasons": [
        "Correct: a pause control or static alternative satisfies the timing and motion guidance.",
        "Wrong: disabling motion removes the live data update entirely.",
        "Wrong: switching to audio removes visual data for sighted users.",
        "Wrong: disabling the dashboard removes content rather than making it accessible."
      ],
      "source": "https://www.comptia.org/certifications/data"
    },
    {
      "prompt": "Inclusive design starts before development begins. What does the lesson say inclusive design requires first?",
      "options": [
        "Retrofitting accessibility after build",
        "Involving diverse personas in research",
        "Relying on automated testing alone",
        "Buying the most accessible tool"
      ],
      "correct": 1,
      "difficulty": 3,
      "explanation": "Inclusive design is a process that starts with diverse personas, accessibility requirements and design system inputs from the beginning.",
      "optionReasons": [
        "Wrong: retrofitting after build is not inclusive design.",
        "Correct: inclusive design involves diverse personas, including users with disabilities, in research.",
        "Wrong: relying on automated testing alone does not cover all needs.",
        "Wrong: buying an accessible tool does not address design process."
      ],
      "source": "https://www.comptia.org/certifications/data"
    },
    {
      "prompt": "A development team runs accessibility checks at the component level inside Storybook. Which tool is described as supporting component-level accessibility testing?",
      "options": [
        "Lighthouse",
        "Pa11y",
        "Storybook",
        "axe-core"
      ],
      "correct": 2,
      "difficulty": 2,
      "explanation": "Storybook supports component-level accessibility testing, while axe-core is used for CI integration and Lighthouse for full-page audits.",
      "optionReasons": [
        "Wrong: Lighthouse runs full-page accessibility audits.",
        "Wrong: Pa11y runs command-line WCAG testing.",
        "Correct: Storybook provides component-level accessibility testing.",
        "Wrong: axe-core focuses on automated scanning and CI integration."
      ],
      "source": "https://www.comptia.org/certifications/data"
    },
    {
      "prompt": "A development team integrates axe-core into a CI pipeline such as GitHub Actions for automated accessibility scanning. Which tool is described as supporting this?",
      "options": [
        "Lighthouse",
        "Pa11y",
        "Storybook",
        "axe-core"
      ],
      "correct": 3,
      "difficulty": 2,
      "explanation": "axe-core is designed for CI integration, complementing Lighthouse audits and Storybook component tests.",
      "optionReasons": [
        "Wrong: Lighthouse runs automated accessibility audits but is not described as the CI axe integration.",
        "Wrong: Pa11y runs command-line WCAG testing.",
        "Wrong: Storybook supports component-level tests, not the axe CI integration.",
        "Correct: axe-core provides the CI integration for automated accessibility scanning."
      ],
      "source": "https://www.comptia.org/certifications/data"
    }
  ],
  "d5s1": [
    {
      "prompt": "A data governance programme at its earliest stage is characterised by ad-hoc processes and no formal policies. Which maturity level is this?",
      "options": [
        "Initial",
        "Managed",
        "Defined",
        "Quantitatively Managed"
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "Maturity level 1 is Initial, described as ad-hoc and reactive with no policies.",
      "optionReasons": [
        "Correct: the Initial maturity level is characterised by ad-hoc, reactive processes and no policies.",
        "Wrong: Managed adds basic policies and assigned stewards.",
        "Wrong: Defined adds standardised processes, automation and a catalog.",
        "Wrong: Quantitatively Managed adds KPI-driven management."
      ],
      "source": "https://www.comptia.org/certifications/data"
    },
    {
      "prompt": "A data steward maintains the business glossary, resolves data quality issues and manages master data survivorship rules. Which role does this describe?",
      "options": [
        "Data owner",
        "Data steward",
        "Data custodian",
        "Data consumer"
      ],
      "correct": 1,
      "difficulty": 3,
      "explanation": "The data steward operates at the subject-area level, handling quality rules, definitions and MDM survivorship.",
      "optionReasons": [
        "Wrong: the data owner is accountable for policy decisions and budget at the domain level.",
        "Correct: the data steward is accountable for the subject area's quality rules, glossary and survivorship.",
        "Wrong: the data custodian is the technical owner handling implementation and security.",
        "Wrong: the data consumer provides feedback and requirements from the business side."
      ],
      "source": "https://www.comptia.org/certifications/data"
    },
    {
      "prompt": "A company assigns sensitivity labels such as Public, Internal, Confidential and Restricted to data. Which policy type is this?",
      "options": [
        "Data access",
        "Data retention",
        "Data classification",
        "Data quality"
      ],
      "correct": 2,
      "difficulty": 2,
      "explanation": "Data classification is the policy type that assigns sensitivity labels and handling rules.",
      "optionReasons": [
        "Wrong: data access policies define who can access what.",
        "Wrong: data retention policies define how long data is kept and how it is disposed.",
        "Correct: data classification sets sensitivity labels and matching handling rules.",
        "Wrong: data quality policies set standards and thresholds for data."
      ],
      "source": "https://www.comptia.org/certifications/data"
    },
    {
      "prompt": "A data governance team must pick the final step in the lifecycle of a published data policy before it can be retired or revised.",
      "options": [
        "Draft",
        "Approve",
        "Publish",
        "Review"
      ],
      "correct": 3,
      "difficulty": 2,
      "explanation": "The policy lifecycle runs draft, approve, publish, communicate, enforce, monitor and finishes with a review step.",
      "optionReasons": [
        "Wrong: draft is the first step of the lifecycle.",
        "Wrong: approve is a later step than publish.",
        "Wrong: publish makes the policy available but is not the final step.",
        "Correct: the final policy lifecycle step is Review, which is annual or trigger-based."
      ],
      "source": "https://www.comptia.org/certifications/data"
    },
    {
      "prompt": "A company must preserve records subject to a legal hold even after the normal retention period expires. What does the legal hold process require the team to do?",
      "options": [
        "Suspend deletion during the legal hold",
        "Delete the records after the retention period",
        "Archive the records to cold storage",
        "Encrypt the records for storage"
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "A legal hold suspends deletion so records under litigation are preserved until the hold is released.",
      "optionReasons": [
        "Correct: a legal hold immediately suspends deletion while preservation is required.",
        "Wrong: deleting after retention defeats the purpose of a hold.",
        "Wrong: archiving is a normal retention action, not a hold response.",
        "Wrong: encryption is a security control, not a hold process."
      ],
      "source": "https://www.comptia.org/certifications/data"
    },
    {
      "prompt": "A company must decide how long customer personally identifiable information is retained before disposal, based on the relationship and legal requirements. Which retention schedule category does this fall under?",
      "options": [
        "Financial records",
        "Customer PII",
        "Analytics data",
        "Audit logs"
      ],
      "correct": 1,
      "difficulty": 3,
      "explanation": "Customer PII retention is tied to the duration of the relationship plus legal requirements, with disposal by anonymisation or deletion.",
      "optionReasons": [
        "Wrong: financial records have their own retention period of 7-10 years.",
        "Correct: customer PII retention is based on relationship length plus legal hold needs.",
        "Wrong: analytics data has a shorter retention of 2-3 years.",
        "Wrong: audit logs have a compliance retention of 1-3 years."
      ],
      "source": "https://www.comptia.org/certifications/data"
    },
    {
      "prompt": "A data access governance workflow includes catalog browse, request, owner approval and provisioning. Which step sits between the request and provisioning?",
      "options": [
        "Catalog browse",
        "Request",
        "Owner approval",
        "Provisioning"
      ],
      "correct": 2,
      "difficulty": 2,
      "explanation": "The self-service access workflow runs catalog browse, request, owner approval, provisioning and then quarterly recertification.",
      "optionReasons": [
        "Wrong: catalog browse is the first step before a request exists.",
        "Wrong: request initiates the workflow from the browse step.",
        "Correct: owner approval is the step that follows the request in the workflow.",
        "Wrong: provisioning happens after approval, not before."
      ],
      "source": "https://www.comptia.org/certifications/data"
    },
    {
      "prompt": "A company must decide how long it may share data with external parties and under what terms. Which policy type covers this activity?",
      "options": [
        "Data access",
        "Data retention",
        "Data classification",
        "Data sharing"
      ],
      "correct": 3,
      "difficulty": 2,
      "explanation": "Data sharing policies cover internal and external sharing agreements such as data use agreements and non-disclosure terms.",
      "optionReasons": [
        "Wrong: data access policies cover who may access data, not external sharing.",
        "Wrong: data retention policies cover how long data is kept.",
        "Wrong: data classification covers sensitivity labels.",
        "Correct: data sharing policies govern what may be shared, for what purpose and for how long."
      ],
      "source": "https://www.comptia.org/certifications/data"
    }
  ],
  "d1s1": [
    {
      "prompt": "A streaming clickstream pipeline writes events whose schema changes every month, and an analytics team later runs SQL aggregation queries over the same data. Which file format should the streaming layer write?",
      "options": [
        "Avro",
        "CSV",
        "JSON",
        "Parquet"
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "Avro is row-oriented, splittable and carries a schema, so it supports schema evolution for streaming events; the analytics layer then favours Parquet's columnar layout.",
      "optionReasons": [
        "Correct: Avro is row-oriented, splittable and schema-aware, making it suited to evolving streaming events.",
        "Wrong: CSV carries no schema and is intended for interchange rather than evolving event streams.",
        "Wrong: JSON documents are row-oriented but not splittable, so they are not the streaming choice here.",
        "Wrong: Parquet is columnar and favoured for analytics, not for the streaming sink with evolving schemas."
      ],
      "source": "https://www.comptia.org/certifications/data"
    },
    {
      "prompt": "A star schema contains a large fact table and analysts frequently filter on a low-cardinality column such as account status. Which index type is most effective?",
      "options": [
        "B-Tree",
        "Bitmap",
        "Inverted",
        "Hash"
      ],
      "correct": 1,
      "difficulty": 3,
      "explanation": "Bitmap indexes use bit vectors and are suited to low-cardinality columns in analytical workloads.",
      "optionReasons": [
        "Wrong: a B-Tree is a general purpose index, not specialised for low-cardinality analytics filters.",
        "Correct: bitmap indexes are designed for low-cardinality columns in OLAP workloads.",
        "Wrong: an inverted index is built for full-text search.",
        "Wrong: a hash index supports equality point lookups, not analytical filtering."
      ],
      "source": "https://www.comptia.org/certifications/data"
    },
    {
      "prompt": "An analytics team stores quarterly reporting snapshots that business users access only a few times per quarter. Which storage tier is appropriate?",
      "options": [
        "Hot",
        "Warm",
        "Cold",
        "Frozen/Archive"
      ],
      "correct": 2,
      "difficulty": 2,
      "explanation": "The Cold tier uses HDD or object storage with low cost and is suited to infrequent access such as quarterly reporting.",
      "optionReasons": [
        "Wrong: the Hot tier is for active OLTP and current analytics.",
        "Wrong: the Warm tier suits recent history with frequent reporting.",
        "Correct: the Cold tier is intended for archival and infrequent access.",
        "Wrong: the Frozen/Archive tier is for longest retention such as tape or legal hold."
      ],
      "source": "https://www.comptia.org/certifications/data"
    },
    {
      "prompt": "A financial services firm must keep transaction records available for legal hold over an extended period while minimising storage cost. Which storage tier is intended for long-term retention and legal hold?",
      "options": [
        "Hot",
        "Warm",
        "Cold",
        "Frozen/Archive"
      ],
      "correct": 3,
      "difficulty": 2,
      "explanation": "The Frozen/Archive tier, using tape, Glacier or Coldline, is the lowest cost option for long-term retention and legal hold.",
      "optionReasons": [
        "Wrong: the Hot tier is for active data.",
        "Wrong: the Warm tier is for recent history with frequent reporting.",
        "Wrong: the Cold tier is for archival but not the lowest cost legal-hold tier.",
        "Correct: the Frozen/Archive tier is intended for long-term retention and legal hold."
      ],
      "source": "https://www.comptia.org/certifications/data"
    },
    {
      "prompt": "A data engineer explains why a query against a large columnar dataset can skip reading entire row groups. Which mechanism enables this?",
      "options": [
        "Zone maps (min/max metadata)",
        "Bloom filters",
        "Inverted index",
        "Hash index"
      ],
      "correct": 0,
      "difficulty": 3,
      "explanation": "Zone maps store per-block min/max values so a query engine can skip row groups that cannot satisfy the predicate.",
      "optionReasons": [
        "Correct: zone maps with min/max metadata allow data skipping.",
        "Wrong: bloom filters avoid unnecessary reads but do not skip row groups.",
        "Wrong: an inverted index supports full-text search.",
        "Wrong: a hash index supports point lookups."
      ],
      "source": "https://www.comptia.org/certifications/data"
    },
    {
      "prompt": "A data team uses bucketing to improve join performance between two large tables. How is bucketing defined?",
      "options": [
        "Hash of the full row content",
        "Hash of the join key into a fixed number of buckets",
        "First column value of each row",
        "Random row number"
      ],
      "correct": 1,
      "difficulty": 2,
      "explanation": "Bucketing hashes the join key into a fixed number of buckets so related rows are co-located for efficient joins.",
      "optionReasons": [
        "Wrong: hashing the full row content does not create key-based buckets.",
        "Correct: bucketing hashes the join key into fixed buckets.",
        "Wrong: using the first column ignores the key distribution.",
        "Wrong: a random row number does not support key-based joins."
      ],
      "source": "https://www.comptia.org/certifications/data"
    },
    {
      "prompt": "A data analyst must choose storage for an ad-hoc SQL analytics workload over semi-structured data that needs predicate pushdown. Which storage approach is recommended?",
      "options": [
        "Row-oriented formats such as JSON",
        "CSV",
        "Columnar formats such as Parquet",
        "Flat files with no schema"
      ],
      "correct": 2,
      "difficulty": 2,
      "explanation": "Columnar formats such as Parquet support predicate pushdown and compression, making them the default for analytics.",
      "optionReasons": [
        "Wrong: row-oriented formats are suited to streaming and interchange, not analytics pushdown.",
        "Wrong: CSV has no compression or column-level benefits.",
        "Correct: columnar formats such as Parquet deliver predicate pushdown for analytics.",
        "Wrong: schemaless flat files cannot support columnar optimisation."
      ],
      "source": "https://www.comptia.org/certifications/data"
    },
    {
      "prompt": "A compliance archive of historical records must be retained for years with the lowest possible storage cost and eventual retrieval. Which storage tier is intended for long-term retention?",
      "options": [
        "Hot",
        "Warm",
        "Cold",
        "Frozen/Archive"
      ],
      "correct": 3,
      "difficulty": 2,
      "explanation": "The Frozen/Archive tier is intended for long-term retention with the lowest cost and delayed retrieval.",
      "optionReasons": [
        "Wrong: the Hot tier is for active data.",
        "Wrong: the Warm tier is for recent history.",
        "Wrong: the Cold tier is cheaper than Hot but not the archive tier.",
        "Correct: the Frozen/Archive tier is intended for long-term retention."
      ],
      "source": "https://www.comptia.org/certifications/data"
    }
  ],
  "d1s2": [
    {
      "prompt": "A data catalog entry for a dataset includes the business definition, data owner and sensitivity classification. Which metadata category does this fall under?",
      "options": [
        "Technical",
        "Business",
        "Operational",
        "Lineage"
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "Business metadata covers definitions, owners, stewards, sensitivity, retention and glossary terms.",
      "optionReasons": [
        "Correct: business metadata includes definitions, owners, sensitivity and retention.",
        "Wrong: technical metadata covers schema, types and partitions.",
        "Wrong: operational metadata covers run times and row counts.",
        "Wrong: lineage describes data flow rather than definitions and ownership."
      ],
      "source": "https://www.comptia.org/certifications/data"
    },
    {
      "prompt": "A data steward reviews duplicate customer records from the CRM and ERP systems and resolves them before loading a golden record. Which stewardship activity is being performed?",
      "options": [
        "Data profiling",
        "Steward review and merge",
        "Data ingestion",
        "Storage management"
      ],
      "correct": 1,
      "difficulty": 3,
      "explanation": "Stewardship includes human review of matches, merges and exceptions when building master data.",
      "optionReasons": [
        "Wrong: profiling is a discovery activity, not the merge decision.",
        "Correct: steward review and merge is the stewardship activity for resolving duplicates.",
        "Wrong: ingestion is the collection and loading process.",
        "Wrong: storage management handles persistence and backup."
      ],
      "source": "https://www.comptia.org/certifications/data"
    },
    {
      "prompt": "An MDM programme uses a hub-and-spokes model where a central hub holds the golden record and spoke systems keep their own copies. Which MDM style is this?",
      "options": [
        "Consolidation",
        "Registry",
        "Coexistence",
        "Transactional"
      ],
      "correct": 2,
      "difficulty": 2,
      "explanation": "Coexistence is the MDM style where a hub holds the golden record and spokes keep their own copies.",
      "optionReasons": [
        "Wrong: consolidation builds a single golden record in a hub only.",
        "Wrong: a registry keeps an index only rather than spoke copies.",
        "Correct: coexistence uses a hub plus spokes with the hub holding the golden record.",
        "Wrong: transactional MDM authorises through a hub rather than mirroring spokes."
      ],
      "source": "https://www.comptia.org/certifications/data"
    },
    {
      "prompt": "A company must enforce a retention policy, tier data to cold storage and perform secure deletion when a data category's retention period ends. Which lifecycle stage covers this?",
      "options": [
        "Create / Collect",
        "Store / Maintain",
        "Use / Share",
        "Archive / Destroy"
      ],
      "correct": 3,
      "difficulty": 2,
      "explanation": "The Archive / Destroy stage covers retention policy enforcement, tiering to cold storage and secure deletion.",
      "optionReasons": [
        "Wrong: Create / Collect covers acquisition and ingestion.",
        "Wrong: Store / Maintain covers persistence and backup.",
        "Wrong: Use / Share covers query and reporting.",
        "Correct: Archive / Destroy covers retention, tiering and secure deletion."
      ],
      "source": "https://www.comptia.org/certifications/data"
    },
    {
      "prompt": "An analyst asks how to describe periods when the data is unavailable, stale or incorrect. Which lifecycle concept answers this?",
      "options": [
        "Data downtime",
        "Data provenance",
        "Data freshness SLA",
        "Metadata catalog"
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "Data downtime describes periods when data is unavailable, stale or wrong, complementing freshness and quality monitoring.",
      "optionReasons": [
        "Correct: data downtime covers periods when data is unavailable, stale or wrong.",
        "Wrong: data provenance tracks origin and custody.",
        "Wrong: a freshness SLA measures timeliness, not downtime.",
        "Wrong: a metadata catalog stores definitions and technical metadata."
      ],
      "source": "https://www.comptia.org/certifications/data"
    },
    {
      "prompt": "A data engineer changes a column in a staging table and must assess downstream impact on dashboards. Which lineage capability answers this?",
      "options": [
        "Root cause",
        "Impact analysis",
        "Physical lineage",
        "Logical lineage"
      ],
      "correct": 1,
      "difficulty": 3,
      "explanation": "Impact analysis maps downstream effects of a schema change, while root cause traces upstream sources of issues.",
      "optionReasons": [
        "Wrong: root cause traces upstream sources, not downstream effects.",
        "Correct: impact analysis answers which downstream artefacts are affected by a change.",
        "Wrong: physical lineage tracks table-to-column transformations.",
        "Wrong: logical lineage maps business concepts to source systems."
      ],
      "source": "https://www.comptia.org/certifications/data"
    },
    {
      "prompt": "A technical metadata description of a dataset includes its schema, data types and partitions. Which metadata category is this?",
      "options": [
        "Business",
        "Technical",
        "Operational",
        "Steward"
      ],
      "correct": 2,
      "difficulty": 2,
      "explanation": "Technical metadata covers schema, data types, partitions, indexes, lineage and statistics.",
      "optionReasons": [
        "Wrong: business metadata covers definitions and ownership.",
        "Correct: technical metadata covers schema, types and partitions.",
        "Wrong: operational metadata covers run times and row counts.",
        "Wrong: the steward role is a people/process role, not a metadata type."
      ],
      "source": "https://www.comptia.org/certifications/data"
    },
    {
      "prompt": "A data governance officer must pick the storage and disposal approach for records past their retention period. Which lifecycle stage governs retention and disposal policy?",
      "options": [
        "Create / Collect",
        "Store / Maintain",
        "Use / Share",
        "Archive / Destroy"
      ],
      "correct": 3,
      "difficulty": 2,
      "explanation": "Retention and disposal policy is handled in the Archive / Destroy stage of the data lifecycle.",
      "optionReasons": [
        "Wrong: Create / Collect covers acquisition.",
        "Wrong: Store / Maintain covers persistence and backup.",
        "Wrong: Use / Share covers query and reporting.",
        "Correct: Archive / Destroy governs retention and disposal."
      ],
      "source": "https://www.comptia.org/certifications/data"
    }
  ],
  "d2s1": [
    {
      "prompt": "A company wants to understand why customers churn and interviews 20 former customers in depth. How should this data collection method be classified?",
      "options": [
        "Primary",
        "Secondary",
        "Purchased",
        "Open"
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "Interviews with former customers are primary data because the organisation collected the responses firsthand for its research purpose.",
      "optionReasons": [
        "Correct: firsthand interviews count as primary data.",
        "Wrong: secondary data already exists and was collected by others.",
        "Wrong: purchased data comes from a third party licence.",
        "Wrong: open data is publicly available datasets."
      ],
      "source": "https://www.comptia.org/certifications/data"
    },
    {
      "prompt": "A researcher uses quota sampling, but interviewers choose which participants to approach within each quota. What is the main limitation?",
      "options": [
        "Quota sampling removes all bias",
        "Interviewer selection within quotas introduces bias",
        "Sample size alone determines validity",
        "Only the mode of the data matters"
      ],
      "correct": 1,
      "difficulty": 3,
      "explanation": "When interviewers pick whom to approach within quotas, selection bias can affect the sample.",
      "optionReasons": [
        "Wrong: quota sampling is a probability technique when applied correctly.",
        "Correct: interviewers choosing within quotas can introduce selection bias.",
        "Wrong: sample size alone does not remove selection bias.",
        "Wrong: the mode is a descriptive statistic, not a bias check."
      ],
      "source": "https://www.comptia.org/certifications/data"
    },
    {
      "prompt": "A data engineer needs to capture every insert, update and delete from a transactional database in near real time for replication and reporting. Which acquisition pattern fits?",
      "options": [
        "Streaming",
        "Micro-batch",
        "Change Data Capture",
        "Batch"
      ],
      "correct": 2,
      "difficulty": 2,
      "explanation": "Change Data Capture captures database inserts, updates and deletes with low latency for real-time sync.",
      "optionReasons": [
        "Wrong: streaming suits continuous event flows, not database mutations specifically.",
        "Wrong: micro-batch uses frequent small batches, not single-record capture.",
        "Correct: Change Data Capture fits database-level insert, update and delete capture.",
        "Wrong: batch extracts on a schedule rather than near real time."
      ],
      "source": "https://www.comptia.org/certifications/data"
    },
    {
      "prompt": "A researcher divides a population into homogeneous subgroups and then draws random samples from each subgroup. Which sampling technique is this?",
      "options": [
        "Simple random",
        "Systematic",
        "Cluster",
        "Stratified"
      ],
      "correct": 3,
      "difficulty": 2,
      "explanation": "Stratified sampling divides the population into homogeneous subgroups and samples within each.",
      "optionReasons": [
        "Wrong: simple random sampling picks any subset without strata.",
        "Wrong: systematic sampling uses an ordered interval method.",
        "Wrong: cluster sampling groups naturally and samples whole clusters.",
        "Correct: stratified sampling samples from homogeneous subgroups."
      ],
      "source": "https://www.comptia.org/certifications/data"
    },
    {
      "prompt": "A mobile app passively records screen views, clicks and session duration while users interact. How should this data collection method be classified?",
      "options": [
        "Behavioral analytics / observational data",
        "Survey",
        "Experiment",
        "Purchased data"
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "Passive event capture of behaviour is observational or behavioural data rather than survey or experimental data.",
      "optionReasons": [
        "Correct: passive behavioural event collection is observational data.",
        "Wrong: surveys collect stated responses, not observed behaviour.",
        "Wrong: experiments involve assigned treatments.",
        "Wrong: purchased data comes from licenced third parties."
      ],
      "source": "https://www.comptia.org/certifications/data"
    },
    {
      "prompt": "Before scraping a public website for market research, what is the most important legal or ethical factor to check?",
      "options": [
        "Rate limits",
        "Terms of service and robots.txt compliance",
        "Image resolution",
        "Cookie consent only"
      ],
      "correct": 1,
      "difficulty": 3,
      "explanation": "Web scraping must respect terms of service, robots.txt and privacy rules such as GDPR.",
      "optionReasons": [
        "Wrong: rate limits are a technical constraint, not the primary legal factor.",
        "Correct: terms of service and robots.txt compliance are key legal and ethical checks.",
        "Wrong: image resolution is a design concern.",
        "Wrong: cookie consent is one privacy consideration, not the whole legal check."
      ],
      "source": "https://www.comptia.org/certifications/data"
    },
    {
      "prompt": "A payment pipeline sends real-time notifications from a processor via webhook when a transaction completes. Which acquisition pattern is this?",
      "options": [
        "Batch",
        "Streaming",
        "Polling / Webhooks",
        "Change Data Capture"
      ],
      "correct": 2,
      "difficulty": 2,
      "explanation": "Webhooks push data on event completion, which is an event-driven acquisition pattern.",
      "optionReasons": [
        "Wrong: batch extracts on a schedule.",
        "Wrong: streaming suits continuous event flows.",
        "Correct: polling and webhooks cover event-driven or scheduled pulls.",
        "Wrong: CDC captures database mutations."
      ],
      "source": "https://www.comptia.org/certifications/data"
    },
    {
      "prompt": "A convenience sample of 30 users is used to estimate a population mean. Why is inference from this sample limited?",
      "options": [
        "A large sample always permits valid inference",
        "Probability of selection is unknown, so inference is limited",
        "Only cost should drive the choice",
        "The mean cannot be estimated from samples"
      ],
      "correct": 1,
      "difficulty": 3,
      "explanation": "Inference requires probability sampling so that selection probability is known and statistically valid.",
      "optionReasons": [
        "Wrong: inference validity depends on sampling design, not sample size alone.",
        "Correct: convenience sampling gives unknown selection probability, limiting inference.",
        "Wrong: cost is unrelated to statistical inference validity.",
        "Wrong: sample means can be estimated, but inference from convenience samples is limited."
      ],
      "source": "https://www.comptia.org/certifications/data"
    }
  ],
  "d2s2": [
    {
      "prompt": "A data pipeline must clean a price column stored as strings such as '$1,234.56' and '€99.00' before analysis. What is the first step?",
      "options": [
        "Strip currency symbols and parse to numeric",
        "Impute missing values",
        "Apply one-hot encoding",
        "Run outlier detection"
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "Cleaning starts with standardising types, so currency strings must be stripped and parsed to numbers before other steps.",
      "optionReasons": [
        "Correct: stripping symbols and parsing to numeric is the required type cleaning step.",
        "Wrong: imputation handles missing values, not string formats.",
        "Wrong: one-hot encoding handles categoricals, not numeric parsing.",
        "Wrong: outlier detection runs after values are numeric."
      ],
      "source": "https://www.comptia.org/certifications/data"
    },
    {
      "prompt": "Missing income values in a survey dataset depend on the observed income level, so the missingness is not completely random. Which imputation approach is appropriate?",
      "options": [
        "Mean imputation",
        "Model-based imputation (MICE)",
        "Forward fill",
        "Drop rows"
      ],
      "correct": 1,
      "difficulty": 3,
      "explanation": "When missingness depends on observed data (missing at random), model-based imputation such as MICE preserves relationships.",
      "optionReasons": [
        "Wrong: mean imputation reduces variance and distorts distributions.",
        "Correct: model-based imputation such as MICE is appropriate for missing at random.",
        "Wrong: forward fill propagates errors and suits ordered time series.",
        "Wrong: dropping rows loses data when missingness is explainable."
      ],
      "source": "https://www.comptia.org/certifications/data"
    },
    {
      "prompt": "A categorical column for product category has around 500 distinct values and will feed a model; which encoding is most appropriate?",
      "options": [
        "Label encoding",
        "One-hot",
        "Hashing",
        "Embedding"
      ],
      "correct": 2,
      "difficulty": 2,
      "explanation": "Hashing is suited to very high cardinality categoricals while controlling dimensionality.",
      "optionReasons": [
        "Wrong: label encoding is only for ordinal categories.",
        "Wrong: one-hot is for low cardinality columns.",
        "Correct: hashing is appropriate for very high cardinality categoricals such as 500 categories.",
        "Wrong: embeddings are for deep learning models over raw features."
      ],
      "source": "https://www.comptia.org/certifications/data"
    },
    {
      "prompt": "A pipeline needs to assign a sequential row number within each customer partition ordered by date. Which window function is used?",
      "options": [
        "Filter",
        "Aggregate",
        "Join",
        "ROW_NUMBER() OVER (PARTITION BY ...)"
      ],
      "correct": 3,
      "difficulty": 2,
      "explanation": "ROW_NUMBER() OVER with PARTITION BY assigns sequential numbers within partitions ordered by the ordering column.",
      "optionReasons": [
        "Wrong: filter subsets rows.",
        "Wrong: aggregate groups and summarises.",
        "Wrong: join combines tables.",
        "Correct: the row-number window function assigns sequential values per partition."
      ],
      "source": "https://www.comptia.org/certifications/data"
    },
    {
      "prompt": "After cleaning, a data team must validate that revenue values are within the acceptable business domain (for example, not negative). Which validation check applies?",
      "options": [
        "Range check",
        "Row count check",
        "Distribution check",
        "Freshness check"
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "Range checks confirm values fall within the domain, such as revenue >= 0.",
      "optionReasons": [
        "Correct: a range check validates values against domain bounds such as revenue >= 0.",
        "Wrong: a row count check compares expected and actual volumes.",
        "Wrong: a distribution check looks at statistical shape or drift.",
        "Wrong: a freshness check compares update timestamps to an SLA."
      ],
      "source": "https://www.comptia.org/certifications/data"
    },
    {
      "prompt": "A categorical column has low cardinality (for example, status with a handful of values) and will be used as a model feature. Which encoding is appropriate?",
      "options": [
        "Label encoding",
        "One-hot",
        "Target encoding",
        "Hashing"
      ],
      "correct": 1,
      "difficulty": 3,
      "explanation": "One-hot encoding is appropriate for low cardinality categoricals that are not ordinal.",
      "optionReasons": [
        "Wrong: label encoding is for ordinal categories only.",
        "Correct: one-hot encoding suits low cardinality categoricals.",
        "Wrong: target encoding risks leakage for high cardinality features.",
        "Wrong: hashing suits very high cardinality columns."
      ],
      "source": "https://www.comptia.org/certifications/data"
    },
    {
      "prompt": "Missingness in a dataset is informative, for instance customers who refused to share income. Which handling strategy preserves that signal?",
      "options": [
        "Mean imputation",
        "Drop rows",
        "Flag + impute",
        "Forward fill"
      ],
      "correct": 2,
      "difficulty": 2,
      "explanation": "Flag + impute preserves the information in missingness when missingness itself is meaningful (missing not at random).",
      "optionReasons": [
        "Wrong: mean imputation reduces variance and ignores the informative missingness.",
        "Wrong: dropping rows loses the informative signal.",
        "Correct: flag + impute preserves the signal in missingness while imputing values.",
        "Wrong: forward fill propagates errors and is for ordered time series."
      ],
      "source": "https://www.comptia.org/certifications/data"
    },
    {
      "prompt": "A data engineer derives a new feature by combining existing columns, such as profit = revenue - cost. Which transformation pattern is this?",
      "options": [
        "Filter",
        "Project",
        "Aggregate",
        "Derive"
      ],
      "correct": 3,
      "difficulty": 2,
      "explanation": "Derive creates a new column from existing columns, such as profit = revenue - cost.",
      "optionReasons": [
        "Wrong: filter subsets rows.",
        "Wrong: project subsets columns.",
        "Wrong: aggregate groups and summarises.",
        "Correct: derive builds a new feature from existing columns."
      ],
      "source": "https://www.comptia.org/certifications/data"
    }
  ],
  "d2s4": [
    {
      "prompt": "A hospital analytics team preparing a clinical research dataset must confirm that the patient identifier in the encounters table resolves to the patient master records before joining the tables. Which profiling category should the analyst run?",
      "options": [
        "Data content",
        "Data relationship",
        "Data structure",
        "Data observability"
      ],
      "correct": 2,
      "difficulty": 2,
      "explanation": "Relationship discovery validates primary and foreign keys, including whether child keys resolve into parent keys, before the tables are joined.",
      "optionReasons": [
        "Wrong: content discovery measures statistics and patterns such as min, max and distributions.",
        "Wrong: structure discovery focuses on schema, types and key candidates.",
        "Correct: relationship discovery validates foreign keys and inclusion relationships.",
        "Wrong: observability monitors runtime data quality pillars."
      ],
      "source": "https://www.comptia.org/certifications/data"
    },
    {
      "prompt": "A bank data team must verify that a customer identifier column is unique before it is used as a key in a new analytical table. How should profiling verify uniqueness?",
      "options": [
        "Check for NULL values only",
        "Compare the count of distinct values to the total row count",
        "Compute the mean and median of the column",
        "Run a z-score outlier test"
      ],
      "correct": 1,
      "difficulty": 3,
      "explanation": "A key column is unique when the count of distinct values equals the total row count and null values are excluded.",
      "optionReasons": [
        "Wrong: checking nulls alone does not prove uniqueness.",
        "Correct: comparing the distinct count to the total row count verifies uniqueness.",
        "Wrong: mean and median describe the distribution, not identity.",
        "Wrong: a z-score detects outliers rather than duplicate keys."
      ],
      "source": "https://www.comptia.org/certifications/data"
    },
    {
      "prompt": "A payments data team is merging a new transactions table into the warehouse and must verify that transaction customer keys exist in the customer dimension, even though no foreign key was declared. Which profiling category applies?",
      "options": [
        "Data content",
        "Data relationship",
        "Data structure",
        "Data observability"
      ],
      "correct": 2,
      "difficulty": 2,
      "explanation": "Relationship discovery covers primary keys, foreign keys and inclusion dependencies, and answers whether child values exist in parent keys.",
      "optionReasons": [
        "Wrong: content discovery measures statistics and patterns such as min, max and distributions.",
        "Wrong: structure discovery focuses on schema, types and key candidates.",
        "Correct: relationship discovery validates foreign keys and inclusion dependencies.",
        "Wrong: observability monitors runtime data quality pillars."
      ],
      "source": "https://www.comptia.org/certifications/data"
    },
    {
      "prompt": "A data scientist reviews an orders profile and sees the mean order value is far above the median, with the 75th percentile below the mean. How should the team characterise the distribution?",
      "options": [
        "Uniform",
        "Normal",
        "Bimodal",
        "Highly right-skewed"
      ],
      "correct": 3,
      "difficulty": 2,
      "explanation": "A long tail of large values pulling the mean above the median means the distribution is right-skewed, so the median is more representative.",
      "optionReasons": [
        "Wrong: a uniform distribution has constant values throughout.",
        "Wrong: a normal distribution is symmetric around the mean.",
        "Wrong: a bimodal distribution has two separate peaks.",
        "Correct: the mean being above the median with a long tail indicates a right-skewed distribution."
      ],
      "source": "https://www.comptia.org/certifications/data"
    },
    {
      "prompt": "A financial data platform marks a nightly revenue total check as Severity Error. What should the pipeline do when the check fails?",
      "options": [
        "Block the pipeline from promoting the data",
        "Quarantine the rows and continue",
        "Re-run the check after fixing the source",
        "Log the failure as Info"
      ],
      "correct": 0,
      "difficulty": 3,
      "explanation": "An Error severity blocks the pipeline from promoting data; a Warning alerts and an Info logs the issue.",
      "optionReasons": [
        "Correct: an Error severity blocks the pipeline from promoting the data.",
        "Wrong: quarantining rows and continuing does not enforce an error block.",
        "Wrong: re-running the check after a source fix is a later remediation step, not the immediate action for an error.",
        "Wrong: logging as Info would not enforce an error condition."
      ],
      "source": "https://www.comptia.org/certifications/data"
    },
    {
      "prompt": "A fulfilment team validates order records where the ship date must not precede the order date. Which quality dimension does this cross-field check assess?",
      "options": [
        "Accuracy",
        "Consistency",
        "Completeness",
        "Validity"
      ],
      "correct": 1,
      "difficulty": 2,
      "explanation": "Cross-field checks such as ship_date >= order_date verify consistency between related fields.",
      "optionReasons": [
        "Wrong: accuracy compares values against a ground truth.",
        "Correct: consistency checks that related fields do not contradict each other.",
        "Wrong: completeness measures missing values.",
        "Wrong: validity checks that values conform to format or range rules."
      ],
      "source": "https://www.comptia.org/certifications/data"
    },
    {
      "prompt": "A data quality team has quarantined suspect rows and applied fixes to the source data. Which step of the remediation loop comes next?",
      "options": [
        "Detect",
        "Triage",
        "Quarantine",
        "Correct"
      ],
      "correct": 2,
      "difficulty": 2,
      "explanation": "The data quality remediation loop runs Detect, Triage, Quarantine, Correct, Re-validate and Monitor in order.",
      "optionReasons": [
        "Wrong: Detect is the first step of the loop, not the step after quarantine.",
        "Wrong: Triage comes before quarantine.",
        "Correct: after quarantining suspect rows, the next step is to correct the data.",
        "Wrong: Correct is the step that follows quarantine, not the current one."
      ],
      "source": "https://www.comptia.org/certifications/data"
    },
    {
      "prompt": "A data quality team has corrected bad data at the source and must confirm the corrected records pass validation before closing the incident. Which remediation loop step follows the Correct phase?",
      "options": [
        "Detect",
        "Triage",
        "Quarantine",
        "Re-validate"
      ],
      "correct": 3,
      "difficulty": 2,
      "explanation": "After the Correct phase, the remediation loop moves to Re-validate before moving on to Monitor.",
      "optionReasons": [
        "Wrong: Detect opens the loop and is not the step after correcting.",
        "Wrong: Triage comes earlier in the loop.",
        "Wrong: Quarantine comes before Correct in the loop.",
        "Correct: Re-validate re-runs checks on corrected data before the issue is closed."
      ],
      "source": "https://www.comptia.org/certifications/data"
    }
  ],
  "d4s2": [
    {
      "prompt": "An executive summary for a quarterly business report should communicate the key finding and recommendation in how many sentences?",
      "options": [
        "One to two sentences",
        "Ten or more sentences",
        "Only the methodology",
        "Only the charts"
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "The Bottom Line Up Front principle calls for the key finding and recommendation in one to two sentences.",
      "optionReasons": [
        "Correct: the BLUF puts the key finding and recommendation in one to two sentences.",
        "Wrong: executives should not read ten or more sentences for the summary.",
        "Wrong: the methodology belongs in the body, not the executive summary.",
        "Wrong: charts supplement the summary but do not replace it."
      ],
      "source": "https://www.comptia.org/certifications/data"
    },
    {
      "prompt": "In the SCQA framework for data storytelling, what does the Answer component contain?",
      "options": [
        "The key question",
        "The recommendation",
        "The context",
        "The conflict"
      ],
      "correct": 1,
      "difficulty": 3,
      "explanation": "In SCQA, the Answer carries the recommendation and follows the pyramid principle of leading with the answer.",
      "optionReasons": [
        "Wrong: the Situation is the undisputed context.",
        "Correct: the Answer is the recommendation, placed before supporting arguments.",
        "Wrong: the Complication is the problem or change.",
        "Wrong: the Question is the key question being answered."
      ],
      "source": "https://www.comptia.org/certifications/data"
    },
    {
      "prompt": "An operations team needs a report with daily transactional detail for frontline staff. Which report type fits?",
      "options": [
        "Tactical",
        "Strategic",
        "Operational",
        "Ad-hoc"
      ],
      "correct": 2,
      "difficulty": 2,
      "explanation": "Operational reports serve frontline and operations audiences with daily or hourly, transactional detail.",
      "optionReasons": [
        "Wrong: tactical reports serve managers with variance and trends.",
        "Wrong: strategic reports serve executives with high-level narrative.",
        "Correct: operational reports provide daily transactional detail for frontline staff.",
        "Wrong: ad-hoc reports are on-demand and exploratory."
      ],
      "source": "https://www.comptia.org/certifications/data"
    },
    {
      "prompt": "In the five-part data story arc, which element carries the resolution along with the recommendation and next steps?",
      "options": [
        "Context",
        "Conflict",
        "Analysis",
        "Resolution"
      ],
      "correct": 3,
      "difficulty": 2,
      "explanation": "The data story arc runs context, conflict, analysis, resolution and call to action, with resolution holding the recommendation and next steps.",
      "optionReasons": [
        "Wrong: context sets the business situation.",
        "Wrong: conflict is the problem or opportunity.",
        "Wrong: analysis covers evidence and findings.",
        "Correct: resolution carries the recommendation and next steps."
      ],
      "source": "https://www.comptia.org/certifications/data"
    },
    {
      "prompt": "An analyst needs to share a sales report with colleagues who will analyse the figures in pivot tables. Which format is best?",
      "options": [
        "Excel",
        "PDF",
        "PowerPoint",
        "HTML"
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "Excel is the tabular format best suited for recipients who will analyse data further in pivot tables.",
      "optionReasons": [
        "Correct: Excel provides the tabular data for pivot table analysis.",
        "Wrong: PDF is fixed-layout and archival.",
        "Wrong: PowerPoint is presentation-ready slides.",
        "Wrong: HTML is interactive but not the tabular pivot-friendly format."
      ],
      "source": "https://www.comptia.org/certifications/data"
    },
    {
      "prompt": "A quarterly business review presentation must address variance and team performance for a manager audience. Which stakeholder audience is this?",
      "options": [
        "Executive",
        "Manager",
        "Analyst",
        "Operational"
      ],
      "correct": 1,
      "difficulty": 3,
      "explanation": "Managers need variance, trends, team performance and actions rather than raw data or complex statistics.",
      "optionReasons": [
        "Wrong: executives need the bottom line and decision impact.",
        "Correct: managers need variance, trends and actions for their teams.",
        "Wrong: analysts need methodology, data quality and code.",
        "Wrong: operational audiences need actionable procedures."
      ],
      "source": "https://www.comptia.org/certifications/data"
    },
    {
      "prompt": "A report includes an appendix with technical details and sensitivity analysis beyond the main body. Which report structure element is this?",
      "options": [
        "Executive summary",
        "Body",
        "Deep dive",
        "Recommendations"
      ],
      "correct": 2,
      "difficulty": 2,
      "explanation": "The body carries methodology, findings and visualisations, while the deep dive appendix holds technical details and sensitivity analysis.",
      "optionReasons": [
        "Wrong: the executive summary is the one-page BLUF portion.",
        "Wrong: the body contains methodology, findings and charts.",
        "Correct: the deep dive appendix holds technical details and sensitivity analysis.",
        "Wrong: recommendations are a separate section of the report."
      ],
      "source": "https://www.comptia.org/certifications/data"
    },
    {
      "prompt": "In a data story, which element includes the call to action with the owner, deadline and success metric?",
      "options": [
        "Context",
        "Conflict",
        "Resolution",
        "Call to action"
      ],
      "correct": 3,
      "difficulty": 2,
      "explanation": "The call to action in the story arc carries the owner, deadline and success metric for recommendations.",
      "optionReasons": [
        "Wrong: context sets the business situation.",
        "Wrong: conflict is the problem or opportunity.",
        "Wrong: resolution carries the recommendation and next steps.",
        "Correct: the call to action owns the action, deadline and success metric."
      ],
      "source": "https://www.comptia.org/certifications/data"
    }
  ],
  "d2s1": [
    {
      "prompt": "A company wants to understand why customers churn and interviews 20 former customers in depth. How should this data collection method be classified?",
      "options": [
        "Primary",
        "Secondary",
        "Purchased",
        "Open"
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "Interviews with former customers are primary data because the organisation collected the responses firsthand for its research purpose.",
      "optionReasons": [
        "Correct: firsthand interviews count as primary data.",
        "Wrong: secondary data already exists and was collected by others.",
        "Wrong: purchased data comes from a third party licence.",
        "Wrong: open data is publicly available datasets."
      ],
      "source": "https://www.comptia.org/certifications/data"
    },
    {
      "prompt": "A researcher uses quota sampling, but interviewers choose which participants to approach within each quota. What is the main limitation?",
      "options": [
        "Quota sampling removes all bias",
        "Interviewer selection within quotas introduces bias",
        "Sample size alone determines validity",
        "Only the mode of the data matters"
      ],
      "correct": 1,
      "difficulty": 3,
      "explanation": "When interviewers pick whom to approach within quotas, selection bias can affect the sample.",
      "optionReasons": [
        "Wrong: quota sampling is a probability technique when applied correctly.",
        "Correct: interviewers choosing within quotas can introduce selection bias.",
        "Wrong: sample size alone does not remove selection bias.",
        "Wrong: the mode is a descriptive statistic, not a bias check."
      ],
      "source": "https://www.comptia.org/certifications/data"
    },
    {
      "prompt": "A data engineer needs to capture every insert, update and delete from a transactional database in near real time for replication and reporting. Which acquisition pattern fits?",
      "options": [
        "Streaming",
        "Micro-batch",
        "Change Data Capture",
        "Batch"
      ],
      "correct": 2,
      "difficulty": 2,
      "explanation": "Change Data Capture captures database inserts, updates and deletes with low latency for real-time sync.",
      "optionReasons": [
        "Wrong: streaming suits continuous event flows, not database mutations specifically.",
        "Wrong: micro-batch uses frequent small batches, not single-record capture.",
        "Correct: Change Data Capture fits database-level insert, update and delete capture.",
        "Wrong: batch extracts on a schedule rather than near real time."
      ],
      "source": "https://www.comptia.org/certifications/data"
    },
    {
      "prompt": "A researcher divides a population into homogeneous subgroups and then draws random samples from each subgroup. Which sampling technique is this?",
      "options": [
        "Simple random",
        "Systematic",
        "Cluster",
        "Stratified"
      ],
      "correct": 3,
      "difficulty": 2,
      "explanation": "Stratified sampling divides the population into homogeneous subgroups and samples within each.",
      "optionReasons": [
        "Wrong: simple random sampling picks any subset without strata.",
        "Wrong: systematic sampling uses an ordered interval method.",
        "Wrong: cluster sampling groups naturally and samples whole clusters.",
        "Correct: stratified sampling samples from homogeneous subgroups."
      ],
      "source": "https://www.comptia.org/certifications/data"
    },
    {
      "prompt": "A mobile app passively records screen views, clicks and session duration while users interact. How should this data collection method be classified?",
      "options": [
        "Behavioral analytics / observational data",
        "Survey",
        "Experiment",
        "Purchased data"
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "Passive event capture of behaviour is observational or behavioural data rather than survey or experimental data.",
      "optionReasons": [
        "Correct: passive behavioural event collection is observational data.",
        "Wrong: surveys collect stated responses, not observed behaviour.",
        "Wrong: experiments involve assigned treatments.",
        "Wrong: purchased data comes from licenced third parties."
      ],
      "source": "https://www.comptia.org/certifications/data"
    },
    {
      "prompt": "Before scraping a public website for market research, what is the most important legal or ethical factor to check?",
      "options": [
        "Rate limits",
        "Terms of service and robots.txt compliance",
        "Image resolution",
        "Cookie consent only"
      ],
      "correct": 1,
      "difficulty": 3,
      "explanation": "Web scraping must respect terms of service, robots.txt and privacy rules such as GDPR.",
      "optionReasons": [
        "Wrong: rate limits are a technical constraint, not the primary legal factor.",
        "Correct: terms of service and robots.txt compliance are key legal and ethical checks.",
        "Wrong: image resolution is a design concern.",
        "Wrong: cookie consent is one privacy consideration, not the whole legal check."
      ],
      "source": "https://www.comptia.org/certifications/data"
    },
    {
      "prompt": "A payment pipeline sends real-time notifications from a processor via webhook when a transaction completes. Which acquisition pattern is this?",
      "options": [
        "Batch",
        "Streaming",
        "Polling / Webhooks",
        "Change Data Capture"
      ],
      "correct": 2,
      "difficulty": 2,
      "explanation": "Webhooks push data on event completion, which is an event-driven acquisition pattern.",
      "optionReasons": [
        "Wrong: batch extracts on a schedule.",
        "Wrong: streaming suits continuous event flows.",
        "Correct: polling and webhooks cover event-driven or scheduled pulls.",
        "Wrong: CDC captures database mutations."
      ],
      "source": "https://www.comptia.org/certifications/data"
    },
    {
      "prompt": "A convenience sample of 30 users is used to estimate a population mean. Why is inference from this sample limited?",
      "options": [
        "A large sample always permits valid inference",
        "Probability of selection is unknown, so inference is limited",
        "Only cost should drive the choice",
        "The mean cannot be estimated from samples"
      ],
      "correct": 1,
      "difficulty": 3,
      "explanation": "Inference requires probability sampling so that selection probability is known and statistically valid.",
      "optionReasons": [
        "Wrong: inference validity depends on sampling design, not sample size alone.",
        "Correct: convenience sampling gives unknown selection probability, limiting inference.",
        "Wrong: cost is unrelated to statistical inference validity.",
        "Wrong: sample means can be estimated, but inference from convenience samples is limited."
      ],
      "source": "https://www.comptia.org/certifications/data"
    }
  ],
  "d2s2": [
    {
      "prompt": "A data pipeline must clean a price column stored as strings such as '$1,234.56' and '€99.00' before analysis. What is the first step?",
      "options": [
        "Strip currency symbols and parse to numeric",
        "Impute missing values",
        "Apply one-hot encoding",
        "Run outlier detection"
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "Cleaning starts with standardising types, so currency strings must be stripped and parsed to numbers before other steps.",
      "optionReasons": [
        "Correct: stripping symbols and parsing to numeric is the required type cleaning step.",
        "Wrong: imputation handles missing values, not string formats.",
        "Wrong: one-hot encoding handles categoricals, not numeric parsing.",
        "Wrong: outlier detection runs after values are numeric."
      ],
      "source": "https://www.comptia.org/certifications/data"
    },
    {
      "prompt": "Missing income values in a survey dataset depend on the observed income level, so the missingness is not completely random. Which imputation approach is appropriate?",
      "options": [
        "Mean imputation",
        "Model-based imputation (MICE)",
        "Forward fill",
        "Drop rows"
      ],
      "correct": 1,
      "difficulty": 3,
      "explanation": "When missingness depends on observed data (missing at random), model-based imputation such as MICE preserves relationships.",
      "optionReasons": [
        "Wrong: mean imputation reduces variance and distorts distributions.",
        "Correct: model-based imputation such as MICE is appropriate for missing at random.",
        "Wrong: forward fill propagates errors and suits ordered time series.",
        "Wrong: dropping rows loses data when missingness is explainable."
      ],
      "source": "https://www.comptia.org/certifications/data"
    },
    {
      "prompt": "A categorical column for product category has around 500 distinct values and will feed a model; which encoding is most appropriate?",
      "options": [
        "Label encoding",
        "One-hot",
        "Hashing",
        "Embedding"
      ],
      "correct": 2,
      "difficulty": 2,
      "explanation": "Hashing is suited to very high cardinality categoricals while controlling dimensionality.",
      "optionReasons": [
        "Wrong: label encoding is only for ordinal categories.",
        "Wrong: one-hot is for low cardinality columns.",
        "Correct: hashing is appropriate for very high cardinality categoricals such as 500 categories.",
        "Wrong: embeddings are for deep learning models over raw features."
      ],
      "source": "https://www.comptia.org/certifications/data"
    },
    {
      "prompt": "A pipeline needs to assign a sequential row number within each customer partition ordered by date. Which window function is used?",
      "options": [
        "Filter",
        "Aggregate",
        "Join",
        "ROW_NUMBER() OVER (PARTITION BY ...)"
      ],
      "correct": 3,
      "difficulty": 2,
      "explanation": "ROW_NUMBER() OVER with PARTITION BY assigns sequential numbers within partitions ordered by the ordering column.",
      "optionReasons": [
        "Wrong: filter subsets rows.",
        "Wrong: aggregate groups and summarises.",
        "Wrong: join combines tables.",
        "Correct: the row-number window function assigns sequential values per partition."
      ],
      "source": "https://www.comptia.org/certifications/data"
    },
    {
      "prompt": "After cleaning, a data team must validate that revenue values are within the acceptable business domain (for example, not negative). Which validation check applies?",
      "options": [
        "Range check",
        "Row count check",
        "Distribution check",
        "Freshness check"
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "Range checks confirm values fall within the domain, such as revenue >= 0.",
      "optionReasons": [
        "Correct: a range check validates values against domain bounds such as revenue >= 0.",
        "Wrong: a row count check compares expected and actual volumes.",
        "Wrong: a distribution check looks at statistical shape or drift.",
        "Wrong: a freshness check compares update timestamps to an SLA."
      ],
      "source": "https://www.comptia.org/certifications/data"
    },
    {
      "prompt": "A categorical column has low cardinality (for example, status with a handful of values) and will be used as a model feature. Which encoding is appropriate?",
      "options": [
        "Label encoding",
        "One-hot",
        "Target encoding",
        "Hashing"
      ],
      "correct": 1,
      "difficulty": 3,
      "explanation": "One-hot encoding is appropriate for low cardinality categoricals that are not ordinal.",
      "optionReasons": [
        "Wrong: label encoding is for ordinal categories only.",
        "Correct: one-hot encoding suits low cardinality categoricals.",
        "Wrong: target encoding risks leakage for high cardinality features.",
        "Wrong: hashing suits very high cardinality columns."
      ],
      "source": "https://www.comptia.org/certifications/data"
    },
    {
      "prompt": "Missingness in a dataset is informative, for instance customers who refused to share income. Which handling strategy preserves that signal?",
      "options": [
        "Mean imputation",
        "Drop rows",
        "Flag + impute",
        "Forward fill"
      ],
      "correct": 2,
      "difficulty": 2,
      "explanation": "Flag + impute preserves the information in missingness when missingness itself is meaningful (missing not at random).",
      "optionReasons": [
        "Wrong: mean imputation reduces variance and ignores the informative missingness.",
        "Wrong: dropping rows loses the informative signal.",
        "Correct: flag + impute preserves the signal in missingness while imputing values.",
        "Wrong: forward fill propagates errors and is for ordered time series."
      ],
      "source": "https://www.comptia.org/certifications/data"
    },
    {
      "prompt": "A data engineer derives a new feature by combining existing columns, such as profit = revenue - cost. Which transformation pattern is this?",
      "options": [
        "Filter",
        "Project",
        "Aggregate",
        "Derive"
      ],
      "correct": 3,
      "difficulty": 2,
      "explanation": "Derive creates a new column from existing columns, such as profit = revenue - cost.",
      "optionReasons": [
        "Wrong: filter subsets rows.",
        "Wrong: project subsets columns.",
        "Wrong: aggregate groups and summarises.",
        "Correct: derive builds a new feature from existing columns."
      ],
      "source": "https://www.comptia.org/certifications/data"
    }
  ],
  "d4s2": [
    {
      "prompt": "An executive summary for a quarterly business report should communicate the key finding and recommendation in how many sentences?",
      "options": [
        "One to two sentences",
        "Ten or more sentences",
        "Only the methodology",
        "Only the charts"
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "The Bottom Line Up Front principle calls for the key finding and recommendation in one to two sentences.",
      "optionReasons": [
        "Correct: the BLUF puts the key finding and recommendation in one to two sentences.",
        "Wrong: executives should not read ten or more sentences for the summary.",
        "Wrong: the methodology belongs in the body, not the executive summary.",
        "Wrong: charts supplement the summary but do not replace it."
      ],
      "source": "https://www.comptia.org/certifications/data"
    },
    {
      "prompt": "In the SCQA framework for data storytelling, what does the Answer component contain?",
      "options": [
        "The key question",
        "The recommendation",
        "The context",
        "The conflict"
      ],
      "correct": 1,
      "difficulty": 3,
      "explanation": "In SCQA, the Answer carries the recommendation and follows the pyramid principle of leading with the answer.",
      "optionReasons": [
        "Wrong: the Situation is the undisputed context.",
        "Correct: the Answer is the recommendation, placed before supporting arguments.",
        "Wrong: the Complication is the problem or change.",
        "Wrong: the Question is the key question being answered."
      ],
      "source": "https://www.comptia.org/certifications/data"
    },
    {
      "prompt": "An operations team needs a report with daily transactional detail for frontline staff. Which report type fits?",
      "options": [
        "Tactical",
        "Strategic",
        "Operational",
        "Ad-hoc"
      ],
      "correct": 2,
      "difficulty": 2,
      "explanation": "Operational reports serve frontline and operations audiences with daily or hourly, transactional detail.",
      "optionReasons": [
        "Wrong: tactical reports serve managers with variance and trends.",
        "Wrong: strategic reports serve executives with high-level narrative.",
        "Correct: operational reports provide daily transactional detail for frontline staff.",
        "Wrong: ad-hoc reports are on-demand and exploratory."
      ],
      "source": "https://www.comptia.org/certifications/data"
    },
    {
      "prompt": "In the five-part data story arc, which element carries the resolution along with the recommendation and next steps?",
      "options": [
        "Context",
        "Conflict",
        "Analysis",
        "Resolution"
      ],
      "correct": 3,
      "difficulty": 2,
      "explanation": "The data story arc runs context, conflict, analysis, resolution and call to action, with resolution holding the recommendation and next steps.",
      "optionReasons": [
        "Wrong: context sets the business situation.",
        "Wrong: conflict is the problem or opportunity.",
        "Wrong: analysis covers evidence and findings.",
        "Correct: resolution carries the recommendation and next steps."
      ],
      "source": "https://www.comptia.org/certifications/data"
    },
    {
      "prompt": "An analyst needs to share a sales report with colleagues who will analyse the figures in pivot tables. Which format is best?",
      "options": [
        "Excel",
        "PDF",
        "PowerPoint",
        "HTML"
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "Excel is the tabular format best suited for recipients who will analyse data further in pivot tables.",
      "optionReasons": [
        "Correct: Excel provides the tabular data for pivot table analysis.",
        "Wrong: PDF is fixed-layout and archival.",
        "Wrong: PowerPoint is presentation-ready slides.",
        "Wrong: HTML is interactive but not the tabular pivot-friendly format."
      ],
      "source": "https://www.comptia.org/certifications/data"
    },
    {
      "prompt": "A quarterly business review presentation must address variance and team performance for a manager audience. Which stakeholder audience is this?",
      "options": [
        "Executive",
        "Manager",
        "Analyst",
        "Operational"
      ],
      "correct": 1,
      "difficulty": 3,
      "explanation": "Managers need variance, trends, team performance and actions rather than raw data or complex statistics.",
      "optionReasons": [
        "Wrong: executives need the bottom line and decision impact.",
        "Correct: managers need variance, trends and actions for their teams.",
        "Wrong: analysts need methodology, data quality and code.",
        "Wrong: operational audiences need actionable procedures."
      ],
      "source": "https://www.comptia.org/certifications/data"
    },
    {
      "prompt": "A report includes an appendix with technical details and sensitivity analysis beyond the main body. Which report structure element is this?",
      "options": [
        "Executive summary",
        "Body",
        "Deep dive",
        "Recommendations"
      ],
      "correct": 2,
      "difficulty": 2,
      "explanation": "The body carries methodology, findings and visualisations, while the deep dive appendix holds technical details and sensitivity analysis.",
      "optionReasons": [
        "Wrong: the executive summary is the one-page BLUF portion.",
        "Wrong: the body contains methodology, findings and charts.",
        "Correct: the deep dive appendix holds technical details and sensitivity analysis.",
        "Wrong: recommendations are a separate section of the report."
      ],
      "source": "https://www.comptia.org/certifications/data"
    },
    {
      "prompt": "In a data story, which element includes the call to action with the owner, deadline and success metric?",
      "options": [
        "Context",
        "Conflict",
        "Resolution",
        "Call to action"
      ],
      "correct": 3,
      "difficulty": 2,
      "explanation": "The call to action in the story arc carries the owner, deadline and success metric for recommendations.",
      "optionReasons": [
        "Wrong: context sets the business situation.",
        "Wrong: conflict is the problem or opportunity.",
        "Wrong: resolution carries the recommendation and next steps.",
        "Correct: the call to action owns the action, deadline and success metric."
      ],
      "source": "https://www.comptia.org/certifications/data"
    }
  ],
  "d5s1": [
    {
      "prompt": "A data governance programme at its earliest stage is characterised by ad-hoc processes and no formal policies. Which maturity level is this?",
      "options": [
        "Initial",
        "Managed",
        "Defined",
        "Quantitatively Managed"
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "Maturity level 1 is Initial, described as ad-hoc and reactive with no policies.",
      "optionReasons": [
        "Correct: the Initial maturity level is characterised by ad-hoc, reactive processes and no policies.",
        "Wrong: Managed adds basic policies and assigned stewards.",
        "Wrong: Defined adds standardised processes, automation and a catalog.",
        "Wrong: Quantitatively Managed adds KPI-driven management."
      ],
      "source": "https://www.comptia.org/certifications/data"
    },
    {
      "prompt": "A data steward maintains the business glossary, resolves data quality issues and manages master data survivorship rules. Which role does this describe?",
      "options": [
        "Data owner",
        "Data steward",
        "Data custodian",
        "Data consumer"
      ],
      "correct": 1,
      "difficulty": 3,
      "explanation": "The data steward operates at the subject-area level, handling quality rules, definitions and MDM survivorship.",
      "optionReasons": [
        "Wrong: the data owner is accountable for policy decisions and budget at the domain level.",
        "Correct: the data steward is accountable for the subject area's quality rules, glossary and survivorship.",
        "Wrong: the data custodian is the technical owner handling implementation and security.",
        "Wrong: the data consumer provides feedback and requirements from the business side."
      ],
      "source": "https://www.comptia.org/certifications/data"
    },
    {
      "prompt": "A company assigns sensitivity labels such as Public, Internal, Confidential and Restricted to data. Which policy type is this?",
      "options": [
        "Data access",
        "Data retention",
        "Data classification",
        "Data quality"
      ],
      "correct": 2,
      "difficulty": 2,
      "explanation": "Data classification is the policy type that assigns sensitivity labels and handling rules.",
      "optionReasons": [
        "Wrong: data access policies define who can access what.",
        "Wrong: data retention policies define how long data is kept and how it is disposed.",
        "Correct: data classification sets sensitivity labels and matching handling rules.",
        "Wrong: data quality policies set standards and thresholds for data."
      ],
      "source": "https://www.comptia.org/certifications/data"
    },
    {
      "prompt": "A data governance team must pick the final step in the lifecycle of a published data policy before it can be retired or revised.",
      "options": [
        "Draft",
        "Approve",
        "Publish",
        "Review"
      ],
      "correct": 3,
      "difficulty": 2,
      "explanation": "The policy lifecycle runs draft, approve, publish, communicate, enforce, monitor and finishes with a review step.",
      "optionReasons": [
        "Wrong: draft is the first step of the lifecycle.",
        "Wrong: approve is a later step than publish.",
        "Wrong: publish makes the policy available but is not the final step.",
        "Correct: the final policy lifecycle step is Review, which is annual or trigger-based."
      ],
      "source": "https://www.comptia.org/certifications/data"
    },
    {
      "prompt": "A company must preserve records subject to a legal hold even after the normal retention period expires. What does the legal hold process require the team to do?",
      "options": [
        "Suspend deletion during the legal hold",
        "Delete the records after the retention period",
        "Archive the records to cold storage",
        "Encrypt the records for storage"
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "A legal hold suspends deletion so records under litigation are preserved until the hold is released.",
      "optionReasons": [
        "Correct: a legal hold immediately suspends deletion while preservation is required.",
        "Wrong: deleting after retention defeats the purpose of a hold.",
        "Wrong: archiving is a normal retention action, not a hold response.",
        "Wrong: encryption is a security control, not a hold process."
      ],
      "source": "https://www.comptia.org/certifications/data"
    },
    {
      "prompt": "A company must decide how long customer personally identifiable information is retained before disposal, based on the relationship and legal requirements. Which retention schedule category does this fall under?",
      "options": [
        "Financial records",
        "Customer PII",
        "Analytics data",
        "Audit logs"
      ],
      "correct": 1,
      "difficulty": 3,
      "explanation": "Customer PII retention is tied to the duration of the relationship plus legal requirements, with disposal by anonymisation or deletion.",
      "optionReasons": [
        "Wrong: financial records have their own retention period of 7-10 years.",
        "Correct: customer PII retention is based on relationship length plus legal hold needs.",
        "Wrong: analytics data has a shorter retention of 2-3 years.",
        "Wrong: audit logs have a compliance retention of 1-3 years."
      ],
      "source": "https://www.comptia.org/certifications/data"
    },
    {
      "prompt": "A data access governance workflow includes catalog browse, request, owner approval and provisioning. Which step sits between the request and provisioning?",
      "options": [
        "Catalog browse",
        "Request",
        "Owner approval",
        "Provisioning"
      ],
      "correct": 2,
      "difficulty": 2,
      "explanation": "The self-service access workflow runs catalog browse, request, owner approval, provisioning and then quarterly recertification.",
      "optionReasons": [
        "Wrong: catalog browse is the first step before a request exists.",
        "Wrong: request initiates the workflow from the browse step.",
        "Correct: owner approval is the step that follows the request in the workflow.",
        "Wrong: provisioning happens after approval, not before."
      ],
      "source": "https://www.comptia.org/certifications/data"
    },
    {
      "prompt": "A company must decide how long it may share data with external parties and under what terms. Which policy type covers this activity?",
      "options": [
        "Data access",
        "Data retention",
        "Data classification",
        "Data sharing"
      ],
      "correct": 3,
      "difficulty": 2,
      "explanation": "Data sharing policies cover internal and external sharing agreements such as data use agreements and non-disclosure terms.",
      "optionReasons": [
        "Wrong: data access policies cover who may access data, not external sharing.",
        "Wrong: data retention policies cover how long data is kept.",
        "Wrong: data classification covers sensitivity labels.",
        "Correct: data sharing policies govern what may be shared, for what purpose and for how long."
      ],
      "source": "https://www.comptia.org/certifications/data"
    }
  ],
  "d1s1": [
    {
      "prompt": "A streaming clickstream pipeline writes events whose schema changes every month, and an analytics team later runs SQL aggregation queries over the same data. Which file format should the streaming layer write?",
      "options": [
        "Avro",
        "CSV",
        "JSON",
        "Parquet"
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "Avro is row-oriented, splittable and carries a schema, so it supports schema evolution for streaming events; the analytics layer then favours Parquet's columnar layout.",
      "optionReasons": [
        "Correct: Avro is row-oriented, splittable and schema-aware, making it suited to evolving streaming events.",
        "Wrong: CSV carries no schema and is intended for interchange rather than evolving event streams.",
        "Wrong: JSON documents are row-oriented but not splittable, so they are not the streaming choice here.",
        "Wrong: Parquet is columnar and favoured for analytics, not for the streaming sink with evolving schemas."
      ],
      "source": "https://www.comptia.org/certifications/data"
    },
    {
      "prompt": "A star schema contains a large fact table and analysts frequently filter on a low-cardinality column such as account status. Which index type is most effective?",
      "options": [
        "B-Tree",
        "Bitmap",
        "Inverted",
        "Hash"
      ],
      "correct": 1,
      "difficulty": 3,
      "explanation": "Bitmap indexes use bit vectors and are suited to low-cardinality columns in analytical workloads.",
      "optionReasons": [
        "Wrong: a B-Tree is a general purpose index, not specialised for low-cardinality analytics filters.",
        "Correct: bitmap indexes are designed for low-cardinality columns in OLAP workloads.",
        "Wrong: an inverted index is built for full-text search.",
        "Wrong: a hash index supports equality point lookups, not analytical filtering."
      ],
      "source": "https://www.comptia.org/certifications/data"
    },
    {
      "prompt": "An analytics team stores quarterly reporting snapshots that business users access only a few times per quarter. Which storage tier is appropriate?",
      "options": [
        "Hot",
        "Warm",
        "Cold",
        "Frozen/Archive"
      ],
      "correct": 2,
      "difficulty": 2,
      "explanation": "The Cold tier uses HDD or object storage with low cost and is suited to infrequent access such as quarterly reporting.",
      "optionReasons": [
        "Wrong: the Hot tier is for active OLTP and current analytics.",
        "Wrong: the Warm tier suits recent history with frequent reporting.",
        "Correct: the Cold tier is intended for archival and infrequent access.",
        "Wrong: the Frozen/Archive tier is for longest retention such as tape or legal hold."
      ],
      "source": "https://www.comptia.org/certifications/data"
    },
    {
      "prompt": "A financial services firm must keep transaction records available for legal hold over an extended period while minimising storage cost. Which storage tier is intended for long-term retention and legal hold?",
      "options": [
        "Hot",
        "Warm",
        "Cold",
        "Frozen/Archive"
      ],
      "correct": 3,
      "difficulty": 2,
      "explanation": "The Frozen/Archive tier, using tape, Glacier or Coldline, is the lowest cost option for long-term retention and legal hold.",
      "optionReasons": [
        "Wrong: the Hot tier is for active data.",
        "Wrong: the Warm tier is for recent history with frequent reporting.",
        "Wrong: the Cold tier is cheaper than Hot but not the archive tier.",
        "Correct: the Frozen/Archive tier is intended for long-term retention and legal hold."
      ],
      "source": "https://www.comptia.org/certifications/data"
    },
    {
      "prompt": "A data engineer explains why a query against a large columnar dataset can skip reading entire row groups. Which mechanism enables this?",
      "options": [
        "Zone maps (min/max metadata)",
        "Bloom filters",
        "Inverted index",
        "Hash index"
      ],
      "correct": 0,
      "difficulty": 3,
      "explanation": "Zone maps store per-block min/max values so a query engine can skip row groups that cannot satisfy the predicate.",
      "optionReasons": [
        "Correct: zone maps with min/max metadata allow data skipping.",
        "Wrong: bloom filters avoid unnecessary reads but do not skip row groups.",
        "Wrong: an inverted index supports full-text search.",
        "Wrong: a hash index supports point lookups."
      ],
      "source": "https://www.comptia.org/certifications/data"
    },
    {
      "prompt": "A data team uses bucketing to improve join performance between two large tables. How is bucketing defined?",
      "options": [
        "Hash of the full row content",
        "Hash of the join key into a fixed number of buckets",
        "First column value of each row",
        "Random row number"
      ],
      "correct": 1,
      "difficulty": 2,
      "explanation": "Bucketing hashes the join key into a fixed number of buckets so related rows are co-located for efficient joins.",
      "optionReasons": [
        "Wrong: hashing the full row content does not create key-based buckets.",
        "Correct: bucketing hashes the join key into fixed buckets.",
        "Wrong: using the first column ignores the key distribution.",
        "Wrong: a random row number does not support key-based joins."
      ],
      "source": "https://www.comptia.org/certifications/data"
    },
    {
      "prompt": "A data analyst must choose storage for an ad-hoc SQL analytics workload over semi-structured data that needs predicate pushdown. Which storage approach is recommended?",
      "options": [
        "Row-oriented formats such as JSON",
        "CSV",
        "Columnar formats such as Parquet",
        "Flat files with no schema"
      ],
      "correct": 2,
      "difficulty": 2,
      "explanation": "Columnar formats such as Parquet support predicate pushdown and compression, making them the default for analytics.",
      "optionReasons": [
        "Wrong: row-oriented formats are suited to streaming and interchange, not analytics pushdown.",
        "Wrong: CSV has no compression or column-level benefits.",
        "Correct: columnar formats such as Parquet deliver predicate pushdown for analytics.",
        "Wrong: schemaless flat files cannot support columnar optimisation."
      ],
      "source": "https://www.comptia.org/certifications/data"
    },
    {
      "prompt": "A compliance archive of historical records must be retained for years with the lowest possible storage cost and eventual retrieval. Which storage tier is intended for long-term retention?",
      "options": [
        "Hot",
        "Warm",
        "Cold",
        "Frozen/Archive"
      ],
      "correct": 3,
      "difficulty": 2,
      "explanation": "The Frozen/Archive tier is intended for long-term retention with the lowest cost and delayed retrieval.",
      "optionReasons": [
        "Wrong: the Hot tier is for active data.",
        "Wrong: the Warm tier is for recent history.",
        "Wrong: the Cold tier is cheaper than Hot but not the archive tier.",
        "Correct: the Frozen/Archive tier is intended for long-term retention."
      ],
      "source": "https://www.comptia.org/certifications/data"
    }
  ],
  "d1s2": [
    {
      "prompt": "A data catalog entry for a dataset includes the business definition, data owner and sensitivity classification. Which metadata category does this fall under?",
      "options": [
        "Technical",
        "Business",
        "Operational",
        "Lineage"
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "Business metadata covers definitions, owners, stewards, sensitivity, retention and glossary terms.",
      "optionReasons": [
        "Correct: business metadata includes definitions, owners, sensitivity and retention.",
        "Wrong: technical metadata covers schema, types and partitions.",
        "Wrong: operational metadata covers run times and row counts.",
        "Wrong: lineage describes data flow rather than definitions and ownership."
      ],
      "source": "https://www.comptia.org/certifications/data"
    },
    {
      "prompt": "A data steward reviews duplicate customer records from the CRM and ERP systems and resolves them before loading a golden record. Which stewardship activity is being performed?",
      "options": [
        "Data profiling",
        "Steward review and merge",
        "Data ingestion",
        "Storage management"
      ],
      "correct": 1,
      "difficulty": 3,
      "explanation": "Stewardship includes human review of matches, merges and exceptions when building master data.",
      "optionReasons": [
        "Wrong: profiling is a discovery activity, not the merge decision.",
        "Correct: steward review and merge is the stewardship activity for resolving duplicates.",
        "Wrong: ingestion is the collection and loading process.",
        "Wrong: storage management handles persistence and backup."
      ],
      "source": "https://www.comptia.org/certifications/data"
    },
    {
      "prompt": "An MDM programme uses a hub-and-spokes model where a central hub holds the golden record and spoke systems keep their own copies. Which MDM style is this?",
      "options": [
        "Consolidation",
        "Registry",
        "Coexistence",
        "Transactional"
      ],
      "correct": 2,
      "difficulty": 2,
      "explanation": "Coexistence is the MDM style where a hub holds the golden record and spokes keep their own copies.",
      "optionReasons": [
        "Wrong: consolidation builds a single golden record in a hub only.",
        "Wrong: a registry keeps an index only rather than spoke copies.",
        "Correct: coexistence uses a hub plus spokes with the hub holding the golden record.",
        "Wrong: transactional MDM authorises through a hub rather than mirroring spokes."
      ],
      "source": "https://www.comptia.org/certifications/data"
    },
    {
      "prompt": "A company must enforce a retention policy, tier data to cold storage and perform secure deletion when a data category's retention period ends. Which lifecycle stage covers this?",
      "options": [
        "Create / Collect",
        "Store / Maintain",
        "Use / Share",
        "Archive / Destroy"
      ],
      "correct": 3,
      "difficulty": 2,
      "explanation": "The Archive / Destroy stage covers retention policy enforcement, tiering to cold storage and secure deletion.",
      "optionReasons": [
        "Wrong: Create / Collect covers acquisition and ingestion.",
        "Wrong: Store / Maintain covers persistence and backup.",
        "Wrong: Use / Share covers query and reporting.",
        "Correct: Archive / Destroy covers retention, tiering and secure deletion."
      ],
      "source": "https://www.comptia.org/certifications/data"
    },
    {
      "prompt": "An analyst asks how to describe periods when the data is unavailable, stale or incorrect. Which lifecycle concept answers this?",
      "options": [
        "Data downtime",
        "Data provenance",
        "Data freshness SLA",
        "Metadata catalog"
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "Data downtime describes periods when data is unavailable, stale or wrong, complementing freshness and quality monitoring.",
      "optionReasons": [
        "Correct: data downtime covers periods when data is unavailable, stale or wrong.",
        "Wrong: data provenance tracks origin and custody.",
        "Wrong: a freshness SLA measures timeliness, not downtime.",
        "Wrong: a metadata catalog stores definitions and technical metadata."
      ],
      "source": "https://www.comptia.org/certifications/data"
    },
    {
      "prompt": "A data engineer changes a column in a staging table and must assess downstream impact on dashboards. Which lineage capability answers this?",
      "options": [
        "Root cause",
        "Impact analysis",
        "Physical lineage",
        "Logical lineage"
      ],
      "correct": 1,
      "difficulty": 3,
      "explanation": "Impact analysis maps downstream effects of a schema change, while root cause traces upstream sources of issues.",
      "optionReasons": [
        "Wrong: root cause traces upstream sources, not downstream effects.",
        "Correct: impact analysis answers which downstream artefacts are affected by a change.",
        "Wrong: physical lineage tracks table-to-column transformations.",
        "Wrong: logical lineage maps business concepts to source systems."
      ],
      "source": "https://www.comptia.org/certifications/data"
    },
    {
      "prompt": "A technical metadata description of a dataset includes its schema, data types and partitions. Which metadata category is this?",
      "options": [
        "Business",
        "Technical",
        "Operational",
        "Steward"
      ],
      "correct": 2,
      "difficulty": 2,
      "explanation": "Technical metadata covers schema, data types, partitions, indexes, lineage and statistics.",
      "optionReasons": [
        "Wrong: business metadata covers definitions and ownership.",
        "Correct: technical metadata covers schema, types and partitions.",
        "Wrong: operational metadata covers run times and row counts.",
        "Wrong: the steward role is a people and process role, not a metadata type."
      ],
      "source": "https://www.comptia.org/certifications/data"
    },
    {
      "prompt": "A data governance officer must pick the storage and disposal approach for records past their retention period. Which lifecycle stage governs retention and disposal policy?",
      "options": [
        "Create / Collect",
        "Store / Maintain",
        "Use / Share",
        "Archive / Destroy"
      ],
      "correct": 3,
      "difficulty": 2,
      "explanation": "Retention and disposal policy is handled in the Archive / Destroy stage of the data lifecycle.",
      "optionReasons": [
        "Wrong: Create / Collect covers acquisition.",
        "Wrong: Store / Maintain covers persistence and backup.",
        "Wrong: Use / Share covers query and reporting.",
        "Correct: Archive / Destroy governs retention and disposal."
      ],
      "source": "https://www.comptia.org/certifications/data"
    }
  ]
};
