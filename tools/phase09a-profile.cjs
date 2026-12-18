/*
 * Phase 09A controlled loading profiler.
 * Uses Playwright + Chrome. Captures nav timing, paint entries, long tasks,
 * resource waterfall, WebGL context counts, and readiness milestones.
 * Evidence written as JSON under docs/Reports/Phase_09A_Evidence/.
 * No application behavior is modified. No real EmailJS calls (network to external form endpoints is blocked).
 */
const { chromium } = require('@playwright/test');
const fs = require('fs');
const path = require('path');

const URL = process.env.PROFILE_URL || 'http://localhost:4180/';
const OUT = path.join('docs', 'Reports', 'Phase_09A_Evidence');
const RUNS = 3;

const CONFIGS = [
  { id: 'A_desktop_cold', viewport: { width: 1440, height: 900 }, dpr: 1, cold: true, throttle: null, motion: 'no-preference' },
  { id: 'B_desktop_warm', viewport: { width: 1440, height: 900 }, dpr: 1, cold: false, throttle: null, motion: 'no-preference' },
  { id: 'C_mobile_cold', viewport: { width: 390, height: 844 }, dpr: 2, cold: true, throttle: null, motion: 'no-preference' },
  { id: 'D_mobile_warm', viewport: { width: 390, height: 844 }, dpr: 2, cold: false, throttle: null, motion: 'no-preference' },
  { id: 'E_throttled_desktop_cold', viewport: { width: 1440, height: 900 }, dpr: 1, cold: true, throttle: { download: 1.6 * 1024 * 1024 / 8, upload: 750 * 1024 / 8, latency: 150, cpu: 4 }, motion: 'no-preference' },
  { id: 'F_throttled_mobile_cold', viewport: { width: 390, height: 844 }, dpr: 2, cold: true, throttle: { download: 1.6 * 1024 * 1024 / 8, upload: 750 * 1024 / 8, latency: 150, cpu: 4 }, motion: 'no-preference' },
];

async function measureRun(browser, cfg, runIndex) {
  const context = await browser.newContext({
    viewport: cfg.viewport,
    deviceScaleFactor: cfg.dpr,
    reducedMotion: cfg.motion,
    bypassCSP: false,
  });
  const page = await context.newPage();

  // Block only real contact-form external calls; keep fonts/models/textures intact.
  await page.route('**/api.emailjs.com/**', route => route.abort());

  // Instrument before any page script runs.
  await page.addInitScript(() => {
    window.__p9 = { lcp: 0, cls: 0, longTasks: [], fcp: 0, webgl: [], firstNav: 0 };
    try {
      new PerformanceObserver((list) => {
        for (const e of list.getEntries()) window.__p9.lcp = e.startTime;
      }).observe({ type: 'largest-contentful-paint', buffered: true });
      new PerformanceObserver((list) => {
        for (const e of list.getEntries()) if (!e.hadRecentInput) window.__p9.cls += e.value;
      }).observe({ type: 'layout-shift', buffered: true });
      new PerformanceObserver((list) => {
        for (const e of list.getEntries()) window.__p9.longTasks.push({ start: e.startTime, dur: e.duration });
      }).observe({ type: 'longtask', buffered: true });
      new PerformanceObserver((list) => {
        for (const e of list.getEntries()) if (e.name === 'first-contentful-paint') window.__p9.fcp = e.startTime;
      }).observe({ type: 'paint', buffered: true });
    } catch (e) {}
    // Count WebGL context creation times.
    const orig = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (type) {
      if ((type === 'webgl' || type === 'webgl2' || type === 'experimental-webgl') && !this.__p9counted) {
        this.__p9counted = true;
        window.__p9.webgl.push(performance.now());
      }
      return orig.apply(this, arguments);
    };
  });

  const cdp = await context.newCDPSession(page);
  await cdp.send('Network.enable');
  const reqs = new Map();
  cdp.on('Network.requestWillBeSent', (e) => {
    reqs.set(e.requestId, { url: e.request.url, type: e.type, start: e.timestamp, initiator: e.initiator && e.initiator.type });
  });
  cdp.on('Network.responseReceived', (e) => {
    const r = reqs.get(e.requestId); if (r) { r.status = e.response.status; r.mime = e.response.mimeType; r.respStart = e.timestamp; r.encoded = e.response.encodedDataLength; }
  });
  cdp.on('Network.loadingFinished', (e) => {
    const r = reqs.get(e.requestId); if (r) { r.end = e.timestamp; r.encoded = e.encodedDataLength || r.encoded; }
  });

  if (cfg.cold) {
    await cdp.send('Network.clearBrowserCache');
    await cdp.send('Network.setCacheDisabled', { cacheDisabled: true });
  } else {
    await cdp.send('Network.setCacheDisabled', { cacheDisabled: false });
  }
  if (cfg.throttle) {
    await cdp.send('Network.emulateNetworkConditions', {
      offline: false,
      latency: cfg.throttle.latency,
      downloadThroughput: cfg.throttle.download,
      uploadThroughput: cfg.throttle.upload,
    });
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: cfg.throttle.cpu });
  }

  const t0 = Date.now();
  await page.goto(URL, { waitUntil: 'load', timeout: 120000 });
  await page.waitForTimeout(cfg.throttle ? 6000 : 3500);
  const wall = Date.now() - t0;

  const data = await page.evaluate(() => {
    const nav = performance.getEntriesByType('navigation')[0] || {};
    const paints = performance.getEntriesByType('paint') || [];
    const res = performance.getEntriesByType('resource') || [];
    const fcpEntry = paints.find(p => p.name === 'first-contentful-paint');
    const heroes = {
      navbar: !!document.querySelector('nav, header, #navbar'),
      heroHeading: !!document.querySelector('h1'),
      canvases: document.querySelectorAll('canvas').length,
    };
    return {
      tTFB: nav.responseStart || 0,
      domContentLoaded: nav.domContentLoadedEventEnd || 0,
      loadEvent: nav.loadEventEnd || 0,
      navStart: nav.startTime || 0,
      fcp: fcpEntry ? fcpEntry.startTime : (window.__p9.fcp || 0),
      lcp: window.__p9.lcp || 0,
      cls: window.__p9.cls || 0,
      longTasks: window.__p9.longTasks,
      webglContextTimes: window.__p9.webgl,
      resourceCount: res.length,
      resourceTransfer: res.reduce((s, r) => s + (r.transferSize || 0), 0),
      resourceEncoded: res.reduce((s, r) => s + (r.encodedBodySize || 0), 0),
      heroes,
      jsHeap: performance.memory ? performance.memory.usedJSHeapSize : null,
    };
  });

  // Readiness milestone: when hero heading text is actually painted (approx via screenshot-independent DOM visibility + rAF).
  const heroText = await page.locator('h1').first().innerText().catch(() => '');

  const waterfall = [...reqs.values()].map(r => ({
    url: r.url.replace(URL, '/'),
    type: r.type,
    initiator: r.initiator,
    status: r.status || null,
    mime: r.mime || null,
    startMs: r.start != null ? +(r.start * 1000).toFixed(1) : null,
    endMs: r.end != null ? +(r.end * 1000).toFixed(1) : null,
    durationMs: (r.start != null && r.end != null) ? +((r.end - r.start) * 1000).toFixed(1) : null,
    encodedBytes: r.encoded || 0,
  })).filter(r => !r.url.startsWith('data:')).sort((a, b) => (a.startMs || 0) - (b.startMs || 0));

  await context.close();
  return { config: cfg.id, run: runIndex, wallMs: wall, heroText: heroText.slice(0, 60), ...data, waterfall };
}

function median(arr) {
  const s = [...arr].sort((a, b) => a - b);
  return s.length ? s[Math.floor(s.length / 2)] : 0;
}

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const all = {};
  for (const cfg of CONFIGS) {
    const runs = [];
    for (let i = 1; i <= RUNS; i++) {
      try {
        const r = await measureRun(browser, cfg, i);
        runs.push(r);
        console.log(cfg.id, 'run', i, 'FCP', Math.round(r.fcp), 'LCP', Math.round(r.lcp), 'reqs', r.resourceCount);
      } catch (e) {
        console.log(cfg.id, 'run', i, 'ERROR', e.message.split('\n')[0]);
      }
    }
    all[cfg.id] = {
      config: cfg,
      runs,
      medians: {
        fcp: median(runs.map(r => r.fcp)),
        lcp: median(runs.map(r => r.lcp)),
        cls: median(runs.map(r => r.cls)),
        ttfb: median(runs.map(r => r.tTFB)),
        dcl: median(runs.map(r => r.domContentLoaded)),
        load: median(runs.map(r => r.loadEvent)),
        resourceCount: median(runs.map(r => r.resourceCount)),
        resourceTransfer: median(runs.map(r => r.resourceTransfer)),
        longTaskTotal: median(runs.map(r => r.longTasks.reduce((s, t) => s + t.dur, 0))),
        longTaskCount: median(runs.map(r => r.longTasks.length)),
        webglContexts: median(runs.map(r => r.webglContextTimes.length)),
        firstWebglMs: median(runs.map(r => r.webglContextTimes.length ? Math.min(...r.webglContextTimes) : 0)),
      },
    };
  }
  await browser.close();
  fs.writeFileSync(path.join(OUT, 'benchmark-data.json'), JSON.stringify(all, null, 2));
  console.log('WROTE', path.join(OUT, 'benchmark-data.json'));
})();
