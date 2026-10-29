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

const trueDefects = [];
const falsePositives = [];

for (const file of files) {
  const bank = JSON.parse(fs.readFileSync(path.join(DIR, file), 'utf8'));
  for (const [mi, m] of (bank.modules || []).entries()) {
    for (const [li, l] of (m.lessons || []).entries()) {
      for (const [qi, q] of (l.questions || []).entries()) {
        const key = keyOf(q);
        const best = bestExplanationOptions(q, key);
        if (best?.suspect) {
          const reasons = q.optionReasons || q.r || [];
          const kReason = String(reasons[key[0]] || '');
          const tReason = String(reasons[best.top] || '');
          const expl = String(q.explanation || '');
          
          // Does the keyed option text actually match the "Correct:" reason?
          // If the reason for the key mentions words from the top option instead of the keyed option, it is misaligned!
          const kOptTokens = tokens(q.options[key[0]]);
          const tOptTokens = tokens(q.options[best.top]);
          const kReasonTokens = tokens(kReason);

          // If kReason shares more tokens with tOpt than with kOpt:
          const kReasonMatchesTOpt = [...tOptTokens].filter(x => kReasonTokens.has(x)).length;
          const kReasonMatchesKOpt = [...kOptTokens].filter(x => kReasonTokens.has(x)).length;

          if (kReasonMatchesTOpt > kReasonMatchesKOpt && kReasonMatchesTOpt >= 2) {
            trueDefects.push({
              file,
              moduleIndex: mi,
              lessonIndex: li,
              questionIndex: qi,
              prompt: q.prompt,
              currentKey: key[0],
              suggestedKey: best.top,
              currentOption: q.options[key[0]],
              suggestedOption: q.options[best.top],
              keyReason: kReason,
              explanation: expl
            });
          } else {
            falsePositives.push({ file, prompt: q.prompt });
          }
        }
      }
    }
  }
}

console.log('Total suspects analyzed:', trueDefects.length + falsePositives.length);
console.log('True defects (where reason literally describes the other option):', trueDefects.length);
console.log('False positives (where explanation merely discusses wrong options):', falsePositives.length);
console.log('\nSample true defects:');
console.log(JSON.stringify(trueDefects.slice(0, 5), null, 2));
