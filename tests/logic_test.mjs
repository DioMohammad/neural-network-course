/* Logic smoke test: exercises the real interaction handlers using a mocked DOM
   and canvas. Does not verify browser layout or actual canvas rendering. */
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import vm from 'node:vm';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
class El {
 constructor({dataset={},type='',value='',id=''}={}) { this.dataset=dataset;this.type=type;this.value=value;this.id=id;this.textContent='';this.children=[];this.handlers={};this.style={};this.attrs={};this.classList={toggle(){},contains(){return false;}};this.map={}; }
 querySelector(s){return this.map[s]??null;}
 querySelectorAll(s){return this.map[s]??[];}
 addEventListener(e,fn){(this.handlers[e]??=[]).push(fn);}
 fire(e){for(const fn of this.handlers[e]??[])fn({target:this});}
 setAttribute(k,v){this.attrs[k]=v;}
 removeAttribute(k){delete this.attrs[k];}
 append(e){this.children.push(e);}
 replaceChildren(){this.children=[];}
 getBoundingClientRect(){return {top:0};}
 focus(){}
}
const noop=()=>{};
function setupLab(name,fields,outs,actions=[],grids=[]){
  const lab=new El({dataset:{lab:name}});
  const inputs=Object.entries(fields).map(([field,[type,value]])=>new El({dataset:{field},type,value:String(value)}));
  const values=inputs.filter(e=>e.type==='range').map(e=>new El({dataset:{value:e.dataset.field}}));
  lab.map['[data-field]']=inputs;lab.map['[data-value]']=values;
  inputs.forEach(e=>lab.map['[data-field="'+e.dataset.field+'"]']=e);
  outs.forEach(k=>lab.map['[data-output="'+k+'"]']=new El());
  actions.forEach(k=>lab.map['[data-action="'+k+'"]']=new El());
  grids.forEach(k=>lab.map['[data-grid="'+k+'"]']=new El());
  lab.map.canvas={width:720,height:340,getContext:()=>new Proxy({},{get:(_,p)=>noop,set:()=>true})};
  return lab;
}
const labs=[
 setupLab('neuron',{p:['range',2],w:['range',1],b:['range',-1],f:['select-one','hardlim']},['n','a']),
 setupLab('boundary',{w1:['range',1],w2:['range',0],b:['range',0]},['acc','eq']),
 setupLab('hamming',{a:['range',4],b:['range',2],eps:['range',.25]},['state','winner','k'],['step','reset']),
 setupLab('memory',{pattern:['select-one',0],rule:['select-one','hebb']},['before','after'],['reset'],['source','input','output']),
 setupLab('descent',{alpha:['range',.12],kappa:['range',8]},['k','loss','status'],['step','ten','reset']),
 setupLab('lms',{alpha:['range',.05]},['weights','k','loss'],['step','ten','reset'])
];
const doc=new El();
doc.documentElement=new El();
doc.createElement=()=>new El();
['#theme','#print','#sidebar','#nav-toggle','#search','#search-results','#progress-value','#progress-bar','#home'].forEach(s=>doc.map[s]=new El({id:s.slice(1)}));
doc.map['[data-lab]']=labs;
const complete=new El({dataset:{complete:'00'}});doc.map['[data-complete]']=[complete];
const store=new Map();
const window={innerHeight:1000,addEventListener:noop};
vm.runInNewContext(await fs.readFile(path.join(path.dirname(fileURLToPath(import.meta.url)),'../assets/course.js'),'utf8'),{document:doc,window,localStorage:{getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v)},console,requestAnimationFrame:noop,Math,setTimeout:noop});
const out=(l,k)=>l.querySelector('[data-output="'+k+'"]').textContent;
const set=(l,k,v)=>{const e=l.querySelector('[data-field="'+k+'"]');e.value=String(v);e.fire(e.type==='range'?'input':'change');};
const click=(l,k)=>l.querySelector('[data-action="'+k+'"]').fire('click');
assert.equal(out(labs[0],'n'),'1');set(labs[0],'f','purelin');set(labs[0],'p',-2);assert.equal(out(labs[0],'a'),'-3');
assert.equal(out(labs[1],'acc'),'6/6');set(labs[1],'w1',-1);assert.equal(out(labs[1],'acc'),'0/6');
click(labs[2],'step');assert.equal(out(labs[2],'state'),'[3.5, 1]');
labs[3].querySelector('[data-grid="input"]').children[0].fire('click');assert.equal(out(labs[3],'before'),1);set(labs[3],'rule','pinv');click(labs[3],'reset');assert.equal(out(labs[3],'after'),0);
click(labs[4],'ten');assert.equal(out(labs[4],'k'),10);assert.equal(out(labs[4],'status'),'Stable');set(labs[4],'alpha',.5);assert.equal(out(labs[4],'status'),'Unstable');
click(labs[5],'step');assert.equal(out(labs[5],'weights'),'0.4 / 0.4');assert.equal(out(labs[5],'k'),1);
complete.fire('click');assert.equal(doc.map['#progress-value'].textContent,'1/9');assert.deepEqual(JSON.parse(store.get('nn-course:completed')),['00']);
doc.map['#theme'].fire('click');assert.equal(doc.documentElement.dataset.theme,'dark');
console.log('PASS: six lab interaction handlers, chapter progress, theme storage.');
