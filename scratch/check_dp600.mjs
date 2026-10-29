import fs from 'node:fs';

const bank = JSON.parse(fs.readFileSync('seed/courses/dp-600.json', 'utf8'));
console.log('Course:', bank.title);
let totalLessons = 0;
for (const [mi, m] of bank.modules.entries()) {
  console.log(`\nModule ${mi + 1}: ${m.title}`);
  for (const [li, l] of m.lessons.entries()) {
    totalLessons++;
    console.log(`  Lesson ${li + 1}: ${l.title} (content chars: ${l.content?.length || 0}, questions: ${l.questions?.length || 0})`);
  }
}
console.log(`\nTotal lessons: ${totalLessons}`);
