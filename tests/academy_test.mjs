import fs from 'node:fs';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {spawnSync} from 'node:child_process';
const read = f=>fs.readFileSync(new URL('../'+f,import.meta.url),'utf8');
const sandbox={document:{querySelector(){return null}},localStorage:{getItem(){return null}}};
const ui=read('assets/academy.js');
new vm.Script(ui);
const reads = fs.readdirSync(new URL('../assets/',import.meta.url))
  .filter(file=>file.startsWith('teaching-')).sort().map(file=>read('assets/'+file)).join('\n');
vm.runInNewContext(reads+'\n'+read('assets/study.js')+'\n'+read('assets/lessons.js')+'\n'+read('assets/lessons-fa.js')+'\n'+ui.slice(0,ui.indexOf("$('#theme').onclick"))+
  '\nObject.assign(this,{lessons,chapters,cases,keys,sample,code,teaching,legacyCourseRoute,torchLabs,clean,faLessons,faCases,faChapters,numberText,validNumber,createExam,localizedQuestions,lang(v){fa=v;localeData()}})',sandbox);
const {lessons,chapters,cases,keys,sample,code,teaching,legacyCourseRoute,torchLabs,clean,faLessons,faCases,faChapters,numberText,validNumber,createExam,localizedQuestions,lang}=sandbox;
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
assert.equal(keys.length,43);
const python=[];
assert.equal(teaching.length,28);
assert.equal(legacyCourseRoute('ch05-topic-8'),'lesson11');
assert.equal(legacyCourseRoute('reference-topic-2'),'formulas');
assert(!read('index.html').includes('handbook.html'));
const snippets=[];
for(const [i,sections] of teaching.entries()){
  assert(sections.length>=3, 'Lesson '+i);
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
  assert.equal(test.length,k==='final'?28:k.startsWith('lesson')?5:6);
  assert.equal(new Set(test.map(q=>q.i)).size,k==='final'?28:k.startsWith('lesson')?1:2);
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
console.log('PASS: 430 bilingual sessions, 43 assessments, 252 Python calculations, PyTorch syntax and teaching content.');
