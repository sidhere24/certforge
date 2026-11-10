// Student pricing: an EDU-domain account email means the learner almost
// certainly holds a student inbox. That is the whole verification — no
// third-party processor, no upload, no shared PII.
//
// What the learner gets, once verified:
//   Band A  a random 25-50% drawn when they verify, kept forever (stable,
//           never re-rollable)
//   Band B and Band C  a fixed 10%
//
// Applies to the Sprint Pack and All-Access — not to a self-hosted licence.
// The discount is recorded on the order as kind='student' so the ledger can
// tell a student order from a referral order.

import { randomInt } from 'node:crypto';
import { get, run } from './db.js';

// The EDU domains we accept, deliberately short. A university does not need a
// long TLD list to be reachable to a learner — 99% of them sit on .edu, .ac.*
// or .edu.*. Anything outside this list can still verify by asking an admin
// to mark the account as a student manually; the engineering is not the
// bottleneck to honesty.
export const EDU_SUFFIXES = Object.freeze([
  '.edu', '.edu.au', '.edu.ca', '.edu.cn', '.edu.hk', '.edu.my',
  '.edu.sg', '.edu.tw',
  '.ac.uk', '.ac.in', '.ac.bd', '.ac.lk', '.ac.np', '.ac.pk',
  '.ac.nz', '.ac.il', '.ac.jp', '.ac.kr', '.ac.za',
  '.ac.at', '.ac.be', '.ac.cl', '.ac.cy', '.ac.de', '.ac.dk',
  '.ac.es', '.ac.fi', '.ac.gr', '.ac.id', '.ac.ie', '.ac.ir',
  '.ac.it', '.ac.ke', '.ac.kr', '.ac.lt', '.ac.lu', '.ac.lv',
  '.ac.ma', '.ac.mt', '.ac.mx', '.ac.nl', '.ac.no', '.ac.nz',
  '.ac.pl', '.ac.pt', '.ac.qa', '.ac.ru', '.ac.sa', '.ac.se',
  '.ac.sg', '.ac.th', '.ac.tz', '.ac.ua', '.ac.ug', '.ac.uk',
  '.ac.vn', '.ac.za',
]);

// True when the email's domain ends in an accepted EDU suffix. Matched on
// whole suffixes (a trailing label boundary), case-insensitive.
export function isEduEmail(email) {
  const at = String(email || '').toLowerCase().lastIndexOf('@');
  if (at < 0) return false;
  const domain = String(email).toLowerCase().slice(at + 1).trim();
  if (!domain.includes('.')) return false;
  const sorted = [...EDU_SUFFIXES].sort((a, b) => b.length - a.length);
  return sorted.some((suffix) => domain === suffix.slice(1) || domain.endsWith(suffix));
}

export function getStudent(userId) {
  return get('SELECT is_student, student_discount_pct FROM users WHERE id = ?', userId);
}

// Verify a student. Band A draws 25-50 once; Band B and Band C get a flat 10.
// Re-verifying is a no-op that keeps the original draw — no gambling.
export function verifyStudent(userId, band) {
  const existing = getStudent(userId);
  if (!existing) return null;
  if (existing.is_student) return { pct: existing.student_discount_pct ?? 10, already: true };
  const pct = band === 'A' ? randomInt(25, 51) : 10;
  run(
    "UPDATE users SET is_student = 1, student_discount_pct = ?, student_verified_at = datetime('now') WHERE id = ?",
    pct, userId,
  );
  return { pct, already: false };
}

export function unverifyStudent(userId) {
  run("UPDATE users SET is_student = 0, student_discount_pct = NULL, student_verified_at = NULL WHERE id = ?", userId);
}

// The percentage to apply to this learner's order, or 0 when not a student
// or the plan is not a consumer plan.
export function studentPercent(userId, plan, band = 'A') {
  if (plan !== 'sprint' && plan !== 'all') return 0;
  const row = getStudent(userId);
  if (!row?.is_student) return 0;
  if (band === 'B' || band === 'C') return 10;
  const drawn = Number(row.student_discount_pct);
  return Number.isInteger(drawn) && drawn >= 25 && drawn <= 50 ? drawn : 25;
}
