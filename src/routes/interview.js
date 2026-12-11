// Interview Prep: role-based interview rehearsal in its own section, apart
// from exam preparation. Tracks are ordinary courses (seeded with exam NONE,
// slug ending -interview) so lessons, videos, interview panels, flashcards
// and progress all reuse the existing machinery; this page is the separate
// front door, organised by experience band rather than by vendor.

import { currentUser } from '../auth.js';
import { all } from '../db.js';
import { isInterviewCourse, listCourses } from '../queries.js';
import { escapeHtml, sendHtml } from '../util.js';
import { appScripts, emptyState, layout, pageHeader } from '../views.js';

const BANDS = [
  {
    name: 'Foundation',
    range: 'Fresher to 3 years',
    blurb: 'Everyday tickets explained slowly: read the sign-in log first, name the first broken step, fix only that, prove it with a fresh sign-in.',
  },
  {
    name: 'Practitioner',
    range: '3 to 8 years',
    blurb: 'Production depth: emergency rescue, leaver chains, passwordless enrolment, migrations, and designing a rollout for thousands of users.',
  },
  {
    name: 'Expert',
    range: '8+ years',
    blurb: 'Architecture and governance: designing the system, eliminating standing privilege, running risk as an operation, lifecycle as a programme.',
  },
];

// The headline of a December 2026 sample of eight Entra IAM postings —
// indicative interview weight, labelled as a sample wherever it appears.
const EMPLOYER_TOP = [
  ['Conditional Access design, tuning and safe rollout', '~40 of ~50'],
  ['MFA, passkeys/FIDO2, TAP and authentication methods', '~35'],
  ['PIM, privileged access and break-glass thinking', '~28'],
  ['Lifecycle, provisioning and hybrid identity', '~28'],
  ['PowerShell and Microsoft Graph automation', '~18'],
];

export function registerInterviewRoutes(router) {
  router.get('/interview', (req, res) => {
    const user = currentUser(req);
    const tracks = listCourses().filter(isInterviewCourse);
    const bandCards = BANDS.map((b) => `
      <div class="promise-card" style="display:block">
        <span class="promise-k">${escapeHtml(b.range)}</span>
        <strong style="display:block">${escapeHtml(b.name)}</strong>
        <span>${escapeHtml(b.blurb)}</span>
      </div>`).join('\n');

    const trackCards = tracks.map((t) => {
      const modules = all(
        `SELECT m.title, m.summary, COUNT(l.id) AS n
           FROM modules m LEFT JOIN lessons l ON l.module_id = m.id
          WHERE m.course_id = ? GROUP BY m.id ORDER BY m.position, m.id`,
        t.id,
      );
      const bandRows = modules.map((m) => `
        <div class="panel-row">
          <span><strong>${escapeHtml(m.title)}</strong><span class="muted small"> — ${escapeHtml(m.summary || '')}</span></span>
          <span class="muted small" style="white-space:nowrap">${m.n} lesson${m.n === 1 ? '' : 's'}</span>
        </div>`).join('\n');
      return `
      <section class="panel">
        <div class="panel-row">
          <h2 style="margin:0"><a href="/courses/${encodeURIComponent(t.slug)}">${escapeHtml(t.title)}</a></h2>
          <span class="muted small">${t.lesson_count} lessons · ${t.question_count} knowledge-check questions</span>
        </div>
        <p class="muted">${escapeHtml(t.summary || '')}</p>
        ${bandRows}
        <p style="margin-top:.6rem"><a class="btn btn-primary" href="/courses/${encodeURIComponent(t.slug)}">Open the track</a></p>
      </section>`;
    }).join('\n');

    const employerRows = EMPLOYER_TOP.map(([skill, freq]) => `<tr><td>${escapeHtml(skill)}</td><td class="mono">${escapeHtml(freq)}</td></tr>`).join('\n');
    const content = `
      ${pageHeader('Interview Prep', 'Rehearse the job, not just the exam. Role tracks organised by experience band, built from real support scenarios and current job postings.')}
      <div class="promise-grid" aria-label="Experience bands">${bandCards}</div>
      ${tracks.length ? trackCards : emptyState('First track in preparation', 'Role tracks are being prepared from scenario packs. The first one arrives here shortly.')}
      <section class="panel">
        <h2>What employers ask for most</h2>
        <p class="muted small">From a December 2026 review of around fifty Entra ID and IAM postings across India (Bengaluru, Hyderabad, Pune, Chennai, Noida, Kochi, remote-India) and global boards (US, UK/EU, remote). Five postings were read in full; the rest from detailed listings. Counts mean the posting explicitly asked for the skill — an indicative interview map, not a census of the whole market.</p>
        <table class="verdict-table">
          <thead><tr><th>Skill</th><th>Postings</th></tr></thead>
          <tbody>${employerRows}</tbody>
        </table>
        <p class="muted small">More role tracks — Intune, Exchange, SharePoint, SCCM, Okta and desktop support — are in preparation from the same scenario packs. Exam preparation stays in the Course Library; this section rehearses the interview itself.</p>
      </section>
      ${appScripts()}`;
    sendHtml(res, layout({ title: 'Interview Prep', user, active: 'interview', content }));
  });
}
