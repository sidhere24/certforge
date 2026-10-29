import fs from 'node:fs';

const gh300 = JSON.parse(fs.readFileSync('seed/courses/gh-300.json', 'utf8'));
console.log('GH-300:', gh300.title, 'Modules:', gh300.modules?.length);
gh300.modules?.forEach((m, mi) => {
  console.log(` M${mi+1}: ${m.title}`);
  m.lessons?.forEach((l, li) => {
    console.log(`   L${li+1}: ${l.title} (chars: ${l.content?.length || 0})`);
  });
});

const gh900 = JSON.parse(fs.readFileSync('seed/courses/gh-900.json', 'utf8'));
console.log('\nGH-900:', gh900.title, 'Modules:', gh900.modules?.length);
gh900.modules?.forEach((m, mi) => {
  console.log(` M${mi+1}: ${m.title}`);
  m.lessons?.forEach((l, li) => {
    console.log(`   L${li+1}: ${l.title} (chars: ${l.content?.length || 0})`);
  });
});
