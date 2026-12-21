// Phase 12E-B supplemented performance measurement script (preserved for later comparison).
// Usage: run against a fresh production preview at BASE (default 127.0.0.1:4199).
// Metrics via PerformanceObserver installed before scripts. Throttling via CDP
// Network.emulateNetworkConditions (150ms latency, 1.6Mbps down, 750Kbps up) +
// Emulation.setCPUThrottlingRate rate=4. longTaskDuration is a custom measure, NOT Lighthouse TBT.
const fs = require('fs')
const { chromium } = require('playwright')

const BASE = process.env.E2E_BASE_URL || 'http://127.0.0.1:4199/'
const OUT = 'docs/Reports/Phase_12EB_Evidence'

function median(a) { const s = [...a].filter((v) => v !== null && v !== undefined).sort((x, y) => x - y); return s.length ? s[Math.floor(s.length / 2)] : null }
function range(a) { const v = a.filter((x) => x !== null && x !== undefined); return v.length ? { min: Math.min(...v), max: Math.max(...v) } : { min: null, max: null } }

async function measure(browser, cfg) {
  const ctx = await browser.newContext({ viewport: { width: cfg.w, height: cfg.h }, deviceScaleFactor: 1 })
  const page = await ctx.newPage()
  await page.addInitScript(() => {
    window.__m = { paint: [], lcp: [], longTasks: [], layoutShifts: [] }
    const obs = (type, dest) => {
      if (!PerformanceObserver.supportedEntryTypes.includes(type)) return
      try {
        const o = new PerformanceObserver((list) => { for (const e of list.getEntries()) dest.push(e.toJSON()) })
        o.observe({ type, buffered: true })
      } catch {}
    }
    obs('paint', window.__m.paint)
    obs('largest-contentful-paint', window.__m.lcp)
    obs('longtask', window.__m.longTasks)
    obs('layout-shift', window.__m.layoutShifts)
  })
  const cdp = await ctx.newCDPSession(page)
  if (cfg.throttle) {
    await cdp.send('Network.enable')
    await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 150, downloadThroughput: 1.6e6 / 8, uploadThroughput: 750e3 / 8 })
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 })
  }
  const errs = []
  page.on('pageerror', (e) => errs.push(e.message))
  await page.goto(BASE, { waitUntil: 'networkidle' })
  await page.waitForTimeout(1500)
  const m = await page.evaluate(() => {
    const n = performance.getEntriesByType('navigation')[0]
    const fcp = window.__m.paint.find((p) => p.name === 'first-contentful-paint')
    return {
      dcl: n ? Math.round(n.domContentLoadedEventEnd) : null,
      load: n ? Math.round(n.loadEventEnd) : null,
      fcp: fcp ? Math.round(fcp.startTime) : null,
      lcp: window.__m.lcp.length ? Math.round(Math.max(...window.__m.lcp.map((e) => e.startTime))) : null,
      longTaskCount: window.__m.longTasks.length,
      longTaskDurationMs: Math.round(window.__m.longTasks.reduce((a, e) => a + e.duration, 0)),
      layoutShiftCount: window.__m.layoutShifts.filter((e) => !e.hadRecentInput).length,
      canvasCount: document.querySelectorAll('canvas').length,
      requests: performance.getEntriesByType('resource').length,
    }
  })
  await ctx.close()
  return { ...m, runtimeErrors: errs }
}

;(async () => {
  const browser = await chromium.launch({ channel: 'chrome' })
  const configs = [
    { label: 'desktop-warm', w: 1440, h: 900, throttle: false, runs: 3 },
    { label: 'mobile-warm', w: 390, h: 844, throttle: false, runs: 3 },
    { label: 'desktop-throttled-4x-cpu-fast3g', w: 1440, h: 900, throttle: true, runs: 3 },
  ]
  const out = { generatedAt: new Date().toISOString(), base: BASE, results: {} }
  for (const cfg of configs) {
    const runs = []
    for (let i = 0; i < cfg.runs; i++) runs.push(await measure(browser, cfg))
    const keys = ['dcl', 'load', 'fcp', 'lcp', 'longTaskCount', 'longTaskDurationMs', 'layoutShiftCount', 'canvasCount', 'requests']
    out.results[cfg.label] = { config: cfg, runs, median: Object.fromEntries(keys.map((k) => [k, median(runs.map((r) => r[k]))])), range: Object.fromEntries(keys.map((k) => [k, range(runs.map((r) => r[k]))])) }
    console.log('measured', cfg.label, JSON.stringify(out.results[cfg.label].median))
  }
  await browser.close()
  fs.writeFileSync(`${OUT}/performance-supplement.json`, JSON.stringify(out, null, 2))
})().catch((e) => { console.error(e); process.exit(1) })
