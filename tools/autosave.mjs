// CertForge LMS — automatic save.
//
// Run by the "CertForgeAutoSave" scheduled task every few minutes. It is
// deliberately cheap: when nothing has changed it does almost nothing.
//
//   * code + content  -> git commit, then push if a GitHub remote is set
//   * the database    -> a consistent VACUUM INTO snapshot into OneDrive
//
// Two different rates on purpose. The code is the irreplaceable, hand-written
// asset, so it is saved the moment it changes. The database changes on every
// page view, so snapshotting it that often would just churn OneDrive; it is
// snapshotted when it has changed AND at most once per
// LMS_AUTOSAVE_DB_MINUTES (default 10). OneDrive keeps its own version history
// on top of that.
//
// Everything is logged to logs/autosave.log. This script never throws at the
// top level: a scheduled task that dies silently is worse than one that says
// what went wrong.

import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { DatabaseSync } from 'node:sqlite';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const LOG = path.join(ROOT, 'logs', 'autosave.log');
const STATE = path.join(ROOT, 'data', '.autosave-state.json');
const PAUSE_FILE = path.join(ROOT, 'data', '.autosave-paused');
const DB = process.env.LMS_DB_PATH || path.join(ROOT, 'data', 'lms.db');
const DB_MINUTES = Number(process.env.LMS_AUTOSAVE_DB_MINUTES || 10);
const KEEP_SNAPSHOTS = Number(process.env.LMS_AUTOSAVE_KEEP || 30);
// 'git' only joins the PATH of processes started *after* Git was installed, so
// a scheduled task may find it while an already-open window does not. Resolve
// it once, explicitly, instead of trusting the environment.
function resolveGit() {
  if (process.env.LMS_GIT) return process.env.LMS_GIT;
  const candidates = [
    'git',
    'C:\\Program Files\\Git\\cmd\\git.exe',
    'C:\\Program Files (x86)\\Git\\cmd\\git.exe',
    process.env.LOCALAPPDATA ? path.join(process.env.LOCALAPPDATA, 'Programs', 'Git', 'cmd', 'git.exe') : null,
  ].filter(Boolean);
  for (const c of candidates) {
    try {
      execFileSync(c, ['--version'], { stdio: 'ignore' });
      return c;
    } catch {
      /* try the next candidate */
    }
  }
  return null;
}

let GIT = null;
let GIT_RESOLVED = false;
function gitBin() {
  if (!GIT_RESOLVED) {
    GIT = resolveGit();
    GIT_RESOLVED = true;
  }
  return GIT;
}

function git(args) {
  return execFileSync(gitBin(), args, { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
}

function gitQuiet(args) {
  if (gitBin() === null) return null;
  try {
    return git(args);
  } catch {
    return null;
  }
}

function backupDir() {
  if (process.env.LMS_BACKUP_DIR) return process.env.LMS_BACKUP_DIR;
  const home = process.env.USERPROFILE || process.env.HOME || ROOT;
  const od = path.join(home, 'OneDrive');
  return path.join(fs.existsSync(od) ? od : home, 'CertForge-Backups');
}

function log(message) {
  const line = `[${new Date().toISOString().replace('T', ' ').slice(0, 19)}] ${message}\n`;
  try {
    fs.mkdirSync(path.dirname(LOG), { recursive: true });
    if (fs.existsSync(LOG) && fs.statSync(LOG).size > 1_000_000) fs.writeFileSync(LOG, '');
    fs.appendFileSync(LOG, line);
  } catch {
    /* logging must never break the save */
  }
  process.stdout.write(line);
}

// ---------------------------------------------------------------- code
function saveCode() {
  if (!fs.existsSync(path.join(ROOT, '.git'))) {
    return 'no git repository yet';
  }
  if (gitBin() === null) {
    return 'git is not installed';
  }

  const dirty = (gitQuiet(['status', '--porcelain']) || '').trim();
  let committed = false;

  if (dirty) {
    const stamp = new Date().toISOString().replace('T', ' ').slice(0, 16);
    gitQuiet(['add', '-A']);
    try {
      git(['commit', '-q', '-m', `Auto-save ${stamp}`]);
      committed = true;
    } catch (err) {
      // A commit can legitimately fail (e.g. a hook). Say so instead of hiding it.
      log(`commit failed: ${String(err.stderr || err.message).trim().split('\n')[0]}`);
    }
  }

  const hasRemote = gitQuiet(['remote', 'get-url', 'origin']) !== null;
  if (!hasRemote) {
    return committed ? 'committed locally (no GitHub remote set yet)' : 'nothing to commit (no remote set yet)';
  }

  let ahead = 0;
  const aheadRaw = gitQuiet(['rev-list', '--count', '@{u}..HEAD']);
  if (aheadRaw !== null) ahead = Number(aheadRaw.trim()) || 0;

  if (!committed && ahead === 0) return 'nothing to commit';

  try {
    gitQuiet(['push', '-q', 'origin', 'HEAD']);
    return committed ? 'committed and pushed' : `pushed ${ahead} pending commit(s)`;
  } catch (err) {
    return `commit saved locally, PUSH FAILED: ${String(err.stderr || err.message).trim().split('\n')[0]}`;
  }
}

// ------------------------------------------------------------ database
function saveDatabase() {
  if (!fs.existsSync(DB)) return 'no database to snapshot';

  const stat = fs.statSync(DB);
  let state = {};
  try {
    state = JSON.parse(fs.readFileSync(STATE, 'utf8'));
  } catch {
    /* first run, or a corrupt state file: treat as "changed" */
  }

  const changed = state.size !== stat.size || state.mtimeMs !== stat.mtimeMs;
  const due = !state.lastSnapshotAt || Date.now() - state.lastSnapshotAt >= DB_MINUTES * 60_000;
  if (!changed) return 'database unchanged';
  if (!due) return `database changed, waiting for the ${DB_MINUTES}-minute window`;

  const dir = backupDir();
  fs.mkdirSync(dir, { recursive: true });
  const stamp = new Date().toISOString().replace(/[:.]/g, '-').replace('T', '_').slice(0, 19);
  const dest = path.join(dir, `lms-${stamp}.db`);

  try {
    const db = new DatabaseSync(DB);
    db.exec(`VACUUM INTO '${dest.replace(/'/g, "''")}'`);
    db.close();
  } catch (err) {
    return `snapshot FAILED: ${err.message}`;
  }

  // Keep only the newest snapshots so OneDrive cannot fill up.
  try {
    const old = fs
      .readdirSync(dir)
      .filter((f) => /^lms-.*\.db$/.test(f))
      .map((f) => ({ f, t: fs.statSync(path.join(dir, f)).mtimeMs }))
      .sort((a, b) => b.t - a.t)
      .slice(KEEP_SNAPSHOTS);
    for (const { f } of old) fs.unlinkSync(path.join(dir, f));
  } catch {
    /* pruning is best-effort */
  }

  fs.mkdirSync(path.dirname(STATE), { recursive: true });
  fs.writeFileSync(STATE, JSON.stringify({ size: stat.size, mtimeMs: stat.mtimeMs, lastSnapshotAt: Date.now() }));
  return `snapshot written (${Math.round(fs.statSync(dest).size / 1024)} KB)`;
}

// ---------------------------------------------------------------- main
try {
  // Manual pause (e.g. during a proctored session): while data/.autosave-paused
  // exists, every scheduled run exits at once without spawning git. Delete the
  // file to resume.
  if (fs.existsSync(PAUSE_FILE)) {
    process.stdout.write('autosave paused (data/.autosave-paused present)\n');
  } else {
    const code = saveCode();
    const data = saveDatabase();
    if (!/^(nothing to commit|database unchanged)/.test(code) || !/^database unchanged/.test(data)) {
      log(`code: ${code} | db: ${data}`);
    }
  }
} catch (err) {
  log(`UNEXPECTED ERROR: ${err && err.stack ? err.stack.split('\n')[0] : err}`);
  process.exitCode = 1;
}
