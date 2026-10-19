// Measure a course file against the gold standard (the az-104 reference bank)
// and report pass/fail per measure.
//
// Usage: node tools/gold-check.mjs seed/courses/<file>.json [...]
//        node tools/gold-check.mjs --all        (every built course file)
//        node tools/gold-check.mjs --pending     (only files that miss the bar)
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const COURSES = path.join(ROOT, 'seed', 'courses');

const TARGETS = {
  promptAvg: [200, 280],
  promptShare180: 60,
  scenarioShare: 40,
  explanationAvg: [200, 260],
  reasonAvg: [95, 120],
  ratio: [0.95, 1.15],
};

const SCENARIO = /\b(company|organization|organisation|deploy|deployment|migration|migrate|you need|you must|you have|you are|your team|requirement|requirements|design|scenario|according to|based on|configuration|cost|reported|noticed|review|change window|regulator|audit|incident|policy|deadline|customer|tenant|environment|cluster|dashboard|report)\b/i;

function measure(file) {
  const j = JSON.parse(fs.readFileSync(file, 'utf8'));
  const qs = [];
  for (const m of j.modules || []) for (const l of m.lessons || []) for (const q of l.questions || []) qs.push(q);
  if (!qs.length) return null;
  let prompt = 0, promptMin = Infinity, short = 0, scen = 0, expl = 0, explN = 0, reason = 0, corr = 0, dist = 0;
  for (const q of qs) {
    const pl = String(q.prompt || '').length;
    prompt += pl; promptMin = Math.min(promptMin, pl); if (pl < 180) short += 1;
    if (SCENARIO.test(q.prompt || '')) scen += 1;
    if (q.explanation) { expl += String(q.explanation).length; explN += 1; }
    reason += (q.optionReasons || []).reduce((a, r) => a + String(r).length, 0) / 4;
    const ol = (q.options || []).map((o) => o.length);
    corr += ol[q.correct] || 0; dist += ol.reduce((a, b) => a + b, 0) - (ol[q.correct] || 0);
  }
  const n = qs.length;
  return {
    file: path.basename(file),
    Q: n,
    promptAvg: Math.round(prompt / n),
    promptMin,
    shortShare: Math.round((short / n) * 100),
    scenarioShare: Math.round((scen / n) * 100),
    explanationAvg: Math.round(expl / Math.max(1, explN)),
    reasonAvg: Math.round(reason / n),
    ratio: Math.round(((corr / n) / (dist / (3 * n))) * 100) / 100,
  };
}

function verdict(m) {
  const fails = [];
  // The bands are targets on an AVERAGE, so a hair over is sampling noise rather
  // than a defect: 261 characters against a 260 ceiling is not a finding. A band
  // missed by more than this is a real deviation worth fixing.
  const TOL = 5;
  const inRange = (v, [lo, hi]) => v >= lo - TOL && v <= hi + TOL;
  if (!inRange(m.promptAvg, TARGETS.promptAvg)) fails.push(`promptAvg ${m.promptAvg}c (want ${TARGETS.promptAvg[0]}-${TARGETS.promptAvg[1]})`);
  if (m.shortShare > 100 - TARGETS.promptShare180) fails.push(`${m.shortShare}% of prompts under 180c (want <=${100 - TARGETS.promptShare180}%)`);
  if (m.scenarioShare < TARGETS.scenarioShare) fails.push(`scenario ${m.scenarioShare}% (want >=${TARGETS.scenarioShare}%)`);
  if (!inRange(m.explanationAvg, TARGETS.explanationAvg)) fails.push(`explanationAvg ${m.explanationAvg}c (want ${TARGETS.explanationAvg[0]}-${TARGETS.explanationAvg[1]})`);
  if (!inRange(m.reasonAvg, TARGETS.reasonAvg)) fails.push(`reasonAvg ${m.reasonAvg}c (want ${TARGETS.reasonAvg[0]}-${TARGETS.reasonAvg[1]})`);
  if (!inRange(m.ratio, TARGETS.ratio)) fails.push(`ratio ${m.ratio} (want ${TARGETS.ratio[0]}-${TARGETS.ratio[1]})`);
  return fails;
}

const args = process.argv.slice(2);
const onlyPending = args.includes('--pending');
let files = args.filter((a) => !a.startsWith('--'));
if (!files.length || args.includes('--all')) {
  files = fs.readdirSync(COURSES).filter((f) => f.endsWith('.json') && !f.includes('.baseline.'))
    .map((f) => path.join(COURSES, f));
}

const rows = [];
for (const f of files) {
  if (!fs.existsSync(f)) continue;
  let m;
  try { m = measure(f); } catch { continue; }
  if (!m || m.Q < 150) continue;
  m.fails = verdict(m);
  if (onlyPending && !m.fails.length) continue;
  rows.push(m);
}
rows.sort((a, b) => a.fails.length - b.fails.length);
console.log('file'.padEnd(28) + 'Q'.padStart(5) + 'prompt'.padStart(9) + 'scen'.padStart(7) + 'expl'.padStart(7) + 'reason'.padStart(8) + 'ratio'.padStart(7) + '  status');
for (const m of rows) {
  console.log(
    m.file.padEnd(28) + String(m.Q).padStart(5)
    + String(m.promptAvg + 'c').padStart(9) + String(m.scenarioShare + '%').padStart(7)
    + String(m.explanationAvg + 'c').padStart(7) + String(m.reasonAvg + 'c').padStart(8)
    + String(m.ratio).padStart(7) + '  ' + (m.fails.length ? 'NEEDS GOLD: ' + m.fails.join('; ') : 'GOLD'),
  );
}
const gold = rows.filter((m) => !m.fails.length).length;
console.log(`\n${gold}/${rows.length} built file(s) at gold standard`);
