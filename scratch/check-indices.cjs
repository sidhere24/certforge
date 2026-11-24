const fs = require("fs");
const dir = "C:\\CertForge\\seed\\courses";
const LABEL = /^(incorrect|correct|right|wrong|true|false)(?=\s*[:.,]\s|\s+[-–—]\s|\s*$)/i;
const isC = (l) => l === "correct" || l === "right" || l === "true";
let withIndices = 0, withoutIndices = 0, examples = [];
for (const f of fs.readdirSync(dir).filter((n) => n.endsWith(".json"))) {
  let def; try { def = JSON.parse(fs.readFileSync(`${dir}\\${f}`, "utf8")); } catch { continue; }
  for (const m of def.modules || []) for (const l of m.lessons || []) for (const q of l.questions || []) {
    const rs = q.optionReasons || [];
    if (rs.length !== (q.options || []).length) continue;
    const marked = rs.map((r, i) => { const mm = String(r).trim().match(LABEL); return mm && isC(mm[1].toLowerCase()) ? i : -1; }).filter((i) => i >= 0);
    if (marked.length < 2) continue;
    const ci = Array.isArray(q.correctIndices) ? q.correctIndices : [];
    if (ci.length > 1) withIndices++;
    else { withoutIndices++; if (examples.length < 5) examples.push({ f, prompt: q.prompt, marked, ci }); }
  }
}
console.log(`2+ Correct labels AND correctIndices present : ${withIndices}`);
console.log(`2+ Correct labels WITHOUT correctIndices     : ${withoutIndices}`);
for (const e of examples) console.log(`  [${e.f}] marked=${JSON.stringify(e.marked)} ci=${JSON.stringify(e.ci)} :: ${String(e.prompt).slice(0, 80)}`);
