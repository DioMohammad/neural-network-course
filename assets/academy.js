'use strict';
const $ = s=>document.querySelector(s);
const main = $('#main');
const paths={
 book:'M12 6Q7 3 2 5V20Q7 18 12 21Q17 18 22 20V5Q17 3 12 6V21',
 brain:'M12 6C12 1 5 2 6 6C2 6 1 11 4 13C1 17 6 21 8 19C9 23 12 21 12 18V6C12 1 19 2 18 6C22 6 23 11 20 13C23 17 18 21 16 19C15 23 12 21 12 18M6 6Q6 10 9 10M18 6Q18 10 15 10M4 13Q8 12 8 16M20 13Q16 12 16 16',
 net:'M5 5a2 2 0 1 0 0 .1M5 19a2 2 0 1 0 0 .1M14 12a2 2 0 1 0 0 .1M22 5a2 2 0 1 0 0 .1M22 19a2 2 0 1 0 0 .1M5 6L10 11M5 18L10 13M14 11L19 6M14 13L19 18',
 layers:'M2 7L12 2L22 7L12 12Z M2 12L12 17L22 12 M2 17L12 22L22 17',
 code:'M7 6L1 12L7 18M17 6L23 12L17 18M14 3L10 21',
 play:'M3 5H8M12 5H21M3 12H14M18 12H21M3 19H6M10 19H21M12 5a2 2 0 1 1-4 0a2 2 0 1 1 4 0M18 12a2 2 0 1 1-4 0a2 2 0 1 1 4 0M10 19a2 2 0 1 1-4 0a2 2 0 1 1 4 0',
 test:'M8 4H5V22H19V4H16M8 2H16V6H8ZM8 14L11 17L16 11',
 math:'M19 7V4H5L13 12L5 20H19V17',
 moon:'M21 14A9 9 0 0 1 10 3A9.2 9.2 0 1 0 21 14Z',
 sun:'M17 12a5 5 0 1 0-10 0a5 5 0 1 0 10 0M12 1V3M12 21V23M1 12H3M21 12H23M4 4L6 6M18 18L20 20M4 20L6 18M18 6L20 4',
 arrow:'M3 12H21M14 5L21 12L14 19',down:'M6 9L12 15L18 9',right:'M9 6L15 12L9 18',back:'M21 12H3M10 5L3 12L10 19',
 graph:'M4 19V12M12 19V4M20 19V8',hat:'M2 8L12 3L22 8L12 13ZM6 10V16Q12 21 18 16V10M22 8V16'
};
const icon=(key,size=19)=>`<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[key]}"/></svg>`;
const pad=n=>String(n).padStart(2,'0');
const button=(href,label,primary=false)=>`<a class="btn ${primary?'primary':''}" href="#${href}">${label}</a>`;
const back='<a class="back" href="#course">'+icon('back')+' Course overview</a>';
const chapterLabel=i=>'Chapter '+pad(i);
const book=(i)=>'handbook.html#ch'+pad(i>>1)+'-topic-'+lessons[i].topic;
const note=i=>i===12?'Independent bridge lesson':'';
function read(k,d){try{return JSON.parse(localStorage.getItem('nn-course:'+k))??d}catch{return d}}
function save(k,d){try{localStorage.setItem('nn-course:'+k,JSON.stringify(d))}catch{$('#warning').textContent='Storage unavailable. Export progress before closing this tab.'}}
const keys=lessons.flatMap((_,i)=>['lesson'+i,...(i%2?['chapter'+(i>>1)]:[])]).concat('final');
function clean(data){
 const out={};
 for(const k of keys){
  const v=data?.[k];
  if(v&&Number.isInteger(v.best)&&v.best>=0&&v.best<=100&&Number.isSafeInteger(v.tries)&&v.tries>0)out[k]={best:v.best,tries:v.tries};
 }
 return out;
}
let scores=clean(read('academy',{})), last=read('location','lesson0');
const passed=k=>scores[k]?.best>=80;
const count=()=>lessons.filter((_,i)=>passed('lesson'+i)).length;
const next=()=>keys.find(k=>!passed(k))||'progress';
const name=k=>k==='final'?'Final exam':k.startsWith('lesson')?lessons[+k.slice(6)].title:chapterLabel(+k.slice(7))+' exam';
const route=k=>k.startsWith('lesson')?k:'quiz/'+k;
const dark=()=>document.documentElement.dataset.theme==='dark';
function setTheme(t){
 document.documentElement.dataset.theme=t;
 $('#theme').innerHTML=icon(dark()?'sun':'moon');
 $('#theme').setAttribute('aria-label','Use '+(dark()?'light':'dark')+' theme');
 drawMark(); if($('#net')) drawArt(); if($('#plot'))plot();
}
function drawMark(){
 const c=$('#mark').getContext('2d');c.clearRect(0,0,84,84);
 const points=[[14,25],[14,60],[42,12],[42,43],[42,72],[70,25],[70,60]];
 c.strokeStyle=c.fillStyle=dark()?'#b5a3ff':'#6747ed';c.lineWidth=4;
 for(const i of [0,1,5,6])for(const j of [2,3,4]){c.beginPath();c.moveTo(...points[i]);c.lineTo(...points[j]);c.stroke()}
 for(const p of points){c.beginPath();c.arc(...p,8,0,Math.PI*2);c.fill()}
}
// Project a rippling surface and a four-layer network onto the hero canvas.
function drawArt(){
 const el=$('#net');if(!el)return;
 const w=el.clientWidth,h=el.clientHeight;
 if(!w||!h)return;
 el.width=w*2;el.height=h*2;
 const c=el.getContext('2d');c.scale(el.width/300,el.height/160);
 const ink=dark()?'175,155,255':'99,66,225';
 function line(a,b,opacity,width){
  c.strokeStyle='rgba('+ink+','+opacity+')';c.lineWidth=width;c.beginPath();c.moveTo(...a);c.lineTo(...b);c.stroke()
 }
 for(let j=0;j<52;j++){
  c.beginPath();
  for(let i=0;i<320;i+=2){
   const y=95+32*Math.sin(i/50-0.42+j*.027)+j*.66+16*Math.sin(i/37+j*.06);
   c.lineTo(i,y);
  }
  const grad=c.createLinearGradient(0,0,300,0);
  grad.addColorStop(0,'rgba('+ink+',0)');grad.addColorStop(.4,'rgba('+ink+',.19)');grad.addColorStop(1,'rgba('+ink+',.4)');
  c.strokeStyle=grad;c.lineWidth=.32;c.stroke();
 }
 for(let i=0;i<300;i+=8)for(let j=3;j<160;j+=8){
  c.fillStyle='rgba('+ink+','+(.25*i/300)+')';c.fillRect(i,j,.82,.82)
 }
 const layers=[3,5,4,2].map((n,i)=>Array.from({length:n},(_,j)=>[66+60*i,78+(j-(n-1)/2)*29]));
 for(let i=1;i<layers.length;i++)for(const p of layers[i])for(const q of layers[i-1])line(p,q,.46,.62);
 for(const [i,layer] of layers.entries())for(const [j,p] of layer.entries()){
  const [x,y]=p,r=i===1||i===2?6.7:7.3;
  c.save();c.translate(x,y);c.scale(1,160*w/(300*h));c.translate(-x,-y);
  c.beginPath();c.arc(x,y,r+2.6,0,7);c.fillStyle=dark()?'#352b58':'#fbfaff';c.fill();
  const g=c.createRadialGradient(x-2.6,y-3,0,x,y,r+1);
  const cyan=(i===0&&j===1)||(i===2&&j===2)||(i===3&&j===0);
  g.addColorStop(0,cyan?'#b4fcff':'#d7cfff');g.addColorStop(.5,cyan?'#2fcac8':'#9277ff');g.addColorStop(1,cyan?'#098e9b':'#4a23ce');
  c.beginPath();c.arc(x,y,r,0,7);c.fillStyle=g;c.fill();c.restore();
 }
}
const pages=[['course','Course'],['play','Playground'],['lab','Python Lab'],['practice','Practice'],['formulas','Formulas'],['progress','Progress']];
function home(){
 const resume=keys.includes(last)&&!passed(last)?last:next();
 const started=Object.keys(scores).length||last!=='lesson0';
 const n=count();
 main.innerHTML=`<section class="hero"><canvas id="net" aria-hidden="true"></canvas>
 <div class="eyebrow">${icon('hat',20)} Interactive course</div>
 <h1>Neural Networks</h1>
 <p>Build your first neuron, train a network, and explore how it sees images through hands-on lessons and Python labs.</p>
 <div class="links">${button(route(resume),(resume==='progress'?'View results':started?'Resume learning':'Start learning')+icon('arrow'),true)}${button('curriculum','View curriculum')}</div></section>
 <div class="dashboard"><section id="curriculum"><div class="heading"><h2>Course curriculum</h2><small>14 chapters · 28 lessons</small></div>
 ${chapters.map((t,i)=>`<details class="chapter" id="unit${i}"><summary><span class="tile c${i%4}">${icon(['book','brain','net','layers','graph','math','net','graph'][i%8],24)}</span>
 <span><span class="num">${chapterLabel(i)}</span><strong>${t}</strong></span>
 <span class="stat">${passed('chapter'+i)?'✓ Passed':'2 lessons'}</span><span class="chev">${icon('down')}</span></summary>
 ${note(i)?'<div class="row muted">'+note(i)+'</div>':''}${[2*i,2*i+1].map((j,k)=>row('lesson'+j,(k+1)+'. '+lessons[j].title)).join('')}${row('chapter'+i,'Chapter exam')}</details>`).join('')}
 <div class="chapter">${row('final','Final exam · 28 questions')}</div>
 </section><aside><section class="panel"><div class="progressHead"><h3>Your progress</h3><b>${Math.round(n/28*100)}%</b></div>
 <div class="track"><i style="width:${n/28*100}%"></i></div><small>${n} of 28 lessons passed</small><a class="btn full" href="#progress">View progress ${icon('arrow',16)}</a></section>
 <section class="panel"><h3>Study tools</h3>${[['play','play','Network playground'],['code','lab','Python lab'],['test','practice','Question bank'],['math','formulas','Formula sheet'],['book','handbook','Illustrated handbook']].map(([k,p,t],i)=>`<a class="tool" href="${p==='handbook'?'handbook.html':'#'+p}"><span class="tile c${i%4}">${icon(k)}</span>${t}${icon('right',16)}</a>`).join('')}</section>
 <p class="muted">Study at your own pace. Pass each quiz with 80% to advance on the guided path. All lessons are open for review.</p></aside></div>`;
 drawArt();
}
function row(k,title){
 return `<a class="row" href="#${route(k)}"><span>${title}</span>${scores[k]?`<small class="${passed(k)?'good':'wrong'}">${scores[k].best}%${passed(k)?' ✓':''}</small>`:''}${icon('right',16)}</a>`;
}
const code=(l,n)=>'n = '+n+'\n'+l.python;
function workshop(i){
 const l=lessons[i],j=i>>1;
 last='lesson'+i;save('location',last);
 main.innerHTML=`<div class="narrow">${back}<div class="eyebrow">${chapterLabel(j)} · Lesson ${1+i%2} of 2 ${note(j)?' · '+note(j):''}</div>
 <h1>${l.title}</h1><article class="copy"><p>${l.text}</p><div class="formula">${l.formula}</div><p>${l.takeaway}</p></article>
 ${i<18?`<a class="flex" href="${book(i)}">Explore the illustrated chapter ${icon('arrow')}</a>`:''}
 <section class="sheet"><h2>Worked example</h2><p id="scenario"></p>
 <label for="n" class="spread group">Change the input <b id="nv"></b></label><input id="n" type="range" min="1" max="9" value="4">
 <div class="cols" id="outputs" aria-live="polite"></div><pre id="steps"></pre>
 <a href="#lab/${i}" id="try">Edit in Python Lab →</a></section>
 <article class="copy"><h2>${cases[i][0]}</h2><p>${cases[i][1]}</p></article>
 ${torchLabs[i]?'<details class="extra"><summary>PyTorch implementation · run locally</summary><p>Requires a Python environment with PyTorch installed.</p><pre>'+escapeText(torchLabs[i])+'</pre><button id="torch">Download PyTorch example</button></details>':''}
 <h2 style="margin-top:32px">Try it yourself</h2><p class="group">${l.context.replace(/\bN\b/g,'7')} Find both results before opening the solution.</p>
 <details class="extra"><summary>Show solution</summary>${explain(l,7)}</details>
 <div class="links">${button('quiz/lesson'+i,'Take lesson quiz '+icon('arrow'),true)}${passed('lesson'+i)?button(route(keys[keys.indexOf('lesson'+i)+1]),'Continue'):'<small>5 questions · 80% to pass</small>'}</div></div>`;
 function update(){
  const n=+$('#n').value;
  $('#nv').textContent='N = '+n;$('#scenario').textContent=l.context.replace(/\bN\b/g,String(n));
  $('#outputs').innerHTML=l.calculate(n).map((v,k)=>'<div>'+l.labels[k]+'<b class="result">'+v+'</b></div>').join('');
  $('#steps').textContent=code(l,n);$('#try').href='#lab/'+i+'/'+n;
 }
 if(torchLabs[i])$('#torch').onclick=()=>download('torch-'+i+'.py',torchLabs[i]);
 $('#n').oninput=update;update();
}
function explain(l,n){
 return '<pre>'+escapeText(code(l,n))+'</pre>'+l.calculate(n).map((v,k)=>l.labels[k]+' = '+v).join(' · ');
}
function escapeText(v){return String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')}
function shuffle(a){
 const b=[...a];
 for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}
 return b;
}
function questions(i,attempt){
 const l=lessons[i],n=1+(i*5+attempt*7+2)%9;
 return [...l.questions.map(([prompt,answer,b,c,why])=>({i,prompt,answer,options:shuffle([answer,b,c]),why})),
 ...l.calculate(n).map((answer,j)=>({i,prompt:l.context.replace(/\bN\b/g,String(n))+' <b>'+l.labels[j]+'?</b>',answer,why:explain(l,n)}))];
}
function sample(k,attempt){
 if(k.startsWith('lesson'))return shuffle(questions(+k.slice(6),attempt));
 const ids=k==='final'?lessons.map((_,i)=>i):[2*Number(k.slice(7)),2*Number(k.slice(7))+1];
 return shuffle(ids.flatMap(i=>{
  const q=questions(i,attempt);
  return k==='final'?[q[(i+attempt)%5]]:[...shuffle(q.slice(0,3)).slice(0,2),q[3+attempt%2]];
 }));
}
function quiz(k){
 const attempt=scores[k]?.tries||0,qs=sample(k,attempt);
 const review=k.startsWith('lesson')?'#'+k:'#practice';
 main.innerHTML=`<div class="narrow"><a class="back" href="${review}">← Back to ${k.startsWith('lesson')?'lesson':'practice'}</a>
 <div class="eyebrow">Attempt ${attempt+1} · ${qs.length} questions</div><h1>${name(k)}</h1>
 <p class="lead">Score at least 80% to pass. Enter numeric answers without units. Use a decimal point for fractions.</p>
 <div id="result" aria-live="polite"></div><form>
 ${qs.map((q,j)=>`<fieldset><legend>Question ${j+1}</legend><p>${q.prompt}</p>
 ${q.options?q.options.map((o,a)=>`<label class="choice"><input type="radio" name="q${j}" value="${a}" required>${o}</label>`).join(''):`<input type="number" step="any" name="q${j}" required aria-label="Answer ${j+1}" placeholder="Your answer">`}
 <div class="feedback"></div></fieldset>`).join('')}<button class="primary" type="submit">Check answers ${icon('arrow')}</button></form></div>`;
 $('form').onsubmit=e=>{
  e.preventDefault();
  const form=e.currentTarget,answers=new FormData(form);
  if(form.dataset.done)return;
  form.dataset.done='1';
  let correct=0;
  qs.forEach((q,j)=>{
   const a=Number(answers.get('q'+j)),ok=q.options?q.options[a]===q.answer:Math.abs(a-q.answer)<1e-6;
   correct+=Number(ok);const field=form.querySelectorAll('fieldset')[j];field.disabled=true;
   field.querySelector('.feedback').innerHTML=`<p class="${ok?'good':'wrong'}"><b>${ok?'Correct':'Review this answer'} · ${q.answer}</b></p><div>${q.why}</div><a href="#lesson${q.i}">Review ${lessons[q.i].title} →</a>`;
  });
  const raw=100*correct/qs.length,pct=Math.round(raw),ok=raw>=80;
  scores[k]={best:Math.max(pct,scores[k]?.best||0),tries:attempt+1};save('academy',scores);
  last=ok?next():k;save('location',last);
  const target=keys[keys.indexOf(k)+1];
  $('#result').innerHTML=`<section class="panel"><h2 class="${ok?'good':'wrong'}">${correct} / ${qs.length} · ${pct}% · ${ok?'Passed':'Try again'}</h2><p>Best score ${scores[k].best}%. Review the explanations below.</p>
  <div class="links">${ok?button(target?route(target):'progress',target?'Next · '+name(target):'View progress',true):''}<button id="retry">Retry</button></div></section>`;
  $('#retry').onclick=()=>{quiz(k);scrollTo(0,0)};
  form.querySelector('button').remove();scrollTo(0,0);
 };
}
function practice(){
 main.innerHTML=`<div class="narrow">${back}<h1>Practice</h1><p class="lead">Choose a lesson quiz, mix two lessons in a chapter exam, or test all 28 lessons in one sitting.</p>
 <div class="panel">${row('final','Final exam · 28 questions')}</div>
 <h2>Question bank</h2><div class="group"><select aria-label="Filter by chapter" id="filter"><option value="">All chapters</option>${options(chapters)}</select></div>
 <div id="bank"></div></div>`;
 function filter(){
  $('#bank').innerHTML=chapters.map((t,i)=>$('#filter').value!==''&&+$('#filter').value!==i?'':`<section class="panel"><h3>${pad(i)} · ${t}</h3>
  ${[2*i,2*i+1].map(j=>row('lesson'+j,lessons[j].title).replace('href="#lesson','href="#quiz/lesson')).join('')}${row('chapter'+i,'Chapter exam · 6 questions')}</section>`).join('');
 }
 $('#filter').onchange=filter;filter();
}
const options=(list,id=-1)=>list.map((t,i)=>`<option value="${i}" ${i===id?'selected':''}>${pad(i)} · ${t}</option>`).join('');
function formulas(){
 main.innerHTML=`<div class="narrow">${back}<h1>Formula sheet</h1><p class="lead">Find an equation, then open its lesson to work through the numbers.</p>
 <div class="spread"><input id="find" aria-label="Search formulas" placeholder="Search topic or symbol" type="search"><a href="handbook.html#reference">Detailed formula atlas ↗</a></div>
 <div id="matches" class="group"></div></div>`;
 function show(){
  const q=$('#find').value.trim().toLowerCase();
  $('#matches').innerHTML=lessons.map((l,i)=>[chapters[i>>1],l.title,l.formula,l.text,l.takeaway].join(' ').toLowerCase().includes(q)?`<section class="panel"><div class="num">${chapterLabel(i>>1)}</div><h3>${l.title}</h3><div class="formula">${l.formula}</div><a href="#lesson${i}">Worked example →</a></section>`:'').join('')||'No matching formulas.';
 }
 $('#find').oninput=show;show();
}
function download(file,str){
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([str],{type:'text/plain'}));a.download=file;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
}
function progress(){
 const done=keys.filter(passed).length;
 main.innerHTML=`<div class="narrow">${back}<h1>Your progress</h1>
 <div class="panel"><h3>${count()} / 28 lessons · ${keys.slice(0,-1).filter(k=>k.startsWith('chapter')&&passed(k)).length} / 14 chapter exams</h3>
 <div class="track"><i style="width:${100*done/keys.length}%"></i></div>
 <p>${done===keys.length?'Course complete. You passed every assessment.':'Final exam '+(passed('final')?'passed':'pending')+'.'}</p>
 ${next()!=='progress'?button(route(next()),'Continue · '+name(next()),true):''}</div>
 <p>Progress is stored in this browser. Export a file to move your best scores to another device. Import keeps the higher score and attempt count for each quiz.</p>
 <div class="links"><button id="export">Export progress</button><button id="import">Import progress</button><input id="file" type="file" accept=".json" hidden></div><p id="msg" role="status"></p>
 <div class="group"><h2>Assessment history</h2>${keys.map(k=>row(k,name(k)+(scores[k]?' · '+scores[k].tries+' attempt(s)':'')).replace('href="#lesson','href="#quiz/lesson')).join('')}</div></div>`;
 $('#export').onclick=()=>download('neural-networks-progress.json',JSON.stringify({version:1,scores},null,2));
 $('#import').onclick=()=>$('#file').click();
 $('#file').onchange=async e=>{
  const file=e.target.files[0];if(!file)return;
  try{
   if(file.size>50000)throw Error();
   const data=JSON.parse(await file.text()),incoming=clean(data.scores);
   if(data.version!==1||!data.scores||Object.keys(incoming).length!==Object.keys(data.scores).length)throw Error();
   for(const [k,v] of Object.entries(incoming))scores[k]={best:Math.max(v.best,scores[k]?.best||0),tries:Math.max(v.tries,scores[k]?.tries||0)};
   save('academy',scores);last=next();save('location',last);progress();$('#msg').textContent='Progress merged.';
  }catch{$('#msg').textContent='Choose a valid course progress file.'}
 };
}
let worker,timeout;
function stopPython(){
 clearTimeout(timeout);worker?.terminate();worker=null;
}
function lab(i,n){
 const l=lessons[i],starter=code(l,n);
 main.innerHTML=`<div class="narrow">${back}<h1>Python Lab</h1>
 <p class="lead">Change the input or rewrite the calculation. Predict both outputs before you run the program.</p>
 <select id="example" aria-label="Choose Python example">${options(lessons.map(l=>l.title),i)}</select>
 <section class="sheet"><h3>${l.title}</h3><p>${l.context.replace(/\bN\b/g,String(n))}</p><p>${l.labels.join(' · ')}</p>
 <textarea id="editor" spellcheck="false" aria-label="Python code"></textarea>
 <div class="flex"><button id="run" class="primary">Run Python</button><button id="reset">Reset</button><button id="download">Download .py</button></div>
 <pre id="console" role="status">Ready</pre>
 <small>Python runs in a separate browser worker. The first run downloads Pyodide from jsDelivr. Offline, download the script and run it with Python 3.</small>
 <details class="extra"><summary>Expected starter output</summary><pre>${l.calculate(n).join(' ')}</pre></details></section>
 <div class="spread"><a href="#lesson${i}">Back to lesson</a><a href="labs/course_labs.py" download>Download the NumPy labs ↓</a></div></div>`;
 const editor=$('#editor'),run=$('#run'),out=$('#console');
 editor.value=starter;
 $('#example').onchange=e=>location.hash='lab/'+e.target.value;
 const done=msg=>{stopPython();run.textContent='Run Python';out.textContent=msg};
 $('#reset').onclick=()=>{done('Ready');editor.value=starter};
 $('#download').onclick=()=>download('example-'+pad(i)+'.py',editor.value);
 run.onclick=()=>{
  if(worker){done('Stopped.');return}
  run.textContent='Stop';out.textContent='Loading Python…';
  const fallback='Python could not load. Check your connection or download the script to run with Python 3.';
  try{
   worker=new Worker('assets/python-worker.js');
   worker.onmessage=e=>done(e.data);
   worker.onerror=()=>done(fallback);
   timeout=setTimeout(()=>done('Timed out. Try again or run locally.'),60000);
   worker.postMessage(editor.value);
  }catch{done(fallback)}
 };
}
function playground(){
 main.innerHTML=`<div class="narrow">${back}<h1>Network playground</h1>
 <p class="lead">Train a two-input classifier on four corners. Blue dots are class 1. The background shows the prediction. A ring marks a mistake.</p>
 <section class="panel"><div class="spread"><select id="gate" aria-label="Target pattern"><option>AND</option><option>OR</option><option>XOR</option></select>
 <select id="architecture" aria-label="Architecture"><option>Single neuron</option><option>Hidden ReLU layer</option></select></div>
 <div class="cols group"><div><canvas width="640" height="640" id="plot" role="img" aria-label="Decision regions"></canvas></div>
 <div><h3 id="quality" aria-live="polite"></h3><p class="muted" id="equation"></p>
 ${['Weight 1','Weight 2','Bias'].map((t,j)=>`<label class="spread" for="w${j}">${t}<b id="v${j}"></b></label><input id="w${j}" type="range" min="-8" max="8" step="0.1" value="${[1,1,-.5][j]}">`).join('')}
 <div class="flex"><button class="primary" id="train">Train one epoch</button><button id="restart">Reset</button></div></div></div>
 <p id="hint"></p><p id="truth" class="muted"></p></section>
 <h2>More experiments</h2><div class="panel group">${[['02',2,'Activation functions'],['03',2,'Decision boundary'],['03',3,'Hamming competition'],['06',5,'Associative memory'],['07',7,'Gradient descent'],['08',6,'Adaptive filtering']].map(([ch,t,label])=>`<a class="row" href="handbook.html#ch${ch}-topic-${t}">${label} ↗</a>`).join('')}</div></div>`;
 for(const el of main.querySelectorAll('input,select'))el.oninput=()=>plot();
 $('#restart').onclick=()=>{[1,1,-.5].forEach((v,i)=>$('#w'+i).value=v);plot()};
 $('#train').onclick=()=>plot(true);plot();
}
function plot(train=false){
 const el=$('#plot'),ctx=el.getContext('2d'),mode=$('#gate').value,hidden=$('#architecture').selectedIndex;
 const values=[0,1,2].map(j=>+$('#w'+j).value);
 const act=(x,y)=>hidden?[Math.max(0,x-y),Math.max(0,y-x),1]:[x,y,1];
 const predict=(x,y)=>Number(act(x,y).reduce((s,a,j)=>s+a*values[j],0)>=-1e-10);
 const data=[[0,0],[0,1],[1,0],[1,1]].map(([x,y])=>[x,y,mode==='AND'?x*y:mode==='OR'?Math.max(x,y):Number(x!==y)]);
 if(train)for(const [x,y,t] of data){
  const e=t-predict(x,y);
  act(x,y).forEach((a,j)=>values[j]=Math.max(-8,Math.min(8,values[j]+.5*e*a)));
 }
 values.forEach((v,j)=>{$('#v'+j).textContent=v.toFixed(1);$('#w'+j).value=v.toFixed(1)});
 for(let x=0;x<640;x+=4)for(let y=0;y<640;y+=4){
  ctx.fillStyle=predict((x-120)/400,(520-y)/400)?(dark()?'#233c60':'#dceaff'):(dark()?'#49313b':'#ffebdc');ctx.fillRect(x,y,4,4);
 }
 ctx.strokeStyle=dark()?'#ccc':'#6e6478';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(60,520);ctx.lineTo(580,520);ctx.moveTo(120,580);ctx.lineTo(120,60);ctx.stroke();
 let correct=0;ctx.font='25px Inter, sans-serif';ctx.textAlign='center';
 for(const [x,y,t] of data){
  const px=120+x*400,py=520-y*400,ok=predict(x,y)===t;
  correct+=+ok;ctx.beginPath();ctx.arc(px,py,18,0,7);ctx.fillStyle=t?'#2664da':'#dc681e';ctx.fill();
  if(!ok){ctx.beginPath();ctx.arc(px,py,26,0,7);ctx.strokeStyle=dark()?'white':'#312651';ctx.lineWidth=4;ctx.stroke()}
  ctx.fillStyle=dark()?'white':'#312651';ctx.fillText('('+x+', '+y+')',px,py+57);
 }
 $('#quality').textContent=correct+' / 4 correct';
 $('#equation').textContent=hidden?'h₁ = ReLU(x − y), h₂ = ReLU(y − x)':'Features are x and y';
 $('#hint').textContent=(hidden?'The fixed hidden layer measures the two signed differences after ReLU. Identical inputs map to the same point, so these features solve XOR but cannot separate (0,0) from (1,1).':'One straight line can separate AND and OR. Switch to XOR and try moving the line. Then select the hidden layer.')+' Each epoch adjusts only the output weights and bias, with step size 0.5 and slider limits ±8. A score of zero predicts class 1.';
 $('#truth').textContent=data.map(([x,y,t])=>'('+x+', '+y+') → '+predict(x,y)+' (target '+t+')').join(' · ');
 el.setAttribute('aria-label',$('#truth').textContent);
}
function closeMenu(){$('nav').classList.remove('open');$('#menu').setAttribute('aria-expanded','false')}
function render(){
 stopPython();closeMenu();
 const hash=location.hash.slice(1)||'course';
 if(/^(ch0[0-8](-topic-\d+)?|reference.*)$/.test(hash)){location.replace('handbook.html#'+hash);return}
 if(hash==='main'){main.focus();return}
 const [id,k,x]=hash.split('/');
 const active=id==='quiz'?'practice':pages.some(p=>p[0]===id)?id:'course';
 $('nav').innerHTML=pages.map(([slug,t])=>`<a href="#${slug}" ${active===slug?'class="active" aria-current="page"':''}>${t}</a>`).join('');
 if(/^lesson\d+$/.test(id)&&keys.includes(id))workshop(+id.slice(6));
 else if(id==='quiz'&&keys.includes(k))quiz(k);
 else if(id==='progress')progress();
 else if(id==='formulas')formulas();
 else if(id==='practice')practice();
 else if(id==='play')playground();
 else if(id==='lab')lab(Number.isInteger(+k)&&lessons[+k]?+k:0,/^[1-9]$/.test(x)?+x:4);
 else home();
 document.title=$('h1').textContent+' · Neural Networks';
 main.focus({preventScroll:true});
 if(id==='curriculum')$('#curriculum').scrollIntoView();else scrollTo(0,0);
}
$('#theme').onclick=()=>{const t=dark()?'light':'dark';setTheme(t);save('theme',t)};
$('#menu').onclick=()=>$('#menu').setAttribute('aria-expanded',String($('nav').classList.toggle('open')));
$('nav').onclick=closeMenu;
addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
addEventListener('resize',drawArt);
addEventListener('hashchange',render);
setTheme(read('theme','light'));render();
