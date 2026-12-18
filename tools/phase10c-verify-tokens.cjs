const { chromium } = require('@playwright/test');
const fs=require('fs'),path=require('path');
const OUT='docs/Reports/Phase_10C_Evidence';
(async()=>{
  const b=await chromium.launch({channel:'chrome',headless:true});
  const p=await b.newPage({viewport:{width:1440,height:900}});
  await p.goto('http://localhost:4191/',{waitUntil:'load',timeout:120000});
  await p.waitForTimeout(1200);
  const r=await p.evaluate(()=>{
    const s=getComputedStyle(document.documentElement);
    const names=['--font-sans','--text-hero','--text-section-head','--text-body','--fluid-hero','--fluid-section-head','--fluid-body','--space-1','--space-6','--space-gutter','--content-width','--line-body','--tracking-eyebrow'];
    const out={};for(const n of names)out[n]=s.getPropertyValue(n).trim();
    return out;
  });
  console.log(JSON.stringify(r,null,2));
  fs.writeFileSync(path.join(OUT,'typography-tokens.json'),JSON.stringify(r,null,2));
  await b.close();
})();
