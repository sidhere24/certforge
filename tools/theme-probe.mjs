import { DatabaseSync } from 'node:sqlite';
import fs from 'node:fs';
const db = new DatabaseSync('data/lms.db');
for (const u of db.prepare('SELECT id, name, email, role FROM users ORDER BY id').all()) {
  const p = db.prepare('SELECT theme, accent, avatar_id, exam_date FROM user_prefs WHERE user_id = ?').get(u.id);
  console.log(`#${u.id} ${u.email} role=${u.role} prefs=${p ? JSON.stringify(p) : '(none)'}`);
}
const themes = JSON.parse(fs.readFileSync('seed/raw/THEME_PRESETS.json', 'utf8'));
const accents = JSON.parse(fs.readFileSync('seed/raw/ACCENT_PRESETS.json', 'utf8'));
console.log('\nTHEME_PRESETS:', themes.map((t) => t.id).join(', '));
console.log('ACCENT_PRESETS:', accents.map((a) => a.id).join(', '));
const css = fs.readFileSync('public/styles.css', 'utf8');
const cssThemes = [...new Set([...css.matchAll(/\[data-theme="([^"]+)"\]/g)].map((m) => m[1]))];
console.log('themes WITH css:', cssThemes.join(', '));
const missing = themes.map((t) => t.id).filter((id) => !cssThemes.includes(id));
console.log('THEMES WITHOUT css:', missing.join(', ') || '(none)');
const cssAccents = [...new Set([...css.matchAll(/\[data-accent="([^"]+)"\]/g)].map((m) => m[1]))];
console.log('accents WITH css:', cssAccents.join(', ') || '(none)');
const missingAccent = accents.map((a) => a.id).filter((id) => !cssAccents.includes(id));
console.log('ACCENTS WITHOUT css:', missingAccent.join(', ') || '(none)');
