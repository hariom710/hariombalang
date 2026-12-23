#!/usr/bin/env node
// Lightweight lifecycle and memory profiler for Phase 13D.
// Uses Playwright + CDP only; no diagnostic code enters production bundles.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { chromium } from 'playwright';
import { parseLifecycleArgs, summarizeMemory, validateSampleWindow } from './lib/lifecycle-math.mjs';

const PROFILE_CONFIG = {
  desktop: { viewport: { width: 1366, height: 768 }, isMobile: false, hasTouch: false },
  mobile: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true },
};

const args = parseLifecycleArgs(process.argv.slice(2));
const profiles = args.profile === 'all' ? ['desktop', 'mobile'] : [args.profile];
const scenarios = args.scenario === 'all'
  ? ['steady', 'resize', 'navigation', 'recovery', 'mount']
  : [args.scenario];

const out = {
  schemaVersion: '1.0',
  generatedAt: new Date().toISOString(),
  args,
  environment: {},
  buildIdentity: null,
  tracks: {
    natural: 'No forced garbage collection; ordinary runtime behavior',
    postGcRetained: 'CDP HeapProfiler.collectGarbage at designated checkpoints only; NOT representative of ordinary visitor behavior',
  },
  runs: [],
  errors: [],
  limitations: [
    'JSHeapUsedSize is not total process memory, GPU memory, or a leak proof.',
    'Memory.getDOMCounters JSEventListeners counts DOM event listeners, not all closures or React subscriptions.',
    'Geometry/texture counts are not memory bytes; context count is not exact GPU allocation.',
    'Renderer.info is not directly exposed by R3F Canvas DOM; draw-call/resource details come from separated diagnostic instrumentation in Phase 13C.',
  ],
};

let browser = null;
const writePartial = () => {
  fs.mkdirSync(path.dirname(path.resolve(args.output)), { recursive: true });
  fs.writeFileSync(args.output, JSON.stringify(out, null, 2) + '\n');
};

async function readCdpState(cdp) {
  const [perf, mem, heap] = await Promise.all([
    cdp.send('Performance.getMetrics').catch(() => ({ metrics: [] })),
    cdp.send('Memory.getDOMCounters').catch(() => ({})),
    cdp.send('Runtime.getHeapUsage').catch(() => null),
  ]);
  const m = {};
  for (const entry of perf.metrics || []) m[entry.name] = entry.value;
  return {
    timestamp: Date.now(),
    jsHeapUsedSize: heap?.usedSize ?? m.JSHeapUsedSize ?? null,
    jsHeapTotalSize: heap?.totalSize ?? m.JSHeapTotalSize ?? null,
    documents: mem.documents ?? m.Documents ?? null,
    nodes: mem.nodes ?? m.Nodes ?? null,
    jsEventListeners: mem.jseventListeners ?? m.JSEventListeners ?? null,
    taskDuration: m.TaskDuration ?? null,
    scriptDuration: m.ScriptDuration ?? null,
    layoutDuration: m.LayoutDuration ?? null,
    recalcStyleDuration: m.RecalcStyleDuration ?? null,
  };
}

async function readPageState(page) {
  return page.evaluate(() => {
    const canvases = [...document.querySelectorAll('canvas')];
    let webgl2 = 0;
    let renderer = null;
    for (const c of canvases) {
      const gl2 = c.getContext('webgl2');
      const gl = gl2 || c.getContext('webgl');
      if (gl2) webgl2++;
      if (gl && !renderer) {
        try {
          const ext = gl.getExtension('WEBGL_debug_renderer_info');
          renderer = ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER);
        } catch {}
      }
    }
    return {
      canvasCount: canvases.length,
      webgl2Contexts: webgl2,
      webglRenderer: renderer,
      observerSupport: {
        intersection: typeof IntersectionObserver !== 'undefined',
        resize: typeof ResizeObserver !== 'undefined',
        performance: typeof PerformanceObserver !== 'undefined',
      },
      reducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    };
  });
}

async function sampleEvery(page, cdp, intervalMs, totalMs, onTick) {
  const start = Date.now();
  const samples = [];
  while (Date.now() - start < totalMs) {
    const [cdpState, pageState] = await Promise.all([readCdpState(cdp), readPageState(page)]);
    const sample = { elapsedMs: Date.now() - start, ...cdpState, ...pageState };
    samples.push(sample);
    if (onTick) await onTick(sample);
    const remain = Math.min(intervalMs, totalMs - (Date.now() - start));
    if (remain > 0) await page.waitForTimeout(remain);
  }
  return samples;
}

async function runSteady(page, cdp, run) {
  const totalMs = args.duration;
  const startMs = Date.now();
  const natural = await sampleEvery(page, cdp, 15000, totalMs);
  let postGc = null;
  if (args.gcCheckpoints) {
    const cdp2 = await page.context().newCDPSession(page);
    postGc = [];
    for (const frac of [0, 0.5, 1]) {
      const pre = await readCdpState(cdp2);
      await cdp2.send('HeapProfiler.collectGarbage');
      const post = await readCdpState(cdp2);
      postGc.push({ checkpoint: frac, preGc: pre, postGc: post });
    }
    await cdp2.detach();
  }
  const endMs = Date.now();
  return {
    scenario: 'steady', run, startMs, endMs,
    durationMs: endMs - startMs,
    boundariesValid: validateSampleWindow(startMs, endMs),
    naturalSamples: natural,
    postGcCheckpoints: postGc,
    heapSummary: {
      natural: summarizeMemory(natural.map((s) => ({ time: s.elapsedMs, value: s.jsHeapUsedSize }))),
      postGcRetained: postGc
        ? summarizeMemory(postGc.map((p, i) => ({ time: i, value: p.postGc.jsHeapUsedSize })))
        : null,
    },
  };
}

async function postGcCheckpoint(page) {
  const c = await page.context().newCDPSession(page);
  const pre = await readCdpState(c);
  await c.send('HeapProfiler.collectGarbage');
  const post = await readCdpState(c);
  await c.detach();
  return { preGc: pre, postGc: post };
}

async function runResize(page, cdp, run) {
  const startMs = Date.now();
  const samples = [];
  for (let cycle = 1; cycle <= 20; cycle++) {
    await page.setViewportSize(PROFILE_CONFIG.desktop.viewport);
    await page.locator('.hash-span#hero').waitFor({ state: 'attached', timeout: 15000 });
    await page.waitForTimeout(150);
    const desktop = await readCdpState(cdp);
    const dPage = await readPageState(page);
    await page.setViewportSize(PROFILE_CONFIG.mobile.viewport);
    await page.waitForTimeout(150);
    const mobile = await readCdpState(cdp);
    const mPage = await readPageState(page);
    samples.push({ cycle, desktop: { ...desktop, ...dPage }, mobile: { ...mobile, ...mPage } });
  }
  await page.setViewportSize(PROFILE_CONFIG.desktop.viewport);
  await page.waitForTimeout(1000);
  const settled = { ...(await readCdpState(cdp)), ...(await readPageState(page)) };
  const endMs = Date.now();
  return {
    scenario: 'resize', run, startMs, endMs,
    boundariesValid: validateSampleWindow(startMs, endMs),
    cycles: samples, postSettle: settled,
    postGc: args.gcCheckpoints ? await postGcCheckpoint(page) : null,
  };
}

async function runNavigation(page, cdp, run) {
  const startMs = Date.now();
  const ids = ['hero', 'about', 'experience', 'tech', 'projects', 'certifications', 'coding', 'contact', 'hero'];
  const requestUrls = [];
  page.on('request', (r) => {
    const u = r.url();
    if (/\.(gltf|glb|bin|png|webp|svg|jpg|jpeg|woff2?)(\?|$)/i.test(u)) requestUrls.push(u);
  });
  const cycles = [];
  for (let c = 1; c <= 10; c++) {
    for (const id of ids) {
      await page.evaluate((sectionId) => {
        const el = document.querySelector(`.hash-span#${sectionId}`);
        if (el) el.scrollIntoView({ behavior: 'auto', block: 'start' });
      }, id);
      await page.waitForTimeout(120);
    }
    cycles.push({ cycle: c, ...(await readCdpState(cdp)), ...(await readPageState(page)) });
  }
  const uniqueAssets = [...new Set(requestUrls)];
  const endMs = Date.now();
  return {
    scenario: 'navigation', run, startMs, endMs,
    boundariesValid: validateSampleWindow(startMs, endMs),
    cycles, assetRequestCount: requestUrls.length, uniqueAssetCount: uniqueAssets.length,
    repeatedAssetRequests: requestUrls.length - uniqueAssets.length,
  };
}

async function runRecovery(page, cdp, run) {
  // Delegated to tests/e2e/graphics.spec.js T045/FE-I-18 which own the
  // existing WEBGL_lose_context mechanism; this profiler records a single
  // uninstrumented loss/restore observation only when the extension exists.
  const startMs = Date.now();
  const before = { ...(await readCdpState(cdp)), ...(await readPageState(page)) };
  const supported = await page.evaluate(() => {
    const c = document.querySelectorAll('canvas')[0];
    if (!c) return false;
    const gl = c.getContext('webgl2') || c.getContext('webgl');
    return !!(gl && gl.getExtension('WEBGL_lose_context'));
  });
  let after = null;
  if (supported) {
    await page.evaluate(() => {
      const c = document.querySelectorAll('canvas')[0];
      const gl = c.getContext('webgl2') || c.getContext('webgl');
      const ext = gl?.getExtension('WEBGL_lose_context');
      ext?.loseContext();
      setTimeout(() => ext?.restoreContext(), 300);
    });
    await page.waitForTimeout(1500);
    after = { ...(await readCdpState(cdp)), ...(await readPageState(page)) };
  }
  const endMs = Date.now();
  return {
    scenario: 'recovery', run, startMs, endMs,
    boundariesValid: validateSampleWindow(startMs, endMs),
    extensionSupported: supported, before, after,
    status: supported ? 'OBSERVED' : 'BLOCKED',
  };
}

async function runMount(page, cdp, run) {
  const startMs = Date.now();
  const samples = [];
  for (let i = 1; i <= 5; i++) {
    await page.reload({ waitUntil: 'networkidle', timeout: 30000 });
    await page.locator('.hash-span#hero').waitFor({ state: 'attached', timeout: 15000 });
    await page.waitForTimeout(500);
    samples.push({ mount: i, ...(await readCdpState(cdp)), ...(await readPageState(page)) });
  }
  const endMs = Date.now();
  return {
    scenario: 'mount', run, startMs, endMs,
    boundariesValid: validateSampleWindow(startMs, endMs),
    samples,
    postGc: args.gcCheckpoints ? await postGcCheckpoint(page) : null,
  };
}

try {
  out.environment = {
    nodeVersion: process.version,
    operatingSystem: process.platform,
    browserExecutable: args.chromePath || chromium.executablePath(),
    browserVersion: null,
    headed: args.headed,
    viewportDesktop: PROFILE_CONFIG.desktop.viewport,
    viewportMobile: PROFILE_CONFIG.mobile.viewport,
    devicePixelRatio: 1,
    motionPreference: 'no-preference',
  };
  const launchOpts = { headless: !args.headed };
  if (args.chromePath) launchOpts.executablePath = args.chromePath;
  browser = await chromium.launch(launchOpts);
  out.environment.browserVersion = browser.version();
  const errors = [];

  for (const prof of profiles) {
    for (let run = 1; run <= args.runs; run++) {
      const context = await browser.newContext({
        viewport: PROFILE_CONFIG[prof].viewport,
        deviceScaleFactor: 1,
        isMobile: PROFILE_CONFIG[prof].isMobile,
        hasTouch: PROFILE_CONFIG[prof].hasTouch,
        reducedMotion: 'no-preference',
      });
      try {
        const page = await context.newPage();
        page.on('pageerror', (e) => errors.push({ profile: prof, run, message: String(e) }));
        await page.addInitScript(() => {
          const orig = HTMLCanvasElement.prototype.getContext;
          HTMLCanvasElement.prototype.getContext = function (type, attrs) {
            if ((type === 'webgl2' || type === 'webgl') && !this.__p13dCtxSeen) {
              this.__p13dCtxSeen = true;
              window.__ctxCreated = (window.__ctxCreated || 0) + 1;
            }
            return orig.call(this, type, attrs);
          };
        });
        await page.goto(args.url, { waitUntil: 'networkidle', timeout: 30000 });
        await page.locator('.hash-span#hero').waitFor({ state: 'attached', timeout: 15000 });
        await page.locator('.hash-span#tech').scrollIntoViewIfNeeded();
        await page.waitForTimeout(2500);
        await page.locator('.hash-span#contact').scrollIntoViewIfNeeded();
        await page.waitForTimeout(2500);
        const cdp = await context.newCDPSession(page);
        await cdp.send('Performance.enable');
        await cdp.send('Memory.enable').catch(() => {});
        const initial = { ...(await readCdpState(cdp)), ...(await readPageState(page)), contextCreations: await page.evaluate(() => window.__ctxCreated || 0) };
        if (!out.buildIdentity) {
          out.buildIdentity = {
            indexHtmlSha256: crypto.createHash('sha256').update(await page.content()).digest('hex'),
            renderer: initial.webglRenderer,
            canvasCountDesktopBaseline: prof === 'desktop' ? initial.canvasCount : null,
          };
        }
        const runRecord = { profile: prof, run, initial, scenarios: [] };
        for (const sc of scenarios) {
          let res;
          if (sc === 'steady') res = await runSteady(page, cdp, run);
          else if (sc === 'resize') res = await runResize(page, cdp, run);
          else if (sc === 'navigation') res = await runNavigation(page, cdp, run);
          else if (sc === 'recovery') res = await runRecovery(page, cdp, run);
          else res = await runMount(page, cdp, run);
          runRecord.scenarios.push(res);
          writePartial();
        }
        runRecord.final = { ...(await readCdpState(cdp)), ...(await readPageState(page)), contextCreations: await page.evaluate(() => window.__ctxCreated || 0) };
        runRecord.pageErrors = errors.filter((e) => e.profile === prof && e.run === run);
        out.runs.push(runRecord);
      } finally {
        await context.close();
      }
      writePartial();
    }
  }
  if (errors.length) out.errors = errors;
  writePartial();
  console.log(`Lifecycle profile completed: ${out.runs.length} runs, ${errors.length} page errors -> ${args.output}`);
} catch (err) {
  out.errors.push({ fatal: String(err && err.stack ? err.stack : err) });
  writePartial();
  console.error('Lifecycle profiling failed:', err);
  process.exitCode = 1;
} finally {
  if (browser) await browser.close().catch(() => {});
}
