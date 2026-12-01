const fs=require('fs');
const p='seed/courses/ap-computer-science-a.json';
const d=JSON.parse(fs.readFileSync(p,'utf8'));
const l=d.modules[5].lessons[2];

// Remove questions with duplicate options (indices 11, 12, 13, 14 based on the errors)
// Let me check which questions have duplicates
const toRemove=[];
for(let i=0;i<l.questions.length;i++){
  const opts=l.questions[i].options;
  const unique=new Set(opts);
  if(unique.size<opts.length){
    console.log('Duplicate options in question',i,':',l.questions[i].prompt);
    toRemove.push(i);
  }
}
// Remove in reverse
for(let i=toRemove.length-1;i>=0;i--){
  l.questions.splice(toRemove[i],1);
}
console.log('Removed',toRemove.length,'questions with duplicate options');

// Also check lesson 1 for duplicate prompts
const l1=d.modules[5].lessons[0];
const prompts=new Set();
const dupPrompts=[];
for(let i=0;i<l1.questions.length;i++){
  const pr=l1.questions[i].prompt;
  if(prompts.has(pr)){
    console.log('Duplicate prompt in lesson 1 question',i,':',pr);
    dupPrompts.push(i);
  }
  prompts.add(pr);
}
for(let i=dupPrompts.length-1;i>=0;i--){
  l1.questions.splice(dupPrompts[i],1);
}
console.log('Removed',dupPrompts.length,'duplicate prompts from lesson 1');

fs.writeFileSync(p, JSON.stringify(d,null,2)+'\n');
console.log('Fixed. Total questions:', d.modules.reduce((s,m)=>s+m.lessons.reduce((s2,l)=>s2+l.questions.length,0),0));