// Server-rendered HTML. One layout + small building blocks, no template engine.

import { escapeHtml } from './util.js';
import { avatarHtml, normalizeAccent, normalizeTheme } from './appearance.js';

// --- SEO head ---------------------------------------------------------------

// Serialise structured data in exactly one place. `<` is escaped so that a content
// string can never terminate the script element early.
function renderJsonLd(data) {
  if (!data) return '';
  const payload = Array.isArray(data) ? { '@context': 'https://schema.org', '@graph': data } : data;
  const json = JSON.stringify(payload).replace(/</g, '\\u003c');
  return `<script type="application/ld+json">${json}</script>`;
}

// The tags that make a page findable and shareable.
//
// Indexing is opt-in: the default is `noindex,nofollow`, and the public pages say
// so explicitly by passing `meta.robots = 'index,follow'`. Everything private in
// this app already renders behind a login, so the safe default costs nothing and
// means a page added later cannot be indexed by accident.
//
// A page with no description gets no description tag, rather than a generated or
// repeated one — duplicated meta descriptions across pages are worse than absent.
function seoHead(title, meta) {
  const siteName = 'CertForge LMS';
  const pageTitle = `${title} · ${siteName}`;
  const description = String(meta.description || '').replace(/\s+/g, ' ').trim().slice(0, 300);
  const canonical = String(meta.canonical || '').trim();
  const robots = String(meta.robots || 'noindex,nofollow').trim();
  const ogImage = String(meta.ogImage || '').trim();

  const tags = [
    `<title>${escapeHtml(pageTitle)}</title>`,
    description ? `<meta name="description" content="${escapeHtml(description)}">` : '',
    `<meta name="robots" content="${escapeHtml(robots)}">`,
    canonical ? `<link rel="canonical" href="${escapeHtml(canonical)}">` : '',
    `<meta property="og:type" content="website">`,
    `<meta property="og:site_name" content="${escapeHtml(siteName)}">`,
    `<meta property="og:title" content="${escapeHtml(pageTitle)}">`,
    description ? `<meta property="og:description" content="${escapeHtml(description)}">` : '',
    canonical ? `<meta property="og:url" content="${escapeHtml(canonical)}">` : '',
    ogImage ? `<meta property="og:image" content="${escapeHtml(ogImage)}">` : '',
    `<meta name="twitter:card" content="${ogImage ? 'summary_large_image' : 'summary'}">`,
    `<meta name="twitter:title" content="${escapeHtml(pageTitle)}">`,
    description ? `<meta name="twitter:description" content="${escapeHtml(description)}">` : '',
    renderJsonLd(meta.jsonLd),
  ];
  return tags.filter(Boolean).join('\n');
}

export function layout({ title, user, active = '', content, flash = '', breadcrumbs = '', meta = {} }) {
  const navLink = (href, label, key) =>
    `<a class="nav-link${active === key ? ' is-active' : ''}" href="${href}" aria-label="${escapeHtml(label)}">${escapeHtml(label)}</a>`;

  const theme = normalizeTheme(user?.theme);
  const accent = normalizeAccent(user?.accent);

  const account = user
    ? `<div class="nav-account">
         <a class="nav-account-link" href="/settings" title="Settings">
           ${avatarHtml(user)}
           <span class="nav-user">${escapeHtml(user.name || user.email)}</span>
         </a>
         <span class="role-pill role-${escapeHtml(user.role)}">${escapeHtml(user.role)}</span>
         <form method="post" action="/logout" class="inline"><button class="btn btn-ghost btn-sm" type="submit" aria-label="Sign out">Sign out</button></form>
       </div>`
    : `<div class="nav-account"><a class="btn btn-primary btn-sm" href="/login">Sign in</a></div>`;

  const sidebar = user ? `
  <aside class="sidebar" role="navigation" aria-label="Primary">
    <div class="sidebar-brand">
      <a class="brand" href="/">
        <span class="brand-mark">CF</span>
        <span class="brand-text">CertForge<span class="brand-sub">LMS</span></span>
      </a>
    </div>
    <nav class="sidebar-nav">
      ${navLink('/', 'Today', 'today')}
      ${navLink('/catalog', 'Library', 'library')}
      ${navLink('/vendors', 'Vendors', 'vendors')}
      ${navLink('/progress', 'Insights', 'insights')}
      ${navLink('/flashcards', 'Recall', 'recall')}
      ${navLink('/exam', 'Exam Sim', 'examsim')}
      ${navLink('/settings', 'Settings', 'settings')}
      ${user.role === 'admin' ? navLink('/admin', 'Console', 'admin') : ''}
      ${user.role === 'admin' ? navLink('/admin/security', 'Security log', 'security') : ''}
    </nav>
    <div class="sidebar-user">
      <a class="nav-account-link" href="/settings" title="Settings">
        ${avatarHtml(user)}
        <span class="nav-user">${escapeHtml(user.name || user.email)}</span>
      </a>
      <span class="role-pill role-${escapeHtml(user.role)}">${escapeHtml(user.role)}</span>
      <form method="post" action="/logout" class="inline"><button class="btn btn-ghost btn-sm" type="submit" aria-label="Sign out">Sign out</button></form>
    </div>
  </aside>` : '';

  const bottomNav = user ? `
  <nav class="bottom-nav" role="navigation" aria-label="Mobile">
    <a class="bottom-nav-item${active === 'today' ? ' is-active' : ''}" href="/" aria-label="Home">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 12l9-9 9 9M5 10v10a1 1 0 001 1h3a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1h3a1 1 0 001-1V10"/></svg>
      Home
    </a>
    <a class="bottom-nav-item${active === 'examsim' ? ' is-active' : ''}" href="/exam" aria-label="Practice">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 11l3 3L22 4M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"/></svg>
      Practice
    </a>
    <a class="bottom-nav-item${active === 'library' ? ' is-active' : ''}" href="/catalog" aria-label="Study">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 016.5 17H20M4 19.5A2.5 2.5 0 006.5 22H20V2H6.5A2.5 2.5 0 004 4.5v15z"/></svg>
      Study
    </a>
    <a class="bottom-nav-item${active === 'insights' ? ' is-active' : ''}" href="/progress" aria-label="Progress">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 20V10M12 20V4M6 20v-6"/></svg>
      Progress
    </a>
    <a class="bottom-nav-item${active === 'settings' ? ' is-active' : ''}" href="/settings" aria-label="More">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 01-2.83 2.83l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/></svg>
      More
    </a>
  </nav>` : '';

  return `<!DOCTYPE html>
<html lang="en" data-theme="${escapeHtml(theme)}" data-accent="${escapeHtml(accent)}" data-theme-source="${user && user.theme ? 'user' : 'default'}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="csrf-token" content="{{csrf}}">
${seoHead(title, meta)}
<link rel="stylesheet" href="/assets/styles.css">
<link rel="manifest" href="/assets/manifest.json">
<meta name="theme-color" content="#00ddff">
<link rel="icon" href="/assets/icon-192.png" type="image/png">
<link rel="apple-touch-icon" href="/assets/icon-192.png">
</head>
<body>
<a href="#main-content" class="skip-link">Skip to main content</a>
<div class="app-shell">
  ${sidebar}
  <div class="app-main">
    <header class="topbar">
      <a class="brand" href="/" aria-label="CertForge LMS home">
        <span class="brand-mark">CF</span>
        <span class="brand-text">CertForge<span class="brand-sub">LMS</span></span>
      </a>
      ${breadcrumbs}
      ${account}
    </header>
    ${flash}
    <main id="main-content" class="page" role="main">
${content}
    </main>
    <footer class="site-footer" role="contentinfo">
      <span>CertForge LMS — self-hosted, SQLite-backed.</span>
      <span>Content seeded from the original Microsoft certification sprint plan.</span>
    </footer>
  </div>
</div>
${bottomNav}
<div aria-live="polite" aria-atomic="true" class="sr-only" id="ariaLiveRegion"></div>
</body>
</html>`;
}

export function breadcrumb(items) {
  if (!items || !items.length) return '';
  const parts = items.map((it, i) => {
    const isLast = i === items.length - 1;
    const sep = i > 0 ? '<span class="crumb-sep">/</span>' : '';
    if (isLast || !it.href) return `${sep}<span class="crumb-current">${escapeHtml(it.label)}</span>`;
    return `${sep}<a href="${escapeHtml(it.href)}">${escapeHtml(it.label)}</a>`;
  }).join('');
  return `<nav class="breadcrumb" aria-label="Breadcrumb">${parts}</nav>`;
}

export function flashBlock(ok, err) {
  let html = '';
  if (ok) html += `<div class="flash flash-ok">${escapeHtml(ok)}</div>`;
  if (err) html += `<div class="flash flash-err">${escapeHtml(err)}</div>`;
  return html;
}

export function pageHeader(title, subtitle = '', actions = '') {
  return `<div class="page-head">
    <div>
      <h1>${escapeHtml(title)}</h1>
      ${subtitle ? `<p class="muted">${escapeHtml(subtitle)}</p>` : ''}
    </div>
    ${actions ? `<div class="page-actions">${actions}</div>` : ''}
  </div>`;
}

export function progressBar(pct, label = '') {
  const value = Math.max(0, Math.min(100, Math.round(pct)));
  return `<div class="progress" role="progressbar" aria-valuenow="${value}" aria-valuemin="0" aria-valuemax="100">
    <div class="progress-fill" style="width:${value}%"></div>
  </div>${label ? `<span class="progress-label">${escapeHtml(label)}</span>` : ''}`;
}

export function statCard(value, label, hint = '') {
  return `<div class="stat">
    <div class="stat-value">${escapeHtml(value)}</div>
    <div class="stat-label">${escapeHtml(label)}</div>
    ${hint ? `<div class="stat-hint">${escapeHtml(hint)}</div>` : ''}
  </div>`;
}

export function badge(text, kind = 'neutral') {
  return `<span class="badge badge-${escapeHtml(kind)}">${escapeHtml(text)}</span>`;
}

// The answer list for one graded question - shared by the lesson quiz review and
// the exam simulator review.
//
// When the content carries per-option reasoning ("optionReasons", one entry per
// option, aligned with "options") every option gets its own note. That is the
// whole point: a learner should see why each wrong option is wrong, not only why
// the right one is right. Without that data it falls back to the single stored
// "explanation", exactly as it behaved before.
export function reviewOptions(answer) {
  const options = Array.isArray(answer.options) ? answer.options : [];
  const reasons = Array.isArray(answer.optionReasons) && answer.optionReasons.length === options.length
    ? answer.optionReasons
    : null;

  const items = options.map((opt, i) => {
    const classes = [
      i === answer.correct ? 'is-answer' : '',
      i === answer.chosen && i !== answer.correct ? 'is-chosen' : '',
    ].filter(Boolean).join(' ');
    const tag = i === answer.correct
      ? '<span class="opt-tag opt-tag-answer">correct answer</span>'
      : (i === answer.chosen ? '<span class="opt-tag opt-tag-chosen">your answer</span>' : '');
    const why = reasons && reasons[i] ? `<div class="option-why">${escapeHtml(reasons[i])}</div>` : '';
    return `<li class="${classes}"><span class="option-key">${String.fromCharCode(65 + i)}</span> `
      + `${escapeHtml(opt)}${tag}${why}</li>`;
  }).join('\n');

  // The stored one-line explanation is shown whenever it is not merely a repeat of
  // the correct option's own note. Content that carries both keeps its summary;
  // content where the two are the same sentence avoids printing it twice.
  const summary = String(answer.explanation || '').trim();
  const correctNote = reasons ? String(reasons[answer.correct] ?? '').trim() : '';
  const fallback = summary && summary !== correctNote
    ? `<div class="explanation"><strong>Why:</strong> ${escapeHtml(summary)}</div>`
    : '';

  return `<ul class="review-options">\n${items}\n</ul>${fallback}`;
}

const STATUS_KINDS = { active: 'ok', pending: 'warn', suspended: 'bad' };

export function statusBadge(status) {
  return badge(status, STATUS_KINDS[status] || 'neutral');
}

export function emptyState(title, body, action = '') {
  return `<div class="empty"><h3>${escapeHtml(title)}</h3><p class="muted">${escapeHtml(body)}</p>${action}</div>`;
}
