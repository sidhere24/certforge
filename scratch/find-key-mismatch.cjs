const fs = require("fs");
const LABEL = /^(correct|right|true|wrong|incorrect|false)(?=\s*[:.\-–—]\s|\s*$)/i;
const isCorrect = (l) => l === "correct" || l === "right" || l === "true";

const files = ["ssc-cgl", "cat", "jee-main", "neet-ug", "gate-cs", "gate-me", "gate-ce", "upsc-gs1"];
for (const f of files) {
  const p = `C:\\CertForge\\seed\\courses\\${f}.json`;
  const def = JSON.parse(fs.readFileSync(p, "utf8"));
  for (const m of def.modules || []) {
    for (const l of m.lessons || []) {
      for (const q of l.questions || []) {
        const reasons = q.optionReasons || q.reasons || [];
        if (reasons.length !== (q.options || []).length) {
          console.log(`[LEN] ${f} :: ${l.title.slice(0, 45)} :: ${String(q.prompt).slice(0, 60)} reasons=${reasons.length} options=${(q.options || []).length}`);
          continue;
        }
        const labels = reasons.map((r) => { const mm = String(r).trim().match(LABEL); return mm ? mm[1].toLowerCase() : ""; });
        const marked = labels.map((x, i) => (isCorrect(x) ? i : -1)).filter((i) => i >= 0);
        const key = Number.isInteger(q.correct) ? q.correct : Number(q.correct_index);
        const agrees = marked.length === 1 && marked[0] === key;
        if (!agrees) {
          console.log(`[KEY] ${f} :: ${l.title.slice(0, 45)}`);
          console.log(`      prompt: ${String(q.prompt).slice(0, 100)}`);
          console.log(`      key=${key} marked=[${marked}] labels=[${labels.join(",")}]`);
          console.log(`      options: ${JSON.stringify(q.options)}`);
          console.log(`      reasons0: ${reasons[0]}`);
        }
      }
    }
  }
}
console.log("scan complete");
