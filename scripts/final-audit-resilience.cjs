/** Controlled failure/resilience checks (no real emails, no external side effects). */
const http = require('http');
const fs = require('fs');
const path = require('path');
const { chromium } = require('@playwright/test');

const ROOT = path.resolve(__dirname, '..', 'dist');
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml', '.gltf': 'model/gltf+json', '.bin': 'application/octet-stream', '.jpeg': 'image/jpeg' };
const server = http.createServer((q, s) => {
  const u = q.url.split('?')[0];
  const f = path.join(ROOT, u === '/' ? 'index.html' : u);
  if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { s.writeHead(404); return s.end(); }
  s.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(s);
});

async function main() {
  await new Promise(r => server.listen(4218, '127.0.0.1', r));
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const results = { generatedAt: new Date().toISOString(), checks: {} };
  try {
    // 1. Missing model + failed font + failed image
    const ctx = await browser.newContext({ viewport: { width: 1366, height: 768 } });
    const p = await ctx.newPage();
    const errors = [];
    p.on('pageerror', e => errors.push(String(e).slice(0, 160)));
    await p.route('**/desktop_pc/scene.bin', r => r.abort());
    await p.route('**/fonts.googleapis.com/**', r => r.abort());
    await p.goto('http://127.0.0.1:4218/', { waitUntil: 'load' });
    await p.waitForTimeout(1500);
    results.checks.failedModelFont = {
      heroVisible: await p.locator('h1').isVisible(),
      canvasCount: await p.locator('canvas').count(),
      uncaughtExceptions: errors,
    };
    console.log('failed model+font:', results.checks.failedModelFont);
    await ctx.close();

    // 2. Contact form validation + mocked failed submission (no real email)
    const c2 = await browser.newContext({ viewport: { width: 1366, height: 768 } });
    const p2 = await c2.newPage();
    await p2.addInitScript(() => {
      // Mock EmailJS module network endpoint so no real email can be sent.
      window.__mockEmail = true;
    });
    await p2.route('https://api.emailjs.com/**', r => r.fulfill({ status: 500, contentType: 'application/json', body: '{"error":"mock"}' }));
    await p2.goto('http://127.0.0.1:4218/', { waitUntil: 'load' });
    await p2.locator('#contact').scrollIntoViewIfNeeded();
    await p2.waitForTimeout(800);
    await p2.locator('form button[type="submit"]').click();
    const invalidNotice = await p2.locator('form [role="alert"]').textContent().catch(() => '');
    await p2.locator('input[name="name"]').fill('Test User');
    await p2.locator('input[name="email"]').fill('test@example.com');
    await p2.locator('textarea[name="message"]').fill('Mocked resilience check');
    await p2.locator('form button[type="submit"]').click();
    await p2.waitForTimeout(1200);
    results.checks.contactMock = {
      invalidNotice: invalidNotice?.trim() || '',
      failureNotice: (await p2.locator('form [role="alert"]').textContent().catch(() => ''))?.trim() || '',
      buttonEnabledAfterFailure: await p2.locator('form button[type="submit"]').isEnabled(),
      formValuePreserved: await p2.locator('input[name="name"]').inputValue(),
    };
    console.log('contact mocked:', results.checks.contactMock);
    await c2.close();

    // 3. WebGL context loss + restoration + rapid resize
    const c3 = await browser.newContext({ viewport: { width: 1366, height: 768 } });
    const p3 = await c3.newPage();
    const err3 = [];
    p3.on('pageerror', e => err3.push(String(e).slice(0, 160)));
    await p3.goto('http://127.0.0.1:4218/', { waitUntil: 'load' });
    await p3.waitForTimeout(1200);
    const loss = await p3.evaluate(() => {
      const c = document.querySelector('canvas');
      const gl = c.getContext('webgl2') || c.getContext('webgl');
      const ext = gl.getExtension('WEBGL_lose_context');
      if (!ext) return 'extension unavailable';
      ext.loseContext();
      return 'lost';
    });
    await p3.waitForTimeout(400);
    const restored = await p3.evaluate(() => {
      const c = document.querySelector('canvas');
      const gl = c.getContext('webgl2') || c.getContext('webgl');
      const ext = gl.getExtension('WEBGL_lose_context');
      if (ext) ext.restoreContext();
      return !gl.isContextLost();
    });
    for (const w of [390, 1366, 820, 1366, 320, 1366]) await p3.setViewportSize({ width: w, height: 768 });
    await p3.waitForTimeout(600);
    results.checks.webglAndResize = { loss, restored, canvasCount: await p3.locator('canvas').count(), uncaughtExceptions: err3 };
    console.log('webgl+resize:', results.checks.webglAndResize);
    await c3.close();

    fs.writeFileSync(path.resolve(__dirname, '..', 'docs', 'Reports', 'final-audit-evidence', 'resilience.json'), JSON.stringify(results, null, 2));
  } finally { await browser.close(); server.close(); }
}
main().catch(e => { console.error(e); process.exit(1); });
