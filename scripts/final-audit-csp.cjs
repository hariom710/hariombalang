/** Local enforced CSP + header verification against production dist using public/_headers. */
const http = require('http');
const fs = require('fs');
const path = require('path');
const { chromium } = require('@playwright/test');

const ROOT = path.resolve(__dirname, '..', 'dist');
const HDR = fs.readFileSync(path.resolve(__dirname, '..', 'public', '_headers'), 'utf8');
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml', '.gltf': 'model/gltf+json', '.bin': 'application/octet-stream', '.jpeg': 'image/jpeg' };

// Parse global /* rules from _headers
const globalBlock = HDR.split(/\r?\n/).find((l, i, a) => l.trim() === '/*');
const start = HDR.split(/\r?\n/).indexOf(globalBlock) + 1;
const headers = {};
for (let i = start; i < HDR.split(/\r?\n/).length; i++) {
  const line = HDR.split(/\r?\n/)[i];
  if (!line.trim() || line.trim().startsWith('#')) break;
  const m = line.match(/^\s*([^:]+):\s*(.+)$/);
  if (m) headers[m[1].trim()] = m[2].trim();
}

const server = http.createServer((q, s) => {
  const u = q.url.split('?')[0];
  const f = path.join(ROOT, u === '/' ? 'index.html' : u);
  if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { s.writeHead(404, headers); return s.end(); }
  const h = { ...headers, 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' };
  if (/\/assets\/(index|three|vendor|motion|rolldown-runtime|es)-.*\.(js|css)$/.test(u)) {
    h['Cache-Control'] = 'public, max-age=31536000, immutable';
  } else {
    h['Cache-Control'] = 'public, max-age=0, must-revalidate';
  }
  s.writeHead(200, h);
  fs.createReadStream(f).pipe(s);
});

async function main() {
  await new Promise(r => server.listen(4215, '127.0.0.1', r));
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const results = { headersChecked: headers, profiles: {} };
  try {
    for (const p of [{ name: 'desktop', w: 1366, h: 768, mobile: false }, { name: 'mobile', w: 390, h: 844, mobile: true }]) {
      const ctx = await browser.newContext({ viewport: { width: p.w, height: p.h }, isMobile: p.mobile, hasTouch: p.mobile });
      const page = await ctx.newPage();
      const violations = [], errors = [];
      page.on('console', m => {
        const t = m.text();
        if (t.includes('Content Security Policy') || (m.type() === 'error' && !t.includes('fonts.googleapis.com') && !t.includes('ERR_'))) violations.push(t.slice(0, 200));
      });
      page.on('pageerror', e => errors.push(String(e).slice(0, 200)));
      await page.goto('http://127.0.0.1:4215/', { waitUntil: 'load' });
      await page.locator('#tech').scrollIntoViewIfNeeded();
      await page.waitForTimeout(1500);
      await page.locator('#contact').scrollIntoViewIfNeeded();
      await page.waitForTimeout(1500);
      const resp = await page.request.get('http://127.0.0.1:4215/');
      results.profiles[p.name] = {
        servedCsp: resp.headers()['content-security-policy'] === headers['Content-Security-Policy'],
        servedXContentTypeOptions: resp.headers()['x-content-type-options'],
        servedFrameAncestors: (resp.headers()['content-security-policy'] || '').includes("frame-ancestors 'none'"),
        canvasCount: await page.locator('canvas').count(),
        heroText: await page.locator('h1').textContent(),
        cspViolations: violations,
        pageErrors: errors,
      };
      console.log(p.name, 'csp=', results.profiles[p.name].servedCsp, 'canvases=', results.profiles[p.name].canvasCount, 'violations=', violations.length, 'errors=', errors.length);
      await ctx.close();
    }
    fs.writeFileSync(path.resolve(__dirname, '..', 'docs', 'Reports', 'final-audit-evidence', 'csp-enforcement.json'), JSON.stringify(results, null, 2));
  } finally { await browser.close(); server.close(); }
}
main().catch(e => { console.error(e); process.exit(1); });
