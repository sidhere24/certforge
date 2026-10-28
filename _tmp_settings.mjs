import { get } from './src/db.js';
try {
  const s = get(`SELECT * FROM settings LIMIT 10`);
  console.log('settings:', JSON.stringify(s, null, 1));
} catch (e) { console.log('no settings table:', e.message); }
try {
  const m = get(`SELECT * FROM courses LIMIT 3`);
  console.log('courses:', JSON.stringify(m, null, 1));
} catch (e) { console.log('courses err:', e.message); }
