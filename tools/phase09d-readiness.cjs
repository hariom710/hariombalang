/*
 * Phase 09D readiness verification: rapid scroll, direct hash, and the
 * interval between section arrival and graphics readiness (ink thresholds).
 */
const { chromium } = require('@playwright/test');
const URL='http://localhost:4180/';
const ink=(page,sel,idx=0)=>page.evaluate(({sel,idx})=>{
  const c=document.querySelectorAll(sel)[idx]; if(!c)return -1;
  const s=document.createElement('canvas');s.width=32;s.height=32;const x=s.getContext('2d');x.drawImage(c,0,0,32,32);
  const d=x.getImageData(0,0,32,32).data;let ink=0;for(let i=0;i<d.length;i+=4)if(d[i]+d[i+1]+d[i+2]>40)ink++;return ink;
},{sel,idx});
const earthSel='.hash-span#contact ~ div canvas';
const ballSel='.hash-span#tech ~ div canvas';
(async()=>{
  const b=await chromium.launch({channel:'chrome',headless:true});
  // Scenario 1: rapid scroll hero -> contact, measure time to Earth readiness
  {
    const p=await b.newPage({viewport:{width:1440,height:900}});
    await p.goto(URL,{waitUntil:'load',timeout:120000});
    await p.waitForTimeout(1500);
    const t0=Date.now();
    for(let i=0;i<25;i++){await p.mouse.wheel(0,1500);await p.waitForTimeout(20);}
    const arrived=Date.now()-t0;
    let readyMs=-1;
    for(let i=0;i<60;i++){const v=await ink(p,earthSel,0);if(v>100){readyMs=Date.now()-t0;break;}await p.waitForTimeout(250);}
    console.log('rapid-scroll-to-contact: arrival '+arrived+'ms, Earth ink-ready '+readyMs+'ms (from scroll start)');
    await p.close();
  }
  // Scenario 2: rapid scroll hero -> tech
  {
    const p=await b.newPage({viewport:{width:1440,height:900}});
    await p.goto(URL,{waitUntil:'load',timeout:120000});
    await p.waitForTimeout(1500);
    const t0=Date.now();
    for(let i=0;i<12;i++){await p.mouse.wheel(0,900);await p.waitForTimeout(20);}
    let readyMs=-1;
    for(let i=0;i<60;i++){const v=await ink(p,ballSel,6);if(v>40){readyMs=Date.now()-t0;break;}await p.waitForTimeout(250);}
    console.log('rapid-scroll-to-tech: ball6 ink-ready '+readyMs+'ms');
    await p.close();
  }
  // Scenario 3: direct hash #contact - is there a blank period?
  {
    const p=await b.newPage({viewport:{width:1440,height:900}});
    await p.goto(URL+'#contact',{waitUntil:'domcontentloaded',timeout:120000});
    const t0=Date.now();
    let readyMs=-1;
    for(let i=0;i<60;i++){const v=await ink(p,earthSel,0);if(v>100){readyMs=Date.now()-t0;break;}await p.waitForTimeout(250);}
    console.log('direct-#contact: Earth ink-ready '+readyMs+'ms from domcontentloaded');
    await p.close();
  }
  await b.close();
})();
