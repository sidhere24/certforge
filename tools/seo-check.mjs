// SEO / crawl-surface verification against a running CertForge LMS.
// Usage: node tools/seo-check.mjs [baseUrl]
//
// Checks the things that actually decide whether search engines can use the site:
// robots.txt is correct and does NOT block Googlebot, the sitemap lists every
// published course with absolute URLs, public pages opt in to indexing with unique
// descriptions, private pages stay noindex, and every JSON-LD block is valid JSON.

import { DatabaseSync } from 'node:sqlite';
import path from 'node:path';

const BASE = process.argv[2] || 'http://127.0.0.1:3000';
const DB_PATH = path.resolve('data/lms.db');

let pass = 0;
let fail = 0;

function ok(name, cond, detail = '') {
  if (cond) { pass++; console.log(`  PASS  ${name}`); }
  else { fail++; console.log(`  FAIL  ${name}${detail ? ` — ${detail}` : ''}`); }
}

async function get(url) {
  const res = await fetch(BASE + url, { redirect: 'manual' });
  return { status: res.status, type: (res.headers.get('content-type') || ''), text: await res.text() };
}

const meta = (html, name) => {
  const m = new RegExp(`<meta name="${name}" content="([^"]*)"`).exec(html);
  return m ? m[1] : null;
};
const link = (html, rel) => {
  const m = new RegExp(`<link rel="${rel}" href="([^"]*)"`).exec(html);
  return m ? m[1] : null;
};
// Open Graph uses property="..." while name="..." is used for the plain meta tags.
const og = (html, prop) => {
  const m = new RegExp(`<meta property="${prop}" content="([^"]*)"`).exec(html);
  return m ? m[1] : null;
};
const jsonLdBlocks = (html) =>
  [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => m[1]);

console.log(`SEO check against ${BASE}\n`);

// --- robots.txt -------------------------------------------------------------
console.log('robots.txt');
const robots = await get('/robots.txt');
ok('served with 200', robots.status === 200, `got ${robots.status}`);
ok('content-type is text/plain', robots.type.startsWith('text/plain'), robots.type);
ok('allows the site (Allow: /)', /\nAllow: \/\n/.test(robots.text));
ok('points at the sitemap', robots.text.includes('Sitemap: ' + BASE + '/sitemap.xml'));
ok('refuses AI training crawlers (GPTBot)', /User-agent: GPTBot\nDisallow: \//.test(robots.text));
ok('refuses Google-Extended', /User-agent: Google-Extended\nDisallow: \//.test(robots.text));
ok('never blocks Googlebot', !/User-agent: Googlebot\b/.test(robots.text));
ok('never blocks Bingbot', !/User-agent: Bingbot\b/.test(robots.text));
ok('never blocks the public course pages', !/^Disallow: \/courses$/m.test(robots.text));
ok('hides the admin console', /^Disallow: \/admin$/m.test(robots.text));
ok('hides the lesson player', /^Disallow: \/lessons\/$/m.test(robots.text));

// --- sitemap.xml ------------------------------------------------------------
console.log('\nsitemap.xml');
const sm = await get('/sitemap.xml');
ok('served with 200', sm.status === 200, `got ${sm.status}`);
ok('content-type is application/xml', sm.type.startsWith('application/xml'), sm.type);
ok('is an XML urlset', sm.text.includes('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'));
ok('is well-formed enough to close', sm.text.trim().endsWith('</urlset>'));

const locs = [...sm.text.matchAll(/<loc>([^<]*)<\/loc>/g)].map((m) => m[1]);
ok('every URL is absolute', locs.length > 0 && locs.every((u) => u.startsWith('http://') || u.startsWith('https://')));
ok('every URL is XML-escaped', !/[<>]/.test(sm.text.replace(/<[^>]*>/g, '')));

const db = new DatabaseSync(DB_PATH, { readOnly: true });
const slugs = db.prepare('SELECT slug FROM courses WHERE published = 1').all().map((r) => r.slug);
db.close();

const listed = new Set(locs.map((u) => decodeURIComponent(u.replace(BASE, ''))));
const missing = slugs.filter((s) => !listed.has(`/courses/${s}`));
ok(`lists all ${slugs.length} published courses`, missing.length === 0, `${missing.length} missing, e.g. ${missing.slice(0, 3).join(', ')}`);
ok('lists the landing page', listed.has('/'));
ok('lists the catalog', listed.has('/catalog'));
ok('lists the vendors page', listed.has('/vendors'));

// --- public pages: indexable, described, canonical, valid JSON-LD ------------
console.log('\npublic pages');
const sample = slugs.find((s) => s.startsWith('az-900')) || slugs[0];
const publicPages = [
  ['/', '/'],
  ['/catalog', '/catalog'],
  ['/vendors', '/vendors'],
  [`/courses/${encodeURIComponent(sample)}`, `/courses/${sample}`],
];

const seenDescriptions = new Map();
for (const [url, expectedPath] of publicPages) {
  const page = await get(url);
  ok(`${url} returns 200`, page.status === 200, `got ${page.status}`);
  ok(`${url} opts in to indexing`, meta(page.text, 'robots') === 'index,follow', String(meta(page.text, 'robots')));
  ok(`${url} has a canonical URL`, link(page.text, 'canonical') === BASE + expectedPath, String(link(page.text, 'canonical')));

  const desc = meta(page.text, 'description');
  ok(`${url} has a meta description`, !!desc && desc.length >= 50, desc ? `${desc.length} chars` : 'missing');
  if (desc) {
    const prior = seenDescriptions.get(desc);
    ok(`${url} description is unique`, !prior, `duplicates ${prior}`);
    seenDescriptions.set(desc, url);
  }

  const ogTitle = og(page.text, 'og:title');
  ok(`${url} has an Open Graph preview`, !!ogTitle && !!og(page.text, 'og:image') && !!og(page.text, 'og:url'),
    `title=${!!ogTitle} image=${!!og(page.text, 'og:image')}`);
}

// --- every course page: unique descriptions, cut on a word boundary ---------
console.log('\nevery published course page');
const rawDb = new DatabaseSync(DB_PATH, { readOnly: true });
const rawDescriptions = new Map(
  rawDb.prepare(`SELECT c.slug AS slug,
                        COALESCE(NULLIF(e.description, ''), NULLIF(c.description, ''), c.summary, '') AS raw
                   FROM courses c LEFT JOIN exams e ON e.id = c.exam_id
                  WHERE c.published = 1`).all().map((r) => [r.slug, String(r.raw || '')]),
);
rawDb.close();

const byDescription = new Map();
const duplicates = [];
const mangled = [];
const tooLong = [];
const danglingPunctuation = [];
const midWordCut = [];
let scanned = 0;

for (let i = 0; i < slugs.length; i += 8) {
  const group = slugs.slice(i, i + 8);
  const pages = await Promise.all(group.map((s) => get(`/courses/${encodeURIComponent(s)}`)));
  pages.forEach((page, j) => {
    const slug = group[j];
    scanned++;
    if (page.status !== 200) { duplicates.push(`${slug} -> HTTP ${page.status}`); return; }
    if (page.text.includes('\uFFFD')) mangled.push(slug);

    const desc = meta(page.text, 'description') || '';
    if (desc.length > 160) tooLong.push(`${slug} (${desc.length})`);

    const prior = byDescription.get(desc);
    if (prior) duplicates.push(`${slug} duplicates ${prior}`);
    else byDescription.set(desc, slug);

    if (desc.endsWith('…')) {
      if (!/\w…$/.test(desc)) danglingPunctuation.push(`${slug} ("…${desc.slice(-12)}")`);
      // The text before the ellipsis must be a whole-word prefix of the source copy.
      const clip = desc.slice(0, -1).trim();
      const raw = rawDescriptions.get(slug) || '';
      if (raw && !raw.replace(/\s+/g, ' ').startsWith(clip)) midWordCut.push(`${slug} ("${clip.slice(-20)}…")`);
    }
  });
}

ok(`scanned all ${slugs.length} course pages`, scanned === slugs.length, `${scanned} scanned`);
ok('every description is unique', duplicates.length === 0, duplicates.slice(0, 3).join('; '));
ok('no page has UTF-8 decoding damage', mangled.length === 0, mangled.slice(0, 3).join(', '));
ok('every description fits in 160 chars', tooLong.length === 0, tooLong.slice(0, 3).join(', '));
ok('truncated descriptions end on a whole word', midWordCut.length === 0, midWordCut.slice(0, 3).join('; '));
ok('truncated descriptions do not dangle punctuation', danglingPunctuation.length === 0, danglingPunctuation.slice(0, 3).join('; '));

// --- structured data --------------------------------------------------------
console.log('\nstructured data');
const home = await get('/');
const homeBlocks = jsonLdBlocks(home.text).map((b) => JSON.parse(b));
const homeTypes = (homeBlocks[0]?.['@graph'] || []).map((n) => n['@type']);
ok('home JSON-LD parses as JSON', homeBlocks.length === 1);
ok('home declares Organization', homeTypes.includes('Organization'));
ok('home declares WebSite', homeTypes.includes('WebSite'));

const coursePage = await get(`/courses/${encodeURIComponent(sample)}`);
const courseBlocks = jsonLdBlocks(coursePage.text).map((b) => JSON.parse(b));
const courseGraph = courseBlocks[0]?.['@graph'] || [];
const courseNode = courseGraph.find((n) => n['@type'] === 'Course');
const crumbNode = courseGraph.find((n) => n['@type'] === 'BreadcrumbList');
ok('course JSON-LD parses as JSON', courseBlocks.length === 1);
ok('course page declares a Course', !!courseNode);
ok('Course has a name and description', !!courseNode?.name && !!courseNode?.description);
ok('Course has a provider', courseNode?.provider?.['@type'] === 'Organization');
ok('course page declares a BreadcrumbList', !!crumbNode);
ok('breadcrumbs have 3 levels in order', crumbNode?.itemListElement?.length === 3
  && crumbNode.itemListElement.every((it, i) => it.position === i + 1));
ok('no JSON-LD block contains a raw "<"', jsonLdBlocks(home.text).concat(jsonLdBlocks(coursePage.text)).every((b) => !b.includes('<')));

// --- private pages must not be indexable ------------------------------------
console.log('\nprivate pages stay out of the index');
for (const url of ['/login', '/register']) {
  const page = await get(url);
  ok(`${url} is noindex`, (meta(page.text, 'robots') || '').startsWith('noindex'), String(meta(page.text, 'robots')));
}

// --- regression: the /vendors card join bug ---------------------------------
console.log('\nregression');
const vendors = await get('/vendors');
ok('vendors page has no literal \\n between cards', !vendors.text.includes('</a>\\n<a'));

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
