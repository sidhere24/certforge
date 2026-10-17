// One-off conversion: Gemini SC-300 bank -> CertForge seed course definition.
// Raw input : %TEMP%\opencode\gemini\turn23-exams.min.json  (extracted from the Gemini share page)
// Output    : C:\CertForge\incoming\gemini\sc-300.incoming.json
//
// Why each step exists is commented next to the step. Nothing is invented:
// lesson text, options, explanations and per-option reasons come straight from
// the source. Only the presentation is adapted to the subset src/util.js can
// render (no markdown tables) plus the seed-file schema in seed/build-seed.js.
import fs from 'node:fs';

const SRC = 'C:\\Users\\HP\\AppData\\Local\\Temp\\opencode\\gemini\\turn23-exams.min.json';
const OUT = 'C:\\CertForge\\incoming\\gemini\\sc-300.incoming.json';

const j = JSON.parse(fs.readFileSync(SRC, 'utf8'));
const exam = j.exams[0];

// Our seed schema has no 4th-level module naming, and the live sc-300 course
// already owns three modules with almost the same names. Prefixing "in depth"
// keeps the two blocks distinguishable in the sidebar instead of showing two
// modules called "Implement an identity management solution".
const MODULE_TITLES = {
  'Module 1: Implement an Identity Management Solution': 'Identity management in depth',
  'Module 2: Implement an Authentication and Access Management Solution': 'Authentication and access management in depth',
  'Module 3: Implement Access Management for Applications': 'Application and API access in depth',
  'Module 4: Plan and Implement an Identity Governance Strategy': 'Identity governance in depth',
};

const isTableRow = (l) => /^\s*\|.*\|\s*$/.test(l);
const isTableSep = (l) => isTableRow(l) && l.trim().replace(/^\||\|$/g, '')
  .split('|').every((c) => /^:?-{2,}:?$/.test(c.trim()));
const cellsOf = (l) => l.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim());

// Markdown tables are NOT in the renderer subset (src/util.js), so a real table
// (header row + --- separator + data rows) becomes one bullet per data row:
//   - **first cell** - column2: value; column3: value
function tablesToBullets(text) {
  const lines = text.split('\n');
  const out = [];
  let i = 0;
  while (i < lines.length) {
    if (isTableRow(lines[i]) && i + 1 < lines.length && isTableSep(lines[i + 1])) {
      const header = cellsOf(lines[i]);
      i += 2;
      while (i < lines.length && isTableRow(lines[i])) {
        const c = cellsOf(lines[i]);
        const rest = c.slice(1)
          .map((v, n) => (header[n + 1] ? `${header[n + 1].toLowerCase()}: ${v}` : v))
          .filter(Boolean).join('; ');
        out.push(`- **${c[0]}**${rest ? ` - ${rest}` : ''}`);
        i += 1;
      }
      continue;
    }
    out.push(lines[i]);
    i += 1;
  }
  return out.join('\n');
}

// Several lessons draw architecture boxes with pipe characters. The renderer
// cannot draw them, so the whole run goes into a fenced code block, which the
// renderer does preserve exactly. Wrapping keeps the drawing readable instead of
// flattening it into one long - and wrong - line.
const artRuns = [];
const isRuleLine = (l) => /^\s*([-*_])(\s*\1){2,}\s*$/.test(l);
// A diagram line either has a pipe, is made only of box-drawing characters (the
// +---+ borders between the pipe rows), or is a bare [Node name] box label.
const isDiagramLine = (l) => l.includes('|')
  || /^\s*\[[^\]]+\]\s*$/.test(l)
  || (/^[\s+\-=_.<>()/\\:|v^]+$/.test(l) && l.trim().length >= 1 && !isRuleLine(l));
function fenceAsciiArt(text) {
  const lines = text.split('\n');
  const out = [];
  let run = [];
  const flush = () => {
    if (!run.length) return;
    // Only a real drawing is fenced: it must contain a pipe and span >1 line,
    // otherwise a stray character row would be turned into code by mistake.
    if (run.length > 1 && run.some((l) => l.includes('|'))) {
      artRuns.push(run.length);
      out.push('```', ...run.map((l) => l.replace(/\s+$/, '')), '```');
    } else {
      out.push(...run);
    }
    run = [];
  };
  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i];
    if (isDiagramLine(line)) { run.push(line); continue; }
    // A blank line inside a drawing (a vertical flow split into fragments) must
    // not cut the drawing in half: look ahead and keep the run alive if the next
    // real line is still part of it.
    if (!line.trim() && run.length) {
      let k = i + 1;
      while (k < lines.length && !lines[k].trim()) k += 1;
      if (k < lines.length && isDiagramLine(lines[k])) { run.push(line); continue; }
    }
    flush();
    out.push(line);
  }
  flush();
  return out.join('\n');
}

// The renderer flattens nested lists, and a deep indent would silently lose the
// nesting anyway, so de-indent deliberately rather than by accident.
const deIndent = (t) => t.split('\n').map((l) => (l.trim() ? l.replace(/^\s+/, '') : l)).join('\n');

// U+1D44B (mathematical italic X) stood in for a variable in the source text.
const fixSymbols = (t) => t.replace(/\u{1D44B}/gu, 'N');

function cleanContent(title, raw) {
  let text = fixSymbols(raw.replace(/\r\n?/g, '\n'));
  // Drop the leading "# Lesson title" line: the page already renders the lesson
  // title as its heading, so keeping it would show the title twice.
  const lines = text.split('\n');
  if (lines.length && lines[0].trim() === `# ${title}`.trim()) lines.shift();
  text = lines.join('\n');
  text = tablesToBullets(text);
  text = fenceAsciiArt(text);
  text = deIndent(text);
  return text.trim();
}

// A short teaser for lesson lists, taken from the "## Overview" paragraph and
// cut at a sentence end where possible so it never reads as if it were chopped.
function overviewOf(content) {
  const m = content.match(/##\s+Overview\s*\n+([^\n]+)/);
  const text = (m ? m[1] : content.split('\n').find((l) => l.trim() && !l.startsWith('#')) || '').trim();
  if (text.length <= 220) return text;
  const cut = text.slice(0, 220);
  const stop = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf('; '));
  return stop > 120 ? cut.slice(0, stop + 1) : `${cut.trimEnd()}...`;
}

// Study-time estimate for the "~N min" label on a lesson: ~40 words a minute
// once note-taking is included, rounded to 5 minutes, clamped 15..60. Derived
// from length only - it is a label, not a measurement.
const estMinutes = (content) => {
  const words = content.split(/\s+/).filter(Boolean).length;
  return Math.min(45, Math.max(10, Math.round((words / 30) / 5) * 5));
};

// Hands-on checklist per lesson, written for these lessons. The rest of the bank
// gives every lesson tasks, and the lesson checklist drives the "all tasks done"
// auto-complete rule, so a lesson without tasks is a lesson a learner cannot
// finish. Each line is something a person can actually do in a test tenant or
// write down from the lesson - none of it is decoration.
const TASKS = {
  'Configuring Microsoft Entra ID Tenant & Core Directory Objects': [
    'Add a custom domain in the Entra admin center and prove ownership with a TXT record',
    'Set the verified domain as primary and confirm the new UPN suffix is used for a new user',
    'Scope a Helpdesk Administrator to an Administrative Unit and check the role cannot touch other territories',
  ],
  'Hybrid Identity & Directory Synchronization Architecture': [
    'List two environments where Cloud Sync cannot be used and Connect Sync is required',
    'Write down which sync engine a tenant with a disconnected forest needs, and why',
    'Explain in one sentence what a staging server is for during a sync migration',
  ],
  'Authentication Strategies: PHS, PTA, and Federation': [
    'Pick the option for a tenant that must never store password hashes in the cloud, and say why',
    'Note the on-premises agent count and outbound ports your chosen option needs',
    'Explain why PTA fails closed when every agent is offline',
  ],
  'Modern Authentication: Passwordless, FIDO2, and Entra CBA': [
    'Rank Authenticator push, FIDO2 keys and certificate-based auth from weakest to strongest against phishing',
    'Find the authentication methods blade and enable FIDO2 for one test group',
    'State which of the three needs no extra hardware beyond the device itself',
  ],
  'Conditional Access Policies & Zero Trust Control Engine': [
    'Draft a policy that requires a compliant device for the finance group only',
    'Put that policy in report-only mode, sign in, and read the impact report before enforcing it',
    'Name the two break-glass accounts to exclude, and why they must stay excluded',
  ],
  'Microsoft Entra ID Protection & Risk-Based Policies': [
    'Write down which signals raise user risk and which raise sign-in risk',
    'Build a policy that forces a password change only at high user risk',
    'Explain the difference between the P1 and P2 risk detections you can act on',
  ],
  'App Registrations, Service Principals, and Enterprise Applications': [
    'Register an app, then open its Enterprise Application entry and compare the two views',
    'Add one delegated scope and one application role, and note which needs admin consent',
    'Explain what happens to the app registration when the enterprise app in one tenant is deleted',
  ],
  'Microsoft Entra Application Proxy': [
    'Draw the four request hops and mark the direction the connector opens the connection in',
    'Install a connector on a domain-joined server and confirm it appears in the portal',
    'List the outbound ports a connector needs and which one carries the application traffic',
  ],
  'API Protection & Managed Identities': [
    'Enable a system-assigned managed identity on a test VM',
    'Read a secret from Key Vault with that identity and no stored credential',
    'Decide between a system-assigned and a user-assigned identity for a two-VM workload',
  ],
  'Microsoft Entra Privileged Identity Management (PIM)': [
    'Make a Global Administrator eligible instead of permanent and record the settings you chose',
    'Activate the role and note whether justification, a ticket or MFA was demanded',
    'Attach an access review to that eligible assignment and pick the reviewer',
  ],
  'Microsoft Entra Entitlement Management & Access Packages': [
    'Create a catalog and add a security group and a Teams channel as resources',
    'Build an access package with a two-stage approval and a 90-day expiry',
    'Request the package as a test user and follow it through both approval stages',
  ],
  'Access Reviews & Identity Lifecycle Workflows': [
    'Run a one-off access review on a test group and apply the decisions',
    'Add a fallback reviewer and explain why manager-based reviews require one',
    'Build a Joiner workflow with a Temporary Access Pass task and run it for one test hire',
  ],
};

const modules = exam.modules.map((mod) => ({
  title: MODULE_TITLES[mod.title] || mod.title,
  summary: '',
  lessons: mod.lessons.map((lesson) => {
    const content = cleanContent(lesson.title, lesson.content);
    return {
      title: lesson.title,
      overview: overviewOf(content),
      content,
      est_minutes: estMinutes(content),
      tasks: TASKS[lesson.title] || [],
      questions: (lesson.questions || []).map((q) => ({
        prompt: q.question,
        options: q.options,
        correct: q.correct_index,
        difficulty: q.difficulty,
        explanation: q.explanation,
        // build-seed.js expects the "Correct:"/"Wrong:" house style and strips
        // the prefixes on import; the source says "Incorrect:".
        optionReasons: q.optionReasons.map((r) => r.replace(/^Incorrect:/i, 'Wrong:').replace(/^Correct\s*:/i, 'Correct:')),
      })),
    };
  }),
}));

const def = {
  exam: 'SC-300',
  slug: 'sc-300-identity-and-access-administrator',
  source: 'ai-gemini',
  title: `${exam.title}`,
  summary: '',
  description: '',
  modules,
};

// Report before writing so the transform is auditable.
const allQ = modules.flatMap((m) => m.lessons.flatMap((l) => l.questions));
console.log('modules', modules.length, '| lessons', modules.flatMap((m) => m.lessons).length, '| questions', allQ.length);
console.log('difficulty spread', JSON.stringify(allQ.reduce((a, q) => { a[q.difficulty] = (a[q.difficulty] || 0) + 1; return a; }, {})));
console.log('answer positions', JSON.stringify(allQ.reduce((a, q) => { a[q.correct] = (a[q.correct] || 0) + 1; return a; }, {})));
console.log('reasons per question wrong length:', allQ.filter((q) => q.optionReasons.length !== q.options.length).length);
console.log('leftover pipe char in content:', modules.flatMap((m) => m.lessons).filter((l) => l.content.includes('|')).length);
console.log('ascii-art runs fenced:', artRuns.length, 'line counts', JSON.stringify(artRuns));
const lessonsAll = modules.flatMap((m) => m.lessons);
console.log('lessons without authored tasks:', lessonsAll.filter((l) => !l.tasks.length).map((l) => l.title).join(' | ') || '(none)');
console.log('leftover non-ascii:', [...new Set(modules.flatMap((m) => m.lessons).flatMap((l) => [...l.content]).filter((c) => c.charCodeAt(0) > 126))].join(' '));

if (!process.argv.includes('--write')) { console.log('\nDRY RUN - pass --write to write', OUT); process.exit(0); }
fs.mkdirSync('C:\\CertForge\\incoming\\gemini', { recursive: true });
fs.writeFileSync(OUT, `${JSON.stringify(def, null, 2)}\n`, 'utf8');
console.log('\nwrote', OUT);
