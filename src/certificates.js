// The shareable readiness certificate.
//
// The verdict is private. The certificate is a separate, deliberate act: the
// learner asks for one, says whether it carries their name, and gets a link
// they can send to somebody.
//
// A certificate records what happened on this site and says so. It is not a
// credential, and it must never look like one.

import crypto from 'node:crypto';

import { all, get, run } from './db.js';
import { generateReferralCode } from './queries.js';

function token() {
  // Readable, unambiguous, and long enough that it cannot be guessed.
  const alphabet = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  let out = '';
  const bytes = crypto.randomBytes(16);
  for (let i = 0; i < bytes.length; i += 1) out += alphabet[bytes[i] % alphabet.length];
  return out;
}

// Create the certificate for one mock attempt.
export function createCertificate({ userId, attemptId, examId, displayName, score, total, passMark }) {
  const t = token();
  const info = run(
    `INSERT INTO certificates(token, user_id, attempt_id, exam_id, display_name, score, total, pass_mark, published, created_at)
     VALUES(?, ?, ?, ?, ?, ?, ?, ?, 1, datetime('now'))`,
    t, userId, attemptId, examId, displayName || '', score, total, passMark ?? null,
  );
  return get('SELECT * FROM certificates WHERE id = ?', Number(info.lastInsertRowid));
}

// The learner's own certificates.
export function listCertificates(userId) {
  return all('SELECT * FROM certificates WHERE user_id = ? ORDER BY id DESC', userId);
}

// One certificate by its token, with the exam's name.
//
// It also carries the sharer's referral code, because the certificate is the
// thing a learner posts and every post of it is a referral. The code is
// minted if the learner does not have one yet.
export function certificateByToken(t) {
  if (!t) return null;
  const row = get('SELECT * FROM certificates WHERE token = ? AND published = 1', String(t).trim().toUpperCase());
  if (!row) return null;
  const exam = get('SELECT id, short_code, name, vendor FROM exams WHERE id = ?', row.exam_id);
  let referralCode = null;
  try {
    referralCode = getReferralCodeFor(row.user_id);
  } catch { /* no code yet, and no error worth breaking the page for */ }
  return { ...row, exam, referralCode };
}

// The learner's certificate for one exam, if they have one.
export function certificateFor(userId, examId) {
  return get('SELECT * FROM certificates WHERE user_id = ? AND exam_id = ? ORDER BY id DESC LIMIT 1', userId, examId);
}

// The live referral code for a learner, minted if they do not have one yet.
// The certificate page carries it, so that every share of a result is a
// referral.
export function getReferralCodeFor(userId) {
  const existing = get(
    "SELECT code FROM referral_codes WHERE user_id = ? AND (expires_at IS NULL OR expires_at > datetime('now')) ORDER BY id DESC LIMIT 1",
    userId,
  );
  if (existing) return existing.code;
  return generateReferralCode(userId);
}
