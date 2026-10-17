# Building every exam, unattended

This is the setup that produces content for **all 52 exams** in the app without you
sitting in front of it. It keeps going when the day's tokens run out.

- Start it: double-click **`Build-All-Content.bat`**
- See how far it has got: **`node tools/content-queue-status.mjs`** (or just re-open the
  window; progress is printed as it goes)
- Stop it: close its window. Progress is saved after every lesson, so nothing is lost.
- It runs again by itself at logon if you have installed the service tasks
  (`tools/install-service.ps1` — see §7c in that file).

## What it does

1. Reads `data/content-queue.json` — the list of exams and the order to build them in.
   Create or refresh it with `node tools/init-content-queue.mjs`.
2. For each exam in turn: asks the model for one lesson at a time, merges each answer
   into `seed/courses/<exam>.json`, runs the strict validator, and moves on.
3. When a rate limit arrives it **waits** rather than stopping:
   - a per-minute limit: it uses the delay the API itself asks for, then retries;
   - a per-day limit: it waits until **midnight Pacific Time**, when Google's daily
     quota resets, then continues;
   - a dropped connection: it retries.
   Every wait is written to the log with the time it will try again.
4. If one exam keeps failing, it is **parked for this round and the next exam starts**.
   A single bad exam cannot stall the rest of the queue. Parked exams are retried on the
   following round. There is no round in which nothing happens.
5. When an exam finishes, it is imported into the database immediately, so content
   appears in the app progressively rather than all at the end.

## What "finished" means

An exam counts as built when **either**

- the model says the exam is done, **or**
- its file already holds **150 or more questions** (`--done-at`, and `doneAt` in the
  queue file).

That second rule is blunt on purpose. Judging an exam by anything cleverer would mean
guessing, and a wrong guess either rebuilds finished work or skips unfinished work.

Current state, measured: the four AWS exams already clear that bar
(DVA-C02 197, SAA-C03 276, CLF-C02 285, SAP-C02 301). Everything else is between 4 and
62 questions. So the queue starts with the thinnest exams and reports 48 to build.

## The order, and why

The queue file is sorted so the **worst-looking exams are fixed first**: exams that do
not yet hold a real bank, Microsoft before the other vendors, and fewest questions
first. An exam with 4 questions is live in the app right now and looks broken to anyone
who opens it; that matters more than an exam that is merely thinner than it should be.

You can re-order it by moving lines in `data/content-queue.json`, or delete a line to
leave that exam alone entirely.

### Placeholder content is replaced, not added to

36 of the exams hold generated filler: every answer sits in the same option position,
which is the fingerprint of a machine that was asked for volume. Those entries carry
`"replace": true`, and the runner

1. copies the old file to `seed/superseded/<exam>-<timestamp>.json`, then
2. starts that exam's file from empty and writes real content into it.

Nothing is destroyed without a copy, and the copy is never read again by anything.

## How long it will take

Roughly 20 model calls per exam, so about **960 calls** for the 48 that remain. If a
free key allows 100 calls a day, that is about **10 days of continuous running**. Your
allowance may differ, and this is an estimate, not a measurement — the first real run
is what will tell you the truth. It is designed to be left alone for that long.

Two knobs in `Build-All-Content.bat`:

- `CONTENT_PACE` (seconds between calls, default 2). Raising it spreads a small free
  quota over more of the day instead of spending it in an hour.
- `--model=gemini-2.5-flash` is a cheaper, faster model than the default
  `gemini-2.5-pro`, and on the free tier it normally has the larger daily allowance.
  Add it to the command line at the bottom of the `.bat` if you hit daily limits
  constantly.

## Web crawling

There are two different things, and they are worth keeping apart.

**`--grounding`** (off by default) lets the model search the web while it writes, so it
can check a product name or a service limit instead of recalling it. Google bills
grounded requests separately from the ordinary free allowance, so it is a cost decision.
Add `--grounding` to the command line in the `.bat` if you want it.

**`docs/RESEARCH_CRAWL_PROMPT.md`** is a different thing: a research pass that produces
a per-exam record of what is current, with sources, before any content is written. It
needs an agent that can browse (Gemini's scheduled actions, or a coding agent), because
the plain API this runner uses has no browser. It is not driven by `--until-done`; see
that document for how to run it.

## Files

| File | What it is |
|---|---|
| `data/content-queue.json` | the exam list and order (yours to edit) |
| `data/content-queue-state.json` | what has happened: status, attempts, last error |
| `data/gemini-key.txt` | your API key, if you let the `.bat` save it. `data/` is never sent to GitHub |
| `seed/courses/<exam>.json` | the content itself |
| `seed/superseded/` | placeholder files that were replaced |
| `logs/generate-*.log` | a full transcript of each run, including every wait |

## Command line, if you want it

```
node tools/init-content-queue.mjs                  # (re)create the queue
node tools/content-queue-status.mjs                # how far along
node tools/generate-content.mjs --until-done --import --pace=2
```

Useful flags:

| Flag | Effect |
|---|---|
| `--until-done` | work through the queue, never stop for a rate limit |
| `--rounds=N` | stop after N passes (for testing) |
| `--rebuild=SC-900,MS-102` | build these again even if they look finished |
| `--max-wait=SECONDS` | ceiling for an ordinary wait (default 900) |
| `--max-wait-daily=SECONDS` | ceiling for a daily-quota wait (default 90000) |
| `--queue=FILE`, `--state=FILE` | use different queue/state files |
| `--dry-run` | do everything except write files |
| `--grounding` | allow web search while writing (billed separately) |

## Honest limits

- The runner cannot judge whether content is *true*. It enforces structure and the
  quality checks in `tools/validate-content.mjs`; a wrong fact that reads well will pass.
  That is why the research prompt exists.
- Waiting for a daily reset means a long quiet period, by design. If the log looks
  silent for hours, check whether the last line says it is waiting until a stated time.
- "Parked" is not "abandoned": those exams are retried next round. If an exam is parked
  every round, its `lastError` in the status output says why.
- **No API key?** Then this file cannot help you — the runner needs one. Use
  `EXAM_AFTER_EXAM_PROMPT.md` instead: it is the same rules and the same running order, in a
  prompt you paste into a chat, one word per turn. It is slower by design (one lesson per
  reply, ~20 replies per exam) and you have to collect the JSON yourself.
