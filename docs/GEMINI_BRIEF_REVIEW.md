# Two briefs from Gemini, and what we did with them

*Reviewed on 22 October 2026. The rule throughout: a claim is recorded only
after it has been checked against the code or against the examining body's
own page. Two of the fifteen claims in the deployment brief did not survive
that check, and one of them was the important one.*

---

## 1. The deployment brief ("missing peices by gemini.txt")

### What Gemini says

CertForge is production-ready inside and has four operational gaps that will
break on the public internet: the CSRF secret is ephemeral, the server binds
to localhost, the cookies have no `Secure` flag and the client IP is
misread behind a proxy, and the mail writes to a file instead of sending. Its
fixes: set `LMS_SECRET`, set `HOST=0.0.0.0`, terminate TLS with Caddy and
set `LMS_TRUST_PROXY=1` and `LMS_SECURE_COOKIES=1`, and configure a real
mail provider. Then a full runbook: Cloudflare DNS, a Hetzner or Oracle Cloud
instance, Node 22, a `.env`, Caddy with auto-SSL, a systemd unit, a nightly
`VACUUM INTO` snapshot, and a pre-flight check with `tools/security.mjs`,
`tools/smoke.mjs` and `/healthz`.

### What we checked, and what we found

| claim | verdict |
|---|---|
| The CSRF secret is ephemeral and every restart invalidates every session | **wrong** |
| The server binds to localhost by default | right |
| There is no `Secure` flag without `LMS_SECURE_COOKIES`, and the rate limiter needs `LMS_TRUST_PROXY` to see the real client | right |
| The mail writes to a file and nobody receives it | right — and it was proved today, when a password reset landed in `data/outbox/` and not in an inbox |
| `tools/backup.mjs` uses `VACUUM INTO` | right |
| `seed/build-seed.js`, `tools/security.mjs`, `tools/smoke.mjs`, `/healthz` all exist | right |
| `LMS_REQUIRE_EMAIL_VERIFICATION` is read by the code | right — in `src/routes/auth.js`, not where the brief says |
| The deployment needs a real host, not a laptop | right |

**The wrong one matters.** `appSecret()` in `src/settings.js` does not
generate a secret on boot and throw it away. It reads `LMS_SECRET` if it is
set, and otherwise reads a secret from the `meta` table, and writes one
there only if there is none. The secret is persisted in the database, so it
survives a restart, and a restart does not invalidate anybody's session. The
brief's advice to set `LMS_SECRET` in a `.env` is still worth doing — a
secret that lives in the database is one more thing in the backup — but the
stated reason is wrong, and if it had been acted on the wrong belief, the
damage done by "fixing" it would be nil while the belief itself would have
propagated.

**What we changed:** nothing in the code. The brief's `.env` is the right
shape and the variables are all real; the runbook is a deployment guide, not
a code fix, and a deployment is not something to do from a laptop in
`C:\CertForge`. The two things it names that we do not have are a domain
and a mail provider, and both are decisions for the founder rather than
work for the agent.

---

## 2. The stack brief ("tech stack design by gemini.txt")

### What Gemini says

Keep what CertForge has — `node:http`, `node:sqlite`, zero npm packages,
sub-15ms TTFB, 40MB of RAM, no supply chain. Four ceilings: SQLite's
single-writer lock, no type safety, weak ergonomics for rich interactive
labs, and no offline-first. A rebuild would be HTMX and Web Components on the
client, Go or strict TypeScript on the server, and LibSQL or PostgreSQL with
pgvector on the data tier. Five principles: local-first, zero cognitive load,
micro-milestones, content as code, and performance as an accessibility
feature.

**And its verdict is not to rewrite.** "No. Do not pause to rewrite the system
from scratch. A full rewrite is the classic trap that stalls startups before
finding product-market fit." The path it gives is: keep the core now, add
HTMX later, move the database only when concurrent writes exceed what one
process can take.

### What we agree with, and what we do not

**Agreed, and already the rule:** content as code with validators in CI is
what this repository is. The performance budget is what the CTO panel
enforced. The "do not rewrite" verdict is what that panel said too, from the
other direction — it was asked "should we change the stack?" and it said
keep it. Two independent reviews, same answer.

**Agreed, and not yet done — the SQLite write lock.** This is the one real
technical ceiling, and it is the reason the brief's Phase 3 exists. The
consequence is not hypothetical: a mock is drawn, a session is written, a
score is written, and every learner does that within the same few minutes
after they open the site. The mitigation that is already in place is
`BEGIN IMMEDIATE` on every write path and a `busy_timeout`, so writes queue
rather than fail. The honest position is that this is fine for thousands of
learners and a problem at a hundred thousand, and the fix at that point is
one database setting away, not a rewrite.

**Not agreed, and not now — HTMX.** The argument for it is good: a 14KB
script for partial page updates. The objection is that it is a dependency
whose failure modes we would not own, in a project whose entire value
proposition is that it has none, and the problem it solves — a page reload
between questions — is a page reload that is fast enough already on the
hardware our audience has. If the quiz ever feels slow on a low-end Android
phone, that is a 200KB JavaScript problem, and it should be measured before
it is solved.

**Not agreed — Go, Rust, LibSQL, PostgreSQL, pgvector.** A rewrite in
another language, for a site that has never had a traffic problem, is the
one thing both briefs and both panels warn against. The vector search idea is
the interesting one: matching a learner's weak spot to a question is
genuinely the right idea, and it does not need pgvector to try. The first
version of it should be a SQL query over the `exam_domains` table and the
learner's per-domain scores, which is the data we already have.

**Agreed, and worth doing — the local-first principle.** "A learner should be
able to board a 14-hour flight, open CertForge on their phone, complete two
full practice exams, and have their score sync when landing." The manifest
exists and there is no service worker, so the site is installable but not
offline. A service worker that caches the lesson and the question bank, and
an outbox for the answers, is a real piece of work and it is the single
highest-value thing in either brief. It is also the one thing that needs a
decision about how the answer is reconciled when it lands, and that decision
belongs to the founder.

### What we changed

Nothing in the stack. The two briefs did not find a defect in the code; they
found a deployment checklist and a set of opinions, and the one thing they
got wrong was the CSRF secret.

---

## 3. The rule that came out of it

> A model that can browse will write things the page does not say. It will
> name the proctoring vendor when the page says only "online proctored", and
> it will attach a number to a page that carries none.

Two free models were asked the same question about the Cisco CCNA exam and
one of them answered, wrongly, that a candidate **can** go back to a previous
question. Cisco's own pages say the opposite. That is the whole reason
`tools/verify-taking.mjs` exists, and the reason the free models gather and
never publish.
