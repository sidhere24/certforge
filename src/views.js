// Server-rendered HTML. One layout + small building blocks, no template engine.

import { escapeHtml } from './util.js';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { avatarHtml, normalizeAccent, normalizeDensity, normalizeDesign, normalizeFont, resolveTheme, themeColor } from './appearance.js';

// --- icons ------------------------------------------------------------------
// Inline lucide-style paths, no icon font and no CDN. One stroke weight (1.7)
// so the rail reads as one set.
const ICON = {
  today: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  library: '<path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>',
  vendors: '<path d="M3 21h18"/><path d="M5 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16"/><path d="M15 9h4a2 2 0 0 1 2 2v10"/><path d="M9 7h2M9 11h2M9 15h2"/>',
  recall: '<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m6.08 10.5-3.5 1.6a1 1 0 0 0 0 1.81l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9a1 1 0 0 0 0-1.83l-3.5-1.59"/><path d="m6.08 15.5-3.5 1.6a1 1 0 0 0 0 1.81l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9a1 1 0 0 0 0-1.83l-3.5-1.59"/>',
  exam: '<path d="M10 2h4"/><path d="M12 14l3-3"/><circle cx="12" cy="14" r="8"/>',
  insights: '<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="M7 16v-5M12 16V8M17 16v-3"/>',
  settings: '<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',
  console: '<path d="M10 5H3M21 5h-7M10 19H3M21 19h-7"/><circle cx="12" cy="5" r="2"/><circle cx="12" cy="19" r="2"/><path d="M14 12H3M21 12h-3"/><circle cx="17" cy="12" r="2"/>',
  security: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>',
  cap: '<path d="M22 10 12 5 2 10l10 5 10-5Z"/><path d="M6 12v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4.5 21c1.4-3.6 4.2-5.5 7.5-5.5s6.1 1.9 7.5 5.5"/>',
  book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z"/>',
  tag: '<path d="M12.6 2.6a2 2 0 0 0-1.4-.6H5a2 2 0 0 0-2 2v6.2a2 2 0 0 0 .6 1.4l8.5 8.5a2 2 0 0 0 2.8 0l6.2-6.2a2 2 0 0 0 0-2.8Z"/><circle cx="7.5" cy="7.5" r="1.2"/>',
  gift: '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13M5 12v9h14v-9M7.5 8a2.5 2.5 0 0 1 0-5C10 3 12 8 12 8s2-5 4.5-5a2.5 2.5 0 0 1 0 5"/>',
  download: '<path d="M12 3v12M7 10l5 5 5-5"/><path d="M5 21h14"/>',
  mic: '<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><path d="M12 19v3"/>',
};


// The design's own stylesheet, loaded after the app's so it wins.
export function designSheet(id) {
  const d = normalizeDesign(id);
  if (d === 'studio') return '';
  return `<link rel="stylesheet" href="/assets/designs/${escapeHtml(d)}.css?v=${assetVersion()}">`;
}

// The browser scripts, in execution order. They are classic scripts sharing
// one global scope on purpose: every existing page expects the functions to be
// global, and converting to modules would change how every inline page works.
// boot.js is last and is the only file that calls anything.
export const APP_SCRIPTS = ['core', 'lesson', 'quiz', 'study', 'ui', 'boot'];

export function appScripts() {
  return APP_SCRIPTS
    .map((name) => `<script src="/assets/${name}.js?v=${assetVersion()}" defer></script>`)
    .join('\n');
}

// The version stamp for static assets. It changes whenever the file changes, so
let assetVersionCache = null;
// The version stamp on the browser scripts and /assets/styles.css.
//
// The stylesheet and the script are served with a one-year immutable cache,
// which is only safe if the version in the URL changes whenever the file
// does. The old stamp was the file's size and modification time in base 36,
// truncated to ten characters - and base 36 of a millisecond timestamp only
// changes at the last digit every 48ms, at the third-from-last digit every
// hour, and at the fourth every day. Two edits an hour apart could therefore
// produce the same version, and the browser would keep serving the old
// stylesheet for a year.
//
// It is a hash of the file's contents now, so a byte that changes changes the
// version, and a version that does not change means the file did not change.
export function assetVersion() {
  if (assetVersionCache) return assetVersionCache;
  const publicDir = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'public');
  const stamp = (name) => {
    try {
      const buf = fs.readFileSync(path.join(publicDir, name));
      return crypto.createHash('sha1').update(buf).digest('hex').slice(0, 10);
    } catch { return '0'; }
  };
  assetVersionCache = APP_SCRIPTS.map((name) => stamp(`${name}.js`)).join('') + stamp('styles.css');
  return assetVersionCache;
}

export function icon(name, size = 18) {
  return `<svg class="ic" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[name] || ''}</svg>`;
}

// --- navigation -------------------------------------------------------------
// Navigation groups, ordered so the learner only ever faces three primary
// destinations at a time (Today, Library, Insights). Everything else is tucked
// under "More" so it cannot compete for attention on every page.
// Source: Hick's Law + the UX research in RESEARCH_UI_UX_PSYCHOLOGY.md.
const NAV_GROUPS = [
  { label: '', items: [['/', 'Today', 'today', 'today']] },
  { label: 'Library', items: [
    ['/catalog', 'Course Library', 'library', 'library'],
    ['/flashcards', 'Recall', 'recall', 'recall'],
    ['/readiness', 'Readiness Mocks', 'readiness', 'cap'],
    ['/exam', 'Exam Sim', 'examsim', 'exam'],
  ] },
  { label: 'Progress', items: [['/progress', 'Insights', 'insights', 'insights']] },
  { label: 'More', items: [
    ['/vendors', 'Vendors', 'vendors', 'vendors'],
    ['/explore', 'Open Library', 'explore', 'book'],
    ['/interview', 'Interview Prep', 'interview', 'mic'],
    ['/book', 'Book the Exam', 'book', 'book'],
    ['/settings', 'Settings', 'settings', 'settings'],
    ['/referral', 'Refer a Friend', 'referral', 'gift'],
  ] },
];
const ADMIN_GROUP = { label: 'Admin', items: [['/admin', 'Console', 'admin', 'console'], ['/admin/security', 'Security log', 'security', 'security']] };

export function sidebarNav(role, active) {
  const groups = role === 'admin' ? [...NAV_GROUPS, ADMIN_GROUP] : NAV_GROUPS;
  return groups.map((g) => {
    const label = g.label ? `<div class="nav-group-label">${escapeHtml(g.label)}</div>` : '';
    const links = g.items.map(([href, text, key, ic]) =>
      `<a class="nav-item${active === key ? ' is-active' : ''}" href="${href}"${active === key ? ' aria-current="page"' : ''}>${icon(ic)}<span>${escapeHtml(text)}</span></a>`,
    ).join('\n      ');
    return `${label}\n      ${links}`;
  }).join('\n      ');
}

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

export function layout({ title, user, active = '', content, flash = '', breadcrumbs = '', meta = {}, rail = false, contentsMenu = '', bodyClass = '' }) {
  const theme = resolveTheme(user?.theme);
  const accent = normalizeAccent(user?.accent);
  // The design direction the user chose on their profile. It layers over the
  // colour controls, so the app keeps its own components and the design keeps
  // its visual language.
  const design = normalizeDesign(user?.design);
  const density = normalizeDensity(user?.density);
  const font = normalizeFont(user?.font);

  const account = user
    ? `<div class="nav-account" id="userNavAccount">
         <a class="nav-account-link" href="/settings" title="Settings & Profile Avatar">
           ${avatarHtml(user)}
           <span class="nav-user">${escapeHtml(user.name || user.email)}</span>
         </a>
         <span class="role-pill role-${escapeHtml(user.role)}">${escapeHtml(user.role)}</span>
         <button type="button" class="nav-user-dropdown-btn" id="navUserMenuTrigger" aria-label="Open user profile menu" aria-expanded="false" title="Profile Menu">
           <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
         </button>
         <form method="post" action="/logout" class="inline"><button class="btn btn-ghost btn-sm nav-signout" type="submit" aria-label="Sign out">Sign out</button></form>
         
         <div class="user-flyout-menu hidden" id="userFlyoutMenu" role="menu" aria-label="Profile quick menu">
           <div class="flyout-header">
             <div class="flyout-avatar-wrap">
               ${avatarHtml(user, { size: 'avatar-lg' })}
             </div>
             <div class="flyout-info">
               <span class="flyout-name">${escapeHtml(user.name || 'Learner')}</span>
               <span class="flyout-email muted small">${escapeHtml(user.email)}</span>
               <span class="role-pill role-${escapeHtml(user.role)}">${escapeHtml(user.role)}</span>
             </div>
           </div>
           <div class="flyout-divider"></div>
           <div class="flyout-links">
              <a href="/explore" class="flyout-item">
                <span class="flyout-icon">${icon('book', 18)}</span>
                <div class="flyout-text">
                  <strong>The Open Library</strong>
                  <small class="muted">Learn anything, free</small>
                </div>
              </a>
             <a href="/settings#avatars" class="flyout-item">
               <span class="flyout-icon">${icon('user', 18)}</span>
               <div class="flyout-text">
                 <strong>Avatar & Profile Studio</strong>
                 <small class="muted">Customize your avatar archetype</small>
               </div>
             </a>
             <a href="/settings" class="flyout-item">
               <span class="flyout-icon">${icon('settings', 18)}</span>
               <div class="flyout-text">
                 <strong>Workspace Settings</strong>
                 <small class="muted">Theme, accent & study plan</small>
               </div>
             </a>
             <a href="/referral" class="flyout-item">
               <span class="flyout-icon">${icon('gift', 18)}</span>
               <div class="flyout-text">
                 <strong>Refer a Colleague</strong>
                 <small class="muted">Earn mock credits</small>
               </div>
             </a>
             ${user.role === 'admin' ? `
             <a href="/admin/security" class="flyout-item">
               <span class="flyout-icon">${icon('security', 18)}</span>
               <div class="flyout-text">
                 <strong>Security Log</strong>
                 <small class="muted">Audit trail & sign-in events</small>
               </div>
             </a>` : ''}
           </div>
           <div class="flyout-divider"></div>
           <div class="flyout-footer">
             <form method="post" action="/logout" style="margin:0;width:100%;">
               <button class="btn btn-ghost btn-block btn-sm" type="submit">Sign out</button>
             </form>
           </div>
         </div>
       </div>`
    // A visitor who is not signed in has no other way to find the price of
    // anything, so the price is one click away from every page.
    : `<div class="nav-account">
         <a class="nav-account-link" href="/pricing">Pricing</a>
         <a class="btn btn-primary btn-sm" href="/login">Sign in</a>
       </div>`;

  const sidebar = user ? `
  <aside class="sidebar" aria-label="Primary sidebar">
    <div class="sidebar-brand">
      <a class="brand" href="/">
        <span class="brand-mark">${icon('cap', 17)}</span>
        <span class="brand-text">CertForge <span class="brand-sub">Exam prep</span></span>
      </a>
    </div>
    <nav class="sidebar-nav">
      ${sidebarNav(user.role, active)}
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
  <nav class="bottom-nav" role="navigation" aria-label="Main">
    <a class="bottom-nav-item${active === 'today' ? ' is-active' : ''}" href="/" aria-label="Home">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 12l9-9 9 9M5 10v10a1 1 0 001 1h3a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1h3a1 1 0 001-1V10"/></svg>
      Home
    </a>
    <a class="bottom-nav-item${active === 'library' || active === 'book' ? ' is-active' : ''}" href="/catalog" aria-label="Study">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 016.5 17H20M4 19.5A2.5 2.5 0 006.5 22H20V2H6.5A2.5 2.5 0 004 4.5v15z"/></svg>
      Study
    </a>
    <a class="bottom-nav-item${active === 'recall' ? ' is-active' : ''}" href="/flashcards" aria-label="Recall">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 5.5A1.5 1.5 0 015.5 4H18a1 1 0 011 1v13a1 1 0 01-1 1H5.5A1.5 1.5 0 014 17.5v-12zM9 9l2 2 4-4"/></svg>
      Recall
    </a>
    <a class="bottom-nav-item${active === 'readiness' ? ' is-active' : ''}" href="/readiness" aria-label="Readiness mocks">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 14l3-3"/><circle cx="12" cy="14" r="8"/><path d="M10 2h4"/></svg>
      Mock
    </a>
    <a class="bottom-nav-item${active === 'more' || active === 'settings' || active === 'insights' || active === 'referral' ? ' is-active' : ''}" href="/more" aria-label="Menu">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/></svg>
      Menu
    </a>
  </nav>` : '';

  return `<!DOCTYPE html>
<html lang="en" data-theme="${escapeHtml(theme)}" data-accent="${escapeHtml(accent)}" data-design="${escapeHtml(design)}" data-density="${escapeHtml(density)}" data-font="${escapeHtml(font)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="apple-mobile-web-app-title" content="CertForge">
<meta name="format-detection" content="telephone=no">
<meta name="csrf-token" content="{{csrf}}">
${seoHead(title, meta)}
<link rel="stylesheet" href="/assets/styles.css?v=${assetVersion()}">
${designSheet(design)}
<link rel="manifest" href="/assets/manifest.json">
<meta name="theme-color" content="${escapeHtml(themeColor(theme))}">
<link rel="icon" href="/assets/icon-192.png" type="image/png">
<link rel="apple-touch-icon" href="/assets/icon-192.png">
</head>
<body class="${[rail ? 'is-rail' : '', bodyClass].filter(Boolean).join(' ')}">
<a href="#main-content" class="skip-link">Skip to main content</a>
<div class="app-shell">
  ${sidebar}
  <div class="app-main">
    <header class="topbar">
      <a class="brand" href="/" aria-label="CertForge exam prep home">
        <span class="brand-mark">${icon('cap', 17)}</span>
        <span class="brand-text">CertForge <span class="brand-sub">Exam prep</span></span>
      </a>
      ${breadcrumbs || `<span class="topbar-title">${escapeHtml(title)}</span>`}
      ${contentsMenu}
      <!-- The visible placeholder and the shortcut are hidden at narrow
           widths. Without an explicit label the button would then be an
           unnamed icon to a screen reader, so the name is fixed here and the
           decorative text is hidden from the accessibility tree. -->
      <button type="button" class="topbar-search-btn" id="cmdPaletteBtn" aria-label="Quick search (Ctrl K)" aria-haspopup="dialog">
        <svg class="search-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
        <span class="search-placeholder" aria-hidden="true">Quick search exams, lessons...</span>
        <kbd class="topbar-kbd" aria-hidden="true">Ctrl K</kbd>
      </button>
      ${account}
    </header>
    ${flash}
    <main id="main-content" class="page" tabindex="-1">
${content}
    </main>
    <footer class="site-footer" role="contentinfo">
      <span>CertForge — exam prep built on the vendors' own published blueprints.</span>
      <span>Self-hosted, SQLite-backed. The lessons stay free.</span>
      <span class="site-footer-legal">CertForge is an independent preparation product. It is not
        affiliated with, endorsed by, approved by, or sponsored by Microsoft, Amazon Web Services, Cisco,
        Google, CompTIA, ISACA, ISC2, Red Hat, CNCF, Axelos / PeopleCert, PMI, Oracle, SAP, Salesforce,
        ServiceNow, Snowflake, Databricks, the College Board, AAMC, NCSBN or any other examining body.
        Exam names and codes belong to their respective owners. All CertForge material is original and
        unofficial.</span>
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
  if (err) html += `<div class="flash flash-err" role="alert">${escapeHtml(err)}</div>`;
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
  // A progressbar with no name is a bar to nobody. The label is the text
  // beside it ("12/29 lessons"); without one, the bar says what it measures.
  const name = label || `Progress: ${value}%`;
  return `<div class="progress" role="progressbar" aria-valuenow="${value}" aria-valuemin="0" aria-valuemax="100" aria-label="${escapeHtml(name)}">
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

  // The best thing this site owns is the per-option reason - why the right
  // answer is right, and why each wrong one is not. It used to be a flat list
  // with no headings, so it read as generic feedback. Now it is framed: the
  // correct answer first, then the traps, and the learner's own choice called
  // out.
  const key = (i) => String.fromCharCode(65 + i);

  // A "select TWO" item has more than one right option, and the learner is
  // marked wrong unless they picked exactly the right set.
  const right = Array.isArray(answer.correctIndices) && answer.correctIndices.length
    ? answer.correctIndices
    : (Number.isInteger(answer.correct) ? [answer.correct] : []);
  const picked = Array.isArray(answer.chosen) ? answer.chosen : (Number.isInteger(answer.chosen) && answer.chosen >= 0 ? [answer.chosen] : []);
  const isRight = (i) => right.includes(i);
  const isPicked = (i) => picked.includes(i);
  const trapIndexes = options.map((_, i) => i).filter((i) => !isRight(i));

  const renderOne = (i) => {
    const isAnswer = isRight(i);
    const isChosen = isPicked(i);
    const classes = [isAnswer ? 'is-answer' : '', isChosen ? 'is-chosen' : ''].filter(Boolean).join(' ');
    const tag = isAnswer
      ? '<span class="opt-tag opt-tag-answer">correct answer</span>'
      : (isChosen ? '<span class="opt-tag opt-tag-chosen">your answer</span>' : '');
    const why = reasons && reasons[i] ? `<div class="option-why">${escapeHtml(reasons[i])}</div>` : '';
    return `<li class="${classes}"><span class="option-key">${key(i)}</span> `
      + `${escapeHtml(options[i])}${tag}${why}</li>`;
  };

  const correctBlock = right.length
    ? `<div class="review-correct">
         <h4>${right.length > 1 ? `Why ${right.map(key).join(' and ')} are correct` : `Why ${key(right[0])} is correct`}</h4>
         <ul class="review-options">${right.map(renderOne).join('\n')}</ul>
       </div>`
    : '';

  const trapBlock = trapIndexes.length
    ? `<div class="review-traps">
         <h4>Why the other ${trapIndexes.length === 1 ? 'option is' : 'options are'} wrong</h4>
         <ul class="review-options">${trapIndexes.map(renderOne).join('\n')}</ul>
       </div>`
    : '';

  // The stored one-line explanation is shown whenever it is not merely a repeat of
  // the correct option's own note. Content that carries both keeps its summary;
  // content where the two are the same sentence avoids printing it twice.
  const summary = String(answer.explanation || '').trim();
  const correctNote = reasons ? String(reasons[right[0]] ?? '').trim() : '';
  const fallback = summary && summary !== correctNote
    ? `<div class="explanation"><strong>Why:</strong> ${escapeHtml(summary)}</div>`
    : '';

  const isWrong = !right.every((r) => picked.includes(r)) || picked.length !== right.length;
  const qId = answer.id || answer.questionId;
  const reflectionBlock = isWrong && qId
    ? `<div class="mistake-reflection" data-question-id="${escapeHtml(String(qId))}">
         <span class="reflection-label">Metacognitive diagnostic · Why was this missed?</span>
         <div class="reflection-pills">
           <button type="button" class="pill-btn" data-reason="misread" aria-label="Misread scenario">🔍 Misread scenario</button>
           <button type="button" class="pill-btn" data-reason="gap" aria-label="Knowledge gap">📖 Fact / knowledge gap</button>
           <button type="button" class="pill-btn" data-reason="trap" aria-label="Fell for vendor trap">🪤 Fell for vendor trap</button>
           <button type="button" class="pill-btn" data-reason="rushed" aria-label="Rushed on time">⏱ Rushed on time</button>
         </div>
       </div>`
    : '';

  const confidenceBlock = !isWrong && qId
    ? `<div class="confidence-calibration" data-question-id="${escapeHtml(String(qId))}">
         <span class="confidence-label">Metacognitive calibration · Confidence level?</span>
         <div class="confidence-pills">
           <button type="button" class="pill-btn pill-btn-sm" data-confidence="high" aria-label="High confidence">🎯 High confidence</button>
           <button type="button" class="pill-btn pill-btn-sm" data-confidence="moderate" aria-label="Moderate confidence">⚖️ Moderate</button>
           <button type="button" class="pill-btn pill-btn-sm" data-confidence="guess" aria-label="Educated guess">🎲 Educated guess</button>
         </div>
       </div>`
    : '';

  return `${correctBlock}${trapBlock}${fallback}${reflectionBlock}${confidenceBlock}`;
}

const STATUS_KINDS = { active: 'ok', pending: 'warn', suspended: 'bad' };

export function statusBadge(status) {
  return badge(status, STATUS_KINDS[status] || 'neutral');
}

export function emptyState(title, body, action = '') {
  return `<div class="empty"><h3>${escapeHtml(title)}</h3><p class="muted">${escapeHtml(body)}</p>${action}</div>`;
}
