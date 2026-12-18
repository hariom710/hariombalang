const { chromium } = require('@playwright/test');
const B='http://localhost:4192';
(async()=>{
  const b=await chromium.launch({channel:'chrome',headless:true});
  const ctx=await b.newContext({viewport:{width:1440,height:900}});
  const page=await ctx.newPage();
  const cdp=await ctx.newCDPSession(page);await cdp.send('Network.enable');
  async function summary(label){
    const d=await page.evaluate(()=>{const r=performance.getEntriesByType('resource');return{n:r.length,ts:r.reduce((s,x)=>s+(x.transferSize||0),0),eb:r.reduce((s,x)=>s+(x.encodedBodySize||0),0),db:r.reduce((s,x)=>s+(x.decodedBodySize||0),0)};});
    console.log(label+': reqs='+d.n+' transferKB='+Math.round(d.ts/1024)+' encodedKB='+Math.round(d.eb/1024)+' decodedKB='+Math.round(d.db/1024));
  }
  // CORRECT methodology: clear once, never disable cache during the measured visits.
  await cdp.send('Network.clearBrowserCache');
  await page.goto(B+'/',{waitUntil:'load'});await page.waitForTimeout(2500);await summary('COLD (delivery-preview, br)');
  await page.goto(B+'/',{waitUntil:'load'});await page.waitForTimeout(2500);await summary('WARM visit 1');
  await page.goto(B+'/',{waitUntil:'load'});await page.waitForTimeout(2500);await summary('WARM visit 2');
  await b.close();
})();
