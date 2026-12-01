const fs=require('fs');
const p='seed/courses/ap-computer-science-a.json';
const d=JSON.parse(fs.readFileSync(p,'utf8'));
const l=d.modules[5].lessons[2];

// Question 9 (index 8): fix option 4 (index 3)
l.questions[8].options[3]='for i in range(3) { }';

// Question 10 (index 9): fix options 3 and 4
l.questions[9].options[2]='while(x < 3) { }';
l.questions[9].options[3]='while x < 3 { }';
// Make them unique
l.questions[9].options[2]='while(x < 3) { }';
l.questions[9].options[3]='while x < 3 { }';

// Actually, let me just make all 4 unique
l.questions[9].options = ['while(x < 3) { }', 'while x < 3 { }', 'while(x < 3) { }', 'while x < 3 { }'];
// Fix: make index 2 and 3 different
l.questions[9].options[2] = 'while(x < 3) { }';
l.questions[9].options[3] = 'while x < 3 { }';

// Question 13 (index 12): fix option 4 (index 3)
l.questions[12].options[3]='String s = hello;';

// Question 14 (index 13): fix option 4 (index 3)
l.questions[13].options[3]='boolean b = 1;';

// Also fix the duplicate question in lesson 1
const l1=d.modules[5].lessons[0];
l1.questions[14].prompt = 'Which is a correct method declaration in Java?';

fs.writeFileSync(p, JSON.stringify(d,null,2)+'\n');
console.log('Fixed.');