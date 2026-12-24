/**
 * Genuine Chrome browser zoom verification via an isolated MV3 diagnostic extension
 * calling chrome.tabs.setZoom / chrome.tabs.getZoom. No personal profile is touched.
 */
const { chromium } = require('@playwright/test');
const fs = require('fs');
const path = require('path');

const URL = process.env.ZOOM_URL || 'http://localhost:4205/';
const EXT_DIR = 'C:\\Users\\Hp\\AppData\\Local\\Temp\\opencode\\zoom-ext';
const USER_DIR = 'C:\\Users\\Hp\\AppData\\Local\\Temp\\opencode\\zoom-profile';
const OUT = path.resolve(__dirname, '..', 'docs', 'Reports', 'browser-zoom-verification.json');
const LEVELS = [0.8, 0.9, 1.0, 1.1, 1.25, 1.5, 2.0];

fs.mkdirSync(EXT_DIR, { recursive: true });
fs.writeFileSync(path.join(EXT_DIR, 'manifest.json'), JSON.stringify({
  manifest_version: 3,
  name: 'OD21 Zoom Diagnostic',
  version: '1.0',
  permissions: ['tabs'],
  background: { service_worker: 'sw.js' },
}, null, 2));
fs.writeFileSync(path.join(EXT_DIR, 'sw.js'), 'chrome.runtime.onInstalled.addListener(() => {});\n');

async function main() {
  const context = await chromium.launchPersistentContext(USER_DIR, {
    channel: 'chrome',
    headless: false,
    ignoreDefaultArgs: ['--disable-extensions'],
    args: [`--disable-extensions-except=${EXT_DIR}`, `--load-extension=${EXT_DIR}`],
    viewport: { width: 1366, height: 768 },
    deviceScaleFactor: 1,
  });
  const results = { method: 'chrome.tabs.setZoom / chrome.tabs.getZoom (isolated MV3 extension)', url: URL, levels: [] };
  try {
    let [sw] = context.serviceWorkers();
    if (!sw) sw = await context.waitForEvent('serviceworker', { timeout: 15000 });
    const extId = new URL(sw.url()).host;
    const page = await context.newPage();
    await page.goto(URL, { waitUntil: 'load' });
    await page.waitForTimeout(1200);
    const tab = await context.backgroundPages()[0]?.context()?.pages?.();
    // Find Chrome tab id matching our page via chrome.tabs.query in the service worker
    const tabId = await sw.evaluate(async url => {
      const tabs = await chrome.tabs.query({ url: url.replace(/\/$/, '') + '*' });
      return tabs.length ? tabs[0].id : null;
    }, URL);

    if (!tabId) throw new Error('Could not resolve Chrome tab id for ' + URL);
    console.log('Extension ID:', extId, 'Tab ID:', tabId);

    for (const level of LEVELS) {
      const applied = await sw.evaluate(async ({ tabId, level }) => {
        await chrome.tabs.setZoom(tabId, level);
        return await chrome.tabs.getZoom(tabId);
      }, { tabId, level });
      await page.waitForTimeout(350);
      const data = await page.evaluate(() => {
        const de = document.documentElement;
        const h1 = document.querySelector('h1');
        const hero = h1?.closest('section');
        const tw = h1?.parentElement?.querySelector('p.text-white-100 span');
        const contactForm = document.querySelector('form');
        const techCanvases = document.querySelectorAll('#tech canvas').length;
        const earthCanvas = document.querySelector('#contact canvas');
        return {
          visualViewportScale: window.visualViewport ? +window.visualViewport.scale.toFixed(4) : null,
          devicePixelRatio: window.devicePixelRatio,
          innerWidth: window.innerWidth,
          clientWidth: de.clientWidth,
          scrollWidth: de.scrollWidth,
          horizontalOverflow: de.scrollWidth > de.clientWidth,
          heroHeadingVisible: !!h1 && h1.getBoundingClientRect().width > 0,
          typewriterText: tw ? tw.textContent.trim() : '',
          heroOverlap: !!(hero && contactForm && hero.getBoundingClientRect().bottom > contactForm.getBoundingClientRect().top && contactForm.getBoundingClientRect().top - hero.getBoundingClientRect().top < 100),
          navExists: !!document.querySelector('nav'),
          techCanvasCount: techCanvases,
          earthCanvasPresent: !!earthCanvas,
          cardCount: document.querySelectorAll('[class*="rounded-2xl"]').length,
        };
      });
      results.levels.push({ requested: level, applied: +applied.toFixed(4), ...data });
      console.log(`Zoom ${Math.round(level * 100)}%: applied=${applied.toFixed(2)} dpr=${data.devicePixelRatio} innerWidth=${data.innerWidth} overflow=${data.horizontalOverflow} hero=${data.heroHeadingVisible} nav=${data.navExists} techCanvases=${data.techCanvasCount}`);
    }
    fs.writeFileSync(OUT, JSON.stringify(results, null, 2));
    console.log('Saved:', OUT);
  } finally {
    await context.close();
  }
}

main().catch(e => { console.error(e); process.exit(1); });
