// Run against a local static server with playwright-core and Google Chrome.
import assert from 'node:assert/strict';
import { chromium } from 'playwright-core';

const browser = await chromium.launch({channel:'chrome', headless:true});
try {
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('response', r => { if(r.status() >= 400 && !r.url().endsWith('favicon.ico')) errors.push(r.url()) });
  await page.goto('http://127.0.0.1:8000/');
  const toggle = () => page.click('#language');
  const go = async route => {
    await page.evaluate(hash => new Promise(resolve => {
      if(location.hash === '#'+hash) return resolve();
      addEventListener('hashchange', () => resolve(), {once:true});
      location.hash = hash;
    }), route);
  };
  const measure = async (lang,width,route) => {
    const issues = await page.evaluate(async lang => {
      await document.fonts.ready;
      const issues = [];
      const rtl = lang === 'fa';
      const root = document.documentElement;
      if(root.lang !== lang || root.dir !== (rtl?'rtl':'ltr')) issues.push('document direction');
      if(root.scrollWidth > root.clientWidth + 1) issues.push('page overflow');
      const art = document.querySelector('#net');
      if(art){
        const image = art.getBoundingClientRect();
        const title = document.querySelector('.hero h1').getBoundingClientRect();
        const links = document.querySelector('.hero .links').getBoundingClientRect();
        if(innerWidth>600){
          const center = r => (r.left+r.right)/2;
          const gap = (center(image)-center(title)) * (rtl?-1:1);
          if(gap < root.clientWidth*0.25) issues.push('hero art on text side');
        }else if(image.top < links.bottom-6) issues.push('hero art overlaps actions');
      }
      const controls = [...document.querySelectorAll('.bar > *')].map(e=>e.getBoundingClientRect()).filter(r=>r.width);
      for(let j=1;j<controls.length;j++){
        const a=controls[j-1], b=controls[j];
        if((rtl?b.right-a.left:a.right-b.left)>1) issues.push('header overlap');
      }
      for(const el of document.querySelectorAll('pre, textarea, .formula, .numeric, input[type=range]')){
        // The console initially shows a localized status, whereas code stays LTR.
        const expected = el.id==='console' && rtl ? 'rtl' : 'ltr';
        if(getComputedStyle(el).direction !== expected) issues.push((el.id||el.tagName)+' direction');
      }
      for(const el of document.querySelectorAll('.bar,.chapter summary,.btn,.formula,.choice,.sheet,.panel,.study-section,.study-outline,.memory-board,h1')){
        if(!el.classList.contains('math-display') && el.scrollWidth > el.clientWidth + 2) issues.push(el.outerHTML.slice(0,70));
      }
      return issues;
    },lang);
    assert.deepEqual(issues,[],lang+' '+width+' '+route+' '+JSON.stringify(issues));
  };
  for(const lang of ['en','fa']){
    if(lang==='fa'){
      await toggle();
      await page.reload();
      assert(await page.evaluate(async()=> (await document.fonts.load('700 18px Vazirmatn','فارسی')).length>0));
    }
    for(const width of [320,390,600,768,1024,1366]){
      await page.setViewportSize({width,height:840});
      const routes=['course','practice','formulas','play','lab/23','progress','quiz/final','lesson0','lesson27'];
      if(width===320)for(let i=1;i<57;i++)if(i!==27)routes.push('lesson'+i);
      for(const route of routes){
        await go(route);
        if(route==='course')await page.locator('.chapter').evaluateAll(nodes=>nodes.forEach(n=>n.open=true));
        await measure(lang,width,route);
        if(route.startsWith('lesson')){
          assert.equal(await page.locator('#part-figure').count(),1);
          assert((await page.locator('#part-walkthrough .step-body').count())>=2);
        }
      }
    }
    console.log(lang+' layout checks passed');
  }
  await go('curriculum/8');
  assert.equal(await page.locator('#unit8 a[href^="#lesson"]').count(),6);
  await go('lesson31');
  await page.waitForFunction(()=>document.querySelector('#part-figure img')?.naturalWidth>0);
  assert((await page.locator('#part-walkthrough math').count())>=1);
  const matrix=await page.locator('#part-walkthrough math').first().evaluate(async math=>{
    await document.fonts.ready;
    const table=math.querySelector('mtable');
    const bracket=table?.previousElementSibling;
    return {
      font:document.fonts.check('16px CourseMath'),
      bracket:bracket?.getBoundingClientRect().height,
      matrix:table?.getBoundingClientRect().height
    };
  });
  assert(matrix.font);
  assert(matrix.bracket >= matrix.matrix*.75,JSON.stringify(matrix));
  await go('lesson26/figure');
  await page.waitForFunction(()=>document.querySelector('#part-figure img')?.naturalWidth>0);
  assert.equal(await page.locator('#part-figure canvas').count(),1);
  await go('lesson0/example');
  assert.equal(await page.locator('#n').inputValue(),'4');
  assert.equal(await page.locator('#outputs .result').count(),2);
  await go('lesson6/experiment');
  assert.equal(await page.locator('#part-experiment').count(),1);
  await page.click('[data-action=step]');
  assert.equal(await page.textContent('[data-output=state]'),'[3.5, 1]');
  await toggle();
  assert.equal(await page.textContent('[data-output=state]'),'[3.5, 1]');
  await toggle();
  await page.click('.understanding summary');
  await page.click('.show-answer summary');
  assert(await page.locator('.show-answer').evaluate(el=>el.open));
  await go('lesson27/2');
  assert.match(page.url(),/#lesson51\/2$/);
  assert(await page.locator('#part-2').evaluate(el=>document.activeElement===el));
  assert.equal(await page.locator('a[href*="handbook.html"]').count(),0);
  await page.goto('http://127.0.0.1:8000/handbook.html#ch05-topic-8');
  await page.waitForURL('**/#lesson11');
  assert.equal(await page.locator('.study-section').count(),1);
  await go('curriculum/9');
  assert(await page.locator('#unit9').evaluate(el=>el.open));
  assert.equal(await page.locator('#unit9 a[href^="#lesson"]').count(),6);
  await go('lesson18/1');
  assert.match(page.url(),/#lesson42\/1$/);
  await go('quiz/chapter9');
  assert.equal(await page.locator('fieldset').count(),12);
  await go('quiz/lesson42');
  assert.equal(await page.locator('fieldset').count(),3);
  assert.equal(await page.locator('.numeric').count(),0);
  await go('quiz/lesson0');
  await page.locator('input[type=radio]').first().check();
  await page.locator('.numeric').first().fill('−۵٫۱۲');
  await page.locator('.numeric').last().fill('۳');
  assert(await page.locator('.numeric').first().evaluate(input=>input.checkValidity()));
  await toggle();
  assert.equal(await page.locator('.numeric').first().inputValue(),'−۵٫۱۲');
  assert(await page.locator('input[type=radio]').first().isChecked());
  for(const group of await page.locator('fieldset').all()){
    const radio=group.locator('input[type=radio]').first();
    if(await radio.count())await radio.check();
  }
  await page.click('button[type=submit]');
  await page.waitForSelector('#retry');
  const history=()=>page.evaluate(()=>localStorage.getItem('nn-course:academy'));
  const scores=await history();
  assert.equal(JSON.parse(scores).lesson0.tries,1);
  await toggle();
  assert.equal(await history(),scores);
  assert.equal(await page.locator('.feedback b').count()>=5,true);
  await go('lab/1');
  await page.fill('#editor','print(123)');
  await toggle();
  assert.equal(await page.inputValue('#editor'),'print(123)');
  await go('play');
  await page.selectOption('#gate','XOR');
  await page.selectOption('#architecture',{index:1});
  await page.click('#train');
  const weights=()=>page.locator('input[type=range]').evaluateAll(inputs=>inputs.map(input=>input.value));
  const trained=await weights();
  await toggle();
  assert.deepEqual(await weights(),trained);
  assert.equal(await page.inputValue('#gate'),'XOR');
  assert.equal(await page.locator('#architecture').evaluate(el=>el.selectedIndex),1);
  await page.setViewportSize({width:360,height:720});
  await page.click('#menu');
  await page.click('nav a[href="#course"]');
  await page.click('#unit0 summary');
  await toggle();
  assert(await page.locator('#unit0').evaluate(el=>el.open));
  await page.click('#theme');
  await toggle();
  assert.equal(await page.getAttribute('html','data-theme'),'dark');
  await measure('fa',360,'dark');
  assert.deepEqual(errors,[]);
  console.log('Language switching, numeric entry, grading and editor checks passed');
} finally {
  await browser.close();
}
