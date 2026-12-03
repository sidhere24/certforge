const d = JSON.parse(require('fs').readFileSync('seed/courses/gate-ma.json', 'utf8'));
const seen = {};
d.modules.forEach((m, mi) => {
  m.lessons.forEach((l, li) => {
    l.questions.forEach((q, qi) => {
      if (seen[q.prompt]) {
        console.log('DUP:', q.prompt, '| first', seen[q.prompt], '| again module', mi, l.title, 'q' + qi);
      } else {
        seen[q.prompt] = 'module' + mi + '/' + l.title;
      }
    });
  });
});