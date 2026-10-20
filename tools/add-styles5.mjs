// The styles for the new theme picker (cards with a preview each).
import fs from 'node:fs';

const p = 'public/styles.css';
let css = fs.readFileSync(p, 'utf8');
if (!css.includes('.theme-grid')) {
  css += `

/* --- the colour theme picker: a preview card per theme ------------------ */
.theme-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: .7rem; }
.theme-option { display: flex; flex-direction: column; gap: .4rem; padding: .55rem; border: 1px solid var(--border); border-radius: var(--radius); background: var(--bg-elev); cursor: pointer; }
.theme-option.is-selected { border-color: var(--accent); box-shadow: 0 0 0 1px var(--accent); }
.theme-option input { position: absolute; opacity: 0; pointer-events: none; }
.theme-option .skin-name { font-weight: 600; font-size: .92rem; }
.theme-shot { display: flex; flex-direction: column; border-radius: var(--radius-sm); overflow: hidden; background: var(--shot-bg, #f8f7f4); border: 1px solid var(--shot-line, #e5e2da); }
.theme-shot .shot-bar { display: flex; gap: 4px; align-items: center; padding: 5px 7px; background: var(--shot-surface, #fff); border-bottom: 1px solid var(--shot-line, #e5e2da); }
.theme-shot .shot-dot { width: 5px; height: 5px; border-radius: 50%; background: var(--shot-line, #e5e2da); }
.theme-shot .shot-dot:first-child { background: var(--shot-accent, #4338ca); }
.theme-shot .shot-body { display: flex; gap: 6px; padding: 6px; }
.theme-shot .shot-side { flex: 0 0 30%; display: flex; flex-direction: column; gap: 4px; }
.theme-shot .shot-main { flex: 1; display: flex; flex-direction: column; gap: 4px; }
.theme-shot .shot-line { display: block; height: 3px; border-radius: 2px; background: var(--shot-line, #e5e2da); }
.theme-shot .shot-line.w60 { width: 60%; }
.theme-shot .shot-line.w80 { width: 80%; }
.theme-shot .shot-line.w90 { width: 90%; }
.theme-shot .shot-title { display: block; height: 7px; width: 60%; border-radius: 3px; background: var(--shot-ink, #1b1d1a); }
.theme-shot .shot-btn { display: block; height: 9px; width: 45%; border-radius: 3px; background: var(--shot-accent, #4338ca); }
`;
  fs.writeFileSync(p, css);
  console.log('styles added');
} else {
  console.log('already there');
}
