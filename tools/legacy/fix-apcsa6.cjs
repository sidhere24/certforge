const fs=require('fs');
const p='seed/courses/ap-computer-science-a.json';
const d=JSON.parse(fs.readFileSync(p,'utf8'));

// Remove all questions with duplicate options across all modules
let removed=0;
for(const m of d.modules){
  for(const l of m.lessons){
    const toRemove=[];
    for(let i=0;i<l.questions.length;i++){
      const opts=l.questions[i].options;
      if(new Set(opts).size<opts.length){
        toRemove.push(i);
      }
    }
    for(let i=toRemove.length-1;i>=0;i--){
      l.questions.splice(toRemove[i],1);
      removed++;
    }
  }
}
console.log('Removed',removed,'questions with duplicate options');

// Remove duplicate prompts
const seen=new Set();
for(const m of d.modules){
  for(const l of m.lessons){
    const toRemove=[];
    for(let i=0;i<l.questions.length;i++){
      const pr=l.questions[i].prompt;
      if(seen.has(pr)){
        toRemove.push(i);
      }
      seen.add(pr);
    }
    for(let i=toRemove.length-1;i>=0;i--){
      l.questions.splice(toRemove[i],1);
      removed++;
    }
  }
}
console.log('Total removed:',removed);
console.log('Total questions:', d.modules.reduce((s,m)=>s+m.lessons.reduce((s2,l)=>s2+l.questions.length,0),0));

fs.writeFileSync(p, JSON.stringify(d,null,2)+'\n');
console.log('Fixed.');