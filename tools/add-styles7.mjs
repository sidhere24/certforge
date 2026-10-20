// The sidebar sticks, so the docked video stays in view while the learner
// reads, and the sidebar scrolls on its own when it is taller than the
// window.
import fs from 'node:fs';

const p = 'public/styles.css';
let css = fs.readFileSync(p, 'utf8');
if (!css.includes('.lesson-side.is-sticky')) {
  css += `

/* --- the lesson sidebar: sticky, so the docked video stays in view ----- */
@media (min-width: 900px) {
  .lesson-side.is-sticky {
    position: sticky;
    top: 4.2rem;
    max-height: calc(100vh - 5.4rem);
    overflow-y: auto;
    overscroll-behavior: contain;
  }
  .lesson-side.is-sticky::-webkit-scrollbar { width: 6px; }
  .lesson-side.is-sticky::-webkit-scrollbar-thumb { background: var(--border); border-radius: 3px; }
}
`;
  fs.writeFileSync(p, css);
  console.log('styles added');
} else {
  console.log('already there');
}
