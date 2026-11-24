const fs = require("fs");
const dir = "C:\\CertForge\\seed\\courses";
const LABEL = /^(incorrect|correct|right|wrong|true|false)(?=\s*[:.,]\s|\s+[-–—]\s|\s*$)/i;
const isC = (l) => l === "correct" || l === "right" || l === "true";
const WORD = { two: 2, three: 3, four: 4, "2": 2, "3": 3, "4": 4 };
function asked(p) {
  const s = String(p || "");
  for (const re of [/\b(?:select|choose|pick)\s+(?:the\s+)?(two|three|four|2|3|4)\b/i, /\bwhich\s+(two|three)\b/i, /\(\s*(?:choose|select)\s+(two|three|2|3)\s*\)/i]) {
    const m = s.match(re); if (m) return WORD[m[1].toLowerCase()] || 0;
  }
  return 0;
}
for (const f of fs.readdirSync(dir).filter((n) => n.endsWith(".json"))) {
  let def; try { def = JSON.parse(fs.readFileSync(`${dir}\\${f}`, "utf8")); } catch { continue; }
  for (const m of def.modules || []) for (const l of m.lessons || []) for (const q of l.questions || []) {
    const rs = q.optionReasons || [];
    if (rs.length !== (q.options || []).length) continue;
    const n = asked(q.prompt);
    if (n < 2) continue;
    const ci = Array.isArray(q.correctIndices) ? q.correctIndices : [];
    if (ci.length > 1) continue;
    const marked = rs.map((r, i) => { const mm = String(r).trim().match(LABEL); return mm && isC(mm[1].toLowerCase()) ? i : -1; }).filter((i) => i >= 0);
    if (marked.length === n) continue;
    console.log(`\n=== ${f} :: asked ${n}, marked ${marked.length}, key ${q.correct} ===`);
    console.log("prompt:", q.prompt);
    console.log("options:", JSON.stringify(q.options, null, 1));
    rs.forEach((r, i) => console.log(`  [${i}] ${String(r).slice(0, 130)}`));
  }
}
