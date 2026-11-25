const fs = require("fs");
const p = "C:\\CertForge\\seed\\courses\\gate-me.json";
const def = JSON.parse(fs.readFileSync(p, "utf8"));
let n = 0;
for (const m of def.modules || []) for (const l of m.lessons || []) for (const q of l.questions || []) {
  if (!String(q.prompt).includes("A shaft of diameter 50 mm transmits a torque")) continue;
  // tau = 16T/(pi d^3) = 16*500/(pi*0.05^3) = 8000/3.927e-4 = 20.37e6 Pa = 20.4 MPa
  q.options = ["20.4 MPa", "40.7 MPa", "10.2 MPa", "81.5 MPa"];
  q.correct = 0;
  q.explanation = "For a solid circular shaft, tau_max = 16T/(pi d^3). With T = 500 N m and d = 0.05 m: tau = (16 x 500) / (pi x 0.05^3) = 8000 / 3.927e-4 = 2.037e7 Pa, which is 20.4 MPa.";
  q.optionReasons = [
    "Correct: tau = 16T/(pi d^3) = 20.4 MPa.",
    "Incorrect: 40.7 MPa is double the correct value.",
    "Incorrect: 10.2 MPa is half the correct value.",
    "Incorrect: 81.5 MPa is four times the correct value.",
  ];
  n++;
}
if (n === 1) {
  fs.writeFileSync(p, JSON.stringify(def, null, 2) + "\n", "utf8");
  console.log("fixed the torsion question in seed/courses/gate-me.json");
} else console.log(`matched ${n} - not written`);