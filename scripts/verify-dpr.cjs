/** Authorized DPR verification: 1, 1.25, 1.5, 2, 3 across desktop/mobile/landscape. */
const { chromium } = require('@playwright/test');
const fs = require('fs');
const path = require('path');

const URL = process.env.DPR_URL || 'http://localhost:4205/';
const OUT = path.resolve(__dirname, '..', 'docs', 'Reports', 'dpr-verification.json');

const COMBOS = [
  { profile: 'desktop', width: 1366, height: 768, dpr: 1.25 },
  { profile: 'desktop', width: 1366, height: 768, dpr: 1.5 },
  { profile: 'desktop', width: 1366, height: 768, dpr: 2 },
  { profile: 'desktop', width: 1366, height: 768, dpr: 3 },
  { profile: 'mobile', width: 390, height: 844, dpr: 1.25 },
  { profile: 'mobile', width: 390, height: 844, dpr: 1.5 },
  { profile: 'mobile', width: 390, height: 844, dpr: 2 },
  { profile: 'mobile', width: 390, height: 844, dpr: 3 },
  { profile: 'landscape', width: 844, height: 390, dpr: 2 },
];

async function main() {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const results = { url: URL, generatedAt: new Date().toISOString(), combinations: [] };
  try {
    for (const c of COMBOS) {
      const ctx = await browser.newContext({
        viewport: { width: c.width, height: c.height },
        deviceScaleFactor: c.dpr,
        isMobile: c.profile === 'mobile' || c.profile === 'landscape',
        hasTouch: c.profile === 'mobile' || c.profile === 'landscape',
      });
      const page = await ctx.newPage();
      const errors = [];
      page.on('pageerror', e => errors.push(String(e).slice(0, 200)));
      page.on('console', m => { if (m.type() === 'error') errors.push(m.text().slice(0, 200)); });
      await page.goto(URL, { waitUntil: 'load' });
      await page.waitForTimeout(1200);
      await page.locator('#tech').scrollIntoViewIfNeeded();
      await page.waitForTimeout(900);
      const data = await page.evaluate(() => {
        const canvases = Array.from(document.querySelectorAll('canvas'));
        return {
          actualDpr: window.devicePixelRatio,
          innerWidth: window.innerWidth,
          innerHeight: window.innerHeight,
          horizontalOverflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
          canvasCount: canvases.length,
          canvases: canvases.slice(0, 4).map(el => {
            const r = el.getBoundingClientRect();
            const gl = el.getContext('webgl2') || el.getContext('webgl');
            return {
              cssWidth: Math.round(r.width), cssHeight: Math.round(r.height),
              bufferWidth: el.width, bufferHeight: el.height,
              drawingBufferWidth: gl ? gl.drawingBufferWidth : null,
              drawingBufferHeight: gl ? gl.drawingBufferHeight : null,
              contextLost: gl ? gl.isContextLost() : null,
            };
          }),
        };
      });
      const row = { ...c, ...data, runtimeErrors: errors };
      results.combinations.push(row);
      console.log(`${c.profile} ${c.width}x${c.height} DPR ${c.dpr}: actual=${data.actualDpr} canvases=${data.canvasCount} overflow=${data.horizontalOverflow} errors=${errors.length} firstCanvas=${data.canvases[0] ? data.canvases[0].cssWidth + 'x' + data.canvases[0].cssHeight + ' -> ' + data.canvases[0].drawingBufferWidth + 'x' + data.canvases[0].drawingBufferHeight : 'none'}`);
      await ctx.close();
    }
    fs.writeFileSync(OUT, JSON.stringify(results, null, 2));
    console.log('Saved:', OUT);
  } finally {
    await browser.close();
  }
}

main().catch(e => { console.error(e); process.exit(1); });
