const fs = require("fs");

function patch(file, probe, next) {
  const p = `C:\\CertForge\\incoming\\${file}`;
  const def = JSON.parse(fs.readFileSync(p, "utf8"));
  let hit = 0;
  for (const m of def.modules || []) for (const l of m.lessons || []) for (const q of l.questions || []) {
    if (String(q.prompt).includes(probe)) { Object.assign(q, next); hit++; }
  }
  if (hit !== 1) { console.log(`!! ${file} "${probe}" matched ${hit}`); return; }
  fs.writeFileSync(p, JSON.stringify(def, null, 2) + "\n", "utf8");
  console.log(`fixed ${file} :: ${probe.slice(0, 46)}`);
}

// --- GATE ME ---
patch("gate-me-pyq.json", "A Carnot cycle operating between 500 K", {
  options: ["150 kJ", "200 kJ", "100 kJ", "300 kJ"],
  correct: 1,
  explanation: "Carnot efficiency = 1 - T2/T1 = 1 - 300/500 = 0.4. With Q2 = 300 kJ, Q1 = Q2/(1 - 0.4) = 500 kJ, so W = 500 - 300 = 200 kJ.",
  optionReasons: [
    "Incorrect: 150 kJ would need a rejected heat of 225 kJ at this efficiency.",
    "Correct: eta = 0.4 and Q2 = 300 kJ give Q1 = 500 kJ, so W = 200 kJ.",
    "Incorrect: 100 kJ is well below the work this cycle produces.",
    "Incorrect: 300 kJ equals the rejected heat, not the work output.",
  ],
});

patch("gate-me-pyq.json", "A gas in a piston-cylinder at 2 bar expands isobarically", {
  options: ["0.75 m^3", "1.0 m^3", "1.5 m^3", "0.25 m^3"],
  correct: 0,
  explanation: "A 50% increase on 0.5 m^3 is 0.5 x 1.5 = 0.75 m^3.",
  optionReasons: [
    "Correct: Final volume = 0.5 x 1.5 = 0.75 m^3.",
    "Incorrect: 1.0 m^3 would be a 100% increase.",
    "Incorrect: 1.5 m^3 would be a 200% increase.",
    "Incorrect: 0.25 m^3 is a decrease, not an increase.",
  ],
});

patch("gate-me-pyq.json", "Find the next number in the series: 2, 8, 14, 20, 26", {
  options: ["32", "30", "34", "28"],
  correct: 0,
  explanation: "Each term rises by 6 (2, 8, 14, 20, 26), so the next term is 26 + 6 = 32.",
  optionReasons: [
    "Correct: The common difference is 6, so 26 + 6 = 32.",
    "Incorrect: 30 would be a step of 4.",
    "Incorrect: 34 would be a step of 8.",
    "Incorrect: 28 would be a step of 2.",
  ],
});

patch("gate-me-pyq.json", "A shopkeeper sells a mixture of two rice varieties at Rs 30 per kg", {
  prompt: "If 20% of a number is 45, what is the number?",
  options: ["225", "180", "200", "250"],
  correct: 0,
  difficulty: 2,
  explanation: "If 20% of N is 45, then N = 45 / 0.2 = 225.",
  optionReasons: [
    "Correct: N = 45 / 0.2 = 225.",
    "Incorrect: 180 is 20% of 900, not the number itself.",
    "Incorrect: 200 gives 40 at 20%, not 45.",
    "Incorrect: 250 gives 50 at 20%, not 45.",
  ],
});

// --- GATE CE ---
patch("gate-ce-pyq.json", "In the portal method of frame analysis", {
  prompt: "In the portal method of approximate frame analysis, the horizontal shear in each column of a storey is assumed to be proportional to the column's share of the storey's:",
  options: ["Height", "Total width", "Number of bays", "Floor area"],
  correct: 1,
  difficulty: 3,
  explanation: "The portal method assumes that the horizontal shear carried by a column is proportional to its share of the total width of the storey, which is the usual statement of the assumption.",
  optionReasons: [
    "Incorrect: Column height is held constant across a storey, so it cannot differentiate the columns.",
    "Correct: Shear is distributed in proportion to each column's share of the storey width.",
    "Incorrect: The number of bays is used to place hinges, not to apportion shear.",
    "Incorrect: Floor area plays no part in the portal method's shear distribution.",
  ],
});
