// The readability and layout fixes from the UX research.
//
//   R4  the lesson body ran to 105-115 characters a line, which is the classic
//       cause of "I read it three times and still do not get it". The measure
//       is now capped, and the base font is 16px rather than 15px.
//   R8  the optional panels are disclosures now, so they need summary styling.
//   The focus outline must not sit under the sticky header (WCAG 2.2 SC 2.4.11).
import fs from 'node:fs';

const p = 'public/styles.css';
let css = fs.readFileSync(p, 'utf8');

if (!css.includes('.prose { max-width')) {
  css = css.replace(
    /\n(\.prose\s*\{[^}]*)\}/,
    '\n$1 max-width: 72ch; }',
  );
}
if (!css.includes('font-size: 16px;')) {
  css = css.replace(/html\s*,\s*body\s*\{([^}]*)\}/, (m, inner) => `html, body {${inner} font-size: 16px;}`);
}

if (!css.includes('.disclosure-title')) {
  css += `

/* --- collapsed panels (R8) ---------------------------------------------- */
.disclosure { padding: .8rem 1.1rem; }
.disclosure > summary { cursor: pointer; list-style: none; display: flex; align-items: baseline; gap: .6rem; flex-wrap: wrap; margin: 0; }
.disclosure > summary::-webkit-details-marker { display: none; }
.disclosure > summary::before { content: "\\25B8"; color: var(--text-muted); transition: transform .15s; display: inline-block; }
.disclosure[open] > summary::before { transform: rotate(90deg); }
.disclosure-title { font-weight: 600; font-size: 1.05rem; }
.disclosure-body { padding-top: .7rem; }
.disclosure-body > h2:first-child { margin-top: 0; }

/* --- the lesson's contract (R7) ---------------------------------------- */
.lesson-contract { border-left: 3px solid var(--accent, #5b5bd6); }
.contract-list { margin: 0; padding-left: 1.1rem; }
.contract-list li { margin: .3rem 0; }

/* --- the check, right after the reading (R3) --------------------------- */
.quiz-cta { border-left: 3px solid var(--accent, #5b5bd6); }
.quiz-cta .btn { margin-top: .3rem; }

/* --- the focus must not hide under the sticky header (WCAG 2.4.11) ----- */
.question, .prose h2, .prose h3, .term-card { scroll-margin-top: 5.5rem; }

/* --- text spacing (WCAG 1.4.12) ---------------------------------------- */
.lesson-nav a { white-space: normal; }
`;
}

fs.writeFileSync(p, css);
console.log(`styles updated: ${css.length} characters`);
