const { chromium } = require('@playwright/test');
(async()=>{
  const b=await chromium.launch({channel:'chrome',headless:true});
  const p=await b.newPage({viewport:{width:1440,height:900}});
  const reqs=[];p.on('request',r=>reqs.push({url:r.url().replace('http://localhost:4180',''),t:Date.now()}));
  const cdp=await p.context().newCDPSession(p);await cdp.send('Network.enable');await cdp.send('Network.clearBrowserCache');await cdp.send('Network.setCacheDisabled',{cacheDisabled:true});
  await p.goto('http://localhost:4180/',{waitUntil:'load',timeout:120000});
  await p.waitForTimeout(3500);
  const imgs=reqs.filter(r=>/\.webp|\.png|\.svg/.test(r.url)&&!r.url.includes('desktop_pc')&&!r.url.includes('planet')&&!r.url.includes('herobg'));
  console.log('images at initial load (current build):',imgs.length);
  imgs.forEach(r=>console.log(r.url));
  const attrs=await p.evaluate(()=>[...document.querySelectorAll('img')].map(i=>({src:(i.getAttribute('src')||'').split('/').pop(),loading:i.getAttribute('loading'),decoding:i.getAttribute('decoding')})));
  console.log('\nDOM img attributes:');attrs.forEach(a=>console.log(a.src,'| loading='+a.loading,'| decoding='+a.decoding));
  await b.close();
})();
