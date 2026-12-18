const { chromium } = require('@playwright/test');
(async()=>{
  const b=await chromium.launch({channel:'chrome',headless:true});
  const p=await b.newPage({viewport:{width:1440,height:900}});
  const cdp=await p.context().newCDPSession(p);
  await cdp.send('Network.enable');
  const events=[];
  cdp.on('Network.requestWillBeSent',e=>{if(e.request.url.includes('logo.svg'))events.push({type:'req',id:e.requestId,url:e.request.url,initiator:e.initiator&&e.initiator.type,stack:e.initiator&&e.initiator.stack?e.initiator.stack.callFrames.slice(0,2).map(f=>f.url+':'+f.lineNumber):null});});
  cdp.on('Network.responseReceived',e=>{if(e.response.url.includes('logo.svg'))events.push({type:'resp',id:e.requestId,status:e.response.status,fromCache:e.response.fromCache||false,transfer:e.response.encodedDataLength});});
  await cdp.send('Network.clearBrowserCache');
  await p.goto('http://localhost:4180/',{waitUntil:'load',timeout:120000});
  await p.waitForTimeout(4000);
  const perf=await p.evaluate(()=>performance.getEntriesByType('resource').filter(r=>r.name.includes('logo.svg')).map(r=>({name:r.name.replace(location.origin,'/'),ts:r.transferSize,eb:r.encodedBodySize,db:r.decodedBodySize,dur:r.duration, initiator:r.initiatorType})));
  console.log('CDP events:',JSON.stringify(events,null,2));
  console.log('Perf entries:',JSON.stringify(perf,null,2));
  console.log('DOM img logo refs:',await p.locator('img[src*="logo"]').count());
  await b.close();
})();
