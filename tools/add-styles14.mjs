// The accessibility and layout fixes from the UX audit.
//
// 1. [hidden] was being defeated by .btn { display: inline-flex }, so the
//    "Submit answers" button showed on question 1 of 20 - two purple
//    primaries on the first screen.
// 2. The lesson sidebar stacked four sticky panels inside a sticky
//    container, so they painted over each other: "Common mistakes" and
//    "Where to read more" were hidden underneath the Focus block.
// 3. The page could scroll sideways on a phone: the grid children had no
//    min-width, and the settings page's design-card radio was width: 100%.
// 4. The muted text failed contrast (3.2-4.1:1) in four of the six skins.
// 5. The habit and mastery cells were 20x20 and 14x14 - too small to tap.
import fs from 'node:fs';

const p = 'public/styles.css';
let css = fs.readFileSync(p, 'utf8');
const before = css.length;

if (!css.includes('[hidden] {')) {
  css += `

/* --- the hidden attribute wins ----------------------------------------- */
[hidden] { display: none !important; }

/* --- the lesson sidebar: four panels, not four layers ------------------ */
.lesson-side .panel { position: static; }
.lesson-side.is-sticky > .panel,
.lesson-side.is-sticky > details { position: relative; }
.lesson-side .video-dock .video-card { position: sticky; top: 0; }

/* --- no sideways scroll on a phone ------------------------------------- */
.page { min-width: 0; }
.bento > *, .bento > .panel { min-width: 0; }
.lesson-layout > *, .lesson-main, .lesson-side { min-width: 0; }
.heatmap { min-width: 0; overflow-x: auto; }
.design-card input[type="radio"] { width: auto; }

/* --- tap targets -------------------------------------------------------- */
.habit-cell { width: 28px; height: 28px; }
.mastery-cell { width: 22px; height: 22px; }
.ring-sm { width: 34px; height: 34px; }
.ring-sm > span { width: 25px; height: 25px; font-size: .7rem; }

/* --- the focus must not hide under the sticky header ------------------- */
#qStage { scroll-margin-top: 5.5rem; }
#qStage .question { scroll-margin-top: 5.5rem; }
`;
}

// The muted text is the workhorse colour of the whole site; it has to pass.
if (!css.includes('/* --- contrast: the muted text')) {
  css += `

/* --- contrast: the muted text ------------------------------------------ */
/* It failed 1.4.3 in four skins (Pro 3.82, Campus 3.65, Balance 4.08, Zen
   3.21). The text is darkened until it passes against its own background. */
:root { --text-muted: #5c636e; }
[data-theme="campus"] { --text-muted: #5a5175; }
[data-theme="zen"] { --text-muted: #5a6158; }
[data-theme="pro"] { --text-muted: #4d5462; }
[data-theme="balance"] { --text-muted: #9aa3b2; }
[data-theme="arcade"] { --text-muted: #9d93c2; }
[data-theme="studio-dark"] { --text-muted: #9aa0a8; }
[data-theme="firefox-dark"] { --text-muted: #a9a5b8; }
[data-theme="firefox-alpenglow"] { --text-muted: #a99ec4; }
[data-theme="ms-learn-slate"] { --text-muted: #a6a6a6; }
[data-theme="linear-carbon"] { --text-muted: #9b9daa; }
[data-theme="nordic-paper"] { --text-muted: #5d5f57; }
`;
}

fs.writeFileSync(p, css);
console.log(`styles updated (+${css.length - before} characters)`);
