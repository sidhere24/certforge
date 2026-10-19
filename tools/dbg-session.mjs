import { DatabaseSync } from 'node:sqlite';
const db = new DatabaseSync('data/lms.db');
const admin = db.prepare("SELECT id, email FROM users WHERE role='admin' AND status='active' LIMIT 1").get();
const sid = 'dbg-' + Date.now();
const expires = new Date(Date.now() + 3600_000).toISOString();
db.prepare('INSERT INTO sessions(id, user_id, created_at, expires_at, user_agent) VALUES(?, ?, ?, ?, ?)')
  .run(sid, admin.id, new Date().toISOString(), expires, 'dbg');
console.log('inserted:', db.prepare('SELECT id, user_id, expires_at FROM sessions WHERE id = ?').get(sid));

const res = await fetch('http://127.0.0.1:3000/catalog', { headers: { cookie: `lms_session=${sid}` } });
const text = await res.text();
console.log('status:', res.status);
console.log('signed in (Sign out present):', text.includes('Sign out'));
console.log('design attr:', /data-design="([a-z]+)"/.exec(text)?.[1]);
console.log('session still there:', !!db.prepare('SELECT 1 FROM sessions WHERE id = ?').get(sid));
console.log('prefs design:', db.prepare('SELECT design FROM user_prefs WHERE user_id = ?').get(admin.id));
