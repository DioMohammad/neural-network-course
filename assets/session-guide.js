'use strict';

function displayEquation(raw){
 const rendered=nativeMath[raw];
 return '<div class="formula math-display" dir="ltr">'+(rendered??escapeText(raw))+'</div>';
}

function sessionGuide(id){
 const guide=lessonGuides[id];
 const lang=Number(fa);
 const story=guide.intro[lang].map(p=>'<p>'+escapeText(p)+'</p>').join('');
 const steps=guide.steps.map((step,i)=>
  '<li><span class="step-index" aria-hidden="true">'+digits(i+1)+'</span><div class="step-body"><p>'+
  escapeText(step.text[lang])+'</p>'+
  step.math.map(m=>'<div class="formula math-display" dir="ltr">'+m+'</div>').join('')+
  '</div></li>').join('');
 return '<section id="part-coach" class="session-opening" tabindex="-1"><h2>'+
  tr('Start with the idea','از ایده شروع کنیم')+'</h2>'+story+'</section>'+
  renderSessionVisual(id)+
  '<section id="part-walkthrough" class="session-steps" tabindex="-1"><h2>'+
  escapeText(guide.title[lang])+'</h2><ol>'+steps+'</ol></section>';
}
