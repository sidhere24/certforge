import fs from 'node:fs';
import path from 'node:path';

const DIR = 'seed/courses';
const files = fs.readdirSync(DIR).filter(f => f.endsWith('.json'));

const STOP = new Set(('a an the to of and or in on for with is are was were that this it as be by at from which when you your not no so if can will each other most also than then there these those been being does do use used using into out one two new same only more less such both all any how what why where while after before because about over under between during through per via yet still even much many some every must should would could may might shall need needs make makes made get gets set sets run runs running call calls provide provides provided allows allow helps help means mean based given who first second third last next previous current good bad best better worst large small high low fast slow easy hard simple complex different similar various several few another own etc eg ie vs non pre post mid anti multi semi auto micro meta sub sup trans inter intra ex en de re co un im il ir id ic ig ia iv ix iz').split(/\s+/));
const tokens = (s) => new Set(String(s || '').toLowerCase().replace(/[^a-z0-9+#-]+/g, ' ').split(/\s+/).filter((w) => w && !STOP.has(w) && w.length > 2));

function bestExplanationOptions(q, key) {
  const expl = String(q.explanation || '');
  if (!expl || !Array.isArray(q.options) || q.options.length < 2) return null;
  const e = tokens(expl);
  if (e.size < 5) return null;
  const scores = q.options.map((opt, i) => {
    const t = [...tokens(opt)];
    if (!t.length) return { i, score: 0 };
    return { i, score: t.filter((x) => e.has(x)).length / t.length };
  });
  const sorted = [...scores].sort((a, b) => b.score - a.score);
  const top = sorted[0];
  return {
    key,
    top: top.i,
    topScore: top.score,
    suspect: top.i !== key[0] && top.score >= 0.6 && top.score - (scores[key[0]]?.score || 0) >= 0.35,
    scores,
  };
}

function keyOf(q) {
  let multi = q.correctIndices ?? q.correct_indices;
  if (typeof multi === 'string') { try { multi = JSON.parse(multi); } catch { multi = []; } }
  const arr = Array.isArray(multi) ? multi : [];
  const cleaned = [...new Set(arr.map(Number).filter((n) => Number.isInteger(n)))];
  if (cleaned.length) return cleaned.sort((a, b) => a - b);
  return Number.isInteger(q.correct) ? [q.correct] : [];
}

const suspects = [];
for (const file of files) {
  const bank = JSON.parse(fs.readFileSync(path.join(DIR, file), 'utf8'));
  for (const m of bank.modules || []) {
    for (const l of m.lessons || []) {
      for (const q of l.questions || []) {
        const key = keyOf(q);
        const best = bestExplanationOptions(q, key);
        if (best?.suspect) {
          const reasons = q.optionReasons || q.r || [];
          suspects.push({
            file,
            prompt: q.prompt.slice(0, 80),
            key: key[0],
            top: best.top,
            keyedOpt: q.options[key[0]],
            topOpt: q.options[best.top],
            keyReason: reasons[key[0]],
            topReason: reasons[best.top],
            explanation: q.explanation.slice(0, 150)
          });
        }
      }
    }
  }
}
console.log('Total explanation_points_elsewhere suspects:', suspects.length);

// Check if any suspect has reasons that contradict the key!
const reasonsContradict = suspects.filter(s => {
  const kR = String(s.keyReason || '').toLowerCase();
  const tR = String(s.topReason || '').toLowerCase();
  return tR.startsWith('correct') && kR.startsWith('wrong');
});
console.log('Suspects where topReason is labeled Correct and keyReason is labeled Wrong:', reasonsContradict.length);
if (reasonsContradict.length > 0) {
  console.log('Sample reasons contradict:', JSON.stringify(reasonsContradict.slice(0, 3), null, 2));
}

// Check if the explanation explicitly says "The correct answer is [topOpt]" or similar
console.log('\nFirst 5 suspects generally:');
console.log(JSON.stringify(suspects.slice(0, 5), null, 2));
