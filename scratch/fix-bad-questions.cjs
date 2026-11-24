// Repairs four questions whose answer key disagreed with their own reasons.
// Writes seed/courses/*.json in the same format apply-course-file.mjs uses.
const fs = require("fs");
const path = require("path");

const DIR = "C:\\CertForge\\seed\\courses";

const fixes = [
  {
    file: "ssc-cgl",
    probe: "A train is 250 meters long",
    options: ["10 seconds", "12 seconds", "8 seconds", "15 seconds"],
    correct: 0,
    optionReasons: [
      "Correct: The train travels 250 + 150 = 400 m at 40 m/s, so 400 / 40 = 10 seconds.",
      "Incorrect: 12 seconds would be 480 m at 40 m/s, not the 400 m here.",
      "Incorrect: 8 seconds would be 320 m at 40 m/s.",
      "Incorrect: 15 seconds would be 600 m at 40 m/s.",
    ],
    explanation: "Distance to clear the bridge = train length + bridge length = 250 + 150 = 400 m. Time = 400 / 40 = 10 seconds.",
  },
  {
    file: "cat",
    probe: "Two pipes can fill a tank in 6 hours and 8 hours",
    options: ["3 hours 26 minutes", "4 hours 24 minutes", "2 hours 24 minutes", "5 hours"],
    correct: 0,
    optionReasons: [
      "Correct: 1/6 + 1/8 = 7/24 of the tank per hour, so the time is 24/7 hours = 3 hours 26 minutes.",
      "Incorrect: 4 hours 24 minutes is too long; the combined rate is 7/24 of the tank per hour.",
      "Incorrect: 2 hours 24 minutes is too short for a combined rate of 7/24 per hour.",
      "Incorrect: 5 hours assumes a much slower combined rate.",
    ],
    explanation: "Pipe A fills 1/6 per hour and pipe B fills 1/8 per hour. Together: 1/6 + 1/8 = 4/24 + 3/24 = 7/24 of the tank per hour. Time = 24/7 hours = 3 hours 26 minutes.",
  },
  {
    file: "cat",
    probe: "A train of length 500 m travels at 80 km/h",
    options: ["22.5 s", "20 s", "25 s", "18 s"],
    correct: 0,
    optionReasons: [
      "Correct: 80 km/h = 22.22 m/s, so the time to cross the pole is 500 / 22.22 = 22.5 s.",
      "Incorrect: 20 s corresponds to a speed of 25 m/s, not 22.22 m/s.",
      "Incorrect: 25 s corresponds to a speed of 20 m/s.",
      "Incorrect: 18 s corresponds to about 27.8 m/s.",
    ],
    explanation: "Speed = 80 km/h = 80 x 5/18 = 22.22 m/s. Time to cross a pole = train length / speed = 500 / 22.22 = 22.5 seconds.",
  },
  {
    file: "jee-main",
    probe: "A ball thrown vertically upward with a speed of 20 m/s",
    options: ["3 s", "4 s", "5 s", "2 s"],
    correct: 1,
    optionReasons: [
      "Incorrect: 3 s is less than the time to go up and come back down.",
      "Correct: Time to the peak is v/g = 20/10 = 2 s, so the total time is 2 x 2 = 4 s.",
      "Incorrect: 5 s would need g = 8 m/s^2.",
      "Incorrect: 2 s is only the upward journey.",
    ],
    explanation: "The ball decelerates at g = 10 m/s^2, reaching the top after v/g = 2 s. The downward trip takes the same 2 s, so the total time is 4 s.",
  },
];

for (const fix of fixes) {
  const p = path.join(DIR, fix.file + ".json");
  const def = JSON.parse(fs.readFileSync(p, "utf8"));
  let hit = 0;
  for (const m of def.modules || []) for (const l of m.lessons || []) for (const q of l.questions || []) {
    if (String(q.prompt).includes(fix.probe)) {
      q.options = fix.options;
      q.correct = fix.correct;
      q.optionReasons = fix.optionReasons;
      q.explanation = fix.explanation;
      hit++;
    }
  }
  if (hit !== 1) { console.log(`!! ${fix.file} "${fix.probe}": matched ${hit} questions`); continue; }
  fs.writeFileSync(p, JSON.stringify(def, null, 2) + "\n", "utf8");
  console.log(`fixed ${fix.file} :: ${fix.probe.slice(0, 50)}`);
}
