# CertForge LMS

A self-hosted learning management system for certification study tracks. Built from
scratch with **zero npm dependencies** — it runs on Node's built-in HTTP server, SQLite
(`node:sqlite`) and `node:crypto`.

## Where things stand (2026-11-10)

| Live numbers | |
| --- | --- |
| Courses (published) | 221 (219) |
| Lessons | 2,521 |
| Questions | 33,280 |
| Hands-on labs | 75 |
| Lessons with video | 1,478 |
| Paid revenue | $0 — the product works; the funnel does not yet |

Regenerate with `npm run status` (read-only). The honest summary: the product is
built, tested (120/120 smoke, 15/15 security) and content-rich; demand and the
first dollar are the open work — see `docs/audits/2X_IMPROVEMENT_PLAN.md` for the
full research-backed improvement map.

Replaces the original single-file `lms.html` prototype (kept in `reference/`) which rendered
but never executed any JavaScript, because the file had been flattened onto one line and its
first `//` comment therefore commented out the entire 615 KB application script.

## Requirements

- **Node.js 22.5 or newer** (24 LTS recommended).
  Check with `node --version`.
- No database server, no build step, no `npm install`.

## Quick start

```powershell
cd "C:\Users\HP\Documents\Default Project"
node server.js
```

Then open <http://127.0.0.1:3000>.

The database (`data/lms.db`) is created and seeded automatically on first boot.

**The first account you register becomes an active administrator.** After that, new sign-ups
follow the *registration mode* (see below). An admin can approve accounts and promote people
from the Admin console.

## Configuration

Every setting is an environment variable. All are optional for local use.

| Variable | Default | Purpose |
| --- | --- | --- |
| `PORT` | `3000` | HTTP port |
| `HOST` | `127.0.0.1` | Bind address. Use `0.0.0.0` to accept connections beyond localhost |
| `LMS_DATA_DIR` | `./data` | Directory holding the SQLite database |
| `LMS_DB_PATH` | `<data>/lms.db` | Exact SQLite file path (overrides `LMS_DATA_DIR`) |
| `LMS_REGISTRATION` | `approval` | Initial registration mode (`open`/`approval`/`closed`); a saved setting wins |
| `LMS_SECRET` | *(generated)* | Secret for signing CSRF tokens. Set it to keep tokens valid across instances/restarts |
| `LMS_TRUST_PROXY` | *(unset)* | Set to `1` when behind a reverse proxy so client IPs and HTTPS are detected |
| `LMS_SECURE_COOKIES` | `auto` | `1` forces the `Secure` cookie flag, `0` disables it, `auto` infers it |
| `LMS_ADMIN_EMAIL` | *(unset)* | Bootstraps/reasserts an administrator with this email |
| `LMS_ADMIN_PASSWORD` | *(unset)* | Password used when creating the `LMS_ADMIN_EMAIL` account (min 8 chars) |
| `LMS_ADMIN_NAME` | `Administrator` | Display name for the bootstrapped admin |
| `GOOGLE_CLIENT_ID` | *(unset)* | Enables Google Sign-In when set |
| `GOOGLE_CLIENT_SECRET` | *(unset)* | Optional; the ID-token flow does not require it |
| `LMS_BACKUP_DIR` | `./backups` | Destination for `tools/backup.mjs` |

### Email (password reset & address confirmation)

Recovery works out of the box with **no configuration**: messages are written to `data/outbox/`
and the action link is shown on screen instead of being emailed. That is enough for a private
install. To actually send mail, set one transport:

```powershell
# Option A - an HTTPS mail API (Resend-shaped: { from, to[], subject, text, html })
$env:LMS_MAIL_API_URL  = "https://api.resend.com/emails"
$env:LMS_MAIL_API_KEY  = "re_..."
$env:LMS_MAIL_FROM     = "CertForge <lms@yourdomain.com>"
$env:LMS_PUBLIC_URL    = "https://lms.yourdomain.com"   # makes links absolute

# Option B - plain SMTP (STARTTLS or implicit TLS, AUTH LOGIN)
$env:LMS_SMTP_HOST = "smtp.yourprovider.com"
$env:LMS_SMTP_PORT = "587"
$env:LMS_SMTP_USER = "apikey"
$env:LMS_SMTP_PASS = "..."
$env:LMS_MAIL_FROM = "CertForge <lms@yourdomain.com>"
$env:LMS_PUBLIC_URL = "https://lms.yourdomain.com"
```

`LMS_MAIL_MODE` forces a transport (`api`, `smtp`, `file`, `off`) and defaults to `auto`
(picks the first configured, otherwise `file`). If a send fails, the message is still written to
the outbox so a reset link is never lost. See `.env.example` for the full documented list.

Set `LMS_REQUIRE_EMAIL_VERIFICATION=1` to block sign-in until an address is confirmed. It is
advisory by default so a local install needs no mail provider.

### Abuse protection

Rate limits are **persisted in SQLite**, so restarting the server does not hand an attacker a
fresh budget. Separate from that, an account locks itself for 15 minutes after 10 consecutive
failed sign-ins, and that lock applies across source addresses. Everything is tunable:

| Variable | Default | Purpose |
| --- | --- | --- |
| `LMS_RATE_LIMIT` | *(on)* | `off` disables all limiters (local testing only) |
| `LMS_LOGIN_IP_LIMIT` | `30` | Sign-in attempts per IP per window |
| `LMS_LOGIN_ACCT_LIMIT` | `6` | Sign-in attempts per IP+email per window |
| `LMS_REGISTER_LIMIT` | `10` | Sign-ups per IP per hour |
| `LMS_RESET_LIMIT` | `5` | Reset requests per IP per hour |
| `LMS_LOCKOUT_THRESHOLD` | `10` | Consecutive failures before an account locks |
| `LMS_LOCKOUT_MINUTES` | `15` | How long a locked account stays locked |

### Registration modes

Set from the Admin console (Admin → Registration) or as the `LMS_REGISTRATION` default:

- **open** — anyone who registers can start learning immediately.
- **approval** — new accounts wait in a queue until an administrator approves them (the default).
- **closed** — no public registration; only administrators create accounts.

The very first account on an empty database always becomes an active administrator, so a fresh
install can never lock itself out.

### Bootstrapping an admin (recommended for public deployments)

With registration closed, create your account from the environment instead:

```powershell
$env:LMS_ADMIN_EMAIL="you@example.com"
$env:LMS_ADMIN_PASSWORD="a-long-random-password"
$env:LMS_REGISTRATION="closed"
node server.js
```

On boot the server creates (or reasserts) that administrator account.

## Scripts

```powershell
node server.js                     # run the app
node seed/build-seed.js            # add anything new without touching progress (safe)
node seed/build-seed.js --check    # show row counts
node seed/build-seed.js --force    # re-import all content (clears per-user progress)
node seed/build-seed.js --force --reset   # wipe everything, including accounts, and re-seed
node tools/smoke.mjs               # 120-check end-to-end HTTP test incl. onboarding (server must be running)
node tools/check-prompts.mjs        # every prompt document still fills in (no stray {{placeholders}})
node tools/security.mjs            # CSRF, rate-limit, headers and approval-queue checks
node tools/first-run.mjs           # first-signup-is-admin check (needs an empty database)
node tools/backup.mjs              # write a consistent copy of the database to backups/
node tools/validate-content.mjs    # check every question before seeding (docs/CONTENT_FORMAT.md)
node tools/validate-content.mjs --strict seed/courses/az-900.json   # gate NEW model-written content
node tools/rebalance-answers.mjs   # spread correct answers evenly across the option positions
node tools/backfill-difficulty.mjs # rate questions 1-5 so difficulty-based quizzes can select
node tools/apply-option-fixes.mjs  # apply a batch of option rewrites from a model (dry run; --write to save)
node tools/resync-questions.mjs    # push edited questions into an existing DB without wiping progress
node tools/generate-content.mjs --exams sc-300 --resume   # unattended generation through the model API
node tools/generate-content.mjs --until-done --import      # every exam in the queue, waiting out rate limits
node tools/init-content-queue.mjs  # (re)build the exam queue and its order
node tools/content-queue-status.mjs  # how far the unattended build has got
node tools/apply-course-file.mjs --file=seed/courses/sc-300.json   # add lessons/questions to a course that already exists
node tools/remove-template-courses.mjs   # drop the AWS/GCP/Cisco filler courses (dry run; --write to apply)
```

`generate-content.mjs` is the answer to "start it and come back later". It loads the
campaign prompt out of `docs/KNOWLEDGE_BANK_PROMPT.md`, drives the model lesson by
lesson, merges each reply into `seed/courses/<exam>.json`, runs `--strict` after every
merge, waits out rate limits and resumes from a checkpoint. It needs an API key
(`GEMINI_API_KEY`, or `OPENAI_API_KEY` + `OPENAI_BASE_URL`); a chat window cannot do
this, because only the API can send the next "continue" after a limit resets. It never
writes to an existing course file unless you pass `--append`, and it imports nothing
into the database unless you pass `--import`.

With `--until-done` it works through **every** exam in `data/content-queue.json`, one
after another, instead of one named exam. This is the mode that can be left alone for
days: a per-minute limit is waited out using the delay the API itself asks for, a
per-day limit is waited out until midnight Pacific when Google's quota resets, and an
exam that keeps failing is parked for the next round rather than stopping the queue.
Double-click `Build-All-Content.bat` for this; `docs/BUILD_ALL_EXAMS.md` explains the
order, the placeholder-replacement rule, and how long it should take.

`--prompt=<file>` points it at a different prompt document, so the same loop can run
the research pass in `docs/RESEARCH_CRAWL_PROMPT.md`; `--prompt-block=<name>` chooses
between the blocks inside a file, and `--print-prompt` shows what would be sent without
spending a call.

`apply-course-file.mjs` is the other half of `--import`. `seed/build-seed.js` only ever
inserts a course whose slug is **new**, so a lesson generated for an exam that is
already in the database used to be merged into the seed file and then silently
skipped. This tool adds missing modules, lessons, tasks and questions to an existing
course - additively, idempotently, and only after `validate-content` accepts the merged
file. It is a dry run until you pass `--write` (and `--db` to touch the database).

`--strict` turns the quality checks into hard failures: the correct option being the longest,
absurd distractors, "difficulty" that is only verbosity, and answers bunched in one slot. Use it
on anything a model wrote. Naming a file limits the run to that file. Every gap-fill batch
since the audit has been gated with it. `resync-questions.mjs` exists because seeding is
additive: once a course is imported it
is never re-imported, so edits to the content files reach the database through that tool rather
than through `--force` (which would wipe learner progress).

Questions may carry `optionReasons` - one short sentence per option, position-aligned with
`options`. The review screen prints each one under its own option, so a learner sees why every
distractor is wrong and not only why the answer is right. The validator fails a list that is the
wrong length or has a blank note, and warns when two options share one reason. The 140 questions
converted from the legacy banks carry it; the field is optional for new content.
```

Plain `node seed/build-seed.js` is additive: it imports any dataset or authored course that is
not present yet (`exam_domains`, `habits`, new courses in `seed/courses/`) and backfills lesson
source keys, leaving users, enrollments and progress untouched. `--force` re-imports every
content table and clears per-user progress and enrollments but keeps accounts; `--reset` deletes
accounts too.

## Running it as a background service (Windows)

The site runs headless so it survives closing windows and reboots:

- **`CertForgeLMS`** — a Windows Scheduled Task that starts at logon. It runs `service-lms.cmd`,
  a supervisor that keeps `node server.js` alive and restarts it within a few seconds if it ever
  stops. Output is appended to `logs\service.log`.
- **`CertForgeLMSWatchdog`** — a second task that runs every 5 minutes and does nothing while
  `/healthz` answers. The supervisor above only helps while its own process is alive; if it is
  interrupted (Ctrl+C in its console, the console window closed, a session ending) it exits
  *cleanly*, so the task goes to `Ready`, Windows' restart-on-failure never fires, and the site
  stays down silently. The watchdog catches exactly that case: it clears anything stuck on port
  3000 and starts the task again. Its activity is logged to `logs\watchdog.log`, which stays
  empty while everything is healthy.
- **`start-lms.bat`** — double-click to bring the site back up at any time (runs the task, opens
  the browser). It never opens a console window you could close by accident.
- **`tools\install-service.ps1`** — installs / repairs both tasks; safe to re-run:
  `powershell -ExecutionPolicy Bypass -File tools\install-service.ps1`

```powershell
schtasks /query /tn CertForgeLMS          # main service status
schtasks /run   /tn CertForgeLMS          # start now
schtasks /end   /tn CertForgeLMS          # stop
schtasks /query /tn CertForgeLMSWatchdog  # watchdog status
```

To check whether the watchdog has ever had to rescue the service, look at `logs\watchdog.log` —
an empty (or missing) file means the service has stayed up on its own.

A standard (non-admin) Windows account cannot create a task that runs while you are logged off,
so the task starts **at logon** — after a reboot, sign in and give it a few seconds.

**Gotcha:** `schtasks /end` stops the wrapper but leaves `node.exe` running and still holding
port 3000, so the next start fails to bind and your edits appear not to have taken effect. To
reload code cleanly, kill whatever owns the port instead:

```powershell
Get-NetTCPConnection -LocalPort 3000 -State Listen |
  Select-Object -ExpandProperty OwningProcess |
  ForEach-Object { Stop-Process -Id $_ -Force }   # supervisor restarts it in ~5s
```

Re-running `tools\install-service.ps1` does this for you.

## Backups

`tools/backup.mjs` uses SQLite's `VACUUM INTO`, which produces a consistent snapshot even while
the server is running:

```powershell
node tools/backup.mjs
# → backups/lms-2026-10-16_09-08-50.db
```

Schedule it (for example with Windows Task Scheduler) and keep copies off the machine.

## Features

**Free public library** — `/explore`, "The Open Library": Wikipedia-depth articles rewritten to
teach from zero, each with a curated video, Wikimedia-attributed figures, and a free hands-on
lab. Signed-in learners get a quiz after every article; visitors read without an account.
Currently live (74): How the Internet Works, How Machines Learn, Photosynthesis, How Computers
Work, How Rocket Engines Work, How Sleep Works, A Brief History of Jazz, How Money Works,
A Brief History of the World, A Brief History of the United States, A Brief History of China,
A Brief History of India, A Brief History of Egypt, A Brief History of Russia, A Brief History
of Brazil, A Brief History of France, A Brief History of Japan, A Brief History of Germany,
A Brief History of the United Kingdom, A Brief History of Nigeria, A Brief History of Mexico,
A Brief History of Argentina, A Brief History of Canada, A Brief History of Australia,
A Brief History of Indonesia, A Brief History of Pakistan, A Brief History of Bangladesh,
A Brief History of Turkey, A Brief History of Spain, A Brief History of Italy, A Brief History of Poland,
A Brief History of the Netherlands, A Brief History of Sweden, A Brief History of Ukraine,
A Brief History of South Africa, A Brief History of Kenya, A Brief History of Vietnam,
A Brief History of South Korea, A Brief History of Iran, A Brief History of Saudi Arabia,
A Brief History of Israel, A Brief History of Colombia, A Brief History of Venezuela,
A Brief History of Ghana, A Brief History of Algeria, A Brief History of the Philippines,
How Mathematics Works, How Physics Works, How Life Works, How Chemistry Works, How Psychology Works,
How Engineering Works, A Brief History of Thailand, A Brief History of Ethiopia, A Brief History of Morocco,
How Philosophy Works, How Astronomy Works, How Geology Works, How Evolution Works,
How Statistics Works, How Economics Works, How Government Works, How Programming Works,
How to Learn, A Brief History of Art,
How Mythology Works, How World Religions Work, A Brief History of Film, How Music Works,
How Law Works, How Personal Finance Works, How Climate Works, How Computer Security Works,
How Food Works — more land regularly. Free forever; built on the same
learning engine as the exam tracks. See `docs/OPEN-LIBRARY-HISTORY-ROADMAP.md` for the plan to
complete world history and every country's history (Phase B complete — 30/30; Phase C covers the ~160 remaining countries).

**Learners** — course catalog, enrollment, structured lesson player (overview, hands-on
lab playbooks with expected output, embedded YouTube walkthrough, reference links), task
checklists, personal notes per lesson, video-watch tracking, quizzes graded server-side with
per-question explanations, a per-option "why" under each choice in the review screen, and a bento
**Today** home with jump points.

Study core:

- **Domain readiness** — every lesson carries its source section key, and the 12 exam domains
  are scored on section coverage plus your best quiz accuracy. The weakest domains sort first.
- **Daily habits** — the five retention rituals (active recall, hands-on lab, KQL drill, all
  quizzes, mistake journal) as a clickable check-in matrix that feeds your streak.
- **Pace & plan** — set a target number of days or an exam date in Settings and the app compares
  hours logged against hours required, with an ahead / on-track / behind verdict.
- **Focus timer** — a 50-minute block on every lesson and on the home page that logs real
  minutes into the same activity table that drives streaks and pacing.
- **Spaced repetition** — flashcards are graded Again / Hard / Good / Easy and resurface on a
  forgetting-curve schedule; the admin console shows cards due.
- **Practice by exam** (`/practice`) — a 10 / 20 / 40 question draw from the whole exam pool,
  split 30% easy / 40% medium / 30% hard and scored with the same per-option review as a lesson
  quiz. Two things make it different for each learner: the tiers are **relative to the exam**
  (SC-900 holds no level 4–5 question at all, so "hard" means its own hardest third — fixed bands
  would leave that tier empty), and questions you have already been shown are pushed to the back,
  so the next draw is a different set. The drawn set is pinned to a session, so a reload shows the
  same questions instead of quietly reshuffling them.

**Personalisation** — six themes (Firefox-inspired presets), six accent colours and eight
gradient avatar presets, chosen per user in **Settings** and applied server-side. Plus optional
auto-complete: a lesson marks itself done when every task is ticked and you score 80%+ on its
quiz.

**Admins** — create and edit courses, modules and lessons; add checklist tasks; author
multiple-choice questions; publish/unpublish; review the registration queue; approve, suspend,
promote or demote users; choose the registration mode; delete content or users.

## Project layout

```
server.js                 HTTP entry point + routing table + shutdown handling
src/
  db.js                   SQLite schema, migrations, query helpers
  auth.js                 scrypt passwords, sessions, account status, guards, Google Sign-In
  csrf.js                 signed double-submit CSRF tokens
  ratelimit.js            in-memory rate limiter + client IP resolution
  settings.js             persisted settings (registration mode, app secret)
  appearance.js           theme / accent / avatar presets + avatar rendering
  components.js           study-core HTML fragments (ring, domain bars, habit matrix, timer)
  router.js               tiny method+":param" router
  util.js                 HTML escaping, cookies, security headers, static files, helpers
  views.js                layout + shared HTML building blocks
  queries.js              read-model queries (courses, progress, domains, habits, SRS, pacing)
  routes/                 auth · dashboard · catalog · learn · quiz · flashcards · exam · practice · admin · study
public/                   styles.css + app.js (progressive enhancement)
seed/
  build-seed.js           imports seed/raw/*.json and seed/courses/*.json into SQLite
  raw/                    content extracted from the original LMS
  courses/                hand-authored courses (one JSON file per course)
reference/original-lms.html
incoming/                 material produced outside the repo, awaiting conversion
research/                 one research record per exam: outline, topic frequency, sources
docs/
  CONTENT_FORMAT.md       the import contract + what the validator enforces
  AGENT_CONTENT_RUN.md  unattended build prompt for an OpenCode agent (runner or browser mode)
  AI_CONTENT_PROMPT.md    the copy-paste prompt for one exam (generate, repair)
  EXAM_AFTER_EXAM_PROMPT.md  the chat campaign: exam after exam, one word per turn
  KNOWLEDGE_BANK_PROMPT.md  the campaign prompt for every exam, Gemini + generic
  VENDOR_CONTENT_PROMPT.md  the same job for AWS, Google Cloud, Cisco, CompTIA
  STUDY_GUIDE_PROMPT.md   teaching text from zero, screenshots, interview, scenarios
  RESEARCH_CRAWL_PROMPT.md  research first: current facts, weighted by what the exam asks
  BUILD_ALL_EXAMS.md      build every exam unattended: the queue, rate limits, autostart
  CONTENT_REVIEW.md       what is actually in the bank, and what is wrong with it
  CONTENT_QUALITY_AUDIT.md  the manual pass a script cannot do
  HOSTING_AND_PAYMENTS.md + .svg  hosting, pricing bands, the discount engine
  SEO_AND_CONTENT_PROTECTION.md  indexing rules and keeping content out of AI crawlers
  DESIGN_RESEARCH.md      the UI/UX research the current design came from
  DEPLOY.md               hosting it publicly (Oracle Always Free + Cloudflare Tunnel)
tools/                    extract · smoke · check-prompts · security · first-run · backup · validate-content · rebalance-answers · backfill-difficulty · apply-option-fixes · resync-questions · generate-content · init-content-queue · content-queue-status · exam-codes · apply-course-file · remove-template-courses · seo-check · make-icons · make-diagrams
data/lms.db               created at runtime (git-ignored)
```

## Content

The `seed/raw/*.json` files were recovered from the original prototype by
`tools/extract.mjs`, which locates each top-level data literal and strips the line comments
that the flattening had made unterminated. The datasets feed both the multi-track suite and the
study-core features (domains, habits).

| Dataset | Rows |
| --- | --- |
| Exams (certification catalog) | 13 |
| Course — 7-day multi-track suite | 1 |
| Modules (days) | 7 |
| Lessons (sections) | 28 |
| Checklist tasks | 112 |
| Lab playbooks | 28 |
| Quiz questions (with explanations) | 140 |
| Flashcards | 16 |
| Pearson-style case studies | 9 |
| Exam domains (readiness buckets) | 20 |
| Daily habits | 5 |

Hand-authored courses live in `seed/courses/` — currently **221 exam tracks** (2,521 lessons,
33,280 questions, 75 hands-on labs, blueprint weighting for 128) spanning Microsoft, AWS, Cisco,
CompTIA, Google Cloud, Red Hat, ITIL and more.
Every authored lesson carries a `source_key` (e.g. `sc900-m2l1`) so exam domains map to it.
Sketch the same shape — `exam`, `slug`, `title`, `modules[].lessons[].questions[]` — and `node
seed/build-seed.js` adds any course whose slug is not already present, inserts any missing
exam-domain rows, and backfills source keys, without touching existing progress.

## Study engine

- **Weakness-driven next session** (`domainWeakness` / `nextSession` / `weakestDomains` in
  `src/queries.js`): per-domain error rates mined from quiz-attempt answer JSON drive the
  "Up next" panel — weakest attempted domain first, then path order; untouched tracks fall back
  to "Start here".
- **Exam simulator** (`src/routes/exam.js`, nav **Exam Sim**): timed case-study exams for all 9
  seeded case studies (configurable 5–180 min countdown with auto-submit, server-side grading,
  70% pass mark, minutes logged to activity) plus the single-pass non-reversible
  "does this meet the goal?" drill with locked-backward navigation. Open to any signed-in user;
  no enrollment required.
- **Practice by exam** (`src/routes/practice.js`): `relativeTiers`, `splitCounts`,
  `drawPracticeQuestions`, `recordQuestionsSeen` and the `practice_sessions` /
  `practice_attempts` / `question_seen` tables in `src/db.js`. A lesson quiz is the same questions
  for everyone; practice is the whole exam, reselected per learner, with the draw stored so a
  reload cannot reshuffle it.

## Security

- Passwords are hashed with `scrypt` (unique 16-byte salt, `timingSafeEqual` comparison) and are
  length-capped so a huge payload cannot make hashing expensive.
- Sessions are random 32-byte tokens stored in SQLite, sent in an `HttpOnly`, `SameSite=Lax`
  cookie, expire after 14 days, and are revoked on sign-out. Sessions for non-active accounts
  are rejected.
- **CSRF**: every state-changing request must carry a signed token, checked against an
  `HttpOnly` cookie (double submit + HMAC). Forms get the token injected automatically; fetch
  calls send it in an `X-CSRF-Token` header.
- **Rate limiting** on login (per IP and per IP+email), registration and password reset.
  Counters live in SQLite, so a restart does not reset them. Accounts additionally lock for
  15 minutes after 10 consecutive failures.
- **Account recovery**: single-use tokens (only their SHA-256 is stored) for password reset and
  address confirmation. Reset revokes every existing session. The reset-request form answers
  identically for known and unknown addresses, so it cannot be used to enumerate accounts.
- **Security log**: sign-ins, failures, lockouts, registrations, password changes and every
  administrator action are appended to `audit_log` and readable at **Admin → Security log**.
- **Data export**: a signed-in user can download everything held about them as JSON
  (Settings → Your data). Password hashes and session keys are never included.
- **Security headers** on HTML responses: a nonce-based Content-Security-Policy,
  `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`,
  and `Cross-Origin-Opener-Policy`.
- **Cookies** gain the `Secure` flag automatically behind HTTPS (`LMS_TRUST_PROXY=1`), or force
  it with `LMS_SECURE_COOKIES=1`.
- All SQL uses bound parameters and all user content is HTML-escaped before rendering.
- Redirect targets are validated to same-site relative paths.

### Going public

1. Put it behind HTTPS. The simplest paths are a Cloudflare Tunnel or a small VPS with Caddy.
2. Set `HOST=0.0.0.0` (or bind to a private interface behind the proxy).
3. Set `LMS_TRUST_PROXY=1` so client IPs and the HTTPS scheme are detected.
4. Set `LMS_SECRET` to a long random value so tokens survive restarts.
5. Bootstrap your admin with `LMS_ADMIN_EMAIL`/`LMS_ADMIN_PASSWORD` and set
   `LMS_REGISTRATION=closed` (or leave `approval` to vet strangers).
6. Keep `data/` on a persistent disk and schedule `tools/backup.mjs`.
7. If you enable Google Sign-In, add your public origin to the OAuth client's authorised
   JavaScript origins. (The CSP allows `accounts.google.com`; if Google's button needs more,
   the policy is in `src/util.js.`)

### Deploying with Docker

A `Dockerfile` is included. There is no `npm install` step because the project has zero
dependencies — only the source is copied.

```bash
docker build -t certforge .
docker run -d --name certforge -p 3000:3000 \
  -v certforge-data:/app/data \
  --env-file .env \
  certforge
```

The image runs as a non-root user, declares `/app/data` as a volume so the database survives
container replacement, and has a `HEALTHCHECK` against `/healthz`. Copy `.env.example` to `.env`
and fill in what you need; the file must never be committed.

Terminate TLS in front of it (Caddy, Nginx, or a platform's built-in HTTPS), then set
`LMS_TRUST_PROXY=1` and `LMS_PUBLIC_URL` inside the container.

## Not built yet

- Roles beyond admin/learner, and per-course instructor scoping
- A schema migrations framework (columns and tables are added idempotently on boot; `migrations/` would make this explicit)
- The demand-side basics: public launch, alerting that reaches your phone (the watchdog can now POST to any webhook — set `LMS_ALERT_WEBHOOK`), and automated offsite backup
