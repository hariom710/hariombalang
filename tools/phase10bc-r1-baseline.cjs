const { chromium } = require('@playwright/test');
const fs = require('fs');
const path = require('path');
const OUT = 'docs/Reports/Phase_10BC_R1_Evidence';
fs.mkdirSync(OUT, { recursive: true });
(async () => {
  const b = await chromium.launch({ channel: 'chrome', headless: true });
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto('http://localhost:4191/', { waitUntil: 'load', timeout: 120000 });
  await p.waitForTimeout(2000);
  // Capture computed styles via page.evaluate
  const result = await p.evaluate(() => {
    const s = getComputedStyle(document.documentElement);
    const colorKeys = [
      '--color-bg-page', '--color-bg-hero', '--color-bg-section', '--color-bg-elevated',
      '--color-text-primary', '--color-text-secondary', '--color-text-muted',
      '--color-border-focus', '--color-action-primary', '--color-feedback-success',
      '--color-decor-purple', '--color-decor-cyan', '--color-decor-emerald'
    ];
    const typographyKeys = [
      '--font-sans', '--text-hero', '--text-section-head', '--text-body',
      '--text-card-head', '--text-eyebrow', '--text-caption', '--line-body',
      '--line-heading', '--tracking-eyebrow'
    ];
    const spacingKeys = [
      '--space-1', '--space-2', '--space-3', '--space-4', '--space-6',
      '--space-8', '--space-10', '--space-12', '--space-16', '--space-gutter',
      '--space-section', '--content-width'
    ];
    const result = {};
    for (const n of colorKeys) result[n] = s.getPropertyValue(n).trim();
    for (const n of typographyKeys) result[n] = s.getPropertyValue(n).trim();
    for (const n of spacingKeys) result[n] = s.getPropertyValue(n).trim();
    // Hero h1
    const h1 = document.querySelector('h1');
    if (h1) result['h1-fontSize'] = getComputedStyle(h1).fontSize;
    return result;
  });
  fs.writeFileSync(path.join(OUT, 'before-computed.json'), JSON.stringify(result, null, 2));
  // Screenshots
  await p.screenshot({ path: path.join(OUT, 'before-hero-desktop.png') });
  const m = await b.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
  await m.goto('http://localhost:4191/', { waitUntil: 'load', timeout: 120000 });
  await m.waitForTimeout(2000);
  await m.screenshot({ path: path.join(OUT, 'before-hero-mobile.png') });
  await b.close();
  console.log('Baseline captured. Keys:', Object.keys(result).length);
  console.log(JSON.stringify(result, null, 2).substring(0, 600));
})();
