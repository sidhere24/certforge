# Blueprint repairs

What was wrong with the blueprint of record, what the vendor actually
publishes, and what was changed. Every fact here was read off the vendor's
own page on **21 October 2026**; the page is named so it can be read again.

## The three files that have to agree

| file | what it holds | who writes it |
|---|---|---|
| `seed/raw/EXAM_CONTRACTS.json` | the blueprint of record: the vendor's domains, the weights the vendor publishes, the item count, the time, the pass mark | the builders, from the vendor's page |
| `seed/raw/MICROSOFT_EXAM_CATALOG.json` | the registry: every exam the site knows about, and its currency | the builders, and the repairs below |
| `seed/courses/*.json` | the banks | the builders |

When they disagree, the site serves a bank that claims to follow a blueprint
it does not follow. `tools/check-blueprint.mjs` finds that, and
`tools/sync-pass-marks.mjs` fixes the numbers.

## What was wrong, and what the vendor says

### ISC2 — the pass mark, the item counts, and the CISSP outline

- ISC2's exam format and scoring page: *"You need a scale score of at least
  700 out of a possible 1,000 points to pass your cybersecurity exam."*
  Every ISC2 contract now says 700/1000. The CISSP contract said 750 and
  six contracts said in their notes that ISC2 publishes no pass mark at all.
  Both were wrong.
- The same page publishes the item counts as ranges: CC and SSCP 100–125
  items, CISSP and CCSP 100–150, the rest 125. The contracts record the
  floor, because that is what a mock should hold.
- The CISSP contract carried ISC2's **2027** outline. ISC2's own outline
  page says that outline takes effect on 15 April 2027, so the contract now
  carries the outline in force: Security and Risk Management 16%, Asset
  Security 10%, Security Architecture and Engineering 13%, Communication and
  Network Security 13%, Identity and Access Management 13%, Security
  Assessment and Testing 12%, Security Operations 13%, Software Development
  Security 10%.

### ISACA — three contracts carried an outline from years ago

The banks were right; the contracts were not.

- CISA, from ISACA's CISA exam content outline: Information Systems Auditing
  Process 18%, Governance and Management of IT 18%, Information Systems
  Acquisition, Development and Implementation 12%, Information Systems
  Operations and Business Resilience 26%, Protection of Information Assets
  26%.
- CISM, from ISACA's CISM exam content outline: Information Security
  Governance 17%, Information Security Risk Management 20%, Information
  Security Program Development and Management 33%, Incident Management 30%.
- CRISC: Governance 26%, Risk assessment 22%, Risk response and reporting
  32%, Technology and security 20%.

### ISACA — the pass mark and the exam length were wrong on every exam

ISACA's 2026 Certification Exams Candidate Guide says: *"ISACA uses and
reports scores on a common scale from 200 to 800 ... Candidates must
receive a score of 450 or higher to pass the exam"*, and for the exams
themselves: *"4 hours (240 minutes), 150 multiple-choice questions"*.

Our contracts said a pass mark of 700 out of 800 and a three-hour exam. Both
wrong, on CISA, CISM and CRISC alike. The contracts now carry 450 of 800,
240 minutes and 150 items.

The domains and their weights were right, and came from ISACA's own exam
content outline:

- **CISA**: Information System Auditing Process 18%, Governance and
  Management of IT 18%, Information Systems Acquisition, Development and
  Implementation 12%, Information Systems Operations and Business Resilience
  26%, Protection of Information Assets 26%.
- **CISM**: Information Security Governance 17%, Information Security Risk
  Management 20%, Information Security Program Development and Management
  33%, Incident Management 30%.
- **CRISC**: Governance 26%, Risk Assessment 22%, Risk Response and Reporting
  32%, Technology and Security 20%.

### EC-Council — the CEH had moved to v13

The contract carried CEH v11's ten domains with no weights. The current
version is v13, with nine domains that EC-Council weights on the
certification page: Information Security and Ethical Hacking Overview 6%,
Reconnaissance techniques 17%, System hacking phases and attack techniques
15%, Network and perimeter hacking 24%, Web application hacking 14%,
Wireless network hacking 5%, Mobile platform, IoT and OT hacking 10%, Cloud
computing 5%, Cryptography 5%. The weights sum to 101% because each is
rounded.

EC-Council still hosts the retired version's "Exam Blueprint v5.0" PDF, and
a search finds it first. It is the wrong document for a bank being built
today.

### CompTIA — three exams had moved on

- **CySA+** is now **V4, code CS0-004**, launched 23 June 2026: a maximum of
  85 questions in 165 minutes, passing score 750 on a scale of 100 to 900,
  and four domains — Security Operations 34%, Vulnerability Management 26%,
  Incident Response and Management 24%, Reporting and Communication 16%.
  V3 retires on 22 December 2026. The contract still carried V3's outline.
- **PenTest+** is now **V3, code PT0-003**, launched 17 December 2024: a
  maximum of 90 questions in 165 minutes, 750 on a scale of 100 to 900. The
  fifth domain is *Post-exploitation and lateral movement* (14%) — the
  contract said "Reporting and communication", which was wrong.
- **Security+** V7 (SY0-701) is in its retirement window: the English exam
  retires on 11 June 2027, the Japanese, Portuguese, Spanish and Thai exams
  on 13 August 2027. The successor is **Security+ V8, SY0-801**: General
  Security Concepts 16%, Threats, Vulnerabilities, and Attacks 24%, Security
  Architecture 19%, Security Operations 27%, Security Program Management and
  Oversight 14%.

### Microsoft — Azure Fundamentals was registered twice

The site had an entry for "Azure and AI Fundamentals" and one for "Azure
Fundamentals", and a bank for each. Microsoft retired AI-900 on 30 June 2026
and replaced it with AI-901; Azure Fundamentals is AZ-900 with three
domains.

The registry now holds one Azure Fundamentals entry (AZ-900, current, the
three domains Microsoft publishes: 25-30%, 35-40%, 30-35%), one Azure and AI
Fundamentals entry (MS-AI-901, current, the two domains Microsoft publishes:
40-45% and 55-60%), and no entry for the withdrawn MS-AZ-900.

### AWS — five bank files carried the short code instead of the registry's id

`SAA-C03`, `DEA-C01`, `DOP-C02`, `MLA-C02` and `SOA-C03` are the vendors'
codes; the registry's ids are `AWS-SAA`, `AWS-DEA`, `AWS-DOP`, `AWS-MLA` and
`AWS-SOA`. The live courses were right and the files were stale, which is a
trap: publishing a stale file would have unlinked the course from its exam.

## The pass marks

`tools/sync-pass-marks.mjs` carried 22 numbers from the contracts into the
registry and the database. The ones that were wrong on the site:

| exam | was | is |
|---|---|---|
| ISC2-CISSP | 750/1000 | 700/1000 |
| CT-SEC-PLUS (Security+ V7) | 70/900 | 750/900 |
| CT-CLOUD-PLUS | 70/900 | 750/900 |
| CT-NET-PLUS (Network+ N10-009) | 70/900 | 720/900 |
| CT-LINUX-PLUS (Linux+ XK0-006) | 70/900 | 720/900 |
| CT-DATASYS-PLUS | 70/900 | 700/900 |
| CT-AUTOOPS-PLUS (AT0-001) | 70/900 | 600/900 |
| CKA, CKAD | 70 | 66 |
| AZ-305, SC-400 | 70/1000 | 700/1000 |
| CT-A-PLUS | 675 | 675/900 |

## The weights in the module titles

Google publishes its weights with a tilde — "~18%" — and one bank had
dropped it. `tools/sync-module-titles.mjs` puts the contract's weight back
into the module title whenever the two disagree, and never invents a weight
a title did not claim.

## What is still open

- The OSCP bank is missing one of the nine modules OffSec publishes:
  Password Attacks. The builder is writing it.
- The CKS bank is being rebuilt against the Linux Foundation's blueprint.
- Security+ V8 (SY0-801) is being built. It is the current Security+ exam.
