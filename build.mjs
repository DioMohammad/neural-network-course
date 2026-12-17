import fs from 'node:fs/promises';
import {fileURLToPath, pathToFileURL} from 'node:url';
import path from 'node:path';
const root = path.dirname(fileURLToPath(import.meta.url));
const katex = process.env.KATEX_MODULE
  ? await import(pathToFileURL(process.env.KATEX_MODULE).href)
  : await import('katex');
const renderToString = katex.renderToString ?? katex.default.renderToString;
const chapters = [
 ['00','Course roadmap','Orientation','Define the workflow and mathematical notation.'],
 ['01','AI & neural networks','Foundations','Learning paradigms, history, capabilities and limitations.'],
 ['02','Neuron & architectures','Network models','Transfer functions, forward propagation and recurrence.'],
 ['03','Classical networks','Network models','Perceptron, Hamming and Hopfield-type memory.'],
 ['04','Perceptron learning','Learning','Update rules, convergence and separability.'],
 ['05','Vector spaces & transforms','Mathematics','Basis, projection, Gram–Schmidt and eigenstructure.'],
 ['06','Hebbian learning','Learning','Associative memories, correlations and pseudoinverse.'],
 ['07','Performance & optimization','Mathematics','Taylor, gradient, Hessian, Newton and conjugate gradient.'],
 ['08','ADALINE & LMS','Learning','Minimum MSE, stochastic updates and adaptive filtering.']
];
let count = 0;
function math(html, source) {
 return html.replace(/\$\$([\s\S]*?)\$\$|\\\(([\s\S]*?)\\\)/g, (_, display, inline) => {
   let tex = (display ?? inline).trim().replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&');
   try {
      count++;
      const rendered = renderToString(tex, {output:'mathml',displayMode:display!==undefined,throwOnError:true,strict:'ignore',trust:false});
      return display !== undefined ? '<span class="equation">'+rendered+'</span>' : '<span class="inline-math">'+rendered+'</span>';
   } catch(e) { throw new Error(source+': '+tex+'\n'+e.message); }
 });
}
function enhance(html,id) {
 const tables=html.replace(/<table(?:\s[^>]*)?>[\s\S]*?<\/table>/g,t=>'<div class="table-wrap">'+t+'</div>');
 let i=0;
 return tables.replace(/<h3>/g,()=>'<h3 id="'+id+'-topic-'+i+++'">');
}
const nav = chapters.map(([n,t],i) =>
 '<a class="chapter-link" href="#ch'+n+'"><span class="nav-num">'+n+'</span><span>'+t+'</span><span class="nav-check" data-nav-check="'+n+'" aria-hidden="true"></span></a>'
).join('');
const cards = chapters.map(([n,t,c,d]) =>
 '<a class="course-card" href="#ch'+n+'"><div class="card-top"><span class="card-num">'+n+'</span><span class="card-category">'+c+'</span></div><h3>'+t+'</h3><p>'+d+'</p><span class="card-bottom"><span data-card-check="'+n+'">Read chapter</span><b aria-hidden="true">→</b></span></a>'
).join('');
const bodies = [];
for (const [i,[n,t]] of chapters.entries()) {
 const file = 'src/chapters/'+n+'.html';
 const content = enhance(math(await fs.readFile(path.join(root,file),'utf8'),file),'ch'+n);
 const prev = i>0 ? 'ch'+chapters[i-1][0] : 'home';
 const next = i<chapters.length-1 ? 'ch'+chapters[i+1][0] : 'reference';
 bodies.push('<article class="chapter" id="ch'+n+'" data-number="'+n+'" data-title="'+t+'">'+content+'<div class="chapter-footer"><a href="#'+prev+'">← Previous</a><button type="button" class="complete" data-complete="'+n+'">Mark chapter complete</button><a href="#'+next+'">Next →</a></div><p class="source">Primary course reference: Ch'+Number(n)+'.pdf · supplemental explanations and original examples</p></article>');
}
bodies.push('<article class="chapter reference" id="reference" data-title="Formula atlas and review">'+enhance(math(await fs.readFile(path.join(root,'src/chapters/reference.html'),'utf8'),'reference'),'reference')+'</article>');
let template = await fs.readFile(path.join(root,'src/template.html'),'utf8');
await fs.writeFile(path.join(root,'handbook.html'),template.replace('{{NAV}}',nav).replace('{{CARDS}}',cards).replace('{{CHAPTERS}}',bodies.join('\n')));
console.log('Rendered '+count+' equations into handbook.html');
