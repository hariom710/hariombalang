/**
 * OD-21 actual startup latency comparison: isolated historical baseline vs current build.
 * Serves both dist directories on separate local ports and runs matched Chromium observations.
 * No production dependencies added; uses existing @playwright/test.
 */
const http = require('http');
const fs = require('fs');
const path = require('path');
const { chromium } = require('@playwright/test');

const BASELINE_DIST = process.env.OD21_BASELINE_DIST || 'C:\\Users\\Hp\\AppData\\Local\\Temp\\opencode\\od21-baseline\\dist';
const CURRENT_DIST = process.env.OD21_CURRENT_DIST || path.resolve(__dirname, '..', 'dist');
const OUT = path.resolve(__dirname, '..', 'docs', 'Reports', 'od21-startup-latency.json');
const OBS = 5;

const MIME = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.svg': 'image/svg+xml',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp',
  '.gltf': 'model/gltf+json', '.bin': 'application/octet-stream', '.txt': 'text/plain',
  '.woff2': 'font/woff2',
};

function serve(distDir, port) {
  return new Promise(resolve => {
    const server = http.createServer((req, res) => {
      const urlPath = decodeURIComponent(req.url.split('?')[0]);
      let filePath = path.join(distDir, urlPath === '/' ? 'index.html' : urlPath);
      if (!filePath.startsWith(distDir)) { res.writeHead(403); return res.end(); }
      if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
        res.writeHead(404); return res.end('Not found');
      }
      res.writeHead(200, {
        'Content-Type': MIME[path.extname(filePath).toLowerCase()] || 'application/octet-stream',
        'Cache-Control': 'no-store',
      });
      fs.createReadStream(filePath).pipe(res);
    });
    server.listen(port, '127.0.0.1', () => resolve(server));
  });
}

const PROFILES = [
  { name: 'desktop', width: 1366, height: 768, dpr: 1, isMobile: false },
  { name: 'mobile', width: 390, height: 844, dpr: 1, isMobile: true },
];

const INIT_SCRIPT = () => {
  window.__od21 = { marks: {}, first3dDraw: 0, canvasCreated: 0 };
  const mark = (k, v) => { if (!window.__od21.marks[k]) window.__od21.marks[k] = v || performance.now(); };
  window.__od21Mark = mark;

  const origGetContext = HTMLCanvasElement.prototype.getContext;
  HTMLCanvasElement.prototype.getContext = function (type, ...rest) {
    const ctx = origGetContext.call(this, type, ...rest);
    if (ctx && typeof type === 'string' && type.startsWith('webgl')) {
      window.__od21.canvasCreated++;
      mark('firstWebGLContext');
      const proto = Object.getPrototypeOf(ctx);
      for (const fn of ['drawElements', 'drawArrays', 'drawElementsInstanced', 'drawArraysInstanced']) {
        if (typeof proto[fn] === 'function') {
          const orig = proto[fn];
          proto[fn] = function (...args) {
            if (!window.__od21.first3dDraw) {
              window.__od21.first3dDraw = performance.now();
              mark('first3dFrame');
            }
            return orig.apply(this, args);
          };
        }
      }
    }
    return ctx;
  };

  try { new PerformanceObserver(list => {
    for (const e of list.getEntries()) {
      if (e.name === 'first-contentful-paint') mark('fcp', e.startTime);
    }
  }).observe({ type: 'paint', buffered: true }); } catch (_) {}
  try { new PerformanceObserver(list => {
    for (const e of list.getEntries()) mark('lcp', e.startTime);
  }).observe({ type: 'largest-contentful-paint', buffered: true }); } catch (_) {}
  try { new PerformanceObserver(list => {
    for (const e of list.getEntries()) {
      if (!e.hadRecentInput) window.__od21.cls = (window.__od21.cls || 0) + e.value;
    }
  }).observe({ type: 'layout-shift', buffered: true }); } catch (_) {}
  try { new PerformanceObserver(list => {
    window.__od21.longTasks = window.__od21.longTasks || [];
    for (const e of list.getEntries()) window.__od21.longTasks.push({ start: e.startTime, dur: e.duration });
  }).observe({ type: 'longtask', buffered: true }); } catch (_) {}

  // Poll for hero heading and typewriter readiness at rAF granularity
  const pollReadiness = () => {
    const h1 = document.querySelector('h1');
    if (h1 && h1.textContent.includes('Hariom') && !window.__od21.marks.heroReady) mark('heroReady');
    const tw = h1?.parentElement?.querySelector('p.text-white-100 span');
    if (tw && tw.textContent.trim().length > 0 && !window.__od21.marks.typewriterReady) mark('typewriterReady');
    if (!window.__od21.marks.heroReady || !window.__od21.marks.typewriterReady) requestAnimationFrame(pollReadiness);
  };
  requestAnimationFrame(pollReadiness);

  const origFetch = window.fetch;
  window.__od21Requests = [];
  window.fetch = function (input, ...args) {
    const url = typeof input === 'string' ? input : input.url;
    return origFetch.call(this, input, ...args).then(r => {
      const clone = r.clone();
      clone.arrayBuffer().then(b => window.__od21Requests.push({ url, bytes: b.byteLength, type: 'fetch' })).catch(() => {});
      return r;
    });
  };
};

async function observe(context, url, profile) {
  const page = await context.newPage();
  await page.addInitScript(INIT_SCRIPT);
  const started = Date.now();
  await page.goto(url, { waitUntil: 'load' });
  // Wait for hero + typewriter readiness + first 3D draw (max 12s)
  await page.waitForFunction(() => {
    const h1 = document.querySelector('h1');
    const tw = document.querySelector('h1')?.parentElement?.querySelector('p.text-white-100 span');
    return !!h1 && h1.textContent.includes('Hariom') && !!tw && tw.textContent.trim().length > 0 && !!window.__od21.first3dDraw;
  }, null, { timeout: 12000 }).catch(() => {});
  await page.waitForTimeout(400);

  const data = await page.evaluate(() => {
    const nav = performance.getEntriesByType('navigation')[0] || {};
    const res = performance.getEntriesByType('resource') || [];
    const marks = window.__od21.marks || {};
    const hero = document.querySelector('h1');
    const tw = document.querySelector('h1')?.parentElement?.querySelector('p.text-white-100 span');
    const heroReady = hero && hero.textContent.includes('Hariom') ? (marks.heroReady || 0) : 0;
    const typewriterReady = tw && tw.textContent.trim().length > 0 ? (marks.typewriterReady || 0) : 0;
    // compute readiness marks from MutationObserver-free fallback: use DOMContentLoaded + load lower bounds
    let jsBytes = 0;
    for (const r of res) {
      if (/\.js(\?|$)/.test(r.name)) jsBytes += r.encodedBodySize || r.transferSize || 0;
    }
    const longTasks = window.__od21.longTasks || [];
    const first3d = window.__od21.first3dDraw || 0;
    const startupLongTasks = longTasks.filter(t => t.start <= first3d || t.start <= 3000);
    return {
      fcp: marks.fcp ?? 0,
      lcp: marks.lcp ?? 0,
      cls: window.__od21.cls || 0,
      dcl: nav.domContentLoadedEventEnd ?? 0,
      load: nav.loadEventEnd ?? 0,
      heroVisible: !!hero && hero.textContent.includes('Hariom'),
      typewriterText: tw ? tw.textContent.trim() : '',
      canvasCount: document.querySelectorAll('canvas').length,
      webglContextsCreated: window.__od21.canvasCreated || 0,
      first3dFrameMs: first3d,
      requestCount: res.length + (window.__od21Requests || []).length,
      transferredBytes: res.reduce((s, r) => s + (r.encodedBodySize || r.transferSize || 0), 0),
      startupJsBytes: jsBytes,
      startupLongTaskCount: startupLongTasks.length,
      startupLongTaskMs: startupLongTasks.reduce((s, t) => s + t.dur, 0),
      heroReady: heroReady,
      typewriterReady: typewriterReady,
    };
  });
  await page.close();
  return { ...data, wallMs: Date.now() - started, profile: profile.name };
}

const median = a => {
  if (!a.length) return 0;
  const s = [...a].sort((x, y) => x - y);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
};

async function main() {
  const sBaseline = await serve(BASELINE_DIST, 4201);
  const sCurrent = await serve(CURRENT_DIST, 4202);
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const results = { generatedAt: new Date().toISOString(), observations: OBS, profiles: PROFILES, builds: {}, summary: {} };

  try {
    for (const build of [
      { name: 'baseline_0ab516b', url: 'http://127.0.0.1:4201/' },
      { name: 'current_c762b82', url: 'http://127.0.0.1:4202/' },
    ]) {
      results.builds[build.name] = {};
      for (const profile of PROFILES) {
        for (const cache of ['cold', 'warm']) {
          const rows = [];
          let warmContext = null;
          for (let i = 0; i < OBS; i++) {
            let ctx;
            if (cache === 'cold') {
              ctx = await browser.newContext({ viewport: { width: profile.width, height: profile.height }, deviceScaleFactor: profile.dpr, isMobile: profile.isMobile, hasTouch: profile.isMobile });
            } else {
              if (!warmContext) warmContext = await browser.newContext({ viewport: { width: profile.width, height: profile.height }, deviceScaleFactor: profile.dpr, isMobile: profile.isMobile, hasTouch: profile.isMobile });
              ctx = warmContext;
            }
            rows.push(await observe(ctx, build.url, profile));
            if (cache === 'cold') await ctx.close();
          }
          if (warmContext) { await warmContext.close(); warmContext = null; }
          const key = `${profile.name}_${cache}`;
          results.builds[build.name][key] = {
            raw: rows,
            median: {
              fcp: median(rows.map(r => r.fcp)),
              lcp: median(rows.map(r => r.lcp)),
              cls: median(rows.map(r => r.cls)),
              heroReady: median(rows.map(r => r.heroReady)),
              typewriterReady: median(rows.map(r => r.typewriterReady)),
              dcl: median(rows.map(r => r.dcl)),
              load: median(rows.map(r => r.load)),
              first3dFrameMs: median(rows.map(r => r.first3dFrameMs)),
              requestCount: median(rows.map(r => r.requestCount)),
              transferredBytes: median(rows.map(r => r.transferredBytes)),
              startupJsBytes: median(rows.map(r => r.startupJsBytes)),
              startupLongTaskMs: median(rows.map(r => r.startupLongTaskMs)),
              startupLongTaskCount: median(rows.map(r => r.startupLongTaskCount)),
            },
          };
          console.log(`${build.name} ${key}: FCP=${results.builds[build.name][key].median.fcp.toFixed(1)} LCP=${results.builds[build.name][key].median.lcp.toFixed(1)} 3D=${results.builds[build.name][key].median.first3dFrameMs.toFixed(1)}ms req=${results.builds[build.name][key].median.requestCount} js=${results.builds[build.name][key].median.startupJsBytes}B`);
        }
      }
    }

    for (const profile of PROFILES) {
      for (const cache of ['cold', 'warm']) {
        const key = `${profile.name}_${cache}`;
        const b = results.builds.baseline_0ab516b[key].median;
        const c = results.builds.current_c762b82[key].median;
        results.summary[key] = Object.fromEntries(Object.keys(b).map(k => [k, { baseline: b[k], current: c[k], delta: +(c[k] - b[k]).toFixed(2) }]));
      }
    }

    fs.writeFileSync(OUT, JSON.stringify(results, null, 2));
    console.log('Saved:', OUT);
  } finally {
    await browser.close();
    sBaseline.close();
    sCurrent.close();
  }
}

main().catch(err => { console.error(err); process.exit(1); });
