// Does the streak freeze actually work?
//
// A learner with three days of activity, a missed yesterday, and one earned
// freeze should be able to press the button and keep the streak.
import { DatabaseSync } from 'node:sqlite';

const db = new DatabaseSync('data/lms.db');
const { streakState, useStreakFreeze, streak } = await import('../src/streak.js');

const day = (n) => new Date(Date.now() - n * 86400000).toISOString().slice(0, 10);
// The activity table has a foreign key on the user, so the test needs a real
// one.
let userId = db.prepare("SELECT id FROM users WHERE role = 'learner' LIMIT 1").get()?.id;
if (!userId) userId = db.prepare("SELECT id FROM users LIMIT 1").get().id;
const testUser = 999001;

// clean slate
db.prepare("DELETE FROM activity WHERE user_id = ?").run(userId);
db.prepare("INSERT INTO activity(user_id, day, minutes, kind) VALUES(?, ?, ?, 'activity')").run(userId, day(0), 10);
db.prepare("INSERT INTO activity(user_id, day, minutes, kind) VALUES(?, ?, ?, 'activity')").run(userId, day(2), 10);
db.prepare("INSERT INTO activity(user_id, day, minutes, kind) VALUES(?, ?, ?, 'activity')").run(userId, day(3), 10);
db.prepare("INSERT INTO activity(user_id, day, minutes, kind) VALUES(?, ?, ?, 'streak_freeze_earned')").run(userId, day(0), 0);

console.log('before the freeze:');
let s = streakState(userId);
console.log(`  streak ${s.current} | at risk: ${s.atRisk} | freezes: ${s.freezes} | eligible: ${s.eligible}`);
console.log(`  reason: ${s.reason}`);

const result = useStreakFreeze(userId);
console.log('\nusing the freeze:');
console.log(' ', JSON.stringify(result));
s = streakState(userId);
console.log(`  streak is now ${s.current} | at risk: ${s.atRisk} | freezes left: ${s.freezes}`);

// clean up
db.prepare("DELETE FROM activity WHERE user_id = ?").run(userId);
console.log('\ncleaned up the test rows');
db.close();
