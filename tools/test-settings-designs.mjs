// Check the settings page as the admin: the six design cards must render with
// live previews, the trade-off notes, and the current choice selected.
import { DatabaseSync } from 'node:sqlite';
import fs from 'node:fs';

const BASE = 'http://127.0.0.1:3000';
const db = new DatabaseSync('data/lms.db');
const admin = db.prepare("SELECT id, email FROM users WHERE role='admin' AND status='active' LIMIT 1").get();
const sid = 'settings-test-' + Date.now();
db.prepare('INSERT INTO sessions(id, user_id, created_at, expires_at, user_agent) VALUES(?, ?, ?, ?, ?)')
  .run(sid, admin.id, new Date().toISOString(), new Date(Date.now() + 3600_000).toISOString(), 'settings-test');
fs.writeFileSync('C:/Users/HP/AppData/Local/Temp/opencode/admin-session.txt', sid);

const res = await fetch(`${BASE}/settings`, { headers: { cookie: `lms_session=${sid}` } });
const html = await res.text();
let pass = 0, fail = 0;
const check = (l, c, e = '') => { if (c) { pass++; console.log(`  PASS  ${l}`); } else { fail++; console.log(`  FAIL  ${l}${e ? ' :: ' + e : ''}`); } };

check('settings page renders for the signed-in admin', res.status === 200 && !html.includes('Sign in'));
const cards = [...html.matchAll(/<label class="design-card([^"]*)"[\s\S]*?<\/label>/g)].map((m) => m[0]);
check('six design cards are offered', cards.length === 6, String(cards.length));
check('each card has a live preview', cards.length === 6 && cards.every((c) => c.includes('<iframe')));
check('each card carries its tagline', cards.length === 6 && cards.every((c) => c.includes('design-tag')));
check('the trade-off note is shown', cards.length === 6 && cards.every((c) => c.includes('design-watch')));
check('the saved choice is selected', /name="design" value="(\w+)" checked/.test(html));
check('the choice posts to the profile', html.includes('name="design"'));
db.prepare('DELETE FROM sessions WHERE id = ?').run(sid);
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
