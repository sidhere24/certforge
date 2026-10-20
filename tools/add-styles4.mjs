// The styles for the video dock and the lesson outline.
import fs from 'node:fs';

const p = 'public/styles.css';
let css = fs.readFileSync(p, 'utf8');
if (!css.includes('.video-dock')) {
  css += `

/* --- the walkthrough follows the reader down the page ------------------- */
.video-slot { transition: min-height .2s ease; }
.video-slot.is-docked { min-height: 0; }
.video-dock:empty { display: none; }
.video-dock .video-card { position: sticky; top: 4.2rem; margin-bottom: 1rem; }
.video-dock .video-card h2 { font-size: 1rem; }
.video-dock .video-thumb { aspect-ratio: 16 / 9; }

/* --- the outline: where the reader is in the lesson -------------------- */
.lesson-outline { position: sticky; top: 4.2rem; }
.outline-list { list-style: none; margin: 0; padding: 0; counter-reset: sec; }
.outline-item { margin: 0; }
.outline-item a { display: block; padding: .28rem .45rem; border-radius: var(--radius-sm); color: var(--text-muted); text-decoration: none; font-size: .9rem; line-height: 1.3; border-left: 2px solid transparent; }
.outline-item.level-3 a { padding-left: 1.1rem; font-size: .85rem; }
.outline-item a:hover { background: var(--bg-elev-2); color: var(--text); }
.outline-item a.is-current { color: var(--text); font-weight: 600; background: var(--accent-soft); border-left-color: var(--accent); }
`;
  fs.writeFileSync(p, css);
  console.log('styles added');
} else {
  console.log('already there');
}
