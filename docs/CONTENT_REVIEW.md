# Content review — knowledge base and questions

**Date:** 2026-10-17 (evening)
**Scope:** the seed content and the live database, reviewed while a second content agent is
actively writing.
**Method:** read-only. SQL against `data/lms.db`, plus reading seed files. No content file and
no database row was modified.
**Caveat up front:** the database was being changed *during* this review (see
"Concurrent writes" below). Every number here is a snapshot, and the agent's own numbers will
have moved on. I read **9 questions in full out of 1,768**. That is a sample, not a proof of
correctness.

---

## 1. The headline numbers

| Measure | Value |
|---------|-------|
| Courses | 53 |
| Lessons | 302 |
| Questions | **1,908** |
| Questions carrying per-option notes | 1,908 (**100%**) |
| Questions with *no* notes | **0** |
| Courses that pass the indexing rule | **14** |
| Courses that do not | 39 |
| Lessons with interview content | **1** |
| Exams with domain weights | 5 of 53 |

So the catalogue is 53 courses on the surface, but only **14 have a question bank that is
good enough to show a search engine** — and the counts on `/catalog` now say exactly that
("14 with a full question bank"), because that line is generated from the same rule.

---

## 2. The strong part: the four large AWS banks

Measured per course. "Scenario" is a regex on the prompt text, "slots" is the count of
questions whose correct answer sits in option 1/2/3/4, "longest-correct" is how often the
correct option is the longest option — the single easiest way a quiz becomes gameable.

| Course | Q | Scenario | Answer slots | Longest-correct |
|--------|---|----------|--------------|-----------------|
| CLF-C02 (AWS Cloud Practitioner) | 285 | 11% | 72 / 71 / 71 / 71 | 39% |
| SAA-C03 (Solutions Architect Associate) | 276 | 21% | 69 / 69 / 69 / 69 | 57% |
| DVA-C02 (Developer Associate) | 197 | **40%** | 49 / 50 / 49 / 49 | **7%** |
| SAP-C02 (Solutions Architect Professional) | 166 | **46%** | 41 / 42 / 42 / 41 | **8%** |

DVA-C02 and SAP-C02 are the newest work and they are the best content in the repository:

* scenario-framed prompts ("A partner SaaS company's role must access your bucket, but their
  role serves many customers. How do you protect against the confused deputy?");
* options of near-equal length (41 / 45 / 38 / 42 characters), so length gives nothing away;
* the correct answer is only very rarely the longest one;
* per-option notes that say *why*, not just *that* — "Wrong: an ARN is an identifier, not a
  secret.";
* a `source` field citing the actual AWS documentation page.

I read nine questions in full across SAP-C02 and DVA-C02 and **all nine were factually
correct** (ExternalId vs the confused deputy, Cognito JWT authorizer scopes per route, TLS in
transit vs S3 encryption at rest, ALB HTTPS listener not re-encrypting to an HTTP target,
jittered exponential backoff after RDS failover, and so on).

SAA-C03 is weaker on its own measurement: 21% scenario and **57% longest-correct**, close to
the validator's 60% limit. CLF-C02 is a recall bank by nature (11% scenario), which is
defensible for a fundamentals exam, but it is the least scenario-driven of the four.

---

## 3. The weak part: 36 courses are template filler

**672 of the 1,908 questions (35%) are not exam preparation.** They are **ten question
shapes** with the domain name substituted:

* "In the {domain} domain, which is a recommended best practice?"
* "For {domain}, the most critical skill is?"
* "Monitoring and troubleshooting in {domain} should rely on..."
* "Security in the {domain} area is strengthened by..."
* "Hands-on practice for {domain} should include..."
* the same five prefixed with "Scenario:"
* "For {exam}, a high-weight domain should receive..."
* "For {exam}, after a practice quiz, the best next step is to..."

Every one of them:

* puts the correct answer in **option 2, always**;
* makes the correct option **the longest, always**;
* carries boilerplate notes: `"Plausible near-miss; not the best fit."` / `"Correct: aligns
  with best practices."`;
* uses giveaway distractors ("Skip documentation", "Hard-code credentials in code",
  "Disable logging to reduce cost").

A learner scores full marks by picking the longest option, and would notice the repetition
after two questions. This is the pre-existing condition, not new work: the files are dated
01:15 today, hours before the content agent started at ~15:57. It is also why those courses
are excluded from search.

**The trap:** this group includes **CCNA 200-301 (62 questions)** and **Google Associate
Cloud Engineer (52 questions)**. Those look like the largest vendor banks after the AWS four,
and they are the two most recognisable non-AWS certifications on the site — but they are the
*same filler* as the twelve-question courses. Sizes 52 and 62 are not a sign of depth here.

### Small but genuine

Three courses are real but too small to index: **mb-230 (4 questions), ms-700 (4), ms-721
(4)**. I read all four mb-230 questions — Unified Routing, SLA scope, article visibility and
KB-linked-to-cases are all correct, with specific notes. They fail the index rule on size and
answer-position skew, not on quality.

---

## 4. The 6 "blocking duplicates" are not answer errors

`tools/validate-content.mjs` reports `NOT SAFE TO SEED (6 blocking, 672 warning(s))`, and
`tools/resync-questions.mjs` reports `REFUSED (answer moved)`. I checked all six by hand. In
every case the **answer is identical**; only the option *order* differs:

| Prompt | aws-ccp.json | aws-solutions-architect-associate.json |
|--------|--------------|----------------------------------------|
| Which service detects threats by analyzing VPC flow logs… | idx 3 = Amazon GuardDuty | idx 2 = Amazon GuardDuty |
| Which EC2 instance family is optimized for memory-intensive… | idx 2 = R (memory optimized) | idx 2 = R (memory) |
| Which load balancer operates at Layer 7… | idx 1 = Application Load Balancer | idx 2 = Application Load Balancer |
| Which database is best for a data warehouse with petabyte-scale… | idx 3 = Amazon Redshift | idx 2 = Amazon Redshift |
| Which connectivity option provides a dedicated private line… | idx 3 = AWS Direct Connect | idx 2 = AWS Direct Connect |
| Which service connects multiple VPCs and on-premises networks… | idx 2 = AWS Transit Gateway | idx 2 = AWS Transit Gateway |

So there is **no wrong answer to fix**. The real, smaller cost is mechanical:

* `resync-questions.mjs` matches prompts **globally**, so the two copies collide and produce
  phantom `REFUSED` lines (40 while I started; 4 by the time I finished, as the agent worked);
* `validate-content.mjs` treats a prompt appearing in two courses as blocking, so a future
  `node seed/build-seed.js` is refused until the six are de-duplicated.

---

## 5. Nothing has been written but left unshipped

I checked this specifically, because "the agent wrote content that never reached the app" is
the failure I would expect. It is **not** happening:

* seed files hold 1,768 questions; the database holds 1,908; the extra 140 are the
  `security-enterprise-admin-suite` multi-track course, which has no seed file;
* **every seed-file question is present in the database** — 0 stranded.

Two questions do have file edits the database has not taken yet: **#825** (options +
explanation + reasons) and **#868** (options + reasons). Both are option-text changes with the
answer index unchanged, so applying them is safe; `node tools/resync-questions.mjs --write`
would do it without touching the four phantom conflicts.

---

## 6. What is missing altogether

* **Interview preparation does not exist yet.** 1 lesson of 302 carries interview content,
  though the column, the renderer and `docs/STUDY_GUIDE_PROMPT.md` are all in place. The
  stated goal — "one place for people seeking to clear their exams *as well as* interview" —
  is unbuilt on the content side.
* **Domain weights cover 5 exams of 53** (MS-102, SC-200, SC-300, SC-500, SC-900, four rows
  each, all `weight = NULL`). Weakest-first study only has real domain data for those five.
* **Flashcards: 16 in the whole database.** SRS is built; there is almost nothing in it.
* Screenshots: no `screenshotPlan` entries exist in any course file, so the two-pass
  screenshot design has not been exercised.

---

## 7. Concurrent writes

Between my first and second measurement the live database **gained 90 questions and the
`REFUSED` count fell from 40 to 4** — the content agent was seeding while I reviewed. Nothing
was lost (there is one user and no learner progress at risk), but two things follow:

1. any count in this document is a snapshot, and the numbers move under you;
2. running `tools/resync-questions.mjs --write` from a second place while the agent is mid-run
   could apply a half-finished version of a question. I deliberately did **not** write.

`seed/courses/aws-solutions-architect-professional.json` was last written at 17:53, i.e.
while this review was running.

---

## 8. Recommendation, in order

1. **Do not de-duplicate the six questions by deleting either copy** — the answers are right
   on both sides. Either accept the duplication and teach the two tools to scope their
   matching by course, or reword one copy. Until then, `build-seed.js` stays blocked.
2. **Finish the interview half.** One lesson of 302 is the gap between the product described
   and the product built.
3. **Get CCNA and GCP-ACE out of the filler list.** They are the two courses a visitor is
   most likely to click, and they are currently guessable in two questions. Either give them
   real banks or label them as placeholders in the UI.
4. **Apply #825 and #868** with `resync-questions.mjs --write` at a moment the content agent
   is idle.
5. **Shuffle the answer positions in mb-230, ms-700 and ms-721** — four questions in each,
   all with the answer in the same slot, is a five-minute fix that moves three courses from
   "not useful" to "thin but honest".
6. **Add `exam_domains` for the AWS banks** — they are the biggest courses and the only ones
   where weakest-first would be most valuable.
7. Post a scenario-coverage check into the content prompt for the older banks: DVA-C02 and
   SAP-C02 hit 40–46%, SAA-C03 sits at 21%.

---

## 9. What this review did not establish

* Correctness beyond the nine questions I read. Presence, alignment and non-blankness are
  machine-checked; **truth is not**, and reading is still the only check.
* The scenario and longest-correct figures are heuristics, not judgements about individual
  questions.
* Whether the content agent's in-flight work (SAP-C02 was written while I measured) is
  finished.

---

## 10. Domain mapping: measured coverage (added 2026-10-17)

`exam_domains` is the table behind the **Domain readiness** panel on Insights. It had
never been counted, and the count changes what the panel means:

| Measurement | Value |
|---|---|
| exams in the database | 53 |
| exams with any `exam_domains` row | **5** — MS-102, SC-200, SC-300, SC-500, SC-900 |
| `exam_domains` rows | 20 |
| rows carrying a `weight` | **0** |
| courses whose lessons actually map onto a domain | **3 of 53** — ALL suite (12 domains), SC-200 (4), SC-900 (4) |

`domainReadiness()` matches a domain to a course by comparing the domain's `sections`
(a list of study-plan keys such as `d1s1`) with the course's `lessons.source_key`. A
domain that matches nothing is dropped, and the panel is not rendered at all when the
list is empty. So for **50 of 53 courses the panel is correctly absent**, not broken.

Three exams have domain rows that their own course cannot reach:

* **SC-300** — its domains reference master-course section keys (`d1s1`, `d2s1`, …) while
  the SC-300 lessons were imported with `source_key` NULL, so nothing lines up.
* **MS-102** and **SC-500** — same shape: rows exist, the course's lessons do not carry
  the keys the rows name.

The ALL suite course maps 12 domains because its lessons keep the master section keys,
which is why readiness appears there and on SC-200/SC-900 and nowhere else.

**Not fixed here**, because it is a content-mapping decision rather than a bug with one
right answer: either the sections in `exam_domains` are re-pointed at the keys the
course's lessons actually have, or the lessons are given the keys the domains name. The
second is what the seed files control; the first is what a reseed would do. Until then,
readiness is a working feature with three courses of data behind it, and `weight` is
unused — nothing reads it.

