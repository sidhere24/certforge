// Generates docs/hosting-and-payments.svg - a two-panel diagram of the Oracle
// hosting layout and the region-wise payment plan. Dependency-free: writes the
// SVG text directly, so it runs with plain `node`.
import fs from 'node:fs';
import path from 'node:path';

const W = 1040;
const H = 1930;
const PAD = 22;

const BG = '#0f0f16';
const BOX = '#1c1c28';
const STROKE = '#3a3a4c';
const ACCENT = '#22d3ee';
const TEXT = '#eaeaf2';
const DIM = '#98a0b0';
const AMBER = '#fbbf24';
const ARROW = '#5b6472';

const esc = (s) => String(s)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function text(x, y, s, o = {}) {
  return `<text x="${x}" y="${y}" font-family="ui-monospace,Consolas,'Courier New',monospace"`
    + ` font-size="${o.size || 12.5}" fill="${o.fill || TEXT}"`
    + ` text-anchor="${o.anchor || 'middle'}"`
    + `${o.weight ? ` font-weight="${o.weight}"` : ''}`
    + `${o.spacing ? ` letter-spacing="${o.spacing}"` : ''}>${esc(s)}</text>`;
}

function box(x, y, w, h, title, lines = [], o = {}) {
  const out = [
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${o.fill || BOX}"`
    + ` stroke="${o.stroke || STROKE}" stroke-width="1.5"/>`,
    text(x + w / 2, y + 25, title, { weight: 700, fill: o.titleFill || ACCENT, size: o.titleSize || 13 }),
  ];
  lines.forEach((l, i) => {
    out.push(text(x + w / 2, y + 46 + i * 17, l, { fill: o.lineFill || DIM, size: 11.2 }));
  });
  return out.join('\n');
}

function arrow(x1, y1, x2, y2, o = {}) {
  const marker = o.warn ? '#arrW' : '#arr';
  const color = o.color || (o.warn ? AMBER : ARROW);
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="1.8"`
    + `${o.dashed ? ' stroke-dasharray="6 5"' : ''} marker-end="url(${marker})"/>`;
}

const p = [];

// ---------------------------------------------------------------- background
p.push(`<rect width="${W}" height="${H}" fill="${BG}"/>`);

// ============================================================== PANEL 1
p.push(text(PAD, 42, '1  HOSTING', { anchor: 'start', fill: TEXT, size: 21, weight: 700, spacing: 1 }));
p.push(text(PAD + 150, 42, 'Oracle Cloud Always Free + Cloudflare Tunnel   ·   $0 / month', { anchor: 'start', fill: DIM, size: 13 }));

// learner
p.push(box(400, 68, 240, 50, 'LEARNER', ['any browser, any country']));
p.push(arrow(520, 118, 520, 152));
p.push(text(534, 140, 'https://lms.yourdomain.com', { anchor: 'start', size: 11, fill: ACCENT }));

// cloudflare
p.push(box(300, 152, 440, 92, 'CLOUDFLARE   (free plan)', [
  'DNS for yourdomain.com',
  'TLS ends here — learners always see HTTPS',
  'routes the hostname into your tunnel',
]));

// the tunnel is outbound-only
p.push(arrow(520, 244, 520, 300, { dashed: true, warn: true }));
p.push(text(534, 265, 'the VM dialled OUT and holds it open', { anchor: 'start', size: 10.8, fill: AMBER }));
p.push(text(534, 282, 'so nothing ever connects IN from outside', { anchor: 'start', size: 10.8, fill: AMBER }));

// oracle panel
const OX = 60, OY = 300, OW = 920, OH = 372;
p.push(`<rect x="${OX}" y="${OY}" width="${OW}" height="${OH}" rx="12" fill="#15151f" stroke="${ACCENT}" stroke-width="1.6" stroke-opacity="0.55"/>`);
p.push(text(OX + 20, OY + 28, 'ORACLE CLOUD', { anchor: 'start', fill: ACCENT, size: 14, weight: 700, spacing: 1 }));
p.push(text(OX + 158, OY + 28, 'Always Free  ·  Ampere A1 (ARM) 4 OCPU · 24 GB RAM · 50 GB disk  ·  Ubuntu 24.04  ·  NO inbound ports', { anchor: 'start', fill: DIM, size: 11.5 }));
p.push(text(OX + 20, OY + 52, 'docker compose   (project "certforge")', { anchor: 'start', fill: '#7f8899', size: 11.5 }));

// lms + cloudflared
p.push(box(130, 380, 250, 92, 'lms', ['Node 24 · zero npm deps', 'listen 0.0.0.0:3000', 'HEALTHCHECK /healthz']));
p.push(box(660, 380, 250, 92, 'cloudflared', ['tunnel agent', 'no ports · no volumes', 'outbound only']));
p.push(arrow(660, 426, 380, 426));
p.push(text(520, 416, 'lms:3000', { size: 11, fill: ACCENT }));
p.push(text(520, 444, 'private network — the real IP is never exposed', { size: 10.5, fill: '#7f8899' }));

// db + backups
p.push(box(130, 512, 250, 92, 'SQLite  lms.db', ['WAL mode', 'volume certforge_lms-data', '→ /app/data']));
p.push(box(660, 512, 250, 92, './backups   (host)', ['VACUUM INTO snapshot', 'daily 03:15 · prune > 30 days']));
p.push(arrow(255, 472, 255, 512));
p.push(arrow(660, 558, 380, 558));
p.push(text(520, 548, 'consistent backup, server stays up', { size: 10.5, fill: '#7f8899' }));

// offsite
p.push(arrow(785, 604, 785, 712));
p.push(text(799, 665, 'rclone', { anchor: 'start', size: 10.5, fill: '#7f8899' }));
p.push(box(645, 712, 280, 52, 'Cloudflare R2 / Backblaze B2', ['offsite copy · 10 GB free'], { titleFill: '#a3e635' }));

// ============================================================== PANEL 2
p.push(text(PAD, 830, '2  PAYMENTS', { anchor: 'start', fill: TEXT, size: 21, weight: 700, spacing: 1 }));
p.push(text(PAD + 158, 830, 'three price bands, plus a discount engine for the poorest countries   ·   PLAN ONLY', { anchor: 'start', fill: AMBER, size: 13 }));

// --- the price ladder
p.push(box(70, 856, 290, 88, 'BAND A   ·   $9', [
  'high-income + upper-middle-income',
  'price fixed in USD',
], { titleFill: '#a3e635' }));
p.push(box(375, 856, 290, 88, 'BAND B   ·   ₹500', [
  'India + lower-middle-income',
  'India pays by UPI through Razorpay',
], { titleFill: '#a3e635' }));
p.push(box(680, 856, 290, 88, 'BAND C   ·   ₹350–410', [
  'poorer than India (low-income)',
  '₹500 less a ₹90–150 discount',
], { titleFill: AMBER }));

// --- the Band C discount engine
p.push(text(PAD + 8, 985, 'how the Band C discount is worked out — never a fixed number', { anchor: 'start', fill: '#7f8899', size: 12 }));

p.push(box(70, 998, 290, 88, 'COUNTRY SUPPORT   ₹90', [
  'always, for a qualifying country',
  'card country decides, not the VPN',
]));
p.push(box(375, 998, 290, 88, 'ENGAGEMENT   ₹0–35', [
  'from real course progress:',
  'readiness, quizzes, streaks',
]));
p.push(box(680, 998, 290, 88, 'URGENCY   ₹0–25', [
  'exam or interview coming up',
  'only once they have started',
]));

p.push(arrow(215, 1086, 400, 1116));
p.push(arrow(520, 1086, 520, 1116));
p.push(arrow(825, 1086, 640, 1116));

p.push(box(300, 1116, 440, 64, 'DISCOUNT   ₹90 – ₹150', [
  'so Band C pays  ₹350 – ₹410',
], { titleFill: ACCENT }));

// the rule that keeps it honest
p.push(box(70, 1198, 900, 54, 'HARD RULE — a discount only ever LOWERS the price.', [
  'Progress and urgency can never raise it, and a learner who stops keeps what they earned.',
], { titleFill: '#f87171', fill: '#231a1e', stroke: '#5c2b33', lineFill: '#c79aa2' }));

// --- coupons
p.push(box(70, 1270, 900, 66, 'COUPONS — a code on top of the live discount', [
  'campaigns · partner colleges · goodwill after a failed payment',
  'single use per learner per exam · guessing is rate-limited · the total discount hits a floor',
]));

// --- checkout
p.push(arrow(520, 1336, 520, 1374));
p.push(box(290, 1374, 460, 104, 'CHECKOUT — the quoted price is LOCKED', [
  'the quote is held for 30 minutes, then re-quoted',
  'the band comes from the card country, not the IP',
  'the browser never sends a price — it is ignored',
]));

p.push(arrow(400, 1478, 270, 1514));
p.push(arrow(640, 1478, 770, 1514));
p.push(text(300, 1498, 'India', { anchor: 'end', size: 11, fill: ACCENT }));
p.push(text(740, 1498, 'everywhere else', { anchor: 'start', size: 11, fill: ACCENT }));

p.push(box(100, 1514, 340, 100, 'RAZORPAY   (India)', [
  'UPI · cards · netbanking · wallets',
  '₹500 — settles in ₹',
  'GST handled here',
]));
p.push(box(600, 1514, 340, 100, 'STRIPE   (everywhere else)', [
  'cards · Apple Pay · Google Pay',
  'charges that country\'s band price',
  'Stripe Tax for VAT',
]));

p.push(arrow(270, 1614, 400, 1650));
p.push(arrow(770, 1614, 640, 1650));
p.push(text(520, 1638, 'signed webhook', { size: 10.8, fill: '#7f8899' }));

p.push(box(290, 1650, 460, 104, 'POST /webhooks/<provider>', [
  '1  verify the signature — reject if it fails',
  '2  ignore an event id already processed',
  '3  record the payment AND the discount breakdown',
  '4  grant the entitlement',
]));

p.push(arrow(520, 1754, 520, 1788));
p.push(box(290, 1788, 460, 92, 'entitlements   (user, exam, expires_at)', [
  'unlocks  3–5 near-exam practice quizzes',
  'cheaper, never lesser — same content in every band',
], { titleFill: '#a3e635' }));

p.push(text(520, 1912, 'Phase 2 — add regional rails (Paystack · Flutterwave · Xendit · Mercado Pago) where card access blocks the sale', {
  fill: '#7f8899', size: 11.5,
}));

// ---------------------------------------------------------------- defs
const defs = `<defs>
  <marker id="arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
    <path d="M0,0 L10,5 L0,10 z" fill="${ARROW}"/>
  </marker>
  <marker id="arrW" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
    <path d="M0,0 L10,5 L0,10 z" fill="${AMBER}"/>
  </marker>
</defs>`;

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="CertForge hosting on Oracle Cloud, and the three-band pricing plan with the Band C discount engine">
${defs}
${p.join('\n')}
</svg>
`;

const out = path.resolve('docs/hosting-and-payments.svg');
fs.writeFileSync(out, svg, 'utf8');

// Self-check: a malformed SVG shows the user a broken image, so verify the tags
// balance before reporting success.
const stack = [];
let bad = null;
for (const m of svg.matchAll(/<(\/?)([a-zA-Z][\w:-]*)([^>]*?)(\/?)>/g)) {
  const [, slash, name, , selfClose] = m;
  if (slash) {
    if (stack.pop() !== name) { bad = `mismatched </${name}>`; break; }
  } else if (!selfClose) {
    stack.push(name);
  }
}
if (bad || stack.length) {
  console.error(`SVG is malformed: ${bad || `${stack.length} unclosed tag(s)`}`);
  process.exitCode = 1;
} else {
  console.log(`wrote ${out} (${svg.length} bytes, viewBox ${W}x${H}, tags balanced)`);
}
