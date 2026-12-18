/*
 * Phase 09D cache diagnostic: distinguish transferSize, encodedBodySize,
 * decodedBodySize, memory/disk cache, and 304 revalidation across cold vs warm loads.
 * Uses CDP Network.responseReceived fromCache + fetchEvents for each resource.
 */
const { chromium } = require('@playwright/test');
const URL='http://localhost:4180/';
(async()=>{
  const b=await chromium.launch({channel:'chrome',headless:true});
  const ctx=await b.newContext({viewport:{width:1440,height:900}});
  const page=await ctx.newPage();
  const cdp=await ctx.newCDPSession(page);
  await cdp.send('Network.enable');

  async function capture(label){
    const map=new Map();
    const onResp=(e)=>{const r=e.response; if(r.url.startsWith(URL)||r.url.includes('localhost')) map.set(e.requestId,{url:r.url.replace(URL,'/'),status:r.status,fromCache:r.fromCache||false,mime:r.mimeType,enc:r.encodedDataLength||0});};
    cdp.on('Network.responseReceived',onResp);
    await page.goto(URL,{waitUntil:'load',timeout:120000});
    await page.waitForTimeout(3000);
    cdp.off('Network.responseReceived',onResp);
    const perf=await page.evaluate(()=>performance.getEntriesByType('resource').map(r=>({n:r.name.replace(location.origin,'/'),ts:r.transferSize||0,eb:r.encodedBodySize||0,db:r.decodedBodySize||0,d:r.duration})));
    let cached=0,reval=0,full=0,tsum=0,esum=0,dsum=0;
    for(const r of perf){tsum+=r.ts;esum+=r.eb;dsum+=r.db; if(r.ts===0)cached++; else if(r.ts>0&&r.ts<r.eb*0.1)reval++; else full++;}
    let cdpcache=0;for(const m of map.values()) if(m.fromCache) cdpcache++;
    console.log(label+': perfResources='+perf.length+' transferKB='+Math.round(tsum/1024)+' encodedKB='+Math.round(esum/1024)+' decodedKB='+Math.round(dsum/1024)+' | ts=0:'+cached+' reval:'+reval+' full:'+full+' | CDP fromCache:'+cdpcache);
    return perf;
  }

  await cdp.send('Network.clearBrowserCache');
  await cdp.send('Network.setCacheDisabled',{cacheDisabled:true});
  await capture('COLD1');
  await cdp.send('Network.setCacheDisabled',{cacheDisabled:false});
  await capture('WARM1');
  await capture('WARM2');
  await b.close();
})();
