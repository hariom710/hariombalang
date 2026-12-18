const { chromium } = require('@playwright/test');
(async()=>{
  const b=await chromium.launch({channel:'chrome',headless:true});
  const ctx=await b.newContext({viewport:{width:1440,height:900}});
  const page=await ctx.newPage();
  const js=[];
  page.on('request',r=>{ if(r.url().includes('/assets/')&&r.url().endsWith('.js')) js.push(r.url().split('/').pop()); });
  await page.goto('http://localhost:4180/',{waitUntil:'load',timeout:120000});
  await page.waitForTimeout(3000);
  console.log('JS requested on initial load:', [...new Set(js)].sort().join(', '));
  console.log('EmailJS chunk es-*.js requested on initial load:', js.some(j=>j.startsWith('es-')));
  await b.close();
})();
