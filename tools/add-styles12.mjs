// The vendor index and the vendor cards on the Vendors page.
import fs from 'node:fs';

const p = 'public/styles.css';
let css = fs.readFileSync(p, 'utf8');
if (!css.includes('.vendor-index')) {
  css += `

/* --- the vendors page: an index and a card per vendor ------------------ */
.vendor-index {
  position: sticky; top: 60px; z-index: 30;
  background: var(--bg); padding: .5rem 0; margin-bottom: .8rem;
  border-bottom: 1px solid var(--border);
}
.vendor-group { padding: 0; margin-bottom: 1rem; }
.vendor-group > summary {
  list-style: none; cursor: pointer; display: flex; align-items: baseline; gap: .7rem;
  padding: .9rem 1.1rem; border-bottom: 1px solid transparent;
}
.vendor-group > summary::-webkit-details-marker { display: none; }
.vendor-group > summary::before { content: "\\25B8"; color: var(--text-muted); transition: transform .15s; }
.vendor-group[open] > summary::before { transform: rotate(90deg); }
.vendor-group[open] > summary { border-bottom-color: var(--border); }
.vendor-group .vendor-title { font-size: 1.1rem; font-weight: 650; }
.vendor-group .catalog-list { padding: 0 .6rem .6rem; }
`;
  fs.writeFileSync(p, css);
  console.log('styles added');
} else {
  console.log('already there');
}
