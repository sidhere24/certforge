const fs = require("fs");
const p = "C:\\CertForge\\seed\\courses\\gh-900.json";
const def = JSON.parse(fs.readFileSync(p, "utf8"));
let n = 0;
for (const m of def.modules || []) for (const l of m.lessons || []) for (const q of l.questions || []) {
  if (!String(q.prompt).includes("A developer has finished work on") || !String(q.prompt).includes("safely deletes")) continue;
  q.options = [
    "Force-delete the branch regardless of merge status",
    "Delete the branch, which is safe because its commits are already merged",
    "Switch to the branch and remove it from the working tree",
    "Merge the branch again with a delete flag",
  ];
  q.correct = 1;
  q.optionReasons = [
    "Incorrect: Force-deletion discards the branch even when it is not merged, so it is not the safe choice here.",
    "Correct: The lowercase delete flag removes the branch only when its commits are merged, which matches the scenario.",
    "Incorrect: Switching branches does not delete anything.",
    "Incorrect: There is no delete flag on the merge command; branch removal uses the branch command.",
  ];
  q.explanation = "Once a branch is merged, the safe form of the branch-delete command removes it because its commits are already in the main line. The force form deletes regardless of merge status and can discard unmerged work.";
  n++;
}
if (n === 1) { fs.writeFileSync(p, JSON.stringify(def, null, 2) + "\n", "utf8"); console.log("fixed gh-900 branch-delete question"); }
else console.log(`matched ${n} - not written`);