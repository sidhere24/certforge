# Save your work — the free, automatic plan

**Short version: you don't have to do anything.** Windows now saves your work every
5 minutes on its own. When you want to be certain, double-click `Save-My-Work.bat`.

---

## Where your project lives now

```
C:\CertForge
```

**Not** in `Documents`. That is deliberate — see below.

---

## What happened on 2026-10-17, and what I did about it

While we were setting up the backup, OneDrive's **"Back up your folders"** switched
itself on. It started moving `C:\Users\HP\Documents` into `C:\Users\HP\OneDrive\Documents`,
and it caught your project in the middle.

| What I saw | What it meant |
|---|---|
| The project folder suddenly held only `.git`, `data`, `logs` | OneDrive had moved 243 files and left behind only the ones your running server had locked open. |
| The two scheduled tasks stopped working | They still pointed at the old folder, which no longer had the files. The watchdog was failing every 5 minutes. |
| Windows now calls `OneDrive\Documents` your real Documents folder | The redirection had completed. |

**Nothing was lost.** The files were found at `C:\Users\HP\OneDrive\Documents\Default Project`,
and a complete archive already existed in the cloud. Here is what I did:

1. Stopped the server, so no file was locked or being written.
2. Copied everything to `C:\CertForge` — **copied, not moved**, so nothing was
   destroyed until it was verified.
3. **Verified the database** before trusting it: 53 exams, 284 lessons, 1569 questions,
   736 tasks, 1 user. All present.
4. Verified completeness: 138 of 138 files accounted for, nothing missing either way.
5. Re-ran the project's own installer, which repointed both scheduled tasks at
   `C:\CertForge`. The service came back up and `/healthz` returned 200.
6. Deleted the two stale copies, after confirming the cloud archive was intact.

**An honest correction:** I first told you your Documents folder was *not* synced to
OneDrive. That was true when I checked — but OneDrive applied the change minutes later.
My checks were right at the time; my conclusion had a short shelf life. The lesson is
the reason the project now lives outside OneDrive.

### Why it must stay out of OneDrive

Two things genuinely break inside a sync folder like OneDrive:

| Thing | Why OneDrive damages it |
|---|---|
| **A live database** | OneDrive copies files whenever it likes. A database is written continuously, and a copy taken mid-write can be corrupt. OneDrive also creates "conflicted copy" duplicates. |
| **A `.git` folder** | Git writes many small files very fast. OneDrive syncing during that can corrupt the repository — and the repository is what holds your history. |

So: **the project stays in `C:\CertForge`, and OneDrive holds only snapshots** — clean,
finished files, which is exactly what it is good at.

---

## The three layers that protect you

| Layer | What it saves | When it runs |
|---|---|---|
| **`CertForgeAutoSave`** (scheduled task) | commits code changes; snapshots the database | **every 5 minutes, but only if something actually changed** |
| **`Save-My-Work.bat`** | a forced full backup, then uploads to GitHub | when you double-click it |
| **GitHub** (private repo) | the off-site copy of your code, with full history | on every upload |

Set up on your machine right now:

- `CertForgeLMS` — the server (running, `/healthz` 200)
- `CertForgeLMSWatchdog` — restarts the server if it stops (every 5 minutes)
- `CertForgeAutoSave` — saves your work (every 5 minutes, change-detecting) ← **new**
- `C:\Users\HP\OneDrive\CertForge-Backups` — your database snapshots + code archives

### How the auto-save decides

It is deliberately cheap, so it can run often without slowing anything down:

- **Code and content:** saved the moment it changes. This is the irreplaceable,
  hand-written work, so it gets saved first and always.
- **Database:** snapshotted when it has changed **and** at most once every 10 minutes.
  The database changes on every page view, so saving it on every change would do
  nothing but churn. Only the newest 30 snapshots are kept, and OneDrive keeps its own
  version history on top.

---

## How to check it is working

**See what it did:**

```
type C:\CertForge\logs\autosave.log
```

You will see lines like `code: committed locally | db: snapshot written (1760 KB)`.
**No line means nothing had changed** — that is correct behaviour, not a failure.

**See your cloud copies:** open `C:\Users\HP\OneDrive\CertForge-Backups`. You should
see `lms-<date>.db` snapshots and `code-<date>.tar.gz` archives. Check the cloud icon
near your clock says *"Up to date"*.

**See your history:** run this in a Command Prompt:

```
cd C:\CertForge
git log --oneline
```

---

## After a code change: reload it safely

The server holds your code in memory. Editing a file does **not** change the running
site — it has to be restarted. This is the one step that can silently go wrong, so
there is now a button for it.

**Double-click `Restart-LMS.bat`.** That is the whole procedure. It prints this:

```
  before : {"ok":true,"started":"2026-10-17T09:35:27.456Z","pid":17712}
  after  : {"ok":true,"started":"2026-10-17T09:36:39.064Z","pid":17588}

  OK - a new process is serving, so the current code is live.
```

Two different `pid` numbers means you are genuinely running the new code. If the
numbers were the same it says so plainly, instead of pretending it worked.

### Why there is a button at all

Restarting by hand with `schtasks /end` looks like it works, and it can be completely
wrong. Stopping the task kills the `cmd.exe` wrapper but leaves the server **orphaned**,
and that orphan:

- keeps serving the **old** code,
- keeps answering `/healthz` — so every check, including the watchdog's, reports the
  site is perfectly healthy, and
- holds `logs\service.log` open. Windows then makes the *next* supervisor silently
  unable to log or even start the server, because a failed `>>` redirect makes cmd
  skip that whole line.

That last point is why `logs\service.log` had grown to 787 KB of repeated
`EADDRINUSE: address already in use` errors. The old log is kept in `logs\archive\`
in case you want it; the current one is clean.

Three fixes are in place so it cannot happen again:

| Fix | What it does |
|---|---|
| `tools\clear-stale.ps1` | Kills both the process holding the port **and** any leftover server, before every start. |
| Clearing leftovers logs to its own file | So it still runs while the orphan is holding the service log. |
| `/healthz` reports `started` and `pid` | So "did it actually restart?" has a real answer instead of a guess. |

---

## The one thing left for you: GitHub

Everything above protects you against *mistakes*. GitHub protects you against the
*laptop dying*, because it is a genuinely different machine. It is the last step, and
only you can do it.

### Step 1 — Create the repository (once, about 5 minutes)

1. Go to <https://github.com> and click **Sign up** if you do not have an account.
   Verify your email. Choose the **Free** plan.
2. Click the **+** in the top-right, then **New repository**.
3. Name it `certforge`.
4. **Visibility: Private.** 🔒 Free and unlimited. Do not choose Public.
5. **Leave everything else unticked** — especially *"Add a README file"*. It must be
   created completely empty or the first upload will be refused.
6. Click **Create repository**, then copy the address ending in `.git`.

### Step 2 — Connect it (once)

1. Go to `C:\CertForge`.
2. **Double-click `Save-My-Work.bat`.**
3. Paste the address (**right-click** to paste in that black window), press Enter.
4. A GitHub sign-in window opens in your browser. Sign in and click **Authorize**.
   This happens once and never again.

From then on, the auto-save pushes to GitHub by itself every 5 minutes.

---

## Coming back from a dead laptop

1. Install **Git** (<https://git-scm.com/download/win>) and **Node.js 24**
   (<https://nodejs.org>). Accept every default.
2. In a Command Prompt:

```
cd C:\
git clone https://github.com/yourname/certforge.git CertForge
cd CertForge
```

3. Restore the database: open `C:\Users\HP\OneDrive\CertForge-Backups`, take the newest
   `lms-....db`, copy it into `C:\CertForge\data\`, and **rename it to `lms.db`**.
4. Double-click `start-lms.bat`.

Your exams, your account and your progress are back. If OneDrive is not set up yet on
the new machine, sign in to <https://onedrive.live.com> in a browser and download the
file from there.

---

## Rules — the short list

| Do | Don't |
|---|---|
| Keep the project in `C:\CertForge`. | **Don't move it back into Documents** — Documents is now inside OneDrive, and OneDrive damages live databases and `.git` folders. |
| Keep the repository **Private**. | Don't make it public. There is no reason to. |
| Let the auto-save run. | Don't fix a "PUSH FAILED" by deleting `.git`. Tell me instead. |
| Run `Save-My-Work.bat` before closing for the day, if you want certainty. | Don't paste real passwords or API keys into any tracked file. |
| After a code change, double-click `Restart-LMS.bat`. | Don't restart with `schtasks /end` on its own — it can leave the old code running while claiming to be healthy. |

---

## Good to know

- **The server starts when you log in**, not at boot. Windows blocks the boot trigger
  without administrator rights, so the installer used the logon trigger instead. If you
  want it to survive a restart without logging in, run this in an **Administrator**
  PowerShell:
  `powershell -ExecutionPolicy Bypass -File C:\CertForge\tools\install-service.ps1`
- **`C:\Users\HP\Documents\Default Project`** may still exist as an **empty** folder.
  A process was holding it open, so Windows would not delete it. It has no contents —
  everything inside was removed. It will disappear after a restart, or you can delete
  it yourself once nothing shows a "file in use" error.

---

## Troubleshooting

| What you see | What it means |
|---|---|
| `type logs\autosave.log` shows nothing | Nothing changed since the last run. Normal. |
| "committed locally (no GitHub remote set yet)" | Expected until you do the GitHub step above. |
| "PUSH FAILED" | Usually a sign-in that did not finish. Double-click `Save-My-Work.bat` and complete the browser sign-in. |
| "git is not installed" | The script looks in the standard install locations, so this should not appear. If it does, Git was not installed properly — re-run `winget install --id Git.Git -e`. |
| The site is down | Double-click `start-lms.bat`. The watchdog should already have noticed. |
| I changed code but the site looks the same | Double-click `Restart-LMS.bat`. It proves whether the new code loaded. |
| `'git' is not recognized` in a window you opened myself | That window was open before Git was installed. Close it and open a new one. |
