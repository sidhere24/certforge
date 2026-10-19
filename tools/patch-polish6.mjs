import fs from 'node:fs';
const p = 'tools/polish-exam.mjs';
let s = fs.readFileSync(p, 'utf8');

const oldBlock = `    if (overlap(before, after) < 0.5) {
      q.options[q.correct] = before;
      restored += 1;
      console.log(\`      restored a drifted correct option: "\${after.slice(0, 60)}" -> "\${before.slice(0, 60)}"\`);
    }`;

const newBlock = `    if (overlap(before, after) < 0.5) {
      // The decisive test: does the question now CONTRADICT itself? The
      // explanation names the old answer while the option says something else
      // ("Active" in the explanation, "Standby state" as the option) - that is
      // broken, and the baseline wording is restored. If the explanation names
      // the NEW answer, the rewrite is consistent and legitimate: the model
      // re-framed the question around the same fact, and that stays.
      const expl = String(q.explanation || '').toLowerCase();
      const oldNamed = keyTokens(before).some((t) => expl.includes(t));
      const newNamed = keyTokens(after).some((t) => expl.includes(t));
      if (oldNamed && !newNamed) {
        q.options[q.correct] = before;
        restored += 1;
        console.log(\`      restored a self-contradicting answer: "\${after.slice(0, 50)}" -> "\${before.slice(0, 50)}"\`);
      }
    }`;

if (!s.includes(oldBlock)) {
  console.log('MARKER NOT FOUND - the drift block has moved; check the file');
  process.exit(1);
}
s = s.replace(oldBlock, newBlock);

// keyTokens: the content words of an answer, used to ask "does the explanation
// talk about this?"
if (!s.includes('function keyTokens(')) {
  s = s.replace('function overlap(before, after) {', `function keyTokens(s) {
  const STOPW = new Set(['a','an','the','to','of','and','or','in','on','for','with','is','are','that','this','it','as','be','by','at','from','which','when','you','your','not','no','so','if','can','will','each','other','most','also','than','then','there','these','those','been','being','does','do','use','used','using','into','out','one','two','new','same','only','more','less','such','both','all','any','how','what','why','where','while','after','before','because','about','over','under','between','during','through','per','via','yet','still','even','much','many','some','every','must','should','would','could','may','might','need','make','get','set','run','call','provide','allow','help','mean','based','given','first','second','third','last','next','current','old','good','best','better','large','small','high','low','fast','slow','easy','hard','simple','complex','different','similar','various','several','few','another','own','etc','way','time','point','case','part','end','side','fact','reason','result','value','state','level','type','kind','form','order','number','level']);
  return String(s || '').toLowerCase().replace(/[^a-z0-9+#-]+/g, ' ').split(/\\s+/).filter((w) => w && !STOPW.has(w) && w.length > 2);
}

function overlap(before, after) {`);
}
fs.writeFileSync(p, s);
console.log('drift rule sharpened: restore only on a self-contradicting answer');
