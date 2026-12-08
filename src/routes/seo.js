// SEO surface: robots.txt, sitemap.xml, and the helpers that build per-page meta.
//
// Two rules govern this file, and both are deliberate:
//
//   1. Search engines are welcome; AI *training* crawlers are refused.
//      Google-Extended controls Gemini training and grounding, NOT Google Search
//      ranking, so refusing it costs nothing in the search results. Googlebot and
//      Bingbot are never listed — blocking them would remove the site from search
//      entirely.
//
//   2. Only the public pages are indexable. Everything else in the app renders
//      behind a login, so `layout()` defaults to `noindex,nofollow` and the public
//      pages opt in explicitly through `pageMeta`.
//
// robots.txt is a request, not a lock. The crawlers above honour it; scrapers do
// not, and never will. The real protection is that the valuable content requires a
// login and is never written into the HTML for an anonymous visitor.

import { indexableCourseSlugs, indexableExamCodes } from '../queries.js';
import { all } from '../db.js';

// --- base URL ---------------------------------------------------------------

// Prefer the configured public URL (set LMS_PUBLIC_URL before hosting). Behind a
// tunnel or proxy this must be set, because the Host header is the internal name.
export function baseUrl(req) {
  const configured = String(process.env.LMS_PUBLIC_URL || '').trim().replace(/\/+$/, '');
  if (configured) return configured;

  const host = String(req.headers.host || '').trim() || `127.0.0.1:${process.env.PORT || 3000}`;
  let proto = 'http';
  if (String(process.env.LMS_TRUST_PROXY || '') === '1') {
    const forwarded = String(req.headers['x-forwarded-proto'] || '').split(',')[0].trim();
    if (forwarded === 'https' || forwarded === 'http') proto = forwarded;
  }
  return `${proto}://${host}`;
}

// --- per-page meta ----------------------------------------------------------

// Build the `meta` object `layout()` expects. Callers pass what they know and the
// rest is filled in from the request, so canonical URLs are always absolute.
export function pageMeta(req, {
  description = '',
  path = '/',
  robots = 'index,follow',
  ogImage = '',
  jsonLd = null,
  canonical = '',
} = {}) {
  const base = baseUrl(req);
  return {
    description,
    // A canonical may point somewhere else: a retired exam's page points at
    // the exam that replaced it, so the search engine has one page to rank
    // for that credential rather than two that compete.
    canonical: canonical || `${base}${path}`,
    robots,
    ogImage: ogImage || `${base}/assets/icon-512.png`,
    jsonLd,
  };
}

// --- structured data helpers ------------------------------------------------

// Course markup for a public exam page. Only fields we actually hold are emitted:
// schema.org validators reject a property whose value is undefined or empty, so
// each optional one is dropped rather than sent blank.
export function courseJsonLd(req, course) {
  const base = baseUrl(req);
  const url = `${base}/courses/${encodeURIComponent(course.slug)}`;

  const instance = { '@type': 'CourseInstance', courseMode: 'online' };
  if (course.workload_hours) instance.courseWorkload = `PT${Number(course.workload_hours)}H`;

  const node = {
    '@type': 'Course',
    name: course.title,
    url,
    provider: { '@type': 'Organization', name: 'CertForge LMS', url: base },
    hasCourseInstance: instance,
  };
  const description = String(course.exam_description || course.description || course.summary || '').trim();
  if (description) node.description = description;
  if (course.exam_code) node.courseCode = String(course.exam_code);
  node.educationalCredentialAwarded = {
    '@type': 'EducationalOccupationalCredential',
    name: course.title,
    credentialCategory: 'certification',
    validIn: { '@type': 'AdministrativeArea', name: 'Worldwide' },
  };
  node.audience = {
    '@type': 'EducationalAudience',
    educationalRole: 'student',
  };

  return node;
}

export function breadcrumbJsonLd(req, course) {
  const base = baseUrl(req);
  return {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${base}/` },
      { '@type': 'ListItem', position: 2, name: 'Catalog', item: `${base}/catalog` },
      { '@type': 'ListItem', position: 3, name: course.title, item: `${base}/courses/${encodeURIComponent(course.slug)}` },
    ],
  };
}

// Meta description for a public exam page.
//
// Unique per exam, because the exam's own description is used rather than anything
// assembled from the page title — repeated descriptions across pages are worse than
// having none at all. Cut on a word boundary and never left dangling on punctuation.
export function courseDescription(course, limit = 158) {
  const raw = String(
    course.exam_description || course.description || course.summary
      || `${course.title} certification study track.`,
  ).replace(/\s+/g, ' ').trim();

  // If already fits within limit even after HTML entity escaping (&quot;, etc.), return raw
  const escaped = raw.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  if (escaped.length <= limit) return raw;

  const words = raw.split(' ');
  let accumulated = '';
  for (const word of words) {
    const candidate = accumulated ? `${accumulated} ${word}` : word;
    const candEscaped = candidate.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    if (candEscaped.length + 1 > limit) break;
    accumulated = candidate;
  }
  if (!accumulated) accumulated = raw.slice(0, Math.min(limit - 1, 100));
  return `${accumulated.replace(/[\s.,;:!?-]+$/, '')}…`;
}

// Site-wide markup, emitted once on the landing page. `SearchAction` is omitted on
// purpose: the catalog search is a client-side filter with no URL, and pointing
// Google at a query endpoint that does not exist is a correctness bug.
export function siteJsonLd(req) {
  const base = baseUrl(req);
  return [
    { '@type': 'Organization', name: 'CertForge LMS', url: base, logo: `${base}/assets/icon-512.png` },
    { '@type': 'WebSite', name: 'CertForge LMS', url: base },
  ];
}

// --- robots.txt -------------------------------------------------------------

// Two kinds of AI crawler, and the difference matters.
//
// TRAINING crawlers collect the web to build a training set. Their content
// ends up in a model that can answer anything and be paid for by somebody
// else. Refusing them costs us nothing we want: the question banks are the
// product, and a copy of them inside somebody else's model is a copy we did
// not sell.
//
// ANSWER crawlers fetch a page when a person asks a question, so that the
// answer can cite it. They are the way a candidate asking "what is on the
// CISSP exam" finds us. They do not train anything, and the pages they fetch
// are the public ones we want found: the exam pages, the domain outlines, the
// pricing. Refusing them would make us invisible in exactly the place people
// now look for an answer, for no protection we need - the question banks are
// behind a sign-in and are never written into the HTML for an anonymous
// visitor.
//
// So: training crawlers refused, answer crawlers allowed through the
// `User-agent: *` rule below. Refusing Google-Extended does not affect
// Google Search ranking.
const AI_TRAINING_CRAWLERS = [
  'GPTBot',            // OpenAI - training
  'ClaudeBot',         // Anthropic - training
  'anthropic-ai',      // Anthropic - training
  'Google-Extended',   // Google - Gemini training and grounding
  'Applebot-Extended', // Apple - training
  'CCBot',             // Common Crawl - the training set for many
  'Bytespider', 'Amazonbot', 'FacebookBot', 'meta-externalagent',
  'Diffbot', 'ImagesiftBot', 'Omgilibot', 'YouBot', 'TimpiBot', 'PetalBot',
];

// Listed here so the choice is visible rather than implied. These are
// deliberately NOT given a Disallow group, which is what allows them.
const AI_ANSWER_CRAWLERS = [
  'OAI-SearchBot',     // ChatGPT's search index
  'ChatGPT-User',      // ChatGPT fetching a page a person asked about
  'Claude-SearchBot',  // Claude's search index
  'Claude-User',       // Claude fetching a page a person asked about
  'PerplexityBot',     // Perplexity's index
  'Perplexity-User',   // Perplexity fetching a page a person asked about
];

// Paths that hold learner data or gated content. None of these can ever appear in a
// search result, so crawling them is pure waste.
// NOTE: robots.txt matches by prefix, so never add a bare `/courses` here — it would
// also hide every public exam page, which is the whole point of the sitemap.
const PRIVATE_PATHS = [
  '/admin', '/account/', '/settings', '/onboarding', '/logout',
  '/progress', '/flashcards', '/lessons/', '/practice/', '/exam', '/quiz/',
  '/tasks/', '/activity', '/readiness', '/mock/', '/certificate/', '/pricing/orders',
  '/login', '/register', '/pending', '/forgot-password', '/reset-password', '/verify',
];

function robotsTxt(base) {
  const lines = [
    '# CertForge LMS',
    '#',
    '# Search engines: welcome. AI answer crawlers: welcome. AI training crawlers: refused.',
    '# Refusing Google-Extended does not affect Google Search ranking.',
    '#',
    '# The answer crawlers below fetch a page when somebody asks a question, so that the',
    '# answer can cite it. They are allowed on purpose - that is how a candidate finds',
    '# us when they ask an assistant which exam to take.',
    '#',
    '# The training crawlers collect the web to build a model. Those are refused: the',
    '# question banks are the product, and they are behind a sign-in either way.',
    '',
    'User-agent: *',
    'Allow: /',
    // robots.txt matches by prefix, so the private `/exam` rule below would
    // also hide the public `/exams/<code>/passing-score` pages. The longer
    // Allow wins for Google; putting it first wins for crawlers that take the
    // first match.
    'Allow: /exams',
  ];
  for (const p of PRIVATE_PATHS) lines.push(`Disallow: ${p}`);

  for (const bot of AI_TRAINING_CRAWLERS) lines.push('', `User-agent: ${bot}`, 'Disallow: /');

  lines.push('', '# Answer crawlers: allowed (no Disallow group for these).');
  for (const bot of AI_ANSWER_CRAWLERS) lines.push(`# User-agent: ${bot}`);
  lines.push('', `Sitemap: ${base}/sitemap.xml`, '');
  return lines.join('\n');
}

// --- sitemap.xml ------------------------------------------------------------

function xmlEscape(value) {
  return String(value).replace(/[&<>'"]/g, (ch) => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&apos;', '"': '&quot;' }[ch]
  ));
}

function sitemapXml(base) {
  // The pricing page is indexable: it is the page a search for "certification
  // exam prep price" has to land on. The readiness page is indexable too: it
  // explains what the verdict is and which exams can be mocked. The practice
  // page is not - it is behind a sign-in and lists nothing a crawler can use.
  const urls = [`${base}/`, `${base}/catalog`, `${base}/vendors`, `${base}/pricing`, `${base}/readiness`, `${base}/explore`];

  // Only pages we actually allow to be indexed. Listing a `noindex` URL in the
  // sitemap is a contradiction, and Search Console reports it as an error.
  let slugs = [];
  try {
    slugs = indexableCourseSlugs();
  } catch {
    // An unseeded or locked database must not turn a crawler request into a 500.
    slugs = [];
  }
  for (const slug of slugs) urls.push(`${base}/courses/${encodeURIComponent(slug)}`);

  // The passing-score pages, under the same rule: only the ones the page
  // itself marks indexable (an indexable course and a published pass mark).
  try {
    for (const code of indexableExamCodes()) urls.push(`${base}/exams/${encodeURIComponent(code)}/passing-score`);
  } catch {
    // A locked database must not break the sitemap.
  }

  // The Open Library articles are public publications and must be discoverable.
  try {
    const articles = all("SELECT source_key FROM lessons WHERE source_key LIKE 'explore:%'").map((r) => String(r.source_key).replace(/^explore:/, ''));
    // One URL per article: a sitemap that repeats a URL says nothing extra and
    // makes the file harder to check.
    for (const slug of new Set(articles)) urls.push(`${base}/explore/${encodeURIComponent(slug)}`);
  } catch {
    // A locked database must not break the sitemap either.
  }

  // Deliberately no <changefreq>, <priority> or <lastmod>. Google ignores the first
  // two, and a <lastmod> that is not genuinely accurate is worse than omitting it.
  const body = urls.map((u) => `  <url><loc>${xmlEscape(u)}</loc></url>`).join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${body}
</urlset>
`;
}

// --- registration -----------------------------------------------------------

function sendText(res, body, type) {
  res.writeHead(200, {
    'content-type': type,
    'content-length': Buffer.byteLength(body),
    'cache-control': 'public, max-age=3600',
    'x-content-type-options': 'nosniff',
  });
  res.end(body);
}

export function registerSeoRoutes(router) {
  router.get('/robots.txt', (req, res) => {
    sendText(res, robotsTxt(baseUrl(req)), 'text/plain; charset=utf-8');
  });

  router.get('/sitemap.xml', (req, res) => {
    sendText(res, sitemapXml(baseUrl(req)), 'application/xml; charset=utf-8');
  });
}
