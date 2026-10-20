# CertForge — Growth & Marketing Audit

**Date:** 2026-10-20
**Author:** Growth & marketing subagent (read-only pass over `C:\CertForge`; no source files modified)
**Method:** read `docs/UX_RESEARCH.md` first and did **not** repeat it; then read the code
(`src/routes/seo.js`, `src/publicExam.js`, `src/routes/catalog.js`, `src/routes/dashboard.js`,
`src/routes/auth.js`, `src/routes/study.js`, `src/routes/exam.js`, `src/routes/practice.js`,
`src/views.js`, `src/queries.js`, `src/db.js`, `src/mail.js`, `src/settings.js`, `server.js`,
`public/app.js`), queried `data/lms.db` read-only, and fetched the live pages
`/`, `/catalog`, `/vendors`, `/courses/sc-300-…`, `/courses/az-104-…`, `/login`, `/robots.txt`,
`/sitemap.xml`, `/healthz`.

**Rule I held myself to:** every number below is either copied from a file/line or measured from
the live database or the live server. Where I could not verify something, §9 says so.

---

## 0. The headline

> **CertForge is a very good product that is currently invisible, unmeasured, and — for a
> stranger — one click away from being a login wall.**

Concretely, the eight facts that decide everything downstream:

| # | Fact | Source |
|---|---|---|
| 1 | **The site is not on the internet.** `LMS_PUBLIC_URL` is unset, the server binds `127.0.0.1`, and `robots.txt`/`sitemap.xml`/every `<link rel="canonical">` point at `http://127.0.0.1:3000`. There is no domain — only the placeholder `lms.yourdomain.com` in `deploy/DEPLOY.md`. | `server.js:157`, `src/routes/seo.js:25-36`, `.env.example:98` |
| 2 | **Registration defaults to `approval`.** Every sign-up after the first lands on `/pending` and waits for an admin. A free product whose entire value is content is asking a stranger to queue. | `src/settings.js:16-22`, `src/routes/auth.js:391,405` |
| 3 | **75 of 92 exams have a public page. 17 exams have none**, and 33 course rows (820 questions) are unpublished. The landing page advertises only the published half. | `data/lms.db`, `src/routes/dashboard.js:112-129` |
| 4 | **On 26 of the 75 indexed exam pages, all six public sample questions have the right answer in slot A.** Across 450 public samples: A 249, B 62, C 71, D 68 — while the bank itself is balanced (4,406 / 4,925 / 4,225 / 4,157). | measured, `src/queries.js:1338-1371` |
| 5 | **498 questions are published twice.** `AWS-SAP3 ↔ SAP-C02` share 301 questions; `AWS-DVA3 ↔ DVA-C02` share 197. Both pages of each pair are `index,follow` and in the sitemap. | measured |
| 6 | **The referral/discount machinery is 0% wired.** `referral_codes` and `discount_applications` have **0 rows**; `recordReferralCodeUse()` and `getReferralCode()` are exported and **never called**; `/register` has no code field; `applyDiscount()` is reachable only from a JSON POST in Settings; there is no `payments` and no `entitlements` table. | `src/queries.js:1412-1530`, `src/db.js:343-370` |
| 7 | **There is no measurement.** No analytics, no event table, no Search Console, no funnel. `quiz_attempts` has 1 row, `practice_attempts` 0, `activity` 2. | `data/lms.db` |
| 8 | **4,062 trap flashcards, 943 lesson interview Q&As and 266 KB of lesson overviews — all three are original, exam-specific, high-intent content — and none of it is public.** The `/flashcards` (Recall) page is login-only and has no public page, no print, no export. | `data/lms.db`, `src/routes/flashcards.js` |

Everything in §3–§9 is downstream of facts 1, 2 and 7. Fix those three and the rest of this
document becomes a work queue; leave them and every other recommendation is theory.

---

## 1. What we actually have (verified inventory)

### 1.1 The catalogue

| | |
|---|---|
| `exams` rows | **92** (83 current, 6 retired, 3 scheduled) |
| `courses` rows | **108**, of which **75 published** |
| Exams with a published page | **75 of 92** — 17 exams have no public page |
| Questions in published courses | **16,893** (17,713 in the database, 820 in unpublished rows) |
| Lessons | **1,220** (1,068 in published courses); **39,313 minutes ≈ 655 hours** of reading |
| Modules | 473 (avg 14.2 lessons per published course) |
| Flashcards | **4,062**, across **65 of 75** published courses (0 on 10 courses, incl. Terraform Associate) |
| Case studies (Pearson-style scenarios) | **9** — only 9 of 75 published courses can run a timed simulation |
| Lesson labs | **29** for the whole library (the lesson page reserves a "Lab playbook" panel on all 1,220 lessons) |
| `exam_domains` | 385 rows, 293 with a weight; **73 of 92 exams** have weights; **30 published courses still have at least one unweighted domain**, and `AI-103`/`AI-200` have none |
| Lessons with interview Q&A | 943 |
| Duplicate prompts | **609 groups / 1,218 rows**, from exactly three course pairs (see §3.4) |

### 1.2 The surfaces a stranger can reach today

| Surface | Route | Indexable? | Signed-out content |
|---|---|---|---|
| Landing | `/` | yes | hero + three inventory counts (1,068 lessons / 16,893 questions / 75 tracks) + 6 course cards + 15 vendor pills. **No sample question, and no proof of the one claim that differentiates us.** |
| Library | `/catalog` | yes | all 75 courses, client-side search only (no `?q=`) |
| Vendors | `/vendors` | yes | 15 `<details>` groups, client-side search only |
| Exam page | `/courses/:slug` | yes (75/75 published) | description, key facts, weighted skills, **6 sample questions**, curriculum outline, "Free to study" |
| Everything else | lessons, quiz, practice, exam, flashcards, insights, settings | **no** (`noindex,nofollow` by default in `views.js:100`) | sign-in wall |

### 1.3 The product a signed-in learner gets (the "stay" story)

Real and worth marketing: Today dashboard (`/`) with next-action panel, readiness ring, domain
bars, streak + habit matrix + badges, insights page (`/progress`), a lesson page with prose +
checklist + YouTube walkthrough + lab slot + interview prep + knowledge check, an unseen-first
difficulty-balanced practice draw (`drawPracticeQuestions`), a timed case-study simulator with
auto-submit, a locked-backward drill, and a spaced-repetition Recall deck (4,062 cards,
Again/Hard/Good/Easy).

Weak and worth fixing before it is marketed: no mobile app (PWA manifest only), no PDF/print
anything, no share sheet, no notifications, no e-mail digests, no community, no leaderboard,
no certificate of completion, and **no way to complete the product** other than passing the real
exam.

---

## 2. The demand map

### 2.1 How the demand actually splits

Certification search traffic is not one behaviour. It is four, and they have different pages:

| Intent | Example query | Who wins today | Should we chase it? |
|---|---|---|---|
| **Commodity dumps** | "az-104 dumps", "sc-300 braindumps", "terraform associate dumps" | PDF farms, `examcollection`, `spoto`, `passitexams` | **No.** Commodity, ethics-questionable, and it attracts the audience that wants a stolen exam, not a learner. Never put "dumps" in a title. |
| **Practice questions** | "az-104 practice questions", "sc-300 questions and answers", "ccna 200-301 exam questions" | ExamTopics, Exams4Free, vendor apps | **Yes — this is the money intent.** We have 16,893 published questions and better explanations than any of them. |
| **Exam intelligence** | "az-104 skills measured", "az-104 passing score", "az-104 exam topics", "sc-300 exam format" | Microsoft's own study guide, AWS exam pages | **Partly.** We already publish vendor weights and passing scores. Exam *cost*, *date* and *booking* stay vendor-owned — concede them. |
| **Methodology** | "how to pass sc-300", "sc-300 study plan", "az-104 exam day strategy" | ExamSnap, ExamTopics guides, Reddit | **Yes, and it is the cheapest defensible moat we have.** |

The strategic error to avoid: we are optimising for intent #2 while our *unique* asset is
intent #4. Everyone else can generate practice questions. Nobody else can publish, per exam,
"here is the blueprint, here is where the marks are, here is the plan, and here is a trap that
kills 40% of candidates" — because we have the weights, the passing score, the 655 hours of
lessons and 4,062 trap cards.

### 2.2 Top 10 searches → the page we should own → do we have it?

Judged against pages that actually exist. "Have it" means *a page that answers the query well
enough to rank and convert*, not merely "a URL exists".

| # | Search (and variants) | The page we should own | Do we have it? | Evidence / the gap |
|---|---|---|---|---|
| 1 | `sc-300 practice questions`, `sc-300 questions and answers` | `/courses/sc-300-…` | **Mostly** | 443 questions, 4 weighted domains, 6 samples, "Free to study". **But:** all 6 samples have the answer at A; 51 questions have a truncated reason ending `…This reflects the.`; the only CTA is **"Sign in to enroll"** — no "Create account" on the highest-intent page (`catalog.js:220`). |
| 2 | `az-104 practice test`, `az-104 mock exam`, `az-104 full length exam` | `/courses/az-104-…` + a timed mock | **No** | The page exists with 300 questions but **there is no mock exam for AZ-104**: only 9 of 92 exams have case studies, and `drawPracticeQuestions` balances by *difficulty*, never by *blueprint*, so a "practice test" we serve does not look like the real exam. This intent currently goes to dumps sites. |
| 3 | `az-104 skills measured`, `az-104 exam topics`, `az-104 blueprint`, `az-104 exam format` | The "Skills measured" panel + a dated "as of" line | **Mostly** | `skillsMeasured()` prints real vendor weights for 73 of 92 exams, but **no date** (Microsoft's own page says "as of October 28, 2026"), and 30 published courses have gaps — `AI-103`/`AI-200` print a weights-less list. Also missing: question count, time limit, exam cost (vendor-owned — concede). |
| 4 | `sc-300 study guide`, `sc-300 syllabus`, `sc-300 objectives` | A per-exam **Study guide** section on the course page | **No — thinly** | The page lists module titles, lesson titles and minute estimates. The actual study-guide content exists: **1,220 lesson overviews (265,857 characters)** and **943 lesson interview Q&As** — and it is behind the login. This is the single biggest untapped SEO asset in the database. |
| 5 | `sc-300 flashcards`, `az-104 anki deck`, `sc-300 trap questions` | A public per-exam **trap-card** page | **No** | We own **4,062** genuinely excellent trap cards (e.g. *"How do you prevent even tenant-wide Global Administrators from modifying or deleting a sensitive security group unless explicitly assigned a role scoped to that unit?"*) across 65 exams — and they are 100% login-only, unprintable, unexportable. ExamTopics and Quizlet own this query entirely today. |
| 6 | `free aws practice questions`, `free certification practice test`, `free comptia questions` | `/vendors` + `/catalog` + `/` | **Weak** | 75 courses / 16,893 questions is a strong asset, but the catalog and vendor searches are **client-side only** (`catalog.js:151`, no `?q=`), so no long-tail query can deep-link into a vendor section; and `/vendors` emits **no JSON-LD at all** (no `ItemList`). |
| 7 | `terraform associate practice questions` / `terraform associate dumps` | `/courses/tf-associate-hashicorp-certified-terraform-associate` | **Mostly** | 192 questions, 8 domains, 5 weighted — but **zero flashcards** on a course where traps are the whole game, and the slug is a 60-character keyword-stuffed mouthful. Compete on "explained questions", not on "dumps". |
| 8 | `how to pass sc-300`, `sc-300 study plan`, `sc-300 exam day` | A per-exam **methodology** page | **No** | No blog, no methodology page. We already hold every input: weights, passing score, 655 h of lessons, `pacing()`, `nextSession()`, `weakestDomains()`, and a "Exam strategy and review" lesson in the AWS AI Practitioner course. ExamSnap sells this as a product; we have it in pieces. |
| 9 | `sc-300 case study`, `az-104 scenario questions`, `microsoft case study practice` | A public **scenario** sample on the course page | **No** | 9 exams have Pearson-style case studies; **66 of 75 published courses have none**. The banks do contain difficulty-4/5 scenario questions (the DB has a 1–5 difficulty on every question) and `publicExam.js` maps 4→"analysis", 5→"expert judgement" — but the public page only ever shows one sample shape. |
| 10 | `az-104 passing score`, `sc-300 passing score`, `ccna passing score` | The "Key facts" panel | **Yes (thin)** | Already published with the honest caveat *"Passing scores are published by the exam vendor, and the scale differs between vendors"* (`publicExam.js:64-66`). One row, no context. Expand to "what does 700/1000 mean in this exam's domain split" using the weights we already hold. |

**Two demands we should consciously refuse:** exam price/voucher/booking (vendor-owned) and
"real exam dumps" (commodity, wrong audience, and it poisons the domain).

### 2.3 The demand-map headline

> **Our demand is "X exam practice questions with explanations"; our unique supply is "the
> blueprint, the traps and the plan for X exam". Today the site sells the first and hides the
> second.**

---

## 3. The SEO reality

### 3.1 What is indexable, right now

`layout()` (`views.js:95-120`) defaults `robots` to **`noindex,nofollow`**, and every public
page opts in explicitly through `pageMeta()` (`seo.js:42-57`). This is the right default and
should not change.

| URL | robots | canonical | JSON-LD | In sitemap? |
|---|---|---|---|---|
| `/` | `index,follow` | yes | `Organization`, `WebSite` | yes |
| `/catalog` | `index,follow` | yes | **none** | yes |
| `/vendors` | `index,follow` | yes | **none** | yes |
| `/courses/:slug` (75 published) | `index,follow` | yes | `Course` + `CourseInstance` + `BreadcrumbList` | yes |
| `/courses/:slug` (33 unpublished) | **`index,follow`** ⚠️ | yes (own URL) | same | **no** ⚠️ |
| every app page | `noindex,nofollow` | — | — | no |

Two inconsistencies in that table, both verified against the live server:

1. **Unpublished course pages are still `index,follow`.** `catalog.js:248` decides robots from
   `courseIsIndexable(course.id)` — which looks only at the question bank — while
   `indexableCourseSlugs()` (`queries.js:1311-1334`) additionally requires `c.published = 1`.
   Verified live: `/courses/gcp-pcs-gcp-pcs` → `robots=index,follow`, 6 sample questions, its own
   canonical. That page shares **111 questions** with the published `/courses/gcp-pcs`. Same for
   `aws-data-engineer-associate` and `salesforce-platform-app-builder`. The sitemap rule and the
   page rule are not the same rule — that is the exact class of bug `tools/seo-check.mjs` was
   written to prevent, and `seo-check.mjs:106-108` still asserts `noindex.length > 0`, which is
   now false and will fail.
2. **`tools/seo-check.mjs` has two stale assertions** that now contradict the product: the
   "some courses must be noindex" check, and `ok('no invented skill weights in the skills block')`
   (`seo-check.mjs:303`) — which fails now that 73 exams carry real vendor weights. A test that
   fails on correct behaviour trains people to ignore the test.

### 3.2 What the metadata actually says

Read off the live `/courses/sc-300-identity-and-access-administrator`:

```
<title>SC-300: Identity and Access Administrator · CertForge LMS</title>
<meta name="description" content="Design, implement, and operate an organization's identity and
  access management systems using Microsoft Entra ID, Conditional Access, and Identity Governance.">
<meta name="robots" content="index,follow">
<link rel="canonical" href="http://127.0.0.1:3000/courses/sc-300-identity-and-access-administrator">
og:title / og:description / og:url / og:image = /assets/icon-512.png
twitter:card = summary_large_image
JSON-LD: Course { name, url, provider{Organization}, hasCourseInstance{CourseInstance, courseMode,
  courseWorkload:"PT36H"}, description, courseCode } + BreadcrumbList
```

Honest assessment of each:

* **Title** — fine, but it is the exam's name. The high-value keywords ("practice questions",
  "exam topics", "free") are absent, and titles are the single strongest on-page signal. There is
  room under ~60 characters: `SC-300 Practice Questions & Exam Topics | CertForge`.
* **Description** — it is the vendor's own one-liner (`exams.description`), truncated on a word
  boundary. Unique per exam, honest, and it does **not** contain a single word a candidate would
  search. It describes the subject, not the page.
* **Canonical** — present and absolute, but absolute to `127.0.0.1` until `LMS_PUBLIC_URL` is set.
* **Open Graph** — present but every page shares the same 512px app icon. A shared link on
  WhatsApp/LinkedIn shows the CertForge logo, not the exam. There is no per-exam share image
  anywhere in the codebase.
* **JSON-LD** — valid, and unusually disciplined (only fields we actually hold). But it is the
  *minimum* eligible shape, not the *maximum* useful one.

### 3.3 What is missing, exactly, and why it matters for a certification product

**A. `offers` on the `Course` node — missing, and it costs the rich result.**
Google's course rich-result guidance requires a price on the `CourseInstance`/`Offer`. Ours has
`courseMode` and `courseWorkload` but no `offers`, so the page is not eligible for the course
rich result. The product is free, and free is a price:
`"offers": {"@type":"Offer","price":0,"priceCurrency":"USD","availability":"InStock","category":"Free"}`.
This is honest, it is one object, and it is the difference between a blue link with a rating and a
plain blue link.

**B. `Course.syllabusSections` — missing, and the data is already in the database.**
`Course` supports `syllabusSections` → `Syllabus` → `SyllabusSection`. We have module titles,
lesson titles, `est_minutes` and objectives for 1,220 lessons. A `Syllabus` node built from
`courseTree()` is both a rich-result candidate and a genuine study-guide table of contents that
serves the "syllabus" query (§2.2 row 4).

**C. `ItemList` on `/vendors` and `/catalog` — missing.**
Both pages list 75 courses and 15 vendors and emit no structured data. An `ItemList` of
`Course`/`ListItem` entries (position, url, name) is the honest markup for a catalogue and
makes the vendor pages eligible for list-style presentation.

**D. `WebSite.potentialAction` (`SearchAction`) — deliberately omitted, correctly.**
`seo.js:115-117` explains why: *"the catalog search is a client-side filter with no URL, and
pointing Google at a query endpoint that does not exist is a correctness bug."* The fix is to
make it true rather than to fake it: add `?q=` to `/catalog` and `/vendors` (server-side filter
over the same `listCourses()` rows) and then emit the `SearchAction`. That also unlocks the
long-tail query in §2.2 row 6, which no current URL can deep-link into.

**E. `FAQPage` — do not add it, and the existing decision still holds.**
`docs/SEO_AND_CONTENT_PROTECTION.md:206-210` ruled it out because Google restricted FAQ rich
results to government/health sites in 2023, and because a FAQ assembled from the same fields as
the key-facts table would be filler. That is still correct. **But** the *queries* behind FAQ
("how many questions on the AZ-104 exam", "is CertForge free") are real and should be answered
in prose — as an "Answered" section, not as markup. Note also that the honest-reviewer risk is
real: marking up content that is not visibly on the page is a manual-action risk, and the
`seo-check.mjs` discipline in this repo ("only emit what you hold") is the reason to trust it.

**F. `hreflang` — not needed, and adding it would be wrong.** The site is one language
(`<html lang="en">`). There is no second locale to point at. Say so and move on.

**G. Canonical for superseded exams — missing, and it is the duplicate-content risk.**
Eight exams are non-current; **seven have published, indexed pages**: retired `AI-102`,
`AZ-204`, `AZ-500`, `SC-400`; scheduled `DVA-C02` (retires 2026-11-30), `MS-102`,
`SAP-C02` (retires 2026-11-16). The `exams` table already carries `successor`, and
`catalog.js:40-56` already prints a human-facing banner ("This exam retires on …"). The *machine*
half is missing: those pages should be `noindex,follow` **with a canonical pointing at the
successor course**, not `index,follow` with a self-canonical. Two of those pairs are the
duplicate-content problem in §3.4. (Five of the seven have a successor recorded —
`AI-102→AI-103`, `AZ-204→AI-200`, `AZ-500→SC-500`, `DVA-C02→AWS-DVA3`, `SAP-C02→AWS-SAP3` — and
can be canonicalised today by joining `exams.successor` to `exams.short_code` to the successor's
published course. `SC-400` and `MS-102` have `successor = null`: they need one data entry each
before they can be canonicalised, and until then they should at least be `noindex,follow`.)

**H. `<lastmod>` in the sitemap — correctly absent.** `seo.js:191-193` explains why. Keep it
that way, but note that `courses.created_at` exists and could honestly date a *first published*
date; the sitemap spec has no such field, so the honest place for it is the `Course` node
(`datePublished` / `dateModified` are valid `Course` properties, and `courses.created_at` is
accurate for `datePublished`).

**I. Per-exam Open Graph image — missing.** One shared `icon-512.png` for every page.
`tools/make-icons.mjs` already hand-writes PNGs with `node:zlib` and no dependencies, so a
per-exam OG image is technically feasible; the hard part is text rendering, not PNG encoding.
Cheaper 90% version: generate the 75 images **once, offline**, from the exam code + question
count, and serve them as static files with the slug as the filename.

**J. A `/terms` page and a footer copyright — still not started.**
`docs/SEO_AND_CONTENT_PROTECTION.md:337` lists it as item 7. It does nothing for ranking and
everything for a public commercial site: it is the legal standing a DMCA takedown needs.

**K. Per-question pages — do not build them.** This is the trap. 17,713 questions across 92
exams and 3 exam versions would be near-duplicate pages at massive scale, and 609 prompt groups
are *already* duplicated across courses (§3.4). Indexing questions would multiply the duplicate
problem by 240. The right long-tail play is **unique explanatory pages per exam** (the study
guide, the trap list, the methodology), not one page per question.

### 3.4 Three credibility defects on the pages we are trying to rank with

These are not SEO technicalities. They are the things a sceptical candidate notices in the first
ten seconds, and they all sit on the public exam pages.

**Defect 1 — the samples always say "A". (26 of 75 pages.)**
`sampleQuestions()` (`queries.js:1338-1371`) picks the first question of each of the first six
lessons in module/lesson order. Those questions skew to slot A. Measured over all 450 public
samples: **A 249, B 62, C 71, D 68**; and on **26 pages all six are A** (`aws-security-specialty`,
`az-900`, `mb-230`, `md-102`, `ms-102`, `ms-700`, `ms-721`, `sc-100`, `sc-200`, `sc-300`,
`sc-401`, `sc-500`, …). The underlying bank is balanced (4,406 / 4,925 / 4,225 / 4,157), so this
is purely a sampling artefact. The page under the samples says *"6 real questions from this
course … All SC-300 practice questions follow this format"* — a candidate who sees two or three
of our pages concludes the bank is broken and that we are padding. **Cheapest fix:** rotate the
picked questions per course with a deterministic per-course offset (e.g. start at
`hash(slug) % lessonCount`), or pick the first question of lessons 2, 5, 8… instead of 1, 2, 3…
— deterministic, crawler-stable, and it fixes the page copy at the same time.

**Defect 2 — 498 questions are published twice, on four indexed pages.**
Measured duplicate-prompt pairs across the whole bank (609 groups / 1,218 rows, all from three
pairs):

| Pair | Shared questions | Both published & indexed? |
|---|---|---|
| `aws-solutions-architect-professional-c03` (AWS-SAP3, current) ↔ `aws-solutions-architect-professional` (SAP-C02, scheduled) | **301** | **Yes** |
| `aws-developer-associate-dva-c03` (AWS-DVA3, current) ↔ `aws-developer-associate` (DVA-C02, scheduled) | **197** | **Yes** |
| `gcp-pcs` ↔ `gcp-pcs-gcp-pcs` (unpublished twin) | **111** | Page is `index,follow` anyway |

Google sees two near-identical "AWS Solutions Architect Professional practice questions" pages
and two near-identical "AWS Developer Associate practice questions" pages, and picks one (or
penalises both). We already know the answer — the `exams.successor` column says
`SAP-C02 → AWS-SAP3` and `DVA-C02 → AWS-DVA3` — and `catalog.js:40-56` already prints it to the
human. **Fix:** noindex + canonical-to-successor for scheduled/retired pages (defect G above),
and delete or merge the `gcp-pcs-gcp-pcs` twin.

**Defect 3 — 105 questions have a truncated explanation, 51 of them on the SC-300 page.**
The SC-300 public samples read: *"Correct. Custom roles support all three scopes: tenant, app
registration, and administrative unit. This reflects the."* — a sentence cut mid-phrase, on the
single most valuable Microsoft page we own. The pattern is `"This reflects the."` at the end of
the option reason; affected courses: `sc-300` (51), `aws-devops-engineer-professional` (44),
`sf-cert-adv` (5), `sf-adm` (4), `itil5-fdn` (1). The whole point of the page is *"every option
explained"* — and on these pages an option is explained into a non-sentence. `tools/scan-explanation-consistency.mjs`
and `tools/verify-polish-answers.mjs` exist; the truncation check is a one-line regex on top of
the existing tooling (`/[a-z]\.$/i` at the end of an `option_reasons` string).

**Bonus finding — a stale "noindex" narrative in the code comments.** `publicExam.js:16-18` still
says *"No percentages in the skills list. exam_domains.weight is null for every row in the
database, so drawing weight bars would mean inventing numbers a candidate might plan their
revision around."* That stopped being true when the weights landed (293 weighted rows, 73 exams
with weights). The comment now contradicts the product, and `tools/seo-check.mjs:303` still
enforces the old world. Small, but it is how a codebase starts lying to itself.

---

## 4. The stranger → active learner path

### 4.1 The path as it actually is

```
Google "sc-300 practice questions"
  → /courses/sc-300-…            (index,follow, description, key facts, weights, 6 samples)
      → [Sign in to enroll]  ← the only call to action
          → /login?next=/courses/sc-300-…
              → [New here? Create an account]  ← the register link lives here, one hop away
                  → POST /register
                      → if registration_mode = 'approval' (THE DEFAULT):
                            → /pending  ← DEAD END. A human must click "Approve" in /admin.
                      → else:
                            → /onboarding (4 steps: exam → 10-question diagnostic → date+minutes → plan)
                                → POST /onboarding/complete (auto-enrolls one course)
                                    → / (Today dashboard)
```

### 4.2 Where it drops, in order of damage

1. **The approval queue is the single biggest leak.** `settings.js:21` returns `'approval'` as
   the default, `.env.example:60` ships `LMS_REGISTRATION=approval`, and `auth.js:391-405`
   creates the account with `status: 'pending'` and renders `pendingPage()`. For a *free* product
   whose entire value is content, the correct default is `open`. One environment variable.
   **Today there are 11 accounts; 10 are `tester+…@example.com` / `owner@` / `second@` created on
   2026-10-19.** The funnel has never been run by a real learner, so nobody has felt this yet.
2. **The highest-intent page has no signup CTA.** `/courses/:slug` offers exactly one button,
   "Sign in to enroll" (`catalog.js:219-225`). The visitor who arrived to *study* is asked to
   *authenticate* before being told they can study for free. `/practice` and `/exam` get this
   right (`exam.js:96-106` shows "Sign in" **and** "Create account"); the course page does not.
3. **The landing page proves nothing.** `/` shows a hero and six course cards. It does not show
   one real question, one real explanation, one pass mark, one blueprint. The one thing that
   distinguishes this product from a PDF farm is invisible on the page a stranger lands on.
4. **The onboarding wizard is four steps before the first lesson.** Exam → 10 diagnostic
   questions → exam date + daily minutes → plan preview → "Start studying". The diagnostic is
   good (it is the Pluralsight "Skill IQ" pattern the UX research recommends), but it is asked for
   *before* the learner has seen one explanation. There is no "skip" on steps 2–4, and no path
   from a public exam page straight into a lesson.
5. **The return path is unmeasured.** No email digest, no reminder, no "you were at question 14".
   `sessionCountdown()` on Today is a manufactured deadline (the UX research flags it), and it
   is the only re-engagement mechanic that exists.

### 4.3 The active learner → paying customer path

**There is none, and the reason is not "payments are missing" — it is "there is nothing to
sell".** The product is free and complete: every lesson, every question, every explanation, the
simulator and the Recall deck are all available to anyone who signs up. `publicExam.js:139-143`
states the rule honestly:

> *"while studying is free, this paragraph deliberately makes no claim about paid exam
> simulations, because payment does not exist in the app yet. When payments ship, add the
> one-time-unlock line here — not before."*

`docs/HOSTING_AND_PAYMENTS.md` decides the shape: preparation is free; a **one-time payment per
exam** unlocks **3–5 near-exam-style practice quizzes**; three price bands ($9 / ₹500 /
₹350–410). But the "near-exam-style practice quizzes" **have not been built**. The nearest
existing things are the 9 Pearson-style case studies (free, and only for 9 exams) and the
difficulty-balanced practice draw (which, as the UX research notes, is not built to the
blueprint, so it does not feel like the real exam).

**So the smallest thing that would let a learner hand over money TODAY** is not a checkout
page. It is, in this order:

1. **Build the artefact before the till.** The one paid thing we can ship fastest and that
   genuinely differs from the free product is a **blueprint-weighted timed mock exam** — the
   practice draw already exists (`drawPracticeQuestions`, `startPracticeSession`,
   `practice_sessions` with `question_ids`), the weights exist (73 exams), the case-study
   renderer exists (`/exam/case/:id` with a clock and auto-submit). What is missing is a *mock*
   concept: draw N questions **by domain weight**, wrap them in the existing timed shell, and
   label it "mock". That is a routing and drawing change, not a new product.
   **Alternative that is even faster and needs no new rendering: the printable study booklet**
   (see §6, loop D) — objectives + trap cards + a blank answer sheet, printed to PDF. It is
   something a learner can hold, something that can be sold for one payment, and it is the
   Certdemy "Premium Practice Booklet" analogue.
2. **The money plumbing, in its smallest honest form.** The code is already ~80% of the way
   there:
   * `referral_codes` and `discount_applications` tables exist (`db.js:343-370`), with
     `BAND_PRICES_MINOR = { A: 900, B: 50000, C: 50000 }` (¢ and paise) and a referral
     discount of 10% first purchase / 5% after (`queries.js:1424-1426`).
   * `applyDiscount(userId, examId, band)` already computes and **persists** a discount row and
     returns `{ baseMinor, discountMinor, finalMinor, percent, isFirstPurchase }` — i.e. the
     quote-with-breakdown the `HOSTING_AND_PAYMENTS.md` design demands already exists as a
     function; it is simply not called from anywhere a learner can reach.
   * What is missing is exactly two tables (`payments`, `entitlements`) and one gate.
   * **Collection without an integration:** a Stripe/Razorpay **Payment Link** (or PayPal.me,
     or a UPI intent link) is a URL you paste — no webhook, no SDK, no callback, and it works
     from a phone. Payment Links do not need code. They do need a merchant account, and
     `HOSTING_AND_PAYMENTS.md:387-400` is explicit that **the entity/KYC is the true critical
     path** (Razorpay needs an Indian entity and a bank account; Stripe needs an entity in a
     supported country). That is a business task with weeks of lead time, and it should start
     today even though no code is needed for it.
   * **Fulfilment without a webhook:** the admin console already manages users and approvals
     (`/admin/users/:id/approve`). One more button — "mark paid, grant unlock" — inserts an
     `entitlements` row. Delivery becomes "minutes, by hand", which is fine at 10 sales.
3. **The smallest code change set that makes money move end to end** (≈1 day):
   * `db.js` SCHEMA: add `payments(id, user_id, exam_id, provider, provider_payment_id,
     amount_minor, discount_minor, currency, country, price_band, status, created_at)` and
     `entitlements(id, user_id, exam_id, kind, source_payment_id, granted_at, expires_at)`.
     Both are `CREATE TABLE IF NOT EXISTS` in a single template string — no migration tooling.
   * `queries.js`: `recordPayment()`, `grantEntitlement()`, `hasEntitlement(userId, examId)`.
   * One new route `/unlock/:exam` that: reads the band server-side, calls `applyDiscount()`
     (already written), renders the **base price, every discount line and the total** (the
     `HOSTING_AND_PAYMENTS.md` rule: "The breakdown is not decoration"), accepts a referral
     code (calling the never-yet-called `recordReferralCodeUse()`), and hands off to the
     Payment Link.
   * One gate: `if (!hasEntitlement(user.id, examId)) → free mocks; else → paid mocks`. The
     `SEO_AND_CONTENT_PROTECTION.md:252-257` rule applies — **the paid bank must never be
     written into the HTML for an unentitled learner.**
   * One admin action: "grant unlock".
4. **Do not build a pricing page, a tier table or a funnel yet.** `UX_RESEARCH.md` R24 and the
   SEO doc agree: the exam page is a product page, and it stays that way. One line in
   `publicAccessNote()` — "Unlock 3 exam-style mock exams for this exam: $9 / ₹500" — is the
   entire marketing surface for the paid tier, and it appears only when the thing can be bought.

**The honest summary of §4.3:** the fastest revenue is not a checkout page, it is a *product
page for a mock exam and a printable booklet*; the fastest money *movement* is a pasted payment
link plus a 6-line entitlement table; and the slowest part — merchant KYC — is not a code task
at all, so it should start immediately.

---

## 5. The growth loops a self-hosted, free product actually has

| Loop | Possible with what exists? | What it would take | What it is worth |
|---|---|---|---|
| **A. SEO on the exam pages** | **Yes — the loop exists and is half-built.** 75 indexed pages, unique descriptions, `Course` + `BreadcrumbList` JSON-LD, a sitemap that agrees with the robots rule. | Fix the three defects in §3.4; add `offers` + `syllabusSections` + `ItemList`; publish the 17 missing exam pages; noindex+canonical the 7 superseded ones; add `?q=` search; per-exam OG image; **get a domain and submit Search Console**. | **The only loop that compounds without anybody's permission.** Highest expected value, and it is the only one that keeps working while you sleep. |
| **B. Shareable study links** | **No.** Every lesson, quiz, practice run and flashcard requires a session (`requireUser`). The only public object is the course page. No `navigator.share`, no `print` stylesheet, no per-question URL, no OG image beyond the app icon. | The cheapest real version is **not** a share link to a lesson (that needs a public per-question renderer and re-opens the scrape question). The cheapest version that actually spreads is a **shareable artefact**: (i) a printable booklet URL, (ii) a "readiness card" image (readiness %, streak, badges — the data already exists on the Today page) rendered as an SVG the learner can post, (iii) a per-exam trap-card page that is public. | High if it is an artefact; low if it is a deep link. The audience for cert prep shares in WhatsApp/Telegram/LinkedIn and Discord, not by pasting private URLs. |
| **C. The Referral code** | **Machinery yes, loop no.** `referral_codes` + `generateReferralCode()` + `getReferralInfo()` + `applyDiscount()` + a copy button in Settings (`study.js:205-216`, `app.js:1008-1040`) — but **0 rows** in both tables, `recordReferralCodeUse()` **never called**, no `?ref=` capture, no code field on `/register`, and the reward is a discount on a purchase that cannot happen. | 1) capture `?ref=` on every public page into a hidden field and call `recordReferralCodeUse()` at signup; 2) a referral landing page (`/r/CODE`) with a share button; 3) an actual thing to be rewarded. **Before payments exist, the reward cannot be money — use status** ("Founding member", a badge, priority on the 17 unpublished exams). | High once there is a paid tier (10%/5% is already implemented and sane). Medium before that (status-based referral in a self-hosted product spreads through study groups, not through ads). |
| **D. Printable notes / study booklet** | **Content yes, print no.** `lessons.content` prose, 1,220 overviews, 943 interview Q&As, 4,062 trap cards, per-module minutes — all present. There is **no `@media print` rule in `public/styles.css`**, no print route, no PDF. | A `/booklet/:exam` route + a print stylesheet. It becomes a genuinely good artefact: objectives, one trap card per page, a blank answer sheet, the weights, the exam-day checklist. | **The best candidate for the first paid product**, and the best link magnet: a PDF gets shared; a URL rarely does. It is also the one thing we can build without an answer, without a mock-exam engine, and without touching the free product. |
| **E. A public question of the day** | **Half.** `sampleQuestions()` is already deterministic and public-safe; `drawPracticeQuestions` exists; there is a `questions` table with `difficulty`, `option_reasons` and a lesson link. What is missing is a public daily surface. | A `/today` route: one question per day, chosen deterministically by date (so it is crawlable and archiveable), with the explanation, the source lesson, and a link to the course. Add `sitemap` entry, `lastmod` (genuinely daily here, so `<lastmod>` becomes honest and can be added). | Medium. It creates a daily crawl trigger and a reason to return, and each day's page is unique text (so it is not a thin-page risk). Low volume: ~365 pages a year. |
| **F. An email digest** | **Transport yes, everything else no.** `src/mail.js` is real and good (API / SMTP / file transports, header-injection guards, never throws). But: transport is currently **`file`** (messages land in `data/outbox`), there is **no scheduler** (docker-compose has only `lms` + `cloudflared`; the host cron exists — `deploy/backup.sh` documents a daily 03:15 cron), **no digest template, no unsubscribe, no preference store**, and no `digest` string anywhere in the repo. | `LMS_MAIL_API_URL` or `LMS_SMTP_*` (no code), a cron entry calling a new `tools/digest.mjs`, one template, and an `unsubscribe` table + `List-Unsubscribe` header. | High for retention, zero for acquisition. It is the only thing that answers "the learner closed the tab at question 14 and never came back". Do it after the funnel works, not before. |
| **G. Community / forum** | No. And for a self-hosted free product run by one person, a forum is a support burden, not a loop. | — | Low. ExamTopics' community is their moat; we should not try to out-community them. |
| **H. Vendor / community partnerships** | The referral table has `reason` and the discount design has a "partner college / NGO coupon" concept (`HOSTING_AND_PAYMENTS.md:307-321`) — so the *shape* is there. | Named partners (colleges, bootcamps, Discord study groups, YouTube channels). Each needs a tracked code. `referral_codes` has `usage_count` and `used_by` — exactly the shape a partner code needs. | Medium-high and cheap, but it needs a product to point at (share a free exam page, get a badge). |

### The two loops that are actually available today

1. **SEO on 75 exam pages** — free, compounding, already 80% built.
2. **A per-exam public "study guide + trap list" page** — built from content that already exists
   in the database (overviews, interview Q&As, 4,062 trap cards), unique per exam, publishable
   without touching the login wall.

Everything else in the table needs either a paid product (C, D) or a transport (F).

---

## 6. The competitive set — honestly

| Player | What they actually are | Where they beat us | Where we beat them | Verdict |
|---|---|---|---|---|
| **PDF dump farms** (examcollection, spoto, passitexams, cleartcatnet…) | Huge volumes of "real exam questions" PDFs, often stale, often out of date, frequently with malware or fabricated social proof. | Volume, freshness claims, the exact "dumps" query, domain authority. | Accuracy, structure, per-option reasoning, no PDF spam, 92 exams in one place, no account needed to read. | **Do not compete.** Chase the "practice questions with explanations" intent instead and let them own "dumps". |
| **ExamTopics** | The scale player. One page **per question**, community discussion attached, free with a Pro tier. | Per-question long-tail pages ("how do I do X in Entra"), community, index size, brand. | Our per-option reasoning is better than a paragraph explanation; we have weights, a blueprint, lessons, labs, an SRS, a timed simulator; we are self-hosted and vendor-neutral; reading our samples needs no account. | **The real competitor, and they win on SEO mechanics.** Their weakness is exactly our strength: a question is a fact, a *domain* is a subject. That is why we should own exam-level pages, not question-level ones. |
| **Vendor courses** (Microsoft Learn, AWS Skill Builder, Acloud Guru/KodeKloud) | Authoritative, vendor-aligned, video + hands-on labs in real clouds + official practice tests + vouchers. Often included with a certification bundle. | Authority, real lab sandboxes, accuracy, instructor support, and the fact that the exam voucher is bundled. | Free, 15 vendors, one login, offline, self-hosted, no vendor marketing, and per-option explanations they do not offer. | **Concede the labs; win the questions.** Our 29 labs for 1,220 lessons is not a lab business. |
| **Exams4Free-style free sites** | Volume + simplicity, usually with an email wall before the download. | The email wall is their funnel; they convert addresses. | No email wall on our public pages; the sample answers are visible immediately. | **We are the better version of them.** Same query, better product, no gate. |
| **Anki** | The spaced-repetition algorithm everyone uses; enormous community deck library, FSRS, add-ons. | Algorithm maturity, ecosystem, import/export, offline apps. | Our SRS is built in and free; our decks are exam-specific (4,062 trap cards) rather than community-made; our questions carry the reasoning the card needs. | **Borrow, don't fight.** `UX_RESEARCH.md` §6.3 already identifies `fsrs4anki` (MIT) as a vendorable upgrade. Missing from ours: an **Anki-compatible export** of the 4,062 cards, which is a two-hour job and would put us inside a channel we cannot currently reach. |
| **Certdemy** | Thin product, rich dashboard. Readiness %, pace, risk signals, adaptive drills, printable booklet, one-question-at-a-time UI, pass guarantee. | Dashboard sophistication, printable booklet, pass guarantee, marketing. | Free; no paywall on 17,700 questions; per-option reasoning they sell as premium; self-hosted. | **Their printable booklet is our best first paid artefact** (§5, loop D). |
| **Learnzapp** | Freemium mobile apps, 250k+ users, adaptive quizzes, articles, "pass guarantee", CISSP/CompTIA focus. | Mobile apps, brand, distribution, adaptive engine, pass guarantee, marketing spend. | Deeper explanations, vendor-neutral breadth, self-hosted, open. | **They win distribution; we win depth.** A mobile PWA (the manifest already exists) is the cheapest way to compete with them. |
| **StudyRaid** | AI-generated courses and quizzes, wide subject coverage. | Breadth, AI content generation, speed of producing new material. | Ours is hand-authored, vendor-anchored and reviewed; theirs is generated. | Different game. Ours is the "real" one. |
| **Pass4Exams / CertKing / vendor resellers** | PDF + VCE + "guaranteed pass" bundles. | Perception of exam-day realism (VCE files). | Honesty. | Ignore. |

### Our honest advantage, in one paragraph

**We are the only free, vendor-neutral product where the wrong answer is explained.** 99.85% of
17,713 questions carry a per-option reason (`option_reasons`: 17,687 rows), and it is rendered
for every option including the correct one. ExamTopics gives you a paragraph; Exams4Free gives
you a letter; Certdemy sells the reasoning as a premium feature; vendor courses give you a
video. We give you the reasoning, free, for 75 exams, and we never claim to be the real exam.

### What they have that we do not — the honest list

1. **A purchase flow.** Zero. No checkout, no pricing page, no receipts, no refunds.
2. **Merchant identity.** No business entity, no KYC, no tax handling (`HOSTING_AND_PAYMENTS.md`).
3. **Mobile apps.** We have a PWA manifest and no push, no offline, no store presence.
4. **A community.** ExamTopics has per-question discussions; we have nothing.
5. **Real labs.** 29 labs for 1,220 lessons, against KodeKloud's live AWS/Azure/GCP sandboxes.
6. **Official vendor content and vouchers.** Microsoft's readiness videos and exam vouchers are
   free but only from Microsoft.
7. **Adaptivity.** Our practice draw balances by difficulty, not by blueprint, and the Recall deck
   is a hand-rolled SM-2, not FSRS.
8. **Authority and track record.** We have 11 accounts, 1 quiz attempt, 0 practice attempts.
9. **A published, dated "skills measured" list.** Microsoft dates theirs; ours has no date.
10. **Print/PDF.** Nothing.
11. **Any analytics at all.** We cannot tell a stranger from a learner from a churned user.

### The positioning line this implies

> Not "the free ExamTopics". **"The free exam room for people who want to know *why*, with a
> blueprint, a plan, and an explanation for every wrong answer — for 92 exams, from 15 vendors,
> on your own server."**

---

## 7. Messaging

### 7.1 The landing page — one sentence

> **"Free preparation for 92 certification exams — and every wrong answer explains why it is wrong."**

*(Use "92" only once the remaining 17 exam pages are published; until then the honest number is
75 and the sentence should say 75. Publishing the 17 is cheaper than softening the claim.)*

Supporting line already on the page and worth keeping, because it is the product's real
differentiator: *"each question explains why the other three answers are wrong."* The hero should
prove it — show one real question with its four explanations, on the page, before the visitor is
asked for an email address.

### 7.2 A listing (Product Hunt, a directory, a "best free exam prep" roundup)

> **CertForge is a self-hosted LMS with 92 real exam banks — 17,700+ questions, 1,200 lessons,
> walkthrough videos, spaced-repetition recall and a timed case-study simulator — where 99.8% of
> questions explain not just the right answer but why each of the three wrong ones is wrong. Free,
> vendor-agnostic, and self-hostable in one command.**

### 7.3 A social post

> **Free SC-300 practice questions that explain themselves. 443 questions, every distractor
> annotated — "why B is wrong: the scope supports tenant, app registration and administrative
> units, but that does not capture the flexibility." No account needed to read six of them. No
> account needed, ever, to read them.**

*(The second half of that post is only true if we keep the samples public — which the SEO doc
decides deliberately, and which is the right call.)*

### 7.4 Two more, because they cost nothing

- **Reddit / study-group answer** (highest-intent, lowest-cost channel, and it is where this
  audience actually is): *"I built a free site with 443 SC-300 questions where every wrong option
  has its own explanation. The blueprint weights are from Microsoft's own study guide. Happy to
  add whatever domain you're weakest in."* — invite the request, don't pitch.
- **Listing / directory one-liner**: *"CertForge — free, self-hosted certification prep for 92
  exams across 15 vendors. 17,700 questions, every distractor explained. Docker up, done."*

---

## 8. The top five growth actions

Ordered by (expected value ÷ effort). Every one names the file it touches and the number that
would prove it worked.

---

### **#1 — Put the thing on the internet, and turn the tap on.**
**Effort: S (a day of ops, not code).**

- Buy the domain; point it at the Cloudflare tunnel; set `LMS_PUBLIC_URL=https://lms.<domain>`
  (the code already reads it — `seo.js:25-36` — and every canonical, the sitemap and
  `robots.txt` will start emitting the real URL automatically; `mail.js:29-31` uses it for links
  too). Set `HOST=0.0.0.0` behind the tunnel and `LMS_TRUST_PROXY=1`.
- **Set `LMS_REGISTRATION=open`** (currently the default is `approval`, `settings.js:21`). A free
  product that queues sign-ups behind a human is a product with a closed door.
- Submit `sitemap.xml` to Google Search Console and Bing Webmaster Tools. Enable
  `LMS_MAIL_API_URL` or SMTP in the same sitting so the password-reset link leaves the outbox.
- Add a **first-party funnel table** (`funnel_events(id, user_id, session_hash, event, path,
  referrer, created_at)`) and write three events: `view_course`, `click_sample`, `signup`.
  Right now we cannot tell whether anyone converts, so every other number in this document is
  unfalsifiable.

**Metric:** Search Console **indexed pages = 78/78** within 4 weeks of the domain going live;
`/courses/*` pages receiving ≥1 impression per day by week 6; and, from the funnel table, a
**course-page → signup conversion rate** (target ≥ 8%; we currently have no baseline because we
have no visits).

---

### **#2 — Fix the three credibility defects on the 75 pages we are asking Google to rank.**
**Effort: S–M (one query change, one robots rule, one regex).**

a. **Sample answer-position skew.** Rotate the six sampled questions per course
   (`sampleQuestions()`, `queries.js:1338`) so no page shows six A's. Deterministic, so crawlers
   still see stable content.
b. **The 498 duplicated questions.** `noindex,follow` + `<link rel="canonical">` to the successor
   for the seven published non-current exam pages (`catalog.js:248` + `exams.successor`), and
   merge or delete the `gcp-pcs-gcp-pcs` twin. Also make the page's robots rule agree with the
   sitemap rule by requiring `published = 1`.
c. **The 105 truncated explanations** ("…This reflects the."), 51 of them on SC-300 — repair the
   text, and add a `tools/scan-truncated-reasons.mjs` check so it cannot come back.
d. Fix the two stale assertions in `tools/seo-check.mjs` (`noindex.length > 0`, and "no invented
   skill weights") so the suite tests the current product, and add the new invariants above.

**Metric:** automated check passes on every published course page — **max answer-slot share ≤ 3/6
on every page** (today: 26 pages at 6/6); **zero shared prompts between two indexed courses**
(today: 498 across four AWS pages); **zero truncated option reasons** (today: 105). Plus
Google Search Console: "Duplicate content" / "Alternate page with proper canonical" leaving the
report for `/courses/*`.

---

### **#3 — Ship the per-exam Study Guide + Trap List as public, indexable pages.**
**Effort: M.**

Add a public section to `/courses/:slug` (or a `/guides/:slug` sub-page) built entirely from
data we already hold:
* **Objectives** — `lessons.overview` for the course's lessons (1,220 lessons, 265,857 chars
  total; ~16 lessons × ~200 chars per published course) + module titles + `est_minutes`.
* **The traps** — the exam's `flashcards` rows (`front`/`back`, e.g. *"How do you prevent even
  tenant-wide Global Administrators from modifying or deleting a sensitive security group…"*).
  65 of 75 courses have them; 4,062 cards total.
* **The blueprint** — the weighted `exam_domains`, plus a `skills_measured_as_of` date read from
  the vendor's study guide (the field does not exist yet; it is one column and one seed patch —
  `UX_RESEARCH.md` R5 already specifies it).
* **A real methodology block** — the "how to use these questions" answer (the ExamSnap four-step
  wrong-answer review protocol, which our `option_reasons` data supports natively).

Also emit the matching JSON-LD: `Course.syllabusSections` → `Syllabus` → `SyllabusSection` per
module, and `Course.offers` with `price: 0`.

**Metric:** **pages per session from Google on `/courses/*` rising from 1.0 → ≥1.6** (measured in
Search Console), and **the share of organic signups that came from a course page whose study
guide was viewed** (needs the funnel table from #1). Secondary: indexation of `/guides/*` within
30 days.

---

### **#4 — Make the referral loop real, and give it something to reward.**
**Effort: M.**

* Capture `?ref=CODE` on every public page (landing, catalog, vendors, course) into a hidden
  field, and call the already-written `recordReferralCodeUse(code, userId)` at signup
  (`queries.js:1470`) — that function has **never been called**.
* Add a referral field to `/register` and a `/r/:code` landing page with a copy/share button
  (the copy button already exists in `app.js:1008-1040`; it copies to the clipboard).
* **Reward status, not money, until money exists.** A badge ("Founding member"), a visible
  "referrals: N" count on the learner's Settings page (the data is already there:
  `getReferralInfo()` returns `totalUsages`), and priority on the 17 unpublished exams when they
  ship. Status rewards work in a free product; percentage-off rewards need a checkout.
* The moment a paid artefact exists (see #5), switch the reward to the already-implemented
  10%/5% discount via `applyDiscount()`, and turn `?ref=` into a real quote.

**Metric:** **referral-attributed signups ≥ 5% of all signups** within 8 weeks (measurable from
the funnel table: `referrer`/`ref` captured at signup), and **≥1 shared link per 3 active
learners** (measurable from `referral_codes.usage_count`, which already exists and already
counts).

---

### **#5 — Build the one thing that can be sold, and the smallest path to being paid.**
**Effort: M for the artefact, S for the till, and *weeks of lead time* for the merchant account —
start the lead time today.**

* **Artefact (M):** a **blueprint-weighted timed mock exam** per exam, built on what exists:
  `drawPracticeQuestions` → replace the difficulty balancing with **domain-weight allocation**
  using the 73 exams that have weights, render it in the existing `/exam/case/:id` shell with its
  clock and auto-submit, and mark it as a mock. Runner-up: the **printable study booklet**
  (`/booklet/:exam` → objectives + trap cards + a blank answer sheet + the blueprint + an exam-day
  checklist; needs a `@media print` block, which `public/styles.css` does not have).
* **Till (S):** create the `payments` and `entitlements` tables in `db.js`; add
  `recordPayment` / `grantEntitlement` / `hasEntitlement` to `queries.js`; add a `/unlock/:exam`
  page that calls the already-written `applyDiscount()` and prints the base price, every
  discount line and the total (the `HOSTING_AND_PAYMENTS.md` transparency rule); add one admin
  button ("mark paid, grant unlock"). Collect via a **pasted Stripe/Razorpay/PayPal payment
  link** — no SDK, no webhook, works on a phone.
* **Critical path (business, not code):** start the merchant KYC now. `HOSTING_AND_PAYMENTS.md`
  is explicit that the entity is the blocker, not the code, and that Band C (poorest countries)
  may have **no card rail at all** — in which case a discount is useless without a local rail
  (Paystack / Flutterwave / Xendit).
* **Respect the two rules that are already written down:** the paid bank must never be written
  into the HTML for an unentitled learner (`SEO_AND_CONTENT_PROTECTION.md:252-257`), and the exam
  page gets **one** line about the unlock — never a pricing table or a tier funnel
  (`UX_RESEARCH.md` R24).

**Metric:** **first 10 payments**, of which ≥3 are at the ₹500 Band B price (i.e. the band logic
works and the discount is not collapsing the price); then **repeat purchase rate per exam ≥ 25%**
(a learner buying SC-300 then AZ-104 proves the one-time-per-exam model, not a subscription);
and **refund/support requests = 0** (if people want refunds, the booklet was not worth paying
for).

---

## 9. What I could not verify

1. **Real traffic, rankings, click-throughs.** There is no analytics, no Search Console, and the
   site has no public URL. Every ranking statement in §3 is a *readiness* judgement, not a
   forecast.
2. **Whether anyone has ever completed a lesson.** `quiz_attempts` = 1 row, `practice_attempts`
   = 0, `activity` = 2 rows, `flashcard_reviews` = 1 row. The funnel has never been run by a
   real learner, so the drop points in §4.2 are read from the code, not observed.
3. **Whether the truncated option reasons (105) are an artefact of the *page* or of the *data*.
   I verified the data** — the stored `option_reasons` JSON ends in `…This reflects the.`
4. **The duplicate-question pairs.** I measured shared *prompts* (identical text across
   courses), not whether the option sets are identical too. For the AWS pairs they almost
   certainly are, but I did not hash the full option arrays.
5. **Competitor pricing and traffic.** I read the competitors' own marketing pages and search
   results; I did not run any of them, and I have no traffic estimates for any of them.
6. **Whether the 17 unpublished courses are "nearly ready" or "abandoned".** I know 820
   questions and 3 indexable banks among them; I do not know the editorial state.
7. **The 9 case studies** — I verified the count and that they render; I did not read all nine
   for quality.
8. **Email deliverability.** `mail.js` is well built, but the transport is `file` on this
   machine, so no message has ever left a real inbox from this instance.
9. **The merchant KYC timeline.** I cannot estimate it; `HOSTING_AND_PAYMENTS.md` only says it is
   the longest lead time.

---

## 10. Evidence index

| Claim | Where to look |
|---|---|
| Public pages opt into indexing; everything else is `noindex,nofollow` | `src/views.js:95-120` |
| `pageMeta`, canonical, `Course`/`CourseInstance`/`BreadcrumbList`/`Organization`/`WebSite` JSON-LD | `src/routes/seo.js:42-124` |
| robots.txt (AI crawlers refused, Googlebot never blocked) + sitemap (3 + indexable courses) | `src/routes/seo.js:126-200`; live `/robots.txt`, `/sitemap.xml` |
| The six public sample questions, the "every option explained" claim, the "Free to study" panel | `src/publicExam.js:99-149`; live `/courses/sc-300-…` |
| Indexability rule (≥6 questions, no option slot ≥85%) | `src/queries.js:1292-1334` |
| Sample selection (first question of each of the first six lessons) | `src/queries.js:1338-1371` |
| Registration default `approval`; pending users | `src/settings.js:16-22`; `src/routes/auth.js:391-405` |
| The four-step onboarding wizard | `src/routes/auth.js:478-646` |
| Referral code mint + copy button | `src/routes/study.js:205-216,364-373`; `public/app.js:1008-1040` |
| Referral tables, band prices, 10%/5% discount, `applyDiscount` | `src/db.js:343-370`; `src/queries.js:1412-1530` |
| No `payments`/`entitlements` tables; 0 referral rows; `recordReferralCodeUse` never called | `src/db.js:23-371`; `data/lms.db`; repo-wide search |
| The three-band price design, the Band C discount engine, the KYC blockers | `docs/HOSTING_AND_PAYMENTS.md:105-200,222-341,387-400` |
| Case studies (9), labs (29), flashcards (4,062 / 65 exams), interview Q&A (943 lessons), overviews (265,857 chars) | `data/lms.db` |
| Case-study simulator with clock and auto-submit; the drill | `src/routes/exam.js:119-353` |
| Difficulty-balanced practice draw, unseen-first, session-backed | `src/routes/practice.js:83-120`; `src/queries.js` |
| Recall deck (Again/Hard/Good/Easy) behind the login | `src/routes/flashcards.js` |
| Mail transports (api / smtp / file), never throws, header-injection guard | `src/mail.js:1-260` |
| Zero-dependency PNG writer (for a future per-exam OG image) | `tools/make-icons.mjs` |
| Host cron available for a future digest job; no cron in compose | `deploy/backup.sh`; `docker-compose.yml` |
| Existing SEO verification suite (with two stale assertions) | `tools/seo-check.mjs` |
| Prior art to not repeat | `docs/UX_RESEARCH.md` (R1–R24), `docs/SEO_AND_CONTENT_PROTECTION.md` |

---

*One line to end on: the content is not the bottleneck. The product is genuinely better than the
free competition on the axis that matters — explanations. What is missing is a door, a
measurement, and a domain.*
