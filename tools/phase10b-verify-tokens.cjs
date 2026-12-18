const { chromium } = require('@playwright/test');
const fs = require('fs');
const path = require('path');
const OUT='docs/Reports/Phase_10B_Evidence';
(async()=>{
  const b=await chromium.launch({channel:'chrome',headless:true});
  const p=await b.newPage({viewport:{width:1440,height:900}});
  await p.goto('http://localhost:4190/',{waitUntil:'load',timeout:120000});
  await p.waitForTimeout(2000);
  const tokens=await p.evaluate(()=>{
    const s=getComputedStyle(document.documentElement);
    const names=['--color-bg-page','--color-surface-primary','--color-text-primary','--color-border-focus','--color-action-primary','--color-feedback-success','--color-decor-purple'];
    const out={};for(const n of names)out[n]=s.getPropertyValue(n).trim();
    return {tokens:out, colorScheme:s.colorScheme};
  });
  console.log('Token values:',JSON.stringify(tokens,null,2));
  fs.writeFileSync(path.join(OUT,'token-values.json'),JSON.stringify(tokens,null,2));
  // Capture current-state screenshots (after)
  const shots=[['01-hero-desktop','#hero'],['02-about-education-desktop','#about'],['03-technology-desktop','#tech'],['04-contact-desktop','#contact']];
  for(const [name,hash] of shots){
    if(hash==='#hero'){await p.evaluate(()=>window.scrollTo(0,0));}
    else {await p.locator('.hash-span'+hash).scrollIntoViewIfNeeded();}
    await p.waitForTimeout(1200);
    await p.screenshot({path:path.join(OUT,'after-'+name+'.png')});
  }
  const m=await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:2});
  await m.goto('http://localhost:4190/',{waitUntil:'load',timeout:120000});
  await m.waitForTimeout(2000);
  await m.screenshot({path:path.join(OUT,'after-05-hero-mobile.png')});
  await b.close();
  console.log('screenshots + token values written');
})();
