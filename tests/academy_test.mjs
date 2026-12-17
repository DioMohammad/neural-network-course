import fs from 'node:fs';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {spawnSync} from 'node:child_process';
const read = f=>fs.readFileSync(new URL('../'+f,import.meta.url),'utf8');
const sandbox={document:{querySelector(){return null}},localStorage:{getItem(){return null}}};
const ui=read('assets/academy.js');
new vm.Script(ui);
vm.runInNewContext(read('assets/lessons.js')+'\n'+ui.slice(0,ui.indexOf("$('#theme').onclick"))+
  '\nObject.assign(this,{lessons,chapters,cases,keys,sample,code,book,torchLabs,clean})',sandbox);
const {lessons,chapters,cases,keys,sample,code,book,torchLabs,clean}=sandbox;
assert.equal(chapters.length,14);
assert.equal(lessons.length,28);
assert.equal(cases.length,28);
assert.equal(keys.length,43);
const handbook=read('handbook.html'), python=[];
for (const [i,l] of lessons.entries()){
  assert.equal(l.questions.length,3);
  assert.equal(l.labels.length,2);
  if(i<18)assert(handbook.includes('id="'+book(i).split('#')[1]+'"'));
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
programs,torch=json.load(sys.stdin)
for script,expected in programs:
    with contextlib.redirect_stdout(io.StringIO()) as f:
        exec(script,{})
    assert list(map(float,f.getvalue().split()))==expected,script
for script in torch.values():
    ast.parse(script)
`],{input:JSON.stringify([python,torchLabs]),encoding:'utf8'});
assert.equal(check.status,0,check.stderr||String(check.error));
console.log('PASS: 43 assessments, 252 Python calculations, PyTorch syntax and handbook links.');
