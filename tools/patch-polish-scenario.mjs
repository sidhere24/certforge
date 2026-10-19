import fs from 'node:fs';
const p = 'tools/polish-exam.mjs';
let s = fs.readFileSync(p, 'utf8');

// A question that is already at target length but still reads as a flat recall
// item has not been polished in the way that matters. Make the "skip" test
// require a scenario as well, so a re-run lifts the scenario share instead of
// skipping exactly the questions that need the most work.
if (!s.includes('const SCENARIO_MARKER')) {
  s = s.replace(
    'function alreadyGood(q) {',
    `// A question only counts as finished when it also reads like an exam item:
// a role, a situation, a constraint - not a bare recall question.
const SCENARIO_MARKER = /\\b(you|your|company|organization|team|tenant|customer|department|administrator|engineer|analyst|consultant|architect|manager|developer|student|client|auditor|reviewer|manager|operator|owner)\\b/i;

function alreadyGood(q) {`);
  s = s.replace(
    "  if (rs.some((r) => String(r).length < 90)) return false;\n  return true;",
    "  if (rs.some((r) => String(r).length < 90)) return false;\n  if (!SCENARIO_MARKER.test(String(q.prompt || ''))) return false;\n  return true;");
  fs.writeFileSync(p, s);
  console.log('polish-exam.mjs: the skip test now requires a scenario, so re-runs lift the scenario share');
} else {
  console.log('already patched');
}
