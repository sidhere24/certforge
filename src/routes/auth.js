// Authentication routes: register / login / logout / Google Sign-In.
//
// Registration behaviour follows the "registration mode" setting:
//   open      — new accounts are usable immediately
//   approval  — new accounts wait for an administrator to approve them
//   closed    — only administrators can create accounts
// The very first account on an empty database always becomes an active administrator,
// so a fresh install can never lock itself out.

import {
  clearLoginFailures, consumeToken, countUsers, createSession, currentUser, destroySession,
  dummyVerify, findUserByEmail, findUserById, firstUserMayBeAdmin, googleClientId, googleEnabled,
  isLocked, isValidEmail,
  issueToken, lockoutMinutesRemaining, markEmailVerified, peekToken, pendingVerification,
  recordLoginFailure, registerUser, requireUser, SESSION_COOKIE, setPassword, upsertGoogleUser,
  verifyGoogleCredential, verifyPassword,
} from '../auth.js';
import { all, get, logAudit, logEvent } from '../db.js';
import { clientIp, LIMITS, rateLimit, resetLimit } from '../ratelimit.js';
import { absoluteUrl, devMailLinksMayBeShown, mailIsDevOutbox, sendMail } from '../mail.js';
import { getRegistrationMode } from '../settings.js';
import { escapeHtml, redirect, safeNext, sendHtml } from '../util.js';
import { onboardingProgress, onboardingSteps, honestLine } from '../components.js';
import * as queries from '../queries.js';
import { chosenFor, correctOptions, isAnswerRight } from '../scoring.js';
import { flashBlock, layout, pageHeader, assetVersion } from '../views.js';
import { validateEmailLegitimacy } from '../emailValidation.js';

const MAX_NAME = 120;

// Advisory by default, so a laptop install with no mail provider still works.
// Set LMS_REQUIRE_EMAIL_VERIFICATION=1 on a public deployment to enforce it.
const requireVerification = ['1', 'true', 'yes']
  .includes(String(process.env.LMS_REQUIRE_EMAIL_VERIFICATION || '').toLowerCase());

// Whether the first account on an empty database becomes an administrator is
// decided by firstUserMayBeAdmin() in ../auth.js, so the password route and
// the Google sign-in route cannot disagree about it.

// The referral code that arrived with the visitor, from the cookie the server
// sets when a ?ref= link is opened. It is only a hint on this page; the pricing
// page applies it.
function referralFromCookie(req) {
  const m = String(req.headers.cookie || '').match(/(?:^|;\s*)lms_ref=([A-Za-z0-9]{4,16})/);
  return m ? m[1].toUpperCase() : '';
}

function authForm({ mode, next, ok, err, notice, ref = '', wall = false, wallIntent = null }) {
  // A first-time visitor who clicked a hero promise ("Take a free timed mock")
  // used to land on /login reading "Welcome back" — copy addressed to a
  // returning learner. When `wall` is set the visitor had NO session cookie at
  // all, so we render the register experience instead: the wall stays, but the
  // click is honest about what the account is for.
  if (wall && mode !== 'register') mode = 'register';
  const isRegister = mode === 'register';
  const firstRun = countUsers() === 0;
  const registrationMode = getRegistrationMode();
  const registrationBlocked = isRegister && !firstRun && registrationMode === 'closed';
  const googleSvg = `<svg class="oauth-icon" width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path fill="#4285F4" d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.717v2.258h2.908c1.702-1.567 2.684-3.874 2.684-6.616z"/><path fill="#34A853" d="M9 18c2.43 0 4.467-.806 5.956-2.184l-2.908-2.258c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 0 0 9 18z"/><path fill="#FBBC05" d="M3.964 10.707c-.18-.54-.282-1.117-.282-1.707s.102-1.167.282-1.707V4.961H.957A8.996 8.996 0 0 0 0 9c0 1.452.348 2.827.957 4.039l3.007-2.332z"/><path fill="#EA4335" d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 0 0 .957 4.961L3.964 7.293C4.672 5.166 6.656 3.58 9 3.58z"/></svg>`;
  const googleButtonText = isRegister ? 'Sign up with Google' : 'Sign in with Google';
  const google = !registrationBlocked
    ? `<div class="oauth-stack">
         ${googleEnabled ? `
           <div id="g_id_onload" data-client_id="${escapeHtml(googleClientId)}" data-callback="onGoogleCredential" data-auto_prompt="false"></div>
           <div class="g_id_signin" data-type="standard" data-size="large" data-theme="filled_black" data-text="${isRegister ? 'signup_with' : 'signin_with'}" data-shape="rectangular" data-width="340" style="display:flex;justify-content:center;"></div>
         ` : `
           <button type="button" class="btn-oauth-google" id="btn-google-sso" aria-label="${escapeHtml(googleButtonText)}">
             ${googleSvg}
             <span>${escapeHtml(googleButtonText)}</span>
           </button>
         `}
       </div>
       <div class="divider"><span>or with email</span></div>`
    : '';

  // The proof on the sign-up page is the same proof as the landing page:
  // real counts from the database, not adjectives.
  const courses = queries.listCourses();
  const totalQuestions = courses.reduce((a, c) => a + (c.question_count || 0), 0);
  const totalLessons = courses.reduce((a, c) => a + (c.lesson_count || 0), 0);

  const firstRunNotice = firstRun && isRegister
    ? (firstUserMayBeAdmin()
      ? `<div class="notice">You are creating the first account — it will be an <strong>administrator</strong>.</div>`
      : `<div class="notice">You are creating the first account. An administrator still has to be set up
           (set <code>LMS_ADMIN_EMAIL</code> and <code>LMS_ADMIN_PASSWORD</code> on the server, or ask the
           operator to promote you).</div>`)
    : '';
  const approvalNotice = !firstRun && isRegister && registrationMode === 'approval'
    ? `<div class="notice">New accounts are reviewed before they can sign in.</div>`
    : '';
  const refNotice = isRegister && ref
    ? `<div class="auth-ref">Your friend's code <strong class="mono">${escapeHtml(ref)}</strong> is saved.
         It comes off your first order — not your learning, which is free.</div>`
    : '';

  const form = registrationBlocked
    ? `<div class="notice">Registration is closed. Ask an administrator to create your account.</div>`
    : `<form method="post" action="${isRegister ? '/register' : '/login'}" class="stack auth-form">
        <input type="hidden" name="next" value="${escapeHtml(next)}">
        ${isRegister ? `
          <label for="auth-name">Display name
            <input id="auth-name" name="name" type="text" autocomplete="name" placeholder="Alex Rivera" maxlength="${MAX_NAME}" required>
          </label>` : ''}
        <label for="auth-email">Email
          <input id="auth-email" name="email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" maxlength="254" required>
        </label>
        <label for="auth-password">Password
          <span class="password-field">
            <input id="auth-password" name="password" type="password" autocomplete="${isRegister ? 'new-password' : 'current-password'}" minlength="8" maxlength="200" placeholder="${isRegister ? 'At least 8 characters' : ''}" required>
            <button class="password-toggle" type="button" aria-label="Show password" aria-controls="auth-password" data-password-toggle>Show</button>
          </span>
        </label>
        ${isRegister ? '<p class="muted small auth-hint">At least 8 characters. No card, no trial clock.</p>' : ''}
        <button class="btn btn-primary btn-block" type="submit">${isRegister ? 'Create my free account' : 'Sign in'}</button>
      </form>`;

  const valuePanel = `
    <aside class="auth-value">
      <a class="auth-brand" href="/">
        <span class="brand-mark"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 10 12 5 2 10l10 5 10-5Z"/><path d="M6 12v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5"/></svg></span>
        <span class="brand-text">CertForge<span class="brand-sub">Exam prep</span></span>
      </a>
      <p class="eyebrow">Free for life</p>
      <h2>Learn the exam.<br>Prove you are ready.</h2>
      <p class="muted">The lessons and the first 20% of every question bank are free, and they stay free. The paid
        part is the whole bank, the full simulator and the verdict — a timed mock scored against the vendor's own pass
        mark — and only when you want it.</p>
      <ul class="auth-proof">
        <li><strong>${totalLessons.toLocaleString('en-US')}</strong> lessons across ${courses.length} tracks</li>
        <li><strong>${totalQuestions.toLocaleString('en-US')}</strong> questions, every option explained</li>
        <li><strong>The first 20%</strong> of every bank and simulator is free, no card</li>
        <li><strong>One free timed mock</strong> per exam, every week, no card</li>
        <li><strong>No trial.</strong> Nothing expires on Friday</li>
      </ul>
      <p class="auth-quote">“A certification question is an interview question with the answers taken away.”
        Every lesson ends with the follow-up an interviewer actually asks.</p>
    </aside>`;

  const content = `
  <div class="auth-shell ${isRegister ? 'auth-shell-wide' : 'auth-shell-center'}">
    <div class="auth-card">
      <div class="auth-card-brand">
        <span class="brand-mark"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 10 12 5 2 10l10 5 10-5Z"/><path d="M6 12v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5"/></svg></span>
        <span class="brand-text">CertForge <span class="brand-sub">Exam Prep</span></span>
      </div>
      <h1>${wall
        ? (wallIntent === 'mock' ? 'One free account, and the mock is waiting' : 'One free account — runs the whole site')
        : isRegister ? 'Create your free account' : 'Welcome back'}</h1>
      <p class="muted auth-sub">${wall
        ? `${wallIntent === 'mock'
          ? 'The mock needs somewhere real to put your answers, verdicts and schedule'
          : 'Your answers, verdicts and referral code need somewhere real to live'}${' — that is what the account is for'}
            ; thirty seconds, no card, nothing to install. Everything you already saw today stays free.`
        : isRegister
        ? 'Start with any exam. Every lesson is open, and nothing asks for a card.'
        : 'Pick up where you stopped. Your progress and streak are waiting.'}</p>
      ${firstRunNotice}
      ${approvalNotice}
      ${refNotice}
      ${notice ? `<div class="notice">${escapeHtml(notice)}</div>` : ''}
      ${flashBlock(ok, err)}
      ${google}
      ${form}
      <div class="auth-card-footer">
        <p class="muted center">
          ${isRegister
            ? 'Already registered? <a href="/login" class="auth-link">Sign in</a>'
            : 'New here? <a href="/register" class="auth-link">Create a free account</a>'}
        </p>
        ${isRegister ? '' : '<p class="muted center small"><a href="/forgot-password" class="auth-link-subtle">Forgot your password?</a></p>'}
        ${isRegister ? `<p class="muted center small auth-terms">By creating an account you agree to keep the material
          for your own study — no dumps, no resale. We store your email, your progress and nothing you did not give us.</p>` : ''}
      </div>
      <div class="auth-trust-pills">
        <span>🔒 256-bit secure</span>
        <span>🎯 Blueprint aligned</span>
        <span>⚡ Instant access</span>
      </div>
    </div>
    ${isRegister ? valuePanel : ''}
  </div>
  <script nonce="{{nonce}}">
    document.addEventListener('click', function (event) {
      const btn = event.target.closest('[data-password-toggle]');
      if (!btn) return;
      const input = document.getElementById(btn.getAttribute('aria-controls'));
      if (!input) return;
      const show = input.type === 'password';
      input.type = show ? 'text' : 'password';
      btn.textContent = show ? 'Hide' : 'Show';
      btn.setAttribute('aria-label', show ? 'Hide password' : 'Show password');
      btn.setAttribute('aria-pressed', String(show));
    });
  </script>
  ${!googleEnabled && !registrationBlocked ? `
  <div id="google-auth-modal" class="auth-modal-overlay" style="display:none;" role="dialog" aria-modal="true" aria-labelledby="g-modal-title">
    <div class="auth-modal-card">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:1rem;">
        <h2 id="g-modal-title" style="margin:0;font-size:1.15rem;display:flex;align-items:center;gap:0.55rem;">
          ${googleSvg} Single Sign-In (Google)
        </h2>
        <button type="button" class="btn btn-ghost btn-sm" id="btn-close-g-modal" aria-label="Close dialog" style="font-size:1.2rem;line-height:1;padding:.2rem .5rem;">&times;</button>
      </div>
      <p class="small muted" style="margin-bottom:1rem;line-height:1.5;">
        Google Single Sign-In backend is verified and ready. Connect a Google Cloud OAuth Client ID to authenticate live accounts, or test the sign-in flow right now with a demo account.
      </p>
      <div style="background:var(--bg-elev-2);border:1px solid var(--border);border-radius:var(--radius-sm);padding:0.75rem 0.9rem;margin-bottom:1.2rem;font-size:0.82rem;">
        <strong style="display:block;margin-bottom:0.35rem;color:var(--text);">Live Google Setup:</strong>
        <span class="muted" style="display:block;margin-bottom:0.3rem;">Add this to your <code>.env</code> file:</span>
        <code style="word-break:break-all;color:var(--accent);">GOOGLE_CLIENT_ID=your-client-id.apps.googleusercontent.com</code>
      </div>
      <div style="display:flex;flex-direction:column;gap:0.6rem;">
        <button type="button" class="btn btn-primary" id="btn-demo-google-login" style="width:100%;">
          ⚡ Sign in with Demo Google Account
        </button>
        <button type="button" class="btn btn-ghost" id="btn-cancel-g-modal" style="width:100%;">
          Close
        </button>
      </div>
    </div>
  </div>
  <script nonce="{{nonce}}">
    (function() {
      const btn = document.getElementById('btn-google-sso');
      const modal = document.getElementById('google-auth-modal');
      const closeBtn = document.getElementById('btn-close-g-modal');
      const cancelBtn = document.getElementById('btn-cancel-g-modal');
      const demoBtn = document.getElementById('btn-demo-google-login');

      if (btn && modal) {
        btn.addEventListener('click', function() {
          modal.style.display = 'flex';
        });
      }
      function closeModal() {
        if (modal) modal.style.display = 'none';
      }
      if (closeBtn) closeBtn.addEventListener('click', closeModal);
      if (cancelBtn) cancelBtn.addEventListener('click', closeModal);
      if (modal) {
        modal.addEventListener('click', function(e) {
          if (e.target === modal) closeModal();
        });
      }
      if (demoBtn) {
        demoBtn.addEventListener('click', async function() {
          demoBtn.disabled = true;
          demoBtn.textContent = 'Signing in...';
          const meta = document.querySelector('meta[name="csrf-token"]');
          try {
            const res = await fetch('/auth/google', {
              method: 'POST',
              headers: { 'content-type': 'application/json', 'x-csrf-token': meta ? meta.content : '' },
              body: JSON.stringify({ demo: true, next: ${JSON.stringify(next)} }),
            });
            const data = await res.json();
            if (data.ok) {
              window.location.href = data.next || '/';
            } else {
              alert(data.error || 'Demo sign-in failed');
              demoBtn.disabled = false;
              demoBtn.textContent = '⚡ Sign in with Demo Google Account';
            }
          } catch (err) {
            alert('Request failed: ' + err.message);
            demoBtn.disabled = false;
            demoBtn.textContent = '⚡ Sign in with Demo Google Account';
          }
        });
      }
    })();
  </script>` : ''}
  ${googleEnabled && !registrationBlocked ? `<script src="https://accounts.google.com/gsi/client" async defer></script>
  <script nonce="{{nonce}}">
    window.onGoogleCredential = async function (response) {
      const meta = document.querySelector('meta[name="csrf-token"]');
      const res = await fetch('/auth/google', {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-csrf-token': meta ? meta.content : '' },
        body: JSON.stringify({ credential: response.credential, next: ${JSON.stringify(next)} }),
      });
      const data = await res.json();
      if (data.ok) window.location.href = data.next || '/';
      else alert(data.error || 'Google sign-in failed');
    };
  </script>` : ''}`;

  return layout({ title: isRegister ? 'Sign up' : 'Sign in', user: null, content });
}

function pendingPage() {
  const content = `
  <div class="auth-shell">
    <div class="auth-card">
      <h1>Account created</h1>
      <div class="notice">Thanks for signing up. An administrator needs to approve your account
      before you can sign in. You will be able to use your email and password as soon as it is approved.</div>
      <p class="muted center"><a href="/login">Back to sign in</a></p>
    </div>
  </div>`;
  return layout({ title: 'Awaiting approval', user: null, content });
}

// ---- account recovery emails ------------------------------------------------------
// Recovery must never reveal which addresses have accounts: every branch returns
// the same page and the same status code.

async function deliverResetLink(user) {
  const token = issueToken(user.id, 'reset');
  const url = absoluteUrl(`/reset-password?token=${encodeURIComponent(token)}`);
  const result = await sendMail({
    to: user.email,
    subject: 'Reset your CertForge LMS password',
    text: [
      'Someone asked to reset the password for this CertForge LMS account.',
      '',
      'Open this link to choose a new password:',
      url,
      '',
      'The link works once and expires in 1 hour.',
      'If this was not you, no action is needed — your password has not changed.',
    ].join('\n'),
  });
  return { ...result, url };
}

async function deliverVerification(user) {
  const token = issueToken(user.id, 'verify');
  const url = absoluteUrl(`/verify?token=${encodeURIComponent(token)}`);
  const result = await sendMail({
    to: user.email,
    subject: 'Confirm your CertForge LMS email address',
    text: [
      'Welcome to CertForge LMS.',
      '',
      'Confirm this email address so we know it really belongs to you:',
      url,
      '',
      'The link works once and expires in 7 days.',
      'If you did not create this account you can ignore this message.',
    ].join('\n'),
  });
  return { ...result, url };
}

// Shown instead of a real email when no mail provider is configured, so account
// recovery still works on a laptop with nothing set up.
//
// It is only shown when the operator has asked for it with
// LMS_DEV_MAIL_LINKS=1. A reset link is a takeover of the account it points
// at, and on a public deployment with no mail provider - the shipped default
// - the link must never be in the HTTP response.
function devLinkNotice(url) {
  if (!devMailLinksMayBeShown || !url) return '';
  return `<div class="notice">
      <strong>Email is not configured yet</strong>, so the link is shown here instead of being sent.
      It was also written to <code>data/outbox/</code>. Set <code>LMS_MAIL_API_URL</code> or
      <code>LMS_SMTP_HOST</code> to send real email.
      <div class="dev-link"><a href="${escapeHtml(url)}">${escapeHtml(url)}</a></div>
    </div>`;
}

// The identical page returned whether or not the address exists.
function neutralResetPage(devUrl, message = '') {
  return layout({ title: 'Check your email', user: null, content: `
    <div class="auth-shell"><div class="auth-card">
      <h1>Check your email</h1>
      <p class="muted">If that address has an account, a reset link is on its way.
      The link works once and expires in 1 hour.</p>
      ${message ? `<div class="flash flash-err">${escapeHtml(message)}</div>` : ''}
      ${devLinkNotice(devUrl)}
      <p class="center"><a href="/login">Back to sign in</a></p>
    </div></div>` });
}

function expiredResetPage(message = 'Reset links work once and expire after an hour.') {
  return layout({ title: 'Reset link expired', user: null, content: `
    <div class="auth-shell"><div class="auth-card">
      <h1>This link is no longer valid</h1>
      <p class="muted">${escapeHtml(message)}</p>
      <p class="center"><a class="btn btn-primary" href="/forgot-password">Request a new link</a></p>
    </div></div>` });
}

export function registerAuthRoutes(router) {
  router.get('/login', (req, res) => {
    const url = new URL(req.url, 'http://localhost');
    const rawNext = url.searchParams.get('next');
    const next = safeNext(rawNext);
    // The honest wall: someone with NO session cookie who was sent here from a
    // product flow (the landing's "Take a free timed mock", the referral band)
    // is going to conclude they lie if the page says "Welcome back". They get
    // the register experience instead. A visitor who still carries a stale or
    // invalid session cookie can be a returning learner, so they keep the
    // login page — "welcome back" is a true sentence about them. A bare /visit
    // of /login (no next at all) keeps the classic login page: a wall flip is
    // only needed when a click carried intent.
    const hasSessionCookie = (req.headers.cookie || '').includes(`${SESSION_COOKIE}=`);
    const wall = Boolean(rawNext) && !hasSessionCookie;
    const wallIntent = next.startsWith('/mock/') ? 'mock' : null;
    sendHtml(res, authForm({ mode: wall ? 'register' : 'login', next, ok: url.searchParams.get('ok'), err: url.searchParams.get('err'), ref: referralFromCookie(req), wall, wallIntent }));
  });

  router.get('/pending', (req, res) => {
    sendHtml(res, pendingPage());
  });

  // ---- password recovery ---------------------------------------------------------
  // Every branch answers identically so this endpoint cannot be used to discover
  // which email addresses have accounts.

  router.get('/forgot-password', (req, res) => {
    sendHtml(res, layout({ title: 'Reset password', user: null, content: `
      <div class="auth-shell"><div class="auth-card">
        <h1>Reset your password</h1>
        <p class="muted">Enter your email address and we will send you a reset link.</p>
        <form method="post" action="/forgot-password" class="stack">
          <label>Email
            <input name="email" type="email" autocomplete="email" maxlength="254" required>
          </label>
          <button class="btn btn-primary" type="submit">Send reset link</button>
        </form>
        <p class="muted center"><a href="/login">Back to sign in</a></p>
      </div></div>` }));
  });

  router.post('/forgot-password', async (req, res, { body }) => {
    const ip = clientIp(req);
    const email = String(body.email || '').trim();
    const limit = rateLimit(`reset:${ip}`, { limit: LIMITS.passwordReset, windowMs: LIMITS.resetWindowMs });
    if (!limit.allowed) {
      res.setHeader('retry-after', String(limit.retryAfter));
      const mins = Math.ceil(limit.retryAfter / 60);
      return sendHtml(res, neutralResetPage(null, `Too many requests. Try again in ${mins} minute(s).`), 429);
    }

    let devUrl = null;
    const started = Date.now();
    if (isValidEmail(email)) {
      const user = findUserByEmail(email);
      // Only active accounts get a link; pending/suspended are ignored silently.
      if (user && user.status === 'active') {
        const result = await deliverResetLink(user);
        // The link is only ever handed back to the browser on a machine whose
        // operator asked for it. Everywhere else it goes to the outbox file
        // and nowhere else.
        devUrl = devMailLinksMayBeShown ? result.url : null;
        logAudit({ actorId: user.id, actorEmail: user.email, action: 'password.reset_requested', target: email, ip });
      }
    }
    // The page is the same for every address, but the work is not: an
    // address with an account gets a token minted and a message written, and
    // an address without one does not. That difference is measurable, so the
    // response is held to the length of the longer path. Recovery must not
    // tell an attacker which addresses have accounts.
    const spent = Date.now() - started;
    if (spent < 350) await new Promise((resolve) => { setTimeout(resolve, 350 - spent); });
    return sendHtml(res, neutralResetPage(devUrl));
  });

  router.get('/reset-password', (req, res) => {
    const url = new URL(req.url, 'http://localhost');
    const token = url.searchParams.get('token') || '';
    if (!peekToken(token, 'reset')) return sendHtml(res, expiredResetPage());
    sendHtml(res, layout({ title: 'Choose a new password', user: null, content: `
      <div class="auth-shell"><div class="auth-card">
        <h1>Choose a new password</h1>
        <p class="muted">Pick something you have not used here before.</p>
        <form method="post" action="/reset-password" class="stack">
          <input type="hidden" name="token" value="${escapeHtml(token)}">
          <label>New password
            <input name="password" type="password" autocomplete="new-password" minlength="8" maxlength="200" required>
          </label>
          <label>Confirm new password
            <input name="confirm" type="password" autocomplete="new-password" minlength="8" maxlength="200" required>
          </label>
          <button class="btn btn-primary" type="submit">Set new password</button>
        </form>
      </div></div>` }));
  });

  router.post('/reset-password', (req, res, { body }) => {
    const ip = clientIp(req);
    const token = String(body.token || '');
    const password = String(body.password || '');
    const confirm = String(body.confirm || '');

    const limit = rateLimit(`reset-try:${ip}`, { limit: LIMITS.passwordReset * 3, windowMs: LIMITS.resetWindowMs });
    if (!limit.allowed) {
      res.setHeader('retry-after', String(limit.retryAfter));
      return sendHtml(res, expiredResetPage('Too many attempts. Wait a while before trying again.'), 429);
    }

    const fail = (msg) => sendHtml(res, layout({ title: 'Choose a new password', user: null, content: `
      <div class="auth-shell"><div class="auth-card">
        <h1>Choose a new password</h1>
        <div class="flash flash-err">${escapeHtml(msg)}</div>
        <p class="center"><a class="btn btn-primary" href="/forgot-password">Request a new link</a></p>
      </div></div>` }), 400);

    if (password.length < 8) return fail('Password must be at least 8 characters.');
    if (password.length > 200) return fail('Password must be 200 characters or fewer.');
    if (password !== confirm) return fail('The two passwords do not match.');

    const userId = consumeToken(token, 'reset');
    if (!userId) return fail('This reset link has expired or has already been used.');

    setPassword(userId, password);
    clearLoginFailures(userId);
    // setPassword invalidated every session, including this browser's, so start a
    // fresh one rather than bouncing the user back to the login form.
    createSession(req, res, userId, req.headers['user-agent']);
    logAudit({ actorId: userId, action: 'password.reset_completed', ip });
    return redirect(res, '/?ok=password-changed');
  });

  // ---- email verification --------------------------------------------------------

  router.get('/verify', (req, res) => {
    const url = new URL(req.url, 'http://localhost');
    const userId = consumeToken(url.searchParams.get('token') || '', 'verify');
    if (userId) {
      markEmailVerified(userId);
      logAudit({ actorId: userId, action: 'email.verified', ip: clientIp(req) });
      return redirect(res, '/?ok=email-verified');
    }
    sendHtml(res, layout({ title: 'Verification', user: null, content: `
      <div class="auth-shell"><div class="auth-card">
        <h1>This confirmation link is no longer valid</h1>
        <p class="muted">Confirmation links work once and expire after 7 days.</p>
        <p class="center"><a class="btn btn-primary" href="/settings">Open settings</a></p>
      </div></div>` }));
  });

  router.post('/resend-verification', async (req, res) => {
    const user = requireUser(req, res);
    if (!user) return;
    if (!pendingVerification(user.id)) return redirect(res, '/?ok=already-verified');
    const limit = rateLimit(`verify-send:${user.id}`, { limit: 3, windowMs: LIMITS.resetWindowMs });
    if (!limit.allowed) return redirect(res, '/settings?err=' + encodeURIComponent('Too many requests. Try again later.'));

    const result = await deliverVerification(findUserById(user.id));
    logAudit({ actorId: user.id, actorEmail: user.email, action: 'email.verification_sent', ip: clientIp(req) });
    if (devMailLinksMayBeShown) {
      return sendHtml(res, layout({ title: 'Confirmation link', user, active: 'settings', content: `
        ${pageHeader('Confirmation link', 'Email is not configured, so the link is shown here.')}
        ${devLinkNotice(result.url)}
        <a class="btn btn-primary" href="/settings">Back to settings</a>` }));
    }
    return redirect(res, '/?ok=verification-sent');
  });

  // ---- change password while signed in ---------------------------------------------

  router.post('/account/password', (req, res, { body }) => {
    const user = requireUser(req, res);
    if (!user) return;
    const ip = clientIp(req);
    const limit = rateLimit(`pwchange:${user.id}`, { limit: 5, windowMs: LIMITS.windowMs });
    const fail = (msg) => redirect(res, '/settings?err=' + encodeURIComponent(msg));
    if (!limit.allowed) return fail('Too many attempts. Wait a few minutes.');

    const current = String(body.current_password || '');
    const password = String(body.password || '');
    const confirm = String(body.confirm || '');
    if (!verifyPassword(current, findUserById(user.id)?.password_hash)) return fail('Your current password is not correct.');
    if (password.length < 8) return fail('New password must be at least 8 characters.');
    if (password.length > 200) return fail('New password must be 200 characters or fewer.');
    if (password !== confirm) return fail('The two passwords do not match.');

    setPassword(user.id, password);
    clearLoginFailures(user.id);
    createSession(req, res, user.id, req.headers['user-agent']); // all sessions were revoked
    logAudit({ actorId: user.id, actorEmail: user.email, action: 'password.changed', ip });
    return redirect(res, '/settings?ok=' + encodeURIComponent('Password updated. Other devices were signed out.'));
  });

  router.get('/register', (req, res) => {
    const url = new URL(req.url, 'http://localhost');
    sendHtml(res, authForm({ mode: 'register', next: safeNext(url.searchParams.get('next')), err: url.searchParams.get('err'), ref: referralFromCookie(req) }));
  });

  router.post('/register', async (req, res, { body }) => {
    const ip = clientIp(req);
    const limit = rateLimit(`register:${ip}`, { limit: LIMITS.register, windowMs: LIMITS.registerWindowMs });
    if (!limit.allowed) {
      return sendHtml(res, authForm({ mode: 'register', next: '/', err: 'Too many sign-up attempts. Please try again later.', ref: referralFromCookie(req) }), 429);
    }

    const email = String(body.email || '').trim();
    const name = String(body.name || '').trim().slice(0, MAX_NAME);
    const password = String(body.password || '');
    const next = safeNext(body.next);
    const fail = (msg, status = 400) => sendHtml(res, authForm({ mode: 'register', next, err: msg, ref: referralFromCookie(req) }), status);

    const empty = countUsers() === 0;
    // The first account on an empty database is NOT an administrator unless
    // the operator has said so. On a public deployment an empty database is
    // a fresh install waiting to be claimed, and whoever claims it should not
    // walk away with the whole console. The administrator is created from
    // LMS_ADMIN_EMAIL and LMS_ADMIN_PASSWORD; the first-run shortcut is opt-in.
    const firstRun = empty && firstUserMayBeAdmin();
    const registrationMode = getRegistrationMode();
    if (!empty && registrationMode === 'closed') {
      return fail('Registration is closed. Ask an administrator to create your account.', 403);
    }
    const emailCheck = await validateEmailLegitimacy(email);
    if (!emailCheck.ok) return fail(emailCheck.error);
    if (password.length < 8) return fail('Password must be at least 8 characters.');
    if (password.length > 200) return fail('Password must be 200 characters or fewer.');

    const status = (empty && firstRun) ? 'active'
      : (registrationMode === 'open' ? 'active' : 'pending');
    try {
      const userId = registerUser({ email, name, password, role: firstRun ? 'admin' : 'learner', status });
      logAudit({
        actorId: userId, actorEmail: email, action: 'account.registered', target: email, ip,
        meta: { status, role: firstRun ? 'admin' : 'learner' },
      });

      // Confirmation is advisory by default so a laptop install works with no
      // mail configured; set LMS_REQUIRE_EMAIL_VERIFICATION=1 to enforce it.
      if (status === 'active' && requireVerification) {
        deliverVerification(findUserById(userId)).catch(() => {});
      }

      if (status !== 'active') return sendHtml(res, pendingPage());
      createSession(req, res, userId, req.headers['user-agent']);
      // New learners are offered the onboarding wizard — unless they arrived
      // with a destination (the honest login-wall keeps its promise: the
      // learner clicked "Take a free timed mock", so the mock is what they
      // get; a 4-step wizard in between is another small lie). Generic
      // sign-ups, i.e. ones with no destination, get the wizard as before.
      const enrollmentCount = all('SELECT COUNT(*) AS n FROM enrollments WHERE user_id = ?', userId)[0]?.n || 0;
      const hasDestination = Boolean(next) && next !== '/';
      if (enrollmentCount === 0 && !hasDestination) {
        return redirect(res, '/onboarding');
      }
      return redirect(res, next);
    } catch (err) {
      logAudit({ action: 'register.failed', target: email, ip, meta: { reason: err.message } });
      return fail(err.message || 'Could not create the account.');
    }
  });

  router.post('/login', (req, res, { body }) => {
    const ip = clientIp(req);
    const email = String(body.email || '').trim();
    const password = String(body.password || '');
    const next = safeNext(body.next);
    const fail = (msg, status = 401) => sendHtml(res, authForm({ mode: 'login', next, err: msg }), status);

    // Two windows: a loose per-IP cap and a strict per-IP+email cap.
    const ipLimit = rateLimit(`login-ip:${ip}`, { limit: LIMITS.loginIp, windowMs: LIMITS.windowMs });
    const accountLimit = rateLimit(`login-acct:${ip}:${email.toLowerCase()}`, { limit: LIMITS.loginAccount, windowMs: LIMITS.windowMs });
    if (!ipLimit.allowed || !accountLimit.allowed) {
      const retry = Math.max(ipLimit.retryAfter, accountLimit.retryAfter);
      res.setHeader('retry-after', String(retry));
      return fail(`Too many sign-in attempts. Try again in ${Math.ceil(retry / 60)} minute(s).`, 429);
    }

    const user = findUserByEmail(email);
    if (!user) {
      dummyVerify(password); // keep timing comparable to a real check
      logAudit({ action: 'login.failed', target: email, ip, meta: { reason: 'unknown-account' } });
      return fail('Incorrect email or password.');
    }

    // Account lockout: survives restarts and applies to any source IP, so it
    // still bites when an attacker rotates addresses.
    if (isLocked(user)) {
      const mins = lockoutMinutesRemaining(user);
      res.setHeader('retry-after', String(mins * 60));
      logAudit({ actorId: user.id, actorEmail: user.email, action: 'login.locked', target: email, ip });
      return fail(`Too many failed attempts. This account is locked for another ${mins} minute(s).`, 429);
    }

    if (!verifyPassword(password, user.password_hash)) {
      recordLoginFailure(user.id);
      logAudit({ actorId: user.id, actorEmail: user.email, action: 'login.failed', target: email, ip, meta: { reason: 'bad-password' } });
      return fail('Incorrect email or password.');
    }

    if (user.status === 'pending') {
      return sendHtml(res, pendingPage());
    }
    if (user.status === 'suspended') {
      logAudit({ actorId: user.id, actorEmail: user.email, action: 'login.blocked', target: email, ip, meta: { reason: 'suspended' } });
      return fail('This account has been suspended. Contact an administrator.');
    }

    clearLoginFailures(user.id);
    resetLimit(`login-acct:${ip}:${email.toLowerCase()}`);
    createSession(req, res, user.id, req.headers['user-agent']);
    logAudit({ actorId: user.id, actorEmail: user.email, action: 'login.success', target: email, ip });
    return redirect(res, next);
  });

  router.post('/logout', (req, res) => {
    destroySession(req, res);
    redirect(res, '/login');
  });

  // ---- FIX 2: Onboarding wizard ----
  router.get('/onboarding', (req, res) => {
    const user = requireUser(req, res);
    if (!user) return;
    const { onboardingExamList } = queries;
    const exams = onboardingExamList();
    // The list is capped at one screenful and the rest sits behind a
    // disclosure. 126 radio buttons in one column, with the Continue button
    // 12,000 pixels below them, is how a new learner loses interest in the
    // first minute.
    const CAP = 12;
    const examItem = (e) => `
      <label class="onboarding-exam-item">
        <input type="radio" name="exam_id" value="${escapeHtml(e.id)}" required>
        <div>
          <div style="font-weight:600">${escapeHtml(e.name)}</div>
          <div class="muted small">${escapeHtml(e.short_code || '')}${e.level ? ` · ${escapeHtml(e.level)}` : ''}</div>
        </div>
      </label>`;
    const examItems = exams.slice(0, CAP).map(examItem).join('\n');
    const examRest = exams.slice(CAP).map(examItem).join('\n');

    const content = `
      <div class="onboarding-wizard">
        <h1>Welcome to CertForge LMS</h1>
        <p class="muted">Let's set up your study plan. This will take about 2 minutes.</p>
        ${onboardingProgress(1)}
        ${onboardingSteps(1)}
        <div class="step-card">
          <h2>Step 1: Choose your certification track</h2>
          <p class="muted">Select the exam you're preparing for. Search for it if it is not in the first few.</p>
          <p class="muted small">Already know your track? <a href="/catalog">Browse the full library</a> instead — you can skip the diagnostic.</p>
          <div class="onboarding-search">
            <input type="search" id="onboardingSearch" placeholder="Search exams…" aria-label="Search exams">
          </div>
          <form method="post" action="/onboarding/exam" id="onboardingExamForm">
            <div id="onboardingExamList" class="list-cap">${examItems}</div>
            ${examRest ? `<details class="list-more" id="onboardingMore">
              <summary>Show all ${exams.length} exams <span class="list-count">${exams.length - CAP} more</span></summary>
              <div class="list-remainder" id="onboardingRemainder">${examRest}</div>
            </details>` : ''}
            <div class="list-sticky-action">
              <button class="btn btn-primary" type="submit">Continue</button>
            </div>
          </form>
        </div>
      </div>
      <script src="/assets/app.js?v=${assetVersion()}" defer></script>`;
    sendHtml(res, layout({ title: 'Onboarding', user, active: 'settings', content }));
  });

  router.post('/onboarding/exam', (req, res, { body }) => {
    const user = requireUser(req, res);
    if (!user) return;
    const examId = String(body.exam_id || '');
    if (!examId) return redirect(res, '/onboarding');
    const { onboardingDiagnosticQuestions } = queries;
    const questions = onboardingDiagnosticQuestions(examId, 10);
    if (!questions.length) return redirect(res, '/onboarding');

    // The drawn ids travel with the form. The grading step uses them to load
    // the same questions, so the set the learner answered is the set that is
    // scored - re-drawing at grade time turned a perfect paper into a 1/10.
    const drawnIds = questions.map((q) => q.id).join(',');

    const content = `
      <div class="onboarding-wizard">
        <h1>Diagnostic assessment</h1>
        <p class="muted">Answer 10 questions to gauge your current knowledge.</p>
        ${onboardingProgress(2)}
        ${onboardingSteps(2)}
        <div class="step-card">
          <h2>Step 2: Diagnostic questions</h2>
          <form method="post" action="/onboarding/diagnostic" id="onboardingDiagnosticForm">
            <input type="hidden" name="exam_id" value="${escapeHtml(examId)}">
            <input type="hidden" name="diagnostic_ids" value="${escapeHtml(drawnIds)}">
            ${questions.map((q, i) => {
              // A "select two" item is a different shape: checkboxes, and the
              // learner has to pick every one of the right options. Rendering
              // it as a radio would make it unanswerable, because the paper
              // asks for a set and a radio can only send one value.
              const right = correctOptions(q);
              const multi = right.length > 1;
              return `
              <fieldset class="question${multi ? ' is-multi' : ''}" data-question="${q.id}" aria-labelledby="diag-prompt-${i}">
                <div class="q-prompt" id="diag-prompt-${i}"><span class="q-index">Q${i + 1}</span> <span class="prompt-text">${escapeHtml(q.prompt)} ${multi ? `<span class="pick-hint">Select ${right.length}</span>` : ''}</span></div>
                <div class="options">
                  ${q.options.map((opt, oi) => `
                    <label class="option">
                      <input type="${multi ? 'checkbox' : 'radio'}" name="q${q.id}${multi ? '[]' : ''}" value="${oi}" ${multi ? '' : 'required'}>
                      <span class="option-key">${String.fromCharCode(65 + oi)}</span>
                      <span>${escapeHtml(opt)}</span>
                    </label>`).join('\n')}
                </div>
              </fieldset>`;
            }).join('\n')}
            <button class="btn btn-primary" type="submit">Continue</button>
          </form>
          ${honestLine()}
        </div>
      </div>
      <script src="/assets/app.js?v=${assetVersion()}" defer></script>`;
    sendHtml(res, layout({ title: 'Onboarding — Diagnostic', user, active: 'settings', content }));
  });

  router.post('/onboarding/diagnostic', (req, res, { params, body }) => {
    const user = requireUser(req, res);
    if (!user) return;
    const examId = String(body.exam_id || '');
    if (!examId) return redirect(res, '/onboarding');

    // Grade the diagnostic. The ids in the hidden field are the questions the
    // learner was shown; grading re-derives them instead of trusting a fresh
    // random draw, so the score is about their paper. A missing or forged id
    // list goes back a step rather than grading the wrong questions quietly.
    const { questionsByIdsForExam, saveOnboardingDiagnostic } = queries;
    const drawnIds = String(body.diagnostic_ids || '').split(',')
      .map((s) => Number(s)).filter((n) => Number.isInteger(n) && n > 0);
    const questions = questionsByIdsForExam(examId, drawnIds);
    if (!questions.length) {
      return redirect(res, '/onboarding');
    }
    const answers = questions.map((q) => {
      // Grade through the shared scorer so a "select two" item is marked right
      // only when the whole set matches, exactly as the practice and mock
      // paths do. A single-choice item stores a number, a multiple-response
      // item stores the array it was sent, and a blank stores -1 (or an empty
      // array for a multi item) so the record still says "not answered".
      const picked = chosenFor(body, q.id);
      const multi = correctOptions(q).length > 1;
      const chosen = multi ? picked : (picked.length ? picked[0] : -1);
      return { id: q.id, chosen, correct: isAnswerRight(q, picked) };
    });
    const score = answers.filter((a) => a.correct).length;
    // One row per learner, so the wizard-and-preferences surfaces can say
    // "your plan is based on this" and it is true.
    saveOnboardingDiagnostic(user.id, examId, {
      ids: questions.map((q) => q.id), answers, score, total: questions.length,
    });

    const content = `
      <div class="onboarding-wizard">
        <h1>Set your schedule</h1>
        <p class="muted">You scored ${score}/${questions.length} on the diagnostic. Let's set up your study plan.</p>
        ${onboardingProgress(3)}
        ${onboardingSteps(3)}
        <div class="step-card">
          <h2>Step 3: Exam date & daily commitment</h2>
          <form method="post" action="/onboarding/schedule" class="stack">
            <input type="hidden" name="exam_id" value="${escapeHtml(examId)}">
            <input type="hidden" name="diagnostic_score" value="${score}">
            <label>Target exam date
              <input type="date" name="exam_date" required>
            </label>
            <label>Daily study time (minutes)
              <input type="number" name="daily_minutes" min="10" max="480" value="60" required>
            </label>
            <button class="btn btn-primary" type="submit">Continue</button>
          </form>
        </div>
      </div>
      <script src="/assets/app.js?v=${assetVersion()}" defer></script>`;
    sendHtml(res, layout({ title: 'Onboarding — Schedule', user, active: 'settings', content }));
  });

  router.post('/onboarding/schedule', (req, res, { params, body }) => {
    const user = requireUser(req, res);
    if (!user) return;
    const examId = String(body.exam_id || '');
    const examDate = String(body.exam_date || '');
    const dailyMinutes = Math.max(10, Math.min(480, Number(body.daily_minutes) || 60));
    if (!examId || !examDate) return redirect(res, '/onboarding');

    // Save preferences
    const { savePrefs } = queries;
    savePrefs(user.id, { exam_date: examDate, target_days: 30 });

    // Show study plan preview
    const { onboardingStudyPlan } = queries;
    const plan = onboardingStudyPlan(user.id, examId, examDate, dailyMinutes);

    const content = `
      <div class="onboarding-wizard">
        <h1>Your study plan</h1>
        <p class="muted">Here's your study plan, built from your schedule and the exam's own blueprint.</p>
        ${onboardingProgress(4)}
        ${onboardingSteps(4)}
        <div class="step-card">
          <h2>Step 4: Study plan preview</h2>
          ${plan ? `
            <div class="stat-row">
              <div class="stat"><div class="stat-value">${plan.daysUntilExam}</div><div class="stat-label">Days until exam</div></div>
              <div class="stat"><div class="stat-value">${plan.dailyMinutes}m</div><div class="stat-label">Daily commitment</div></div>
              <div class="stat"><div class="stat-value">${plan.lessonsPerDay}</div><div class="stat-label">Lessons per day</div></div>
            </div>
            <p class="muted">Total course workload: ${Math.round(plan.totalMinutes / 60 * 10) / 10} hours</p>
          ` : '<p class="muted">Could not generate plan for this exam.</p>'}
          <form method="post" action="/onboarding/complete">
            <input type="hidden" name="exam_id" value="${escapeHtml(examId)}">
            <button class="btn btn-primary" type="submit">Start studying</button>
          </form>
        </div>
      </div>
      <script src="/assets/app.js?v=${assetVersion()}" defer></script>`;
    sendHtml(res, layout({ title: 'Onboarding — Plan', user, active: 'settings', content }));
  });

  router.post('/onboarding/complete', (req, res, { params, body }) => {
    const user = requireUser(req, res);
    if (!user) return;
    const examId = String(body.exam_id || '');
    // Auto-enroll in the first course for this exam
    if (examId) {
      const { enroll } = queries;
      const course = get('SELECT id FROM courses WHERE exam_id = ? LIMIT 1', examId);
      if (course) enroll(user.id, course.id);
    }
    // The other side of the first-run funnel: a learner can arrive at the
    // choose-an-exam board without going through the wizard, so both entry
    // paths need a step recorded here to be comparable.
    logEvent(user.id, 'onboarding_complete', { examId });
    redirect(res, '/?ok=' + encodeURIComponent('Onboarding complete!'));
  });

  router.post('/auth/google', async (req, res, { body }) => {
    const json = (status, payload) => res.writeHead(status, { 'content-type': 'application/json' }).end(JSON.stringify(payload));
    try {
      const registrationMode = getRegistrationMode();
      const firstRun = countUsers() === 0;
      if (!firstRun && registrationMode === 'closed') {
        return json(403, { ok: false, error: 'Registration is closed. Ask an administrator to create your account.' });
      }
      let payload;
      if (body?.demo) {
        if (process.env.NODE_ENV === 'production' && googleEnabled) {
          return json(403, { ok: false, error: 'Demo sign-in is disabled in production.' });
        }
        payload = {
          sub: 'google-demo-user-1001',
          email: 'demo.google@certforge.local',
          name: 'Demo Learner (Google)',
          picture: null,
          email_verified: true,
        };
      } else {
        payload = await verifyGoogleCredential(String(body?.credential || ''));
      }
      const newUserStatus = firstRun ? 'active' : (registrationMode === 'open' ? 'active' : 'pending');
      const user = upsertGoogleUser(payload, newUserStatus);
      if (user.status === 'pending') {
        return json(403, { ok: false, error: 'Your account is awaiting administrator approval.' });
      }
      if (user.status === 'suspended') {
        return json(403, { ok: false, error: 'This account has been suspended.' });
      }
      createSession(req, res, user.id, req.headers['user-agent']);
      logAudit({ actorId: user.id, actorEmail: user.email, action: 'login.google', target: `user:${user.id}` });
      return json(200, { ok: true, next: safeNext(body?.next) });
    } catch (err) {
      return json(400, { ok: false, error: err.message });
    }
  });
}

