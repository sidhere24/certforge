// Scan every question in the bank for a disagreement between the correct
// option and its own explanation.
//
// The failure mode this catches: the polish rewords the correct option into a
// different concept ("Active" -> "Standby state") but leaves the explanation
// describing the old answer, so the explanation now contradicts the key. The
// validator cannot see that; a learner can.
//
// Usage: node tools/scan-explanation-consistency.mjs [--file=path]
import fs from 'node:fs';
import path from 'node:path';

const STOP = new Set(['a','an','the','to','of','and','or','in','on','for','with','is','are','that','this','it','as','be','by','at','from','which','when','you','your','not','no','so','if','can','will','each','other','most','also','than','then','there','these','those','been','being','does','do','use','used','using','into','out','one','two','new','same','only','more','less','such','both','all','any','how','what','why','where','while','after','before','because','about','over','under','between','during','through','each','per','via','yet','still','even','much','many','some','each','every','must','should','would','could','may','might','shall','need','needs','make','makes','made','get','gets','set','sets','run','runs','running','call','calls','provide','provides','provided','allows','allow','helps','help','means','mean','means','used','uses','using','based','given','when','where','which','who','what','why','how','all','any','most','least','first','second','third','last','next','previous','current','new','old','good','bad','best','better','worst','large','small','high','low','fast','slow','easy','hard','simple','complex','different','same','similar','various','several','many','few','most','other','another','such','own','own','per','via','etc','eg','ie','vs','non','pre','post','mid','anti','multi','semi','auto','micro','meta','sub','sup','trans','inter','intra','ex','en','de','re','co','un','in','im','il','ir','id','ie','ic','in','ig','it','ia','iv','ix','iz']);
const tokens = (s) => new Set(String(s || '').toLowerCase().replace(/[^a-z0-9+#-]+/g, ' ').split(/\s+/).filter((w) => w && !STOP.has(w) && w.length > 2));

const target = process.argv.includes('--file')
  ? [process.argv[process.argv.indexOf('--file') + 1]]
  : fs.readdirSync('seed/courses').filter((f) => f.endsWith('.json')).map((f) => path.join('seed', 'courses', f));

let checked = 0;
let suspect = 0;
for (const f of target) {
  const j = JSON.parse(fs.readFileSync(f, 'utf8'));
  for (const m of j.modules || []) {
    for (const l of m.lessons || []) {
      for (const q of l.questions || []) {
        checked += 1;
        const correct = (q.options || [])[q.correct];
        const expl = String(q.explanation || '');
        if (typeof correct !== 'string' || !expl) continue;
        const optTokens = [...tokens(correct)];
        if (!optTokens.length) continue;
        const explTokens = tokens(expl);
        const hits = optTokens.filter((t) => explTokens.has(t)).length;
        const ratio = hits / optTokens.length;
        // A short answer ("Active") can legitimately be described in the
        // explanation without repeating the word, so only flag a real
        // disagreement: none of the answer's key terms appear at all.
        if (ratio === 0 && optTokens.length >= 1 && explTokens.size >= 6) {
          suspect += 1;
          console.log(`  ${path.basename(f)} > ${m.title} > ${l.title}`);
          console.log(`     correct option: ${JSON.stringify(correct.slice(0, 70))}`);
          console.log(`     explanation  : ${JSON.stringify(expl.slice(0, 110))}`);
        }
      }
    }
  }
}
console.log(`\nchecked ${checked} questions`);
console.log(suspect === 0 ? 'no option/explanation disagreements found' : `${suspect} question(s) where the explanation never mentions the correct answer`);
