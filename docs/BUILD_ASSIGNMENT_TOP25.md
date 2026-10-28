# Top-25 build assignment — 16 new exams across 8 models

Written 2026-10-26. The exams were appended to the catalogue on demand analysis
(see the Content commit that grew the catalogue 176 -> 192) and partitioned
across three OpenRouter free models and five OpenCode models. Nothing here is
duplicated on purpose: every exam belongs to exactly one builder.

## Track 1 - OpenCode build agents (run through OpenCode, no API quota)

| Exam | OpenCode model | Session |
|---|---|---|
| ~~AI-900~~ | opencode/mimo-v2.6-flash-free | ✅ DONE 2026-10-26, pilot exam (ses_e8b9ac8aeffelltkuLDrTj2PTM): 222 questions, 16 lessons, validator 0 errors 0 warnings. First bank with level-5 questions (9%) and every answer-position band inside target — it sets the quality bar for the remaining OpenCode builds. |
| ~~AZ-700~~ | openrouter/thinkingmachines/inkling-small:free (OpenCode subagent) | ✅ DONE 2026-10-26 (ses_e88eb6b9cffe3S3K4uDdSWL77O): 150 questions, 15 lessons, all 150 unique even after stripping bracket markers, validator 0 errors 0 warnings, live five-domain July-2026 outline fetched. History: opencode/flint-40b-free died at launch TWICE (ses_e8b9ac8a9ffeUZYPH76QdQjING, ses_e8b919a8cffePExzEw11xgqsP8 - both "Endpoint is unavailable"), so the exams moved to Inkling Small. Polish: several lessons 800-3200 chars (under the 600-word bar); level-5 at 3%. |
| ~~DP-420~~ | opencode/deepseek-v4.1-flash-free | ✅ DONE 2026-10-26, third attempt (ses_e88dc5170ffegPIMevr6pZzcsB): 169 questions, 12 lessons, validator 0 errors 0 warnings, 169 unique after suffix-stripping, 0 placeholders, live October-2026 outline. Controls that finally worked: both evasion techniques named in the prompt, "no files outside the json" ban. Two mechanical post-fixes: 676 Correct-/Wrong-prefixed optionReasons stripped (style only), rename sentence copied verbatim into the description. Lesson: Inkling Small is off the banking roster; deepseek is the proven OpenCode workhorse. |
| ~~AZ-800, AZ-801~~ | opencode/beam-free | ✅ DONE 2026-10-26 (ses_e8b9ac8a5ffeJCQcvksU1X5x2j): 192 + 228 questions, 16 + 19 lessons, strict-validated. Polish follow-up: AZ-800 correct-answer position 1 at 36% (cap 30%); no level-5 questions in either bank — one answer-position pass and one hard-question pass each would finish them. |
| ~~DP-700, AZ-400~~ | opencode/deepseek-v4.1-flash-free | ✅ DONE 2026-10-26 (ses_e8b9ac888ffefsqS6Qm9W3Z27k): 238 + 201 questions, 14 + 16 lessons, validator 0 errors 0 warnings. AZ-400 description carries the retirement statement once, plainly — identical date wording in catalogue, registry and course description. |
| ~~AZ-140, PL-400~~ | opencode/nemotron-3.5-super-vl-free | ✅ DONE 2026-10-26 (ses_e8b9ac883ffeKAPofL86P2iEzM): 188 + 192 questions, 12 + 15 lessons, validator 0 errors 1 benign warning. Domains follow the LIVE outlines - see the currency note below, the catalogue rows were corrected to match. (Agent recovered its own accidental overwrite with git restore.) |

QA note: validate-content checks prompts for exact string uniqueness. Recycled copies can defeat it two known ways: appended "[Module x Lesson y Qz]"
bracket tags, and " — Domain / Lesson" dash suffixes, plus literal placeholder rows written with A/B/C/D options. The review pass strips bracket
markers AND dash suffixes, compares question cores, and scans for placeholder patterns before trusting any unique count.

Each agent: reads docs/KNOWLEDGE_BANK_PROMPT.md, fetches the official "Skills
measured" outline, writes seed/courses/<code>.json lesson by lesson, and runs
node tools/validate-content.mjs --strict after every lesson. While an exam is
mid-build its queue row is parked in _held by tools/hold-exam.mjs, so the
default runner cannot start the same file twice. An exam whose file has been
written and strictly validated needs release:

    node tools/hold-exam.mjs release AI-900

(The pending flag carries the row across init re-runs until a course file
exists, so held rows are not lost when the queue is rebuilt.)

## Track 2 - OpenRouter free models (scripted runner, self-pacing)

Verified live on 2026-10-26 with tools/probe-models.mjs against OpenRouter's
public model list (20 free IDs). Working today: recursive/flint-v1.0:free,
cohere/north-mini-code:free, dots-studio/dots-3-note-preview:free,
poolside/laguna-s-2.1:free, nvidia/nemotron-3.5-lightning:free,
nvidia/nemotron-3-ultra-550b-a55b:free, openrouter/free. Erroring today:
xingchen-agi/xing4.0-29b-a4b, nvidia/nemotron-3.5-super-vl,
nvidia/nemotron-3-super-120b-a12b, google/gemma-4-31b-it (retryable -
"provider returned error" is usually upstream capacity), and both Inklings
(agentic-harness-only - they DO work as OpenCode subagent models, so they are
the reserve if an OpenCode model dies).

poolside/laguna-s-2.1:free is the designated reserve: if any shard's model
dies, relaunch that shard with --model=poolside/laguna-s-2.1:free.

Incident 2026-10-26: the openrouter/free router shard hallucinated two entire
wrong exams (GH-300 became a Teams Voice course, NCA-GENL became Microsoft 365
security operations). Both files were deleted; the auto-router is no longer
assigned a dedicated exam. Root cause: the runner never showed models the
official outline, so rare codes were built from training-data recall. Fix:
generate-content.mjs now injects a GOVERNING FACTS block (official name,
vendor, description, domains with weights, study-guide URL) from the catalogue
row into the first build message; the vendor's live page still wins.

| Shard file (data/queue-shards/) | Model | Exams |
|---|---|---|
### PROGRAM PAUSED PENDING CONTRACT DECISIONS (2026-10-28)

The operator's registry sweep (c07e29b) reverted the live registry to the 176
CONTRACTED exams: every top-25 addition now carries `registered: false` in the
catalogue because none has an EXAM_CONTRACTS.json entry. All ten accepted banks
below (ai-900/az-700/az-800/az-801/az-400/az-140/dp-700/dp-420/pl-400/da0-002)
and the five in-flight shards (dp-600 94 Q, dca 111 Q, gh-300 5 Q, gh-900 6 Q,
nca-genl 65 Q) still EXIST as files but are registry-inert (courses at
exam_id NULL). 200-301's drifted duplicate was retired by the operator's own
audit program into data/question-review/retired-duplicate-banks.json - the
CCNA bank itself exists as ccna.json at gold standard. Runners are all stopped;
nothing should be rebuilt for an uncontracted exam until the operator decides
whether to contract the additions. Registry tooling now unregisters catalog
entries it cannot see a contract for, so re-adding rows means writing contracts
first (EXAM_CONTRACTS.json, operator-owned).

### Roster table (pre-pause state, kept for reference)

| flint-v1.json | recursive/flint-v1.0:free | DP-600 (rebuilt fresh from scratch after its partial was deleted as off-topic) |
| north-mini.json | cohere/north-mini-code:free | 200-301 (same: partial was AZ-900 drifted, rebuilt fresh) |
| nemotron-lightning.json | nvidia/nemotron-3.5-lightning:free | GH-300 |
| nemotron-ultra.json | nvidia/nemotron-3-ultra-550b-a55b:free | DA0-002 (DONE 266 Q; polish pass adds 100 hard questions) |
| dots-3.json | dots-studio/dots-3-note-preview:free | NCA-GENL |
| ultra-2.json | nvidia/nemotron-3-ultra-550b-a55b:free (idle after DA0-002) | DCA - moved from flint-v1 for spare capacity |
| gemma-31b-1.json | google/gemma-4-31b-it:free | GH-900 - moved from north-mini; model recovered today after 2026-10-26 probe |

Drift incident 2026-10-26 (second audit): the four shard partials built
BEFORE the governing-facts injection date were re-swept: DP-600 came out as
"Data Security and Compliance Engineer" (real DP-600: Fabric Analytics
Engineer), DCA as "Digital and eCommerce Professional" (real DCA: Docker),
and 200-301 plus GH-900 as AZ-900 Azure content. GH-300 and NCA-GENL were
on-topic and stayed. Cause of persistence after the fix: the anchor goes
into the state's FIRST message only, and these exams carried histories
written before the fix, so resumed batches never saw it. All four files and
their state entries were deleted (committed 262114e); all four exams now
rebuild fresh in anchored slots, and their owners were re-cut for spare
capacity (flint-v1 keeps DP-600 only, north-mini keeps 200-301 only).

DP-600 update: flint-v1's fresh build was entirely on-topic (correct slug
dp-600-fabric-analytics-engineer, five official domains, 56/56 unique) but
the model ANNOUNCED DONE at 56 of 150 and the runner honored the marker.
A count guard now rejects any done-marker below --done-at questions with
a corrective message (commit e4b764c); the state was reset to pending and
flint-v1 resumes in append mode toward 150+.

### Polish bench (appends to ACCEPTED banks, each file owned by one model)

| File | Model | Task |
|---|---|---|
| da0-002.json (+100) | nvidia/nemotron-3.5-super-vl:free | ✅ DONE 2026-10-26 (ses_e8854d587ffeoxWrgCuQQkDxao): 366 total, difficulty 20/45/16/10/10, positions 25% each kept, validator 0 errors, 0 placeholders, uniques clean. Legacy Correct:/Wrong: reason prefixes (all 366 original questions) + 1 duplicated reason stripped mechanically and committed 73da083. |
| az-800.json (+60) | nvidia/nemotron-3.5-super-vl:free | ✅ DONE 2026-10-26 (ses_e8876cab7ffeHeaXWma30Gsi60): 252 total, difficulty 21/29/27/15/8 (level 4-5 band restored from 9/0), positions 25/25/25/25 kept, validator 0 errors, 0 placeholders/unique clean. Committed 2d7a027. |
| az-801.json (+60) | nvidia/nemotron-3.5-super-vl:free | ✅ DONE 2026-10-26 (ses_e8828cd61ffeM9f1g657jBbuMA): 288 total, difficulty 13/44/23/12/8 (level 4-5 band restored from 6/0), positions rebalanced to exact 72/72/72/72, validator 0 errors, 288/288 unique, 0 placeholders/prefixes, 0 overlap with old bank. Committed with the content + swap pass. | |

Positions were already fixed MECHANICALLY on az-800 (36->25 in position 1)
and da0-002 (50->25 in position 2) with the deterministic swap script
(commit b9cafb5). Models only ADD content; the validator gates every batch.

Spare-verified bench as of 2026-10-26 15:4x UTC: xing4.0, super-vl,
nano-omni, gemma-4-31b now probe OK alongside the five owners. Down this
hour: laguna-s, laguna-xs, gemma-4-26b, super-120b, lfm-2.6b (probe again
before any assignment - the roster flaps by the hour). Inkling models stay
banned from exam building after the two DP-420 evasion incidents; lyria
(audio) and content-safety (moderator) are out of scope; openrouter/free
(auto-router) stays barred from dedicated exams.

All five shard jobs were cancelled by a server restart on 2026-10-26 and
relaunched the same evening; per-exam progress lives in the per-shard state
files, so resume is clean. Progress when paused: DA0-002 at 256 questions
(over the 150 build rule, provisional - see polish list), NCA-GENL 50,
DP-600 30, DCA 7 (flint-v1 state says in-progress, so its queue continues),
GH-900 4, GH-300 5.

DA0-002 polish list (provisional, not blocking): correct answers sit at
50% in position 2 (cap 30%) and difficulty peaks at levels 1-2 (27/62/11/
0/0) - both inherited from the first SHARD-built rounds and only a
rebalance pass would fix them; one duplicated reason-note pair; the header
omits courseSlug. The Data Governance module gap initially flagged was
closed by the shard's final extension batches (one lesson appended,
5.5k-char content, validated 0 errors 0 warnings 2026-10-26 09:01, 266
questions - DONE per the runner's 150-question rule).

Runner command per shard (separate queue AND state file, so parallel instances
never tread on each other):

    node tools/generate-content.mjs --until-done --provider=openrouter \
      --model=recursive/flint-v1.0:free \
      --queue=data/queue-shards/flint-v1.json \
      --state=data/queue-shards/flint-v1-state.json

Import rule: shards run WITHOUT --import. When an exam's file passes strict
validation, import it once, deliberately:

    node seed/build-seed.js
    node tools/apply-course-file.mjs --file=seed/courses/<code>.json --write --db

## Currency facts baked into the work

- AZ-400 is scheduled (retires 2027-02-01, announced 2026-10-15; AZ-401 beta).
  Registered in data/exam-status.json. The DP-700/AZ-400 agent must state the
  date in the course description, once, plainly.
- DA0-002 is the current Data+ generation (V2); DA0-001 retired 2026-04-14.
- GH-300 (GitHub Copilot) fills DP-100's demand slot: DP-100 retired 2026-06-01.
- 200-301 is the current CCNA code; the catalogue also holds the CCNA row, and
  both stay (learners search by exam code).
- Currency correction 2026-10-26, discovered while verifying AZ-140/PL-400:
  the catalogue rows for both held stale (pre-restructure) domain lists. The
  built courses tracked the LIVE outlines, fetched from learn.microsoft.com
  that day - AZ-140 "as of July 20, 2026" (4 domains, infrastructure 40-45%)
  and PL-400 "as of October 16, 2026" (4 domains, platform extension 35-40%).
  Catalogue rows corrected to the live data; the built files were right.
- Big catch from the PL-400 guide: PL-400 is transitioning to AB-400.
  PL-400 registration closed 2026-10-16 and pre-registered learners can take
  it only through 2026-10-30. Registered in exam-status.json as scheduled with
  successor AB-400; the transition sentence appears verbatim in the catalogue
  description, the registry note, and the pl-400.json course description.
  AB-400 itself is a candidate row for the "the rest" staging (it is live now).
- XK0-005, CAS-004, CAS-005 (as a duplicate), EX200, EX294, CSA-as-new-row and
  CV0-004 were all skipped on purpose - we already hold them or they are dead.

## Progress check

    node tools/init-content-queue.mjs          # rebuilds the queue; safe
    node tools/watcher-view.mjs                # human view of queue + _held

An exam counts as built at 150+ strictly validated questions. Course files
land in the working tree only; git commits happen after a human reviews them
(the auto-save does not carry seed/courses reviewed content rules - check
before believing any commit message about these files).
