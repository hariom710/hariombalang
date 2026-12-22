import { spawn } from 'node:child_process'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from '@playwright/test'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const projectRoot = path.resolve(__dirname, '..')

const measureViewport = async (url, { name, viewport, isMobile }) => {
  const browser = await chromium.launch()
  try {
    const context = await browser.newContext({ viewport, isMobile })
    const page = await context.newPage()
    const cdp = await context.newCDPSession(page)
    await cdp.send('Network.enable')

    const requests = new Map()
    cdp.on('Network.requestWillBeSent', (ev) => {
      requests.set(ev.requestId, {
        url: ev.request.url,
        type: ev.type,
        encodedDataLength: 0,
      })
    })
    cdp.on('Network.loadingFinished', (ev) => {
      const rec = requests.get(ev.requestId)
      if (rec) rec.encodedDataLength = ev.encodedDataLength
    })

    await page.addInitScript(() => {
      window.__perfMetrics = { fcp: null, lcp: null, cls: 0, webglContexts: 0 }
      new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          if (entry.name === 'first-contentful-paint') {
            window.__perfMetrics.fcp = Math.round(entry.startTime)
          }
        }
      }).observe({ type: 'paint', buffered: true })

      new PerformanceObserver((list) => {
        const entries = list.getEntries()
        if (entries.length > 0) {
          window.__perfMetrics.lcp = Math.round(entries[entries.length - 1].startTime)
        }
      }).observe({ type: 'largest-contentful-paint', buffered: true })

      new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          if (!entry.hadRecentInput) {
            window.__perfMetrics.cls += entry.value
          }
        }
      }).observe({ type: 'layout-shift', buffered: true })

      const origGetContext = HTMLCanvasElement.prototype.getContext
      HTMLCanvasElement.prototype.getContext = function (type, ...args) {
        const ctx = origGetContext.call(this, type, ...args)
        if (ctx && (type === 'webgl' || type === 'webgl2' || type === 'experimental-webgl')) {
          window.__perfMetrics.webglContexts += 1
        }
        return ctx
      }
    })

    await page.goto(url, { waitUntil: 'networkidle' })
    await page.waitForTimeout(1200)

    const domMetrics = await page.evaluate(() => {
      const nav = performance.getEntriesByType('navigation')[0]
      return {
        ttfbMs: nav ? Math.round(nav.responseStart) : null,
        domContentLoadedMs: nav ? Math.round(nav.domContentLoadedEventEnd) : null,
        loadMs: nav ? Math.round(nav.loadEventEnd) : null,
        ...window.__perfMetrics,
      }
    })

    const allReqs = Array.from(requests.values())
    let totalTransferBytes = 0
    let coreTransferBytes = 0
    let jsInitialBytes = 0
    let cssBytes = 0
    let fontRequests = 0
    let fontBytes = 0
    let externalRequests = 0
    let threeDBytes = 0
    let threeDRequests = 0

    for (const r of allReqs) {
      const bytes = r.encodedDataLength || 0
      totalTransferBytes += bytes
      if (!r.url.startsWith(url)) externalRequests += 1

      const is3DAsset =
        /\/(desktop_pc|planet)\//.test(r.url) ||
        /three-.*\.js/i.test(r.url) ||
        /\.gltf$|\.bin$/i.test(r.url)
      if (is3DAsset) {
        threeDBytes += bytes
        threeDRequests += 1
      } else {
        coreTransferBytes += bytes
      }

      if (r.type === 'Script' && !/three-.*\.js/i.test(r.url)) {
        jsInitialBytes += bytes
      }
      if (r.type === 'Stylesheet') {
        cssBytes += bytes
      }
      if (r.type === 'Font' || /fonts\.(googleapis|gstatic)\.com/i.test(r.url) || /\.woff2?/i.test(r.url)) {
        fontRequests += 1
        fontBytes += bytes
      }
    }

    return {
      profile: name,
      viewport,
      totalRequests: allReqs.length,
      totalTransferKB: +(totalTransferBytes / 1000).toFixed(1),
      coreTransferKB: +(coreTransferBytes / 1000).toFixed(1),
      jsInitialKB: +(jsInitialBytes / 1000).toFixed(1),
      cssKB: +(cssBytes / 1000).toFixed(1),
      fontRequests,
      fontKB: +(fontBytes / 1000).toFixed(1),
      externalRequests,
      threeDRequests,
      threeDKB: +(threeDBytes / 1000).toFixed(1),
      ...domMetrics,
    }
  } finally {
    await browser.close()
  }
}

const main = async () => {
  const port = 4177
  const baseUrl = `http://127.0.0.1:${port}`
  const server = spawn('npm', ['run', 'preview', '--', '--host', '127.0.0.1', '--port', String(port), '--strictPort'], {
    cwd: projectRoot,
    shell: true,
    stdio: 'ignore',
  })

  await new Promise((r) => setTimeout(r, 2000))
  try {
    const desktop = await measureViewport(baseUrl, {
      name: 'desktop-cold',
      viewport: { width: 1280, height: 800 },
      isMobile: false,
    })
    const mobile = await measureViewport(baseUrl, {
      name: 'mobile-cold',
      viewport: { width: 390, height: 844 },
      isMobile: true,
    })
    console.log(JSON.stringify({ desktop, mobile }, null, 2))
  } finally {
    server.kill()
  }
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
