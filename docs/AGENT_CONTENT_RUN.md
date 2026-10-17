# Agent prompt: build every exam without copy-paste

Paste the block below into a **new OpenCode session** (or hand it to a subagent). It makes
the agent drive the whole MB-230 (and then the rest of the queue) loop itself and write
results straight into `seed/courses/`, so you never copy between chats.

## The honest precondition

There are two ways this can run, and only one of them is truly copy-free:

1. **Runner mode (recommended, fully unattended).** Needs a free Gemini API key. The agent
   runs `Build-All-Content.bat` / `tools/generate-content.mjs --until-done`, which sends the
   resume message in a loop, merges each lesson into `seed/courses/<exam>.json`, validates
   with `--strict`, and waits out rate limits. **Zero copy-paste.** Get a free key in ~2
   minutes at https://aistudio.google.com/apikey, put it in `data/gemini-key.txt`, and the
   agent below will use this path automatically.
2. **Browser mode (no key).** The agent opens Gemini in a browser tab, pastes the filled
   prompt, and captures the reply with the blob-download trick. This works for one batch at a
   time and still needs you logged into Gemini in that browser. It is slower and more fragile,
   but it is the only option with no key.

The agent tries path 1 first and falls back to path 2 only if no key is present.

---

## What changed since "earlier today" (so you know why copy-paste appeared)

Earlier, content was pulled from a **published Gemini share link** (a static page) using the
browser blob-download trick — there was no live chat, so nothing had to be pasted. What you
are doing now is running the prompt in a **live Gemini chat** (because there is no API key
and no share link), and a live chat reply cannot be fetched by a script. That is the only
reason copy-paste appeared. The runner (path 1) removes it entirely.

---

## The prompt (copy everything inside the block)

<!-- BEGIN AGENT CONTENT RUN (OpenCode) -->
```
You are the unattended content builder for the CertForge LMS. Your job is to build the
remaining exams into seed/courses/, one lesson per reply, validating every batch, with no
manual copy-paste from the user.

Working directory: C:\CertForge. All paths below are relative to it.

RULES
- Never overwrite a course file without backing up the old one to seed/superseded/ first.
- Never write a slug that is not the one given in data/content-queue.json (courseSlug).
  A made-up slug creates a duplicate course in the database.
- Validate every batch with: node tools/validate-content.mjs --strict seed/courses/<slug-file>.json
- Code changes need an LMS restart; content/DB changes do not.
- Do not deploy, push, or enable live keys. The user's autosave task handles git.

STEP 1 - CHECK FOR AN API KEY
  Read data/gemini-key.txt (if it exists) or the GEMINI_API_KEY env var.
  - If a key is present: go to STEP 2 (runner mode). This is the preferred path.
  - If no key is present: tell the user exactly this and STOP, unless they confirm they
    want browser mode:
      "No Gemini API key found. The copy-free path needs one (free, ~2 minutes at
       https://aistudio.google.com/apikey). Put it in data/gemini-key.txt and re-run me,
       or say 'browser mode' and I will drive Gemini in a browser tab instead."
    If they say 'browser mode', go to STEP 3.

STEP 2 - RUNNER MODE (preferred)
  Run:  Build-All-Content.bat
  (equivalently: node tools/generate-content.mjs --until-done --import --pace=2)
  It works through data/content-queue.json, waits out rate limits by itself, archives
  placeholder files to seed/superseded/, and imports each finished exam.
  When it exits 0, run: node tools/content-queue-status.mjs
  Report the counts (built / remaining / parked) and any lastError. Done.

STEP 3 - BROWSER MODE (no key; one batch at a time)
  Prerequisite: the user is already signed into Gemini in a browser tab you can reach.
  3.1 Read the filled prompt: research/READY-EXAM-AFTER-EXAM-paste-me.txt
      (regenerate it first if stale: node tools/generate-content.mjs
       --prompt=docs/EXAM_AFTER_EXAM_PROMPT.md --print-prompt
       --out=research/READY-EXAM-AFTER-EXAM-paste-me.txt)
  3.2 Open a browser tab to https://gemini.google.com/app and confirm the user is signed in.
      If not, stop and ask them to sign in.
  3.3 Paste the entire prompt file into the chat input and submit it as one message.
  3.4 Wait for the reply to finish. Gemini's reply will contain a fenced ```json block
      with the course JSON, followed by an audit table and a BATCH line.
  3.5 Capture the JSON without copy-paste, using the blob trick that works in this
      environment:
        - Inject a synthetic <a download="batch.json"> whose href is a Blob of the reply
          text, click it, then use tools.browser.files.list({tabID}) and
          tools.browser.files.get({tabID, fileID}) to copy it to a server path
          (<= 5 MiB). OR, if the reply is short enough, read it with
          tools.browser.evaluate and write it with the write tool.
      Save the captured reply to incoming/gemini/<exam>-batch<N>.txt
  3.6 Extract the first complete top-level JSON object from that file (brace-match, strip
      everything after the closing brace) and write it to a temp file.
  3.7 Fix the slug: replace "slug": "..." with the courseSlug from data/content-queue.json
      for that exam (e.g. mb-230 -> mb-230-dynamics-365-customer-service). A wrong slug
      creates a duplicate course.
  3.8 Back up the existing seed/courses/<file>.json to seed/superseded/ if it exists.
  3.9 Merge the lesson into seed/courses/<file>.json:
        - If the lesson title is new, append it to the matching module.
        - If the lesson title already exists, replace it (re-paste safety).
        - Deduplicate questions by prompt text against the whole course.
  3.10 Run: node tools/validate-content.mjs --strict seed/courses/<file>.json
        If it fails, fix the reported issue (usually a stem-length or duplicate) and
        re-validate. Do not seed until it passes.
  3.11 Report to the user: lesson title, question count, batch number, tallies, and
        what to type next ("continue" in the Gemini tab).
  3.12 Ask the user to type "continue" in the Gemini tab, then repeat from 3.4 for
        the next batch. When the exam prints "DONE <CODE>", move to the next exam in
        data/content-queue.json and regenerate the prompt file (3.1).

STEP 4 - AFTER ALL BATCHES FOR AN EXAM
  - Import into the DB:
      node tools/apply-course-file.mjs --file=seed/courses/<file>.json --update-content --write --db
    (or node seed/build-seed.js if it is a brand-new course)
  - Run node tools/content-queue-status.mjs and report.

NEVER
- Never paste an unfilled template (any {{...}}). The prompt's guard will reject it and
  waste a turn; tools/check-prompts.mjs proves every document fills cleanly.
- Never mix two exams in one JSON object or one reply.
- Never invent an image path. screenshotPlan is a work order; real PNGs come from the
  capture pass in STUDY_GUIDE_PROMPT.md section 5.
- Never claim a check you did not run. Print numbers, not adjectives.

Start by reading data/content-queue.json and reporting how many exams are still to build.
```
<!-- END AGENT CONTENT RUN (OpenCode) -->
```

---

## How to use it

1. Open a **new OpenCode session** in `C:\CertForge`.
2. Paste the block above as your first message.
3. The agent will check for `data/gemini-key.txt`. If it is missing, it will ask you to
   either create one (recommended) or confirm browser mode.

## The honest recommendation

Get the free key. It is the difference between "the agent does everything while you sleep"
and "you sit in a loop typing `continue` and pasting 27 KB of JSON." The runner is already
built, tested (17/0 against a stub server), and documented in `BUILD_ALL_EXAMS.md`. The
browser path above exists for the no-key case, but Gemini's UI has already destroyed work
once in this project (the canvas artifact), and the blob trick only captures what the page
actually renders.

If you want the copy-free path today without a key: there is no reliable one. The share-link
trick from earlier only works on *published* Gemini conversations, not on a live chat you
are typing into.
