// The styles for the "More" page (everything a phone can reach).
import fs from 'node:fs';

const p = 'public/styles.css';
let css = fs.readFileSync(p, 'utf8');
if (!css.includes('.more-list')) {
  css += `

/* --- the More page: everything a phone can reach ------------------------ */
.more-list { display: grid; gap: .6rem; }
.more-item {
  display: flex; align-items: center; gap: .9rem; padding: .9rem 1rem;
  border: 1px solid var(--border); border-radius: var(--radius); background: var(--bg-elev);
  color: var(--text); text-decoration: none;
}
.more-item:hover { border-color: var(--accent); }
.more-icon {
  display: grid; place-items: center; width: 38px; height: 38px; flex: 0 0 auto;
  border-radius: 10px; background: var(--bg-elev-2); color: var(--accent);
}
.more-icon svg { width: 20px; height: 20px; }
.more-text { display: flex; flex-direction: column; gap: .1rem; min-width: 0; }
.more-label { font-weight: 600; }
`;
  fs.writeFileSync(p, css);
  console.log('styles added');
} else {
  console.log('already there');
}
