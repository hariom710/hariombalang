/** Focused cross-browser smoke: Chrome, Chromium, Edge, Firefox, WebKit. */
const http = require('http');
const fs = require('fs');
const path = require('path');
const { chromium, firefox, webkit } = require('@playwright/test');

const ROOT = path.resolve(__dirname, '..', 'dist');
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml', '.gltf': 'model/gltf+json', '.bin': 'application/octet-stream', '.jpeg': 'image/jpeg' };
const server = http.createServer((q, s) => {
  const u = q.url.split('?')[0];
  const f = path.join(ROOT, u === '/' ? 'index.html' : u);
  if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { s.writeHead(404); return s.end(); }
  s.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(s);
});

const TARGETS = [
  { name: 'Chrome', launch: () => chromium.launch({ channel: 'chrome', headless: true }) },
  { name: 'Chromium', launch: () => chromium.launch({ headless: true }) },
  { name: 'Edge', launch: () => chromium.launch({ channel: 'msedge', headless: true }) },
  { name: 'Firefox', launch: () => firefox.launch({ headless: true }) },
  { name: 'WebKit', launch: () => webkit.launch({ headless: true }) },
];

async function main() {
  await new Promise(r => server.listen(4216, '127.0.0.1', r));
  const results = { generatedAt: new Date().toISOString(), browsers: [] };
  for (const t of TARGETS) {
    try {
      const browser = await t.launch();
      const version = browser.version();
      const ctx = await browser.newContext({ viewport: { width: 1366, height: 768 } });
      const page = await ctx.newPage();
      const errors = [];
      page.on('pageerror', e => errors.push(String(e).slice(0, 150)));
      await page.goto('http://127.0.0.1:4216/', { waitUntil: 'load', timeout: 25000 });
      await page.waitForTimeout(1800);
      const state = await page.evaluate(() => ({
        hero: document.querySelector('h1')?.textContent?.trim() || '',
        typewriter: document.querySelector('h1')?.parentElement?.querySelector('p.text-white-100 span')?.textContent?.trim() || '',
        canvases: document.querySelectorAll('canvas').length,
        webglContexts: [...document.querySelectorAll('canvas')].filter(c => { try { return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch { return false; } }).length,
        sections: document.querySelectorAll('section').length,
        overflow: document.documentElement.scrollWidth > window.innerWidth,
      }));
      results.browsers.push({ name: t.name, version, ...state, pageErrors: errors });
      console.log(`${t.name} ${version}: hero="${state.hero}" tw="${state.typewriter}" canvases=${state.canvases} webgl=${state.webglContexts} sections=${state.sections} overflow=${state.overflow} errors=${errors.length}`);
      await browser.close();
    } catch (e) {
      results.browsers.push({ name: t.name, status: 'FAILED', error: String(e).slice(0, 300) });
      console.log(`${t.name}: FAILED - ${String(e).slice(0, 160)}`);
    }
  }
  fs.writeFileSync(path.resolve(__dirname, '..', 'docs', 'Reports', 'final-audit-evidence', 'cross-browser.json'), JSON.stringify(results, null, 2));
  server.close();
}
main().catch(e => { console.error(e); process.exit(1); });
