import fs from 'node:fs';
const p = 'incoming/ap-calc-bc-depth2.json';
const j = JSON.parse(fs.readFileSync(p, 'utf8'));
const all = [];
for (const m of j.modules) for (const l of m.lessons) for (const q of l.questions) all.push(q);
function rep(prefix, obj) {
  const q = all.find((x) => x.prompt.startsWith(prefix));
  if (!q) { console.log('NOT FOUND', prefix); return; }
  Object.assign(q, obj);
}
rep('Evaluate lim(x->2) (x^2 - 4)/(x - 2)', {
  prompt: 'Evaluate lim(x->3) (x^2 - 9)/(x - 3).',
  options: ['3', '6', '9', 'Does not exist'], correct: 1, difficulty: 2,
  explanation: 'Factor (x-3)(x+3)/(x-3) = x+3, which tends to 6.',
  optionReasons: ['Incorrect: 3 is the point.', 'Correct: x+3 tends to 6.', 'Incorrect: 9 is wrong.', 'Incorrect: It exists.']
});
rep('A function is continuous at x = a if:', {
  prompt: 'If f is continuous at x = a, then lim(x->a) f(x) equals:',
  options: ['f(a)', '0', 'a', 'Does not exist'], correct: 0, difficulty: 2,
  explanation: 'Continuity means the limit equals f(a).',
  optionReasons: ['Correct: f(a).', 'Incorrect: Not necessarily 0.', 'Incorrect: Not a.', 'Incorrect: It exists.']
});
rep('What is the derivative of f(x) = 3x^4', {
  prompt: 'What is the derivative of f(x) = 4x^3 - 5x + 2?',
  options: ['12x^2 - 5', '12x^2 + 2', '4x^2 - 5', '12x^3 - 5'], correct: 0, difficulty: 1,
  explanation: 'Power rule: 12x^2 - 5.',
  optionReasons: ['Correct: 12x^2 - 5.', 'Incorrect: 2 differentiates to 0.', 'Incorrect: Wrong power.', 'Incorrect: Wrong power.']
});
rep('If f(x) = sin(3x)', {
  prompt: "If f(x) = cos(5x), what is f'(x)?",
  options: ['-5 sin(5x)', '5 sin(5x)', '-sin(5x)', '5 cos(5x)'], correct: 0, difficulty: 2,
  explanation: 'Chain rule: -5 sin(5x).',
  optionReasons: ['Correct: -5 sin(5x).', 'Incorrect: Wrong sign.', 'Incorrect: Missing 5.', 'Incorrect: Wrong function.']
});
rep('What is the derivative of ln(x)', {
  prompt: 'What is the derivative of log base 2 of x (x > 0)?',
  options: ['1/(x ln 2)', '1/x', 'ln 2 / x', '1/(2x)'], correct: 0, difficulty: 3,
  explanation: 'd/dx log_2 x = 1/(x ln 2).',
  optionReasons: ['Correct: 1/(x ln 2).', 'Incorrect: That is ln x.', 'Incorrect: Wrong.', 'Incorrect: Wrong.']
});
rep('If f(x) = sqrt(4x^3 + 5)', {
  prompt: "If f(x) = sqrt(4x + 1), what is f'(0)?",
  options: ['2', '1', '4', '1/2'], correct: 0, difficulty: 2,
  explanation: "f'(x) = 4/(2 sqrt(4x+1)); at 0, 4/2 = 2.",
  optionReasons: ['Correct: 2.', 'Incorrect: 1 is wrong.', 'Incorrect: 4 is the numerator.', 'Incorrect: 1/2 is inverted.']
});
rep('Evaluate the indefinite integral of x e^(2x)', {
  prompt: 'Evaluate the indefinite integral of x e^x dx.',
  options: ['(x - 1)e^x + C', '(x + 1)e^x + C', 'x^2 e^x + C', 'e^x + C'], correct: 0, difficulty: 3,
  explanation: 'By parts: (x - 1)e^x + C.',
  optionReasons: ['Correct: (x-1)e^x.', 'Incorrect: Wrong sign.', 'Incorrect: Wrong.', 'Incorrect: Incomplete.']
});
rep('Evaluate the indefinite integral of ln(x)', {
  prompt: 'Evaluate the indefinite integral of x ln(x) dx.',
  options: ['(x^2/2)ln x - x^2/4 + C', '(x^2/2)ln x + x^2/4 + C', 'x ln x - x + C', '(x^2)ln x + C'], correct: 0, difficulty: 3,
  explanation: 'By parts: (x^2/2)ln x - x^2/4 + C.',
  optionReasons: ['Correct: (x^2/2)ln x - x^2/4.', 'Incorrect: Wrong sign.', 'Incorrect: That is ln x.', 'Incorrect: Wrong.']
});
rep('Evaluate the definite integral from 0 to pi/2 of cos^2', {
  prompt: 'Evaluate the definite integral from 0 to pi of cos^2(x) dx.',
  options: ['pi/2', 'pi/4', '1', 'pi'], correct: 0, difficulty: 3,
  explanation: 'cos^2 = (1+cos2x)/2; over 0..pi gives pi/2.',
  optionReasons: ['Correct: pi/2.', 'Incorrect: pi/4 is 0..pi/2.', 'Incorrect: 1 is wrong.', 'Incorrect: pi is wrong.']
});
rep('Evaluate the improper integral from 0 to 1 of x^(-1/2)', {
  prompt: 'Evaluate the improper integral from 0 to 1 of x^(-1/3) dx.',
  options: ['3/2', '1', 'Diverges', '2/3'], correct: 0, difficulty: 2,
  explanation: 'Antiderivative (3/2) x^{2/3}; at 1 gives 3/2.',
  optionReasons: ['Correct: 3/2.', 'Incorrect: 1 is wrong.', 'Incorrect: It converges.', 'Incorrect: 2/3 is inverted.']
});
rep('Evaluate the indefinite integral of 1/(x^2 - 4)', {
  prompt: 'Evaluate the indefinite integral of 1/(x^2 - 9) dx.',
  options: ['(1/6)ln|(x-3)/(x+3)| + C', '(1/6)ln|(x+3)/(x-3)| + C', '(1/3)ln|(x-3)/(x+3)| + C', 'ln|x^2-9| + C'], correct: 0, difficulty: 3,
  explanation: 'Partial fractions: (1/6)ln|(x-3)/(x+3)| + C.',
  optionReasons: ['Correct: (1/6)ln|(x-3)/(x+3)|.', 'Incorrect: Inverted.', 'Incorrect: Wrong coefficient.', 'Incorrect: Wrong.']
});
rep('What is the coefficient of x^4 in the Maclaurin', {
  prompt: 'What is the coefficient of x^2 in the Maclaurin series for cos(3x)?',
  options: ['-9/2', '9/2', '-3/2', '3'], correct: 0, difficulty: 3,
  explanation: 'cos u = 1 - u^2/2 + ...; u=3x gives -(3x)^2/2 = -9x^2/2.',
  optionReasons: ['Correct: -9/2.', 'Incorrect: Sign wrong.', 'Incorrect: Wrong.', 'Incorrect: Wrong.']
});
fs.writeFileSync(p, JSON.stringify(j, null, 2) + '\n');
console.log('replaced 12');