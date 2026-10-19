# Kilo build prompts — set 2 (five more exams)

Same contract as set 1 (`docs/KILO_BUILD_PROMPTS.md`): **one official domain per
turn**, **write only valid JSON**, verify after every domain. Set 1 covers
CCNA, CCNP-COL, SF-APPB, SAP-ABAPD and AWS-SAP3. This set covers the next five.

---

## 6. Cisco Certified Support Technician – Cybersecurity (100-160) → `seed/courses/ccst-cyb.json`

```
Work on the real project at C:\CertForge (absolute paths only - ignore your
own local folder, it is not the real project).

Read C:\CertForge\docs\EXAM_BUILD_SPEC.md first - it is the contract for
building a bank.

BUILD: Cisco Certified Support Technician - Cybersecurity (CCST-CYB, exam code
100-160)
  FILE: C:\CertForge\seed\courses\ccst-cyb.json
The file exists with 12 placeholder questions: replace its modules and lessons
completely with the real bank. Confirm on Cisco's site that 100-160 is the
current version, and use the CURRENT official exam topics and their weights
(one module per official domain).

Turn 1: fetch Cisco's official 100-160 topics, list the domains with weights,
report the plan, and start domain 1 in the same turn.
Turn 2 onwards: ONE domain per turn.

Rules:
- 150+ questions in total, 20-30 per lesson, one module per official domain.
- Every question: 4 options of similar length, one correct index, difficulty
  1-5, an explanation, and four aligned optionReasons (95-120 characters each,
  "Correct:" on the right one, "Wrong:" on the others).
- Prompts 200-280 characters, scenario-grounded. Explanations 200-260
  characters. The correct option must not be the longest or the shortest.
- Only real, current Cisco facts verified against Cisco's documentation. No
  invented commands, protocols or limits. No leaked exam material.
- Write the file back after EVERY domain you finish, so an interrupted run
  keeps its work.
- Write ONLY valid JSON into the file - never a chat message, never prose
  before or after the JSON.
- Keep the top-level keys (exam, slug, source, title, summary, description,
  modules) with slug = "ccst-cyb" and exam = "CCST-CYB". Touch no other file,
  never touch data\content-queue*.json, and do not run git commands.

After every turn, run and report:
  cd /d C:\CertForge
  node tools\validate-content.mjs seed\courses\ccst-cyb.json --strict
  node tools\gold-check.mjs seed\courses\ccst-cyb.json
```

---

## 7. ServiceNow Certified System Administrator (CSA) → `seed/courses/sn-csa.json`

```
Work on the real project at C:\CertForge (absolute paths only - ignore your
own local folder).

Read C:\CertForge\docs\EXAM_BUILD_SPEC.md first - it is the contract.

BUILD: ServiceNow Certified System Administrator (SN-CSA, the CSA certification)
  FILE: C:\CertForge\seed\courses\sn-csa.json   (create it - it does not exist)
Use ServiceNow's CURRENT official CSA exam objectives and their weights:
platform navigation and data management (30%), users, groups and roles / ACLs
(25%), workflow automation and the Flow Designer (25%), reporting and UI
configuration (20%). Confirm the certification is current before you start,
and take every fact from ServiceNow's own documentation and the CSA learning
path - never from memory.

Turn 1: fetch the official objectives, list the domains with weights, report
the plan, and start domain 1. Turn 2 onwards: ONE domain per turn.

Rules:
- 150+ questions, 20-30 per lesson, one module per official domain.
- Every question: 4 similar-length options, one correct index, difficulty 1-5,
  an explanation, four aligned optionReasons (95-120 characters, Correct:/Wrong:
  prefixes).
- Prompts 200-280 characters and scenario-grounded; explanations 200-260
  characters; the correct option never the longest or the shortest.
- Only real, current ServiceNow facts. No invented tables, roles, flows or
  properties. No leaked exam material.
- Write the file back after every domain. Write ONLY valid JSON - never prose
  before or after the JSON.
- Keep the top-level keys with slug = "sn-csa" and exam = "SN-CSA". Touch no
  other file, never touch data\content-queue*.json, do not run git.

After every turn, run and report:
  cd /d C:\CertForge
  node tools\validate-content.mjs seed\courses\sn-csa.json --strict
  node tools\gold-check.mjs seed\courses\sn-csa.json
```

---

## 8. Salesforce Certified Platform Developer I → `seed/courses/sf-pdi.json`

```
Work on the real project at C:\CertForge (absolute paths only - ignore your
own local folder).

Read C:\CertForge\docs\EXAM_BUILD_SPEC.md first - it is the contract.

BUILD: Salesforce Certified Platform Developer I (SF-PDI)
  FILE: C:\CertForge\seed\courses\sf-pdi.json   (create it - it does not exist)
Use Salesforce's CURRENT official exam guide and its domain weights:
Salesforce fundamentals and data modelling (20%), Apex and triggers (30%),
SOQL/SOSL, Lightning Web Components and debugging (25%), testing, security and
deployment (25%). Confirm the credential is current before you start, and take
every fact from Salesforce's own documentation and Trailhead.

Turn 1: fetch the official guide, list the domains with weights, report the
plan, and start domain 1. Turn 2 onwards: ONE domain per turn.

Rules:
- 150+ questions, 20-30 per lesson, one module per official domain.
- Every question: 4 similar-length options, one correct index, difficulty 1-5,
  an explanation, four aligned optionReasons (95-120 characters, Correct:/Wrong:
  prefixes).
- Prompts 200-280 characters, scenario-grounded; explanations 200-260
  characters; the correct option never the longest or the shortest.
- Only real, current Salesforce facts from Salesforce's documentation and
  Trailhead. No invented objects, Apex behaviour or permissions. No leaked
  material.
- Write the file back after every domain. Write ONLY valid JSON - never prose
  before or after the JSON.
- Keep the top-level keys with slug = "sf-pdi" and exam = "SF-PDI". Touch no
  other file, never touch data\content-queue*.json, do not run git.

After every turn, run and report:
  cd /d C:\CertForge
  node tools\validate-content.mjs seed\courses\sf-pdi.json --strict
  node tools\gold-check.mjs seed\courses\sf-pdi.json
```

---

## 9. AWS Certified Data Engineer – Associate (DEA-C01) → `seed/courses/aws-data-engineer-associate.json`

```
Work on the real project at C:\CertForge (absolute paths only - ignore your
own local folder).

Read C:\CertForge\docs\EXAM_BUILD_SPEC.md first - it is the contract.

BUILD: AWS Certified Data Engineer - Associate (DEA-C01)
  FILE: C:\CertForge\seed\courses\aws-data-engineer-associate.json
The file exists with 12 placeholder questions: replace its modules and lessons
completely with the real bank. Use the CURRENT official DEA-C01 exam guide
(its four domains and their weights, including the ingestion and transformation
work on AWS services, data warehousing, and governance with AWS Glue, Lake
Formation, Redshift, Athena and QuickSight). Confirm the exam version is
current before you start.

Turn 1: fetch the official guide, list the domains with weights, report the
plan, and start domain 1. Turn 2 onwards: ONE domain per turn.

Rules:
- 150+ questions in total, 20-30 per lesson, one module per official domain.
- Every question: 4 options of similar length, one correct index, difficulty
  1-5, an explanation, and four aligned optionReasons (95-120 characters each,
  "Correct:" on the right one, "Wrong:" on the others).
- Prompts 200-280 characters, scenario-grounded. Explanations 200-260
  characters. The correct option must not be the longest or the shortest.
- Only real, current AWS facts verified against AWS documentation. No invented
  services, parameters or limits. No leaked exam material.
- Write the file back after EVERY domain you finish.
- Write ONLY valid JSON into the file - never a chat message, never prose
  before or after the JSON.
- Keep the top-level keys with slug = "aws-data-engineer-associate" and
  exam = "DEA-C01". Touch no other file, never touch
  data\content-queue*.json, and do not run git commands.

After every turn, run and report:
  cd /d C:\CertForge
  node tools\validate-content.mjs seed\courses\aws-data-engineer-associate.json --strict
  node tools\gold-check.mjs seed\courses\aws-data-engineer-associate.json
```

---

## 10. AWS Certified DevOps Engineer – Professional (DOP-C02) → `seed/courses/aws-devops-engineer-professional.json`

```
Work on the real project at C:\CertForge (absolute paths only - ignore your
own local folder).

Read C:\CertForge\docs\EXAM_BUILD_SPEC.md first - it is the contract.

BUILD: AWS Certified DevOps Engineer - Professional (DOP-C02)
  FILE: C:\CertForge\seed\courses\aws-devops-engineer-professional.json
The file exists with 12 placeholder questions: replace its modules and lessons
completely with the real bank. Use the CURRENT official DOP-C02 exam guide and
its domain weights (Code, Deployment, Infrastructure as Code, Monitoring and
Logging, Security, Resiliency). This is a professional exam: the questions
should assume working knowledge of AWS and test judgement (trade-offs,
orchestration, pipelines), not definitions. Confirm the exam version is current
before you start.

Turn 1: fetch the official guide, list the domains with weights, report the
plan, and start domain 1. Turn 2 onwards: ONE domain per turn.

Rules:
- 150+ questions in total, 20-30 per lesson, one module per official domain.
- Every question: 4 options of similar length, one correct index, difficulty
  1-5, an explanation, and four aligned optionReasons (95-120 characters each,
  "Correct:" on the right one, "Wrong:" on the others).
- Prompts 200-280 characters, scenario-grounded. Explanations 200-260
  characters. The correct option must not be the longest or the shortest.
- Only real, current AWS facts verified against AWS documentation. No invented
  services, parameters or limits. No leaked exam material.
- Write the file back after EVERY domain you finish.
- Write ONLY valid JSON into the file - never a chat message, never prose
  before or after the JSON.
- Keep the top-level keys with slug = "aws-devops-engineer-professional" and
  exam = "DOP-C02". Touch no other file, never touch
  data\content-queue*.json, and do not run git commands.

After every turn, run and report:
  cd /d C:\CertForge
  node tools\validate-content.mjs seed\courses\aws-devops-engineer-professional.json --strict
  node tools\gold-check.mjs seed\courses\aws-devops-engineer-professional.json
```

---

**Still unassigned after sets 1 and 2** (13 exams): GCP-PCDEV · SAP-FIN ·
AWS-DVA3 · OR-OCAAP-1067 · CCDE · CCNP-AUTO · CCNP-SP · CCST-CYB (in set 2) ·
SC-900 (48 Q, a real but small bank to top up rather than rebuild) ·
SCS-C02 (AWS Security Specialty, 120 Q) · SOA-C03 · MLA-C02 · plus the CCIE-*
entries, which should be retitled to their real written-exam codes rather than
built as separate banks.
