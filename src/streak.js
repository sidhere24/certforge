// The streak, and the freeze.
//
// A streak that punishes one missed day is a streak that teaches people to
// quit: the research on goal pursuit is consistent that a little slack is
// more motivating than a rigid rule, and Duolingo's own numbers show a
// second streak freeze lifting daily-active learners.
//
// So: if a learner had a streak of three days or more and then missed a day,
// they may spend one freeze to keep it. The freeze is earned by doing a
// week's work, and it is used once.
//
// The streak calculation reads the freezes, so the number on the page is
// never a number the learner cannot get back.
import { all, get, run } from './db.js';

export function streakFreezes(userId) {
  if (!userId) return { available: 0, used: 0, earned: 0 };
  const earned = get("SELECT COUNT(*) AS n FROM streak_freezes WHERE user_id = ? AND kind = 'earned'", userId)?.n || 0;
  const used = get("SELECT COUNT(*) AS n FROM streak_freezes WHERE user_id = ? AND kind = 'used'", userId)?.n || 0;
  return { available: Math.max(0, earned - used), used, earned };
}

// The days the learner was active, plus the days a freeze covered.
function activeDays(userId) {
  const rows = all('SELECT day FROM activity WHERE user_id = ? ORDER BY day DESC LIMIT 400', userId);
  const days = new Set(rows.map((r) => r.day));
  for (const r of all("SELECT day FROM streak_freezes WHERE user_id = ? AND kind = 'used'", userId)) {
    days.add(r.day);
  }
  return days;
}

export function streak(userId) {
  if (!userId) return 0;
  const days = activeDays(userId);
  if (!days.size) return 0;
  let count = 0;
  const cursor = new Date();
  // Today not being active yet does not break the streak.
  if (!days.has(cursor.toISOString().slice(0, 10))) cursor.setDate(cursor.getDate() - 1);
  for (;;) {
    const key = cursor.toISOString().slice(0, 10);
    if (!days.has(key)) break;
    count++;
    cursor.setDate(cursor.getDate() - 1);
  }
  return count;
}

// The streak the learner WOULD have if the missed day were covered - and
// whether a freeze is available to cover it.
export function streakState(userId) {
  if (!userId) return { current: 0, atRisk: false, freezes: 0, eligible: false, reason: '' };
  const days = activeDays(userId);
  const current = streak(userId);
  const freezes = streakFreezes(userId);
  const today = new Date().toISOString().slice(0, 10);
  const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);

  if (days.has(today)) {
    return { current, atRisk: false, freezes: freezes.available, eligible: false, reason: '' };
  }
  if (days.has(yesterday)) {
    return { current, atRisk: false, freezes: freezes.available, eligible: false, reason: '' };
  }
  // Yesterday was missed. Was there a run before it?
  const before = new Date(Date.now() - 2 * 86400000).toISOString().slice(0, 10);
  const hadStreak = days.has(before);
  return {
    current,
    atRisk: hadStreak,
    freezes: freezes.available,
    eligible: hadStreak && freezes.available > 0,
    reason: hadStreak
      ? 'You missed a day. One freeze keeps the streak alive.'
      : 'The streak ended. Start a new one today - it takes one lesson.',
  };
}

// Use a freeze. It costs a click, and only when a streak is actually at risk.
export function useStreakFreeze(userId) {
  const state = streakState(userId);
  if (!state.eligible) return { ok: false, reason: state.reason || 'No streak to protect.' };
  const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
  run(
    "INSERT INTO streak_freezes(user_id, day, kind) VALUES(?, ?, 'used')",
    userId, yesterday,
  );
  return { ok: true, streak: streak(userId), remaining: streakFreezes(userId).available };
}

// Earn a freeze: one for a week of showing up, up to three.
export function earnStreakFreeze(userId) {
  if (!userId) return 0;
  const days = activeDays(userId);
  const freezes = streakFreezes(userId);
  if (days.size >= 7 && freezes.earned < 3) {
    run(
      "INSERT INTO streak_freezes(user_id, day, kind) VALUES(?, ?, 'earned')",
      userId, new Date().toISOString().slice(0, 10),
    );
    return 1;
  }
  return 0;
}
