// Study-mechanics routes: appearance/settings, the focus timer's activity log,
// and daily habit check-ins. Also renders the "Insights" study-core page.

import { currentUser, requireUser } from '../auth.js';
import { all, logActivity, run } from '../db.js';
import {
  getPrefs, savePrefs, setHabit, saveWidgetPrefs,
  generateReferralCode, applyDiscount, BAND_PRICES_MINOR, getReferralInfo, referralPercent,
} from '../queries.js';
import { accents, avatars, avatarHtml, designs, normalizeDensity, normalizeFont, themes, DEFAULT_THEME, DEFAULT_DESIGN } from '../appearance.js';
import { listEntitlements, bandForRequest } from '../pricing.js';
import { getStudent, isEduEmail, verifyStudent } from '../student.js';
import { escapeHtml, redirect, sendHtml } from '../util.js';
import { badge, flashBlock, layout, pageHeader, assetVersion , appScripts } from '../views.js';

function safeSettingsNext(next) {
  return typeof next === 'string' && next.startsWith('/') && !next.startsWith('//') ? next : '/settings';
}

export function registerStudyRoutes(router) {
  // ---- settings: profile, appearance, study plan ----
  router.get('/settings', (req, res) => {
    const user = requireUser(req, res);
    if (!user) return;
    const prefs = getPrefs(user.id);
    const url = new URL(req.url, 'http://localhost');
    const student = getStudent(user.id);
    const eduEmail = isEduEmail(user.email);
    const requestBand = bandForRequest(req).band;
    const studentPanel = `
      <section class="panel" id="student-status">
        <h2>Student discount</h2>
        <p class="muted small">Verified students get a discount on the Sprint Pack and All-Access, forever. Verification is a single EDU email check — no ID upload, no third party.</p>
        ${student?.is_student
          ? `<p><span class="badge badge-ok">✓ Student verified</span></p><p class="muted">You draw <strong>${student.student_discount_pct}% off</strong> the Sprint Pack and All-Access at checkout.${requestBand === 'A' ? ' (Band A student draw, fixed for your account.)' : ' (Band B/C student rate.)'}</p>`
          : (eduEmail
              ? `<p class="muted">Your account email ends in an EDU domain. One click and the discount is yours.</p>
                 <button type="submit" formaction="/settings/student-verify" formmethod="post" class="btn btn-primary">Verify student status</button>`
              : `<p class="muted">Your account email is not recognised as an EDU address. The student discount is available on EDU-domain emails (.edu, .ac.in, .ac.uk and similar). Ask your registrar to issue you an EDU email, or contact support to be approved on evidence.</p>
                 <p class="muted small">Band A draw: 25-50% at random, fixed for your account. Band B and C: 10%.</p>`)}
      </section>`;

    // Six design directions: five layouts plus the Studio default. These are real
    // design choices — palette, corner radius, reading voice — not colour swaps
    // of one fixed design. The user picks one; the choice is saved on their
    // profile and applied to every page.
    // The colour theme that goes with each design. The design decides the
    // shape, the theme decides the palette.
    const DESIGN_THEME = { studio: 'studio-light', pro: 'pro', campus: 'campus', arcade: 'arcade', balance: 'balance', zen: 'zen' };

    // The design preview used to be an iframe pointing at
    // /assets/designs/preview-<id>.html - files that were never shipped, so
    // every card showed a broken frame. The preview is now drawn from the
    // design's own colours: a small mock of the site in that skin.
    const renderDesignCard = (d) => {
      const s = d.swatches || [];
      const shot = {
        bg: s[0] || '#f8f7f4',
        surface: s[1] || '#fff',
        line: s[2] || '#e5e2da',
        ink: s[3] || '#1b1d1a',
        accent: s[4] || '#4338ca',
      };
      const swatches = s.map((c) => `<span class="swatch" style="background:${escapeHtml(c)}"></span>`).join('');
      return `<label class="design-card${prefs.design === d.id ? ' is-selected' : ''}"
             data-design-theme="${escapeHtml(DESIGN_THEME[d.id] || '')}"
             data-design-accent="${escapeHtml(d.accent || '')}">
        <input type="radio" name="design" value="${escapeHtml(d.id)}" ${prefs.design === d.id ? 'checked' : ''}>
        <span class="design-shot" aria-hidden="true"
              style="--shot-bg:${escapeHtml(shot.bg)};--shot-surface:${escapeHtml(shot.surface)};--shot-line:${escapeHtml(shot.line)};--shot-ink:${escapeHtml(shot.ink)};--shot-accent:${escapeHtml(shot.accent)}">
          <span class="shot-bar"><span class="shot-dot"></span><span class="shot-dot"></span><span class="shot-dot"></span></span>
          <span class="shot-body">
            <span class="shot-side"><span class="shot-line w80"></span><span class="shot-line w60"></span><span class="shot-line w70"></span><span class="shot-line w50"></span></span>
            <span class="shot-main">
              <span class="shot-title"></span>
              <span class="shot-line w90"></span>
              <span class="shot-line w70"></span>
              <span class="shot-btn"></span>
              <span class="shot-cards">
                <span class="shot-card"><span class="shot-line w80"></span><span class="shot-line w60"></span></span>
                <span class="shot-card"><span class="shot-line w70"></span><span class="shot-line w90"></span></span>
              </span>
            </span>
          </span>
        </span>
        <span class="design-meta">
          <span class="design-name">${escapeHtml(d.name)}</span>
          <span class="design-tag">${escapeHtml(d.tagline || '')}</span>
          ${d.watchOut ? `<span class="design-watch">Watch out: ${escapeHtml(d.watchOut)}</span>` : ''}
          <span class="swatches">${swatches}</span>
        </span>
      </label>`;
    };
    const designCards = designs().map(renderDesignCard).join('\n');

    // The colour themes. The first five theme ids are the SAME as the design
    // ids, so they are not repeated here: a learner who sees "Campus" twice,
    // in two sections that do different things, cannot tell which one to
    // press. The design picker owns those looks; the theme picker owns the
    // colour-only variants.
    const designIds = new Set(designs().map((d) => d.id));
    const allThemes = themes();
    const colourThemes = allThemes.filter((t) => !designIds.has(t.id));

    // Light/dark is judged from the theme's background luminance so the
    // settings page can label each theme instead of making the learner guess.
    const themeKind = (id) => {
      const t = allThemes.find((x) => x.id === id);
      if (!t) return 'light';
      const s = t.swatches || [];
      const hex = (s[0] || '#ffffff').replace('#', '');
      const r = parseInt(hex.slice(0, 2), 16);
      const g = parseInt(hex.slice(2, 4), 16);
      const b = parseInt(hex.slice(4, 6), 16);
      const lum = 0.299 * r + 0.587 * g + 0.114 * b;
      return lum > 155 ? 'light' : 'dark';
    };

    const renderThemeCard = (t) => {
      const s = t.swatches || [];
      const shot = { bg: s[0] || '#f8f7f4', surface: s[1] || '#fff', line: s[2] || '#e5e2da', ink: s[3] || '#1b1d1a', accent: s[4] || '#4338ca' };
      const swatches = s.map((c) => `<span class="swatch" style="background:${escapeHtml(c)}"></span>`).join('');
      const kind = themeKind(t.id);
      const isSelected = prefs.theme === t.id;
      return `<label class="skin-option theme-option${isSelected ? ' is-selected' : ''} theme-${kind}"
             data-theme-kind="${kind}">
        <input type="radio" name="theme" value="${escapeHtml(t.id)}" ${isSelected ? 'checked' : ''}>
        <span class="theme-shot" aria-hidden="true"
              style="--shot-bg:${escapeHtml(shot.bg)};--shot-surface:${escapeHtml(shot.surface)};--shot-line:${escapeHtml(shot.line)};--shot-ink:${escapeHtml(shot.ink)};--shot-accent:${escapeHtml(shot.accent)}">
          <span class="shot-bar"><span class="shot-dot"></span><span class="shot-dot"></span><span class="shot-dot"></span></span>
          <span class="shot-body">
            <span class="shot-side"><span class="shot-line w80"></span><span class="shot-line w60"></span></span>
            <span class="shot-main"><span class="shot-title"></span><span class="shot-line w90"></span><span class="shot-btn"></span></span>
          </span>
        </span>
        <span class="skin-name">${escapeHtml(t.name)}</span>
        ${t.badge ? `<span class="theme-badge theme-badge-${kind}">${escapeHtml(t.badge)}</span>` : ''}
        ${t.desc ? `<span class="theme-desc">${escapeHtml(t.desc)}</span>` : ''}
        <span class="swatches">${swatches}</span>
        <span class="theme-type">${kind === 'light' ? 'Light' : 'Dark'}</span>
      </label>`;
    };
    const themeCards = colourThemes.map(renderThemeCard).join('\n');

    const accentCards = accents().map((a) => {
      const color = String(a.color || '').startsWith('var(') ? 'var(--accent)' : a.color;
      return `<div class="skin-option${prefs.accent === a.id ? ' is-selected' : ''}">
        <label><input type="radio" name="accent" value="${escapeHtml(a.id)}" ${prefs.accent === a.id ? 'checked' : ''}> ${escapeHtml(a.label)}</label>
        <div class="swatches"><span class="swatch" style="background:${escapeHtml(color)}"></span></div>
      </div>`;
    }).join('\n');

    const roleAvatars = avatars().filter((a) => a.category === 'role');
    const monogramAvatars = avatars().filter((a) => a.category !== 'role');

    const renderAvatarCard = (a) => {
      const preview = avatarHtml({ name: user.name || user.email, avatar_id: a.id }, { size: 'avatar-md' });
      return `<div class="skin-option avatar-option${prefs.avatar_id === a.id ? ' is-selected' : ''}" data-avatar-id="${escapeHtml(a.id)}">
        <label>
          <input type="radio" name="avatar_id" value="${escapeHtml(a.id)}" ${prefs.avatar_id === a.id ? 'checked' : ''}>
          <div class="avatar-card-inner">
            ${preview}
            <div class="avatar-card-info">
              <strong class="avatar-card-label">${escapeHtml(a.label)}</strong>
              ${a.desc ? `<span class="avatar-card-desc muted small">${escapeHtml(a.desc)}</span>` : ''}
            </div>
          </div>
        </label>
      </div>`;
    };

    const roleAvatarCards = roleAvatars.map(renderAvatarCard).join('\n');
    const monogramAvatarCards = monogramAvatars.map(renderAvatarCard).join('\n');

    const referralInfo = getReferralInfo(user.id);
    const refCode = (referralInfo.codes[0] || {}).code || '';
    const refUses = referralInfo.totalUsages;
    const entitlements = listEntitlements(user.id);
    const refUsesLabel = `${refUses} use${refUses === 1 ? '' : 's'} so far.`;

    const content = `
      ${pageHeader('Settings', 'Make the workspace yours and set your study target.')}
      ${flashBlock(url.searchParams.get('ok'), url.searchParams.get('err'))}
      <form method="post" action="/settings" class="stack" id="settingsForm">
        <section class="panel" id="avatars">
          <h2>Profile & Avatar Studio</h2>
          <div class="row" style="margin-bottom:1.4rem;">
            <label style="flex:2">Display name
              <input type="text" name="name" value="${escapeHtml(user.name || '')}" maxlength="120" autocomplete="name">
            </label>
            <label style="flex:2">Email
              <input type="text" value="${escapeHtml(user.email)}" disabled>
            </label>
          </div>

          <div class="avatar-active-preview-banner">
            <div class="avatar-preview-display" id="activeAvatarPreview">
              ${avatarHtml(user, { size: 'avatar-xl' })}
            </div>
            <div class="avatar-preview-meta">
              <h3 style="margin:0 0 0.2rem;">Active Profile Avatar</h3>
              <p class="muted small" style="margin:0 0 0.45rem;">Your avatar appears in the topbar, study leaderboard, spaced retrieval decks, and certificate of readiness.</p>
              <div class="avatar-preview-badges">
                <span class="role-pill role-${escapeHtml(user.role)}">${escapeHtml(user.role)}</span>
                <span class="badge badge-accent" id="activeAvatarName">${escapeHtml(avatars().find(a => a.id === prefs.avatar_id)?.label || 'Active Preset')}</span>
              </div>
            </div>
          </div>

          <h3 style="margin-top:1.6rem;display:flex;align-items:center;gap:0.5rem;">
            <span>🛡️</span> Certification & Tech Role Archetypes
          </h3>
          <p class="muted small">High-contrast, razor-sharp SVG vector avatars designed for cloud, security, and developer certifications.</p>
          <div class="avatar-studio-grid">${roleAvatarCards}</div>

          <h3 style="margin-top:1.6rem;display:flex;align-items:center;gap:0.5rem;">
            <span>✨</span> Monogram Gradients
          </h3>
          <p class="muted small">Clean, modern letter marks rendered with your initials on vivid radial gradients.</p>
          <div class="avatar-studio-grid">${monogramAvatarCards}</div>

          <div class="custom-avatar-url-block" style="margin-top:1.5rem;padding-top:1.2rem;border-top:1px dashed var(--border);">
            <h3 style="display:flex;align-items:center;gap:0.5rem;"><span>🌐</span> Custom Avatar Image URL</h3>
            <p class="muted small">Optional: Use any direct HTTPS image link (e.g. GitHub profile or Gravatar photo). Leave empty to use your selected archetype above.</p>
            <div class="row">
              <input type="url" name="avatar_url" placeholder="https://github.com/your-username.png" value="${escapeHtml(user.avatar_url || '')}" style="flex:1;">
            </div>
          </div>
        </section>

        ${studentPanel}

        <section class="panel">
          <h2>Design</h2>
          <p class="muted small">The shape: corner radius, spacing and type voice. Each design is a complete look, not a colour swap. Pick one; it is saved to your account and applied on every device.</p>
          <div class="design-grid">${designCards}</div>
        </section>

        <section class="panel">
          <h2>Colour theme</h2>
          <p class="muted small">The palette and whether the screen is light or dark. It works with any design above - a dark theme with a light design, or the other way round. Choose Circadian to follow the sun automatically.</p>
          <div class="theme-grid">${themeCards}</div>
          <h2 style="margin-top:1.2rem">Accent</h2>
          <p class="muted small">The highlight colour: buttons, links, the active state.</p>
          <div class="skin-grid">${accentCards}</div>
          <h2 style="margin-top:1.2rem">Density</h2>
          <p class="muted small">How much room lists and cards take up. Compact fits more exams on screen; comfortable is the roomier default.</p>
          <div class="skin-grid">
            <label class="skin-option${prefs.density !== 'compact' ? ' is-selected' : ''}">
              <input type="radio" name="density" value="comfortable" ${prefs.density !== 'compact' ? 'checked' : ''}>
              <span class="skin-name">Comfortable</span>
              <span class="muted small">Generous spacing. The default.</span>
            </label>
            <label class="skin-option${prefs.density === 'compact' ? ' is-selected' : ''}">
              <input type="radio" name="density" value="compact" ${prefs.density === 'compact' ? 'checked' : ''}>
              <span class="skin-name">Compact</span>
              <span class="muted small">Tighter lists and cards, so more fits at once.</span>
            </label>
          </div>
          <h2 style="margin-top:1.2rem">Font</h2>
          <p class="muted small">The reading voice across the whole site. Serif suits long lessons; Readable widens letterforms and spacing for tired eyes.</p>
          <div class="skin-grid">
            <label class="skin-option${prefs.font !== 'serif' && prefs.font !== 'readable' ? ' is-selected' : ''}">
              <input type="radio" name="font" value="sans" ${prefs.font !== 'serif' && prefs.font !== 'readable' ? 'checked' : ''}>
              <span class="skin-name">Sans</span>
              <span class="muted small">Clean system sans. The default.</span>
            </label>
            <label class="skin-option${prefs.font === 'serif' ? ' is-selected' : ''}">
              <input type="radio" name="font" value="serif" ${prefs.font === 'serif' ? 'checked' : ''}>
              <span class="skin-name">Serif</span>
              <span class="muted small">A serif reading voice for lessons.</span>
            </label>
            <label class="skin-option${prefs.font === 'readable' ? ' is-selected' : ''}">
              <input type="radio" name="font" value="readable" ${prefs.font === 'readable' ? 'checked' : ''}>
              <span class="skin-name">Readable</span>
              <span class="muted small">Wide letterforms, extra spacing.</span>
            </label>
          </div>
        </section>

        <section class="panel">
          <h2>Study plan</h2>
          <div class="row">
            <label>Target days
              <input type="number" name="target_days" min="1" max="120" value="${Number(prefs.target_days) || 7}">
            </label>
            <label>Exam date (optional)
              <input type="date" name="exam_date" value="${escapeHtml(prefs.exam_date || '')}">
            </label>
          </div>
          <label class="checkbox"><input type="checkbox" name="auto_complete" value="1" ${prefs.auto_complete ? 'checked' : ''}> Auto-complete a lesson once every task is done and I score 80%+ on its quiz</label>
        </section>

        <section class="panel">
          <h2>Time accommodation</h2>
          <p class="muted small">Extra time on timed mocks and case studies. Chosen once and applied to every timed attempt you sit.</p>
          <div class="skin-grid">
            <label class="skin-option${prefs.time_accommodation === 'none' ? ' is-selected' : ''}">
              <input type="radio" name="time_accommodation" value="none" ${prefs.time_accommodation === 'none' ? 'checked' : ''}>
              <span class="skin-name">Standard time</span>
              <span class="muted small">The exam's published time limit.</span>
            </label>
            <label class="skin-option${prefs.time_accommodation === 'time-and-half' ? ' is-selected' : ''}">
              <input type="radio" name="time_accommodation" value="time-and-half" ${prefs.time_accommodation === 'time-and-half' ? 'checked' : ''}>
              <span class="skin-name">Time and a half</span>
              <span class="muted small">1.5× the published limit.</span>
            </label>
            <label class="skin-option${prefs.time_accommodation === 'double-time' ? ' is-selected' : ''}">
              <input type="radio" name="time_accommodation" value="double-time" ${prefs.time_accommodation === 'double-time' ? 'checked' : ''}>
              <span class="skin-name">Double time</span>
              <span class="muted small">2× the published limit.</span>
            </label>
            <label class="skin-option${prefs.time_accommodation === 'untimed' ? ' is-selected' : ''}">
              <input type="radio" name="time_accommodation" value="untimed" ${prefs.time_accommodation === 'untimed' ? 'checked' : ''}>
              <span class="skin-name">Untimed</span>
              <span class="muted small">No clock, no auto-submit.</span>
            </label>
          </div>
        </section>

        <div class="page-actions"><button class="btn btn-primary" type="submit">Save settings</button></div>
      </form>

      <!-- The save bar. The changes are applied to the page as soon as they
           are made, so the learner can see them; this bar is where they keep
           them. It appears the moment something changes, and it is always
           within reach. -->
      <div class="settings-save-bar" id="settingsSaveBar">
        <span class="muted small">Your changes are applied on this page. Save them to keep them on every device.</span>
        <div class="settings-save-actions">
          <button class="btn btn-ghost" type="button" data-settings-discard>Discard</button>
          <button class="btn btn-primary" type="button" data-settings-save>Save changes</button>
        </div>
      </div>

      <section class="panel">
        <div class="panel-row">
          <h2>Email</h2>
          ${user.email_verified_at
            ? badge('Confirmed', 'ok')
            : badge('Not confirmed', 'warn')}
        </div>
        ${user.email_verified_at
          ? `<p class="muted small">Confirmed ${escapeHtml(String(user.email_verified_at).slice(0, 10))}.</p>`
          : `<p class="muted small">We have not confirmed that ${escapeHtml(user.email)} really belongs to you.
             Confirmation stops other people from signing in with your address.</p>
             <form method="post" action="/resend-verification" class="inline-form">
               <button class="btn btn-ghost" type="submit">Send confirmation link</button>
             </form>`}
      </section>

      <section class="panel">
        <h2>Your plan</h2>
        ${entitlements.length ? `<p class="muted small">What you have paid for, and what it unlocks.</p>
        <ul class="price-includes">
          ${entitlements.map((e) => `<li>${e.scope === 'exam'
    ? `The timed mock, the verdict and the printable readiness certificate for <strong>${escapeHtml(e.exam_id || '')}</strong>`
    : e.scope === 'all'
      ? 'Every exam, for a year'
      : 'A self-hosted licence'}${e.ends_at ? ` <span class="muted small">until ${escapeHtml(String(e.ends_at).slice(0, 10))}</span>` : ''}</li>`).join('\n          ')}
        </ul>`
    : `<p class="muted small">Free on every exam: the lessons, the first 20% of the question bank, the practice draws, the Recall deck, the first case studies, and one timed mock per exam every week. The Sprint Pack adds the whole bank, every case study and unlimited mocks for one exam, with the printable readiness certificate.</p>`}
        <div class="quiz-actions">
          <a class="btn btn-primary btn-sm" href="/pricing">See the plans</a>
          <a class="btn btn-ghost btn-sm" href="/pricing/orders">Your orders</a>
        </div>
      </section>

      <section class="panel">
        <h2>Referrals</h2>
        <p class="muted small">Share your code. A learner's first Sprint Pack gets <strong>20% off</strong>
        (15% off anything else), plus an extra mock on the exam they buy; every purchase after that gets <strong>5% off</strong>. You earn credit towards your own
        next order from every friend who pays.</p>
        <div class="row">
          <label style="flex:2">Your referral code
            <input type="text" id="referral-code" value="${escapeHtml(refCode)}" placeholder="No code yet" readonly>
          </label>
          <button type="button" class="btn btn-primary" id="referral-generate" style="align-self:flex-end">${refCode ? 'Copy code' : 'Generate my code'}</button>
        </div>
        <p class="muted small" id="referral-note">${refCode ? escapeHtml(refUsesLabel) : 'Generate a code to start sharing.'}</p>
        <p><a class="btn btn-ghost" href="/referral">Open your referral page — your link, the words to send with it, and what you have earned</a></p>
      </section>

      <section class="panel">
        <h2>Password</h2>
        <form method="post" action="/account/password" class="stack">
          <label>Current password
            <input type="password" name="current_password" autocomplete="current-password" maxlength="200" required>
          </label>
          <div class="row">
            <label style="flex:1">New password
              <input type="password" name="password" autocomplete="new-password" minlength="8" maxlength="200" required>
            </label>
            <label style="flex:1">Confirm new password
              <input type="password" name="confirm" autocomplete="new-password" minlength="8" maxlength="200" required>
            </label>
          </div>
          <p class="muted small">Changing your password signs out every other device.</p>
          <div class="page-actions"><button class="btn btn-primary" type="submit">Change password</button></div>
        </form>
        <p class="muted small"><a href="/forgot-password">Forgot your password?</a></p>
      </section>

      <section class="panel">
        <h2>Your data</h2>
        <p class="muted small">Download everything this site holds about you — profile, progress, quiz
        results and review history — as a single JSON file. Passwords and session keys are never included.</p>
        <a class="btn btn-ghost" href="/account/export" download="certforge-export.json">Download my data</a>
      </section>
      ${appScripts()}`;

    sendHtml(res, layout({
      title: 'Settings', user, active: 'settings', content,
      meta: { description: 'Your CertForge profile, appearance, exam date, study preferences, password and data export.' },
    }));
  });

  // ---- data export (GDPR-style "portability") --------------------------------------
  router.get('/account/export', (req, res) => {
    const user = requireUser(req, res);
    if (!user) return;
    const id = user.id;
    const exportData = {
      exported_at: new Date().toISOString(),
      account: {
        email: user.email, name: user.name, role: user.role, status: user.status,
        created_at: null, email_verified_at: user.email_verified_at || null,
      },
      preferences: getPrefs(id),
      enrollments: all(
        `SELECT c.slug, c.title, e.created_at FROM enrollments e
           JOIN courses c ON c.id = e.course_id WHERE e.user_id = ?`, id),
      lesson_progress: all(
        'SELECT lesson_id, completed, watched_pct, notes, updated_at FROM lesson_progress WHERE user_id = ?', id),
      task_progress: all(
        `SELECT t.id AS task_id, t.text, tp.done FROM task_progress tp
           JOIN lesson_tasks t ON t.id = tp.task_id WHERE tp.user_id = ?`, id),
      quiz_attempts: all(
        `SELECT lesson_id, score, total, answers, created_at FROM quiz_attempts
          WHERE user_id = ? ORDER BY id`, id),
      flashcard_reviews: all(
        'SELECT flashcard_id, known, level, reps, due_at, reviewed_at FROM flashcard_reviews WHERE user_id = ?', id),
      habit_logs: all('SELECT habit_id, day, done FROM habit_logs WHERE user_id = ? ORDER BY day', id),
      activity: all('SELECT day, minutes FROM activity WHERE user_id = ? ORDER BY day', id),
    };
    res.writeHead(200, {
      'content-type': 'application/json; charset=utf-8',
      'content-disposition': 'attachment; filename="certforge-export.json"',
      'cache-control': 'no-store',
    });
    res.end(JSON.stringify(exportData, null, 2));
  });

  router.post('/settings', (req, res, { body }) => {
    const user = requireUser(req, res);
    if (!user) return;
    const name = String(body.name || '').trim().slice(0, 120);
    if (name) run('UPDATE users SET name = ? WHERE id = ?', name, user.id);

    const themeIds = new Set(themes().map((t) => t.id));
    const accentIds = new Set(accents().map((a) => a.id));
    const avatarIds = new Set(avatars().map((a) => a.id));
    const designIds = new Set(designs().map((d) => d.id));
    // The saved preferences, so the handler can tell what changed. This was
    // missing, and every save threw "prefs is not defined" - which is why
    // choosing a theme appeared to do nothing.
    const prefs = getPrefs(user.id);

    let target = Math.round(Number(body.target_days) || 7);
    target = Math.max(1, Math.min(120, target));
    const examDateRaw = String(body.exam_date || '').trim();
    const examDate = /^\d{4}-\d{2}-\d{2}$/.test(examDateRaw) ? examDateRaw : null;

    // Choosing a design also picks the accent that goes with it, so the two
    // never fight. Changing the design later moves the accent with it; the
    // accent picker can still override afterwards.
    const chosenDesign = designs().find((d) => d.id === body.design);
    const designChanged = chosenDesign && chosenDesign.id !== prefs.design;
    const accentId = accentIds.has(body.accent) ? body.accent : 'default';

    // The design decides the shape, the theme decides the palette, the accent
    // decides the highlight. When a learner picks a design, the palette and
    // the accent that go with it are selected too - in the page, where they
    // can see it happen - and the server saves exactly what is on screen.
    const designId = designIds.has(body.design) ? body.design : DEFAULT_DESIGN;

    const accommodation = body.time_accommodation;
    const validAccommodation = ['none', 'time-and-half', 'double-time', 'untimed'].includes(accommodation) ? accommodation : 'none';

    const nameRaw = String(body.name || '').trim();
    if (nameRaw && nameRaw.length <= 120 && nameRaw !== user.name) {
      run('UPDATE users SET name = ? WHERE id = ?', nameRaw, user.id);
    }
    const avatarUrlRaw = String(body.avatar_url || '').trim();
    if (avatarUrlRaw && /^https?:\/\//i.test(avatarUrlRaw)) {
      run('UPDATE users SET avatar_url = ? WHERE id = ?', avatarUrlRaw, user.id);
    } else if (body.avatar_url !== undefined && !avatarUrlRaw) {
      run('UPDATE users SET avatar_url = NULL WHERE id = ?', user.id);
    }

    savePrefs(user.id, {
      theme: themeIds.has(body.theme) ? body.theme : DEFAULT_THEME,
      accent: accentIds.has(body.accent) ? body.accent : 'default',
      avatar_id: avatarIds.has(body.avatar_id) ? body.avatar_id : 'initials',
      design: designId,
      target_days: target,
      exam_date: examDate,
      auto_complete: body.auto_complete ? 1 : 0,
      time_accommodation: validAccommodation,
      ...(body.density !== undefined ? { density: normalizeDensity(body.density) } : {}),
      ...(body.font !== undefined ? { font: normalizeFont(body.font) } : {}),
    });
    redirect(res, safeSettingsNext(body.next) + '?ok=' + encodeURIComponent('Settings saved.'));
  });

  // ---- focus timer: log elapsed minutes into the same activity table ----
  router.post('/activity', (req, res, { body }) => {
    const user = currentUser(req);
    if (!user) {
      res.writeHead(401, { 'content-type': 'application/json' }).end(JSON.stringify({ ok: false, error: 'Sign in first' }));
      return;
    }
    const minutes = Math.max(0, Math.min(240, Math.round(Number(body.minutes) || 0)));
    if (minutes) logActivity(user.id, minutes);
    res.writeHead(200, { 'content-type': 'application/json' }).end(JSON.stringify({ ok: true, minutes }));
  });

  // ---- daily habit check-ins ----
  router.post('/habits/:id/toggle', (req, res, { params, body }) => {
    const user = currentUser(req);
    if (!user) {
      res.writeHead(401, { 'content-type': 'application/json' }).end(JSON.stringify({ ok: false, error: 'Sign in first' }));
      return;
    }
    const day = /^\d{4}-\d{2}-\d{2}$/.test(String(body.day || '')) ? String(body.day) : new Date().toISOString().slice(0, 10);
    const value = body.done === true || body.done === 'true' || body.done === '1' ? 1 : 0;
    setHabit(user.id, String(params.id), day, value);
    if (value) logActivity(user.id, 2);
    res.writeHead(200, { 'content-type': 'application/json' }).end(JSON.stringify({ ok: true, done: !!value }));
  });

  // ---- widget toggle preferences ----------------------------------------------
  // ---- student verification ----
  router.post('/settings/student-verify', (req, res) => {
    const user = requireUser(req, res);
    if (!user) return;
    if (!isEduEmail(user.email)) {
      return redirect(res, '/settings?err=Your%20account%20email%20is%20not%20recognised%20as%20an%20EDU%20domain.%20Contact%20support%20to%20be%20approved%20on%20evidence.');
    }
    const band = bandForRequest(req).band;
    const result = verifyStudent(user.id, band);
    return redirect(res, `/settings?ok=You%20are%20now%20a%20verified%20student%20(${result.pct}%25%20off%20your%20next%20Sprint%20Pack%20and%20All-Access%2C%20forever)`);
  });

  router.post('/settings/widgets', (req, res, { body }) => {
    const user = requireUser(req, res);
    if (!user) return;
    saveWidgetPrefs(user.id, body);
    res.writeHead(200, { 'content-type': 'application/json' }).end(JSON.stringify({ ok: true }));
  });

  // ---- referral codes ----
  router.post('/settings/referral', (req, res) => {
    const user = currentUser(req);
    if (!user) {
      res.writeHead(401, { 'content-type': 'application/json' }).end(JSON.stringify({ ok: false, error: 'Sign in first' }));
      return;
    }
    const code = generateReferralCode(user.id);
    res.writeHead(200, { 'content-type': 'application/json' }).end(JSON.stringify({ ok: true, code }));
  });

  // ---- discount quote ----
  //
  // This is a QUOTE, not a discount. It used to write a discount row, which
  // meant any signed-in learner could mint a discount for any exam id with
  // no code and no payment - and, worse, burn their own first-purchase rate
  // by asking what it would cost. The discount is applied and recorded when
  // an order is created, and nowhere else.
  router.post('/settings/discount', (req, res, { body }) => {
    const user = currentUser(req);
    if (!user) {
      res.writeHead(401, { 'content-type': 'application/json' }).end(JSON.stringify({ ok: false, error: 'Sign in first' }));
      return;
    }
    const { examId, band } = body || {};
    if (!examId) {
      res.writeHead(400, { 'content-type': 'application/json' }).end(JSON.stringify({ ok: false, error: 'examId required' }));
      return;
    }
    const exam = get('SELECT id FROM exams WHERE id = ?', String(examId));
    if (!exam) {
      res.writeHead(404, { 'content-type': 'application/json' }).end(JSON.stringify({ ok: false, error: 'Unknown exam' }));
      return;
    }
    const wanted = band || 'A';
    if (!BAND_PRICES_MINOR[wanted]) {
      res.writeHead(400, { 'content-type': 'application/json' }).end(JSON.stringify({ ok: false, error: `Unknown price band: ${wanted}` }));
      return;
    }
    const { percent, isFirstPurchase } = referralPercent(user.id, examId);
    const baseMinor = BAND_PRICES_MINOR[wanted];
    const discountMinor = Math.min(Math.round((baseMinor * percent) / 100), Math.round(baseMinor * 0.30));
    res.writeHead(200, { 'content-type': 'application/json' }).end(JSON.stringify({
      ok: true, percent, isFirstPurchase, baseMinor, discountMinor, finalMinor: baseMinor - discountMinor,
    }));
  });
}
