// The small progress ring, the top-bar title, and the capped domain list.
import fs from 'node:fs';

const p = 'public/styles.css';
let css = fs.readFileSync(p, 'utf8');
if (!css.includes('.ring-sm')) {
  css += `

/* --- the small progress ring ------------------------------------------ */
/* A domain's progress is a ring, not a bar: at 0% a bar shows a bare line at
   the far left, which reads as a rendering mistake. A ring keeps its shape. */
.ring-sm {
  position: relative; width: 30px; height: 30px; flex: 0 0 auto;
  border-radius: 50%; display: grid; place-items: center;
  background: conic-gradient(var(--accent) calc(var(--pct, 0) * 1%), var(--progress-track) 0);
}
.ring-sm > span {
  width: 22px; height: 22px; border-radius: 50%; background: var(--bg-elev);
  display: grid; place-items: center; font-family: var(--mono);
  font-size: .66rem; font-weight: 700; color: var(--text-dim);
}
.ring-sm.is-high > span { color: var(--ok); }
.ring-sm.is-mid > span { color: var(--warn); }
.ring-sm.is-low > span { color: var(--text-muted); }
.domain-bar-top { display: flex; align-items: center; gap: .6rem; }
.domain-bar .name { flex: 1; min-width: 0; }

/* --- the top bar carries the page name when there is no breadcrumb ---- */
.topbar-title { font-weight: 650; font-size: 1rem; color: var(--text); }

/* --- the capped domain list on Today ---------------------------------- */
.domain-bars.is-capped { max-height: 320px; overflow-y: auto; }
.more-domains { margin-top: .6rem; }
.more-domains > summary { cursor: pointer; list-style: none; color: var(--accent); font-size: .88rem; font-weight: 600; }
.more-domains > summary::-webkit-details-marker { display: none; }
.more-domains > summary::before { content: "\\25B8"; margin-right: .35rem; color: var(--text-muted); }
.more-domains[open] > summary::before { content: "\\25BE"; }
`;
  fs.writeFileSync(p, css);
  console.log('styles added');
} else {
  console.log('already there');
}
