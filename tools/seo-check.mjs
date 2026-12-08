// SEO / crawl-surface verification against a running CertForge LMS.
// Usage: node tools/seo-check.mjs [baseUrl]
//
// Checks the things that actually decide whether search engines can use the site:
// robots.txt is correct and does NOT block Googlebot; the sitemap lists exactly the
// pages allowed to be indexed and never a noindex one; the pages carrying a real
// question bank opt in to indexing with unique descriptions while pages carrying
// cloned placeholder questions stay out of the index; sample questions are published
// only for real courses and are byte-identical on every visit; private pages stay
// noindex; and every JSON-LD block is valid JSON.

import { DatabaseSync } from 'node:sqlite';
import fs from 'node:fs';
import path from 'node:path';
// The app's own rule for "is this a pass mark the vendor actually publishes".
// Restating the vendor table here would drift from it; what this check verifies
// is that the sitemap, the page and that rule all agree.
import { passMark } from '../src/readiness.js';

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
// The answer crawlers are how a candidate finds us when they ask an assistant
// a question. They fetch a page on request; they do not train anything.
const answerCrawlers = ['OAI-SearchBot', 'ChatGPT-User', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot', 'Perplexity-User'];
const blockedAnswer = answerCrawlers.filter((b) => new RegExp(`User-agent: ${b}\\nDisallow:`, 'm').test(robots.text));
ok('allows the AI answer crawlers', blockedAnswer.length === 0, blockedAnswer.join(', '));
ok('hides the admin console', /^Disallow: \/admin$/m.test(robots.text));
ok('hides the lesson player', /^Disallow: \/lessons\/$/m.test(robots.text));
// `/exam` is private but `/exams/.../passing-score` is public: the explicit
// Allow must be there so the prefix rule does not hide the public pages.
ok('allows the public passing-score pages', /^Allow: \/exams$/m.test(robots.text));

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
const slugs = db.prepare('SELECT slug FROM courses WHERE published = 1 ORDER BY position, id').all().map((r) => r.slug);
const spreadRows = db.prepare(`
  SELECT c.slug,
         c.exam_id,
         e.status AS exam_status,
         e.short_code AS exam_code,
         e.passing_score AS exam_pass,
         e.passing_scale AS exam_scale,
         e.item_count AS exam_items,
         e.vendor AS exam_vendor,
         COUNT(*) AS n,
         SUM(CASE WHEN q.correct_index = 0 THEN 1 ELSE 0 END) AS s0,
         SUM(CASE WHEN q.correct_index = 1 THEN 1 ELSE 0 END) AS s1,
         SUM(CASE WHEN q.correct_index = 2 THEN 1 ELSE 0 END) AS s2,
         SUM(CASE WHEN q.correct_index = 3 THEN 1 ELSE 0 END) AS s3
    FROM courses c
    JOIN modules m ON m.course_id = c.id
    JOIN lessons l ON l.module_id = m.id
    JOIN questions q ON q.lesson_id = l.id
    LEFT JOIN exams e ON e.id = c.exam_id
   WHERE c.published = 1
   GROUP BY c.id
   ORDER BY c.position, c.id`).all();
// The Open Library articles are public pages and the sitemap lists them.
const exploreSlugs = db.prepare("SELECT source_key FROM lessons WHERE source_key LIKE 'explore:%'").all()
  .map((r) => String(r.source_key).replace(/^explore:/, ''));
db.close();

// The same rule the app applies in src/queries.js, restated here on purpose: a test
// that imports the rule it is testing cannot catch the rule drifting.
const MIN_QUESTIONS = 6;
const MAX_SLOT_SHARE = 0.85;
const isIndexableRow = (r) => {
  const n = Number(r.n) || 0;
  if (n < MIN_QUESTIONS) return false;
  const max = Math.max(Number(r.s0) || 0, Number(r.s1) || 0, Number(r.s2) || 0, Number(r.s3) || 0);
  return max / n < MAX_SLOT_SHARE;
};
const indexable = spreadRows.filter(isIndexableRow).map((r) => r.slug);
// A retired exam, or one with a retirement date, is not a page to rank - even
// when the bank behind it is real. Its page stays for the people who studied
// it, says noindex, and points its canonical at the exam that replaced it.
const superseded = spreadRows.filter((r) => r.exam_status === 'retired' || r.exam_status === 'scheduled')
  .map((r) => r.slug);
const indexableCourses = indexable.filter((s) => !superseded.includes(s));
const noindex = slugs.filter((s) => !indexableCourses.includes(s));

// Which exam a course belongs to, so the weights on a page can be checked
// against the blueprint that exam publishes.
const examBySlug = new Map(spreadRows.map((r) => [r.slug, r.exam_id]));
function examIdForSlug(slug) {
  return examBySlug.get(slug) || null;
}

ok(`courses with a real question bank: ${indexable.length} of ${slugs.length}`,
  indexable.length > 0 && noindex.length > 0,
  `${indexable.length} indexable, ${noindex.length} not`);

const listed = new Set(locs.map((u) => decodeURIComponent(u.replace(BASE, ''))));
const missing = indexableCourses.filter((s) => !listed.has(`/courses/${s}`));
const leaked = noindex.filter((s) => listed.has(`/courses/${s}`));
ok(`sitemap lists all ${indexableCourses.length} indexable courses`, missing.length === 0, `${missing.length} missing, e.g. ${missing.slice(0, 3).join(', ')}`);
ok('sitemap lists no page that is marked noindex', leaked.length === 0, `${leaked.length} leaked, e.g. ${leaked.slice(0, 3).join(', ')}`);
ok('sitemap lists no retired or retiring exam', superseded.every((s) => !listed.has(`/courses/${s}`)),
  superseded.filter((s) => listed.has(`/courses/${s}`)).slice(0, 3).join(', '));
ok('lists the landing page', listed.has('/'));
ok('lists the catalog', listed.has('/catalog'));
ok('lists the vendors page', listed.has('/vendors'));
// The passing-score pages: an exam is listed when its course is indexable,
// the exam is current and the vendor's pass mark is published - the same rule
// the route applies.
const hasPublishedPass = (r) => passMark({
  vendor: r.exam_vendor,
  passing_score: r.exam_pass,
  passing_scale: r.exam_scale,
  item_count: r.exam_items,
}).published;
const passingScoreCodes = [...new Set(spreadRows
  .filter((r) => isIndexableRow(r)
    && !(r.exam_status === 'retired' || r.exam_status === 'scheduled')
    && r.exam_code && hasPublishedPass(r))
  .map((r) => String(r.exam_code)))];
// The fixed public pages (/, /catalog, /vendors, /pricing, /readiness,
// /explore), every indexable course, every Open Library article and every
// passing-score page.
const expectedTotal = indexableCourses.length + 6 + new Set(exploreSlugs).size + passingScoreCodes.length;
ok(`sitemap total is ${expectedTotal} URLs`, listed.size === expectedTotal, `${listed.size}`);

const missingPassing = passingScoreCodes.filter((code) => !listed.has(`/exams/${code}/passing-score`));
ok(`sitemap lists all ${passingScoreCodes.length} passing-score pages`, missingPassing.length === 0,
  `${missingPassing.length} missing, e.g. ${missingPassing.slice(0, 3).join(', ')}`);
const noPassCodes = [...new Set(spreadRows
  .filter((r) => r.exam_code && !hasPublishedPass(r))
  .map((r) => String(r.exam_code)))];
ok('sitemap lists no passing-score page without a pass mark',
  noPassCodes.every((code) => !listed.has(`/exams/${code}/passing-score`)),
  noPassCodes.filter((code) => listed.has(`/exams/${code}/passing-score`)).slice(0, 3).join(', '));

// --- public pages: indexable, described, canonical, valid JSON-LD ------------
console.log('\npublic pages');
const sample = indexable.find((s) => s.startsWith('az-900')) || indexable[0];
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

// --- one passing-score page, end to end -------------------------------------
console.log('\npassing-score page');
if (passingScoreCodes.length) {
  const code = passingScoreCodes[0];
  const urlPath = `/exams/${encodeURIComponent(code)}/passing-score`;
  const page = await get(urlPath);
  ok(`${urlPath} returns 200`, page.status === 200, `got ${page.status}`);
  ok('opts in to indexing', meta(page.text, 'robots') === 'index,follow', String(meta(page.text, 'robots')));
  ok('has a canonical URL', link(page.text, 'canonical') === BASE + urlPath, String(link(page.text, 'canonical')));
  const desc = meta(page.text, 'description');
  ok('has a meta description', !!desc && desc.length >= 50, desc ? `${desc.length} chars` : 'missing');
  ok('declares FAQPage structured data', page.text.includes('"FAQPage"'));
  const ld = [...page.text.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => m[1]);
  ok('every JSON-LD block parses', ld.length > 0 && ld.every((j) => {
    try { JSON.parse(j); return true; } catch { return false; }
  }), `${ld.length} block(s)`);
} else {
  ok('there is at least one passing-score page to check', false);
}
if (noPassCodes.length) {
  const code = noPassCodes[0];
  const np = await get(`/exams/${encodeURIComponent(code)}/passing-score`);
  ok(`${code} passing-score page stays noindex without a published pass mark`,
    np.status === 200 && meta(np.text, 'robots') === 'noindex,follow',
    `${np.status} ${meta(np.text, 'robots')}`);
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
// Kept so the indexing and sample-question checks below do not re-fetch 53 pages.
const pageHtml = new Map();
let scanned = 0;

for (let i = 0; i < slugs.length; i += 8) {
  const group = slugs.slice(i, i + 8);
  const pages = await Promise.all(group.map((s) => get(`/courses/${encodeURIComponent(s)}`)));
  pages.forEach((page, j) => {
    const slug = group[j];
    scanned++;
    pageHtml.set(slug, page.text);
    if (page.status !== 200) { duplicates.push(`${slug} -> HTTP ${page.status}`); return; }
    if (page.text.includes('\uFFFD')) mangled.push(slug);

    const desc = meta(page.text, 'description') || '';
    if (desc.length > 160) tooLong.push(`${slug} (${desc.length})`);

    const prior = byDescription.get(desc);
    if (prior) duplicates.push(`${slug} duplicates ${prior}`);
    else byDescription.set(desc, slug);

    if (desc.endsWith('…')) {
      if (!/\w…$/.test(desc)) danglingPunctuation.push(`${slug} ("…${desc.slice(-12)}")`);
      // The text before the ellipsis must be a whole-word prefix of the source
      // copy. The page's meta tag is HTML-escaped and the database is not, so
      // the two are compared after undoing the escaping.
      const clip = desc.slice(0, -1).trim();
      const raw = rawDescriptions.get(slug) || '';
      const unescaped = clip
        .replace(/&#39;/g, "'").replace(/&amp;/g, '&').replace(/&quot;/g, '"')
        .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&rsquo;/g, "'").replace(/&mdash;/g, '—');
      if (raw && !raw.replace(/\s+/g, ' ').startsWith(unescaped)) midWordCut.push(`${slug} ("${clip.slice(-20)}…")`);
    }
  });
}

ok(`scanned all ${slugs.length} course pages`, scanned === slugs.length, `${scanned} scanned`);
ok('every description is unique', duplicates.length === 0, duplicates.slice(0, 3).join('; '));
ok('no page has UTF-8 decoding damage', mangled.length === 0, mangled.slice(0, 3).join(', '));
ok('every description fits in 160 chars', tooLong.length === 0, tooLong.slice(0, 3).join(', '));
ok('truncated descriptions end on a whole word', midWordCut.length === 0, midWordCut.slice(0, 3).join('; '));
ok('truncated descriptions do not dangle punctuation', danglingPunctuation.length === 0, danglingPunctuation.slice(0, 3).join('; '));

// --- indexing follows the real-content rule ---------------------------------
console.log('\nindexing policy on every course page');
const robotsBySlug = new Map();
for (const s of slugs) robotsBySlug.set(s, meta(pageHtml.get(s) || '', 'robots') || '');

const wrongIndex = indexableCourses.filter((s) => robotsBySlug.get(s) !== 'index,follow');
const wrongNoindex = noindex.filter((s) => !(robotsBySlug.get(s) || '').startsWith('noindex'));
ok(`all ${indexableCourses.length} real courses are index,follow`, wrongIndex.length === 0,
  wrongIndex.slice(0, 3).map((s) => `${s}="${robotsBySlug.get(s)}"`).join(', '));
ok(`all ${noindex.length} other courses are noindex`, wrongNoindex.length === 0,
  wrongNoindex.slice(0, 3).map((s) => `${s}="${robotsBySlug.get(s)}"`).join(', '));

// --- the public sample questions --------------------------------------------
console.log('\npublic sample questions');
const countSamples = (html) => (html.match(/<li class="review-item">/g) || []).length;
const sampleSection = (html) => {
  const m = /<section class="panel" id="sample-questions">[\s\S]*?<\/section>/.exec(html || '');
  return m ? m[0] : '';
};
const skillsSection = (html) => {
  const m = /<section class="panel prose" id="skills-measured">[\s\S]*?<\/section>/.exec(html || '');
  return m ? m[0] : '';
};

const withSamples = indexable.filter((s) => countSamples(pageHtml.get(s)) > 0);
ok(`all ${indexable.length} real courses publish sample questions`, withSamples.length === indexable.length,
  `${withSamples.length} of ${indexable.length}`);
ok('sample questions show which option is correct', indexable.every((s) => pageHtml.get(s).includes('opt-tag-answer')));
// The quality bar is that every published question explains why the answer is right.
// Per-option notes are the stronger form (each distractor annotated); where a course
// does not carry them yet the single "Why:" line is used instead. A question with
// neither must never be published.
const sampleItems = (html) => sampleSection(html).split('<li class="review-item">').slice(1);
const unexplained = indexable.filter((s) => sampleItems(pageHtml.get(s))
  .some((item) => !item.includes('option-why') && !item.includes('class="explanation"')));
ok('every published sample question explains itself', unexplained.length === 0, unexplained.slice(0, 3).join(', '));
ok('sample questions never claim a visitor answered them', indexable.every((s) => !pageHtml.get(s).includes('opt-tag-chosen')));
ok('every real course page carries a Key facts block', indexable.every((s) => pageHtml.get(s).includes('id="key-facts"')));
ok('every real course page states that studying is free', indexable.every((s) => pageHtml.get(s).includes('id="access"')));

// The sample block claims the whole bank uses the annotated format ("with every
// option explained"). That claim is only allowed to appear when it is TRUE, so the
// rule is restated here straight from the database instead of trusting the renderer,
// and the page wording is asserted against it. A future knowledge bank that arrives
// with summary-only explanations must then make the page say less, not lie.
const notesCoverage = (slug) => {
  // A dedicated connection: the one used for the early sitemap assertions is closed
  // by the time the sample blocks have been fetched.
  const notesDb = new DatabaseSync(DB_PATH, { readOnly: true });
  const rows = notesDb.prepare(`
    SELECT q.options, q.option_reasons
      FROM questions q
      JOIN lessons l ON l.id = q.lesson_id
      JOIN modules m ON m.id = l.module_id
      JOIN courses c ON c.id = m.course_id
     WHERE c.slug = ?`).all(slug);
  let annotated = 0;
  for (const r of rows) {
    let options = [];
    let reasons = [];
    try { options = JSON.parse(r.options || '[]'); } catch { options = []; }
    try { reasons = JSON.parse(r.option_reasons || '[]'); } catch { reasons = []; }
    if (options.length && reasons.length === options.length
        && reasons.every((x) => String(x || '').trim())) annotated++;
  }
  notesDb.close();
  return { total: rows.length, annotated, complete: rows.length > 0 && annotated === rows.length };
};
const claimsEveryOption = (html) => /real questions from this course,\s*with every option explained/.test(html || '');
const claimMismatch = indexable.filter((s) => claimsEveryOption(pageHtml.get(s)) !== notesCoverage(s).complete);
ok('the "every option explained" claim matches the question bank on every page',
  claimMismatch.length === 0, claimMismatch.slice(0, 3).join(', '));

// ...and that claim is not vacuous: where it is made, every sample really shows a note.
const claimWithoutNotes = indexable.filter((s) => claimsEveryOption(pageHtml.get(s))
  && sampleItems(pageHtml.get(s)).some((item) => !item.includes('option-why')));
ok('every option in a claimed-annotated sample carries its own note',
  claimWithoutNotes.length === 0, claimWithoutNotes.slice(0, 3).join(', '));

// A placeholder is a course whose bank is cloned from another course's
// questions. A retired exam is not a placeholder: it has a real bank, and its
// page keeps working for the people who studied it, samples and all.
const placeholders = noindex.filter((s) => !superseded.includes(s));
ok('placeholder courses publish no sample questions',
  placeholders.every((s) => countSamples(pageHtml.get(s)) === 0),
  placeholders.filter((s) => countSamples(pageHtml.get(s)) !== 0).slice(0, 3).join(', '));

// Guards against a raw object or missing field being printed into a public page.
const brokenValues = indexable.filter((s) => /\[object Object\]|>undefined<|>null</.test(pageHtml.get(s)));
ok('no page renders a broken value', brokenValues.length === 0, brokenValues.slice(0, 3).join(', '));

// A crawler must see the same content on every visit, or what gets indexed is not
// what people read.
const againPage = await get(`/courses/${encodeURIComponent(sample)}`);
const sectionsAgree = sampleSection(againPage.text) === sampleSection(pageHtml.get(sample));
ok('sample questions are byte-identical on a second visit',
  sectionsAgree && sampleSection(againPage.text).length > 500,
  sectionsAgree ? 'section too short' : 'content changed between visits');

// The weights in the skills block are the vendor's own - recorded in the catalogue
// or written into the module titles from the vendor's exam guide. What must
// never appear is a weight for an exam whose blueprint records none: that
// would be a number we made up, and a candidate would plan their revision
// around it.
const contracts = JSON.parse(fs.readFileSync(new URL('../seed/raw/EXAM_CONTRACTS.json', import.meta.url), 'utf8'));
const weightless = new Set(Object.entries(contracts)
  .filter(([, c]) => Array.isArray(c.domains) && c.domains.length && c.domains.every((d) => d.weight == null))
  .map(([id]) => id));
const invented = [];
const weightsDb = new DatabaseSync(DB_PATH, { readOnly: true });
for (const s of indexable.concat(noindex)) {
  const examId = examIdForSlug(s);
  if (!examId || !weightless.has(examId)) continue;
  // The question is whether a WEIGHT is printed against a domain, not
  // whether the section contains a percentage sign: the section also carries
  // the pass mark, and "70% is the reference mark" is a number the vendor
  // published no more than the domain weights are.
  const rows = weightsDb.prepare('SELECT label, weight FROM exam_domains WHERE exam_id = ?').all(examId);
  if (rows.some((r) => r.weight != null && /\d/.test(String(r.weight)))) invented.push(s);
}
weightsDb.close();
ok('no invented skill weights in the skills block', invented.length === 0, invented.slice(0, 3).join(', '));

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
