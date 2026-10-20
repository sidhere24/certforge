// Set up the booking links.
//
// The vendor's own booking page and voucher page are the defaults and live in
// src/booking.js. This tool writes one exam_links row per exam so there is a
// single place to put the commercial arrangement - the affiliate URL, the
// network it belongs to and the affiliate id - without touching code.
//
//   node tools/seed-exam-links.mjs             (create the missing rows)
//   node tools/seed-exam-links.mjs --report    (show what is there)
//
// The affiliate details can also be supplied in seed/raw/EXAM_AFFILIATES.json:
//
//   { "SAA-C03": { "affiliate_url": "https://...", "network": "testing-centres",
//                  "affiliate_id": "certforge", "note": "8% per registration" } }
//
// An operator's affiliate details are never overwritten by this tool. The
// vendor defaults are only written into rows that do not exist yet.

import fs from 'node:fs';
import path from 'node:path';

import { all, get, run } from '../src/db.js';
import { bookingLinks } from '../src/booking.js';

const REPORT = process.argv.includes('--report');
const AFFILIATE_FILE = path.join(process.cwd(), 'seed', 'raw', 'EXAM_AFFILIATES.json');

function readAffiliates() {
  try {
    return JSON.parse(fs.readFileSync(AFFILIATE_FILE, 'utf8'));
  } catch {
    return {};
  }
}

const affiliates = readAffiliates();
const exams = all('SELECT id, short_code, vendor, name FROM exams ORDER BY vendor, short_code');

let created = 0;
let updated = 0;
const skipped = [];

for (const exam of exams) {
  const row = {
    exam_id: exam.id,
    exam_code: exam.short_code,
    exam_vendor: exam.vendor,
  };
  const links = bookingLinks(row);
  if (!links) {
    // Not a bookable exam - the multi-track suite, or a vendor with no
    // registration page we can point at. Any stale row goes.
    const stale = get('SELECT exam_id FROM exam_links WHERE exam_id = ?', exam.id);
    if (stale) run('DELETE FROM exam_links WHERE exam_id = ?', exam.id);
    continue;
  }
  const existing = get('SELECT * FROM exam_links WHERE exam_id = ?', exam.id);

  const wanted = affiliates[exam.id] || affiliates[exam.short_code] || null;

  if (!existing) {
    run(
      `INSERT INTO exam_links(exam_id, vendor, book_url, voucher_url, affiliate_url, network, affiliate_id, note, updated_at)
       VALUES(?, ?, ?, ?, ?, ?, ?, ?, datetime('now'))`,
      exam.id,
      exam.vendor,
      links?.bookUrl || null,
      links?.voucherUrl || null,
      wanted?.affiliate_url || null,
      wanted?.network || null,
      wanted?.affiliate_id || null,
      wanted?.note || null,
    );
    created++;
    continue;
  }

  // Only the parts this tool owns are refreshed. The affiliate arrangement is
  // the operator's, and their edits win.
  const changed = [];
  if (existing.vendor !== exam.vendor) changed.push('vendor');
  if (!existing.book_url && links?.bookUrl) changed.push('book_url');
  if (!existing.voucher_url && links?.voucherUrl) changed.push('voucher_url');
  if (wanted && wanted.affiliate_url && existing.affiliate_url !== wanted.affiliate_url) changed.push('affiliate_url');
  if (wanted && wanted.network && existing.network !== wanted.network) changed.push('network');
  if (wanted && wanted.affiliate_id && existing.affiliate_id !== wanted.affiliate_id) changed.push('affiliate_id');
  if (wanted && wanted.note && existing.note !== wanted.note) changed.push('note');
  if (!changed.length) { skipped.push(exam.short_code); continue; }

  run(
    `UPDATE exam_links SET vendor = ?, book_url = COALESCE(book_url, ?), voucher_url = COALESCE(voucher_url, ?),
       affiliate_url = COALESCE(?, affiliate_url), network = COALESCE(?, network),
       affiliate_id = COALESCE(?, affiliate_id), note = COALESCE(?, note), updated_at = datetime('now')
     WHERE exam_id = ?`,
    exam.vendor,
    links?.bookUrl || null,
    links?.voucherUrl || null,
    wanted?.affiliate_url || null,
    wanted?.network || null,
    wanted?.affiliate_id || null,
    wanted?.note || null,
    exam.id,
  );
  updated++;
}

const total = get('SELECT COUNT(*) n FROM exam_links').n;
const withAffiliate = get('SELECT COUNT(*) n FROM exam_links WHERE affiliate_url IS NOT NULL').n;
const clicks = get('SELECT COUNT(*) n FROM exam_link_clicks').n;

if (REPORT) {
  const rows = all('SELECT exam_id, vendor, network, affiliate_id, book_url, affiliate_url FROM exam_links ORDER BY vendor, exam_id');
  for (const r of rows) {
    console.log(`${r.exam_id.padEnd(12)} ${String(r.vendor).padEnd(13)} ${r.affiliate_url ? 'affiliate: ' + r.affiliate_id : 'official link'}`);
  }
}

console.log(`exam_links: ${created} created, ${updated} updated, ${skipped.length} unchanged, ${total} rows in total`);
console.log(`affiliate links set: ${withAffiliate} of ${total}   booking clicks recorded: ${clicks}`);
if (!withAffiliate) {
  console.log('No affiliate relationship is set yet, so every button goes to the vendor\'s own booking page.');
  console.log('That is the right default: the panel is useful before there is any money in it.');
}
