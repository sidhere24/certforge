// Append the styles for the new lesson-page pieces: the warm-up, the term
// cards, and the video caption.
import fs from 'node:fs';

const p = 'public/styles.css';
let css = fs.readFileSync(p, 'utf8');
if (css.includes('.warmup')) { console.log('already styled'); process.exit(0); }

css += `

/* --- "Try it first": the warm-up before the reading ------------------- */
.warmup { border-left: 3px solid var(--accent, #5b5bd6); }
.warmup h2 { margin-bottom: .35rem; }
.term-card { border: 1px solid var(--border); border-radius: var(--radius-sm); padding: .55rem .8rem; margin: .7rem 0; background: var(--bg); }
.term-card > summary { cursor: pointer; list-style: none; display: flex; align-items: center; gap: .5rem; }
.term-card > summary::-webkit-details-marker { display: none; }
.term-card > summary::before { content: "\\25B8"; color: var(--text-muted); transition: transform .15s; display: inline-block; }
.term-card[open] > summary::before { transform: rotate(90deg); }
.term-card > summary strong { font-size: 1.02rem; }
.term-body { padding: .6rem 0 .2rem; }
.term-body textarea { width: 100%; resize: vertical; font: inherit; padding: .5rem .6rem; border-radius: var(--radius-sm); border: 1px solid var(--border); background: var(--bg-elev); color: var(--text); }
.term-answer { margin: .7rem 0; padding: .6rem .75rem; background: var(--bg-elev); border-left: 3px solid var(--border); border-radius: var(--radius-sm); }
.term-rating { display: flex; gap: .5rem; flex-wrap: wrap; }
.term-rating .btn { margin: 0; }
.video-caption { margin: -.2rem 0 .6rem; }

/* The checklist tells the learner where they are. */
.task-list + .muted { margin-top: .6rem; }

/* --- reduced motion ---------------------------------------------------- */
@media (prefers-reduced-motion: reduce) {
  * { animation-duration: .001ms !important; transition-duration: .001ms !important; }
}
`;

fs.writeFileSync(p, css);
console.log(`styles appended: ${css.length} characters total`);
