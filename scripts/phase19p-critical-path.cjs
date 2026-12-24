/** Focused critical loading path trace for Phase 19P. */
const { chromium } = require('@playwright/test');
const fs = require('fs');
const path = require('path');

const URL = process.env.P19P_URL || 'http://localhost:4205/';
const OUT = path.resolve(__dirname, '..', 'docs', 'Reports', 'phase19p-evidence', 'critical-path.json');

const PROFILES = [
  { name: 'desktop', width: 1366, height: 768, dpr: 1, isMobile: false },
  { name: 'mobile', width: 390, height: 844, dpr: 1, isMobile: true },
];

async function run(browser, profile) {
  const ctx = await browser.newContext({
    viewport: { width: profile.width, height: profile.height },
    deviceScaleFactor: profile.dpr, isMobile: profile.isMobile, hasTouch: profile.isMobile,
  });
  const page = await ctx.newPage();
  const reqs = [];
  page.on('request', r => reqs.push({ url: r.url(), start: Date.now(), type: r.resourceType(), initiator: r.frame()?.url() }));
  page.on('response', async r => {
    const rec = reqs.find(x => x.url === r.url() && !x.end);
    if (rec) { rec.end = Date.now(); rec.status = r.status(); rec.headers = r.headers(); }
  });
  await page.addInitScript(() => {
    window.__marks = {};
    const mark = (k, v) => { if (!window.__marks[k]) window.__marks[k] = v; };
    try { new PerformanceObserver(l => { for (const e of l.getEntries()) if (e.name === 'first-contentful-paint') mark('fcp', e.startTime); }).observe({ type: 'paint', buffered: true }); } catch (_) {}
    try { new PerformanceObserver(l => { for (const e of l.getEntries()) mark('lcp', e.startTime); }).observe({ type: 'largest-contentful-paint', buffered: true }); } catch (_) {}
    try { new PerformanceObserver(l => { window.__long = window.__long || []; for (const e of l.getEntries()) window.__long.push({ start: +e.startTime.toFixed(1), dur: +e.duration.toFixed(1), name: e.name, attribution: e.attribution?.map(a => a.containerName || a.containerSrc || a.name) }); }).observe({ type: 'longtask', buffered: true }); } catch (_) {}
  });
  await page.goto(URL, { waitUntil: 'load' });
  await page.waitForTimeout(2000);
  const data = await page.evaluate(() => {
    const res = performance.getEntriesByType('resource').map(r => ({
      name: r.name.split('/').slice(-2).join('/'),
      initiator: r.initiatorType,
      start: +r.startTime.toFixed(1),
      end: +(r.startTime + r.duration).toFixed(1),
      duration: +r.duration.toFixed(1),
      transferSize: r.transferSize, encodedBodySize: r.encodedBodySize, decodedBodySize: r.decodedBodySize,
    }));
    return { marks: window.__marks, longTasks: window.__long || [], resources: res, canvasCount: document.querySelectorAll('canvas').length };
  });
  await ctx.close();
  return { profile: profile.name, ...data, requestEvents: reqs.length };
}

async function main() {
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const out = { url: URL, generatedAt: new Date().toISOString(), profiles: {} };
  try {
    for (const p of PROFILES) {
      out.profiles[p.name] = await run(browser, p);
      const d = out.profiles[p.name];
      const total = d.resources.reduce((s, r) => s + (r.encodedBodySize || 0), 0);
      const js = d.resources.filter(r => r.name.endsWith('.js')).reduce((s, r) => s + (r.encodedBodySize || 0), 0);
      console.log(`${p.name}: FCP=${d.marks.fcp} LCP=${d.marks.lcp} resources=${d.resources.length} total=${(total/1048576).toFixed(2)}MB js=${(js/1024).toFixed(0)}KB longTasks=${d.longTasks.length} canvases=${d.canvasCount}`);
      console.log('  Top by duration:', d.resources.slice().sort((a,b)=>b.duration-a.duration).slice(0,8).map(r=>`${r.name} ${r.duration}ms ${(r.encodedBodySize/1024).toFixed(0)}KB`).join(' | '));
      console.log('  Long tasks:', d.longTasks.slice(0,8).map(t=>`${t.start}+${t.dur}ms`).join(', '));
    }
    fs.writeFileSync(OUT, JSON.stringify(out, null, 2));
    console.log('Saved:', OUT);
  } finally { await browser.close(); }
}
main().catch(e => { console.error(e); process.exit(1); });
