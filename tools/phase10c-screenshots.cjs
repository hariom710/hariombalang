const { chromium } = require('@playwright/test');
const fs = require('fs');
const path = require('path');
const OUT = 'docs/Reports/Phase_10C_Evidence';
fs.mkdirSync(OUT, { recursive: true });
(async () => {
  const b = await chromium.launch({ channel: 'chrome', headless: true });
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto('http://localhost:4191/', { waitUntil: 'load', timeout: 120000 });
  await p.waitForTimeout(2000);
  const shots = [
    ['01-hero-desktop', '#hero'],
    ['02-about-education-desktop', '#about'],
    ['03-technology-desktop', '#tech'],
    ['04-contact-desktop', '#contact'],
  ];
  for (const [name, hash] of shots) {
    if (hash === '#hero') await p.evaluate(() => window.scrollTo(0, 0));
    else await p.locator('.hash-span' + hash).scrollIntoViewIfNeeded();
    await p.waitForTimeout(1200);
    await p.screenshot({ path: path.join(OUT, 'after-' + name + '.png') });
  }
  const m = await b.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
  await m.goto('http://localhost:4191/', { waitUntil: 'load', timeout: 120000 });
  await m.waitForTimeout(2000);
  await m.screenshot({ path: path.join(OUT, 'after-05-hero-mobile.png') });
  const u = await b.newPage({ viewport: { width: 2560, height: 1000 } });
  await u.goto('http://localhost:4191/', { waitUntil: 'load', timeout: 120000 });
  await u.waitForTimeout(2000);
  await u.screenshot({ path: path.join(OUT, 'after-06-hero-ultrawide.png') });
  await b.close();
  console.log('Phase 10C screenshots written');
})();
