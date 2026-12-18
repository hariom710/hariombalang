const { chromium } = require('@playwright/test');
(async()=>{
  const b=await chromium.launch({channel:'chrome',headless:true});
  for(const hash of ['#contact','#tech','#about']){
    const p=await b.newPage({viewport:{width:1440,height:900}});
    const reqs=[];p.on('request',r=>reqs.push(r.url()));
    await p.goto('http://localhost:4180/'+hash,{waitUntil:'load',timeout:120000});
    await p.waitForTimeout(4000);
    const planet=reqs.filter(u=>u.includes('planet/')).length;
    const canvases=await p.locator('canvas').count();
    const scrollY=await p.evaluate(()=>Math.round(scrollY));
    console.log(hash,'planet reqs:',planet,'canvases:',canvases,'scrollY:',scrollY);
    await p.close();
  }
  await b.close();
})();
