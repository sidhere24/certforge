<!-- qwen/qwen3.8-max-prime · 2026-10-21T16:25:48.362Z · $0.321264 -->

```markdown
# 07 — What We Missed

**Reviewer role:** "What did we miss" panel member  
**Date:** 2026-10-22  
**Scope:** Everything the six audits did not examine, contradictions between them, the content pipeline's failure modes, the non-Microsoft candidate, and the single most embarrassing defect.

---

## 1. What Nobody Looked At

### 1.1 The lesson notes placeholder is Microsoft-specific for every exam

**File:** `src/routes/learn.js`, the textarea in the sidebar  
**What a learner sees:** Every learner on every exam sees the placeholder text `"Cmdlets, KQL, SKU constraints, gotchas…"` in their personal notes field. A CISSP candidate, a CKA candidate, a SailPoint candidate — all of them see a prompt that names three Microsoft technologies.

**Severity:** Medium. It is a constant, low-level signal that the product was built for Microsoft exams and everyone else is an afterthought. It does not break anything, but it undermines the product's claim to serve 28 vendors. A CISSP candidate who has paid $29 and sees "Cmdlets, KQL, SKU constraints" in their notes box on day one has a reason to feel like a second-class customer.

---

### 1.2 The deploy script has no database rollback

**File:** `deploy/update.sh`, lines 60–90  
**What happens:** The script takes a backup before pulling, pulls, rebuilds the container, publishes named course files into the live database, and then runs a health check. If the health check fails, it rolls back the *code* with `git reset --hard` and rebuilds the container. But the database is a bind-mounted volume that survives the container restart. A publish that wrote 400 questions into the database and then crashed leaves those 400 questions in place. The code rollback does not touch the database.

**The scenario:** A builder publishes a bank with a wrong `correct_index` on 30 questions. The publish succeeds (the tool does not validate factual accuracy). The health check passes (the app is up). The site is now serving wrong answers. There is no mechanism in the deploy script to undo a database change. The only recovery is to restore the pre-deploy backup — which the script itself warns may have failed: `"the snapshot failed - continuing, but there is no point to go back to"`.

**Severity:** High. A bad bank can reach the site and stay there indefinitely. The only guard is the builder's own judgement.

---

### 1.3 `take-bank.mjs` does not block on validation failure

**File:** `tools/take-bank.mjs`, lines 30–35  
**What happens:** The tool runs `validate-content.mjs --strict` and `check-teaching-content.mjs --strict` on the file it just wrote. If either fails, it prints `FAILED` to the console and continues. The file is already on disk in `seed/courses/`. The next `publish-exam.mjs --all` run will publish it.

**The gap:** There is no gate between "the validator said this bank is broken" and "this bank is in the publishable library." A builder who is in a hurry, or a script that runs `take-bank` and then `publish-exam --all` in sequence, will publish a bank the validator rejected.

**Severity:** High. This is the seam where a bad bank reaches the site.

---

### 1.4 The `--rebuild` mode destroys learner progress on removed lessons

**File:** `tools/publish-exam.mjs`, `deleteLesson()` function, lines 200–220  
**What happens:** When a bank is rebuilt and the new file does not contain a lesson that the old course had, `deleteLesson()` is called. It deletes `lesson_progress`, `quiz_attempts`, `practice_attempts`, `question_seen`, and `question_flags` for that lesson. A learner who was 80% through a course and had three quiz attempts on the removed lesson loses all of it silently.

**The scenario:** A builder restructures the SC-300 bank from 17 lessons to 12, merging some and removing others. The publish runs with `--rebuild`. Five lessons disappear. Every learner who had progress on those five lessons loses it. There is no warning, no migration, no notification.

**Severity:** Medium-high. The panel plan acknowledges this happened with SC-300 (item 1 mentions "33 lessons — 16 new ones and 17 thin legacy ones"). The fix was to remove the legacy lessons, but the fix itself destroys learner progress.

---

### 1.5 The spaced-repetition schedule is not implemented

**File:** `src/routes/learn.js`, the `term-check` handler  
**What the code does:** When a learner rates a term "I did not know it" (grade 0), the card is created and `reviewFlashcard` is called with grade 0. When they rate it "I knew it" (grade 3), the same function is called with grade 3. The panel plan states: "the Recall deck's day two is byte-identical to day one, so 'come back tomorrow' is a false promise."

**What is missing:** The `flashcard_reviews` table has `level`, `reps`, and `due_at` columns. The schema supports a spaced schedule. But the panel plan confirms the schedule is not real — day two shows the same cards as day one. The `due_at` column is written but the draw logic does not filter on it.

**Severity:** Medium. The product promises "come back tomorrow and the deck will be different." It is not. This is a retention mechanism that does not retain.

---

### 1.6 The flashcard auto-creation regex is brittle

**File:** `src/routes/learn.js`, `definitionInContent()` function  
**The regex:** `\*\*${escaped}\*\*\s*[-–—:]\s*([^\n]+)`  
**What it requires:** The lesson content must define the term in the exact format `**term** - definition` or `**term**: definition` on a single line. If the lesson uses a different format — a table, a bullet list without bold, a definition that spans two lines — the function returns null, the flashcard is not created, and the warm-up's promise ("it will come back in Recall") is silently broken.

**Severity:** Low-medium. The panel plan notes that "in 43% of cases it quietly did not" create the card. The fix (creating the card on demand) only works when the regex matches.

---

### 1.7 The backup is smaller than the live database

**From the panel plan:** "The newest snapshot in `backups/` is 19MB against a 55MB live database."  
**What this means:** The backup is either compressed (and the restore procedure must decompress it, which is not documented anywhere in the materials provided) or it is a partial backup that does not include all tables. The `deploy/update.sh` script calls `deploy/backup.sh` but that script is not in the materials. The panel plan also states: "a rebuilt box has no weighted draws, no blueprint weights and no booking links, which are the things being sold."

**Severity:** High. The backup-and-restore story is the product's disaster recovery. If the box dies, the restore does not bring back the things that make the product work.

---

### 1.8 The accessibility of the lesson reader

**File:** `src/routes/learn.js`  
**What is present:**
- The video thumbnail has `role="button"` and `tabindex="0"` — good.
- The task checkboxes are wrapped in `<label>` elements — good.
- The notes textarea has `aria-label="Lesson notes"` — good.
- The notes save status has `role="status"` and `aria-live="polite"` — good.

**What is missing:**
- The `<details>` elements used for disclosures (lab, interview prep, reference, warm-up terms) have no `aria-expanded` management. Screen readers announce them as collapsed/expanded, but the content inside is not announced when it opens.
- The lesson outline in the sidebar uses `<a href="#sec-N">` links, but there is no `aria-current` attribute to indicate the active section. The `data-outline` attribute is present but there is no evidence of JavaScript that sets `aria-current="true"` on scroll.
- The warm-up section's grade buttons ("I did not know it" / "I knew it") are inside a `<form>` inside a `<details>`. A keyboard user who tabs into the details element and presses Enter on the summary will toggle it, but the form buttons inside are not reachable until the details is open — and there is no focus management to move focus into the opened content.
- The quiz CTA panel has no `aria-live` region to announce the result after a quiz attempt.

**Severity:** Medium. The lesson reader is the core learning surface. A learner using a screen reader can navigate it, but the experience is degraded in the disclosure panels and the outline.

---

### 1.9 The admin console is not audited

**File:** `src/routes/more.js` references `/admin` for admin users.  
**What is in the schema:** `audit_log`, `users` with `role` column, `orders` with `status`, `entitlements`.  
**What is not in the materials:** No admin route file is provided. The six audits do not mention the admin console. The security audit found the password-reset vulnerability and the first-user-admin issue, but did not examine what an admin can do once authenticated: grant entitlements, modify orders, publish content, view learner data.

**Severity:** Unknown, but the absence of an audit is itself a finding. The admin console is the attack surface with the highest privilege.

---

## 2. The Contradictions, Resolved

### 2.1 "The free tier exposes the whole bank" (Security) vs "The paid product is the verdict" (Product) vs "The certificate should be free" (Learning)

**The security report's claim:** The free tier gives away the entire question bank, which is the product's most valuable asset.

**The evidence from the code:** `src/routes/study.js`, the settings page, states the free tier explicitly: *"Everything on the site is free: the lessons, the whole question bank, the practice draws, the Recall deck, the exam simulator, and one timed mock per exam. The Sprint Pack adds unlimited mocks and the readiness certificate for one exam."*

**Resolution:** The security report is wrong to frame this as a vulnerability. The free tier is the *intentional design*. The product's value proposition (established by the product report and confirmed by the panel plan) is the verdict, not the questions. The questions are the funnel; the verdict is the product. The security report should change its framing: the risk is not that the free tier exposes the bank, but that the paid tier's value (the verdict) is not statistically trustworthy enough to justify the price. The learning report is right that the certificate should be free — it is a receipt, not a product. The product report is right that the paid product should be the verdict.

---

### 2.2 "The referral scheme should give the friend something valuable" (Growth) vs "The certificate should be free" (Learning)

**The growth report's claim:** The referral needs to give the friend a reason to click. The friend gets a discount.

**The learning report's claim:** The certificate is not worth paying for; it should be free.

**The evidence from the code:** `src/routes/study.js` shows the referral gives "15% off first purchase and an extra mock; every purchase after that gets 5% off." The extra mock is the friend's reward. The certificate is part of the paid tier.

**Resolution:** Both reports are right, and they do not actually contradict. The friend's reward is the extra mock (which is the verdict, the thing the product report says is the real product). The certificate being free is a separate claim about the certificate's value. The growth report should change: the referral reward should be framed as "one free readiness verdict on any exam" rather than "a discount on a product you haven't tried yet." The learning report's claim stands independently.

---

### 2.3 "The mock is the shape of the real exam" (Product) vs the performance-based exams

**The product report's claim:** The mock must match the real exam's format.

**The evidence from the code:** The `questions` table stores `prompt`, `options` (a JSON array), `correct_index`, and `correct_indices`. This is a multiple-choice data model. There is no table, column, or route that supports a performance-based item (a terminal exercise, a drag-and-drop, a configuration task).

**The coverage audit confirms:** CKA, CKAD, CKS are covered. Red Hat EX200, EX294 are covered. OSCP is covered. All of these are performance-based exams in reality.

**Resolution:** The product report is right in principle but wrong in scope. The mock can be "the shape of the real exam" only for written exams. For performance-based exams, the product cannot deliver on its central claim. The product report should acknowledge this limitation and recommend one of: (a) exclude performance-based exams from the readiness-verdict product, (b) build a different assessment format for them, or (c) clearly label them as "knowledge checks" rather than "mocks in the shape of the real exam."

---

### 2.4 The coverage audit's retired-exam findings vs the live catalogue

**The coverage audit's claim:** DP-203 is retired (March 2025) but our registry says `current`. Salesforce Platform Developer I no longer exists.

**The evidence from the code:** `publish-exam.mjs`, `ensureExam()` function, updates the exam row's `name`, `vendor`, `passing_score`, and `passing_scale` from the catalog. But it does not update `status`. The `status` column (`current` / `retired` / `scheduled`) is added by migration in `db.js` but is never written by the publisher.

**Resolution:** The coverage audit is right. The publisher does not propagate the `status` field from the catalog to the database. A retired exam remains `current` in the database until someone manually updates it. This is a pipeline gap: the catalog knows the exam is retired, but the publisher does not carry that fact into the live database.

---

## 3. The Content Pipeline's Failure Modes

### 3.1 What catches a bad bank

| Gate | What it catches | What it misses |
|---|---|---|
| `validate-content.mjs --strict` (called by `take-bank.mjs`) | Structural errors: missing options, out-of-range `correct_index`, malformed JSON | Factual accuracy, domain-weight alignment, exam-code correctness |
| `check-teaching-content.mjs --strict` (called by `take-bank.mjs`) | Teaching quality: explanation length, option-reason presence | Whether the explanation is *correct* |
| Copy-bank guard in `publish-exam.mjs` | A bank that is >25% identical to another bank by prompt text | A paraphrased copy, or a bank that is wrong for its exam but not copied from another |
| `check-blueprint.mjs` (mentioned in panel plan) | Drift between live weights and the contract | Whether the contract itself is wrong |
| `build-exam-contracts.mjs` (mentioned in panel plan) | Contract silence overwriting registry data | Whether the registry data is correct |

### 3.2 What does not catch a bad bank

1. **Factual accuracy.** No tool checks whether `correct_index` points to the actually correct answer. A builder who marks option B as correct when the answer is option C will pass every gate. The only way this is caught is a learner flagging it via the feedback form.

2. **Exam-code mismatch at the question level.** The copy-bank guard checks whether the *file* is a copy of another file. It does not check whether the questions in the file are appropriate for the exam code the file claims. A builder who writes AWS questions and files them under a Cisco exam code will pass the copy guard (the prompts are unique) and the validator (the structure is valid). The panel plan notes this happened once: "the Cisco Security file held the AWS Machine Learning content."

3. **Domain-weight misalignment.** `check-blueprint.mjs` compares the live weights with the contract. But if the contract itself has wrong weights (as happened with the Google Security Operations Engineer, panel plan item 16), the check passes and the wrong weights go live.

4. **Retired-exam publication.** The publisher does not check the exam's `status` before publishing. A bank for a retired exam is published the same way as a bank for a current one.

### 3.3 What happens to a learner's progress when a bank is rebuilt

| Mode | What survives | What is destroyed |
|---|---|---|
| `--sync` | Lesson IDs, lesson progress, quiz attempts (if lesson titles match) | Questions are wiped and re-inserted; `question_seen` for old question IDs is deleted if the count changes |
| `--rebuild` | Lesson IDs for lessons whose titles match between old and new | Lessons whose titles do not match are deleted with all their progress, attempts, and seen-questions |
| `--replace` | Nothing (refuses to run if any learner progress exists) | N/A — it is blocked |

**The dangerous scenario:** A builder renames a lesson title slightly ("Network Security Groups" → "Network Security Groups (NSGs)"). The `--rebuild` mode treats this as a deleted lesson and a new lesson. All progress on the old lesson is gone. The learner sees their completion percentage drop.

### 3.4 Can a bad bank reach the site?

**Yes.** The path is:

1. Builder produces a bank with wrong answers.
2. `take-bank.mjs` writes it to `seed/courses/`. Validators run but do not block.
3. `publish-exam.mjs --all` (or `--file=...`) publishes it. The copy-bank guard passes (the prompts are unique). The structural validator passes (the JSON is valid).
4. `deploy/update.sh --publish seed/courses/bad-bank.json` publishes it into the live database.
5. The health check passes (the app is up, the database is readable).
6. The site serves wrong answers.

There is no gate between step 2 and step 3 that checks factual accuracy. The only defence is the builder's own knowledge.

---

## 4. The Non-Microsoft Candidate

### 4.1 The catalogue file is named after Microsoft

**File:** `seed/raw/MICROSOFT_EXAM_CATALOG.json`  
**What it contains:** 131 entries across 28 vendors.  
**What this means:** Every tool that reads the catalog (`compose-brief.mjs`, `build-status.mjs`, `publish-exam.mjs`) imports a file named `MICROSOFT_EXAM_CATALOG`. This is not a functional problem, but it is a signal: the data model was designed for Microsoft exams and extended to others.

### 4.2 The notes placeholder

**File:** `src/routes/learn.js`  
**What a SailPoint candidate sees:** `"Cmdlets, KQL, SKU constraints, gotchas…"` in their notes field.  
**What a CKA candidate sees:** The same.  
**What a SUSE candidate sees:** The same (if SUSE were in the catalogue, which it is not).

### 4.3 The habits panel

**From the panel plan:** "The habits panel shows five hard-coded Microsoft rows to a CISSP candidate."  
**What this means:** A learner studying for a non-Microsoft exam sees study habits that reference Microsoft-specific activities. The habits are not parameterised by exam or vendor.

### 4.4 Performance-based exams have no valid mock format

**The data model:** `questions` table has `prompt` (text), `options` (JSON array of strings), `correct_index` (integer), `correct_indices` (JSON array of integers). This is a multiple-choice model.

**The affected exams:** CKA, CKAD, CKS (Kubernetes — performance-based), EX200, EX294 (Red Hat — performance-based), OSCP, OSEP, OSWE, OSED (OffSec — performance-based), HashiCorp Terraform Advanced and Vault Advanced (lab-based).

**What a CKA candidate experiences:** They take a "mock exam" that asks "Which kubectl command creates a pod?" with four options. The real CKA exam requires them to actually create a pod in a live cluster within a time limit. The mock's readiness verdict tells them they are "Ready" based on their ability to recognise the right command in a list. They sit the real exam and cannot configure a network policy under time pressure. The verdict was meaningless.

**What a Red Hat candidate experiences:** Same problem. EX200 (RHCSA) is a hands-on system administration exam. A multiple-choice mock cannot assess whether a candidate can actually configure SELinux or set up LVM.

### 4.5 The booking links assume a testing-centre model

**File:** `src/db.js`, `exam_links` table  
**The schema:** `book_url`, `voucher_url`, `affiliate_url`, `network`, `affiliate_id`, `price_usd`.  
**The assumption:** The learner books through a testing centre (Pearson VUE, PSI, etc.) and may use a voucher or affiliate link.

**The reality for non-Microsoft exams:**
- CKA/CKAD/CKS: booked through the Linux Foundation's own portal. No voucher reseller. No affiliate programme.
- OSCP: booked through OffSec's own portal. No testing centre.
- Red Hat: booked through Red Hat's own portal. No testing centre.
- SailPoint: booked through SailPoint's own certification portal.

The `exam_links` table can store the `book_url`, but the `voucher_url` and `affiliate_url` columns will be null for these exams. The panel plan notes: "the OSED exam-booking discount cannot be claimed: no affiliate arrangement exists, so the site says so rather than promising it." This is honest, but it means the booking panel is empty for most non-Microsoft exams.

### 4.6 The interview prep is exam-question-shaped

**From the panel plan:** "The interview panel is a renamed exam question: 5,938 items, 0.3% behavioural."  
**What this means:** The interview preparation content is generated from the same question bank as the exam prep. For a SailPoint candidate, the "interview questions" are multiple-choice exam questions rephrased as interview questions. A real SailPoint interview asks "describe a time you designed an identity governance workflow for a multi-tenant SaaS environment" — not "which of the following is a SailPoint identity attribute?"

---

## 5. The Embarrassing Thing

### The readiness verdict is sold for exams where it cannot be valid

**What the learner pays for:** The Sprint Pack ($29) gives unlimited mocks and a readiness verdict for one exam. The product's central claim, stated on the landing page, is: "Free to learn. $29 to know if you are ready."

**What is wrong:** For performance-based exams — CKA, CKAD, CKS, EX200, EX294, OSCP, OSEP, OSWE, OSED, and the HashiCorp Advanced exams — the readiness verdict is measured against a multiple-choice mock. The real exam is a hands-on performance assessment. The verdict answers the question "can you recognise the right answer in a list?" when the real exam asks "can you do the thing?"

**What the learner sees:** A CKA candidate pays $29. They take the mock: 60 multiple-choice questions about Kubernetes, timed. They score 82%. The verdict says "Ready — you are above the pass mark." They book the real CKA exam ($395). They sit it. They are presented with a terminal and a set of tasks: "Create a NetworkPolicy that restricts ingress to namespace X from pods with label Y." They cannot do it under time pressure. They fail. They write an angry email: "Your site told me I was ready. I paid you $29 for that verdict. It was wrong."

**Why this is the most embarrassing thing:** It is not a bug. It is not a typo. It is the product's central claim — "am I ready?" — being answered by an instrument that cannot measure the thing it claims to measure, for a meaningful fraction of the catalogue. The learner's trust is broken in the exact moment the product promised to deliver value.

**The fix:**

1. **Immediately:** For every performance-based exam in the catalogue, change the verdict language from "Ready" / "Not ready" to "Your knowledge check suggests you have covered the material. The real exam is performance-based — this score does not predict your ability to complete the hands-on tasks." This is honest and costs nothing.

2. **Short-term:** Remove the readiness verdict from performance-based exams entirely. The Sprint Pack for these exams should be sold as "unlimited knowledge checks" with a clear disclaimer that the real exam is a different format.

3. **Medium-term:** Either build a performance-based assessment format (a terminal emulator, a sandboxed environment) for these exams, or exclude them from the paid product and keep them as free knowledge-check banks.

**The file to change:** The verdict logic lives in the practice/mock scoring route (not provided in the materials, but referenced by the `practice_attempts` table's `kind` column and the panel plan's discussion of the verdict). The exam's `item_types` column in the `exams` table already records whether the exam includes performance-based items. The verdict logic should check this column and suppress or qualify the verdict accordingly.

---

## Summary of Findings

| # | Finding | Severity | What should change |
|---|---|---|---|
| 1 | Notes placeholder is Microsoft-specific for all exams | Medium | Parameterise by vendor or make generic |
| 2 | Deploy has no database rollback | High | Add a database restore step to the rollback path |
| 3 | `take-bank.mjs` does not block on validation failure | High | Exit non-zero on validator failure |
| 4 | `--rebuild` destroys learner progress silently | Medium-high | Warn before deleting lessons with progress; offer a migration |
| 5 | Spaced-repetition schedule is not implemented | Medium | Implement the `due_at` filter in the draw logic |
| 6 | Flashcard auto-creation regex is brittle | Low-medium | Broaden the pattern or use a structured definition field |
| 7 | Backup is smaller than the live database | High | Verify the backup is complete; document the restore procedure |
| 8 | Lesson reader accessibility gaps | Medium | Add `aria-current` to outline, manage focus in disclosures |
| 9 | Admin console is unaudited | Unknown | Audit it |
| 10 | Readiness verdict is invalid for performance-based exams | **Critical** | Qualify or suppress the verdict for these exams |
| 11 | Retired exams remain `current` in the database | High | Publisher should propagate `status` from the catalog |
| 12 | No factual-accuracy gate in the pipeline | High | Add a human review step or a second-model check before publish |
```