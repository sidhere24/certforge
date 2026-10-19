// Generate a drop-in Kilo build prompt for any exam in the catalog.
//
// Usage:
//   node tools/gen-kilo-prompt.mjs AZ-305                 (one prompt)
//   node tools/gen-kilo-prompt.mjs --wave2                 (every new-vendor exam)
//   node tools/gen-kilo-prompt.mjs --queue                 (everything still unbuilt)
import fs from 'node:fs';

const cat = JSON.parse(fs.readFileSync('seed/raw/MICROSOFT_EXAM_CATALOG.json', 'utf8'));
const q = JSON.parse(fs.readFileSync('data/content-queue.json', 'utf8'));
const all = q.queue.concat(q._held || []);

function builtCount(code) {
  const entry = all.find((e) => e.code === code);
  if (!entry) return 0;
  const f = `seed/courses/${entry.slug}.json`;
  if (!fs.existsSync(f)) return 0;
  try {
    const j = JSON.parse(fs.readFileSync(f, 'utf8'));
    let n = 0;
    for (const m of j.modules || []) for (const l of m.lessons || []) n += (l.questions || []).length;
    return n;
  } catch { return -1; }
}

function promptFor(code) {
  const e = all.find((x) => x.code === code);
  const c = cat.find((x) => x.id === code) || {};
  if (!e) return null;
  const domains = (c.domains || []).map((d) => `- ${d.name} (${d.weight})`).join('\n');
  const note = e.note ? `\n${e.note}\n` : '';
  return `Work on the real project at C:\\CertForge (absolute paths only - ignore your
own local folder, it is not the real project).

Read C:\\CertForge\\docs\\EXAM_BUILD_SPEC.md first - it is the contract for
building a bank.

BUILD: ${c.name || e.name}${/\(\d/.test(c.code || '') ? '' : ''}
  FILE: C:\\CertForge\\seed\\courses\\${e.slug}.json
${note}Start by checking the vendor's CURRENT exam page (${c.studyGuideUrl || 'the vendor certification site'}),
confirm the exam code and version are current, and pull the current official
objectives and their weights. Use the CURRENT domains:
${domains || '- (take the official domains from the vendor exam guide)'}

Turn 1: list the domains with their weights, report the plan, and start domain 1
in the same reply. Turn 2 onwards: ONE domain per turn.

Rules:
- 150+ questions in total, 20-30 per lesson, one module per official domain.
- Every question: 4 options of similar length, one correct index, difficulty 1-5,
  an explanation, and four aligned optionReasons (95-120 characters each,
  "Correct:" on the right one, "Wrong:" on the others).
- Prompts 200-280 characters, scenario-grounded. Explanations 200-260 characters.
  The correct option must not be the longest or the shortest.
- Only real, current facts verified against the vendor's own documentation. No
  invented services, commands, products or limits. No leaked exam material.
- Write the file back after EVERY domain you finish, so an interrupted run
  keeps its work.
- Write ONLY valid JSON into the file - never a chat message, never prose
  before or after the JSON, never a "Polished N questions..." line.
- Keep the top-level keys (exam, slug, source, title, summary, description,
  modules) with slug = "${e.slug}" and exam = "${e.code}". Touch no other file,
  never touch data\\content-queue*.json, and do not run git commands.

After every turn, run and report:
  cd /d C:\\CertForge
  node tools\\validate-content.mjs seed\\courses\\${e.slug}.json --strict
  node tools\\gold-check.mjs seed\\courses\\${e.slug}.json`;
}

const arg = process.argv[2];
if (arg === '--wave2') {
  const wave2 = ['CT-SEC-PLUS', 'CT-NET-PLUS', 'CT-CLOUD-PLUS', 'CT-LINUX-PLUS', 'CT-DATASYS-PLUS', 'CT-AUTOOPS-PLUS', 'RHCSA', 'RHCE', 'CKA', 'CKAD', 'TF-ASSOC', 'SF-CERT-ADV', 'DBX-DE-PRO', 'AZ-305', 'SC-400'];
  console.log('=== wave 2 prompts ===\n');
  for (const code of wave2) {
    const p = promptFor(code);
    if (p) console.log(`##### ${code} #####\n\`\`\`\n${p}\n\`\`\`\n`);
  }
} else if (arg === '--queue') {
  console.log('=== prompts for everything still unbuilt ===\n');
  for (const e of all) {
    if (builtCount(e.code) >= 150) continue;
    const p = promptFor(e.code);
    if (p) console.log(`##### ${e.code} #####\n\`\`\`\n${p}\n\`\`\`\n`);
  }
} else if (arg) {
  const p = promptFor(arg);
  console.log(p || `no queue entry for ${arg}`);
} else {
  console.log('usage: gen-kilo-prompt.mjs <CODE> | --wave2 | --queue');
}
