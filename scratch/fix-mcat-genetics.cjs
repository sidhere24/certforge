const fs = require("fs");
const p = "C:\\CertForge\\seed\\courses\\mcat.json";
const def = JSON.parse(fs.readFileSync(p, "utf8"));
let n = 0;
for (const m of def.modules || []) for (const l of m.lessons || []) for (const q of l.questions || []) {
  if (!String(q.prompt).includes("Two parents both show the dominant phenotype")) continue;
  q.options = [
    "Both homozygous dominant",
    "Both heterozygous",
    "One homozygous dominant and one heterozygous",
    "Both homozygous recessive",
  ];
  q.correct = 1;
  q.optionReasons = [
    "Incorrect: Two homozygous dominant parents can only produce homozygous dominant children, all unaffected.",
    "Correct: Each parent must carry one recessive allele while showing the dominant phenotype, so both are heterozygous.",
    "Incorrect: A homozygous dominant parent contributes only the dominant allele, so no affected child can result.",
    "Incorrect: Two homozygous recessive parents would both show the recessive phenotype, contrary to the stem.",
  ];
  q.explanation = "An affected child is homozygous recessive and inherits one recessive allele from each parent. Since both parents show the dominant phenotype, each must be heterozygous (a carrier). Two heterozygotes have a one-in-four chance of an affected child.";
  n++;
}
if (n === 1) { fs.writeFileSync(p, JSON.stringify(def, null, 2) + "\n", "utf8"); console.log("fixed mcat genetics question"); }
else console.log(`matched ${n} - not written`);