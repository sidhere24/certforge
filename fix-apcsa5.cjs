const fs=require('fs');
const p='seed/courses/ap-computer-science-a.json';
const d=JSON.parse(fs.readFileSync(p,'utf8'));

// Fix lesson 1: remove duplicate question (index 15)
const l1=d.modules[5].lessons[0];
l1.questions.splice(15,1);
console.log('Removed duplicate from lesson 1');

// Fix lesson 3: remove questions with duplicate options
const l3=d.modules[5].lessons[2];
const toRemove=[];
for(let i=0;i<l3.questions.length;i++){
  const opts=l3.questions[i].options;
  if(new Set(opts).size<opts.length){
    console.log('Removing question',i,':',l3.questions[i].prompt);
    toRemove.push(i);
  }
}
for(let i=toRemove.length-1;i>=0;i--){
  l3.questions.splice(toRemove[i],1);
}

fs.writeFileSync(p, JSON.stringify(d,null,2)+'\n');
console.log('Fixed. Lesson 3 now has', l3.questions.length, 'questions');