const fs=require('fs');
const p='seed/courses/ap-computer-science-a.json';
const d=JSON.parse(fs.readFileSync(p,'utf8'));
const l=d.modules[5].lessons[2];

// Remove questions with duplicate options (indices 8, 9, 12, 13)
// Remove in reverse order to preserve indices
l.questions.splice(13,1); // q14
l.questions.splice(12,1); // q13
l.questions.splice(9,1);  // q10
l.questions.splice(8,1);  // q9

// Remove duplicate question in lesson 1
const l1=d.modules[5].lessons[0];
l1.questions.splice(14,1); // q15

fs.writeFileSync(p, JSON.stringify(d,null,2)+'\n');
console.log('Removed 5 problematic questions.');
console.log('Lesson 3 now has', l.questions.length, 'questions');
console.log('Lesson 1 now has', l1.questions.length, 'questions');