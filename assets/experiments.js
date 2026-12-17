'use strict';
// Graph and simulation routines from the original course experiments.
function mountExperiment(lab, translate, saved={}) {
  const $ = (selector, root=lab) => root.querySelector(selector);
  const $$ = (selector, root=lab) => [...root.querySelectorAll(selector)];
  const num = (x, p=3) => Number.isFinite(x)
    ? (Math.abs(x)>1e5 ? x.toExponential(2) : Number(x.toFixed(p)).toString())
    : translate('overflow', 'سرریز');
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
    for(const [key,value] of Object.entries(saved.fields??{}))if(fields[key])fields[key].value=value;
    fieldValues();
    lab.experimentSnapshot=()=>({
      fields:Object.fromEntries(Object.entries(fields).map(([key,field])=>[key,field.value])),
      state:lab.captureExperiment?.()
    });
    return {value,out,change,button,canvas:$('canvas',lab)};
  }
  const acts={hardlim:n=>n>=0?1:0,hardlims:n=>n>=0?1:-1,purelin:n=>n,satlin:n=>Math.min(1,Math.max(0,n)),satlins:n=>Math.min(1,Math.max(-1,n)),logsig:n=>1/(1+Math.exp(-n)),tansig:Math.tanh,poslin:n=>Math.max(0,n)};
  {
    const {value:v,out,change,button,canvas}=bindLab(lab);
    if(lab.dataset.lab==='neuron'){
      function draw(){
        const n=v('p')*v('w')+v('b'), f=v('f'), a=acts[f](n);
        out('n',num(n));out('a',num(a));
        const bound=Math.max(3,Math.abs(n)*1.12),yr=f==='purelin'?[-bound,bound]:f==='poslin'?[-.3,bound]:[-1.3,1.3];
        const g=graph(canvas,[-bound,bound],yr,translate('net input n','n'),translate(translate('output a','a'),'a'));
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
      let hist=saved.state??[];
      lab.captureExperiment=()=>hist;
      function draw(){
        let a=hist.at(-1),k=hist.length-1,lim=Math.max(1,v('a'),v('b'))*1.12;
        out('k',k);out('state','['+a.map(x=>num(x)).join(', ')+']');
        if(Math.abs(a[0]-a[1])<1e-9)out('winner',translate('Tie / no unique winner','تساوی'));else if(Math.min(...a)<1e-10)out('winner',a[0]>a[1]?translate('Prototype 1','الگوی اول'):translate('Prototype 2','الگوی دوم'));else out('winner',translate('Competing','در حال رقابت'));
        const g=graph(canvas,[0,Math.max(4,k)],[0,lim],translate('iteration','k'),translate('activity','a'));
        hist[0].forEach((_,i)=>{const color=i?colors.teal:colors.orange;g.line(hist.map((s,k)=>[k,s[i]]),color);hist.forEach((s,k)=>g.dot(k,s[i],color,4));});
      }
      function reset(){hist=[[v('a'),v('b')]];draw();}
      button('step',()=>{const [a,b]=hist.at(-1),eps=v('eps');if(hist.length<201)hist.push([Math.max(0,a-eps*b),Math.max(0,b-eps*a)]);draw();});button('reset',reset);change(reset);if(saved.state)draw();else reset();
    }
    if(lab.dataset.lab==='memory'){
      const patterns=['1000010000100001000011111','1111100100001000010000100'].map(s=>[...s].map(x=>x==='1'?1:-1));
      let input=saved.state??[];
      lab.captureExperiment=()=>input;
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
            if(name==='input'){cell.type='button';cell.setAttribute('aria-label',translate('Toggle row ','تغییر سطر ')+(Math.floor(i/5)+1)+translate(' column ',' ستون ')+(i%5+1));cell.setAttribute('aria-pressed',String(x===1));cell.addEventListener('click',()=>{input[i]*=-1;draw();$('[data-grid="input"]',lab).children[i].focus();});}
            el.append(cell);
          });
        });
      }
      $('[data-field="pattern"]',lab).addEventListener('change',reset);$('[data-field="rule"]',lab).addEventListener('change',draw);button('reset',reset);if(saved.state)draw();else reset();
    }
    if(lab.dataset.lab==='descent'){
      let hist=saved.state??[];
      lab.captureExperiment=()=>hist;
      function draw(){
        const kap=v('kappa'),a=v('alpha'),p=hist.at(-1);
        out('k',hist.length-1);out('loss',num(.5*(p[0]**2+kap*p[1]**2)));
        out('status',a<2/kap-1e-12?translate('Stable','پایدار'):Math.abs(a-2/kap)<1e-12?translate('At limit','روی مرز پایداری'):translate('Unstable','ناپایدار'));
        const g=graph(canvas,[-4,4],[-3,3],'x₁','x₂');
        for(const e of [.5,1,2,4,8,16,24,32]){
          g.line(Array.from({length:150},(_,i)=>{const t=i/149*2*Math.PI;return [Math.sqrt(2*e)*Math.cos(t),Math.sqrt(2*e/kap)*Math.sin(t)];}),'#b2c8ce',1.2);
        }
        g.line(hist.filter(x=>x.every(Number.isFinite)),colors.teal,2.4);g.dot(0,0,colors.orange,6);hist.forEach(x=>{if(x.every(Number.isFinite))g.dot(...x,colors.teal,3.8);});
      }
      function reset(){hist=[[3,2]];draw();}
      function step(n=1){for(let i=0;i<n;i++){const [x,y]=hist.at(-1),a=v('alpha'),kap=v('kappa');if(hist.length>=301||Math.max(Math.abs(x),Math.abs(y))>1e12)break;hist.push([x*(1-a),y*(1-a*kap)]);}draw();}
      button('step',()=>step());button('ten',()=>step(10));button('reset',reset);change(reset);if(saved.state)draw();else reset();
    }
    if(lab.dataset.lab==='lms'){
      let [w,b,k]=saved.state??[0,0,0];
      lab.captureExperiment=()=>[w,b,k];
      const P=[1,3],T=[4,8];
      function draw(){
        const loss=P.reduce((s,p,i)=>s+(T[i]-(w*p+b))**2,0)/2;
        out('weights',num(w)+' / '+num(b));out('k',k);out('loss',num(loss));
        const g=graph(canvas,[0,4],[-1,11],translate('input p','p'),translate(translate('output a','a'),'a'));
        g.line([[0,b],[4,4*w+b]],colors.teal,2.5);P.forEach((p,i)=>g.dot(p,T[i],colors.orange,7));
      }
      function reset(){w=0;b=0;k=0;draw();}
      function step(n=1){for(let j=0;j<n;j++){const i=k%2,p=P[i],t=T[i],e=t-(w*p+b),a=v('alpha');if(k>=1e5||Math.abs(w)+Math.abs(b)>1e12)break;w+=2*a*e*p;b+=2*a*e;k++;}draw();}
      button('step',()=>step());button('ten',()=>step(10));button('reset',reset);change(reset);if(saved.state)draw();else reset();
    }
  }
}
