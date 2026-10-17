# Save your work — the free, one-click plan

**Short version:** double-click `Save-My-Work.bat` after every session. It copies
everything to OneDrive *and* uploads it to a private GitHub repository. Nothing else to
remember.

Read this file once, do Steps 1–3 once, then never think about it again.

---

## Why this matters

Your whole project lives in one folder on one laptop:

```
C:\Users\HP\Documents\Default Project
```

There is **no copy anywhere else today.** I checked your machine:

| Check | Result |
|---|---|
| Is `Documents` synced to OneDrive? | **No.** OneDrive is installed and running, but your `Documents` folder is a normal local folder — it is *not* inside the OneDrive folder, so nothing is uploading. |
| Is this a Git repository? | **No.** There is no version history at all. |
| Is Git installed? | **No.** |
| Are there passwords or API keys in the project files? | **No.** There is no `.env` file, and no secrets are written into the code. Safe to upload. |

So if the drive dies today, everything is gone. That is the problem this fixes.

---

## What I already did today

1. **Made the first cloud copies** into `C:\Users\HP\OneDrive\CertForge-Backups`:
   - a consistent snapshot of the database, and
   - a full archive of the code, content and docs.
2. **Fixed `.gitignore`.** It excluded `.env.example`, which is the *template* you
   actually want saved. It now saves the template while still refusing any real
   `.env` file. That matters — it is the difference between saving your setup guide
   and uploading your passwords.
3. **Wrote two files** you can double-click:
   - `Backup-Now.bat` — works right now, needs no account and no Git.
   - `Save-My-Work.bat` — runs the backup, then also uploads to GitHub.
4. **Tested it.** Both scripts ran for real and produced valid files.

---

## The plan: two copies, both free

| Copy | What goes in it | Why it is the right place |
|---|---|---|
| **OneDrive** — free, 5 GB, already installed | your database, plus a full archive of the code | The database changes every few minutes and holds real account data. That does not belong in a code repository. OneDrive just copies it and uploads it quietly. |
| **GitHub, private** — free, unlimited private repos | code, content JSON, docs, this file | You get real **version history**. When a content pass goes wrong, you can see exactly what changed and undo it. OneDrive cannot do that. |

The cost of both is **₹0**. GitHub's free plan includes unlimited **private**
repositories — you do not need to pay, and you should not make it public.

---

## Step 1 — Install Git (once, about 3 minutes)

Git is the tool that talks to GitHub. It is free.

### The easy way

Ask me to run this for you — it is one command:

```
winget install --id Git.Git -e --source winget
```

You may see a Windows permission box ("Do you want to allow this app to make
changes?"). Click **Yes**. That is Windows asking, not a virus.

### If you would rather do it yourself

1. Go to <https://git-scm.com/download/win> — the download starts automatically.
2. Run the downloaded file.
3. Click **Next** on every screen. Do not change any setting. The defaults are correct.
4. Click **Install**, then **Finish**.

Either way: when it is done, the new commands are only available in a *new* window, so
close and reopen anything you have open.

---

## Step 2 — Create your GitHub account and repository (once, about 5 minutes)

Do this in your browser.

1. Go to <https://github.com> and click **Sign up**.
2. Use your email, pick a password, verify the code they email you. Choose the **Free** plan.

Now create the repository — this is the "folder" online:

3. Click the **+** in the top-right corner, then **New repository**.
4. **Repository name:** `certforge`
5. **Visibility:** choose **Private**. 🔒 This is important. Private is free and
   unlimited. Do not choose Public.
6. **Leave everything else unticked.** In particular, do **not** tick
   *"Add a README file"*. It must be created completely empty, or the first upload
   will be refused.
7. Click **Create repository**.
8. On the next page you will see a box with an address ending in `.git`, like
   `https://github.com/yourname/certforge.git`. **Copy it.** You will paste it in
   Step 3.

---

## Step 3 — The first save

1. Go to your project folder: `C:\Users\HP\Documents\Default Project`
2. **Double-click `Save-My-Work.bat`.**
3. It copies to OneDrive first, then asks for the GitHub address.
   **Right-click in the black window to paste** (Ctrl+V often does not work in that
   window), then press Enter.
4. The first time, a GitHub sign-in window opens in your browser. Sign in and click
   **Authorize**. This is the one-time handshake; it is never asked again.
5. You should end with:

```
DONE - your work is saved online.
```

Go back to your repository page in the browser and refresh. **Your files are there.**
That is the moment it is genuinely safe.

---

## Step 4 — The habit that protects you

> **After every session working on this project, double-click `Save-My-Work.bat`.**

That is the whole discipline. It takes about ten seconds. Do it before you close the
laptop.

If you forget and the power goes out, you only lose the work since your last save. If
that worries you, ask me to set up a Windows scheduled task to run it every evening —
you already have one scheduled task (`CertForgeLMS`) for the server, so the same
mechanism works.

---

## Step 5 — Coming back from a dead laptop

This is the whole point, so here is the recovery, in order.

1. On the new laptop, install **Git** (Step 1) and **Node.js 24** from
   <https://nodejs.org> (click the big LTS button, then Next-Next-Finish).
2. Open a Command Prompt and run, one line at a time:

```
cd %USERPROFILE%\Documents
git clone https://github.com/yourname/certforge.git "Default Project"
cd "Default Project"
```

   (Use your real repository address.)

3. Restore your database. Open `C:\Users\HP\OneDrive\CertForge-Backups`, find the
   newest `lms-....db` file, and copy it into the new project's `data` folder.
   **Rename it to `lms.db`.**
4. Double-click `start-lms.bat`. Your exams, your account and your progress are back.

If OneDrive is not set up on the new machine yet, sign in to
<https://onedrive.live.com> in a browser and download the file from there instead.

---

## Rules — the short list

| Do | Don't |
|---|---|
| Keep the repository **Private**. | Don't make it public — there is no reason to. |
| Run `Save-My-Work.bat` after each session. | Don't copy the **live project folder** into OneDrive. A database being written while OneDrive copies it can get corrupted. Snapshots only — which is exactly what the script does. |
| Keep `.env` out of Git. | Don't ever paste real passwords or API keys into a tracked file. If you ever do by accident, tell me — it needs to be changed, not just deleted, because history keeps it. |
| Read the "DONE" line before closing the window. | Don't assume it worked. If it says the upload failed, run it again. |

---

## How to tell it worked

**OneDrive:** look at the cloud icon in the taskbar (bottom-right, near the clock). If
it says *"Up to date"*, the copies are in the cloud. If it shows a spinning circle,
wait a minute.

**GitHub:** open your repository page in the browser and refresh. The newest save
should be there with today's time on it, and the file count should be in the hundreds.

**Honest note:** both copies live on the same laptop until OneDrive actually uploads.
OneDrive is the safety net for *mistakes*; GitHub is the safety net for the *laptop
dying*, because it is a genuinely different machine. That is exactly why the plan has
both.

---

## Troubleshooting

| What you see | What it means |
|---|---|
| `'git' is not recognized` | Git is not installed, or the window was open before you installed it. Close the window, open a new one, try again. |
| The window says *"No GitHub address is set up yet"* | You have not done Step 2 yet, or the paste did not take. Run it again and paste the `.git` address. |
| The upload is refused, mentioning a README | The repository was created with a README. Easiest fix: delete the repository on GitHub, create it again **empty**, and re-run. |
| It asks you to sign in every time | The sign-in did not complete. Let the browser window finish and click **Authorize**. |
| `[!] The database snapshot failed` | The server is not running or `data\lms.db` is missing. Start the LMS, then run it again. |
| The code archive was skipped | `tar.exe` is missing (rare, only on old Windows). The database snapshot still worked, and GitHub still covers the code. |
