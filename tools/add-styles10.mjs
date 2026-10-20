// The course-contents dropdown in the top bar, and a roomier docked video.
import fs from 'node:fs';

const p = 'public/styles.css';
let css = fs.readFileSync(p, 'utf8');
if (!css.includes('.topbar-contents')) {
  css += `

/* --- the course contents, in the top bar ------------------------------ */
/* The sidebar scrolls with the lesson, so a contents list in it is only
   reachable by scrolling back up. The top bar does not scroll, so the
   contents live there. */
.topbar-contents { position: relative; margin-left: .5rem; }
.topbar-contents-btn {
  list-style: none; cursor: pointer; display: inline-flex; align-items: center; gap: .35rem;
  padding: .3rem .7rem; border: 1px solid var(--border); border-radius: 999px;
  background: var(--bg-elev); color: var(--text); font-size: .88rem; font-weight: 600;
}
.topbar-contents-btn::-webkit-details-marker { display: none; }
.topbar-contents-btn::after { content: "\\25BE"; color: var(--text-muted); font-size: .8em; }
.topbar-contents[open] .topbar-contents-btn { border-color: var(--accent); color: var(--accent); }
.topbar-contents-panel {
  position: absolute; top: calc(100% + .5rem); left: 0; z-index: 40;
  width: min(420px, 88vw); max-height: min(70vh, 560px); overflow-y: auto;
  background: var(--bg-elev); border: 1px solid var(--border); border-radius: var(--radius);
  box-shadow: 0 18px 44px rgba(0, 0, 0, .16); padding: .8rem .9rem;
}
.topbar-contents-title { font-weight: 700; margin-bottom: .5rem; font-size: .95rem; }
.topbar-contents-panel .contents-module { margin-bottom: .8rem; }
.topbar-contents-panel .contents-lesson { font-size: .9rem; padding: .3rem .5rem; }

/* --- the docked video gets room to breathe --------------------------- */
@media (min-width: 900px) {
  .video-card.is-docked {
    width: min(var(--dock-width, 380px), 34vw);
  }
  .video-card.is-docked .video-thumb { aspect-ratio: 16 / 9; }
}
`;
  fs.writeFileSync(p, css);
  console.log('styles added');
} else {
  console.log('already there');
}
