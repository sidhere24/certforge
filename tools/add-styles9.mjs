// The "you are here" marker on the course page.
import fs from 'node:fs';

const p = 'public/styles.css';
let css = fs.readFileSync(p, 'utf8');
if (!css.includes('.lesson-here')) {
  css += `

/* --- where the learner left off --------------------------------------- */
.lesson-row.is-current {
  background: var(--accent-soft);
  border-radius: var(--radius-sm);
}
.lesson-row.is-current .lesson-link { color: var(--text); font-weight: 600; }
.lesson-here {
  font-size: .72rem; text-transform: uppercase; letter-spacing: .05em;
  color: var(--accent); border: 1px solid var(--accent); border-radius: 999px;
  padding: 0 .4rem; white-space: nowrap;
}
`;
  fs.writeFileSync(p, css);
  console.log('styles added');
} else {
  console.log('already there');
}
