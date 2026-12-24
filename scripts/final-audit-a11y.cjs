/** Focused keyboard/ARIA/reduced-motion accessibility checks (no new deps). */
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
  await new Promise(r => server.listen(4217, '127.0.0.1', r));
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const out = { generatedAt: new Date().toISOString(), checks: {} };
  try {
    // Desktop keyboard + landmarks + labels
    const ctx = await browser.newContext({ viewport: { width: 1366, height: 768 } });
    const page = await ctx.newPage();
    await page.goto('http://127.0.0.1:4217/', { waitUntil: 'load' });
    await page.waitForTimeout(800);
    const a = await page.evaluate(() => {
      const labels = [...document.querySelectorAll('input, textarea')].map(el => ({ name: el.name, labelled: !!el.labels?.length || !!el.getAttribute('aria-label'), required: el.required }));
      return {
        h1Count: document.querySelectorAll('h1').length,
        landmarks: { header: !!document.querySelector('header'), main: !!document.querySelector('main'), nav: !!document.querySelector('nav'), footer: !!document.querySelector('footer') },
        labels,
        submitButton: !!document.querySelector('button[type="submit"]'),
        notices: [...document.querySelectorAll('[role="alert"],[role="status"]')].length,
        externalLinksSafe: [...document.querySelectorAll('a[target="_blank"]')].every(el => (el.rel || '').includes('noopener')),
        imagesWithoutAlt: [...document.querySelectorAll('img')].filter(el => !el.hasAttribute('alt')).length,
        hrefWithoutText: [...document.querySelectorAll('a')].filter(el => !el.textContent.trim() && !el.getAttribute('aria-label')).length,
      };
    });
    await page.keyboard.press('Tab');
    const focus1 = await page.evaluate(() => document.activeElement?.tagName + ':' + (document.activeElement?.textContent || '').trim().slice(0, 30));
    out.checks.desktop = { ...a, firstTabFocus: focus1 };
    await ctx.close();

    // Mobile menu keyboard behavior
    const mctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
    const mp = await mctx.newPage();
    await mp.goto('http://127.0.0.1:4217/', { waitUntil: 'load' });
    await mp.waitForTimeout(700);
    await mp.locator('img[alt="menu"]').click();
    const menuVisible = await mp.locator('div.black-gradient.absolute').isVisible();
    await mp.keyboard.press('Escape');
    const menuHidden = await mp.locator('div.black-gradient.absolute').isHidden();
    out.checks.mobileMenu = { menuVisible, escapeCloses: menuHidden };
    await mctx.close();

    // Reduced-motion behavior
    const rctx = await browser.newContext({ viewport: { width: 1366, height: 768 }, reducedMotion: 'reduce' });
    const rp = await rctx.newPage();
    await rp.goto('http://127.0.0.1:4217/', { waitUntil: 'load' });
    await rp.waitForTimeout(600);
    out.checks.reducedMotion = await rp.evaluate(() => ({
      matches: matchMedia('(prefers-reduced-motion: reduce)').matches,
      typewriterStatic: (document.querySelector('h1')?.parentElement?.querySelector('p.text-white-100 span')?.textContent || '').trim(),
    }));
    await rctx.close();
    console.log(JSON.stringify(out.checks, null, 2));
    fs.writeFileSync(path.resolve(__dirname, '..', 'docs', 'Reports', 'final-audit-evidence', 'accessibility.json'), JSON.stringify(out, null, 2));
  } finally { await browser.close(); server.close(); }
}
main().catch(e => { console.error(e); process.exit(1); });
