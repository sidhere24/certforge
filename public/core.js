// Shared browser helpers: escaping, CSRF, JSON posts, toasts, error reporting.
//
// Loaded as an ordered classic script before boot.js: the functions stay
// global, so the page behaves exactly as it did when this was one file.

let toastTimer = null;

window.addEventListener('error', (e) => reportClientError('error', e.message));

window.addEventListener('unhandledrejection', (e) => reportClientError('rejection', e.reason?.message || e.reason));

function reducedMotion() {
  return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function scrollBehavior() {
  return reducedMotion() ? 'auto' : 'smooth';
}

function toast(message, undoLabel, undoAction) {
  const el = document.getElementById('undoToast') || (() => {
    const t = document.createElement('div');
    t.id = 'undoToast';
    t.className = 'toast';
    t.setAttribute('role', 'status');
    t.innerHTML = `
      <div class="toast-body"><div class="toast-msg"></div></div>
      <div class="toast-actions"></div>
    `;
    document.body.appendChild(t);
    return t;
  })();
  el.querySelector('.toast-msg').textContent = message;
  const actions = el.querySelector('.toast-actions');
  actions.innerHTML = '';
  if (undoLabel && undoAction) {
    const btn = document.createElement('button');
    btn.textContent = undoLabel;
    btn.type = 'button';
    btn.addEventListener('click', () => { undoAction(); el.classList.add('hidden'); });
    actions.appendChild(btn);
  }
  el.classList.remove('hidden');
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.add('hidden'), 5000);
}

function csrfToken() {
  const meta = document.querySelector('meta[name="csrf-token"]');
  return meta ? meta.content : '';
}


// Keep Tab inside a modal dialog (WCAG 2.4.3). Returns true if the keydown
// was handled. There is no focus trap elsewhere on the site by design.
function trapDialogTab(event, dialog) {
  if (event.key !== 'Tab') return false;
  const focusables = dialog.querySelectorAll(
    'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])');
  if (!focusables.length) return false;
  const first = focusables[0];
  const last = focusables[focusables.length - 1];
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
    return true;
  }
  if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
    return true;
  }
  return false;
}

async function postJson(url, payload) {
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-csrf-token': csrfToken() },
    body: JSON.stringify(payload),
  });
  return res.json().catch(() => ({ ok: res.ok }));
}


// Page errors go to the same first-party events endpoint the funnel uses: a
// dead button is worth knowing about, and one learner's screenshot is not a
// bug report. Best effort - a failed report must never affect the page.
function reportClientError(kind, detail) {
  try {
    void postJson('/api/events', {
      type: 'client_error',
      message: `${kind}: ${String(detail || 'unknown').slice(0, 160)}`,
      path: window.location.pathname.slice(0, 80),
    }).catch(() => {});
  } catch { /* nothing to do about a failed report */ }
}


// A quiet placeholder while a fetched panel is on its way: the page keeps its
// shape instead of jumping when the content lands.
function skeletonHtml(label) {
  return `<div class="skeleton" role="status" aria-live="polite">
    <span class="sr-only">${label}</span>
    <div class="skeleton-line"></div><div class="skeleton-line is-short"></div><div class="skeleton-line"></div>
  </div>`;
}


// First-party, best-effort funnel events. The server allowlists the type and
// scrubs the fields, so this is only a courier: no PII, no free-form strings
// beyond a short query, and a failure here must never affect the learner.
function trackEvent(type, meta = {}) {
  try { void postJson('/api/events', { type, ...meta }).catch(() => {}); } catch { /* metrics are not the product */ }
}

function nextLabel(dueAt) {
  if (!dueAt) return '';
  const ms = new Date(dueAt).getTime() - Date.now();
  if (ms <= 0) return 'Due now';
  const mins = Math.round(ms / 60000);
  if (mins < 60) return `Next in ${mins}m`;
  const days = Math.round(mins / 60 / 24);
  return days <= 1 ? 'Next tomorrow' : `Next in ${days}d`;
}


// Circadian theme: light from 7:00–19:00 local time, dark otherwise.
function circadianTheme() {
  const hour = new Date().getHours();
  return hour >= 7 && hour < 19 ? 'firefox-light' : 'firefox-dark';
}


// ARIA Live region announcer for screen readers & WCAG 2.2 accessibility
function announceAria(message) {
  const el = document.getElementById('ariaLiveRegion');
  if (el) {
    el.textContent = '';
    setTimeout(() => { el.textContent = message; }, 50);
  }
}


// ---- Safe HTML escaping for dynamic client rendering ----
function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
