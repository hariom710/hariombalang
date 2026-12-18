const { chromium } = require('@playwright/test');
(async()=>{
  const b=await chromium.launch({channel:'chrome',headless:true});
  for (const [label,vp] of [['desktop',{width:1440,height:900}],['mobile',{width:390,height:844}]]) {
    const p=await b.newPage({viewport:vp});
    await p.goto('http://localhost:4190/',{waitUntil:'load',timeout:120000});
    await p.waitForTimeout(2500);
    const r=await p.evaluate(()=>{const c=[...document.querySelectorAll('canvas')];let ctx=0;for(const x of c){try{if(x.getContext('webgl2')||x.getContext('webgl'))ctx++}catch{}}return{canvases:c.length,contexts:ctx};});
    console.log(label+':',JSON.stringify(r));
    await p.close();
  }
  await b.close();
})();
