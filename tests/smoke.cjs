// npm install --no-save playwright && npx playwright install chromium
// node tests/smoke.cjs
const assert = require('node:assert/strict');
const {chromium} = require('playwright');
const {pathToFileURL} = require('node:url');
const {resolve} = require('node:path');
const fs = require('node:fs');
const url = pathToFileURL(resolve(__dirname,'../index.html')).href;
const answers = {
  gates:'FAIL', oracle:'INCONCLUSIVE', lock:'PASS', mutant:'PASS', judge:'FAIL',
  eyes:'INCONCLUSIVE', tool:'PASS', box:'INCONCLUSIVE', note:'FAIL', dice:'FAIL',
  human:'PASS', seal:'INCONCLUSIVE', back:'PASS', moon:'INCONCLUSIVE', tree:'FAIL'
};
(async()=>{
  const browser = await chromium.launch({executablePath:process.env.CHROME_PATH || undefined});
  try {
    const errors=[];
    const page=await browser.newPage({reducedMotion:'reduce',viewport:{width:390,height:844}});
    page.on('pageerror',err=>errors.push(String(err)));
    page.setDefaultTimeout(4000);
    const click=s=>page.locator(s).click();
    await page.goto(url+'?lang=tr&card=moon&mode=learn');
    await page.evaluate(()=>localStorage.setItem('chick','{"moon-0":true}'));
    await page.reload();
    assert.equal(await page.locator('input:checked').count(),1);
    await click('[data-tick="moon-1"]'); await click('[data-tick="moon-2"]');
    assert.match(await page.innerText('#progress'),/^0 \/ 15/);
    assert.equal(await page.locator('#move').isVisible(),false);
    await click('[data-mode="play"]');
    await click('[data-choice="PASS"]');
    assert.equal(await page.locator('.retry').count(),1);
    await click('#retry');
    await click('[data-choice="INCONCLUSIVE"]');
    await page.reload();
    assert.match(await page.innerText('#progress'),/^1 \/ 15/);
    await click('#reset');await click('#cancel');
    assert.match(await page.innerText('#progress'),/^1 \/ 15/);
    await click('#reset');await click('#confirmReset');
    assert.match(await page.innerText('#progress'),/^0 \/ 15/);
    await click('#browse');assert.equal(await page.locator('.deck button').count(),15);
    await click('[data-card="moon"]');await click('#share');
    assert.match(await page.inputValue('#link'),/card=moon&mode=play&lang=tr$/);
    const [png]=await Promise.all([page.waitForEvent('download'),click('#story')]);
    const buffer=fs.readFileSync(await png.path());
    assert.equal(buffer.readUInt32BE(16),1080);assert.equal(buffer.readUInt32BE(20),1920);
    await click('#close');
    for(const width of [320,390,768,1280]){
      await page.setViewportSize({width,height:850});
      for (const lang of ['en','tr']){
        await click('[data-lang='+lang+']');
        for(const [key,answer] of Object.entries(answers)){
          const result=await page.evaluate(({key,answer})=>{
            const over=()=>document.body.scrollWidth>innerWidth || document.getElementById('panel').scrollWidth>document.getElementById('panel').clientWidth+1;
            navigate(key,'learn');
            if(over()||document.querySelectorAll('.steps label').length!==3)return 'learn';
            navigate(key,'play');
            if(over())return 'quiz';
            document.querySelector('[data-choice='+answer+']').click();
            if(over()||!document.querySelector('.feedback:not(.retry)'))return 'feedback';
            return 'ok';
          },{key,answer});
          assert.equal(result,'ok', [key,lang,width,result].join(' '));
        }
      }
    }
    await click('#continue');assert.equal(await page.locator('dialog[open]').count(),1);
    await click('#close');assert.match(await page.innerText('#progress'),/^15 \/ 15/);
    await page.keyboard.press('ArrowRight');assert.match(page.url(),/card=gates/);
    await page.emulateMedia({reducedMotion:'no-preference'});
    await click('#reset');await click('#confirmReset');
    for (const width of [320,768,1280]){
      await page.setViewportSize({width,height:850});
      for (const lang of ['en','tr']){
        await click('[data-lang='+lang+']');
        for(const key of Object.keys(answers)){
          const result=await page.evaluate(key=>{
            navigate(key,'lab');
            const radios={gates:[2,0,1],oracle:[0,2],lock:[1],judge:[2,1],eyes:[2,1],tool:[1],box:[3],note:[1],seal:[0,1]};
            const all=s=>[...document.querySelectorAll('.lab '+s)];
            for(const [i,v] of (radios[key]||[]).entries()) all('fieldset')[i].querySelectorAll('input')[v].click();
            if(key==='mutant'||key==='dice'){
              const input=all('input')[key==='dice'?1:0];
              input.value=key==='dice'?5:50;input.dispatchEvent(new Event('input'));
            }
            if(key==='human'||key==='back') for(let j=0;j<2;j++)all('.lab-step')[0].click();
            if(key==='moon')for(const i of [0,1,0])all('.lab-step')[i].click();
            if(key==='tree')all('select').forEach((el,i)=>{el.value=i?0:2;el.dispatchEvent(new Event('change'))});
            all('.lab-check')[0].click();
            if(!all('.lab-result[data-ok="true"]').length)return 'result';
            if(document.body.scrollWidth>innerWidth||document.getElementById('panel').scrollWidth>document.getElementById('panel').clientWidth+1)return 'width';
            all('.lab-replay')[0].click();
            return all('.lab-result')[0].textContent?'replay':'ok';
          },key);
          assert.equal(result,'ok',[key,lang,width,result].join(' '));
        }
      }
    }
    await page.reload();
    assert.match(await page.innerText('#progress'),/^15 \/ 15/);
    await click('[data-mode="play"]');assert.match(await page.innerText('#progress'),/^0 \/ 15/);
    console.log('Passed: 15 independent labs, 2 languages, 3 widths, replay, separate scores.');
    await page.setViewportSize({width:390,height:844});
    await click('#portfolio');assert.equal(await page.locator('#defend').count(),0);await click('#close');
    for(const key of ['gates','lock','moon']){
      await page.evaluate(key=>navigate(key,'play'),key);
      await click('[data-choice='+answers[key]+']');
    }
    await click('#portfolio');
    await page.locator('details.record summary').first().click();
    await page.locator('[data-note=gates]').fill('My note </textarea><img src=x>');
    await click('#defend');
    const correctLabels=await page.evaluate(()=>[CASES.lock[lang][1],CASES.gates[lang][1],gaps.moon[lang==='tr'?1:0][0],
      lang==='en'?'The exercise met its stated criterion.':'Alıştırma belirtilen ölçütü sağladı.']);
    for(const label of correctLabels){
      const index=await page.locator('.roundOptions button').evaluateAll((els,label)=>els.findIndex(el=>el.textContent===label),label);
      assert.ok(index>=0);
      await page.locator('.roundOptions button').nth((index+1)%3).click();
      assert.equal(await page.locator('#advanceReview').count(),0);
      await page.locator('.roundOptions button').nth(index).click();await click('#advanceReview');
    }
    await click('#openCollection');
    assert.equal(await page.locator('.record img').count(),0);
    const [json]=await Promise.all([page.waitForEvent('download'),click('#exportPortfolio')]);
    const data=JSON.parse(fs.readFileSync(await json.path(),'utf8'));
    assert.equal(data.review.passed,true);assert.equal(data.review.errors,4);
    assert.equal(data.missions[0].note,'My note </textarea><img src=x>');
    await click('#close');await page.reload();assert.equal(await page.evaluate(()=>reviewed()),true);
    console.log('Passed: evidence unlock, Reviewer 2, rejection, text safety, notes and JSON.');
    await click('#move');await page.reload();assert.equal(await page.locator('.picture .go').count(),0);
    assert.deepEqual(errors,[]);
    console.log('Passed: bilingual cards × 4 widths, migration, progress, PNG, motion, keyboard, reset.');
  } finally { await browser.close() }
})().catch(err=>{console.error(err);process.exitCode=1});
