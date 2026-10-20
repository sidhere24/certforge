// The styles for the settings save bar.
import fs from 'node:fs';

const p = 'public/styles.css';
let css = fs.readFileSync(p, 'utf8');
if (!css.includes('.settings-save-bar')) {
  css += `

/* --- the settings save bar (always within reach) ----------------------- */
.settings-save-bar {
  position: fixed; left: 0; right: 0; bottom: 0; z-index: 40;
  display: flex; align-items: center; justify-content: space-between; gap: 1rem;
  padding: .7rem 1.2rem;
  background: var(--bg-elev); border-top: 1px solid var(--border);
  box-shadow: 0 -6px 20px rgba(0, 0, 0, .08);
  transform: translateY(110%);
  transition: transform .18s ease;
}
.settings-save-bar.is-visible { transform: translateY(0); }
.settings-save-actions { display: flex; gap: .5rem; flex: none; }
.settings-save-actions .btn { margin: 0; }
body.has-save-bar { padding-bottom: 4.5rem; }
@media (max-width: 640px) {
  .settings-save-bar { flex-direction: column; align-items: flex-start; gap: .5rem; }
}
`;
  fs.writeFileSync(p, css);
  console.log('styles added');
} else {
  console.log('already there');
}
