const fs=require('fs');
const p='seed/courses/cisa.json';
const d=JSON.parse(fs.readFileSync(p,'utf8'));
const before=d.modules.length;
d.modules=d.modules.filter(m=>Array.isArray(m.lessons)&&m.lessons.length>0);
console.log('Removed', before-d.modules.length, 'empty modules. Modules now:', d.modules.length);
fs.writeFileSync(p, JSON.stringify(d,null,2)+'\n');