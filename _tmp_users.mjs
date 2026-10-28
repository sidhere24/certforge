import { get } from './src/db.js';
const users = get(`SELECT id, email, name, role FROM users LIMIT 5`);
console.log(JSON.stringify(users, null, 1));
const prog = get(`SELECT * FROM lesson_progress WHERE lesson_id = 1 LIMIT 3`);
console.log('progress:', JSON.stringify(prog, null, 1));
