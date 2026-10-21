// ===========================================================================
//  Feedback from learners.
//
//  WHY
//    An exam-prep product lives or dies on whether its questions are right.
//    We check that with gates - a strict validator, a teaching check, the
//    gold measure - but a gate only catches what it can see. A learner who
//    reads a question and knows the answer is wrong is a source of truth the
//    gates do not have.
//
//    So every question, lesson and exam can be reported, and every report
//    becomes a ticket in the admin queue: new, acknowledged, fixed or
//    dismissed, with a note saying what was done. Nothing here changes a
//    question. A report is a claim to be checked, not an edit.
//
//  THE LOOP
//    A learner reports -> the operator acknowledges it -> the builders fix the
//    bank -> the publish goes out -> the report is marked fixed. The digest
//    in tools/feedback-report.mjs is what the builders read, so the report
//    reaches the content instead of sitting in a table.
// ===========================================================================
import { all, get, run } from './db.js';

export const FEEDBACK_KINDS = {
  question: 'This question',
  lesson: 'This lesson',
  exam: 'This exam',
  site: 'The site',
};

export const FEEDBACK_REASONS = {
  question: {
    'wrong-answer': 'The answer is wrong',
    'explanation-wrong': 'The explanation is wrong',
    'outdated': 'It is out of date',
    'duplicate': 'It is a duplicate',
    'ambiguous': 'More than one option could be right',
    'other': 'Something else',
  },
  lesson: {
    'unclear': 'It is unclear',
    'wrong': 'Something in it is wrong',
    'outdated': 'It is out of date',
    'missing': 'Something is missing',
    'other': 'Something else',
  },
  exam: {
    'blueprint': 'The blueprint is wrong',
    'missing-topic': 'A topic is missing',
    'outdated': 'The exam has changed',
    'other': 'Something else',
  },
  site: {
    'bug': 'Something is broken',
    'confusing': 'Something is confusing',
    'missing-feature': 'Something is missing',
    'other': 'Something else',
  },
};

export const FEEDBACK_STATUS = {
  new: 'New',
  acknowledged: 'Acknowledged',
  fixed: 'Fixed',
  dismissed: 'Dismissed',
};

// The table. It is created here rather than in the schema file so that a
// database that predates the feature still works, and so that the columns can
// be added without a migration.
export function ensureFeedbackSchema() {
  run(`CREATE TABLE IF NOT EXISTS feedback (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id    INTEGER REFERENCES users(id) ON DELETE SET NULL,
    kind       TEXT NOT NULL,
    reason     TEXT NOT NULL DEFAULT 'other',
    target_id  TEXT,
    exam_id    TEXT,
    message    TEXT NOT NULL DEFAULT '',
    email      TEXT NOT NULL DEFAULT '',
    status     TEXT NOT NULL DEFAULT 'new',
    note       TEXT NOT NULL DEFAULT '',
    handled_by TEXT,
    handled_at TEXT,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  )`);
  return true;
}

// A report.
export function createFeedback({ userId = null, kind, reason = 'other', targetId = null, examId = null, message = '', email = '' }) {
  ensureFeedbackSchema();
  const k = FEEDBACK_KINDS[kind] ? kind : 'site';
  const r = FEEDBACK_REASONS[k]?.[reason] ? reason : 'other';
  const info = run(
    `INSERT INTO feedback(user_id, kind, reason, target_id, exam_id, message, email, status)
     VALUES(?, ?, ?, ?, ?, ?, ?, 'new')`,
    userId, k, r, targetId ? String(targetId).slice(0, 120) : null, examId ? String(examId).slice(0, 40) : null,
    String(message || '').slice(0, 2000), String(email || '').slice(0, 200),
  );
  return Number(info.lastInsertRowid);
}

// The queue, newest first.
export function listFeedback({ status = null, kind = null, limit = 200 } = {}) {
  ensureFeedbackSchema();
  const where = [];
  const params = [];
  if (status === 'open') {
    where.push("f.status IN ('new', 'acknowledged')");
  } else if (status && status !== 'all') {
    where.push('f.status = ?');
    params.push(status);
  }
  if (kind && kind !== 'all') { where.push('f.kind = ?'); params.push(kind); }
  const sql = `SELECT f.*, u.email AS user_email, u.name AS user_name
    FROM feedback f LEFT JOIN users u ON u.id = f.user_id
    ${where.length ? `WHERE ${where.join(' AND ')}` : ''}
    ORDER BY CASE f.status WHEN 'new' THEN 0 WHEN 'acknowledged' THEN 1 ELSE 2 END, f.id DESC
    LIMIT ?`;
  return all(sql, ...params, Number(limit) || 200);
}

export function feedbackCounts() {
  ensureFeedbackSchema();
  const rows = all('SELECT status, COUNT(*) n FROM feedback GROUP BY status');
  const byStatus = {};
  for (const r of rows) byStatus[r.status] = r.n;
  const byKind = all('SELECT kind, COUNT(*) n FROM feedback GROUP BY kind');
  return { byStatus, byKind: Object.fromEntries(byKind.map((r) => [r.kind, r.n])), total: rows.reduce((a, r) => a + r.n, 0) };
}

// Move a ticket along.
export function setFeedbackStatus(id, status, { note = '', handledBy = null } = {}) {
  ensureFeedbackSchema();
  if (!FEEDBACK_STATUS[status]) return false;
  run(
    `UPDATE feedback SET status = ?, note = ?, handled_by = ?, handled_at = datetime('now') WHERE id = ?`,
    status, String(note || '').slice(0, 2000), handledBy, Number(id),
  );
  return true;
}

// One ticket, for the reply to a learner.
export function feedbackById(id) {
  ensureFeedbackSchema();
  return get('SELECT * FROM feedback WHERE id = ?', Number(id)) || null;
}

// The most-reported things, which is what a builder wants to know first.
export function feedbackHotspots(limit = 12) {
  ensureFeedbackSchema();
  return all(
    `SELECT kind, target_id, exam_id, COUNT(*) n, MAX(created_at) last_at
       FROM feedback WHERE status != 'dismissed'
      GROUP BY kind, target_id, exam_id ORDER BY n DESC, last_at DESC LIMIT ?`,
    Number(limit) || 12,
  );
}
