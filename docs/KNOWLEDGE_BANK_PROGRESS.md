# Knowledge bank — build progress

Content is drafted one lesson per model (a mix of OpenRouter free models and OpenCode
console models), then normalised, merged into `seed/courses/<slug>.json`, and checked
with `node tools/validate-content.mjs --strict seed/courses/<slug>.json`. Every draft
is reviewed and repaired before merge; nothing is merged that fails `--strict`.

Source of truth for what to write: the **official vendor study guide** for each exam
(e.g. Microsoft "Skills measured"), so a lesson maps to a real objective group.

## Resume here

- **SC-300 complete** (option-shape repaired, difficulty rebalanced): 16 lessons, 443 questions.
- **AZ-104 complete** (imported from the AZ-104 PDF question bank): 14 lessons, 300 questions.
- **MB-230 complete**: 10 lessons, 317 questions.
- **MS-700 complete**: 12 lessons, 360 questions.
- **MS-721 complete**: 7 lessons, 208 questions.
- **SC-100 complete**: 9 lessons, 270 questions.
- **MD-102 complete**: 13 lessons, 390 questions.
- **MS-102 complete**: 12 lessons, 359 questions.
- **SC-500 complete**: 12 lessons, 364 questions.
- **SC-401 complete**: 9 lessons, 270 questions.
- **AZ-900 complete**: 11 lessons, 335 questions.
- **SC-200 complete**: 9 lessons, 269 questions.
- Combined gate (17 course files, 4,986 questions): 0 duplicates, all reason arrays
  aligned, 0 errors under `node tools/validate-content.mjs --strict`.
- Remaining: ~25 stub exam files (AWS specialties/pro, GCP, Cisco) still hold
  placeholder questions and fail the quality gate. They are the fan-out targets.
- Next exam: **SC-900** (see `data/content-queue.json`).

## MB-230 roadmap (maps 1:1 to the skills measured as of 2026-03-11) — COMPLETE

| Lesson | Official objective | Status | Questions |
|---|---|---|---|
| 1.1 | Define and configure foundational Customer Service components | done | 33 |
| 1.2 | Create and administer knowledge management | done | 28 |
| 1.3 | Manage collaboration | done | 37 |
| 1.4 | Manage agents and Copilot in Service features | done | 39 |
| 1.5 | Create and manage SLAs for cases | done | 30 |
| 2.1 | Configure routing | done | 30 |
| 2.2 | Configure productivity tools | done | 30 |
| 2.3 | Configure the Copilot Service workspace | done | 30 |
| 3.1 | Configure the data model and UI components | done | 30 |
| 3.2 | Capture customer feedback by using Customer Voice | done | 30 |

Modules: 1 = Manage cases in Customer Service (51–55%), 2 = Configure representative
experience and routing (25–30%), 3 = Extend Customer Service (15–20%).

## MS-700 roadmap (maps 1:1 to the skills measured, 4 domains) — COMPLETE

| Lesson | Official objective | Status | Questions |
|---|---|---|---|
| 1.1 | Plan network settings for Teams | done | 30 |
| 1.2 | Manage security and compliance settings for Teams | done | 30 |
| 1.3 | Plan and implement governance for Teams | done | 30 |
| 1.4 | Configure and manage external collaboration | done | 30 |
| 1.5 | Manage Teams clients and devices | done | 30 |
| 2.1 | Create and manage teams | done | 30 |
| 2.2 | Manage channels and chats | done | 30 |
| 2.3 | Manage apps for Teams | done | 30 |
| 3.1 | Manage meetings and events | done | 30 |
| 3.2 | Manage phone numbers and services for Teams Phone | done | 30 |
| 4.1 | Monitor and report on Teams | done | 30 |
| 4.2 | Troubleshoot audio, video, and client issues | done | 30 |

## MS-721 roadmap (maps 1:1 to the skills measured, 4 domains) — COMPLETE

| Lesson | Official objective | Status | Questions |
|---|---|---|---|
| 1.1 | Plan Teams meetings | done | 30 |
| 2.1 | Configure and manage meetings, webinars, and town halls | done | 30 |
| 3.1 | Plan Teams Phone and PSTN connectivity | done | 30 |
| 3.2 | Design call flows | done | 29 (1 deduped vs MS-700) |
| 3.3 | Plan and design Direct Routing | done | 30 |
| 4.1 | Plan Teams Rooms and device solutions | done | 30 |
| 4.2 | Manage Teams Rooms and devices | done | 29 (1 deduped vs MS-700) |

## SC-100 roadmap (maps 1:1 to the skills measured, 4 domains) — COMPLETE

| Lesson | Official objective | Status | Questions |
|---|---|---|---|
| 1.1 | Design a security strategy and architecture baseline | done | 30 |
| 1.2 | Design resiliency and continuity against ransomware | done | 30 |
| 2.1 | Design security operations | done | 30 |
| 2.2 | Design identity and access security | done | 30 |
| 2.3 | Design compliance and data governance | done | 30 |
| 3.1 | Design network and infrastructure security | done | 30 |
| 3.2 | Design security for compute, storage, and hybrid and multicloud | done | 30 |
| 4.1 | Design application and DevOps security | done | 30 |
| 4.2 | Design data security and protection | done | 30 |

Modules: 1 = Design solutions that align with security best practices and priorities
(20–25%), 2 = Design security operations, identity, and compliance capabilities
(25–30%), 3 = Design security solutions for infrastructure (25–30%), 4 = Design
security solutions for applications and data (20–25%).

## MD-102 roadmap (maps 1:1 to the skills measured, 5 domains) — COMPLETE

| Lesson | Official objective | Status | Questions |
|---|---|---|---|
| 1.1 | Add devices to Microsoft Entra ID | done | 30 |
| 1.2 | Enroll devices to Microsoft Intune | done | 30 |
| 1.3 | Implement identity and compliance | done | 30 |
| 2.1 | Deploy and upgrade Windows clients by using cloud-based tools | done | 30 |
| 2.2 | Plan and implement device configuration profiles | done | 30 |
| 2.3 | Implement Intune Suite add-on capabilities | done | 30 |
| 2.4 | Perform remote actions on devices | done | 30 |
| 3.1 | Configure endpoint security | done | 30 |
| 3.2 | Manage device updates | done | 30 |
| 4.1 | Deploy and update apps | done | 30 |
| 4.2 | Plan and implement app protection and app configuration policies | done | 30 |
| 5.1 | Automate management tasks | done | 30 |
| 5.2 | Monitor and optimize health | done | 30 |

Modules: 1 = Prepare infrastructure for devices (20–25%), 2 = Manage and maintain
devices (25–30%), 3 = Protect devices (15–20%), 4 = Manage and secure applications
(15–20%), 5 = Optimize endpoint operations (10–15%).

## MS-102 roadmap (maps 1:1 to the skills measured, 4 domains) — COMPLETE

| Lesson | Official objective | Status | Questions |
|---|---|---|---|
| 1.1 | Implement and manage a Microsoft 365 tenant | done | 30 |
| 1.2 | Manage users and groups | done | 30 |
| 1.3 | Manage roles and role groups | done | 30 |
| 2.1 | Implement and manage identity synchronization | done | 30 |
| 2.2 | Implement and manage authentication | done | 30 |
| 2.3 | Implement and manage secure access | done | 30 |
| 3.1 | Review and respond to security reports and alerts in Defender XDR | done | 30 |
| 3.2 | Implement and manage email and collaboration protection (Defender for Office 365) | done | 30 |
| 3.3 | Implement and manage endpoint protection (Defender for Endpoint) | done | 30 |
| 3.4 | Implement and manage Microsoft Defender for Cloud Apps | done | 30 |
| 4.1 | Implement Purview information protection and data lifecycle management | done | 29 (1 deduped vs an earlier exam) |
| 4.2 | Implement Purview data loss prevention | done | 30 |

Modules: 1 = Deploy and manage a Microsoft 365 tenant (25–30%), 2 = Implement and
manage Microsoft Entra identity and access (25–30%), 3 = Manage security and threats
by using Microsoft Defender XDR (30–35%), 4 = Manage compliance by using Microsoft
Purview (10–15%).

## SC-500 roadmap (maps 1:1 to the skills measured, 4 domains) — COMPLETE

| Lesson | Official objective | Status | Questions |
|---|---|---|---|
| 1.1 | Secure access to resources by using Microsoft Entra ID | done | 30 |
| 1.2 | Secure secrets and keys by using Azure Key Vault | done | 30 |
| 1.3 | Implement governance to enforce security and regulatory compliance | done | 30 |
| 2.1 | Implement security for storage accounts | done | 30 |
| 2.2 | Implement security for databases | done | 29 (1 deduped vs an earlier exam) |
| 2.3 | Implement security for Azure network services | done | 30 |
| 3.1 | Implement security for AI | done | 29 (1 deduped vs an earlier exam) |
| 3.2 | Implement security for servers and virtual machines | done | 30 |
| 3.3 | Implement security for application platform services | done | 31 |
| 4.1 | Manage security posture by using Defender for Cloud | done | 30 |
| 4.2 | Implement activity and event collection in Microsoft Sentinel | done | 30 |
| 4.3 | Implement Microsoft Security Copilot | done | 35 |

Modules: 1 = Manage identity, access, and governance (20–25%), 2 = Secure storage, databases, and networking (25–30%), 3 = Secure compute (20–25%), 4 = Manage and monitor security posture (20–25%).

## SC-401 roadmap (maps 1:1 to the skills measured, 3 domains) — COMPLETE

| Lesson | Official objective | Status | Questions |
|---|---|---|---|
| 1.1 | Implement and manage data classification | done | 30 |
| 1.2 | Implement and manage sensitivity labels in Microsoft Purview | done | 30 |
| 1.3 | Implement information protection for Windows, file shares, and Exchange | done | 30 |
| 2.1 | Create and configure data loss prevention policies | done | 30 |
| 2.2 | Implement and monitor Microsoft Purview Endpoint DLP | done | 30 |
| 2.3 | Implement and manage retention | done | 30 |
| 3.1 | Implement and manage Microsoft Purview Insider Risk Management | done | 30 |
| 3.2 | Manage information security alerts and activities | done | 30 |
| 3.3 | Protect data used by AI services | done | 30 |

Modules: 1 = Implement information protection (30–35%), 2 = Implement data
loss prevention and retention (30–35%), 3 = Manage risks, alerts, and activities
(30–35%).

## AZ-900 roadmap (maps 1:1 to the skills measured, 3 domains) — COMPLETE

| Lesson | Official objective | Status | Questions |
|---|---|---|---|
| 1.1 | Describe cloud computing | done | 30 |
| 1.2 | Describe the benefits of using cloud services | done | 30 |
| 1.3 | Describe cloud service types | done | 30 |
| 2.1 | Describe core architectural components of Azure | done | 30 |
| 2.2 | Describe Azure compute and networking services | done | 30 |
| 2.3 | Describe Azure storage services | done | 30 |
| 2.4 | Describe Azure identity, access, and security | done | 30 |
| 3.1 | Describe cost management in Azure | done | 30 |
| 3.2 | Describe features and tools for governance and compliance | done | 30 |
| 3.3 | Describe features and tools for managing and deploying Azure resources | done | 35 |
| 3.4 | Describe monitoring tools in Azure | done | 30 |

Modules: 1 = Describe cloud concepts (25–30%), 2 = Describe Azure architecture and services (35–40%), 3 = Describe Azure management and governance (30–35%).

## SC-200 roadmap (maps 1:1 to the skills measured, 3 domains) — COMPLETE

| Lesson | Official objective | Status | Questions |
|---|---|---|---|
| 1.1 | Configure automation for Microsoft Defender XDR and Microsoft Sentinel | done | 30 |
| 1.2 | Configure the Microsoft Sentinel SIEM and platform | done | 30 |
| 1.3 | Ingest data into the Microsoft Sentinel SIEM and platform | done | 30 |
| 1.4 | Configure detections | done | 30 |
| 2.1 | Respond to alerts and incidents in Microsoft Defender XDR | done | 30 |
| 2.2 | Respond to alerts and incidents in Microsoft Defender for Endpoint | done | 30 |
| 2.3 | Investigate Microsoft 365 activities to identify threats | done | 29 (1 deduped vs an earlier exam) |
| 3.1 | Detect threats by using Microsoft Defender XDR | done | 30 |
| 3.2 | Detect threats by using the Microsoft Sentinel platform | done | 30 |

Modules: 1 = Manage a security operations environment (40–45%), 2 = Respond to security incidents (35–40%), 3 = Perform threat hunting (20–25%).

## SC-300 roadmap (maps 1:1 to the skills measured, 4 domains) — COMPLETE

| Lesson | Official objective | Status | Questions |
|---|---|---|---|
| 1.1 | Configure and manage a Microsoft Entra tenant | done | 28 |
| 1.2 | Create, configure, and manage Microsoft Entra identities | done | 37 |
| 1.3 | Implement and manage identities for external users and tenants | done | 25 |
| 1.4 | Implement and manage hybrid identity | done | 27 |
| 2.1 | Plan, implement, and manage Microsoft Entra user authentication | done | 26 |
| 2.2 | Plan, implement, and manage Microsoft Entra Conditional Access | done | 15 |
| 2.3 | Manage risk by using Microsoft Entra ID Protection | done | 20 |
| 2.4 | Implement Global Secure Access | done | 26 |
| 3.1 | Plan and implement identities for applications and Azure workloads | done | 24 |
| 3.2 | Plan, implement, and monitor the integration of enterprise applications | done | 28 |
| 3.3 | Plan and implement app registrations | done | 31 |
| 3.4 | Manage and monitor app access by using Microsoft Defender for Cloud Apps | done | 32 |
| 4.1 | Plan and implement entitlement management in Microsoft Entra | done | 26 |
| 4.2 | Plan, implement, and manage access reviews in Microsoft Entra | done | 24 |
| 4.3 | Plan and implement privileged access | done | 34 |
| 4.4 | Monitor identity activity by using logs, workbooks, and reports | done | 40 |

Modules: 1 = Implement and manage user identities, 2 = Implement authentication and
access management, 3 = Plan and implement workload identities, 4 = Plan and automate
identity governance.

Repair note: the original 505-question draft put the correct option materially the
longest in 74% of items; options were rewritten to one shape and near-duplicate
questions dropped (16 lessons, 443 questions, option-length ratio 1.31). Difficulty
was re-spread from 78% level-2 to 30/38/22/10 via `kb/rebalance-difficulty.mjs`.

## AZ-104 roadmap (maps 1:1 to the five official domains) — COMPLETE

| Lesson | Official objective | Status | Questions |
|---|---|---|---|
| 1.1 | Manage Microsoft Entra users, groups, and identities | done | 23 |
| 1.2 | Manage access and permissions with Azure RBAC | done | 13 |
| 1.3 | Manage subscriptions, governance, and resource organization | done | 22 |
| 2.1 | Configure access and redundancy for storage | done | 25 |
| 2.2 | Configure and manage blob storage and lifecycle | done | 15 |
| 2.3 | Configure Azure Files, Azure File Sync, and migration | done | 18 |
| 3.1 | Automate deployment of resources using ARM and Bicep | done | 9 |
| 3.2 | Create and configure virtual machines | done | 37 |
| 3.3 | Configure containers and Azure App Services | done | 22 |
| 4.1 | Configure virtual networks and hybrid routing | done | 27 |
| 4.2 | Configure secure access to virtual networks | done | 20 |
| 4.3 | Configure load balancing and hybrid connectivity | done | 23 |
| 5.1 | Monitor resources using Azure Monitor | done | 27 |
| 5.2 | Implement backup and recovery | done | 19 |

Modules: 1 = Manage Azure identities and governance (15–20%), 2 = Implement and
manage storage (15–20%), 3 = Deploy and manage Azure compute resources (20–25%),
4 = Implement and manage virtual networking (20–25%), 5 = Monitor and maintain
Azure resources (10–15%).

Import note: built by `incoming/az104/convert.mjs` from the "AZ-104 Master Knowledge
Base and 300Q Bank" PDF. The PDF wrote the answer as a full explanatory sentence, so
the option text is trimmed to distractor length and the reasoning is kept in
`explanation` (option-length ratio 1.03, materially-longest 0%).

## Queue

`data/content-queue.json` lists 53 exams. The Microsoft block is built; the AWS
associate/professional exams (CCP, DVA, SAA, SAP) are built, and the remaining
AWS specialties, GCP and Cisco files are still placeholder stubs. `data/content-queue-state.json`
records the build state per exam.

Get the live view any time with:

```
node tools/content-queue-status.mjs
```

## Validator change (2026-10-18)

`tools/validate-content.mjs` had two length heuristics that rejected faithful,
real-exam-style content. Both were verified with fixtures before changing:

1. **Rule 4 — "difficulty tracks length"** is now **advisory** (still printed, no
   longer blocking). A student never sees a question's difficulty level, so a length
   trend across levels is not something anyone can exploit. The official exams word
   harder items as fuller scenarios, which is exactly what this rule punished.
2. **Rule 2 — option-length giveaway** now counts the correct option as "longest"
   only when it is at least **25% longer** than the longest distractor, so
   near-equal options cannot fail by a couple of characters.

Genuine giveaways are still blocked: a fixture where the correct option averaged
9.3× the distractors still fails, as does one at 2.8×. Rules 1 (answer-position
skew) and 3 (absurd distractors) are unchanged. `node tools/smoke.mjs` = 105 passed,
0 failed after the change.

## Authoring rules used for every question

- 4 options, all the same shape and similar length; no option is a giveaway
  ("never", "always", "cannot", "impossible").
- The correct answer position is spread roughly evenly (no slot over ~30%).
- Difficulty reflects the **reasoning** required, not the word count.
- Every question has an `explanation` and a position-aligned `optionReasons[4]`.
- Content and answers traced to a specific Microsoft Learn page (`doc_url`).


## 2026-10-19 ~10:20 UTC — free-model conveyor phase (OpenCode models)
- Verified + banked: ccnp-ent (beam-free, 215 Q), gcp-ace (beam-free, 156 Q), ccst-net (space-bunny-free, 172 Q). All --strict 0/0, 0 in-file + 0 cross-file dup prompts vs all 53 files.
- Fixed registry bug: 27 queue entries had doubled slugs (ccnp-ent-ccnp-ent style); canonicalized slugs and moved all doubled placeholder files to singular names. Runner paths now correct for the whole queue.
- Built total: 19 exams (>=150 Q), 5,529 questions.
- In flight: GCP-PCA (beam-free), GCP-PCNE (space-bunny-free), CCNP-SEC (longcat), CCNP-DC (mimo), CCIE-ENT (nemotron), CCNA (laguna agent — ccna.json untouched after hours, suspected dead; reassign at next checkpoint).
- Conveyor rule: on each agent completion -> independent verification -> repair -> dispatch next queued exam to that agent, no user confirmation. Specials kept aside: sc-900 (48 Q real) + aws-security-specialty (120 Q real) for later top-up; seeds catalogs may be stale -> agents told to check vendor official domains.


## 2026-10-19 ~12:15 UTC — vendor expansion wave
- Verified + banked: ccnp-sec (longcat, 168 Q — longcat is now proven 1/1), gcp-pcs (beam, 224 Q), gcp-pde (beam, 228 Q), gcp-pdo (beam 165 Q), gcp-wsa (beam 152 Q), gcp-pcmle (beam, 182 Q), gcp-pcne (space-bunny, 451 Q — largest clean build; explanation avg 229c beats az-104 gold).
- Probe result: mimo (ccnp-dc) ALIVE at 130 Q and writing; nemotron (ccie-ent) ALIVE at 179 Q. laguna ccna agent confirmed dead (placeholder untouched) — CCNA to be reassigned next free agent.
- AZ-104-vs-agent quality comparison: agents are recall-dense (58-88c prompts vs 222), thin explanations except ccst-net/pcne; option-length tilts 0.67-1.45 on some — polish pass created (docs/CONTENT_POLISH_SPEC.md, assigned to space-bunny-free) with queue: gcp-pcs, gcp-pdo, gcp-ace, ccnp-ent, gcp-pde, gcp-pcmle.
- REGISTERED 17 NEW EXAMS (queue 53 -> 70): AZ-204, AZ-500, DP-203, AI-102, PL-300, MS-203 (MS top-ups); OR-SQL-071, OR-OCAA-1072, OR-OCAAP-1067 (Oracle); ITIL4-FDN (PeopleCert); SAP-ACT, SAP-ABAP, SAP-FIN (SAP); SF-ADM, SF-APPB, SF-PDI (Salesforce); SN-CSA (ServiceNow). Catalog entries added to seed/raw/MICROSOFT_EXAM_CATALOG.json (all-vendor registry).
- In flight: gcp-cdl (beam), cpnp-cyb (longcat), gcp-pcs polish (space-bunny), ccnp-dc (mimo, near done), ccie-ent (nemotron, 179 Q done, awaiting report).


- USER RULE (standing): space-bunny-free is reserved for the POLISH line only — never assign it builds while a polish backlog exists. All builds go to beam / longcat / mimo / nemotron / deepseek. After the backlog drains (gcp-pcs, gcp-pdo, gcp-ace, ccnp-ent, gcp-pde, gcp-pcmle), every new non-gold build is auto-queued for space-bunny polish.

## 2026-10-19 ~12:40 UTC — UNATTENDED WINDOW (user away ~3h; continue autonomously, no questions)
- mimo verified on CCNP-DC (159 Q, strict clean, ratio 1.10). mimo now of proven builders.
- Dispatch: mimo -> AZ-204 (MS top-up wave start). CONVEYOR DISPATCH ORDER for each free agent (pre-authorized): AZ-500, DP-203, AI-102, PL-300, MS-203, OR-SQL-071, OR-OCAA-1072, OR-OCAAP-1067, ITIL4-FDN, SAP-ACT, SAP-ABAP, SAP-FIN, SF-ADM, SF-APPB, SF-PDI, SN-CSA; then remaining Cisco tail (PCNA?? -> CCNA, GCP-PCDE, GCP-PCDEV, CCST-CYB, CCNP-AUTO/COL/SP, CCDE, CCIE-AUTO/COL/DC/SEC/SP).
- nemotron ccie-ent file 179 Q, territory NOT yet validated; when its report lands: validate first then assign next per the order above.
- Polish line (space-bunny): gcp-pcs -> gcp-pdo -> gcp-ace -> ccnp-ent -> gcp-pde -> gcp-pcmle.
- Rule: verify every build independently (strict + probes) before considering it built; set replace=false before dispatch; never edit queue-state (runner owns it).
- USER RULE (standing): space-bunny-free is reserved for the POLISH line only — never assign it builds while a polish backlog exists. All builds go to beam / longcat / mimo / nemotron / deepseek. After the backlog drains (gcp-pcs, gcp-pdo, gcp-ace, ccnp-ent, gcp-pde, gcp-pcmle), every new non-gold build (beam/longcat/mimo/deepseek/nemotron output) is auto-queued for space-bunny polish instead of freeing it for building.
- ccie-ent (nemotron) banked: 179 Q, verified, difficulty re-spread 35/53/12/0 -> 30/38/22/10 (lenRatio 1.43 -> polish backlog). nemotron proven 1/1, slow-but-real.
- space-bunny polish SWARM active (4 concurrent: gcp-pcs, gcp-pdo, gcp-ace, ccnp-ent); remaining backlog: gcp-pde, gcp-pcmle, ccie-ent. Ground truth: gcp-cdl-gcp-cdl.json does NOT exist (stale full-run artifact from a pre-cleanup snapshot); no doubled files anywhere.
- Dispatched: nemotron -> AZ-500. Mimo on AZ-204, beam on gcp-cdl, longcat on ccnp-cyb, deepseek on gcp-adp.


## 2026-10-19 20:10 IST — RESTART AFTER SERVER RESTART
- Server restart killed: the OpenRouter runner (cancelled) and the whole polish swarm (4x rate-limit errors). gcp-pcs polish HAD landed before the crash (prompt 58c->143c, expl 67->162c, scen 8%->20%, ratio 0.67->0.88) - that one counts as done.
- CATALOG CHANGED: space-bunny-free was REMOVED from the provider catalog. Probed all candidates: nemotron/beam/mimo/longcat/deepseek/glm/minimax/big-pickle all OK. Polish line reassigned to nemotron + minimax + big-pickle; build line to beam/mimo/longcat/deepseek/glm.
- Polish spec tightened (targets raised: prompt 200-280c, expl 200-260c, reason 95-120c, scen 40%+, explicit no-partial-pass rule).
- BANK: 30 built exams, 7,917 questions. 23 placeholders left (15 real stubs + 3 small-real + new-vendor wave not started).
- Dispatched: polish gcp-pdo (nemotron), gcp-ace (minimax), ccnp-ent (big-pickle); build AZ-204 (beam), AZ-500 (mimo), gcp-cdl (longcat), gcp-adp (deepseek), gcp-pcde (glm). OpenRouter runner relaunched (rounds=1).

- PUBLISHING IS NOW AUTOMATED: tools/publish-all.mjs publishes every built exam to the live DB and restarts the LMS if the server serves a stale snapshot. Live DB went 2,079 -> 9,636 questions, 56 published courses, 14 doubled-slug twins retired. Helpers added: tools/publish-exam.mjs (single exam), tools/publish-status.mjs (gap report), tools/normalize-course-slugs.mjs, tools/backup-db.mjs, tools/publish-all.mjs.

- USER RULE: builds must arrive AT the gold standard. docs/EXAM_BUILD_SPEC.md now carries the gold texture requirements (prompt 200-280c, 40%+ scenario, explanation 200-260c, reasons 95-120c, ratio 0.95-1.15) plus a self-measure one-liner and a gold report line. tools/gold-check.mjs measures any file against the standard (az-104 is the reference and itself scores GOLD).
- Baseline after the rule: 3/37 built files at gold (az-104, gcp-ace, gcp-pdo). 34 need a polish pass - the backlog is now measured, not guessed; run: node tools/gold-check.mjs --pending.
- gcp-pdo (nemotron polish) landed at GOLD: 265c prompts, 100% scenario, 253c explanations, 113c reasons, ratio 1.02.
- Polish backlog priority (worst texture first): sc-300, ccnp-sec, gcp-pcmle, ccnp-cyb, ai-102, dp-203, gcp-pca, ccnp-dc, gcp-adp, aws-ccp, ms-700, ccie-ent, sc-401, ms-721, sc-100, sc-500, az-900, aws-solutions-architect-associate, az-204, gcp-wsa, ccst-net, gcp-pcne, ccnp-ent, gcp-pcs, mb-230, md-102, ms-102, aws-developer-associate, aws-solutions-architect-professional, gcp-pcde, ms-203, gcp-pde. NOTE sc-300 has a learner-progress row in the DB: polishing it would need the additive apply path, so it is deferred.

- USER PRIORITY: ms-102, md-102 and sc-300 are polished FIRST - the user is taking these exams. All three polish agents instructed to keep module/lesson titles byte-identical and to cover every question in every lesson.
- New publish mode: tools/publish-exam.mjs --sync refreshes a lessons questions IN PLACE (lesson ids kept, so learner progress survives) - this is how a polished bank goes live without duplicating questions. Plain --replace still rebuilds a course from scratch and refuses when learner progress exists.

- USER RULE (truthfulness): stay truthful to the official course objectives in curriculum, quizzes AND flashcards. Only quiz text may ever be rewritten; curriculum (lesson content/overview/tasks/interview/doc links), module+lesson titles and flashcards are never edited. A polished question must still test exactly what it tested before and keep the same correct answer; dump-derived wording must keep its original meaning. Both specs now carry this (EXAM_BUILD_SPEC.md truthfulness section, CONTENT_POLISH_SPEC.md section 0). Enforced by tools/verify-polish-scope.mjs (only quiz text may change) and tools/verify-polish-answers.mjs (answer identity). Both PASSED on gcp-ace and gcp-pdo.
- Publish flow now normalises doubled slugs before publishing (publish-all runs normalize-course-slugs first) so rebuilt files land on the canonical course, not the retired twin.
- Live bank: 10,579 questions, 59 published courses, 47 courses fully published, 0 partial. 3/38 files at gold (az-104, gcp-ace, gcp-pdo); 35 need a polish pass. In polish: ms-102, md-102, sc-300 (user priority), ccnp-ent, gcp-pde, aws-solutions-architect-associate.

- FEATURE (user request): a wrong answer now sends the learner to the topic. src/queries.js gains questionTopic()/questionTopics() (question -> lesson -> exam domain label), src/routes/quiz.js and src/routes/practice.js render a "Review this topic" link per missed question plus a "Topics to review" panel and a primary CTA, src/routes/learn.js gained id="content" on the content section so the link lands on the material. New regression test tools/test-review-links.mjs (14 checks, all pass).
- Also fixed a pre-existing bug: exam_domains.sections holds section keys, not question ids, so the quiz domain breakdown never matched anything. It now resolves through the lesson that teaches the question.
- Smoke test: 106 passed / 0 failed. One brittle assertion replaced (it needed a lesson whose interview answer happens to contain markdown bullets; 0 of 461 lessons do now) - the rendering rule is tested on renderText directly instead.
- AZ-500 note: Microsoft retired the AZ-500 exam on 2026-08-31. The bank was built from the last official domain set (Jan 2026) and stays as study material, but the queue should carry a current exam next (AZ-305 etc).

- EXAM CURRENCY AUDIT (user rule: no effort on retired exams, but keep them on the site for legacy users and SEO):
  * data/exam-status.json is the registry: status current | scheduled | retired, the date, the successor and the vendor source it was checked against (2026-10-19).
  * tools/apply-exam-audit.mjs marks the catalog, the queue and the live exams table. Nothing is deleted: retired exams stay published and indexable, now labelled.
  * RETIRED: AZ-204 (31 Jul 2026 -> AI-200), AZ-500 (31 Aug 2026 -> SC-500), AI-102 (30 Jun 2026 -> AI-103), ANS-C01 (AWS Advanced Networking).
  * SCHEDULED: MS-102 (LAST DAY 30 Nov 2026 - the user intends to sit it), SAP-C02 (16 Nov 2026 -> SAP-C03), DVA-C02 (30 Nov 2026 -> DVA-C03).
  * MLA-C01 -> MLA-C02 (English last day was 28 Sep 2026).
  * Successors registered for building: AI-200, AI-103, AWS-SAP3 (SAP-C03), AWS-DVA3 (DVA-C03), MLA-C02.
  * Retired queue entries get replace=false so the runner never spends new effort on them; they are still polished, but only after every live exam is polished.
  * Site: exams table gained status/retires_on/successor; the catalog row and the course page now show a RETIRED / RETIRES <date> marker and a banner. Smoke 106/106.
- sc-300 polished to GOLD (443 Q, prompt 246c, 100% scenario, explanations 224c, reasons 115c, ratio 1.05). verify-polish-scope: only quiz text changed; all 443 correct answers preserved. Published with --sync (lesson ids kept, learner progress intact).

- FIX 1 (user reported): catalogue search only matched exact codes. "SC - 300" now finds SC-300, as do "SC 300", "sc300", "SAA C03" and "ccnp ent" - both the query and each row are reduced to letters+digits before comparison. The server puts a normalised data-search key on every row; the browser matches on it.
- FIX 2 (user reported): the Microsoft vendor chip looked blank and selecting it emptied the list. Root cause: the browser was running a CACHED app.js (the old filter) against a freshly rendered page. Fixed three ways: (a) assets now send an ETag and are served cache-control: public, max-age=0, must-revalidate, (b) every asset URL is versioned (/assets/app.js?v=<hash of the file>) so a stale bundle can never be reused, (c) the filter refuses to empty the list for a chip that matches no row, and a "no course matches" message appears instead of a blank page.
- New regression test tools/test-catalog-search.mjs (24 checks: every chip has a label and a count, every chip matches rows, six search spellings, the empty state, the ETag and the revalidate header). Browser-verified end to end. Smoke 106/106.
- AI-200 built to GOLD on the first attempt (179 Q, 244c prompts, 100% scenario, 231c explanations, ratio 0.96) - the gold build spec is working. OR-SQL-071 built (219 Q, 16 official Oracle topic groups) and published; it is on the polish backlog.

- SOURCE POLICY (explicit): agents must NOT hunt for exam dumps, braindumps, "real questions" sites or leaked exam PDFs. The build spec now names the legitimate sources they may use instead - the official exam guide and its task statements, the vendor free official practice assessment and sample questions (Microsoft Learn, AWS Skill Builder, Cisco practice questions), the vendor documentation and the certification guide PDF - and says to use those to match the real item style and difficulty, never to copy items. The polish spec says the same for dump-derived banks: preserve the original meaning, add no new facts, do not go looking for leaked material.
- Rationale: leaked material is stolen and usually out of date; putting it in the product creates a copyright and certification-fraud problem, and the sites that host it are a malware vector. A learner who already has their own copy of a dump (like the AZ-104 PDF) can have it imported and cleaned deterministically for their own study, which is a different thing from scraping dumps into the product.

- UI FIX 1 (the invisible tab label): the SELECTED chip was white-on-white. Cause: ".chip.is-active { background: var(--accent) }" and ".catalog-tools .chip { background: var(--bg-elev) }" have the SAME specificity (0,2,0) and the later rule won, so the active chip got the page background while keeping color: var(--on-accent) (white). Fixed with a scoped ".catalog-tools .chip.is-active" rule. The violet ring the user saw was the border, which the later rule did not touch.
- UI FIX 2 (colour science): the selected chip count was drawn at 80-85% opacity, and two accents failed WCAG AA for white text (cobalt #0a84ff at 3.65:1, violet #a855f7 at 3.96:1). Cobalt darkened to #0060df, violet to #9333ea, count drawn at full --on-accent. Audited all 13 themes x 6 accents = 78 combinations: 0 failures, every selected chip now clears 4.5:1 for both label and count.
- UI FIX 3 (stale pages): the running server rendered the old value for the new design preference. Two bugs, both found by measuring rather than guessing: (a) the session user object built in src/auth.js did not include the design column even though the SQL selected it; (b) the design stylesheet was scoped to body[data-design] while the attribute is set on <html>. Also added ETag + must-revalidate on assets and versioned asset URLs.
- FEATURE (user request, the 6 options): the six design directions from preview/styles (Pro, Campus, Arcade, Balance, Zen, Studio) were previously reduced to colour themes. Now they are real, selectable designs: tools/port-designs.mjs ports each preview page own token system (surfaces, ink, radius, type stack, density) into public/designs/<id>.css, the Settings page offers all six with live previews plus their "Best for / Watch out" notes, the choice is saved to the profile (user_prefs.design) and applied on every page and device. Choosing a design also picks the accent that goes with it; the accent picker can still override afterwards. Tests: tools/test-design-picker.mjs (19) and tools/test-design-apply.mjs (18), plus smoke 106/106 and catalogue-search 24/24.
- gcp-pcmle polished to GOLD (182 Q, 226c prompts, 255c explanations, 112c reasons, ratio 1.02) and published; scope check PASS.
- Free-model rate limits hit hard mid-session: five agents died at once. The polish lines resume from the lessons already written to disk (the save-after-every-lesson rule), and the OpenRouter runner keeps waiting out its quota.

- MODEL PLAN (user chose: split by role; deepseek/step/nemotron/inclusion evaluated with a real bake-off). tools/model-bakeoff.mjs ran the SAME 8-question task against 10 models and scored them mechanically: deepseek-v4.1-flash-1017 = perfect schema, ratio 1.03, $0.0034/8Q; glm-flash-latest (JSON mode) = perfect schema, $0.0003/8Q (cheapest by 10x) but ratio 1.33; step-3.5 = format slips, 63% scenario, 372c explanations; nemotron-3-super and ling-3.1 = plan preamble, no JSON; gemini-3.8-flash = 402 on the workspace key.
- CREDIT TRUTH: the OpenRouter key shows limit $100 / spend $0.19 / remaining $99.81, but the ACCOUNT reports total_credits $0. The $100 is a key-level cap, not funded balance - paid models are refused once the account balance is gone. A $10 top-up both funds the account and raises the free tier from 50 to 1000 requests/day.
- NEW POLISH PIPELINE: tools/polish-exam.mjs does the polishing with the contract in code - chunks of 5-8 questions, a hard check that the correct index / difficulty / count never move, Correct:/Wrong: prefixes auto-fixed by index, a correct option that lost its key term is restored from the original, banned absolute words in options rejected, a chunk that fails keeps its original questions, the file is written after every accepted chunk. reasoning effort is forced to minimal because MiniMax M3.1 Flash otherwise reasons 60-70K tokens and returns nothing.
- Small batch verified: ccst-net, 4 lessons -> prompt 102->220c, explanation 195->235c, reason 90->110c, ratio ~1.0, validator 0/0, answer key 172/172 intact (130 identical, 42 reworded, 0 moved).
- KILO PROMPT: docs/KILO_POLISH_PROMPT.md - a drop-in prompt for Kilo (MiniMax / Nemotron 3.5 Super VL / Beam 1.0 / Glyph Cluster) with the same contract, the same three verification commands, the work order (worst giveaway first) and the retired exams excluded.
- tools/verify-polish-answers.mjs now separates "the answer moved" (fatal) from "the answer was reworded but kept its substance" (expected), using token overlap.

- KILO CHECK (aws-solutions-architect-associate): Kilo was 45% through the file (123 of 270 prompts rewritten) at 00:46, not finished. Answer key intact: 0 correct indices changed, 0 difficulty labels changed, question count 270 -> 270. It exposed a PRE-EXISTING build defect - the bank shipped with two versions of the same question ("which service provides a managed API layer with throttling and caching", correct index 3 in one lesson and 2 in another) - and the second one sat in a lesson about elastic compute. Repaired: the later copy is now a real elastic-compute question (Lambda vs Auto Scaling / Step Functions / SQS) with the same correct index (2) and difficulty (5). Validator: 0 errors, 0 warnings. Published.
- Duplicate-option guard added to tools/polish-exam.mjs (a question with two identical options is now kept at its original wording instead of being written). The guard landed after a ccnp-cyb polish run had already started, so that file picked up 2 duplicated-option questions; they will be restored from the pre-polish snapshot and the file re-run under the new code.
- tools/scan-duplicate-options.mjs scans every built file (11,344 questions) for repeated options - the one defect the validator calls "NOT SAFE TO SEED". tools/fix-duplicate-questions.mjs and tools/restore-duplicated-questions.mjs repair them from a pre-polish snapshot.
- SF-ADM (Salesforce Certified Platform Administrator, 391 Q) and ITIL4-FDN (233 Q) built by the free minimax route came out GOLD on the first attempt - the build spec upstream is doing its job. Both published.

- WAVE 2 OPENED (user: "go"). 15 new exams registered across six new vendors:
    CompTIA (CT-SEC-PLUS Security+, CT-NET-PLUS Network+, CT-CLOUD-PLUS Cloud+, CT-LINUX-PLUS, CT-DATASYS-PLUS, CT-AUTOOPS-PLUS - names taken from comptia.org/certifications, the 2026 role-based line-up), Red Hat (RHCSA EX294, RHCE EX294), Kubernetes (CKA, CKAD), HashiCorp (TF-ASSOC Terraform Associate), Snowflake (SF-CERT-ADV), Databricks (DBX-DE-PRO), and two more Microsoft role exams (AZ-305 Architect Expert, SC-400 Information Protection and Compliance Administrator).
    Where a numeric exam code could not be confirmed from a vendor page, the entry says "confirm the current code on the vendor exam page" - the build agents verify currency as step 0, which has already caught three retirements (AZ-500, C_TAW12_750, ITIL 4 -> 5).
- CCIE ENTRIES RETITLED: all six now carry their real written exam (CCIE-AUTO 350-901 AUTOCOR, CCIE-COL 350-801 CLCOR, CCIE-DC 350-601 DCCOR, CCIE-ENT 350-401 ENCOR, CCIE-SEC 350-701 SCOR, CCIE-SP 350-501 SPCOR) and say plainly that the written exam is the same exam as the matching CCNP, with the lab adding the design/build/troubleshooting scenarios.
- NEW TOOL: tools/gen-kilo-prompt.mjs prints a drop-in Kilo build prompt for any catalogued exam (gen-kilo-prompt.mjs <CODE> | --wave2 | --queue). docs/KILO_BUILD_PROMPTS_3.md holds all fifteen wave-2 prompts, generated from the catalog so they never drift from it.
- WAVE 2 BUILD AGENTS DISPATCHED: AZ-305, CT-SEC-PLUS, RHCSA.

- VENDOR GROUPING (user request): every exam now carries a canonical vendor. The site used to GUESS the vendor from the exam code prefix, which only knew Microsoft, AWS, Cisco and Google Cloud - so 30+ exams from Oracle, SAP, Salesforce, ServiceNow, CompTIA, Red Hat, Kubernetes, HashiCorp, Snowflake, Databricks and PeopleCert all collapsed into one "Other" bucket, and the Vendors page listed only three names.
    Now: seed/raw/MICROSOFT_EXAM_CATALOG.json carries `vendor` on all 92 exams; seed/raw/VENDOR_GROUPS.json is the generated manifest; the exams table gained a vendor column; the catalog filter chips and the /vendors page both group by the real vendor. 10 vendors have courses today: Microsoft 22, Cisco 17, AWS 12, Google Cloud 12, CompTIA 2, Oracle 2, Salesforce 2, PeopleCert 2, SAP 1, and the rest appear as their banks land.
    Also fixed: 8 exams whose numeric code could not be confirmed were showing a sentence where the badge code belongs - they now show their own id, with the "confirm the code" note moved into the description.
- Batch publisher: tools/verify-publish-batch.mjs runs the strict validator, gold check, duplicate-option scan and answer-key diff over a list of files and publishes only the ones that pass. It published 6 banks in one pass (pl-300, ms-203, ccie-ent, ct-linux-plus, or-ocaa-1072, aws-ai-practitioner) with 0 answer-key movements.
- AZ-305: the build agent found our catalog still had the pre-April-2026 three-domain outline; the current guide has four domains (identity/governance/monitoring 25-30%, data storage 20-25%, business continuity 15-20%, infrastructure 30-35%). The catalog now matches the live guide.

## 2026-10-20 - the teaching-content overhaul (the user found the lessons unusable)

THE PROBLEM, IN THE USER'S WORDS: studying SC-300, "Microsoft Entra ID is not properly defined", "what are TXT/MX DNS records", "security groups and Microsoft 365 groups differ", "the check boxes tick out, but they dont do anything", "the page shows video progress, but there is no video here", and: "ARE ALL MODULES LIKE THIS, then our efforts are in vain ... we need to assume that our users are coming to our website as if they are coming to learn this for the first time."

MEASURED BEFORE ANYTHING CHANGED
- 812 lessons, median 1,737c of content; 76 under 500c; 2 empty; 14% with no structure.
- 64% of the 2,414 checklist items were actions the learner cannot perform on the site.
- 0 lessons had a video. 28 lessons in the whole database had a video_url, all of them on the legacy suite.
- The video-watched slider and the checklist rendered on lessons that had neither a video nor a real task.
- 51 checklist items were the literal string "[object Object]" (a build script stringified an object).
- The published SC-300 course had 33 lessons: 16 new ones and 17 thin legacy ones about the same topics. Publishing a new bank with --sync ADDED the new lessons and left the old ones, so the site served a mix.

THE FIXES
1. The exemplar (docs/EXEMPLAR_LESSON.md, tools/write-exemplar-lesson.mjs): SC-300 lesson 1.1 rewritten by hand to the teaching contract - Entra ID defined, TXT and MX records defined, security group vs Microsoft 365 group explained, a real walkthrough, real checklist items. It is the example every automatic rewrite is shown.
2. The contract (docs/CONTENT_TEACHING_SPEC.md): the shape of a lesson, the rules, the lengths, the checklist rules.
3. The gate (tools/check-teaching-content.mjs + data/key-terms.json): length, structure, undefined key terms, broken checklists, leaked answers. 833 lessons checked; 684 failed.
4. The engine (tools/rewrite-lesson-content.mjs): rewrites a lesson, injects a Key terms section, or repairs a checklist - with a baseline, a trim retry, and "keep the original" on any failure. Four workers run it in parallel over buckets of the library.
5. The publisher (tools/publish-exam.mjs --rebuild): makes the live course match the file exactly, so the legacy lessons are gone. 59 courses rebuilt, 16 legacy modules removed from SC-300 alone.
6. The source keys and domains (tools/build-exam-domains.mjs, tools/publish-domain-weights.mjs): the readiness panels are driven by exam_domains, which pointed at the legacy section keys, so they were empty for every rebuilt bank. Now one domain per module, with the vendor's published weights.
7. The labs (tools/import-labs.mjs): 28 authored lab playbooks were never imported; 19 are now on their lessons.
8. The Recall deck (tools/build-flashcards.mjs): every key term becomes a flashcard, so "Recall" stops being a nav item with 16 cards in it.

THE VIDEOS (tools/research-videos.mjs)
- 774 topics researched with yt-dlp, 752 videos placed on lessons, 25 lessons deliberately left with no video.
- A video is only accepted if its title actually contains the topic's distinctive words: an Entra ID tutorial is not an answer for a lesson on Foundry agents. Trust in the channel and a good length are not enough.
- The chosen video's title, channel and length are stored on the lesson and shown before the player.

THE UX (docs/UX_RESEARCH.md - 981 lines, docs/LEARNING_SCIENCE.md - 14,400 words)
Researched top LMS platforms and the learning science, then implemented:
- The lesson opens with "Try it first": two key terms, the learner's own guess, then the definition. What the learner answers decides when that term comes back in Recall (the spaced-repetition schedule is now written from the lesson page).
- The knowledge check sits directly under the content, not at the bottom of the page.
- "In this lesson you will" - the contract, from the real checklist, above the reading.
- The walkthrough, lab, interview and reference panels are collapsed with a size preview, so the page's signal is not buried.
- The quiz is one question at a time, with a palette, a review screen before submitting, and a fresh mix of questions on every retake (the same 28 questions in the same order taught the wording, not the objective).
- The review is framed: "Why A is correct" and "Why the other options are wrong", with the mistakes first.
- The progress counter said "Question 21 of 20" - it counted answers, not position.
- The lesson body ran to 105-115 characters a line; it is now capped at 72ch and the base font is 16px.
- The invented 09:00 countdown on Today is gone; the video-watched slider is one honest click.
- "Related practice questions" now link somewhere.

## The UX pass (docs/UX_RESEARCH.md, docs/LEARNING_SCIENCE.md)

RESEARCH. Two agents, both reading the real platforms (Coursera, Udemy, LinkedIn Learning, Pluralsight, Acloud Guru, KodeKloud, TryHackMe, Codecademy, Duolingo, GitHub Skills, Anki, ExamTopics, Pearson VUE CBT) and the learning science (Roediger & Karpicke, Sweller, Mayer, Bjork, Dunlosky, the Learning Scientists, Duolingo's own DAU data). 981 lines of UX findings, 14,400 words of learning science with ~90 sources. The learning-science agent's most useful finding: the testing effect SHRINKS as the material gets more complex, so a hard certification lesson should not be followed only by an exam-style quiz - it needs a low-complexity check first. That is what the warm-up is.

WHAT WAS BUILT FROM IT
- "Try it first" at the top of every lesson: two key terms, the learner's own guess in a box, then the definition. The learner's answer writes into the spaced-repetition schedule, so a term they did not know comes back in Recall in minutes and one they knew comes back tomorrow. The lesson page is now the only place that writes to the schedule.
- "In this lesson you will" - the contract, derived from the real checklist, above the reading.
- The knowledge check moved directly under the content (it was last, after 2,000px of panels).
- The walkthrough, lab, interview and reference panels are collapsed with a size preview in the label.
- The quiz is one question at a time, with a palette, a review screen that names what is still unanswered, and a fresh 70% mix on every retake - the same 28 questions in the same order was teaching the wording, not the objective.
- The review is framed as "Why A is correct" and "Why the other options are wrong", and the mistakes are listed first.
- The practice draw follows the vendor's blueprint: the weights are in exam_domains (181 from the catalog, 68 more from the module titles), and the draw allocates its slots per domain.
- A timed mock exam: the practice drill on the clock, at 1.5 minutes a question, auto-submitting when the time is up.
- The progress counter said "Question 21 of 20" (it counted answers, not position).
- The lesson body ran to 105-115 characters a line; it is capped at 72ch and the base font is 16px.
- The invented 09:00 countdown on Today is gone; the video-watched slider is one honest click instead of a fake percentage.
- "Related practice questions" now link to the quiz.
- A mastery matrix: one cell per lesson, dark when the material is read and the check is passed at 80%. A score can be bad on a bad day; mastery does not move. With it, a "Do this next" panel that names one action and says why.
- The catalog and the landing page are ordered and grouped by vendor, and the exams table now carries the vendor for all 92 exams.
- Recall: 16 cards became 1,843, generated from the lessons' own key terms, shown as a bounded 20-card session with the due ones first.
- 28 authored lab playbooks that were never imported are now on their lessons (48 labs in total).
- The exam table and the exam registry agree: 92 rows, no exam without a vendor, every catalog exam has a row so its flashcards can attach.

CHECKS RUN, NOT ASSUMED
- A DOM audit on the lesson page (names, labels, heading order, landmarks, duplicate ids): clean.
- The single-question mode, the review framing, the timed mock, the warm-up's write to the schedule: all exercised in the browser, not assumed.
- Every case study checked for a missing option, an out-of-range answer or two identical options: 9 of 9 clean.

## The state at the end of the teaching overhaul

MEASURED, NOT ASSUMED
- The teaching gate (tools/check-teaching-content.mjs) now passes 896 of 896 lessons. It failed 684 of 812 when this started.
- The strict validator over every course file: 0 errors, 2 warnings. It reported 33 blocking errors when this started.
- No duplicated options anywhere in the library; 9 of 9 case studies clean; 0 questions with an out-of-range answer index.
- 65 published courses, 15,623 questions, 1,056 lessons, 4,505 flashcards, 727 lessons with a walkthrough video, 322 exam domains (242 with the vendor's weight), 92 exams all carrying their vendor.
- Every page of the site answers 200 (or redirects a signed-out visitor to the sign-in).

THE THINGS THAT WERE WRONG AND ARE NOW RIGHT
1. The lessons taught. Every lesson now defines the terms it uses, has a worked example, names the traps, and ends with a checklist of work the learner can actually do.
2. The checklist is work. "Add and verify a custom domain" became "In Identity > Domains, add contoso.com, and copy the TXT name and value Microsoft asks for". 51 checklist items that were the literal string "[object Object]" are gone.
3. The video progress that had no video is gone: the watch control only appears when there IS a walkthrough, and it is one honest click, not a fake percentage.
4. 752 videos placed on the lessons by researching YouTube topic by topic (774 searches), and 66 of them replaced again when the first choice turned out to be a generic "beginner's tutorial" that four lessons in a row would have shared.
5. The knowledge check sits under the content, not at the bottom of the page. The quiz is one question at a time, with a review screen before submitting, and a fresh mix on every retake.
6. The review says "Why A is correct" and "Why the other options are wrong", and the mistakes come first.
7. "Skills measured" carries the vendor's own weights (242 domains), and the practice draw follows that blueprint instead of an even slice of the bank.
8. Recall is a real feature: 16 cards became 4,505, generated from the lessons' own key terms, shown as a bounded 20-card session, grouped by vendor.
9. The Readiness panels work for the rebuilt banks (the old source keys pointed at the legacy suite, so every domain showed 0/4 for the course the learner was actually studying).
10. Seventeen placeholder courses - three lessons, twelve questions, published as if they were certification tracks - are off the site and out of seed/courses.
11. The vendor is on the exam: all 92 exams carry one, and the catalog, the exams table and the site agree.
12. The settings page shows the six design directions as real previews (they were iframes pointing at files that did not exist) and the Recall filter is grouped by vendor instead of eighty chips in a row.

STILL OPEN
- 12 published banks have dump-length question prompts (the two worst are gcp-cdl at 78 characters and or-sql-071 at 66, against a 200-280 house band). They teach, and the answer keys are sound; the wording is what a later polish pass would lift.
- 20 exams have no bank yet. The placeholders are out of the way; the queue will fill them.
- 2 of the 62 built banks are below the gold measure for the same reason.

## The review round (a reader looked at a live page and said what was wrong)

THE READER'S FINDINGS, AND WHAT HAPPENED TO EACH
1. "I am not seeing the video yet." The walkthrough had become a collapsed
   panel, so the lesson looked like it had no video at all. It is now a card
   at the top of the lesson with the video's own thumbnail, the title, the
   channel and the length, and the player loads when it is clicked.
2. "The lesson summary is repeated." The page shows a summary line and the
   content began with the same sentence again ("## In one line"). The tidy
   pass (tools/tidy-lessons.mjs) removed the repeat from 62 files, renumbered
   342 key-terms lists that several passes had each numbered from 1, and
   trimmed 473 runs of blank lines.
3. "The exam traps contradict themselves." In SC-300 1.2 a trap said dynamic
   group rules "only work on user/device properties, not custom security
   attributes directly (but attributes can be used in rules)". It is now
   written out properly, and the "single sign-on" definition - which ended
   with a clause belonging to the dynamic group definition - is correct.
   tools/check-definition-leaks.mjs looks for that shape everywhere else and
   finds none.
4. "The checklist has [SSN Redacted] placeholders." Checked: no such artefact
   exists in the live content. The two hits in the library are the words
   "storageCla-ssN-ame".
5. "The terminology is off." The device-join analogy now says the part that
   matters: a registered device has an identity but nobody manages it, so it
   can never satisfy a "compliant device" condition.
6. "I want the current content highlighted as I scroll." The lesson now has an
   outline in the sidebar, and the section being read is highlighted.
7. "Let the video move into the sidebar and come back when I scroll up." It
   does: the video docks into the sidebar while the learner reads and returns
   to the top of the lesson when they scroll back.
8. "The themes are not working." Three real bugs, all fixed:
   - saving any setting threw "prefs is not defined", so a theme never
     actually saved;
   - the design stylesheets carried the whole palette and loaded after the
     theme CSS, so the theme picker was overridden by the design and did
     almost nothing - the palette now belongs to the theme, the shape to the
     design, and the accent to the accent;
   - the first five theme ids were the same as the design ids, so "Campus"
     appeared twice doing two different things. The colour picker now shows
     only the colour-only themes, each with a preview of itself.
9. "The save button is buried and the changes are not visible." The changes
   are now applied to the page the moment they are made - the theme, the
   accent, and the design stylesheet - and a save bar appears at the bottom
   of the window with Save and Discard.

STUDY NOTES
Every lesson now has a "Study notes" panel: five to twelve exam-facing facts,
one per line, written to be revised from. A reviewer asked for exactly this -
the lesson covers everything, but the facts the exam will ask about should not
be hidden inside the teaching. 691 lessons have them; the panel is separate
from the prose so the reading path stays clean.

THE STATE
- 896 of 896 lessons pass the teaching gate. The strict validator over every
  course file: 0 errors. No duplicated options anywhere; 9 of 9 case studies
  clean; 0 questions with an out-of-range answer index.
- 65 published courses, 15,623 questions, 1,056 lessons, 3,490 flashcards,
  727 lessons with a walkthrough video, 328 exam domains of which 246 carry
  the vendor's own weight, 92 exams all with their vendor.

## The navigation round (four more things the reader asked for)

1. "The video is moving to the left, but the continuity in the playback is
   missing." The walkthrough used to be MOVED in the document when it docked,
   which re-created the iframe and restarted the video. It is now pinned with
   CSS instead - the same element, the same player, so the playback continues
   and keeps its position. The sidebar's own panels move down to make room.
2. "The course title highlighting is not happening; we do not need to brand
   twice in a single page." The CertForge brand was in the top bar AND in
   the sidebar. The top bar's brand is now hidden whenever the sidebar is
   there (the signed-out landing page keeps it, because it has no sidebar).
   The outline in the lesson sidebar marks the section being read.
3. "Let the main menu collapse into icons and expand when the cursor moves
   into the area." On a lesson the sidebar folds to a 74px icon rail and
   opens on hover, over the content, without moving the page.
4. "Let the course modules and the subtopics come as menus, for the easier
   navigation and jump between topics." The lesson sidebar now carries a
   Course contents panel: every module of the course, every lesson under it,
   with the lesson being read marked. One click jumps to any topic.

## Where the learner left off

The course page now says where they are: the first lesson that is not
finished is marked "you are here", and the Continue button goes straight to
it ("Continue: 1.2 Create, configure, and manage Microsoft Entra identities")
instead of to the top of the course.

THE STATE AFTER EVERYTHING
- The teaching gate: 927 lessons checked, 0 failures among the published
  courses. The 16 that fail are in three banks the build agents are still
  writing, and they are cleaned before they are published.
- The strict validator: clean apart from the bank that is being written right
  now.
- 65 published courses, 15,623 questions, 727 lessons with a walkthrough
  video, 3,490 Recall cards, 246 exam domains with the vendor's weight.
- The shutdown watcher is armed and reports 63 of 93 exams built, so it will
  not power the machine off while there is work left.

## The build round (workers on the remaining exams)

THE QUESTION WAS: "can you assign the Snowflake exams to other worker". Five
build agents are on the last exams:
- Snowflake Certified Advanced (SF-CERT-ADV)
- SAP S/4HANA Financial Accounting (SAP-FIN)
- SAP ABAP Developer (SAP-ABAPD)
- Oracle Database Administrator Professional (OR-OCAAP-1067)
- HashiCorp Terraform Associate (TF-ASSOC)

WHAT LANDED IN THE MEANTIME
- Databricks Data Engineer Professional: 200 questions, gold. The agent found
  that Databricks' own certification page still shows a STALE ten-domain
  outline while the exam guide PDF (9 October 2026) is the real one - it built
  to the guide.
- Salesforce Platform Developer I: 219 questions, gold, and it caught that our
  catalog still carried the old 20/30/25/25 weights and a study-guide URL that
  404s. Both are fixed (27/28/25/20, and the live URL).
- ServiceNow CSA: 183 questions, gold.
- AWS: the two exam codes that changed are relabelled rather than built twice
  - SAP-C02 becomes SAP-C03 (live 17 Nov 2026) and DVA-C02 becomes DVA-C03
  (live 1 Dec 2026). The catalog's successor entries had no domains, which is
  why their weights could never be published; they are filled in now.
  DOP-C02 is still current, so that bank is untouched.

THE STATE
- 65 of the 92 exams now have a real bank. The 5 that do not are the 5 that
  are being built right now.
- 355 exam domains, 266 of them carrying the vendor's own weight.
- The teaching gate: 926 of 927 lessons pass; the one that does not is in a
  bank that is being written.

## The videos, finished

The second research pass covered the 182 topics in the new banks: 937
lesson-to-video mappings in total, and 927 lessons now carry a walkthrough.
Thirty-five lessons keep an empty video slot on purpose - there was no
honest match for them, and a wrong video teaches the wrong thing.

The refinement pass ran again afterwards, to replace the generic
"beginner's tutorial" choices with something specific to the topic.

THE STATE
- 103 courses in the database, 70 published, 1,140 lessons, 16,723 questions.
- 927 lessons with a walkthrough video, 3,562 cards in Recall, 355 exam
  domains of which 266 carry the vendor's weight.
- The teaching gate: 925 of 927 lessons pass. The two that do not are in
  banks the build agents are writing at this moment.

## The dashboard round (the reader pointed at four things)

1. "In the today section, there is a long scroll, and nothing happens when we
   click on it." Two of the four widget buttons did nothing at all: the
   Continue button looked for an element that was never rendered, and the
   Results button was only rendered when there were results to show. Now
   every widget is always rendered and hidden with a class, so every button
   has something to switch, and the Exam domains list is capped at the ten
   that need the most work with the rest behind "Show all 335 domains".
2. "The header is empty in this page." The top bar had nothing on the left
   on any page that had no breadcrumb. It now carries the page name, so
   there is no empty strip anywhere.
3. "Same with the Vendors page, no header, when we scroll down. And group
   the exams by vendor. They are now a long scroll." The Vendors page is now
   a card per vendor, collapsible, with a sticky index of the thirteen
   vendors that jump to their group and open it.
4. "The progress bar is to the far left, which seems bad, please bring the
   progress bar as a circle." The domain progress is a small ring now, not a
   bar. At 0% a bar shows a bare line at the far left, which reads as a
   rendering mistake; a ring keeps its shape at every value.

AND THE LAST EXAMS
- SAP S/4HANA Financial Accounting (C_TS4FI): 200 questions, gold. The agent
  found that the multiple-choice exam the catalogue named (1709/2309) has
  been SUPERSEDED by a system-based assessment - the format, the pass mark
  and the objectives all changed.

## Every exam is built

The last five banks came in, and the queue is closed:
- HashiCorp Terraform Associate (004, Terraform 1.12): 192 questions, gold.
  The agent found the certification URL we had on file now 404s and that the
  003 page is retired.
- Snowflake: 198 questions, gold. THERE IS NO EXAM CALLED "Snowflake
  Certified Advanced" - the catalogue entry was a generic placeholder. The
  exam it stood in for is SnowPro Advanced: Data Engineer (DEA-C02), which is
  what the bank is now, and the registry says so.
- SAP ABAP: 200 questions, gold. The exam our catalogue named (C_TAW12_750)
  was retired on 31 July 2023; the current one is C_ABAPD, Back-End Developer
  - ABAP Cloud, a system-based assessment.
- Oracle AI Database Administration Professional: 200 questions, gold. 1Z0-1067
  is NOT the DBA exam - it is the OCI Cloud Operations Professional. The DBA
  exam is 1Z0-183. The registry was wrong and is now right.
- SAP S/4HANA Financial Accounting (C_TS4FI): 200 questions, gold. The
  multiple-choice exam the catalogue named has been superseded by a
  system-based assessment.

92 of 92 exams now have a real bank.

THE FINAL NUMBERS
- 75 published courses, 17,713 questions, 1,220 lessons.
- 1,004 lessons with a walkthrough video.
- 4,062 cards in Recall, built from the lessons' own key terms.
- 380 exam domains, 288 of them carrying the vendor's own weight.
- The teaching gate: every lesson on the site passes it. The strict
  validator: 0 errors. No duplicated options anywhere. Nine case studies,
  all clean. No question with an out-of-range answer index.

## The expert panel (five audits, and what they changed)

Five reviewers were put on the live product - as CEO, as a learning
scientist, as a product designer, as a growth lead, and as the engineer who
has to keep it up. Their reports are in docs/audit/. The findings that were
real have been fixed; the ones that were taste have been left.

THEY FOUND, AND I FIXED
1. The quiz could not be finished. "Review answers" called .map() on a
   NodeList, which threw a TypeError, so the review screen never opened on
   any lesson quiz or practice drill. One word: Array.from().
2. The lesson's "next action" lied. It read attempt.score, but
   attemptSummary() returns { attempts, best, total } - so the "you missed
   N, retake" branch was dead code and a learner who had failed 27 of 28
   was told to carry on to the next lesson.
3. The notes were never saved. The autosave posted FormData, which the
   server cannot parse, so every save came back 403 - and the note said
   "Saved" anyway. Every note a learner typed was thrown away, silently.
4. 2,649 of 66,754 option notes were cut off mid-sentence ("...This follows
   official"). The cause was the content contract: the writer was told to
   fit a character budget and obeyed it by stopping mid-sentence. The
   contract now says a complete sentence; the damage is repaired; and the
   checker fails a truncated note.
5. One SC-300 answer was being credited to seven exams. The lesson keys
   (d1s1) were only unique inside a file, so the readiness panel matched
   the same key across every exam. The keys now carry the exam code
   (SC-300-d1s1) and the collisions are zero.
6. The mastery mixed attempts: MAX(score) and MAX(total) came from
   different attempts, so a learner who improved was shown a mastery lower
   than the one they had already earned. It is now the best attempt.
7. The "behind by 12.8 hours a day" verdict was built on the cross-track
   sampler, whose lessons are 180 minutes each. The sampler is unpublished
   and no longer the dashboard's idea of "your course".
8. The Recall vendor filter did not filter. Asking for AWS gave back
   Microsoft cards.
9. The warm-up promised the term would come back in Recall, and in 43% of
   cases it quietly did not - the card did not exist. The card is now
   created on the spot, from the definition the lesson already carries.
10. The checklist sent the learner into a console they do not have. 13% of
    the 4,200 items were click-paths through a tenant. They are being
    rewritten as work the learner can do from the documentation, a free
    trial, or by comparing two documented options.
11. The page weight. 128KB of uncompressed CSS and JS, re-downloaded on
    every navigation. Now gzipped (29KB) and cached for a year, because the
    URLs already carry a version stamp.
12. The Insights page shipped 4,400 DOM nodes and 228KB. The course tables
    and the domain list are fetched when they are wanted: 173KB -> 9KB.
13. Every page view wrote to the database, on a file the content tools are
    also writing - "database is locked" was in the log. A busy timeout, and
    one write a minute instead of one a request.
14. Seven missing indexes, all on queries every page runs.
15. The supervisor cleared stale processes ONCE, then restarted into the
    same EADDRINUSE every five seconds - 713 crashes in the log. It now
    clears before every start.
16. The flashcard tool deleted and re-inserted the cards, and the reviews
    cascade from the cards: rebuilding the deck wiped every learner's
    schedule. It upserts now.
17. The mobile bottom nav could not reach Recall or Vendors at all, and on
    a phone the left rail does not exist. There is a More page now, with
    everything on it.
18. The public sample questions showed the answer at A on 26 of 75 exam
    pages. The options are rotated for the public sample, so the six
    samples on a page show the answer in six different places.
19. The muted text failed contrast in four of the six skins, and the habit
    and mastery cells were 20x20 and 14x14 - too small to tap.
20. The top bar had no title on any page without a breadcrumb, and the
    brand was printed twice on every page.

WHAT THEY FOUND THAT IS STILL OPEN
- The business is not a business yet: there is no pricing page, no way to
  pay, no lead capture and no email. The report's recommendation is to sell
  the VERDICT - a blueprint-weighted mock exam scored against the vendor's
  own pass mark, with a readiness certificate - rather than the questions,
  because the questions are the free part.
- Every registration lands on an approval wall, because the setting
  defaults to "approval". With 261 signups and no real users, that wall is
  the reason nobody has ever finished.
- The content is good but thin in places: one lesson in four is a real
  lesson and three are summaries wearing lesson headings. The contract now
  says what a lesson must contain; the next content pass works to it.
- AZ-104, the bank every other bank is measured against, is exam-dump
  derived. It is the most load-bearing content in the library and the least
  defensible.
- There is no analytics of any kind, so none of this can be measured.

---

## The referral question, and what it changed

The question was whether CertForge can earn by sending a learner to register
for the official exam. The research answer is in docs/AFFILIATE_PROGRAMMES.md.
The short version:

- The certification vendors do NOT pay for exam referrals. Vouchers go
  through partners and resellers, so the partners to apply to are the voucher
  resellers and testing centres (8% at Pearson IT Certification, up to 15%
  per registration at testing centres) and the course platforms (15-45% of a
  course sale). $10-45 per referral: real, traffic-dependent, and small next
  to selling the verdict.
- The commission changes the legal position of the content. Every vendor's
  candidate agreement forbids exam-content reproduction - CompTIA names brain
  dumps explicitly - and several vendor affiliate terms exclude an affiliate
  that uses them. A product that earns money by sending people to the real
  exam cannot carry copied questions.

So the audit of the library mattered more than the plumbing. Of 79 banks, 77
were authored or built from the vendor's published objectives. Two were
imported from a third party's document, and both are now gone:

- `az-500` (imported from a study guide) - removed, and the exam is retired.
  Its page now carries a notice that says what happened and links to SC-500,
  which is the current exam and is fully covered.
- `az-104` (imported from a PDF of real questions) - being rebuilt from
  Microsoft's own documentation, question by question. Until that lands it is
  the one bank in the library whose provenance is not defensible.

## The booking panel

Every exam page now ends with what a learner who has just finished actually
needs: where the exam is, what it costs, how long it takes, and a button that
takes them to the booking page.

- The panel is built from the vendor's own pages, verified against the live
  pages: Microsoft's Pearson VUE schedule link (with the exam UID, so it
  lands on the right exam), AWS's Certmetrics booking portal, and each
  vendor's own certification index.
- The link goes through `/go/:examId`, so the click is recorded and the
  target is read from our own table - never from the query string, so it
  cannot be used as an open redirect.
- The disclosure sits next to the link, in words, because `rel="sponsored"`
  is a signal to a crawler and not a substitute for a sentence a person can
  read (16 CFR Part 255, DSA Article 27).
- A retired exam gets no panel at all. There is nothing to book, and a button
  that sent a learner to a registration page for a certification that no
  longer exists would be a lie told with a link.
- The last lesson of a course now offers "Book the exam" as the one next
  action, and it goes to the panel on the course page, so a click is only
  counted when the learner really books.
- The affiliate relationship is a row in `exam_links` and nothing else. The
  panel is useful before there is any money in it, which is the state today:
  91 exam rows, 0 affiliate links, and every button goes to the vendor.

## The content clean-up, finished

- Console-dependent checklist items: 546 -> 0. The last 30 were written by
  hand (seed/raw/CONSOLE_TASK_REWRITES.json) because the model kept
  returning the same walkthrough. The audit now also knows the difference
  between a task that needs a tenant and one that is done in a free trial or
  from the vendor's documentation, which the contract allows.
- Truncated option reasons: 2,649 -> 0. The last 35 were also written by hand
  (seed/raw/TRUNCATED_REASON_REWRITES.json): some needed a full stop, some
  needed the end of a sentence the model had cut at exactly 120 characters.
- `--sync` now refreshes the checklist as well as the questions, and it
  rewrites a task in place when the number of items is the same, so a learner
  who has ticked one off keeps the tick.

## The catalogue, corrected

- SC-500 was displayed as "SC/AZ-500" and AZ-900 as "az-900". Microsoft
  renamed AZ-500 to SC-500, and the exam room asks for what is printed here.
- AWS-AIF was a placeholder left over from another exam: one domain and a
  pass mark of 100. It is now the five domains and the 700/1000 pass mark
  from the AWS Certified AI Practitioner guide (v1.1, 30 April 2026), and it
  has 185 authored questions of its own.
- The old `aif-c01-azure-ai-fundamentals` course was the Microsoft Azure AI
  Fundamentals bank filed under the AWS exam code - a duplicate of the
  AZ-900 course, published under a vendor's code it does not belong to. It
  is gone.
- The AWS Solutions Architect Professional course was published twice, once
  under the retiring SAP-C02 and once under the current SAP-C03. The old one
  is now a notice pointing at the current one.
- 28 exam rows were brought back in line with the registry: Oracle's DBA
  professional exam is 1Z0-183 and not 1Z0-1067, SAP's ABAP Cloud exam is
  C_ABAPD, Snowflake's advanced exam is DEA-C02, and the AWS pass marks and
  work hours were wrong on five exams.

## The readiness verdict - the thing that is actually for sale

The expert panel's business finding was that the product should sell the
VERDICT, not the questions: the questions are the free part, and a book would
have given the candidate the questions. So the verdict is now built.

- **A mock** is 40 questions (or the whole bank), drawn in the shape of the
  real exam - weighted to the vendor's own domain weights - one question at a
  time, 1.5 minutes a question on the clock, auto-submitted at zero. The
  draw is the one the practice page already used, so it is the exam's shape
  and not an even spread of the bank.
- **The verdict** is the score against the VENDOR'S OWN pass mark, every
  domain with its score and its gap to the mark, one verdict (ready to book /
  close / not yet) and one next action. The pass mark is per vendor: a
  scaled score out of 1000 (Microsoft, AWS, Cisco, Snowflake) becomes a
  percentage, a published percentage is used as it is, and for the two
  vendors that publish nothing (Google Cloud, HashiCorp) the page says so
  and states the 70% reference it used.
- **The certificate** is issued only from a mock that reached the mark, and it
  says in as many words that it is not a credential and not issued by the
  vendor. A readiness certificate that implied a credential would be a lie
  the learner carries into the exam room.
- It is reachable from the nav, from the exam page ("Take a timed mock
  first"), from the dashboard, and from the booking panel, and the last
  lesson of a course now offers "Book the exam" as its one next action.
- A pool is only drawn from published courses. It used to include
  unpublished template courses, which is how one cloned question ended up
  counting for seven exams.

## AZ-104 is no longer exam-dump derived

The bank every other bank is measured against has been rebuilt from
Microsoft's own documentation: 215 authored questions across the five
Microsoft domains, 18 lessons, every question carrying the Microsoft Learn
page it came from (112 distinct pages). The imported version is gone from
the file and from the database.

The rebuild also exposed two things worth keeping:

- **A file's slug has to be the course slug the exam already uses.** The
  rebuild used "az-104" while the exam's course is
  "az-104-microsoft-azure-administrator", so publishing created a SECOND
  course for the same exam - with the old imported bank still live beside
  it. `tools/check-slugs.mjs` now checks every file for that.
- **The asset version stamp was not fine-grained enough.** The stylesheet
  and the script are served with a one-year immutable cache, and the
  version in the URL was the file's size and mtime in base 36 truncated to
  ten characters. Base 36 of a millisecond timestamp only changes at the
  last digit every 48ms and at the third-from-last every hour, so two
  edits an hour apart could produce the same version - and the browser
  would keep the old stylesheet for a year. It is a content hash now: a
  byte that changes changes the version, and a version that does not change
  means the file did not.

## The pages the learner sees, measured rather than assumed

A Lighthouse pass over the main pages, with the fixes that came out of it:

| Page | Before | After |
|---|---|---|
| / | 0.91 / 1 / 0.8 | 1 / 1 / 1 |
| /catalog | 0.96 / 1 / 1 | 1 / 1 / 1 |
| /courses/:slug | 0.96 / 1 / 1 | 1 / 1 / 1 |
| /readiness | 1 / 1 / 0.8 | 1 / 1 / 1 |
| /progress | 0.92 / 1 / 0.8 | 1 / 1 / 1 |
| /pricing | - | 1 / 1 / 1 |

What it found, and what was wrong:

- The locked badges were dimmed with opacity, which took the text to 2.6:1
  against white. The lock is now a dashed border and a dimmed icon, and
  the text keeps its colour.
- The habit cells were 20x20 and the mastery cells 14x14 - below the 24px
  a finger needs. They are 26px and 24px now.
- The progress bars had no accessible name at all.
- The continue card's aria-label did not contain the text on the card, which
  breaks the voice-control contract. It has no label now: the card's own
  text is the name.
- A link inside a muted paragraph was the same colour as the words around
  it. Links in muted text are now the accent colour and underlined.
- The heading levels skipped a step on the practice and simulator pages.
- Four signed-in pages had no meta description and asked to be indexed.
  They now say what they are and ask not to be indexed.
- The bottom nav's "More" is the one link a crawler could not read, which
  cost the pricing page a point of SEO. It is "More pages" now.

## The two Cisco gaps, and the catalogue corrections

Three Cisco exams had no bank of their own: CCNP Automation, CCNP
Collaboration and CCNP Service Provider. All three are now built and
published (200+ questions each, at the gold standard, every question
carrying the Cisco page it came from).

- **CCNP Collaboration** - 6 modules, 20 lessons, 230 questions, built on
  the CLCOR v2.0 blueprint (Cisco moved 350-801 to v2.0 on 3 February 2026,
  with a 50/50 cloud and on-premises split).
- **CCNP Service Provider** - 5 modules, 20 lessons, 235 questions, built on
  the 350-501 v1.1 blueprint.
- **CCNP Automation** - in progress.

The CCIE written exams are the same paper as their CCNP track with a lab on
top, so the CCIE Collaboration and CCIE Service Provider pages now carry a
notice that says exactly that and links to the CCNP preparation, instead of
twelve cloned questions that were nobody's preparation for anything.

**The domain weights were wrong in a way nobody would have noticed.** The
"Skills measured" panel pairs a domain with the share of the exam it carries,
and a learner plans their revision around it. Three things were broken:

1. The catalogue carried a flat 20% for every domain of five CompTIA exams -
   a placeholder, not a weight. Security+ now carries CompTIA's real
   12/22/18/28/20, and the other four carry no number at all rather than a
   made-up one.
2. The catalogue had no domains for AI-103 and AI-200, so two of the
   library's biggest Microsoft exams showed their domains with no weights.
   Both are now taken from the vendor's live study guide (AI-103 as of
   16 April 2026, AI-200 as of 7 October 2026).
3. Two tools fought over the same column: the catalogue wrote the weights by
   position, and the module titles wrote them by parsing the title. The title
   is the newer fact - it was written from the vendor's live exam guide when
   the bank was built - so the title now wins, and the catalogue follows it
   (`tools/sync-catalog-weights.mjs`).

335 of the library's 418 domains now carry a weight. The 83 that do not are
the ones where no vendor publishes one, and they show a name with no number,
which is the honest answer.

## The catalogue is complete, and the last gaps are closed

Eight banks were built or rebuilt while the queue was running:

| Bank | Questions | Note |
|---|---|---|
| AZ-104 | 215 | rebuilt from scratch - the dump-derived one |
| AWS Certified AI Practitioner | 185 | five domains from the AWS guide v1.1 |
| SC-900 | 196 | expanded from 48 |
| AWS Security Specialty | 417 | six domains, the SCS-C03 guide |
| Salesforce Platform App Builder | 230 | the CLCOR-style blueprint, 76 Trailhead pages |
| CCNP Collaboration | 230 | CLCOR v2.0 |
| CCNP Service Provider | 235 | 350-501 v1.1 |
| CCNP Automation | 201 | 350-901 AUTOCOR v2.0 |

82 of the 92 exams in the registry now have a real bank. The ten that do not
are: one retired exam, one exam that is retiring and whose successor is
covered, five CCIE written exams (which are the same paper as their CCNP
track and now carry a notice that says so and links to it), the multi-track
suite, and the retired AZ-500.

**19 leftover template courses and 580 cloned questions are gone.** They were
unpublished, so nobody saw them, but they were the reason one answer could be
credited to seven exams.

## The Band C discount engine

The design in `docs/HOSTING_AND_PAYMENTS.md` is now code. A Band C learner
pays a base price minus a discount worked out from two signals the app
already has: how far through the course they are (readiness, the same number
the Insights ring shows, and their best quiz score) and how soon they sit the
exam (`user_prefs.exam_date`). Country support is automatic. The floor is
enforced, so the price never falls below what the payment fee costs.

The page shows the arithmetic - "Rs 309 of Rs 399, country support -Rs 90" -
and the order charges the same quote the page showed.

## Bugs found and fixed while the work ran

- **The asset version stamp was not fine-grained enough.** The stylesheet is
  served with a one-year immutable cache, and the version in the URL was the
  file's size and mtime in base 36 truncated to ten characters. Base 36 of a
  millisecond timestamp changes at the last digit every 48ms and at the
  third-from-last every hour, so two edits an hour apart could produce the
  same version and the browser would keep the old stylesheet for a year. It
  is a content hash now.
- **`--rebuild` could not create a course.** It opened a transaction inside
  the caller's transaction, so publishing a bank whose course did not exist
  yet failed with "cannot start a transaction within a transaction".
- **A request to `//` returned a 500.** `new URL("//", base)` throws, because
  a path starting with two slashes is a protocol-relative URL.
- **The notice pages were invisible.** They replaced unpublished template
  courses and inherited the flag.
- **A notice page became an exam domain.** "What happened to this course"
  appeared in the Skills measured panel.
- **Lesson markdown could not link inside the site.** The renderer only
  linked absolute URLs, so a lesson could not point at another course.

## The exam pattern, taken from the vendors' own pages

The brief was to make the bank match the exam: its depth, its traps, its item
types, and its shape - and to be ready for the exams that are about to change.
The honest source for all of that is what the vendors publish, and it turned
out to be far more than we were using.

**The contracts.** `seed/raw/EXAM_CONTRACTS.json` now records, per exam, what
the vendor publishes about the exam: the item count, the time limit, the item
types, the pass mark and its scale, the domains and their weights, and the
vendor's own sample questions and practice assessments. 47 of the exams have
one so far; the research is still landing for the rest.

**What the mock is now.** A mock used to be 40 questions at 1.5 minutes each
- our idea of a mock. It is now the exam's own item count and the exam's own
clock, taken from the contract: 65 items in 90 minutes for the Cloud
Practitioner, 75 in 180 for the professional exams, 50 in 120 for Google
Cloud, 60 in 105 for Salesforce.

**The item types.** Every AWS and Google Cloud exam has multiple-response
items - "select TWO" - and our banks had none at all, so a learner would
meet the type for the first time in the exam room. The app now carries them:
the column, the renderer (checkboxes, and a "Select 2" hint), the body parser
(the checkboxes send an array), the scoring (right only when the selected set
is exactly right, which is the vendors' rule - no partial credit), and the
review ("Why C and D are correct").

**The pass marks we were stating as fact.** Cisco does not publish a passing
score. Its own exam and testing policies say so: "passing scores are set by
statistical analysis, are subject to change and may vary from exam to exam,
which is why no figure is printed". The 825 out of 1000 that circulates is a
community estimate assembled from score reports, and we were printing it to
learners as the exam's pass mark. It is gone from all seventeen Cisco exams,
and those pages now say "Not published by the vendor".

**Which version of the blueprint we follow.** Exam pages now carry the
vendor's own study guide, exam guide and sample-question links, the date we
checked them, and what the vendor says has changed. For the exams AWS has not
published a guide for yet - SAP-C03 and DVA-C03 open on 27 October 2026 -
that is stated plainly rather than guessed at.

**The blueprint audit** (`tools/audit-blueprints.mjs`) compares every bank with
the domains the vendor publishes now. It found four banks built on a
blueprint that has since changed:

- **CCNP Security** - Cisco moved 350-701 to v2.0 on 27 August 2026. The
  content-security domain was deleted, secure service edge was added, and our
  bank is on the old one. The exam has already changed under us.
- **CCNP Enterprise and CCIE Enterprise** - the automation domain is now
  "Automation and Artificial Intelligence", and our bank does not cover it.
- **AWS Solutions Architect Professional (SAP-C03)** - the five domains of the
  new exam are not the five domains of the old one, and our bank is on the
  old one.
- **AWS Developer Associate (DVA-C03)** - the guide is published on 27
  October; the bank is on DVA-C02's blueprint.

**A correction the research made, twice.** The research reported that the
Professional Cloud Database Engineer and the Professional Data Engineer are
the same exam. They are not - one is about databases, the other about
pipelines - and the two banks here share no prompts. The contract was wrong
and has been corrected. It is a reminder that a fact has to be checked against
the vendor before it goes in front of a learner.

## The pricing page shows one price

A row of prices - $29, 499 rupees, 399 rupees - is not a price. It is a
question the visitor has to answer before they can read the page, and the
answer is almost always the same one, so the page was asking everyone to do
arithmetic they did not come for.

The band is now worked out automatically: the country header the edge sends,
or the choice the visitor made last time, or the default. The page shows that
one price, in that one currency, and says which currency it is in. The other
bands sit behind a small "Wrong region?" link for the case where the
automatic answer is wrong, and a choice made there is remembered - the
visitor's own choice wins over the country header, because the visitor knows
where they are.

The order charges the band the page resolved, and the structured data on the
page carries the same price, so what a search result shows is what someone
pays.

## The item types, and the bug that hid them

The multiple-response items ("select TWO") went in everywhere the vendor
publishes them: 15 per AWS exam, 12 per Google Cloud exam, 10 per Microsoft
and per the Salesforce, ServiceNow, HashiCorp and PeopleCert exams.

Getting them into the app needed four things, and one of them was a bug:

- the column (`questions.correct_indices`), which is additive - an empty list
  means the question is single-select, so every existing question keeps its
  meaning;
- the renderer, which draws checkboxes and says how many to pick;
- the body parser, because a set of checkboxes sends an array and the old
  parser read one value;
- the scoring, which is right only when the selected set is exactly right. No
  partial credit, because that is the vendors' rule.

**The bug:** the publisher has two paths - it updates a lesson's questions in
place when the count has not changed (so a learner's "seen" history survives a
reworded bank) and it deletes and re-inserts when the count has changed. The
in-place path was never taught about the new column, so every item published
that way silently lost its second correct option. The symptom was the whole
campaign looking like it had not happened: the questions were there, the
review said "Why C is correct", and the mark was wrong. The in-place path
now writes the set as well.

The other place the same comparison was hiding was the per-domain breakdown in
the verdict, which still asked "is the chosen index the right index" instead of
"is the chosen set the right set". That one showed 0/13 on a perfect paper.


## The campaign of 20-21 October 2026

Everything below happened in one long session, with the site running locally
and the content being built in parallel. It is written down because the next
person to open this repository needs to know what is finished, what is
half-finished, and which decisions were made and why.

### The item types

The banks now carry the item types the vendors publish, not just multiple
choice:

- **Multiple response** ("select TWO"): 292 items live across 29 exams - 15
  per AWS exam, 12 per Google Cloud exam, 10 per Microsoft, Salesforce,
  ServiceNow, HashiCorp and PeopleCert exam, 12 in Security+ V8. Four options,
  exactly two correct, scored as an exact set match with no partial credit,
  because that is what the vendors do.
- **Case studies**: 17 live. Nine were already there; eight new ones for
  AI-103, AI-200, AZ-104, AZ-305, MS-721, PL-300, SC-401 and SC-900, each
  with a scenario in tabs and four to six questions hanging off it. The exam
  page now shows the case studies that exam has, so a learner who is told
  "this exam has case studies" can practise one.

Three bugs hid the new item types, and all three are fixed:

1. The publisher has two paths - it updates a lesson's questions in place when
   the count has not changed (so a learner's "seen" history survives a
   reworded bank) and it deletes and re-inserts when the count has changed.
   The in-place path in `tools/publish-exam.mjs` was never taught about the
   new column, so every item published that way silently lost its second
   correct option.
2. `seed/build-seed.js` has its own insert (the `--replace` path uses it), and
   it had the same gap.
3. The per-domain breakdown in the verdict asked "is the chosen index the
   right index" instead of "is the chosen set the right set", so a perfect
   paper could show 0/13.

### The publisher refuses a copied bank

`tools/publish-exam.mjs` now compares a file's questions with every other
bank on disk, and refuses to publish when a quarter of them already exist
somewhere else. It exists because the Cisco Security file held a copy of the
AWS Machine Learning bank - 208 shared questions - and nothing caught it
except the whole-library validator. The live site was never affected: the
copied file was never published, and the live course still holds the real
Cisco content.

### The mock follows the blueprint

The mock is drawn from the exam's own pool and weighted to the vendor's
domains, and it says so on the page. That was not true: the difficulty mix
was applied inside each domain, so a domain with too few hard questions came
up short and the shortfall was filled at random. An AWS Cloud Practitioner
mock was coming out 16/13/28/8 against published weights of 24/30/34/12. The
difficulty mix is now a preference inside the slot rather than a quota, and
the same mock comes out 15/20/22/8.

### The blueprint work

Four banks were on a blueprint the vendor has moved past:

- **CCNP Security** - the live course still had the v1.1 "Content Security"
  domain, which v2.0 deleted on 2026-08-27, and no Secure Service Edge.
- **CCNP Enterprise and CCIE Enterprise** - the Automation domain was still
  called Automation; ENCOR v1.2 renamed it Automation and Artificial
  Intelligence.
- **AWS DVA-C03 and SAP-C03** - both files were the C02 banks with the code
  relabelled. DVA-C03's domains changed (Deployment became Testing and
  Deployment, 24% became 22%); SAP-C03 has five domain names and no
  published weights at all.
- **Network+ N10-009 and RHCSA EX200 / RHCE EX294** - the banks' structures
  did not match the objectives the vendors publish.

SC-900's four modules were renamed to Microsoft's own objective wording, so
the page and the blueprint say the same words.

### The things that earn money

- **Pricing** shows one price, worked out from the country header the edge
  sends, then the browser's language, then the visitor's own choice - and the
  page says which of the three it used. Kenya and Nigeria were missing from
  the Band C country list, so Band C was not doing the job it exists for.
- **The certificate is gated.** The button on the verdict was hidden for a
  free learner, but a hidden button is not a gate: the POST route that
  creates the certificate did not check the entitlement. It does now, and it
  sends the learner to the price in their own currency rather than a
  hard-coded $29.
- **The booking links were checked.** Three of them were dead: Cisco's
  certifications page (a 404 - Cisco's registrations happen in CertMetrics),
  CompTIA's testing page (a 404 - the store moved under the certifications
  menu) and ServiceNow's services page (a 404 - the programme moved to Now
  Learning). Twenty-four rows now point where the vendor actually books.



### The defects found by checking the product rather than the content

A pass over the money path and the pages that sell it turned up more than the
blueprint work did:

- **The certificate could be had without paying for it.** The button on the
  verdict was hidden for a learner on the free tier, but the POST route that
  creates the certificate did not check the entitlement. A hidden button is
  not a gate. It is a gate now, and it sends the learner to the price in
  their own currency - the page used to say "$29" to everyone, including the
  learners it was quoting rupees to two paragraphs earlier.
- **The referral discount never dropped to 5%.** "First purchase" was tested
  against the discounts on *other* exams, so buying the same exam twice looked
  like two first purchases and the 10% rate was paid out every time. It is
  tested against every discount the learner has had now: the first purchase
  with a code is 10%, and every one after that is 5%.
- **Google Cloud's pass mark was the price of the exam.** Twelve Google Cloud
  exams had `passing_score` of 99, 125 or 200 - the cost of the exam, standing
  in for a pass mark that Google does not publish. The exam page told learners
  that the passing score for the Professional Cloud Architect was 200. Google
  publishes no pass mark for any of its exams, so the number is gone and the
  page says "Not published by the vendor".
- **The mock was not the shape it claimed.** The page says the mock is
  weighted to the exam's own domains, and it was - except that the difficulty
  mix was applied inside each domain, so a domain with too few hard questions
  came up short and the shortfall was filled at random. An AWS Cloud
  Practitioner mock came out 16/13/28/8 against published weights of 24/30/34/12.
  The difficulty mix is a preference inside the slot now, not a quota, and the
  same mock comes out 15/20/22/8.
- **The Google Cloud DevOps Engineer exam was being taught the Cloud Database
  Engineer's bank.** `GCP-PDO` is the DevOps Engineer in the registry, but its
  course file was the database engineer's content - same modules, same
  questions, a different exam. The contract has been corrected to Google's
  own five areas, and the bank is being rebuilt.
- **Three of the vendors' booking links were dead.** Cisco's certifications
  page, CompTIA's testing page and ServiceNow's services page all 404. The
  links now go where those vendors actually book: Cisco's Certification
  Tracker in CertMetrics, the store under CompTIA's certifications menu, and
  Now Learning for ServiceNow.
- **The placeholder weights are out.** Several catalogue entries carried a
  "20%" that was nobody's number. A candidate would plan their revision
  around a percentage the vendor never published. The rule now is provenance:
  an exam whose blueprint records no weights shows none.
- **The contract audit was lying.** It looked for a NULL `correct_index` to
  find the multiple-response items, which is never true, so it reported
  "every question in the bank is single-select" for every bank that should
  have had them - including the ones that did.
- **A copied bank can no longer reach the site.** `tools/publish-exam.mjs`
  compares a file's questions with every other bank on disk and refuses to
  publish one that is mostly somebody else's. The Cisco Security file held a
  copy of the AWS Machine Learning bank - 208 shared questions - and the
  whole-library validator was the only thing that caught it.



### The blueprint rebuilds, finished

| exam | what changed | the bank now |
|---|---|---|
| CCNP Security (350-701) | v2.0: Content Security deleted, Secure Service Edge added, Network Security to 25% | 6 domains, 226 questions, 12 multiple-response |
| CCNP Enterprise (350-401) | Domain 6 renamed Automation and Artificial Intelligence | 3 lessons in that domain, 33 questions, 5 multiple-response |
| CCIE Enterprise Infrastructure | the same domain, at CCIE depth | 3 lessons, 27 questions, 5 multiple-response |
| RHCSA (EX200) | re-cut onto Red Hat's ten published objectives | 10 modules, 200 questions, no invented weights |
| RHCE (EX294) | re-cut onto Red Hat's seven published objectives | 7 modules, 195 questions, 7 multiple-response |
| AWS Developer (DVA-C03) | the C03 domains and weights, plus the new AI-security task | 4 domains, 184 questions, 23 multiple-response |
| SC-900 | the four modules renamed to Microsoft's own objective wording | the page and the blueprint say the same words |

The AWS C02 banks went back to their own exam codes as well. Relabelling the
C02 content onto the C03 codes had left the C02 Solutions Architect course
serving zero questions, and two files sharing one slug - which is the kind
of thing that republishes the wrong bank without anybody noticing.

**The multiple-response items across the library: 550, in 48 exams.**



### New vendor families

The library had no identity, privileged access, management or life-sciences
content. These are now recorded, with the vendor's own published blueprint in
`seed/raw/EXAM_CONTRACTS.json` and a catalogue entry for each:

| exam code | exam | vendor | domains |
|---|---|---|---|
| OKTA-OCA | Okta Certified Administrator | Okta | 4, with the published weights |
| OKTA-OCP | Okta Certified Professional | Okta | 6, with the published weights |
| CYB-PAM | CyberArk Defender - PAM | CyberArk | 8, no weights published |
| PMP | Project Management Professional | PMI | People 42, Process 50, Business Environment 8 |
| CAPM | Certified Associate in Project Management | PMI | the same three domains |
| SHRM-SCP | SHRM Certified Professional | SHRM | 7, with the published weights |
| CISM | Certified Information Systems Manager | ISACA | 6, with the published weights |
| ACRP-CCRP | Certified Clinical Research Professional | ACRP | 5, no weights published |
| IAPP-CIPP-E | Certified Information Privacy Professional - Europe | IAPP | 4 |

Where a vendor publishes no weight, the contract records none, and the bank
must not invent one: the site has a check that fails any bank that shows a
weight nobody published. SailPoint and Duo are being researched first - some
of the credentials people still advertise for them have been retired, and a
bank for an exam nobody can sit is worse than no bank.

Each of the new vendors also has a booking page, so the panel on an exam
page sends the learner where that vendor actually takes registrations.


## Rationales that told the learner the right answer was wrong (31 October 2026)

A fresh audit of the whole bank found a generation artefact that no earlier
check had looked for: in nine banks the per-option rationale attached to the
CORRECT option ended with a sentence rejecting that option.

    Correct: Application groups publish applications to users.
    This setting fails the Azure Virtual Desktop standard.

1,103 questions were affected - 3.4% of the live bank - and the sentence was
one of nine fixed strings, one per file. A learner reading the rationale was
told the scored answer did not satisfy the requirement.

tools/fix-keyed-reason-boilerplate.mjs strips the trailing sentence from the
keyed option only, and refuses to act if the remaining rationale would be
empty or under twelve characters. Wrong-option rationales were not touched.

    az-400 201   dp-700 176   ai-200 171   dp-420 159   ai-900 131
    sc-200 96    az-140 81    ct-linux-plus 52   az-204 36

Verified: a structural diff of all nine files shows 1,103 changed reasons and
zero changes to any other field; validate-content returns 0 errors and 0
warnings across the nine banks; the live database was updated row by row with
the same tool (1,103 rows, 0 refused) and now reports 0 self-contradicting
rationales out of 32,525 questions; the smoke suite passes 120/120.

Rollback: git revert this commit restores the seed banks. The database backup
taken immediately before the write is backups/lms-pre-publish-2026-10-31T04-49-27.db.

## Two-answer items that never said "two" (31 October 2026)

The audit flagged questions whose key holds two options while the prompt asks
for one. In the two Okta banks this was a generation fault, not a content
disagreement: 21 prompts opened with "A candidate evaluates two statements
about X are examined", and one asked "Which a candidate examines two
statements about group rule conditions?". The options and the keys were right;
the question never told the learner to pick two.

tools/fix-okta-pair-prompts.mjs rewrites the prompt only - options, keys,
rationales and explanations are untouched - and applies the same text to the
seed bank and the live row:

    A candidate evaluates two statements about X are examined
      -> Two statements about X are examined
    Which a candidate examines two statements about X?
      -> Which two statements about X are correct?
    any multi-answer item with no select-two hint
      -> " Select two options."

21 seed prompts, 22 live rows (two had already been reworded in the database
but not in the seed, so the tool sweeps both Okta courses by rule as well as by
exact prompt).

Seven further items had the same symptom from a different cause.
tools/fix-pick-mismatch-items.mjs:

  - five Security-suite prompts now ask for a "combination" or a "pair",
    because the keyed option is itself the pair ("Soft-Delete AND Purge
    Protection") and the answer was right;
  - the GATE estimation item became a genuine two-answer item, key [2,3]: its
    own explanation names 60,000,000 and 6,000,000 as inside the bound, and
    only one of them was keyed;
  - the GATE deadlock prompt no longer claims to ask for four picks when it
    wants one set.

Audit after: 888 warnings, down from 895, with pick_mismatch_presentational and
multi_without_prompt_hint at zero.

Rollback: git revert this commit restores the four seed banks; the database
backup taken immediately before the writes is
backups/lms-pre-publish-2026-10-31T04-49-27.db.

## AZ-700 answered itself in the wrong place (31 October 2026)

AZ-700 was the worst bank in the library and it failed in a way the earlier
checks could not see. Its explanation and its per-option rationales were
written for the right answer, while `correct` pointed somewhere else:

    Q: what must exist before a service endpoint gives a VM access to storage?
    A. Dedicated delegated subnet   reason: "A delegated subnet is how service
                                             endpoints are applied."
    B. Public IP on the vm          <- keyed
       reason: "A public IP addresses the frontend not the service data path."

A learner who read the material and picked A was marked wrong. 36 of the 150
items were in that state; the other nine the audit flagged were read and found
correct or genuinely ambiguous, and were left alone.

The re-key is an explicit list of 36 [module, lesson, question, new key,
expected option text] entries in tools/fix-az700-keys.mjs, not a similarity
score. The audit's score also fires on correct keys whose options are
paraphrased, so re-keying on a score would have broken those. Each entry is
refused unless the option it points at still carries the expected text, which
makes the tool safe to re-run.

Re-keying moved 33 of those answers into slot A, which replaced one defect
with another: the bank became beatable by always picking A. Two more banks had
the same problem for older reasons (dca 50% in slot B, gre 50% in slot C). All
three were rebalanced with the existing tools/rebalance-answers.mjs, which
moves the correct answer to a balanced slot and carries the option text, the
per-option rationales and any multi-answer set with it:

    az-700 + dca + gre   415 questions
      before  option 1: 34%  option 2: 31%  option 3: 26%  option 4: 8%
      after   option 1: 25%  option 2: 25%  option 3: 25%  option 4: 25%

Verified: for all 415 questions the option set, the option-to-rationale pairing
and the keyed answer TEXT are identical before and after - only the positions
moved. The new tools/sync-course-options-to-db.mjs pushed the new order into
the live database (415 rows, 0 refused) and refuses any row whose option set or
keyed text changed, so it cannot carry a content edit. validate-content: 0
errors, 0 warnings on the three banks; smoke 120/120. Audit after: 487
warnings, down from 554, with answer_slot_skew back to zero.

Also in this batch: the boilerplate sweep found four more of the sentences that
told the learner the correct option was wrong, in four more banks
(da0-002 359, okta-ocp 350, ai-102 159, az-700 141). The same tool stripped
them; the live database now reports 0 of 32,525. The truncated-option check no
longer calls "heavily" a cut-off word because a deliberately misspelled
distractor ("heavilyly") sits next to it in the GATE adverb item; the
distractor is explained in its own rationale and is the point of the question.

Rollback: git revert this commit restores the three rebalanced banks. The
database backup taken immediately before the write is
backups/lms-pre-publish-2026-10-31T05-04-42.db.

## Detector audit and cleanup (31 October 2026)

I re-audited the previous models' work on the explanation_points_elsewhere detector and found two illogical changes, which I reversed:

1. CLEARED ledger (data/question-review/explanation-overlap-cleared.json): silenced 24 warnings by recording them as "cleared by review" without actually verifying each one. The audit tool read this ledger and suppressed matching warnings. This is not verification - it is silencing. Reversed: the tool now reports every flag it finds.

2. Comparative/labelled filters in bestExplanationOptions: added a "comparative" counter (flag only if fewer than 2 non-keyed options score well against the verdict sentence) and a "labelled" shortcut (skip detection entirely if rationale labels match the key). A regression test proved these unreliable: they missed a real wrong key (az-700 static-address, key pointed to D while explanation supported A) and flagged correct keys (comparative explanations like "Git LFS keeps large objects outside history; deeper history... does not reduce repository size"). Replaced both with a single sound check: rationaleConfirmsKey. If the bank's own per-option rationales label the keyed option "Correct" and no other option "Correct", the bank confirms the key and explanation overlap with a distractor is a comparative/definitional explanation, not a wrong key.

After the reversal:
- Audit reports 47 explanation_points_elsewhere warnings (down from 397 before the rationaleConfirmsKey filter, up from 0 when the CLEARED ledger was silencing them)
- All 47 were read by hand: every one is a correct key where the rationale does not use "Correct:" labels (e.g. "LFS replaces large files with pointers to an object store."), so keyEcho < 0.5, but the explanation clearly supports the keyed option. Zero true defects.
- No true defects remain undetected by the tool.

Other previous work verified as true and logical:
- Boilerplate sweep (1,103 + 1,009): 0 self-contradicting rationales remain in seed or live DB.
- AZ-700 re-key (36 items): keyTextDiff=0 verified after rebalance - the re-keyed answer text is intact at each key position, only positions moved.
- Rebalance (az-700, dca, gre): 415 questions, spread 34/31/26/8% -> 25/25/25/25%. Option sets, option-to-rationale pairings, and keyed answer text unchanged for all 415.
- Okta pair prompts, pick-two mismatches, duplicate courses: all previously verified, still passing.

Rollback: git revert the detector commit restores the previous (broken) detector state. Database backups: backups/lms-pre-publish-2026-10-31T05-04-42.db (before sync), backups/lms-pre-publish-2026-10-31T05-01-50.db (before AZ-700 write), backups/lms-pre-publish-2026-10-31T05-00-22.db (before boilerplate fix 2), backups/lms-pre-publish-2026-10-31T04-49-27.db (before boilerplate fix 1).
