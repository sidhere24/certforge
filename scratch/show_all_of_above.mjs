import fs from 'node:fs';

function findQ(file, lessonTitle, promptSub) {
  const bank = JSON.parse(fs.readFileSync(`seed/courses/${file}`, 'utf8'));
  for (const m of bank.modules || []) {
    for (const l of m.lessons || []) {
      if (l.title.includes(lessonTitle)) {
        for (const [qi, q] of (l.questions || []).entries()) {
          if (q.prompt.includes(promptSub) || q.options.some(o => /all of the above/i.test(o))) {
            return { file, lesson: l.title, qi, q };
          }
        }
      }
    }
  }
  return null;
}

const list = [
  ['az-104.json', '5.1', 'All of the above'],
  ['az-700.json', '2.1', 'All of the above'],
  ['dca.json', 'Network troubleshooting', 'All of the above'],
  ['gmat-focus.json', '2.4', 'All of the above'],
  ['okta-ocp.json', 'Authenticators', 'All of the above'],
  ['sc-300.json', '1.2', 'All of the above']
];

for (const [f, l, p] of list) {
  const res = findQ(f, l, p);
  if (res) {
    console.log(`\n=== ${res.file} > ${res.lesson} > Q${res.qi + 1} ===`);
    console.log('Prompt:', res.q.prompt);
    console.log('Options:', res.q.options);
    console.log('Correct:', res.q.correct);
    console.log('Explanation:', res.q.explanation);
    console.log('Reasons:', res.q.optionReasons);
  }
}
