'use strict';
const $ = s=>document.querySelector(s);
const main = $('#main');
let fa=read('language','en')==='fa';
let units,titles,examples;
const tr=(en,ir)=>fa?ir:en;
const digits=v=>fa?String(v).replace(/[0-9]/g,d=>'۰۱۲۳۴۵۶۷۸۹'[+d]):String(v);
const percent=v=>digits(v)+tr('%','٪');
const scorePercent=(correct,total)=>Math.floor(100*correct/total);
const fmt=(text,n)=>text.replace(/\bN\b/g,digits(n));
function numberText(value){
 return String(value).trim().replace(/[۰-۹٠-٩]/g,d=>String(d.charCodeAt(0)&15))
   .replace(/[−﹣]/g,'-').replace(/[٫,]/g,'.').replace(/[\u200e\u200f\u061c]/g,'');
}
const validNumber=v=>/^[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?$/.test(numberText(v))&&Number.isFinite(Number(numberText(v)));
function localeData(){
 units=localizedUnits(Number(fa));
 titles=fa?faChapters:chapters;
 examples=fa?faCases:cases;
}
localeData();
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
const icon=(key,size=19)=>`<svg class="icon-${key}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[key]}"/></svg>`;
const pad=n=>String(n).padStart(2,'0');
const button=(href,label,primary=false)=>`<a class="btn ${primary?'primary':''}" href="#${href}">${label}</a>`;
const back=()=>'<a class="back" href="#course">'+icon('back')+tr(' Course overview',' نمای کلی دوره')+'</a>';
const chapterLabel=i=>tr('Chapter '+pad(i),'فصل '+digits(i));
const note=i=>i===12?tr('Independent bridge lesson','درس تکمیلی مستقل'):'';
function read(k,d){try{return JSON.parse(localStorage.getItem('nn-course:'+k))??d}catch{return d}}
function save(k,d){try{localStorage.setItem('nn-course:'+k,JSON.stringify(d))}catch{$('#warning').textContent=tr('Storage unavailable. Export progress before closing this tab.','ذخیره‌سازی در دسترس نیست. پیش از بستن صفحه از پیشرفت خود خروجی بگیر.')}}
const keys=chapterLessons.flatMap((ids,chapter)=>[
 ...ids.map(id=>'lesson'+id),'chapter'+chapter
]).concat('final');
const learnerCount=lessonOrder.length;
const lessonCountText=n=>digits(n)+tr(n===1?' lesson':' lessons',' درس');
const questionCountText=n=>digits(n)+tr(n===1?' question':' questions',' سؤال');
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
const count=()=>units.filter((_,i)=>passed('lesson'+i)).length;
const next=()=>keys.find(k=>!passed(k))||'progress';
const name=k=>k==='final'?tr('Final exam','آزمون جامع'):k.startsWith('lesson')?units[+k.slice(6)].title:tr(chapterLabel(+k.slice(7))+' exam','آزمون '+chapterLabel(+k.slice(7)));
const route=k=>k.startsWith('lesson')?k:'quiz/'+k;
const dark=()=>document.documentElement.dataset.theme==='dark';
function setTheme(t){
 document.documentElement.dataset.theme=t;
 $('#theme').innerHTML=icon(dark()?'sun':'moon');
 $('#theme').setAttribute('aria-label',tr('Use '+(dark()?'light':'dark')+' theme',dark()?'فعال کردن حالت روشن':'فعال کردن حالت تیره'));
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
const faPages=['دوره','شبیه‌ساز','آزمایشگاه پایتون','تمرین','فرمول‌ها','پیشرفت'];
const faTools=['شبیه‌ساز شبکه','آزمایشگاه پایتون','بانک سؤالات','برگهٔ فرمول‌ها'];
function home(){
 const resume=keys.includes(last)&&!passed(last)?last:next();
 const started=Object.keys(scores).length||last!=='lesson0';
 const n=count();
 main.innerHTML=`<section class="hero"><canvas id="net" aria-hidden="true"></canvas>
 <div class="eyebrow">${icon('hat',20)} ${tr("Interactive course","دورهٔ تعاملی")}</div>
 <h1>${tr("Neural Networks","شبکه‌های عصبی")}</h1>
 <p>${tr("Build your first neuron, train a network, and explore how it sees images through hands-on lessons and Python labs.","اولین نورونت را بساز، یک شبکه را آموزش بده و با تمرین‌های پایتون کشف کن که شبکه چطور تصویرها را تشخیص می‌دهد.")}</p>
 <div class="links">${button(route(resume),(resume==='progress'?tr('View results','مشاهدهٔ نتایج'):started?tr('Resume learning','ادامهٔ یادگیری'):tr('Start learning','شروع یادگیری'))+icon('arrow'),true)}${button('curriculum',tr('View curriculum','مشاهدهٔ سرفصل‌ها'))}</div></section>
 <div class="dashboard"><section id="curriculum"><div class="heading"><h2>${tr("Course curriculum","سرفصل‌های دوره")}</h2><small>${tr("14 chapters · ","۱۴ فصل · ")+lessonCountText(learnerCount)}</small></div>
 ${titles.map((t,i)=>`<details class="chapter" id="unit${i}"><summary><span class="tile c${i%4}">${icon(['book','brain','net','layers','graph','math','net','graph'][i%8],24)}</span>
 <span><span class="num">${chapterLabel(i)}</span><strong>${t}</strong></span>
 <span class="stat">${lessonCountText(chapterLessons[i].length)}${passed('chapter'+i)?' ✓':''}</span><span class="chev">${icon('down')}</span></summary>
 ${note(i)?'<div class="row muted">'+note(i)+'</div>':''}${chapterLessons[i].map((j,k)=>row('lesson'+j,digits(k+1)+'. '+units[j].title)).join('')}${row('chapter'+i,tr('Chapter exam','آزمون فصل'))}</details>`).join('')}
 <div class="chapter">${row('final',tr('Final exam · ','آزمون جامع · ')+questionCountText(learnerCount))}</div>
 </section><aside><section class="panel"><div class="progressHead"><h3>${tr("Your progress","پیشرفت شما")}</h3><b>${percent(Math.round(n/learnerCount*100))}</b></div>
 <div class="track"><i style="width:${n/learnerCount*100}%"></i></div><small>${tr(n+' of '+learnerCount+' lessons passed', 'قبولی در '+digits(n)+' درس از '+digits(learnerCount))}</small><a class="btn full" href="#progress">${tr("View progress","مشاهدهٔ پیشرفت")} ${icon('arrow',16)}</a></section>
 <section class="panel"><h3>${tr("Study tools","ابزارهای یادگیری")}</h3>${[['play','play','Network playground'],['code','lab','Python lab'],['test','practice','Question bank'],['math','formulas','Formula sheet']].map(([k,p,t],i)=>`<a class="tool" href="#${p}"><span class="tile c${i%4}">${icon(k)}</span>${tr(t,faTools[i])}${icon('right',16)}</a>`).join('')}</section>
 <p class="muted">${tr("Study at your own pace. Pass each quiz with 80% to advance on the guided path. All lessons are open for review.","برای رفتن به مرحلهٔ بعد، دست‌کم ۸۰٪ نمرهٔ آزمون را بگیر. همهٔ درس‌ها برای مرور در دسترس‌اند.")}</p></aside></div>`;
 drawArt();
}
function row(k,title){
 return `<a class="row" href="#${route(k)}"><span>${title}</span>${scores[k]?`<small class="${passed(k)?'good':'wrong'}">${percent(scores[k].best)}${passed(k)?' ✓':''}</small>`:''}${icon('right',16)}</a>`;
}
const code=(l,n)=>'n = '+n+'\n'+l.python;
function workshop(i,experimentState){
 const l=units[i];
 const {chapter,position}=lessonInfo[i];
 const chapterSize=chapterLessons[chapter].length;
 const key='lesson'+i;
 const following=keys[keys.indexOf(key)+1];
 const previous=chapterLessons[chapter][position-1];
 const reading=lessonReading(i);
 const labCode=torchLabs[i];
 const caseExample=focusedCases[i]?.[Number(fa)]??examples[i];
 const examplesPanel=l.workedExample
  ? `<section class="sheet" id="part-example" tabindex="-1">
     <h2>${tr('Worked example','مثال حل‌شده')}</h2><p>${escapeText(l.workedExample)}</p>
    </section>`
  : `<section class="sheet" id="part-example" tabindex="-1"><h2>${tr('Worked example','مثال حل‌شده')}</h2><p id="scenario"></p>
     <label for="n" class="spread group">${tr('Change the input','تغییر ورودی')} <b id="nv"></b></label><input id="n" type="range" min="1" max="9" value="4">
     <div class="cols" id="outputs" aria-live="polite"></div><pre id="steps"></pre>
     <a href="#lab/${i}" id="try">${tr('Edit in Python Lab →','ویرایش در آزمایشگاه پایتون ←')}</a></section>
     <article class="copy"><h2>${caseExample[0]}</h2><p>${caseExample[1]}</p></article>
     <h2 class="group">${tr('Try it yourself','خودت حل کن')}</h2><p class="group">${fmt(l.context,7)}
     ${tr('Find both results before opening the solution.','پیش از دیدن راه‌حل، هر دو مقدار را حساب کن.')}</p>
     <details class="extra"><summary>${tr('Show solution','نمایش راه‌حل')}</summary>${explain(l,7)}</details>`;
 last=key;save('location',last);
 main.innerHTML=`<div class="narrow" data-reading="${i}"><a class="back" href="#curriculum/${chapter}">${icon('back')}
 ${tr('Chapter lessons','درس‌های فصل')}</a>
 <div class="eyebrow">${chapterLabel(chapter)} · ${tr('Lesson '+(position+1)+' of '+chapterSize,'درس '+digits(position+1)+' از '+digits(chapterSize))}</div>
 <h1>${l.title}</h1>
 ${reading.content}
 ${l.formula?displayEquation(l.formula)+`<p class="study-recap">${l.takeaway}</p>`:''}
 ${examplesPanel}
 ${labCode?`<details class="extra"><summary>${tr('PyTorch implementation · run locally','پیاده‌سازی با PyTorch روی رایانه')}</summary>
  <p>${tr('Requires a Python environment with PyTorch installed.','برای اجرا، پایتون و کتابخانهٔ PyTorch باید نصب باشند.')}</p>
  <pre>${escapeText(labCode)}</pre><button id="torch">${tr('Download PyTorch example','دریافت فایل پایتورچ')}</button></details>`:''}
 ${reading.footer}
 <div class="links">
  ${button('quiz/'+key,tr('Take lesson quiz ','آزمون درس ')+icon('arrow'),true)}
  ${passed(key)?button(route(following),tr('Continue','ادامه')):`<small>${questionCountText(l.questions.length+(l.calculate?l.labels.length:0))} · ${tr('80% to pass','حدنصاب قبولی ۸۰٪')}</small>`}
 </div>
 <div class="spread group">
  ${previous!==undefined?button('lesson'+previous,tr('Previous lesson','درس قبلی')):''}
  <a href="#curriculum/${chapter}">${tr('All lessons in this chapter','همهٔ درس‌های این فصل')}</a>
 </div></div>`;
 if(l.calculate){
  function update(){
   const n=+$('#n').value;
   $('#nv').textContent='N = '+n;$('#scenario').textContent=fmt(l.context,n);
   $('#outputs').innerHTML=l.calculate(n).map((v,k)=>'<div>'+l.labels[k]+'<b class="result">'+v+'</b></div>').join('');
   $('#steps').textContent=code(l,n);$('#try').href='#lab/'+i+'/'+n;
  }
  $('#n').oninput=update;update();
 }
 if(labCode)$('#torch').onclick=()=>download('torch-'+i+'.py',labCode);
 const experiment = $('[data-lab]');
 if(experiment) mountExperiment(experiment,tr,experimentState);
 drawSessionVisual(i);
}
function explain(l,n){
 return '<pre>'+escapeText(code(l,n))+'</pre>'+l.calculate(n).map((v,k)=>l.labels[k]+' = <bdi dir="ltr">'+v+'</bdi>').join(' · ');
}
function escapeText(v){return String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')}
function shuffle(a){
 const b=[...a];
 for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}
 return b;
}
function questions(i,attempt){
 const l=units[i],n=1+(i*5+attempt*7+2)%9;
 const conceptual=l.questions.map(([prompt,answer,b,c,why],id)=>({i,id,prompt,answer,options:shuffle([answer,b,c]),why}));
 const numeric=l.calculate?l.calculate(n).map((answer,j)=>({
  i,id:j+conceptual.length,prompt:fmt(l.context,n)+' <b>'+l.labels[j]+tr('?','؟')+'</b>',
  answer,why:explain(l,n)
 })):[];
 return [...conceptual,...numeric];
}
function sample(k,attempt){
 if(k.startsWith('lesson'))return shuffle(questions(+k.slice(6),attempt));
 const final=k==='final';
 const ids=final?lessonOrder:chapterLessons[Number(k.slice(7))];
 return shuffle(ids.flatMap(i=>{
  const q=questions(i,attempt);
  if(final)return [q[(i+attempt)%q.length]];
  return [q[attempt%q.length],q[(attempt+2)%q.length]];
 }));
}
// Store IDs, never translated answer strings, so a language change preserves the exam.
let exam=null;
function createExam(k,attempt){
 const order=sample(k,attempt).map(q=>({
  i:q.i,id:q.id,
  choices:q.options?.map(o=>units[q.i].questions[q.id].slice(1,4).indexOf(o))
 }));
 return {k,attempt,order,answers:[],graded:false};
}
function localizedQuestions(session){
 return session.order.map(({i,id,choices})=>{
  const q=questions(i,session.attempt)[id];
  if(choices)q.options=choices.map(j=>units[i].questions[id][j+1]);
  return q;
 });
}
function quiz(k,keep=false){
 if(!keep||exam?.k!==k)exam=createExam(k,scores[k]?.tries||0);
 const qs=localizedQuestions(exam),attempt=exam.attempt;
 const isLesson=k.startsWith('lesson');
 main.innerHTML=`<div class="narrow"><a class="back" href="${isLesson?'#'+k:'#practice'}">${icon('back')}${isLesson?tr('Back to lesson','بازگشت به درس'):tr('Back to practice','بازگشت به تمرین‌ها')}</a>
 <div class="eyebrow">${tr('Attempt ','نوبت ')}${digits(attempt+1)} · ${digits(qs.length)} ${tr('questions','سؤال')}</div><h1>${name(k)}</h1>
 <p class="lead">${tr('Score at least 80% to pass.','حدنصاب قبولی ۸۰٪ است.')}${qs.some(q=>!q.options)
  ?tr(' Enter numeric answers without units. Use a decimal point for fractions.',' پاسخ عددی را بدون واحد، با ارقام فارسی یا انگلیسی بنویس. برای اعشار از نقطه یا ممیز استفاده کن.'):''}</p>
 <div id="result" aria-live="polite"></div><form>
 ${qs.map((q,j)=>`<fieldset><legend>${tr('Question ','سؤال ')}${digits(j+1)}</legend><p>${q.prompt}</p>
 ${q.options?q.options.map((o,a)=>`<label class="choice"><input type="radio" name="q${j}" value="${a}" required ${exam.answers[j]===String(a)?'checked':''}><span>${o}</span></label>`).join(''):`<input type="text" inputmode="decimal" class="numeric" name="q${j}" required aria-label="${tr('Answer ','پاسخ ')}${digits(j+1)}" placeholder="${tr('Your answer','پاسخ شما')}" autocomplete="off">`}
 <div class="feedback"></div></fieldset>`).join('')}<button class="primary" type="submit">${tr('Check answers','تصحیح پاسخ‌ها')} ${icon('arrow')}</button></form></div>`;
 const form=$('form'),fields=[...form.querySelectorAll('fieldset')];
 qs.forEach((q,j)=>{
  if(q.options)return;
  const input=fields[j].querySelector('input');
  input.value=exam.answers[j]??'';
  input.oninput=()=>input.setCustomValidity(validNumber(input.value)?'':tr('Enter a number.','یک عدد وارد کن.'));
  if(input.value)input.oninput();
 });
 function review(record){
  let correct=0;
  qs.forEach((q,j)=>{
   const a=Number(numberText(exam.answers[j]));
   const ok=q.options?q.options[a]===q.answer:Math.abs(a-q.answer)<1e-6;
   correct+=Number(ok);
   const field=fields[j];field.disabled=true;
   field.querySelector('.feedback').innerHTML=`<p class="${ok?'good':'wrong'}"><b>${ok?tr('Correct','درست'):tr('Review this answer','پاسخ درست')} · <bdi dir="${q.options?'auto':'ltr'}">${q.answer}</bdi></b></p><div>${q.why}</div><a href="#lesson${q.i}">${tr('Review ','مرور درس ')}${units[q.i].title} ${icon('arrow',15)}</a>`;
  });
  const pct=scorePercent(correct,qs.length),ok=pct>=80;
  if(record){
   scores[k]={best:Math.max(pct,scores[k]?.best||0),tries:attempt+1};save('academy',scores);
   last=ok?next():k;save('location',last);exam.graded=true;
  }
  const target=keys[keys.indexOf(k)+1];
  $('#result').innerHTML=`<section class="panel"><h2 class="${ok?'good':'wrong'}">${digits(correct)} ${tr('/','از')} ${digits(qs.length)} · ${percent(pct)} · ${ok?tr('Passed','قبول شدی'):tr('Try again','دوباره تلاش کن')}</h2><p>${tr('Best score ','بهترین نمرهٔ شما ')}${percent(scores[k].best)}${tr('. Review the explanations below.',' است. توضیح هر پاسخ را در ادامه بخوان.')}</p>
  <div class="links">${ok?button(target?route(target):'progress',target?tr('Next · ','بعدی · ')+name(target):tr('View progress','مشاهدهٔ پیشرفت'),true):''}<button id="retry">${tr('Retry','تلاش دوباره')}</button></div></section>`;
  $('#retry').onclick=()=>{quiz(k);scrollTo(0,0)};
  form.querySelector('button').remove();
 }
 if(exam.graded)review(false);
 form.onsubmit=e=>{
  e.preventDefault();
  if(exam.graded)return;
  const data=new FormData(form);
  exam.answers=qs.map((q,j)=>data.get('q'+j));
  review(true);scrollTo(0,0);
 };
}
function practice(){
 main.innerHTML=`<div class="narrow">${back()}<h1>${tr("Practice","تمرین")}</h1><p class="lead">${tr('Choose one lesson, review every lesson in a chapter, or take the final exam.','آزمون یک درس را انتخاب کن، همهٔ درس‌های یک فصل را مرور کن یا آزمون جامع را بده.')}</p>
 <div class="panel">${row('final',tr('Final exam · ','آزمون جامع · ')+questionCountText(learnerCount))}</div>
 <h2>${tr("Question bank","بانک سؤالات")}</h2><div class="group"><select aria-label="${tr('Filter by chapter','انتخاب فصل')}" id="filter"><option value="">${tr("All chapters","همهٔ فصل‌ها")}</option>${options(titles)}</select></div>
 <div id="bank"></div></div>`;
 function filter(){
  $('#bank').innerHTML=titles.map((t,i)=>$('#filter').value!==''&&+$('#filter').value!==i?'':`<section class="panel"><h3>${digits(pad(i))} · ${t}</h3>
  ${chapterLessons[i].map(j=>row('lesson'+j,units[j].title).replace('href="#lesson','href="#quiz/lesson')).join('')}${row('chapter'+i,tr('Chapter exam · ','آزمون فصل · ')+questionCountText(chapterLessons[i].length*2))}</section>`).join('');
 }
 $('#filter').onchange=filter;filter();
}
const options=(list,id=-1)=>list.map((t,i)=>`<option value="${i}" ${i===id?'selected':''}>${digits(pad(i))} · ${t}</option>`).join('');
function formulas(){
 main.innerHTML=`<div class="narrow">${back()}<h1>${tr("Formula sheet","برگهٔ فرمول‌ها")}</h1><p class="lead">${tr("Find an equation, then open its lesson to work through the numbers.","فرمول را پیدا کن و برای دیدن مثال عددی به درس مربوط به آن برو.")}</p>
 <div class="spread"><input id="find" aria-label="${tr('Search formulas','جست‌وجوی فرمول‌ها')}" placeholder="${tr('Search topic or symbol','جست‌وجوی موضوع یا نماد')}" type="search"></div>
 <div id="matches" class="group"></div></div>`;
 function show(){
  const normalize=s=>s.toLowerCase().replace(/ي/g,'ی').replace(/ك/g,'ک').replace(/[\s\u200c]/g,'');
  const q=normalize($('#find').value);
  $('#matches').innerHTML=lessonOrder.map(i=>{
   const l=units[i];
   const {chapter,source,parts}=lessonInfo[i];
   const rows=l.formula?[{title:l.title,formula:l.formula,part:'example'}]:[];
   const language=Number(fa);
   for(const part of parts){
    const section=teaching[source][part];
    for(const formula of section.math??[])rows.push({title:section.title[language],formula,part});
   }
   const seen=new Set();
   return rows.filter(r=>{
    const term=normalize(r.formula);
    if(seen.has(term))return false;
    seen.add(term);
    const section=teaching[source][r.part];
    const searchText=[l.title,lessons[source]?.title,titles[chapter],r.title,r.formula,...(section?.title??[])].join(' ');
    return normalize(searchText).includes(q);
   }).map(r=>`<section class="panel"><div class="num">${chapterLabel(chapter)}</div><h3>${r.title}</h3>
    ${displayEquation(r.formula)}<a href="#lesson${i}/${r.part}">${tr("Read the explanation","خواندن توضیح")}</a></section>`).join('');
  }).join('')||tr('No matching formulas.','فرمولی با این مشخصات پیدا نشد.');
 }
 $('#find').oninput=show;show();
}
function download(file,str){
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([str],{type:'text/plain'}));a.download=file;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
}
function progress(){
 const done=keys.filter(passed).length;
 main.innerHTML=`<div class="narrow">${back()}<h1>${tr("Your progress","پیشرفت شما")}</h1>
 <div class="panel"><h3>${digits(count())}${tr(' / '+learnerCount+' lessons',' از '+digits(learnerCount)+' درس')} · ${digits(keys.filter(k=>k.startsWith('chapter')&&passed(k)).length)}${tr(' / 14 chapter exams',' از ۱۴ آزمون فصل')}</h3>
 <div class="track"><i style="width:${100*done/keys.length}%"></i></div>
 <p>${done===keys.length?tr('Course complete. You passed every assessment.','دوره را تمام کردی و در همهٔ آزمون‌ها قبول شدی.'):passed('final')?tr('Final exam passed.','آزمون جامع را گذراندی.'):tr('Final exam pending.','آزمون جامع هنوز باقی مانده است.')}</p>
 ${next()!=='progress'?button(route(next()),tr('Continue · ','ادامه · ')+name(next()),true):''}</div>
 <p>${tr("Progress is stored in this browser. Export a file to move your best scores to another device. Import keeps the higher score and attempt count for each quiz.","پیشرفت شما در همین مرورگر ذخیره می‌شود. برای انتقال نمره‌ها به دستگاه دیگر، خروجی بگیر و آنجا فایل را وارد کن. هنگام ادغام، بالاترین نمره و بیشترین تعداد تلاش هر آزمون حفظ می‌شود.")}</p>
 <div class="links"><button id="export">${tr("Export progress","دریافت فایل پیشرفت")}</button><button id="import">${tr("Import progress","وارد کردن پیشرفت")}</button><input id="file" type="file" accept=".json" hidden></div><p id="msg" role="status"></p>
 <div class="group"><h2>${tr("Assessment history","سابقهٔ آزمون‌ها")}</h2>${keys.map(k=>row(k,name(k)+(scores[k]?' · '+digits(scores[k].tries)+tr(' attempt(s)',' بار شرکت'):'')).replace('href="#lesson','href="#quiz/lesson')).join('')}</div></div>`;
 $('#export').onclick=()=>download('neural-networks-progress.json',JSON.stringify({version:1,scores},null,2));
 $('#import').onclick=()=>$('#file').click();
 $('#file').onchange=async e=>{
  const file=e.target.files[0];if(!file)return;
  try{
   if(file.size>50000)throw Error();
   const data=JSON.parse(await file.text()),incoming=clean(data.scores);
   if(data.version!==1||!data.scores||Object.keys(incoming).length!==Object.keys(data.scores).length)throw Error();
   for(const [k,v] of Object.entries(incoming))scores[k]={best:Math.max(v.best,scores[k]?.best||0),tries:Math.max(v.tries,scores[k]?.tries||0)};
   save('academy',scores);last=next();save('location',last);progress();$('#msg').textContent=tr('Progress merged.','اطلاعات پیشرفت ادغام شد.');
  }catch{$('#msg').textContent=tr('Choose a valid course progress file.','یک فایل پیشرفت معتبر انتخاب کن.')}
 };
}
let worker,timeout;
function stopPython(){
 $('#language').disabled=false;
 clearTimeout(timeout);worker?.terminate();worker=null;
}
function lab(i,n){
 const l=units[i],starter=code(l,n);
 main.innerHTML=`<div class="narrow">${back()}<h1>${tr("Python Lab","آزمایشگاه پایتون")}</h1>
 <p class="lead">${tr("Change the input or rewrite the calculation. Predict both outputs before you run the program.","ورودی را تغییر بده یا محاسبه را بازنویسی کن. پیش از اجرا، هر دو خروجی را حدس بزن.")}</p>
 <select id="example" aria-label="${tr('Choose Python example','انتخاب مثال پایتون')}">${lessonOrder.filter(id=>units[id].calculate).map(id=>`<option value="${id}" ${id===i?'selected':''}>${chapterLabel(lessonInfo[id].chapter)} · ${units[id].title}</option>`).join('')}</select>
 <section class="sheet"><h3>${l.title}</h3><p>${fmt(l.context,n)}</p><p>${l.labels.join(' · ')}</p>
 <textarea id="editor" spellcheck="false" aria-label="${tr('Python code','کد پایتون')}"></textarea>
 <div class="flex"><button id="run" class="primary">${tr("Run Python","اجرای پایتون")}</button><button id="reset">${tr("Reset","بازنشانی")}</button><button id="download">${tr("Download .py","دریافت فایل پایتون")}</button></div>
 <pre id="console" dir="auto" role="status">${tr("Ready","آمادهٔ اجرا")}</pre>
 <small>${tr("Python runs in a separate browser worker. The first run downloads Pyodide from jsDelivr. Offline, download the script and run it with Python 3.","پایتون در مرورگر اجرا می‌شود. بار اول برای دریافت Pyodide از jsDelivr اینترنت لازم است. برای اجرای آفلاین، فایل را بگیر و با پایتون ۳ اجرا کن.")}</small>
 <details class="extra"><summary>${tr("Expected starter output","خروجی مورد انتظار کد اولیه")}</summary><pre>${l.calculate(n).join(' ')}</pre></details></section>
 <div class="spread"><a href="#lesson${i}">${tr("Back to lesson","بازگشت به درس")}</a><a href="labs/course_labs.py" download>${tr("Download the NumPy labs ↓","دریافت تمرین‌های NumPy ↓")}</a></div></div>`;
 const editor=$('#editor'),run=$('#run'),out=$('#console');
 editor.value=starter;
 $('#example').onchange=e=>location.hash='lab/'+e.target.value;
 const done=msg=>{stopPython();$('#language').disabled=false;run.textContent=tr('Run Python','اجرای پایتون');out.textContent=msg};
 $('#reset').onclick=()=>{done(tr('Ready','آمادهٔ اجرا'));editor.value=starter};
 $('#download').onclick=()=>download('example-'+pad(i)+'.py',editor.value);
 run.onclick=()=>{
  if(worker){done(tr('Stopped.','اجرا متوقف شد.'));return}
  $('#language').disabled=true;run.textContent=tr('Stop','توقف');out.textContent=tr('Loading Python…','در حال بارگیری پایتون…');
  const fallback=tr('Python could not load. Check your connection or download the script to run with Python 3.','پایتون بارگیری نشد. اینترنت را بررسی کن یا فایل را با پایتون ۳ اجرا کن.');
  try{
   worker=new Worker('assets/python-worker.js');
   worker.onmessage=e=>done(fa&&e.data==='Finished without output.'?'برنامه بدون خروجی اجرا شد.':fa&&e.data==='Unable to load Python. Reconnect or download the script to run with Python 3.'?fallback:e.data);
   worker.onerror=()=>done(fallback);
   timeout=setTimeout(()=>done(tr('Timed out. Try again or run locally.','زمان اجرا تمام شد. دوباره تلاش کن یا کد را روی رایانه اجرا کن.')),60000);
   worker.postMessage(editor.value);
  }catch{done(fallback)}
 };
}
function playground(){
 main.innerHTML=`<div class="narrow">${back()}<h1>${tr("Network playground","شبیه‌ساز شبکه")}</h1>
 <p class="lead">${tr("Train a two-input classifier on four corners. Blue dots are class 1. The background shows the prediction. A ring marks a mistake.","یک طبقه‌بند دوورودی را روی چهار گوشه آموزش بده. نقاط آبی از کلاس ۱ هستند. رنگ زمینه پیش‌بینی مدل را نشان می‌دهد و حلقه دور نقاط اشتباه کشیده می‌شود.")}</p>
 <section class="panel"><div class="spread"><select id="gate" aria-label="${tr('Target pattern','الگوی هدف')}"><option>AND</option><option>OR</option><option>XOR</option></select>
 <select id="architecture" aria-label="${tr('Architecture','معماری')}"><option>${tr("Single neuron","تک‌نورون")}</option><option>${tr("Hidden ReLU layer","لایهٔ پنهان ReLU")}</option></select></div>
 <div class="cols group"><div><canvas width="640" height="640" id="plot" role="img" aria-label="${tr('Decision regions','ناحیه‌های تصمیم')}"></canvas></div>
 <div><h3 id="quality" aria-live="polite"></h3><p class="muted" id="equation" dir="auto"></p>
 ${tr(['Weight 1','Weight 2','Bias'],['وزن اول','وزن دوم','بایاس']).map((t,j)=>`<label class="spread" for="w${j}">${t}<b id="v${j}"></b></label><input id="w${j}" type="range" min="-8" max="8" step="0.1" value="${[1,1,-.5][j]}">`).join('')}
 <div class="flex"><button class="primary" id="train">${tr("Train one epoch","آموزش یک دور")}</button><button id="restart">${tr("Reset","بازنشانی")}</button></div></div></div>
 <p id="hint"></p><p id="truth" class="muted"></p></section>
 <h2>${tr("Experiments in the lessons","آزمایش‌های داخل درس‌ها")}</h2><div class="panel group">${Object.entries(experimentLessons).map(([i])=>`<a class="row" href="#lesson${i}/experiment">${units[i].title} ${icon('arrow',16)}</a>`).join('')}</div></div>`;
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
 $('#quality').textContent=digits(correct)+tr(' / 4 correct',' پاسخ درست از ۴');
 $('#equation').textContent=hidden?'h₁ = ReLU(x − y), h₂ = ReLU(y − x)':tr('Features are x and y','ویژگی‌ها همان x و y هستند');
 $('#hint').textContent=fa?(hidden?'لایهٔ پنهان ثابت دو اختلاف علامت‌دار را از ReLU عبور می‌دهد. ورودی‌های با دو مؤلفهٔ مساوی به یک نقطه می‌روند. این ویژگی‌ها XOR را حل می‌کنند ولی نمی‌توانند ⁦(0,0)⁩ و ⁦(1,1)⁩ را از هم جدا کنند.':'برای AND و OR یک خط کافی است. الگوی XOR را امتحان کن، خط را حرکت بده و سپس لایهٔ پنهان را انتخاب کن.')+' در هر دور فقط وزن‌ها و بایاس خروجی با گام ۰٫۵ و در بازهٔ منفی ۸ تا مثبت ۸ تغییر می‌کنند. امتیاز صفر به کلاس ۱ تعلق دارد.':(hidden?'The fixed hidden layer measures the two signed differences after ReLU. Identical inputs map to the same point, so these features solve XOR but cannot separate (0,0) from (1,1).':'One straight line can separate AND and OR. Switch to XOR and try moving the line. Then select the hidden layer.')+' Each epoch adjusts only the output weights and bias, with step size 0.5 and slider limits ±8. A score of zero predicts class 1.';
 $('#truth').textContent=data.map(([x,y,t])=>'\u2066('+x+', '+y+') → '+predict(x,y)+'\u2069'+tr(' (target ',' (هدف ')+digits(t)+')').join(' · ');
 el.setAttribute('aria-label',$('#truth').textContent);
}
function closeMenu(){$('nav').classList.remove('open');$('#menu').setAttribute('aria-expanded','false')}
function pageLanguage(){
 const html=document.documentElement;
 html.lang=tr('en','fa');html.dir=tr('ltr','rtl');
 const language=$('#language');
 language.textContent=tr('فارسی','English');
 language.lang=tr('fa','en');
 language.title=tr('تغییر زبان به فارسی','Switch to English');
 $('#menu').setAttribute('aria-label',tr('Menu','فهرست'));
 $('nav').setAttribute('aria-label',tr('Main','منوی اصلی'));
 $('.skip').textContent=tr('Skip to content','رفتن به محتوا');
 $('#brandTitle').textContent=$('footer a').textContent=tr('Neural Networks','شبکه‌های عصبی');
 $('footer a:nth-child(2)').textContent=tr('Formula sheet','برگهٔ فرمول‌ها');
 $('footer a:last-child').textContent=tr('GitHub ↗','گیت‌هاب ↗');
}
function changeLanguage(){
 const previousY=window.scrollY;
 const open=[...main.querySelectorAll('details')].map(d=>d.open);
 const values=[...main.querySelectorAll('input[type=range],select,textarea,input[type=search]')].map(el=>
   el.tagName==='SELECT'?el.selectedIndex:el.value);
 const output=$('#console')?.textContent;
 if($('form')&&exam&&!exam.graded){
  const answers=new FormData($('form'));
  exam.answers=exam.order.map((_,j)=>answers.get('q'+j));
 }
 fa=!fa;localeData();save('language',tr('en','fa'));
 pageLanguage();render(true);
 main.querySelectorAll('details').forEach((el,j)=>el.open=!!open[j]);
 main.querySelectorAll('input[type=range],select,textarea,input[type=search]').forEach((el,j)=>{
  if(el.tagName==='SELECT')el.selectedIndex=values[j];
  else el.value=values[j];
 });
 $('#n')?.oninput();$('#filter')?.onchange();$('#find')?.oninput();
 if($('#console')&&output&&!['Ready','آمادهٔ اجرا','Loading Python…','در حال بارگیری پایتون…'].includes(output))
   $('#console').textContent=output;
 setTheme(document.documentElement.dataset.theme);
 $('#language').focus({preventScroll:true});scrollTo(0,previousY);
}
function render(keep=false){
 stopPython();closeMenu();
 const raw=location.hash.slice(1)||'course';
 const hash=legacyCourseRoute(raw);
 if(hash!==raw) history.replaceState(null,'','#'+hash);
 if(hash==='main'&&!keep&&$('h1')){main.focus();return}
 const [id,k,x]=hash.split('/');
 const active=id==='quiz'?'practice':pages.some(p=>p[0]===id)?id:'course';
 $('nav').innerHTML=pages.map(([slug,t],i)=>`<a href="#${slug}" ${active===slug?'class="active" aria-current="page"':''}>${tr(t,faPages[i])}</a>`).join('');
 if(/^lesson\d+$/.test(id)&&keys.includes(id)){
  const lesson=+id.slice(6);
  if(keep || main.querySelector('[data-reading]')?.dataset.reading!==String(lesson)){
   const state=keep?main.querySelector('[data-lab]')?.experimentSnapshot?.():undefined;
   workshop(lesson,state);
  }
 }
 else if(id==='quiz'&&keys.includes(k))quiz(k,keep);
 else if(id==='progress')progress();
 else if(id==='formulas')formulas();
 else if(id==='practice')practice();
 else if(id==='play')playground();
 else if(id==='lab')lab(Number.isInteger(+k)&&units[+k]?.calculate?+k:0,/^[1-9]$/.test(x)?+x:4);
 else home();
 document.title=$('h1').textContent+tr(' · Neural Networks',' · شبکه‌های عصبی');
 main.focus({preventScroll:true});
 if(!keep){
  const currentChapter=id==='curriculum'&&chapterLessons[Number(k)]?$('#unit'+k):null;
  if(currentChapter)currentChapter.open=true;
  const destination=id==='curriculum'?(currentChapter?.querySelector('summary')??$('#curriculum')):
   /^lesson\d+$/.test(id)&&k?document.getElementById('part-'+k):null;
  if(destination){
   destination.focus({preventScroll:true});
   destination.scrollIntoView();
  } else scrollTo(0,0);
 }
}
$('#theme').onclick=()=>{const t=dark()?'light':'dark';setTheme(t);save('theme',t)};
$('#menu').onclick=()=>$('#menu').setAttribute('aria-expanded',String($('nav').classList.toggle('open')));
$('nav').onclick=closeMenu;
addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
addEventListener('resize',()=>{
 drawArt();
 const reader=main.querySelector('[data-reading]');
 if(reader)drawSessionVisual(Number(reader.dataset.reading));
});
addEventListener('hashchange',()=>render());
$('#language').onclick=changeLanguage;
$('.skip').onclick=e=>{e.preventDefault();main.focus()};
pageLanguage();
setTheme(read('theme','light'));render();
