import fs from 'node:fs';
const p = 'incoming/gate-ma-depth3.json';
const j = JSON.parse(fs.readFileSync(p, 'utf8'));
for (const m of j.modules) for (const l of m.lessons) for (const q of l.questions || []) {
  if (q.prompt.startsWith("The general solution of y' - y = e^x")) {
    q.prompt = "The general solution of y' + y = e^{-x} is:";
    q.options = ['y = (x + C) e^{-x}', 'y = (1/2)e^{-x} + C e^{x}', 'y = C e^{-x}', 'y = (1/2)e^{x} + C e^{-x}'];
    q.correct = 0;
    q.explanation = 'IF e^x: (y e^x)\' = 1, so y = (x + C)e^{-x}.';
    q.optionReasons = ['Correct: (x+C)e^{-x}.', 'Incorrect: Wrong form.', 'Incorrect: Missing particular.', 'Incorrect: Wrong.'];
  }
}
fs.writeFileSync(p, JSON.stringify(j, null, 2) + '\n');
console.log('fixed last');