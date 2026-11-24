// Confirmed repairs to three courses. Every change below was read and verified
// by hand; nothing here is inferred from the noisy heuristic.
const fs = require("fs");
const DIR = "C:\\CertForge\\seed\\courses";

function load(slug) { return JSON.parse(fs.readFileSync(`${DIR}\\${slug}.json`, "utf8")); }
function save(slug, def) { fs.writeFileSync(`${DIR}\\${slug}.json`, JSON.stringify(def, null, 2) + "\n", "utf8"); }
function eachQ(def, fn) {
  for (const m of def.modules || []) for (const l of m.lessons || []) for (const q of l.questions || []) fn(q, l);
}

// --- ct-sec-plus: key B is correct; the labels were on the wrong options ---
{
  const def = load("ct-sec-plus");
  let n = 0;
  eachQ(def, (q) => {
    if (!String(q.prompt).includes("A tool scores which alerts are most likely")) return;
    q.correct = 1;
    q.optionReasons = [
      "Incorrect: A chatbot answers natural-language questions; it does not score future incidents.",
      "Correct: Predictive analysis scores future events such as alerts likely to become real incidents.",
      "Incorrect: An AI-augmented baseline learns normal behaviour and flags deviation from it.",
      "Incorrect: Orchestration coordinates tool actions; it does not score future incidents.",
    ];
    n++;
  });
  if (n === 1) { save("ct-sec-plus", def); console.log("ct-sec-plus: relabelled reasons on 1 question"); }
  else console.log(`ct-sec-plus: matched ${n} - not written`);
}

// --- ct-linux-plus: three keys pointed at the option the reason does not describe ---
{
  const def = load("ct-linux-plus");
  const fixes = [
    {
      probe: "Which vmstat column indicates memory swapped in and out?",
      correct: 3,
      optionReasons: [
        "Incorrect: us and sy are CPU usage percentages, not swap activity.",
        "Incorrect: r and b are the run queue and blocked processes.",
        "Incorrect: bi and bo are block I/O counters.",
        "Correct: si and so report swap-in and swap-out, which indicate memory pressure.",
      ],
    },
    {
      probe: "Which command shows block device I/O statistics per device?",
      correct: 3,
      optionReasons: [
        "Incorrect: vmstat reports system-wide statistics, not per-device I/O.",
        "Incorrect: top focuses on process CPU and memory.",
        "Incorrect: free -h reports memory usage.",
        "Correct: iostat -x reports extended per-device I/O statistics.",
      ],
    },
    {
      probe: "Which Git command shows changes not yet staged for commit?",
      correct: 0,
      optionReasons: [
        "Correct: git diff shows changes that are not yet staged.",
        "Incorrect: git diff --cached shows the staged changes instead.",
        "Incorrect: git status summarises the working tree but does not print the diff.",
        "Incorrect: git log shows commit history.",
      ],
    },
  ];
  let fixed = 0;
  for (const f of fixes) {
    eachQ(def, (q) => {
      if (!String(q.prompt).includes(f.probe)) return;
      q.correct = f.correct;
      q.optionReasons = f.optionReasons;
      fixed++;
    });
  }
  if (fixed === fixes.length) { save("ct-linux-plus", def); console.log(`ct-linux-plus: rekeyed ${fixed} question(s)`); }
  else console.log(`ct-linux-plus: matched ${fixed} of ${fixes.length} - not written`);
}

// --- rhce: the prompt exists twice; drop the copy whose reasons belong to a vault question ---
{
  const def = load("rhce");
  const probe = "A colleague expects the managed node to evaluate the Jinja2";
  let total = 0, removed = 0;
  for (const m of def.modules || []) for (const l of m.lessons || []) {
    if (!Array.isArray(l.questions)) continue;
    l.questions = l.questions.filter((q) => {
      if (!String(q.prompt).includes(probe)) return true;
      total++;
      const bad = (q.optionReasons || []).length !== (q.options || []).length;
      if (bad) { removed++; return false; }
      return true;
    });
  }
  if (removed === 1) { save("rhce", def); console.log(`rhce: removed 1 malformed duplicate (of ${total} copies)`); }
  else console.log(`rhce: copies=${total} removed=${removed} - not written`);
}
