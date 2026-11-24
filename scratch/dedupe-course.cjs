// Remove duplicate prompts INSIDE a single course file, keeping the better copy.
// Cross-course reuse (the same aptitude item in several GATE branches) is a
// deliberate pattern and is not touched here.
const fs = require("fs");
const WRITE = process.argv.includes("--write");
const slug = (process.argv.find((a) => a.startsWith("--file=")) || "").split("=")[1];
if (!slug) { console.error("usage: --file=rhce [--write]"); process.exit(2); }

const p = `C:\\CertForge\\seed\\courses\\${slug}.json`;
const def = JSON.parse(fs.readFileSync(p, "utf8"));

const LABEL = /^(incorrect|correct|right|wrong|true|false)(?=\s*[:.,]\s|\s+[-–—]\s|\s*$)/i;
const score = (q) => {
  const r = Array.isArray(q.optionReasons) ? q.optionReasons : [];
  const o = Array.isArray(q.options) ? q.options : [];
  let s = 0;
  if (r.length === o.length && o.length) s += 4;
  if (r.some((x) => /^correct\b/i.test(String(x).trim()))) s += 2;
  s += Math.min(r.join(" ").length / 500, 2);
  return s;
};

for (const m of def.modules || []) for (const l of m.lessons || []) {
  if (!Array.isArray(l.questions)) continue;
  const best = new Map();
  for (const q of l.questions) {
    const key = String(q.prompt || "");
    const prev = best.get(key);
    if (!prev || score(q) > score(prev.q)) best.set(key, { q, at: best.get(key)?.at ?? q });
  }
  const before = l.questions.length;
  const seen = new Set();
  l.questions = l.questions.filter((q) => {
    const key = String(q.prompt || "");
    if (!key) return true;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
  const after = l.questions.length;
  if (after !== before) console.log(`  ${l.title}: ${before} -> ${after} question(s)`);
}

if (WRITE) { fs.writeFileSync(p, JSON.stringify(def, null, 2) + "\n", "utf8"); console.log(`wrote ${slug}.json`); }
else console.log("dry run - add --write");
