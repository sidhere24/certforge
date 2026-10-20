import { all } from '../src/db.js';
const users = all('SELECT id, email, name, role, status FROM users ORDER BY id');
for (const u of users) console.log(`${u.id}  ${u.email}  ${u.name}  ${u.role}  ${u.status}`);
console.log('attempts:', all('SELECT kind, COUNT(*) n FROM practice_attempts GROUP BY kind'));
