const { chromium } = require('@playwright/test');
const path = require('path');
const OUT = path.join('docs','Reports','Phase_10A_Evidence');
(async()=>{
  const b=await chromium.launch({channel:'chrome',headless:true});
  // Desktop
  const p=await b.newPage({viewport:{width:1440,height:900}});
  await p.goto('http://localhost:4190/',{waitUntil:'load',timeout:120000});
  await p.waitForTimeout(2500);
  await p.screenshot({path:path.join(OUT,'01-hero-desktop.png')});
  await p.locator('.hash-span#about').scrollIntoViewIfNeeded();
  await p.waitForTimeout(1200);
  await p.screenshot({path:path.join(OUT,'02-about-education-desktop.png')});
  await p.locator('.hash-span#tech').scrollIntoViewIfNeeded();
  await p.waitForTimeout(1200);
  await p.screenshot({path:path.join(OUT,'03-technology-desktop.png')});
  await p.locator('.hash-span#contact').scrollIntoViewIfNeeded();
  await p.waitForTimeout(1800);
  await p.screenshot({path:path.join(OUT,'04-contact-desktop.png')});
  await p.close();
  // Mobile
  const m=await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:2});
  await m.goto('http://localhost:4190/',{waitUntil:'load',timeout:120000});
  await m.waitForTimeout(2500);
  await m.screenshot({path:path.join(OUT,'05-hero-mobile.png')});
  await m.locator('.hash-span#about').scrollIntoViewIfNeeded();
  await m.waitForTimeout(1200);
  await m.screenshot({path:path.join(OUT,'06-about-mobile.png')});
  await m.close();
  await b.close();
  console.log('screenshots written to '+OUT);
})();
