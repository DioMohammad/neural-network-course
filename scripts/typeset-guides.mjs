import fs from 'node:fs';
import katex from 'katex';

// Compile authored TeX to native MathML. Deployment requires neither a CDN nor JS typesetting.
const math = (tex) => katex.renderToString(tex, {
  output: 'mathml', displayMode: true, trust: false, throwOnError: true, strict: 'ignore'
}).replace('<span class="katex">','').replace(/<\/span>$/,'');
const map = JSON.parse(fs.readFileSync('scripts/formula-tex.json','utf8'));
const equationHtml = Object.fromEntries(Object.entries(map).map(([raw,tex])=>[
  raw, (Array.isArray(tex)?tex:[tex]).map(math).join('')
]));
fs.writeFileSync('assets/equation-data.js', "'use strict';\nconst nativeMath = "+JSON.stringify(equationHtml,null,2)+';\n');
let count = 0;
for(const path of fs.readdirSync('content/guides').filter(p=>/^session-.*\.txt$/.test(p)).sort()){
 const bundle = {};
 let entry;
 for(const line of fs.readFileSync('content/guides/'+path,'utf8').trim().split(/\n(?=@\d|[EFTUSPM]\|)/)){
   if(line.startsWith('@')){
    entry = {intro:[[],[]],title:[],steps:[]};
    bundle[Number(line.slice(1))]=entry;
   } else {
    const tag = line[0],value = line.slice(2);
    if(tag==='E'||tag==='F')entry.intro[tag==='F'?1:0].push(value);
    else if(tag==='T'||tag==='U')entry.title[tag==='U'?1:0]=value;
    else if(tag==='S')entry.steps.push({text:[value],math:[]});
    else if(tag==='P')entry.steps.at(-1).text[1]=value;
    else if(tag==='M')entry.steps.at(-1).math.push(math(value));
    else throw Error(path+' '+line);
   }
 }
 for(const [id,g] of Object.entries(bundle)){
  if(g.title.length!==2||!g.intro.every(a=>a.length)||g.steps.length<2||g.steps.some(s=>s.text.length!==2))throw Error('guide '+id);
 }
 count+=Object.keys(bundle).length;
 const first=path.includes('00-03');
 fs.writeFileSync('assets/guide-'+path.slice(8,-4)+'.js',
   "'use strict';\n"+(first?"const lessonGuides = {};\n":"")+"Object.assign(lessonGuides, "+JSON.stringify(bundle,null,2)+");\n");
}
console.log('Typeset',Object.keys(map).length,'reference formulas and',count,'lesson guides.');
