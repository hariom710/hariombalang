/*
 * Phase 09A navigation-scenario profiler: direct hash navigation, rapid scroll,
 * live resize. Captures resource requests triggered by each scenario.
 */
const { chromium } = require('@playwright/test');
const fs = require('fs');
const path = require('path');
const URL = 'http://localhost:4180/';
const OUT = path.join('docs','Reports','Phase_09A_Evidence');

async function scenario(browser, name, fn){
  const ctx = await browser.newContext({ viewport:{width:1280,height:720}, deviceScaleFactor:1, reducedMotion:'no-preference' });
  const page = await ctx.newPage();
  await page.route('**/api.emailjs.com/**', r=>r.abort());
  const urls=[];
  page.on('request', r=>urls.push(r.url().replace(URL,'/')));
  await page.goto(URL,{waitUntil:'load',timeout:120000});
  await page.waitForTimeout(2500);
  const before=urls.length;
  await fn(page);
  await page.waitForTimeout(2500);
  const added=urls.slice(before);
  const ctxCount=await page.evaluate(()=>document.querySelectorAll('canvas').length);
  await ctx.close();
  return {scenario:name, requestsBefore:before, requestsAfter:urls.length, newRequests:added.length, newUrls:added.slice(0,40), canvasCount:ctxCount};
}

(async()=>{
  fs.mkdirSync(OUT,{recursive:true});
  const b=await chromium.launch({channel:'chrome',headless:true});
  const results=[];
  results.push(await scenario(b,'direct_hash_contact', async p=>{ await p.goto(URL+'#contact',{waitUntil:'load'}); }));
  results.push(await scenario(b,'direct_hash_tech', async p=>{ await p.goto(URL+'#tech',{waitUntil:'load'}); }));
  results.push(await scenario(b,'rapid_scroll_bottom', async p=>{ for(let i=0;i<12;i++){ await p.mouse.wheel(0,1800); await p.waitForTimeout(60);} }));
  results.push(await scenario(b,'navbar_section_click', async p=>{ const l=p.locator('nav a').first(); if(await l.count()) await l.click().catch(()=>{}); }));
  results.push(await scenario(b,'live_resize_desktop_mobile', async p=>{ await p.setViewportSize({width:390,height:844}); }));
  results.push(await scenario(b,'live_resize_mobile_desktop', async p=>{ await p.setViewportSize({width:1920,height:1080}); }));
  await b.close();
  fs.writeFileSync(path.join(OUT,'navigation-data.json'),JSON.stringify(results,null,2));
  console.table(results.map(r=>({scenario:r.scenario,newRequests:r.newRequests,canvas:r.canvasCount})));
})();
