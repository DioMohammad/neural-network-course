import fs from 'node:fs';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {spawnSync} from 'node:child_process';
const read = f=>fs.readFileSync(new URL('../'+f,import.meta.url),'utf8');
const sandbox={document:{querySelector(){return null}},localStorage:{getItem(){return null}}};
const ui=read('assets/academy.js');
new vm.Script(ui);
const guides = fs.readdirSync(new URL('../assets/',import.meta.url)).filter(file=>file.startsWith('guide-')).sort().map(file=>read('assets/'+file)).join('\n');
const reads = fs.readdirSync(new URL('../assets/',import.meta.url))
  .filter(file=>file.startsWith('teaching-')).sort().map(file=>read('assets/'+file)).join('\n');
vm.runInNewContext(guides+'\n'+read('assets/equation-data.js')+'\n'+read('assets/session-visuals.js')+'\n'+reads+'\n'+read('assets/topic-exercises.js')+'\n'+read('assets/curriculum.js')+'\n'+read('assets/study.js')+'\n'+read('assets/lessons.js')+'\n'+read('assets/lessons-fa.js')+'\n'+ui.slice(0,ui.indexOf("$('#theme').onclick"))+
  '\nObject.assign(this,{lessons,chapters,cases,keys,sample,code,teaching,legacyCourseRoute,torchLabs,clean,lessonOrder,chapterLessons,lessonInfo,lessonGuides,nativeMath,sessionVisuals,scorePercent,faLessons,faCases,faChapters,numberText,validNumber,createExam,localizedQuestions,lang(v){fa=v;localeData()}})',sandbox);
const {lessons,chapters,cases,keys,sample,code,teaching,legacyCourseRoute,torchLabs,clean,lessonOrder,chapterLessons,lessonInfo,lessonGuides,nativeMath,sessionVisuals,scorePercent,faLessons,faCases,faChapters,numberText,validNumber,createExam,localizedQuestions,lang}=sandbox;
assert.equal(faLessons.length,lessons.length);
assert.equal(faChapters.length,chapters.length);
assert.equal(faCases.length,cases.length);
assert.equal(numberText("−۵٫۱۲"),"-5.12");
for(const v of ["−۵٫۱۲","۳","-7.5",".۱","٠٫٥","4e-3"])assert(validNumber(v),v);
for(const v of ["", " ", "دو","1..2","Infinity","4+5"])assert(!validNumber(v),v);
for(const l of faLessons){
  assert(/[آ-ی]/.test(l.title),l.title);
  assert.equal(l.questions.length,3);
  assert.equal(l.labels.length,2);
  for(const q of l.questions)assert.equal(new Set(q.slice(1,4)).size,3);
}
const keyOf=q=>q.options?q.options.indexOf(q.answer):q.answer;
for(const k of keys)for(let attempt=0;attempt<10;attempt++){
  lang(attempt%2===0);
  const session=createExam(k,attempt);
  const before=localizedQuestions(session);
  lang(attempt%2!==0);
  const after=localizedQuestions(session);
  for(const [j,q] of after.entries()){
    assert.equal(q.i,before[j].i);
    assert.equal(q.id,before[j].id);
    assert.equal(keyOf(q),keyOf(before[j]));
    assert(!/\bN\b|undefined/.test(q.prompt),q.prompt);
    assert(q.options?q.options.includes(q.answer):Number.isFinite(q.answer));
  }
}
lang(false);
assert.equal(chapters.length,14);
assert.equal(lessons.length,28);
assert.equal(cases.length,28);
assert.equal(lessonOrder.length,57);
assert.equal(keys.length,72);
assert.deepEqual(Array.from(chapterLessons,ids=>ids.length),[2,3,4,3,4,4,4,5,6,6,4,4,2,6]);
assert.deepEqual(Array.from(keys.slice(0,3)),['lesson0','lesson1','chapter0']);
assert.equal(scorePercent(43,54),79);
assert.equal(scorePercent(44,54),81);
assert.equal(new Set(lessonOrder).size,lessonOrder.length);
assert.equal(Object.keys(nativeMath).length,61);
for(const id of lessonOrder){
  const guide=lessonGuides[id];
  assert(guide.title.every(t=>t.length>5));
  assert(guide.intro.every(p=>p.join(' ').length>100));
  assert(guide.steps.length>=2);
  assert(guide.steps.every(s=>s.text.every(t=>t.length>20)));
  assert(sessionVisuals[id]?.caption.every(s=>s.length>10));
}
assert(Object.values(nativeMath).every(s=>s.startsWith('<math')));
assert(lessonGuides[6].steps.some(s=>s.math.some(m=>m.includes('0.5'))));
assert.deepEqual(Array.from(chapterLessons[8]),[16,54,17,55,41,56]);
for(const [source,sections] of teaching.entries()){
 const assigned=lessonOrder.flatMap(id=>lessonInfo[id].source===source?Array.from(lessonInfo[id].parts):[]);
 assert.deepEqual(Array.from(assigned).sort((a,b)=>a-b),Array.from(sections.keys()),'teaching '+source);
}
assert.equal(legacyCourseRoute('lesson18/1'),'lesson42/1');
assert.equal(legacyCourseRoute('lesson17/experiment'),'lesson41/experiment');
const python=[];
assert.equal(teaching.length,30);
assert.equal(legacyCourseRoute('ch05-topic-8'),'lesson11');
assert.equal(legacyCourseRoute('reference-topic-2'),'formulas');
assert(!read('index.html').includes('handbook.html'));
const snippets=[];
for(const [i,sections] of teaching.entries()){
  assert(sections.length>=1, 'Lesson '+i);
  assert(sections.some(section=>section.q&&section.a));
  for(const section of sections){
    assert.equal(section.body[0].length,section.body[1].length);
    assert(section.body[0].every(p=>p.length>70));
    assert(section.body[1].every(p=>p.length>70 && /[آ-ی]/.test(p)));
    if(section.code) snippets.push(section.code.join('\n'));
  }
}
for (const [i,l] of lessons.entries()){
  assert.equal(l.questions.length,3);
  assert.equal(l.labels.length,2);
  for(const q of l.questions){
    assert.equal(q.length,5,q[0]);
    assert.equal(new Set(q.slice(1,4)).size,3);
  }
  for(let n=1;n<=9;n++){
    const expected=l.calculate(n);
    assert(expected.every(Number.isFinite));
    python.push([code(l,n),expected]);
  }
}
for(const k of keys)for(let attempt=0;attempt<10;attempt++){
  const test=sample(k,attempt);
  const expected=k==='final'?lessonOrder:k.startsWith('lesson')?[Number(k.slice(6))]:chapterLessons[Number(k.slice(7))];
  assert.deepEqual(new Set(test.map(q=>q.i)),new Set(expected));
  assert.equal(test.length,k==='final'?57:k.startsWith('lesson')?(Number(k.slice(6))<28?5:3):2*expected.length);
  for(const q of test){
    assert(q.options?q.options.includes(q.answer):Number.isFinite(q.answer));
    assert(!/\dN\b|\bN\b/.test(q.prompt),q.prompt);
  }
}
assert.deepEqual(Object.keys(clean({lesson0:{best:104,tries:1},final:{best:80,tries:1}})),['final']);
const check=spawnSync(process.env.PYTHON||'python3',['-c',`
import sys,json,contextlib,io,ast
programs,torch,snippets=json.load(sys.stdin)
for script,expected in programs:
    with contextlib.redirect_stdout(io.StringIO()) as f:
        exec(script,{})
    assert list(map(float,f.getvalue().split()))==expected,script
for script in list(torch.values()) + snippets:
    ast.parse(script)
`],{input:JSON.stringify([python,torchLabs,snippets]),encoding:'utf8'});
assert.equal(check.status,0,check.stderr||String(check.error));
console.log('PASS: 57 bilingual lesson guides and visuals, 72 assessments, all content, and 252 Python calculations.');
