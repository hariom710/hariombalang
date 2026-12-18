const { chromium } = require('@playwright/test');
const fs = require('fs');
(async()=>{
  const b=await chromium.launch({channel:'chrome',headless:true});
  const p=await b.newPage({viewport:{width:1440,height:900}});
  await p.goto('http://localhost:4190/',{waitUntil:'load',timeout:120000});
  await p.waitForTimeout(2000);
  const r=await p.evaluate(()=>{
    const g=(sel,prop)=>{const e=document.querySelector(sel);return e?getComputedStyle(e)[prop]:null;};
    return {
      rootColorScheme:getComputedStyle(document.documentElement).colorScheme,
      appBg:g('#root > div','backgroundColor'),
      navBg:g('nav','backgroundColor'),
      bodyFont:g('body','fontFamily'),
      heroText:g('h1','color'),
      sectionHead:g('.green-text-gradient','color'),
      footerBg:g('footer','backgroundColor'),
    };
  });
  fs.writeFileSync('docs/Reports/Phase_10B_Evidence/computed-baseline.json',JSON.stringify(r,null,2));
  console.log(JSON.stringify(r,null,2));
  await b.close();
})();
