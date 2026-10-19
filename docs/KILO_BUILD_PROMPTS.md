# Kilo build prompts — five exams

Kilo is unreliable at *polishing* (it reworded answer keys and once wrote chat
prose over a course file). It is fine at **building**, provided the turn is
small and the file write is constrained. So: one official domain per turn,
JSON only, verify after every module.

Paste one block per model. Each block is self-contained.

---

## 1. Cisco Certified Network Associate (200-301) → `seed/courses/ccna.json`

```
Work on the real project at C:\CertForge (absolute paths only - ignore your
own local folder, it is not the real project).

Read C:\CertForge\docs\EXAM_BUILD_SPEC.md first - it is the contract for
building a bank.

BUILD: Cisco Certified Network Associate (CCNA, exam code 200-301)
  FILE: C:\CertForge\seed\courses\ccna.json
The file exists with 62 placeholder questions: replace its modules and lessons
completely with the real bank. Confirm on Cisco's site that 200-301 is the
current version before you start, and use the CURRENT official exam topics
(6 domains) - not an older blueprint.

Turn 1: fetch Cisco's official 200-301 exam topics, list the domains with
their weights, and report the plan. Then start domain 1 in the same turn.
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
  before or after the JSON, never a "Polished N questions..." line.
- Keep the top-level keys (exam, slug, source, title, summary, description,
  modules) with slug = "ccna". Touch no other file, never touch
  data\content-queue*.json, and do not run git commands.

After every turn, run and report:
  cd /d C:\CertForge
  node tools\validate-content.mjs seed\courses\ccna.json --strict
  node tools\gold-check.mjs seed\courses\ccna.json
```

---

## 2. CCNP Collaboration (350-801 CLCOR) → `seed/courses/ccnp-col.json`

```
Work on the real project at C:\CertForge (absolute paths only - ignore your
own local folder).

Read C:\CertForge\docs\EXAM_BUILD_SPEC.md first - it is the contract.

BUILD: Cisco CCNP Collaboration (exam code 350-801 CLCOR)
  FILE: C:\CertForge\seed\courses\ccnp-col.json
Replace the placeholder modules and lessons with the real bank. Confirm on
Cisco's site that 350-801 is the current version, and use the CURRENT official
exam topics and their weights (one module per official domain).

Turn 1: fetch the official topics, list the domains with weights, report the
plan, and start domain 1. Turn 2 onwards: ONE domain per turn.

Rules:
- 150+ questions, 20-30 per lesson, one module per official domain.
- Every question: 4 similar-length options, one correct index, difficulty 1-5,
  an explanation, four aligned optionReasons (95-120 characters, Correct:/Wrong:
  prefixes).
- Prompts 200-280 characters and scenario-grounded; explanations 200-260
  characters; the correct option never the longest or the shortest.
- Only real, current Cisco facts from Cisco's documentation. No invented
  features. No leaked exam material.
- Write the file back after every domain. Write ONLY valid JSON - never prose
  before or after the JSON.
- Keep the top-level keys with slug = "ccnp-col". Touch no other file, never
  touch data\content-queue*.json, do not run git.

After every turn, run and report:
  cd /d C:\CertForge
  node tools\validate-content.mjs seed\courses\ccnp-col.json --strict
  node tools\gold-check.mjs seed\courses\ccnp-col.json
```

---

## 3. Salesforce Certified Platform App Builder → `seed/courses/sf-appb.json`

```
Work on the real project at C:\CertForge (absolute paths only - ignore your
own local folder).

Read C:\CertForge\docs\EXAM_BUILD_SPEC.md first - it is the contract.

BUILD: Salesforce Certified Platform App Builder
  FILE: C:\CertForge\seed\courses\sf-appb.json   (create it - it does not exist)
Use Salesforce's CURRENT official exam guide and objectives (Trailhead), with
the official domain weights. Confirm the credential is current before you
start.

Turn 1: fetch the official guide, list the domains with weights, report the
plan, and start domain 1. Turn 2 onwards: ONE domain per turn.

Rules:
- 150+ questions, 20-30 per lesson, one module per official domain.
- Every question: 4 similar-length options, one correct index, difficulty 1-5,
  an explanation, four aligned optionReasons (95-120 characters, Correct:/Wrong:
  prefixes).
- Prompts 200-280 characters, scenario-grounded; explanations 200-260
  characters; the correct option never the longest or the shortest.
- Only real, current Salesforce facts from Salesforce's own documentation and
  Trailhead. No invented objects, permissions or settings. No leaked material.
- Write the file back after every domain. Write ONLY valid JSON - never prose
  before or after the JSON.
- Keep the top-level keys (exam, slug, source, title, summary, description,
  modules) with slug = "sf-appb" and exam = "SF-APPB". Touch no other file,
  never touch data\content-queue*.json, do not run git.

After every turn, run and report:
  cd /d C:\CertForge
  node tools\validate-content.mjs seed\courses\sf-appb.json --strict
  node tools\gold-check.mjs seed\courses\sf-appb.json
```

---

## 4. SAP Back-End Developer - ABAP Cloud (C_ABAPD) → `seed/courses/sap-abapd.json`

```
Work on the real project at C:\CertForge (absolute paths only - ignore your
own local folder).

Read C:\CertForge\docs\EXAM_BUILD_SPEC.md first - it is the contract.

BUILD: SAP Certified Associate - Back-End Developer - ABAP Cloud (SAP certification C_ABAPD)
  FILE: C:\CertForge\seed\courses\sap-abapd.json   (create it - it does not exist)
Use SAP Learning's CURRENT official objectives for C_ABAPD (learning.sap.com):
core ABAP principles, the ABAP Cloud programming model with Eclipse ADT, data
modelling and persistence, RAP and OData, and development and testing in
ABAP Cloud. Use SAP's own documentation for every fact. NOTE: the older
C_TAW12_750 exam was retired by SAP on 31 July 2023 - do not build that one.

Turn 1: fetch the official objectives, list the topics with weights, report the
plan, and start topic 1. Turn 2 onwards: ONE topic per turn.

Rules:
- 150+ questions, 20-30 per lesson, one module per official topic group.
- Every question: 4 similar-length options, one correct index, difficulty 1-5,
  an explanation, four aligned optionReasons (95-120 characters, Correct:/Wrong:
  prefixes).
- Prompts 200-280 characters, scenario-grounded; explanations 200-260
  characters; the correct option never the longest or the shortest.
- Only real ABAP and SAP facts. No invented keywords, DDIC objects or
  transaction codes. No leaked exam material.
- Write the file back after every topic. Write ONLY valid JSON - never prose
  before or after the JSON.
- Keep the top-level keys with slug = "sap-abapd" and exam = "SAP-ABAPD". Touch
  no other file, never touch data\content-queue*.json, do not run git.

After every turn, run and report:
  cd /d C:\CertForge
  node tools\validate-content.mjs seed\courses\sap-abapd.json --strict
  node tools\gold-check.mjs seed\courses\sap-abapd.json
```

---

## 5. AWS Solutions Architect – Professional (SAP-C03) → `seed/courses/aws-solutions-architect-professional-c03.json`

```
Work on the real project at C:\CertForge (absolute paths only - ignore your
own local folder).

Read C:\CertForge\docs\EXAM_BUILD_SPEC.md first - it is the contract.

BUILD: AWS Certified Solutions Architect - Professional, exam version SAP-C03
  FILE: C:\CertForge\seed\courses\aws-solutions-architect-professional-c03.json
  (create it - it does not exist)
Use the CURRENT official SAP-C03 exam guide and its five domains:
  1. Cloud-native architecture design and implementation
  2. Security, compliance, and governance
  3. Cost-optimized architecture design
  4. Resilience, migration, and business continuity
  5. Operational excellence and automation
Include the new SAP-C03 material: generative AI and agentic AI (Bedrock,
AgentCore, RAG, Bedrock Guardrails), resilience engineering (Fault Injection
Service, Resilience Hub, Application Recovery Controller), post-quantum
cryptography, and the cloud-native patterns. Confirm the guide is the current
SAP-C03 version before you start.

Turn 1: fetch the guide, list the domains and their weights, report the plan,
and start domain 1. Turn 2 onwards: ONE domain per turn.

Rules:
- 150+ questions, 20-30 per lesson, one module per official domain.
- Every question: 4 similar-length options, one correct index, difficulty 1-5,
  an explanation, four aligned optionReasons (95-120 characters, Correct:/Wrong:
  prefixes).
- Prompts 200-280 characters, scenario-grounded; explanations 200-260
  characters; the correct option never the longest or the shortest.
- Only real, current AWS facts verified against AWS documentation. No invented
  services, parameters or limits. No leaked exam material.
- Write the file back after every domain. Write ONLY valid JSON - never prose
  before or after the JSON.
- Keep the top-level keys with slug =
  "aws-solutions-architect-professional-c03" and exam = "AWS-SAP3". Touch no
  other file, never touch data\content-queue*.json, do not run git.

After every turn, run and report:
  cd /d C:\CertForge
  node tools\validate-content.mjs seed\courses\aws-solutions-architect-professional-c03.json --strict
  node tools\gold-check.mjs seed\courses\aws-solutions-architect-professional-c03.json
```

---

## Why these five

- **CCNA (200-301)** — the entry point everyone starts from; the file is a
  62-question stub.
- **CCNP Collaboration (350-801)** — a full CCNP track with a clean slate.
- **SF-APPB** — Salesforce's app-builder path, high demand, nothing built.
- **SAP-ABAPD** — the SAP track's current ABAP exam (C_ABAPD). The older C_TAW12_750 was retired by SAP on 31 July 2023, so that is what we build instead.
- **SAP-C03** — the *current* AWS pro flagship (SAP-C02's last day was
  16 Nov 2026), and it is the version with the new AI/resilience content.

**Deliberately not included: the CCIE-\* exams.** Each CCIE track's written
exam is the same exam as the matching CCNP (CCIE Security's written part *is*
350-701 SCOR) plus a lab. Building "CCIE-SEC" as a separate bank would
duplicate CCNP-SEC's content and imply an exam code that does not exist. The
honest fix is to point the CCIE entries at their real written-exam codes —
say the word and I will retitle them (for example CCIE-SEC → "CCIE Security —
written exam 350-701 SCOR, plus lab") rather than have a model invent a
separate blueprint.

**One instruction that matters most: "Write ONLY valid JSON into the file."**
That single line is what a model breaks when it answers a chat prompt instead
of a file-writing prompt, and it is what cost us `ccnp-ent.json` three times.
