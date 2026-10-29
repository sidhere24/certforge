import { DatabaseSync } from 'node:sqlite';
const db = new DatabaseSync('data/lms.db');

const codes = ['AI-900', 'AZ-140', 'AZ-400', 'AZ-700', 'DP-420', 'DP-600', 'GH-300', 'GH-900', 'PL-400', 'DCA', 'NCA-GENL'];

for (const c of codes) {
  const ex = db.prepare('SELECT id, short_code, name, vendor FROM exams WHERE short_code = ? OR id = ?').get(c, c);
  console.log(`Exam for ${c}:`, ex);
}
