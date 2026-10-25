import fs from 'node:fs';
const FILE = 'C:/CertForge/seed/raw/MICROSOFT_EXAM_CATALOG.json';
const cat = JSON.parse(fs.readFileSync(FILE, 'utf8'));
const wanted = ['XK0-005', 'CAS-005', 'CSA', 'EX200', 'DP-100', 'EX294', 'AI-900', 'AZ-400'];
for (const w of wanted) {
  const rows = cat.filter(c => [c.id, c.code, c.shortCode].some(v => String(v || '').toUpperCase() === w));
  console.log(w, '=>', rows.length ? rows.map(r => `{id:${r.id} code:${r.code} short:${r.shortCode} status:${r.status || '-'}}`).join(' ; ') : 'absent');
}
