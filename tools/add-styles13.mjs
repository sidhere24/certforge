// The per-course disclosures on the Insights page.
import fs from 'node:fs';

const p = 'public/styles.css';
let css = fs.readFileSync(p, 'utf8');
if (!css.includes('.course-progress')) {
  css += `

/* --- the per-course progress on Insights -------------------------------- */
.course-progress { padding: 0; margin-bottom: .6rem; }
.course-progress > summary {
  list-style: none; cursor: pointer; display: flex; align-items: baseline;
  justify-content: space-between; gap: 1rem; padding: .8rem 1.1rem;
}
.course-progress > summary::-webkit-details-marker { display: none; }
.course-progress > summary::before { content: "\\25B8"; color: var(--text-muted); margin-right: .4rem; }
.course-progress[open] > summary::before { content: "\\25BE"; }
.course-progress-title { flex: 1; min-width: 0; font-weight: 600; }
.course-progress-title a { color: var(--text); }
.course-progress-body { padding: 0 1.1rem 1rem; }
`;
  fs.writeFileSync(p, css);
  console.log('styles added');
} else {
  console.log('already there');
}
