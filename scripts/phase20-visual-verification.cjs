/**
 * Phase 20A-D local visual verification and matched hero background comparison.
 * Serves dist on an isolated local port; maps /__orig_herobg.png to the preserved
 * original src/assets/herobg.png for comparison only (never written to dist).
 */
const http = require('http');
const fs = require('fs');
const path = require('path');
const { chromium } = require('@playwright/test');
const sharp = require('sharp');

const ROOT = path.resolve(__dirname, '..', 'dist');
const ORIG = path.resolve(__dirname, '..', 'src', 'assets', 'herobg.png');
const OUT = path.resolve(__dirname, '..', 'docs', 'Reports', 'phase20-evidence', 'visual-verification.json');
const SHOT_DIR = 'C:\\Users\\Hp\\AppData\\Local\\Temp\\opencode\\phase20-shots';
fs.mkdirSync(SHOT_DIR, { recursive: true });
fs.mkdirSync(path.dirname(OUT), { recursive: true });

const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml', '.gltf': 'model/gltf+json', '.bin': 'application/octet-stream', '.jpeg': 'image/jpeg', '.jpg': 'image/jpeg' };

const PROFILES = [
  { name: '320x568', width: 320, height: 568, isMobile: true },
  { name: '390x844', width: 390, height: 844, isMobile: true },
  { name: '768x1024', width: 768, height: 1024, isMobile: false },
  { name: '844x390', width: 844, height: 390, isMobile: true },
  { name: '1024x768', width: 1024, height: 768, isMobile: false },
  { name: '1366x768', width: 1366, height: 768, isMobile: false },
  { name: '1920x1080', width: 1920, height: 1080, isMobile: false },
  { name: '2560x1440', width: 2560, height: 1440, isMobile: false },
];

function startServer(port) {
  return new Promise(resolve => {
    const s = http.createServer((q, res) => {
      const u = q.url.split('?')[0];
      const file = u === '/__orig_herobg.png' ? ORIG : path.join(ROOT, u === '/' ? 'index.html' : u);
      if (!fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404); return res.end(); }
      res.writeHead(200, { 'Content-Type': MIME[path.extname(file)] || 'application/octet-stream' });
      fs.createReadStream(file).pipe(res);
    });
    s.listen(port, '127.0.0.1', () => resolve(s));
  });
}

async function main() {
  const server = await startServer(4212);
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const results = { generatedAt: new Date().toISOString(), profiles: [], heroComparison: null };
  try {
    for (const p of PROFILES) {
      const ctx = await browser.newContext({ viewport: { width: p.width, height: p.height }, deviceScaleFactor: 1, isMobile: p.isMobile, hasTouch: p.isMobile, reducedMotion: 'reduce' });
      const page = await ctx.newPage();
      const errors = [];
      page.on('pageerror', e => errors.push(String(e).slice(0, 160)));
      page.on('console', m => { if (m.type() === 'error') errors.push(m.text().slice(0, 160)); });
      await page.goto('http://127.0.0.1:4212/', { waitUntil: 'load' });
      await page.waitForTimeout(900);
      const state = await page.evaluate(() => {
        const de = document.documentElement;
        const h1 = document.querySelector('h1');
        const tw = h1?.parentElement?.querySelector('p.text-white-100 span');
        const nav = document.querySelector('nav');
        const navRect = nav?.getBoundingClientRect();
        return {
          innerWidth: window.innerWidth, clientWidth: de.clientWidth, scrollWidth: de.scrollWidth,
          realOverflow: de.scrollWidth > window.innerWidth,
          navbarAligned: !!navRect && navRect.left >= -1 && navRect.right <= window.innerWidth + 1,
          heroHeading: h1?.textContent?.trim() || '',
          typewriter: tw?.textContent?.trim() || '',
          canvasCount: document.querySelectorAll('canvas').length,
          sections: ['hero', 'about', 'work', 'tech', 'contact'].filter(id => document.getElementById(id)),
          heroBg: getComputedStyle(document.querySelector('.bg-hero-pattern')).backgroundImage,
        };
      });
      results.profiles.push({ ...p, ...state, runtimeErrors: errors });
      console.log(`${p.name}: overflow=${state.realOverflow} nav=${state.navbarAligned} canvases=${state.canvasCount} hero="${state.heroHeading}" typewriter="${state.typewriter}" errors=${errors.length}`);
      await ctx.close();
    }

    // Matched hero background comparison under reduced-motion (frozen animations)
    const ctx = await browser.newContext({ viewport: { width: 1366, height: 768 }, deviceScaleFactor: 1, reducedMotion: 'reduce' });
    const page = await ctx.newPage();
    await page.goto('http://127.0.0.1:4212/', { waitUntil: 'load' });
    await page.waitForTimeout(1200);
    const heroEl = page.locator('.bg-hero-pattern');
    const clip = { x: 0, y: 0, width: 1366, height: 768 };
    const webpShot = path.join(SHOT_DIR, 'hero-webp.png');
    const pngShot = path.join(SHOT_DIR, 'hero-png.png');
    await page.screenshot({ path: webpShot, clip });
    await heroEl.evaluate(el => { el.style.backgroundImage = "url('/__orig_herobg.png')"; });
    await page.waitForTimeout(500);
    await page.screenshot({ path: pngShot, clip });
    const a = await sharp(webpShot).removeAlpha().raw().toBuffer();
    const b = await sharp(pngShot).removeAlpha().raw().toBuffer();
    let sum = 0, max = 0, n = 0;
    for (let i = 0; i < Math.min(a.length, b.length); i++) { const d = Math.abs(a[i] - b[i]); sum += d; if (d > max) max = d; n++; }
    results.heroComparison = {
      method: 'Matched 1366x768 reduced-motion screenshots; WebP runtime vs original PNG override',
      meanAbsoluteChannelDiff: +(sum / n).toFixed(3), maxChannelDiff: max,
      comparedChannels: n, shotDir: SHOT_DIR,
      classification: (sum / n) < 2 ? 'VISUALLY_EQUIVALENT' : 'REVIEW_REQUIRED',
    };
    console.log('Hero comparison:', results.heroComparison);
    await ctx.close();
    fs.writeFileSync(OUT, JSON.stringify(results, null, 2));
    console.log('Saved:', OUT);
  } finally {
    await browser.close();
    server.close();
  }
}
main().catch(e => { console.error(e); process.exit(1); });
