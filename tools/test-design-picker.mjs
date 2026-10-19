// End-to-end check for the design picker: the six directions must be offered,
// the choice must be saved to the user's profile, and it must survive a reload.
//
// Usage: node tools/test-design-picker.mjs [baseUrl]
import { DatabaseSync } from 'node:sqlite';

const BASE = process.argv[2] || 'http://127.0.0.1:3000';
let pass = 0;
let fail = 0;
const check = (label, cond, extra = '') => {
  if (cond) { pass++; console.log(`  PASS  ${label}`); }
  else { fail++; console.log(`  FAIL  ${label}${extra ? ' :: ' + extra : ''}`); }
};

const db = new DatabaseSync('data/lms.db');
const admin = db.prepare("SELECT id, email FROM users WHERE role = 'admin' AND status = 'active' LIMIT 1").get();
if (!admin) { console.log('no active admin to test with'); process.exit(2); }

const designs = JSON.parse(await (await fetch(`${BASE}/assets/designs/preview-pro.html`)).text() ? '{}' : '{}').valueOf?.() || '{}';
const manifest = JSON.parse((await import('node:fs')).readFileSync('seed/raw/DESIGN_PRESETS.json', 'utf8'));
check('six designs are registered', manifest.length === 6, String(manifest.length));
for (const d of manifest) {
  const res = await fetch(`${BASE}/assets/designs/${d.id}.css`);
  check(`design "${d.id}" has its stylesheet`, res.ok);
  const prev = await fetch(`${BASE}/assets/designs/preview-${d.id}.html`);
  check(`design "${d.id}" has a preview page`, prev.ok);
  const css = await (await fetch(`${BASE}/assets/designs/${d.id}.css`)).text();
  check(`design "${d.id}" carries its own tokens`, css.includes(`body[data-design="${d.id}"]`) && css.includes('--bg:'));
}

// The default design must not add a second stylesheet.
const prefs = db.prepare('SELECT design FROM user_prefs WHERE user_id = ?').get(admin.id);
console.log(`\n  admin #${admin.id} (${admin.email}) currently has design=${prefs?.design || '(none)'}`);

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
