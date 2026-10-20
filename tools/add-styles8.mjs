// The pinned walkthrough, the rail sidebar, and the course contents menu.
import fs from 'node:fs';

const p = 'public/styles.css';
let css = fs.readFileSync(p, 'utf8');
if (!css.includes('--dock-right')) {
  css += `

/* --- the walkthrough pins to the sidebar without moving --------------- */
/* The card is never moved in the document: moving it would re-create the
   iframe and the video would restart every time the reader scrolled. */
.video-card.is-docked {
  position: fixed;
  top: 4.2rem;
  right: var(--dock-right, 1.5rem);
  width: var(--dock-width, 300px);
  z-index: 30;
  margin: 0;
  box-shadow: 0 12px 34px rgba(0, 0, 0, .18);
}
.video-slot.is-docked { min-height: 0; }
.video-dock.is-active { display: block; }

/* --- the rail: the left menu folds away on a lesson ------------------- */
@media (min-width: 900px) {
  body.is-rail .sidebar {
    width: 74px;
    transition: width .16s ease;
    overflow: hidden;
  }
  body.is-rail .sidebar .nav-group-label,
  body.is-rail .sidebar .brand-text,
  body.is-rail .sidebar .nav-user,
  body.is-rail .sidebar .role-pill,
  body.is-rail .sidebar .nav-item span { display: none; }
  body.is-rail .sidebar .nav-item { justify-content: center; padding-left: 0; padding-right: 0; }
  body.is-rail .sidebar .sidebar-brand { padding-left: 0; padding-right: 0; display: flex; justify-content: center; }
  body.is-rail .sidebar .sidebar-user { justify-content: center; }

  body.is-rail .sidebar:hover {
    width: 268px;
    overflow: visible;
    box-shadow: 16px 0 38px rgba(0, 0, 0, .14);
  }
  body.is-rail .sidebar:hover .nav-group-label,
  body.is-rail .sidebar:hover .brand-text,
  body.is-rail .sidebar:hover .nav-user,
  body.is-rail .sidebar:hover .role-pill,
  body.is-rail .sidebar:hover .nav-item span { display: inline-flex; }
  body.is-rail .sidebar:hover .nav-item { justify-content: flex-start; padding-left: .85rem; padding-right: .85rem; }
  body.is-rail .sidebar:hover .sidebar-brand { justify-content: flex-start; padding-left: .85rem; }
  body.is-rail .sidebar:hover .sidebar-user { justify-content: flex-start; }
  body.is-rail .sidebar:hover .brand-text { display: inline; }
  body.is-rail .sidebar:hover .nav-group-label { display: block; }
  body.is-rail .sidebar:hover .nav-user { display: inline; }
  body.is-rail .sidebar:hover .role-pill { display: inline-block; }
}

/* --- the brand is shown once, not twice on the same page ------------- */
@media (min-width: 900px) {
  .topbar .topbar-brand { display: none; }
}

/* --- the course contents menu in the lesson sidebar ------------------- */
.contents-menu { margin: 0 0 1rem; }
.contents-menu summary { cursor: pointer; list-style: none; display: flex; align-items: center; gap: .4rem; font-weight: 600; }
.contents-menu summary::-webkit-details-marker { display: none; }
.contents-menu summary::before { content: "\\25B8"; color: var(--text-muted); transition: transform .15s; }
.contents-menu[open] summary::before { transform: rotate(90deg); }
.contents-tree { margin: .5rem 0 0; padding: 0; list-style: none; max-height: 340px; overflow-y: auto; }
.contents-module { margin-bottom: .7rem; }
.contents-module > .contents-module-title { font-size: .76rem; text-transform: uppercase; letter-spacing: .04em; color: var(--text-muted); margin-bottom: .25rem; }
.contents-lesson { display: block; padding: .24rem .45rem; border-radius: var(--radius-sm); color: var(--text-dim); text-decoration: none; font-size: .87rem; line-height: 1.25; }
.contents-lesson:hover { background: var(--bg-elev-2); color: var(--text); }
.contents-lesson.is-current { background: var(--accent-soft); color: var(--text); font-weight: 600; }
.contents-lesson.is-done::after { content: " \\2713"; color: var(--ok); }
`;
  fs.writeFileSync(p, css);
  console.log('styles added');
} else {
  console.log('already there');
}
