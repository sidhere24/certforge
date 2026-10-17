# SEO and content protection — the plan

*Status: strategy document. Nothing in here is built yet.*

Three goals, and they do not all pull in the same direction:

1. Be found by every search engine.
2. Stop other AI systems from extracting the content.
3. Keep the business thinking private.

Goals 1 and 2 are in direct conflict. This document explains the conflict, the
resolution, and the order to build in.

---

## 1. The conflict, stated plainly

Search engines must be able to read your pages or you cannot rank. Modern search
results increasingly answer the question **on the page** rather than sending the
visitor to you — Google's AI Overviews, Bing's Copilot answers.

So "rank in Google" and "be invisible to AI" cannot both be true everywhere. Anyone
who tells you otherwise is selling something.

### The resolution: split the content, and split the crawlers

There are two independent levers, and separating them is the whole trick.

**Lever one — not all crawlers are the same.**

| Crawler | What it controls | Block it? |
|---|---|---|
| `Googlebot` | your search ranking | **Never** |
| `Bingbot` | your search ranking | **Never** |
| `Google-Extended` | Gemini training and AI grounding — **not** your ranking | **Yes, freely. Costs nothing.** |
| `GPTBot` | OpenAI training corpus | Yes |
| `ClaudeBot` | Anthropic training corpus | Yes |
| `CCBot` | Common Crawl — the corpus many models train on | Yes |
| `PerplexityBot`, `Bytespider`, `Amazonbot`, `Applebot-Extended`, `meta-externalagent`, `Diffbot` | AI products and corpora | Yes |

You can refuse **AI training** while staying **fully searchable**. This is the single
most useful fact in this document.

**Lever two — not all your content is the same.**

| Layer | Who can read it | Its job |
|---|---|---|
| **Public** — `/`, `/catalog`, `/courses/:slug`, `/vendors` | everyone, fully indexable | Pull in search traffic |
| **Account** — lessons, notes, progress, flashcards | signed-in learners | The product |
| **Paid** — near-exam-style quizzes | signed in **and** entitled | The crown jewels |

Give search engines the shop window. Keep the vault locked.

### The honest limitation

`robots.txt` is a **request**, not a lock. The legitimate players — OpenAI, Anthropic,
Google, Microsoft — honour it, and those are the ones building training sets. Pirates
and cheap scrapers ignore it and always will.

Nothing on this list *prevents* copying. The only real wall is **requiring an account**,
and even that only protects what is genuinely valuable enough to be worth a login.

---

## 2. What the site has today — verified audit

Checked against the running code, not assumed.

| Thing | Status |
|---|---|
| `robots.txt` | **Missing** — no route, no file |
| `sitemap.xml` | **Missing** |
| Meta description | **Missing** |
| Canonical URL | **Missing** |
| Open Graph / Twitter cards | **Missing** — shared links show no preview |
| JSON-LD structured data | **Missing** |
| Public indexable pages | **5 kinds already exist**: `/`, `/catalog`, `/courses/:slug` (×53 exams), `/vendors`, `/login` |
| Static file exposure | **Safe** — `server.js` serves only `/assets/` from `public/`, so `docs/`, `seed/` and `src/` are not reachable |
| Rate limiting | **Half-built** — `src/ratelimit.js` is generic and `clientIp()` already reads Cloudflare's `cf-connecting-ip` |
| Auth gating | Working — `/lessons/:id`, `/settings`, `/account/export` all require a login |

**The important finding:** you already have 53 public exam pages built by
`src/routes/catalog.js`. They are crawlable *right now* and completely unoptimised — no
title beyond `"<name> · CertForge LMS"`, no description, no structured data.

That changes the plan. This is not "build an SEO surface". It is **"dress the one you
already have"**, which is far less work and far more valuable.

---

## 3. Phase 1 — technical SEO foundation

**Size: small. Risk: none. This only adds; it changes no existing behaviour.**

### 3.1 `robots.txt`

New route in a new `src/routes/seo.js`, registered in `server.js` **before** the router
lookup (alongside the existing `/healthz` special case at line 79).

Content shape:

```
User-agent: *
Allow: /
Disallow: /login
Disallow: /register
Disallow: /admin
Disallow: /account/
Disallow: /practice/
Disallow: /exam/
Disallow: /settings

# AI training corpora — refused. Search ranking is unaffected.
User-agent: GPTBot
Disallow: /
User-agent: ClaudeBot
Disallow: /
User-agent: CCBot
Disallow: /
User-agent: Google-Extended
Disallow: /

Sitemap: https://<your-domain>/sitemap.xml
```

Deliberately **absent**: any `Disallow` for `Googlebot` or `Bingbot`.

### 3.2 `sitemap.xml`

Generated from the database, not hand-written, so it can never go stale.

- one `<url>` per exam: `/courses/<slug>`
- `/`, `/catalog`, `/vendors`
- `<lastmod>` from the content's own timestamps
- `<changefreq>`/`<priority>` omitted — Google ignores both, and including them is noise

Served with `content-type: application/xml`.

### 3.3 Meta tags in `layout()`

`src/views.js` line 6:

```js
export function layout({ title, user, active = '', content, flash = '', breadcrumbs = '' })
```

Add optional `description`, `canonical`, `robots`, `ogImage`, `jsonLd` parameters. All
default to sensible values, so **no existing caller breaks** — callers opt in one at a
time. Insert into the `<head>` block at lines 79–89.

Emitted per page:

- `<meta name="description">` — one unique sentence per exam page, generated from that
  exam's own description and domains. Duplicate descriptions across pages are worse than
  none, so this must be derived per page, never templated from the page title.
- `<link rel="canonical">` — protects against `/courses/x` and `/courses/x/` being read as
  two pages.
- `<meta name="robots">` — `index,follow` on public pages, `noindex,follow` on
  `/login`, `/register`, `/pending`, `/reset-password`.
- Open Graph + Twitter card, so shared links render a real preview.

### 3.4 JSON-LD structured data

This is what produces rich results. Emitted as a single `<script type="application/ld+json">`.

| Type | Where | Why |
|---|---|---|
| `Organization` | `/` | Establishes who publishes the site |
| `WebSite` + `SearchAction` | `/` | Can produce a search box in results |
| `Course` | `/courses/:slug` | The big one — certification courses are a supported rich result |
| `BreadcrumbList` | `/courses/:slug` | Adds breadcrumb trails to results |
| `FAQPage` | `/courses/:slug` | Only where real FAQ content exists |

**Honesty rule:** `FAQPage` markup is only emitted where the questions and answers are
genuinely visible on the page. Marking up invisible content is a manual-action risk, and
Google does penalise it.

---

## 4. Phase 2 — dressing the exam pages *(built)*

**This is where the actual ranking comes from.** Phase 1 made the pages *readable* to
search engines; Phase 2 made them *worth ranking*.

### What shipped

Every `/courses/:slug` page now carries, above the sign-in prompt:

1. **Key facts** — exam code, module and lesson counts, the number of explained practice
   questions, the question difficulty range, the vendor's study estimate and the passing
   score. Every value is read from the database, so it cannot drift out of date.
2. **Skills measured** — the vendor's own domain names, for the exams where
   `exam_domains` holds them.
3. **Six real sample questions** — the correct answer marked, the per-option notes where
   the content carries them, and the "Why:" line. They are rendered by `reviewOptions()`
   from `src/views.js`, so a public sample looks exactly like a graded quiz answer.
4. **A free-to-study statement** — what a visitor actually gets, as a fact about the course.

Two items from the original plan that did **not** ship, and why:

- **The skills table has no percentages.** `exam_domains.weight` is `null` for all 20 rows
  in the database. A weight column would have been invented numbers that a candidate might
  plan their revision around. The vendor's real weights are already visible in the AWS
  module titles (`Cloud Concepts (24%)`), which is honest because it is quoted, not derived.
- **No FAQ section.** Google restricted FAQ rich results in 2023 to government and health
  sites, so the markup now earns nothing; and an FAQ assembled from the same fields as the
  key-facts table would be filler rather than an answer. The real queries —
  `AZ-900 skills measured`, `AZ-900 practice questions with answers`, `AZ-900 passing
  score` — are answered by the sections above. A hand-written FAQ is still worth doing
  later, if traffic justifies the writing.

### The finding that changed the plan

Before publishing anything, I measured what would actually be published. **40 of the 53
public course pages carry cloned placeholder content**: the same questions with only the
vendor name swapped, and every answer in option 2.

```
[CCNA]    "In the Network fundamentals domain, which is a recommended best practice?"
[GCP-ACE] "In the Setting up a cloud solution environment domain, which is a ...?"
          identical options, identical explanation, identical option reasons
```

These are the vendor template courses already deferred pending the knowledge bank.
Publishing them next to the real courses would put 38 near-duplicate pages in front of
Google — precisely the pattern a duplicate-content penalty exists for, and a risk to the
whole domain rather than to those pages alone.

**So indexing is now earned by content, not assumed.** The rule (`courseIsIndexable()` in
`src/queries.js`) is: at least 6 questions, and no single option slot holding 85% or more
of the correct answers. Measured today:

| Content | Courses | Indexing |
|---|---|---|
| A real question bank | 13 | `index,follow` |
| Cloned vendor templates | 40 | `noindex,follow` |

The sitemap lists the 13 plus `/`, `/catalog` and `/vendors` — 16 URLs. A `noindex` URL in
a sitemap is a contradiction and Search Console reports it as an error, so the sitemap and
the page tags are generated from the same rule and cannot disagree.

This is **self-correcting**: when the knowledge bank lands and a template's questions
become real, its page starts being indexed on the next request with no code change.

### The tradeoff — decided

**Six questions per exam are permanently public, and are marketing spend rather than
inventory.** The rest of the bank stays behind the login.

- The public samples carry no ad and no price — they earn the visitor.
- The remaining questions stay behind the login.
- The paid simulations are never in the HTML at all unless the learner is entitled —
  not hidden with CSS, **not sent**.

> **Rule:** never render the paid bank into a page and hide it. If it is in the HTML, it
> is already scraped. Entitlement must be checked **server-side before the bytes are
> written**, exactly as `src/routes/learn.js` already does with `if (!user) return;`.

---

## 5. Phase 3 — protection

**Size: small to medium.**

1. **AI crawler rules** — Phase 1.1, already covered.
2. **Cloudflare bot management** — once hosted publicly, Cloudflare's "block AI
   crawlers" toggle is the strongest technical lever available and costs nothing. Your
   `clientIp()` already reads `cf-connecting-ip`, so the code side is ready.
3. **Scrape rate limiting** — `src/ratelimit.js` already exposes everything needed:
   `rateLimit(key, { limit, windowMs })` and `clientIp(req)`. Add a limiter to the public
   catalogue routes, keyed per IP, generous enough that a human never notices.
4. **Terms of Service and copyright** — a public `/terms` page. This does not stop anyone
   technically. It gives you legal standing and a DMCA route, which is what actually gets
   a clone taken down.
5. **A copyright line in the page footer** — the existing footer at `src/views.js`
   line 107 is the place.

### What NOT to build — and why

I want this list on the record, because each of these is commonly recommended and each is
worse than useless:

| Tempting | Reality |
|---|---|
| Disable right-click / text selection | Bypassed in one second. Breaks real users, including accessibility tools. |
| JavaScript obfuscation, "no-copy" scripts | Same. |
| Serve bots different content than users | Google calls this cloaking and penalises the site. Actively harmful. |
| Put text in images | Destroys SEO and screen readers. OCR defeats it anyway. |
| `noai` / `noimageai` meta tags | Abandoned proposal. Nobody honours them. |
| `llms.txt` | This one is **for sites that want to be read by AI**. Wrong direction for you. |
| Hidden prompt-injection text aimed at AI crawlers | Adversarial, can poison AI agents *you* want (including your own content pipeline), and flirts with search penalties. Not worth it. |

---

## 6. Keeping the business thinking private

Separate from content protection, and the honest position is uncomfortable but simple:

**Nothing about this conversation is guaranteed confidential.** Treat anything written
into a hosted AI as potentially retained. I will not promise otherwise.

What genuinely protects you is where the material is **stored**, and here you are in good
shape:

| Asset | Location | Exposure |
|---|---|---|
| Question bank (1,500+) | `seed/courses/` + database | Not web-served |
| Content-generation prompts | `docs/*_PROMPT.md` | Not web-served |
| Pricing and discount formula | `docs/HOSTING_AND_PAYMENTS.md` | Not web-served |
| Live database | `data/lms.db` | Not web-served |

Three rules that actually matter:

1. **Keep the GitHub repo private.** All of the above is inside it. A private repo is the
   only thing keeping the strategy from being public, and it is free and unlimited.
2. **Never serve `docs/` from the website.** Already true — `server.js` line 62 serves
   only `/assets/` from `public/`. If that ever changes, everything in this table leaks.
3. **Never put the pricing formula or prompts into public pages**, a marketing site, or a
   chatbot widget on the site itself.

The weak link is publication, not my memory. Rule 1 and rule 2 are the whole defence.

---

## 7. Order of work

Each phase is useful on its own, and the later ones depend on the earlier ones.

| Order | Work | Size | Status |
|---|---|---|---|
| 1 | `robots.txt` + `sitemap.xml` | small | **done** — Phase 1 |
| 2 | Meta tags in `layout()` | small | **done** — Phase 1 |
| 3 | JSON-LD on public pages | small | **done** — Phase 1 |
| 4 | Key facts, skills measured, content-earned indexing | medium | **done** — Phase 2 |
| 5 | Six public sample questions per real course | medium | **done** — Phase 2 |
| 6 | Cloudflare + scrape rate limits | small | needs public hosting |
| 7 | `/terms` page + footer copyright | small | not started |
| 8 | A hand-written FAQ per exam | large | optional, only if traffic justifies it |

The one decision Phase 2 needed — **how many questions become permanently public** — is
settled at **six per exam**. Items 7 and 8 are the only SEO work left that does not depend
on hosting.

---

## 8. Measuring it — or you are guessing

Ranking work without measurement is superstition.

1. **Google Search Console** — free. Submit `sitemap.xml`, then watch which queries
   actually bring people in. This is the ground truth.
2. **Bing Webmaster Tools** — free, same idea.
3. **Rich Results Test** — Google's own tool; confirms the JSON-LD is valid before it is
   live, rather than after.
4. Your own `/admin` console already tracks usage — worth a look at which exam pages
   convert to sign-ups.

Realistic expectation: **nothing happens for weeks.** New pages are not indexed
instantly, and a brand-new domain with no inbound links ranks slowly. Anyone promising
otherwise is wrong. The 53 exam pages are your realistic way in, because
"AZ-900 skills measured" is a real query with real demand and you can answer it better
than most.

---

## 9. Decisions

**Settled:**

1. ~~How many questions per exam become permanently public?~~ **Six.** Zero means no
   traffic; all of them means no business.
2. ~~Do you want an FAQ section on the exam pages?~~ **No, for now.** Google restricted
   FAQ rich results to government and health sites in 2023, so the markup earns nothing,
   and the queries that matter are already answered above. Revisit only if traffic shows
   FAQ-style queries arriving unanswered. This also removes the largest single piece of
   writing from the plan.

**Still open:**

3. **What is the public domain?** `robots.txt` and `sitemap.xml` already emit absolute
   URLs, and they switch to the real domain the moment `LMS_PUBLIC_URL` is set — so
   nothing is blocked, and nothing needs rebuilding when you choose one.

---

## 10. The honest summary

- You can refuse **AI training** while keeping **search ranking**. That is the whole
  answer to the apparent conflict.
- `robots.txt` deters the legitimate training crawlers. It stops nobody else. The only
  real wall is a login.
- You already have 53 public exam pages. The work is dressing them, not building them.
- **Only 13 of them currently deserve to be indexed.** The other 40 are cloned vendor
  templates, and publishing them would risk the whole domain rather than those pages.
  Their pages stay live for learners but out of the index until their content is real.
- The single highest-value action in this document is **Search Console + a sitemap** —
  free, immediate, and it tells you what is actually happening.
- The single most tempting mistake is **any anti-copy JavaScript**. It is theatre, it
  hurts real users, and it protects nothing.
