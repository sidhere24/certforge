import fs from 'node:fs';
import { getDb, run, get, all } from './src/db.js';

const d=JSON.parse(fs.readFileSync('seed/courses/ap-computer-science-a.json','utf8'));
getDb();
const course=get('SELECT id FROM courses WHERE slug=?', d.slug);
if(!course){ console.error('No course'); process.exit(1); }

const dbPrompts=new Set(all(
  `SELECT q.prompt FROM questions q
     JOIN lessons l ON l.id=q.lesson_id
     JOIN modules m ON m.id=l.module_id
    WHERE m.course_id=?`, course.id).map(r=>r.prompt));

let added=0;
let modulePos=get('SELECT COALESCE(MAX(position),0) p FROM modules WHERE course_id=?', course.id).p;
for(const mod of d.modules){
  let dbMod=get('SELECT id FROM modules WHERE course_id=? AND title=?', course.id, mod.title);
  if(!dbMod){
    modulePos++;
    const info=run('INSERT INTO modules(course_id,position,title,summary) VALUES(?,?,?,?)', course.id, modulePos, mod.title, mod.summary||'');
    dbMod={id:Number(info.lastInsertRowid)};
  }
  let lessonPos=get('SELECT COALESCE(MAX(position),0) p FROM lessons WHERE module_id=?', dbMod.id).p;
  for(const lesson of mod.lessons||[]){
    let dbLesson=get('SELECT id FROM lessons WHERE module_id=? AND title=?', dbMod.id, lesson.title);
    if(!dbLesson){
      lessonPos++;
      const info=run(
        `INSERT INTO lessons(module_id,source_key,position,title,overview,content,video_url,video_title,video_channel,video_duration,doc_url,doc_label,est_minutes,interview)
         VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?)`,
        dbMod.id, lesson.source_key||null, lessonPos, lesson.title,
        lesson.overview||'', lesson.content||'',
        lesson.video_url||lesson.video?.url||null, lesson.video_title||lesson.video?.title||null,
        lesson.video_channel||lesson.video?.channel||null, lesson.video_duration??lesson.video?.duration??null,
        lesson.doc_url||null, lesson.doc_label||null,
        lesson.est_minutes??null, JSON.stringify(Array.isArray(lesson.interview)?lesson.interview:[]));
      dbLesson={id:Number(info.lastInsertRowid)};
      for(const [ti,text] of (lesson.tasks||[]).entries()){
        run('INSERT INTO lesson_tasks(lesson_id,position,text) VALUES(?,?,?)', dbLesson.id, ti+1, text);
      }
    }
    let qPos=get('SELECT COALESCE(MAX(position),0) p FROM questions WHERE lesson_id=?', dbLesson.id).p;
    for(const q of lesson.questions||[]){
      const prompt=q.prompt??q.q;
      if(typeof prompt!=='string') continue;
      if(dbPrompts.has(prompt)) continue;
      const options=Array.isArray(q.options)?q.options:[];
      const correct=Number.isInteger(q.correct)?q.correct:Number(q.correct_index);
      if(options.length<2||!Number.isInteger(correct)||correct<0||correct>=options.length) continue;
      const reasons=Array.isArray(q.optionReasons)&&q.optionReasons.length===options.length
        ? JSON.stringify(q.optionReasons.map(r=>String(r).replace(/^(?:correct|incorrect|right|wrong|true|false)\s*[:.\-–—]\s*/i,'').trim()))
        : '[]';
      qPos++;
      run(
        `INSERT INTO questions(lesson_id,position,prompt,options,correct_index,correct_indices,difficulty,explanation,option_reasons,source)
         VALUES(?,?,?,?,?,?,?,?,?,?)`,
        dbLesson.id, qPos, prompt, JSON.stringify(options), correct, '[]',
        Number.isInteger(q.difficulty)?q.difficulty:3,
        q.explanation||'', reasons, 'authored');
      dbPrompts.add(prompt);
      added++;
    }
  }
}
console.log('Added', added, 'questions to DB.');