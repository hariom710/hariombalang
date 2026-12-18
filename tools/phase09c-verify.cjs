const { chromium } = require('@playwright/test');
(async()=>{
  const b=await chromium.launch({channel:'chrome',headless:true});
  const p=await b.newPage({viewport:{width:1440,height:900}});
  const reqs=[];
  p.on('request',r=>reqs.push(r.url()));
  await p.goto('http://localhost:4180/',{waitUntil:'load',timeout:120000});
  await p.waitForTimeout(4000);
  const initial=await p.evaluate(()=>{
    const cs=[...document.querySelectorAll('canvas')];
    let ctx=0; for(const c of cs){try{if(c.getContext('webgl2')||c.getContext('webgl'))ctx++}catch{}}
    return {canvases:cs.length,contexts:ctx,balls:document.querySelectorAll('.hash-span#tech ~ div canvas').length};
  });
  const planetAtLoad=reqs.filter(u=>u.includes('planet/')).length;
  const desktopAtLoad=reqs.filter(u=>u.includes('desktop_pc/')).length;
  console.log('INITIAL:',JSON.stringify(initial),'planet reqs:',planetAtLoad,'desktop reqs:',desktopAtLoad);
  // scroll to contact -> Earth should load
  await p.locator('.hash-span#contact').scrollIntoViewIfNeeded();
  await p.waitForTimeout(4000);
  const planetAfter=reqs.filter(u=>u.includes('planet/')).length;
  const earthInk=await p.evaluate(()=>{
    const cs=[...document.querySelectorAll('canvas')];
    const c=cs.find(c=>c.width>500&&c.width<900);
    if(!c)return -1;
    const s=document.createElement('canvas');s.width=32;s.height=32;const x=s.getContext('2d');x.drawImage(c,0,0,32,32);const d=x.getImageData(0,0,32,32).data;let ink=0;for(let i=0;i<d.length;i+=4)if(d[i]+d[i+1]+d[i+2]>40)ink++;return ink;
  });
  console.log('AFTER CONTACT SCROLL: planet reqs:',planetAfter,'earth ink:',earthInk);
  await p.locator('.hash-span#tech').scrollIntoViewIfNeeded();
  await p.waitForTimeout(4000);
  const ballInk=await p.evaluate(()=>{
    const c=document.querySelectorAll('.hash-span#tech ~ div canvas')[6];
    if(!c)return -1;
    const s=document.createElement('canvas');s.width=32;s.height=32;const x=s.getContext('2d');x.drawImage(c,0,0,32,32);const d=x.getImageData(0,0,32,32).data;let ink=0;for(let i=0;i<d.length;i+=4)if(d[i]+d[i+1]+d[i+2]>40)ink++;return ink;
  });
  console.log('AFTER TECH SCROLL: ball ink:',ballInk);
  await b.close();
})();
