// The styles for the study-notes panel.
import fs from 'node:fs';

const p = 'public/styles.css';
let css = fs.readFileSync(p, 'utf8');
if (!css.includes('.study-notes')) {
  css += `

/* --- the study notes: the exam-facing facts, in their own panel -------- */
.study-notes { border-left: 3px solid var(--accent, #5b5bd6); }
.study-notes ul { margin: .2rem 0 0; padding-left: 1.2rem; }
.study-notes li { margin: .35rem 0; color: var(--text-dim); }
`;
  fs.writeFileSync(p, css);
  console.log('styles added');
} else {
  console.log('already there');
}
