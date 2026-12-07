const fs=require('fs');
const p='seed/courses/ap-computer-science-a.json';
const d=JSON.parse(fs.readFileSync(p,'utf8'));

// Module 6 (index 5), lesson 3 (index 2)
const l=d.modules[5].lessons[2];

// Question 9 (index 8): options 2 and 4 identical
l.questions[8].options[3]='for(int i=0; i<3; i++) { }';

// Question 10 (index 9): options 1&3 identical, 2&4 identical
l.questions[9].options[2]='while(x < 3) { }';
l.questions[9].options[3]='while x < 3 { }';

// Question 13 (index 12): options 2 and 4 identical
l.questions[12].options[3]='String s = hello;';

// Question 14 (index 13): options 1 and 3 identical
l.questions[13].options[2]='Boolean b = 1;';

// Module 6, lesson 1 (index 0), question 15 (index 14): duplicate question
// Reword the prompt to make it unique
l.questions[14].prompt = 'Which is a correct method declaration in Java?';

fs.writeFileSync(p, JSON.stringify(d,null,2)+'\n');
console.log('Fixed.');