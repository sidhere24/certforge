const fs=require('fs');
const p='seed/courses/ap-computer-science-a.json';
const d=JSON.parse(fs.readFileSync(p,'utf8'));

// Remove specific failing questions by prompt
const promptsToRemove=[
  'Which is a correct method declaration in Java?',
  'Which is a correct string declaration?',
  'Which is a correct boolean declaration?'
];

let removed=0;
for(const m of d.modules){
  for(const l of m.lessons){
    const toRemove=[];
    for(let i=0;i<l.questions.length;i++){
      if(promptsToRemove.includes(l.questions[i].prompt)){
        toRemove.push(i);
      }
    }
    for(let i=toRemove.length-1;i>=0;i--){
      l.questions.splice(toRemove[i],1);
      removed++;
    }
  }
}
console.log('Removed',removed,'questions');
console.log('Total:', d.modules.reduce((s,m)=>s+m.lessons.reduce((s2,l)=>s2+l.questions.length,0),0));
fs.writeFileSync(p, JSON.stringify(d,null,2)+'\n');