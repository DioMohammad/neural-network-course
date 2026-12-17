'use strict';
(() => {
  const $ = (s, r=document) => r.querySelector(s);
  const $$ = (s, r=document) => [...r.querySelectorAll(s)];
  const read = (key, fallback) => {try {return JSON.parse(localStorage.getItem('nn-course:'+key)) ?? fallback;} catch {return fallback;}};
  const write = (key, val) => {try {localStorage.setItem('nn-course:'+key, JSON.stringify(val));} catch {}};
  const num = (x, p=3) => Number.isFinite(x) ? (Math.abs(x)>1e5 ? x.toExponential(2) : Number(x.toFixed(p)).toString()) : 'overflow';
  const brand = $('.topbrand .brand');
  if (brand && brand.querySelector('small')) {
    brand.href = 'index.html';
    const link = brand.querySelector('small');
    if (read('language', 'en') === 'fa') {
      link.lang = 'fa';
      link.dir = 'rtl';
      link.textContent = 'بازگشت به دورهٔ فارسی';
    } else link.textContent = '← Back to interactive course';
    $('.progress-label span').textContent = 'HANDBOOK READING';
  }
  const theme = $('#theme');
  const applyTheme = (value) => {
    document.documentElement.dataset.theme = value;
    theme.textContent = value === 'dark' ? '☀' : '☾';
    theme.setAttribute('aria-label', value==='dark'?'Switch to light theme':'Switch to dark theme');
  };
  applyTheme(read('theme','light'));
  theme.addEventListener('click', () => {const t=document.documentElement.dataset.theme==='dark'?'light':'dark';applyTheme(t);write('theme',t);});
  $('#print').addEventListener('click',()=>window.print());
  const nav = $('#sidebar'), toggle = $('#nav-toggle');
  const setNav = state => {nav.classList.toggle('open',state);toggle.setAttribute('aria-expanded',String(state));};
  toggle.addEventListener('click',()=>setNav(!nav.classList.contains('open')));
  $$('#course-nav a').forEach(a=>a.addEventListener('click',()=>setNav(false)));
  document.addEventListener('keydown',e=>{if(e.key==='Escape'){setNav(false);$('#search-results').hidden=true;$('#search').blur();}});
  const progress = new Set(read('completed',[]).filter(s=>/^0[0-8]$/.test(s)));
  function refreshProgress(){
    $('#progress-value').textContent=progress.size+'/9';
    $('#progress-bar').style.width=(progress.size/9*100)+'%';
    $$('[data-complete]').forEach(btn=>{
      const done=progress.has(btn.dataset.complete);
      btn.setAttribute('aria-pressed',String(done));
      btn.textContent=done?'✓ Chapter completed':'Mark chapter complete';
    });
    $$('[data-nav-check]').forEach(el=>el.textContent=progress.has(el.dataset.navCheck)?'✓':'');
    $$('[data-card-check]').forEach(el=>el.textContent=progress.has(el.dataset.cardCheck)?'✓ Completed':'Read chapter');
  }
  $$('[data-complete]').forEach(btn=>btn.addEventListener('click',()=>{
    const n=btn.dataset.complete;progress.has(n)?progress.delete(n):progress.add(n);write('completed',[...progress]);refreshProgress();
  }));
  refreshProgress();
  const checks=read('checks',{});
  $$('[data-check]').forEach(el=>{el.checked=!!checks[el.dataset.check];el.addEventListener('change',()=>{checks[el.dataset.check]=el.checked;write('checks',checks);});});
  const entries=[];
  $$('.chapter').forEach(ch=>{
    const title=ch.dataset.title;
    entries.push({name:title, section:'Chapter '+(ch.dataset.number??'reference'), id:ch.id, terms:ch.textContent.toLowerCase()});
    $$('h3',ch).forEach((h,i)=>{
      h.id=ch.id+'-topic-'+i;
      let body=h.textContent;
      let sib=h.nextElementSibling;
      while(sib && sib.tagName!=='H3' && !sib.classList.contains('chapter-footer')){body+=' '+sib.textContent;sib=sib.nextElementSibling;}
      entries.push({name:h.textContent,section:title,id:h.id,terms:body.toLowerCase()});
    });
  });
  $$('table').forEach(t=>{if(t.parentElement.classList.contains('table-wrap'))return;const w=document.createElement('div');w.className='table-wrap';t.before(w);w.append(t);});
  const search=$('#search'), results=$('#search-results');
  function searchTopics(){
    const tokens=search.value.toLowerCase().trim().split(/\s+/).filter(Boolean);results.replaceChildren();results.hidden=!tokens.length;if(!tokens.length)return;
    const matches=entries.filter(item=>tokens.every(t=>item.terms.includes(t))).sort((a,b)=>{
      const score=i=>tokens.reduce((n,t)=>n+(i.name.toLowerCase().includes(t)?3:0)+(i.section.toLowerCase().includes(t)?1:0),0);
      return score(b)-score(a);
    }).slice(0,12);
    if(!matches.length){const p=document.createElement('p');p.textContent='No matching topics. Try “Hebb”, “gradient” or “bias”.';results.append(p);return;}
    matches.forEach(item=>{const a=document.createElement('a');a.href='#'+item.id;a.textContent=item.name;const s=document.createElement('small');s.textContent=item.section;a.append(s);a.addEventListener('click',()=>{results.hidden=true;search.value='';});results.append(a);});
  }
  search.addEventListener('input',searchTopics);search.addEventListener('focus',searchTopics);
  search.addEventListener('keydown',e=>{if(e.key==='Enter'){const a=$('a',results);if(a){e.preventDefault();a.click();}}});
  document.addEventListener('click',e=>{if(!e.target.closest('.search-wrap'))results.hidden=true;});
  let pending=false;
  function activeChapter(){
    pending=false;const all = [$('#home'),...$$('.chapter')];let current=all[0].id;
    all.forEach(el=>{if(el.getBoundingClientRect().top<=window.innerHeight*.32)current=el.id;});
    $$('#course-nav a').forEach(a=>{const yes=a.hash==='#'+current;a.classList.toggle('active',yes);if(yes)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});
  }
  window.addEventListener('scroll',()=>{if(!pending){pending=true;requestAnimationFrame(activeChapter);}}, {passive:true});activeChapter();
  $$('.code-card').forEach(card=>{
    const btn=document.createElement('button');btn.type='button';btn.className='copy-btn';btn.textContent='Copy code';$('h4',card).append(btn);
    btn.addEventListener('click',async()=>{const text=$('code',card).textContent;try{await navigator.clipboard.writeText(text);btn.textContent='Copied ✓';}catch{const sel=getSelection(),range=document.createRange();range.selectNodeContents($('code',card));sel.removeAllRanges();sel.addRange(range);btn.textContent='Selected — copy manually';}setTimeout(()=>btn.textContent='Copy code',1800);});
  });
  const colors={teal:'#087f78',orange:'#cf8742',blue:'#355d8c',grid:'#dbe7e9',gray:'#69828d',ink:'#213d4a'};
  function graph(canvas, xlim, ylim, xlabel='', ylabel=''){
    const c=canvas.getContext('2d'), W=canvas.width,H=canvas.height,L=47,R=20,T=18,B=36;
    const X=x=>L+(x-xlim[0])/(xlim[1]-xlim[0])*(W-L-R), Y=y=>H-B-(y-ylim[0])/(ylim[1]-ylim[0])*(H-T-B);
    c.clearRect(0,0,W,H);c.fillStyle='#fff';c.fillRect(0,0,W,H);c.font='12px system-ui';c.fillStyle=colors.gray;c.strokeStyle=colors.grid;c.lineWidth=1;
    for(let i=0;i<=6;i++){let x=xlim[0]+i/6*(xlim[1]-xlim[0]),xx=X(x);c.beginPath();c.moveTo(xx,T);c.lineTo(xx,H-B);c.stroke();c.textAlign='center';c.fillText(num(x,1),xx,H-B+16);}
    for(let i=0;i<=4;i++){let y=ylim[0]+i/4*(ylim[1]-ylim[0]),yy=Y(y);c.beginPath();c.moveTo(L,yy);c.lineTo(W-R,yy);c.stroke();c.textAlign='right';c.fillText(num(y,2),L-5,yy+4);}
    c.strokeStyle=colors.gray;c.strokeRect(L,T,W-L-R,H-T-B);c.fillStyle=colors.ink;c.textAlign='center';c.fillText(xlabel,(L+W-R)/2,H-6);c.save();c.translate(12,(T+H-B)/2);c.rotate(-Math.PI/2);c.fillText(ylabel,0,0);c.restore();
    const clip=()=>{c.save();c.beginPath();c.rect(L,T,W-L-R,H-T-B);c.clip();};
    function line(points,color,width=2){clip();c.strokeStyle=color;c.lineWidth=width;c.beginPath();points.forEach(([x,y],i)=>{if(i)c.lineTo(X(x),Y(y));else c.moveTo(X(x),Y(y));});c.stroke();c.restore();}
    function dot(x,y,color,r=5){clip();c.fillStyle=color;c.strokeStyle='#fff';c.lineWidth=1.5;c.beginPath();c.arc(X(x),Y(y),r,0,Math.PI*2);c.fill();c.stroke();c.restore();}
    return {c,X,Y,clip,line,dot,L,R,T,B,W,H};
  }
  function bindLab(lab){
    const fields = Object.fromEntries($$('[data-field]',lab).map(el=>[el.dataset.field,el]));
    const value = k => fields[k].type==='range'?Number(fields[k].value):fields[k].value;
    const out=(k,v)=>{const el=$('[data-output="'+k+'"]',lab);if(el)el.textContent=v;};
    function fieldValues(){$$('[data-value]',lab).forEach(el=>el.textContent=num(value(el.dataset.value))); }
    const change=fn=>Object.values(fields).forEach(el=>el.addEventListener(el.type==='range'?'input':'change',()=>{fieldValues();fn();}));
    const button=(name,fn)=>{const b=$('[data-action="'+name+'"]',lab);if(b)b.addEventListener('click',fn);};
    fieldValues();
    return {value,out,change,button,canvas:$('canvas',lab)};
  }
  const acts={hardlim:n=>n>=0?1:0,hardlims:n=>n>=0?1:-1,purelin:n=>n,satlin:n=>Math.min(1,Math.max(0,n)),satlins:n=>Math.min(1,Math.max(-1,n)),logsig:n=>1/(1+Math.exp(-n)),tansig:Math.tanh,poslin:n=>Math.max(0,n)};
  $$('[data-lab]').forEach(lab=>{
    const {value:v,out,change,button,canvas}=bindLab(lab);
    if(lab.dataset.lab==='neuron'){
      function draw(){
        const n=v('p')*v('w')+v('b'), f=v('f'), a=acts[f](n);
        out('n',num(n));out('a',num(a));
        const bound=Math.max(3,Math.abs(n)*1.12),yr=f==='purelin'?[-bound,bound]:f==='poslin'?[-.3,bound]:[-1.3,1.3];
        const g=graph(canvas,[-bound,bound],yr,'net input n','output a');
        if(f==='hardlim'||f==='hardlims'){
          const low=f==='hardlim'?0:-1;g.line([[-bound,low],[0,low]],colors.teal,2.4);g.line([[0,1],[bound,1]],colors.teal,2.4);
        } else g.line(Array.from({length:300},(_,i)=>{const x=-bound+i/299*2*bound;return [x,acts[f](x)];}),colors.teal,2.5);
        g.dot(n,a,colors.orange,7);
      }change(draw);draw();
    }
    if(lab.dataset.lab==='boundary'){
      const data=[[-2,-1,0],[-1.8,1,0],[-.7,-1.5,0],[.7,1.5,1],[1.6,-.6,1],[2,1.3,1]];
      function draw(){
        const w1=v('w1'),w2=v('w2'),b=v('b');
        const pred=(x,y)=>w1*x+w2*y+b>=0?1:0;
        out('acc',data.filter(([x,y,t])=>pred(x,y)===t).length+'/6');
        out('eq',num(w1,1)+'x₁ '+(w2>=0?'+ ':'− ')+num(Math.abs(w2),1)+'x₂ '+(b>=0?'+ ':'− ')+num(Math.abs(b),1)+' = 0');
        const g=graph(canvas,[-3,3],[-2.5,2.5],'p₁','p₂');const {c,L,R,T,B,W,H}=g;
        g.clip();for(let x=L;x<W-R;x+=6){for(let y=T;y<H-B;y+=6){const xx=-3+(x-L)/(W-L-R)*6,yy=2.5-(y-T)/(H-T-B)*5;c.fillStyle=pred(xx,yy)?'#087f7815':'#cf874218';c.fillRect(x,y,6,6);}}c.restore();
        if(Math.abs(w2)>1e-9)g.line([[-3,(3*w1-b)/w2],[3,(-3*w1-b)/w2]],colors.blue,3);
        else if(Math.abs(w1)>1e-9)g.line([[-b/w1,-2.5],[-b/w1,2.5]],colors.blue,3);
        data.forEach(([x,y,t])=>g.dot(x,y,t?colors.teal:colors.orange,7));
      }change(draw);draw();
    }
    if(lab.dataset.lab==='hamming'){
      let hist=[];
      function draw(){
        let a=hist.at(-1),k=hist.length-1,lim=Math.max(1,v('a'),v('b'))*1.12;
        out('k',k);out('state','['+a.map(x=>num(x)).join(', ')+']');
        if(Math.abs(a[0]-a[1])<1e-9)out('winner','Tie / no unique winner');else if(Math.min(...a)<1e-10)out('winner',a[0]>a[1]?'Prototype 1':'Prototype 2');else out('winner','Competing');
        const g=graph(canvas,[0,Math.max(4,k)],[0,lim],'iteration','activity');
        hist[0].forEach((_,i)=>{const color=i?colors.teal:colors.orange;g.line(hist.map((s,k)=>[k,s[i]]),color);hist.forEach((s,k)=>g.dot(k,s[i],color,4));});
      }
      function reset(){hist=[[v('a'),v('b')]];draw();}
      button('step',()=>{const [a,b]=hist.at(-1),eps=v('eps');if(hist.length<201)hist.push([Math.max(0,a-eps*b),Math.max(0,b-eps*a)]);draw();});button('reset',reset);change(reset);reset();
    }
    if(lab.dataset.lab==='memory'){
      const patterns=['1000010000100001000011111','1111100100001000010000100'].map(s=>[...s].map(x=>x==='1'?1:-1));
      let input=[];
      function reset(){input=patterns[Number(v('pattern'))].slice();draw();}
      function draw(){
        const a=patterns[0],b=patterns[1],N=a.length,ref=patterns[Number(v('pattern'))],dot=(x,y)=>x.reduce((s,z,i)=>s+z*y[i],0),ab=dot(a,b);
        let c1=dot(a,input),c2=dot(b,input);
        if(v('rule')==='pinv'){const u=c1,t=c2,den=N*N-ab*ab;c1=(N*u-ab*t)/den;c2=(N*t-ab*u)/den;}
        const output=a.map((z,i)=>z*c1+b[i]*c2>=0?1:-1);
        out('before',input.filter((x,i)=>x!==ref[i]).length);out('after',output.filter((x,i)=>x!==ref[i]).length);
        const grids=[['source',ref],['input',input],['output',output]];
        grids.forEach(([name,arr])=>{
          const el=$('[data-grid="'+name+'"]',lab);el.replaceChildren();
          arr.forEach((x,i)=>{
            const cell=document.createElement(name==='input'?'button':'span');cell.className=(x===1?'on ':'')+(name!=='source'&&x!==ref[i]?'wrong':'');
            if(name==='input'){cell.type='button';cell.setAttribute('aria-label','Toggle row '+(Math.floor(i/5)+1)+' column '+(i%5+1));cell.setAttribute('aria-pressed',String(x===1));cell.addEventListener('click',()=>{input[i]*=-1;draw();$('[data-grid="input"]',lab).children[i].focus();});}
            el.append(cell);
          });
        });
      }
      $('[data-field="pattern"]',lab).addEventListener('change',reset);$('[data-field="rule"]',lab).addEventListener('change',draw);button('reset',reset);reset();
    }
    if(lab.dataset.lab==='descent'){
      let hist=[];
      function draw(){
        const kap=v('kappa'),a=v('alpha'),p=hist.at(-1);
        out('k',hist.length-1);out('loss',num(.5*(p[0]**2+kap*p[1]**2)));
        out('status',a<2/kap-1e-12?'Stable':Math.abs(a-2/kap)<1e-12?'At limit':'Unstable');
        const g=graph(canvas,[-4,4],[-3,3],'x₁','x₂');
        for(const e of [.5,1,2,4,8,16,24,32]){
          g.line(Array.from({length:150},(_,i)=>{const t=i/149*2*Math.PI;return [Math.sqrt(2*e)*Math.cos(t),Math.sqrt(2*e/kap)*Math.sin(t)];}),'#b2c8ce',1.2);
        }
        g.line(hist.filter(x=>x.every(Number.isFinite)),colors.teal,2.4);g.dot(0,0,colors.orange,6);hist.forEach(x=>{if(x.every(Number.isFinite))g.dot(...x,colors.teal,3.8);});
      }
      function reset(){hist=[[3,2]];draw();}
      function step(n=1){for(let i=0;i<n;i++){const [x,y]=hist.at(-1),a=v('alpha'),kap=v('kappa');if(hist.length>=301||Math.max(Math.abs(x),Math.abs(y))>1e12)break;hist.push([x*(1-a),y*(1-a*kap)]);}draw();}
      button('step',()=>step());button('ten',()=>step(10));button('reset',reset);change(reset);reset();
    }
    if(lab.dataset.lab==='lms'){
      let w=0,b=0,k=0;const P=[1,3],T=[4,8];
      function draw(){
        const loss=P.reduce((s,p,i)=>s+(T[i]-(w*p+b))**2,0)/2;
        out('weights',num(w)+' / '+num(b));out('k',k);out('loss',num(loss));
        const g=graph(canvas,[0,4],[-1,11],'input p','output a');
        g.line([[0,b],[4,4*w+b]],colors.teal,2.5);P.forEach((p,i)=>g.dot(p,T[i],colors.orange,7));
      }
      function reset(){w=0;b=0;k=0;draw();}
      function step(n=1){for(let j=0;j<n;j++){const i=k%2,p=P[i],t=T[i],e=t-(w*p+b),a=v('alpha');if(k>=1e5||Math.abs(w)+Math.abs(b)>1e12)break;w+=2*a*e*p;b+=2*a*e;k++;}draw();}
      button('step',()=>step());button('ten',()=>step(10));button('reset',reset);change(reset);reset();
    }
  });
})();
