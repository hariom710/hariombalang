// Probe: does an R3F <Canvas> with no scene children still create a WebGL context?
// Uses the live app: count canvases vs contexts at initial load (already known 16/16),
// then checks whether canvas elements exist independent of scene content.
const { chromium } = require('@playwright/test');
(async()=>{
  const b=await chromium.launch({channel:'chrome',headless:true});
  const p=await b.newPage({viewport:{width:1440,height:900}});
  await p.goto('http://localhost:4180/',{waitUntil:'load',timeout:120000});
  await p.waitForTimeout(3000);
  const info=await p.evaluate(()=>{
    const canvases=[...document.querySelectorAll('canvas')];
    const withCtx=canvases.filter(c=>{try{return c.getContext('webgl2')||c.getContext('webgl')}catch{return false}}).length;
    return {canvases:canvases.length,withCtx};
  });
  console.log('Initial load:',JSON.stringify(info));
  // Ball containers exist as DOM nodes regardless of scene children
  console.log('ball containers:',await p.locator('.hash-span#tech ~ div > div').count());
  await b.close();
})();
