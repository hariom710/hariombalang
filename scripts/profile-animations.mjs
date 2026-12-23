/**
 * Phase 13A Animation Profiling Utility
 * ESM module. Uses existing @playwright/test + Chromium to collect animation
 * baseline measurements. No new dependencies. Production source is untouched.
 *
 * Usage:
 *   node scripts/profile-animations.mjs --url http://localhost:4199 \
 *     --profile desktop --runs 1 --duration 3000 --output profiling-smoke.json
 *   node scripts/profile-animations.mjs --url http://localhost:4199 \
 *     --profile all --runs 5 --duration 15000 \
 *     --output docs/Reports/Phase_13A_Evidence/baseline-measurements.json
 */

import { chromium } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import zlib from 'node:zlib';
import { execFileSync } from 'node:child_process';
import {
  summarizeLongTasks,
  unsupportedLongTasks,
  summarizeFrameIntervals,
  estimateRefreshInterval,
} from './lib/perf-math.mjs';

const { readFileSync, writeFileSync, mkdirSync, readdirSync, existsSync } = fs;
const { dirname, resolve, join } = path;
const { createHash } = crypto;
const { gzipSync } = zlib;

// ── CLI parsing ───────────────────────────────────────────────────────────
const args = process.argv.slice(2);
let url = 'http://localhost:4199';
let runs = 5;
let duration = 15000;
let output = 'docs/Reports/Phase_13A_Evidence/baseline-measurements.json';
let profile = 'all';

for (let i = 0; i < args.length; i++) {
  if (args[i] === '--url' && i + 1 < args.length) url = args[++i];
  else if (args[i] === '--runs' && i + 1 < args.length) runs = parseInt(args[++i], 10);
  else if (args[i] === '--duration' && i + 1 < args.length) duration = parseInt(args[++i], 10);
  else if (args[i] === '--output' && i + 1 < args.length) output = args[++i];
  else if (args[i] === '--profile' && i + 1 < args.length) profile = args[++i];
}

const validProfiles = ['desktop', 'mobile', 'all'];
if (!validProfiles.includes(profile)) {
  console.error(`Invalid profile: ${profile}. Must be one of: ${validProfiles.join(', ')}`);
  process.exit(1);
}
if (!Number.isFinite(runs) || runs < 1) {
  console.error(`Invalid --runs value: ${runs}`);
  process.exit(1);
}
if (!Number.isFinite(duration) || duration < 100) {
  console.error(`Invalid --duration value: ${duration}`);
  process.exit(1);
}

const activeProfiles = profile === 'all' ? ['desktop', 'mobile'] : [profile];
const warmupDuration = Math.max(100, Math.floor(duration / 5));

// ── Static evidence helpers ───────────────────────────────────────────────
function getCommit() {
  try {
    return execFileSync('git', ['rev-parse', 'HEAD'], { encoding: 'utf8' }).trim();
  } catch {
    return 'unknown';
  }
}

function collectBundleInventory() {
  const inv = {};
  const distDir = resolve('dist');
  if (!existsSync(distDir)) return inv;
  const htmlPath = join(distDir, 'index.html');
  const html = existsSync(htmlPath) ? readFileSync(htmlPath, 'utf8') : '';

  // Entry scripts/styles and modulepreloaded resources referenced by the HTML.
  const normalize = (s) => s.replace(/^\.?\//, '');
  const referenced = new Set(
    [...html.matchAll(/(?:src|href)="\/?([^"\s]+\.(?:js|css))"/g)].map((m) => normalize(m[1]))
  );
  const modulePreloaded = new Set(
    [...html.matchAll(/rel="modulepreload"[^>]*href="\/?([^"\s]+)"/g)].map((m) => normalize(m[1]))
  );

  const walk = (dir) => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const full = join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(full);
        continue;
      }
      if (!/\.(js|css)$/.test(entry.name)) continue;
      const raw = readFileSync(full);
      const rel = full.slice(distDir.length + 1).replace(/\\/g, '/');
      const text = raw.toString('utf8');
      const dynamic = [...text.matchAll(/import\(\s*["']\.\/([^"']+)["']\s*\)/g)].map((m) => m[1]);
      const staticImports = [...text.matchAll(/(?:from|import)\s*["']\.\/([^"']+)["']/g)].map((m) => m[1]);
      inv[rel] = {
        rawBytes: raw.length,
        gzipBytes: gzipSync(raw, { level: 9 }).length,
        sha256: createHash('sha256').update(raw).digest('hex'),
        filename: entry.name,
        entry: referenced.has(rel),
        modulePreloaded: modulePreloaded.has(rel),
        dynamicImports: dynamic,
        staticImports: staticImports,
      };
    }
  };
  walk(distDir);
  return inv;
}

function collectIdentity() {
  let status = 'unknown';
  let sourceFingerprints = null;
  try {
    status = execFileSync('git', ['status', '--porcelain'], { encoding: 'utf8' }).trim();
    if (status) {
      sourceFingerprints = {};
      const candidates = [
        'src/components/sections/Contact.jsx',
        'src/components/sections/Hero.jsx',
        'src/index.css',
        'scripts/profile-animations.mjs',
      ];
      for (const f of candidates) {
        if (!existsSync(f)) continue;
        sourceFingerprints[f] = createHash('sha256').update(readFileSync(f)).digest('hex');
      }
    }
  } catch { /* git unavailable */ }
  return { commit: getCommit(), dirtyTree: !!status, gitStatus: status, sourceFingerprints };
}

function identityFromDist() {
  try {
    const html = readFileSync(resolve('dist/index.html'), 'utf8');
    return {
      htmlContainsName: html.includes('Hariom Balang'),
      htmlContainsRole: html.includes('Full Stack Developer'),
    };
  } catch (e) {
    return { htmlContainsName: false, htmlContainsRole: false, error: String(e) };
  }
}

// ── Browser-side instrumentation (runs inside the page) ───────────────────
function installObservers() {
  // Registered via addInitScript BEFORE navigation.
  window.__perf = {
    supported: PerformanceObserver.supportedEntryTypes.slice(),
    paint: [],
    lcp: [],
    longTasks: [],
    longAnimationFrames: [],
    cls: 0,
    clsSessionValue: 0,
    clsSessionEntries: [],
  };
  const P = window.__perf;
  const buffered = { buffered: true };

  if (P.supported.includes('paint')) {
    try {
      new PerformanceObserver((list) => { P.paint.push(...list.getEntries()); })
        .observe({ type: 'paint', ...buffered });
    } catch (e) { /* unsupported in this engine */ }
  }
  if (P.supported.includes('largest-contentful-paint')) {
    try {
      new PerformanceObserver((list) => { P.lcp.push(...list.getEntries()); })
        .observe({ type: 'largest-contentful-paint', ...buffered });
    } catch (e) { /* unsupported */ }
  }
  if (P.supported.includes('longtask')) {
    try {
      new PerformanceObserver((list) => {
        for (const e of list.getEntries()) P.longTasks.push({ startTime: e.startTime, duration: e.duration, name: e.name });
      }).observe({ type: 'longtask', ...buffered });
    } catch (e) { /* unsupported */ }
  }
  if (P.supported.includes('long-animation-frame')) {
    try {
      new PerformanceObserver((list) => { P.longAnimationFrames.push(...list.getEntries()); })
        .observe({ type: 'long-animation-frame', ...buffered });
    } catch (e) { /* unsupported */ }
  }
  if (P.supported.includes('layout-shift')) {
    try {
      new PerformanceObserver((list) => {
        for (const e of list.getEntries()) {
          if (e.hadRecentInput) continue;
          const first = P.clsSessionEntries[0];
          const last = P.clsSessionEntries[P.clsSessionEntries.length - 1];
          if (P.clsSessionValue && (e.startTime - last.startTime > 1000 || e.startTime - first.startTime > 5000)) {
            P.clsSessionValue = 0;
            P.clsSessionEntries = [];
          }
          P.clsSessionValue += e.value;
          P.clsSessionEntries.push(e);
          if (P.clsSessionValue > P.cls) P.cls = P.clsSessionValue;
        }
      }).observe({ type: 'layout-shift', ...buffered });
    } catch (e) { /* unsupported */ }
  }
}

function readObservers() {
  const P = window.__perf || { supported: [] };
  const paint = P.paint || [];
  const lcp = P.lcp || [];
  const fcpEntry = paint.find((e) => e.name === 'first-contentful-paint');
  return {
    supportedEntryTypes: P.supported || [],
    fcpMs: fcpEntry ? fcpEntry.startTime : null,
    lcpMs: lcp.length ? lcp[lcp.length - 1].startTime : null,
    cls: typeof P.cls === 'number' ? P.cls : null,
    longTaskCount: (P.longTasks || []).length,
    longTasks: (P.longTasks || []).slice(),
    longAnimationFrameCount: (P.longAnimationFrames || []).length,
  };
}

function readResourceTiming() {
  const perf = window.performance;
  const resources = perf.getEntriesByType('resource') || [];
  const nav = perf.getEntriesByType('navigation')[0];
  return {
    requestCount: resources.length,
    transferredBytes: resources.reduce((s, r) => s + (r.transferSize || r.transferredSize || 0), 0),
    domContentLoadedMs: nav ? nav.domContentLoadedEventEnd : null,
    loadEventMs: nav ? nav.loadEventEnd : null,
  };
}

function readCanvases() {
  const canvases = Array.from(document.querySelectorAll('canvas'));
  let webgl2 = 0;
  let webgl1 = 0;
  let renderer = null;
  for (const c of canvases) {
    try {
      // For R3F canvases this returns the existing context; no new context is created.
      const gl2 = c.getContext('webgl2');
      const gl = gl2 || c.getContext('webgl');
      if (gl2) webgl2++;
      else if (gl) webgl1++;
      if (!renderer && gl) {
        try {
          const ext = gl.getExtension('WEBGL_debug_renderer_info');
          renderer = ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER);
        } catch (e) { renderer = null; }
      }
    } catch (e) { /* do not create new contexts */ }
  }
  return { canvasCount: canvases.length, webgl2Contexts: webgl2, webgl1Contexts: webgl1, webglRenderer: renderer };
}

function sampleFrames(dur) {
  return new Promise((resolve) => {
    const intervals = [];
    let prev = null;
    const start = performance.now();
    let count = 0;
    function step(now) {
      if (prev !== null) intervals.push(now - prev);
      prev = now;
      count++;
      if (now - start < dur) requestAnimationFrame(step);
      else resolve({ intervals, callbackCount: count, elapsedMs: performance.now() - start });
    }
    requestAnimationFrame(step);
  });
}

// ── Main ──────────────────────────────────────────────────────────────────
async function runProfiling() {
  const outputPath = resolve(output);
  mkdirSync(dirname(outputPath), { recursive: true });
  const pageErrors = [];
  const consoleErrors = [];
  const scenarioErrors = [];

  const results = {
    schemaVersion: '1.0',
    timestamp: new Date().toISOString(),
    commit: getCommit(),
    identity: collectIdentity(),
    environment: {
      nodeVersion: process.version,
      chromeVersion: null,
      headless: true,
      operatingSystem: process.platform,
      webglRenderer: null,
    },
    buildIdentity: identityFromDist(),
    bundleInventory: collectBundleInventory(),
    measurementConfiguration: {
      url, profile, runs, durationMs: duration, warmupDurationMs: warmupDuration,
      activeProfiles, sequential: true, devicePixelRatio: 1, motionPreference: 'no-preference',
      browserEmulation: {
        desktop: { viewport: [1366, 768], dpr: 1, isMobile: false, hasTouch: false },
        mobile: { viewport: [390, 844], dpr: 1, isMobile: true, hasTouch: true },
      },
      cacheState: 'fresh browser context per profile; repeated navigations in one context',
      cpuThrottling: 'none',
      networkThrottling: 'none',
      scrollProcedure: 'fixed viewport-height increments with one bounded rAF per step',
    },
    supportedMetrics: {},
    warmup: { runs: 1, durationMs: warmupDuration },
    desktopRuns: [],
    mobileRuns: [],
    scenarioResults: {},
    summaryStatistics: {},
    errors: [],
    limitations: [
      'rAF callback intervals are not confirmed rendered FPS; 16.67 ms is a 60 Hz reference only.',
      'Intervals over 33.3 ms are frame observations, not Long Tasks API long tasks.',
      'Page-level rAF cannot attribute cost to an individual Three.js canvas.',
      'WebGL context availability does not prove hardware acceleration.',
      'No GPU memory or sustained heap-leak evidence gathered in this run.',
      'Physical-device measurements are not represented; browser emulation only.',
    ],
  };

  let browser;
  try {
    browser = await chromium.launch({ headless: true });
    results.environment.chromeVersion = browser.version();

    for (const prof of activeProfiles) {
      const viewport = prof === 'desktop' ? { width: 1366, height: 768 } : { width: 390, height: 844 };
      const context = await browser.newContext({
        viewport: { ...viewport, deviceScaleFactor: 1 },
        isMobile: prof === 'mobile',
        hasTouch: prof === 'mobile',
        reducedMotion: 'no-preference',
        userAgent: prof === 'desktop'
          ? 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120 Safari/537.36'
          : 'Mozilla/5.0 (iPhone; CPU iPhone OS 15_0 like Mac OS X) AppleWebKit/605.1.15 Version/15.0 Mobile/15E148 Safari/604.1',
      });
      try {
        const page = await context.newPage();
        page.on('pageerror', (e) => pageErrors.push({ profile: prof, message: String(e) }));
        page.on('console', (msg) => {
          if (msg.type() === 'error') consoleErrors.push({ profile: prof, message: msg.text() });
        });
        await page.addInitScript(installObservers);

        const runArray = prof === 'desktop' ? results.desktopRuns : results.mobileRuns;

        for (let run = 1; run <= runs; run++) {
          console.log(`[${prof}] run ${run}/${runs}: navigating`);
          await page.goto(url, { waitUntil: 'networkidle', timeout: 30000 });

          // A. Initial load and Hero readiness
          await page.locator('.hash-span#hero').waitFor({ state: 'attached', timeout: 15000 });
          const boot = await page.evaluate(readObservers);
          const resources = await page.evaluate(readResourceTiming);
          if (run === 1) results.supportedMetrics[prof] = boot.supportedEntryTypes;

          // Warm-up (separately identified), then measured samples.
          await page.evaluate(sampleFrames, warmupDuration);
          console.log(`[${prof}] run ${run}/${runs}: warm-up complete (${warmupDuration}ms)`);

          const measure = async (label, setup) => {
            if (setup) await setup();

            // Drain pending observer deliveries, clear cumulative records, and
            // capture a browser-time start boundary in the same time origin as
            // PerformanceObserver entries.
            const startMs = await page.evaluate(async () => {
              await new Promise((resolve) => setTimeout(resolve, 0));
              window.__perf.longTasks.length = 0;
              return performance.now();
            });

            // Short, separately identified refresh calibration.
            const calibration = await page.evaluate(sampleFrames, 500);
            const refreshMs = estimateRefreshInterval(calibration.intervals);

            const data = await page.evaluate(sampleFrames, duration);
            const endMs = await page.evaluate(async () => {
              const now = performance.now();
              await new Promise((resolve) => setTimeout(resolve, 0));
              return now;
            });
            const obs = await page.evaluate(readObservers);
            const canvas = await page.evaluate(readCanvases);
            const stats = summarizeFrameIntervals(data.intervals);
            stats.estimatedRefreshIntervalMs = refreshMs;
            const lt = obs.supportedEntryTypes.includes('longtask')
              ? summarizeLongTasks(obs.longTasks, startMs, endMs)
              : unsupportedLongTasks(startMs, endMs);

            // Validate scenario boundaries: overlap cannot exceed the window.
            const toleranceMs = 1;
            const boundaryValid = !lt.supported || lt.totalOverlapMs <= (endMs - startMs) + toleranceMs;
            if (!boundaryValid) {
              scenarioErrors.push({
                profile: prof, run, scenario: label,
                message: `long-task overlap ${lt.totalOverlapMs.toFixed(2)}ms exceeds window ${(endMs - startMs).toFixed(2)}ms`,
              });
            }

            const entry = {
              scenario: label, profile: prof, run,
              viewport: { ...viewport, dpr: 1 },
              observationStartMs: startMs,
              observationEndMs: endMs,
              observationDurationMs: endMs - startMs,
              callbackCount: data.callbackCount,
              frameIntervals: data.intervals,
              statistics: stats,
              longTasks: lt,
              longTaskCount: lt.count,
              longTaskOverlapMs: lt.totalOverlapMs,
              boundaryValid,
              refreshCalibrationSamples: calibration.intervals,
              canvasCount: canvas.canvasCount,
              webgl2Contexts: canvas.webgl2Contexts,
              webgl1Contexts: canvas.webgl1Contexts,
              webglRenderer: canvas.webglRenderer,
              pageErrors: pageErrors.filter((e) => e.profile === prof).length,
              resourceRequests: resources.requestCount,
              transferredBytes: resources.transferredBytes,
              scrollY: await page.evaluate(() => Math.round(window.scrollY)),
            };
            results.scenarioResults[`${prof}_${label}_run${run}`] = entry;
            console.log(`[${prof}] run ${run}/${runs}: ${label} median=${stats.medianMs?.toFixed(1)}ms samples=${stats.sampleCount} longTasks=${lt.count} overlap=${lt.totalOverlapMs?.toFixed(0)}ms`);
            return entry;
          };

          // A. initial load metrics (already collected above)
          results.scenarioResults[`${prof}_initialLoad_run${run}`] = {
            scenario: 'initialLoad', profile: prof, run,
            viewport: { ...viewport, dpr: 1 },
            ...boot, ...resources,
            canvasCount: (await page.evaluate(readCanvases)).canvasCount,
            pageErrors: pageErrors.filter((e) => e.profile === prof).length,
          };

          // B. Hero steady state
          await measure('heroSteadyState');

          // C. Technology stack after all 13 balls prepared (bounded readiness)
          await measure('techStack', async () => {
            await page.locator('.hash-span#tech').scrollIntoViewIfNeeded();
            try {
              await page.waitForFunction(
                () => document.querySelectorAll('.hash-span#tech ~ div canvas').length === 13,
                null,
                { timeout: 15000 },
              );
            } catch (e) {
              scenarioErrors.push({ profile: prof, run, scenario: 'techStack', message: '13 balls readiness timeout' });
            }
          });
          const ballCount = await page.evaluate(() => document.querySelectorAll('.hash-span#tech ~ div canvas').length);
          results.scenarioResults[`${prof}_techStack_run${run}`].technologyBallsPrepared = ballCount;
          if (ballCount !== 13) {
            scenarioErrors.push({ profile: prof, run, scenario: 'techStack', message: `expected 13 balls, observed ${ballCount}` });
          }

          // D. Contact after Earth preparation (bounded readiness)
          await measure('contact', async () => {
            await page.locator('.hash-span#contact').scrollIntoViewIfNeeded();
            try {
              await page.waitForFunction(
                () => {
                  const span = document.querySelector('.hash-span#contact');
                  const section = span && span.closest('section');
                  return !!(section && section.querySelector('canvas'));
                },
                null,
                { timeout: 15000 },
              );
            } catch (e) {
              scenarioErrors.push({ profile: prof, run, scenario: 'contact', message: 'Earth canvas readiness timeout' });
            }
          });

          // E. Reproducible full-page scrolling (single pass on each run)
          await measure('fullPageScroll', async () => {
            await page.evaluate(async () => {
              const step = window.innerHeight;
              const max = document.body.scrollHeight - window.innerHeight;
              for (let y = 0; y <= max; y += step) {
                window.scrollTo(0, y);
                await new Promise((r) => requestAnimationFrame(() => r()));
              }
            });
          });

          runArray.push({
            run, profile: prof, viewport: { ...viewport, dpr: 1 },
            boot, resources,
            scenarios: ['initialLoad', 'heroSteadyState', 'techStack', 'contact', 'fullPageScroll'],
            technologyBallsPrepared: ballCount,
          });
        }
      } finally {
        await context.close();
      }
    }

    // Summary across all measured frame samples.
    const allIntervals = [];
    for (const [key, entry] of Object.entries(results.scenarioResults)) {
      if (Array.isArray(entry.frameIntervals)) allIntervals.push(...entry.frameIntervals);
    }
    results.summaryStatistics = summarizeFrameIntervals(allIntervals);
    results.summaryStatistics.totalFrameSamples = allIntervals.length;
    results.summaryStatistics.pageErrors = pageErrors;
    results.summaryStatistics.consoleErrors = consoleErrors;
    const firstMeasured = Object.values(results.scenarioResults).find((e) => e.webglRenderer);
    if (firstMeasured) results.environment.webglRenderer = firstMeasured.webglRenderer;

    const bundles = Object.values(results.bundleInventory);
    const js = bundles.filter((b) => b.filename.endsWith('.js'));
    const css = bundles.filter((b) => b.filename.endsWith('.css'));
    const initialJs = js.filter((b) => b.entry);
    results.bundleSummary = {
      fileCount: bundles.length,
      jsFileCount: js.length,
      cssFileCount: css.length,
      totalJsRawBytes: js.reduce((s, b) => s + b.rawBytes, 0),
      totalJsGzipBytes: js.reduce((s, b) => s + b.gzipBytes, 0),
      totalCssRawBytes: css.reduce((s, b) => s + b.rawBytes, 0),
      totalCssGzipBytes: css.reduce((s, b) => s + b.gzipBytes, 0),
      initialJsRawBytes: initialJs.reduce((s, b) => s + b.rawBytes, 0),
      initialJsGzipBytes: initialJs.reduce((s, b) => s + b.gzipBytes, 0),
      entryFiles: bundles.filter((b) => b.entry).map((b) => b.filename),
      modulePreloadedFiles: bundles.filter((b) => b.modulePreloaded).map((b) => b.filename),
      gzipMethod: 'zlib.gzipSync level 9',
    };
    results.errors = [...scenarioErrors];
  } catch (err) {
    results.errors.push({ fatal: String(err && err.stack ? err.stack : err) });
    console.error('Profiling failed:', err);
    writeFileSync(outputPath, JSON.stringify(results, null, 2));
    console.error(`Partial evidence written to: ${outputPath}`);
    process.exitCode = 1;
    return;
  } finally {
    if (browser) await browser.close();
  }

  writeFileSync(outputPath, JSON.stringify(results, null, 2));
  if (results.errors.length) {
    console.error(`Profiling completed with ${results.errors.length} scenario error(s). Output: ${outputPath}`);
    process.exitCode = 1;
  } else {
    console.log(`Profiling complete. Output: ${outputPath}`);
  }
  console.log(`Commit: ${results.commit}, profiles: ${activeProfiles.join('+')}, runs: ${runs}, duration: ${duration}ms`);
  console.log(`Canvas/balls and frame statistics are in ${outputPath}`);
}

runProfiling().catch((err) => {
  console.error('Unhandled profiling error:', err);
  process.exit(1);
});
