export const responsiveWidths = [320, 360, 375, 390, 414, 430, 480, 600, 768, 820, 912, 1024, 1280, 1366, 1440, 1536, 1920, 2560, 3840]

export const navbarBoundaryWidths = [639, 640, 641, 660, 700, 720, 767, 768, 769, 800, 805, 810, 814, 816, 817, 818, 819, 820, 821, 1024]

export async function stable(page) {
  await page.evaluate(async () => {
    if (document.fonts?.ready) await document.fonts.ready
    await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)))
  })
}

export async function watchConsole(page) {
  const log = []
  const client = await page.context().newCDPSession(page)
  await client.send('Log.enable')
  client.on('Log.entryAdded', ({ entry }) => log.push({ level: entry.level, text: String(entry.text).slice(0, 300), source: entry.source }))
  page.on('console', (m) => log.push({ level: m.type(), text: m.text().slice(0, 300), loc: m.location() }))
  page.on('pageerror', (e) => log.push({ level: 'pageerror', text: e.message.slice(0, 300), loc: {} }))
  await page.addInitScript(() => {
    window.__appConsole = []
    const oe = console.error
    const ow = console.warn
    console.error = (...args) => { window.__appConsole.push({ level: 'error', text: args.map(String).join(' ').slice(0, 300) }); return oe(...args) }
    console.warn = (...args) => { window.__appConsole.push({ level: 'warning', text: args.map(String).join(' ').slice(0, 300) }); return ow(...args) }
  })
  return { log, app: () => page.evaluate(() => window.__appConsole || []) }
}

const KNOWN_PATTERNS = [
  /computeBoundingSphere\(\): Computed radius is NaN/,
  /texSubImage2D: bad image data/,
  /Texture is immutable/,
  /WebGLRenderer: Context Lost/,
  /GL_INVALID_OPERATION/,
  /INVALID_VALUE/,
]

export function classifyConsole(log) {
  const known = []
  const unexpected = []
  for (const entry of log) {
    if (entry.level !== 'error' && entry.level !== 'warning' && entry.level !== 'pageerror') continue
    if (KNOWN_PATTERNS.some((re) => re.test(entry.text))) known.push(entry)
    else unexpected.push(entry)
  }
  return { known, unexpected }
}

export async function animationNames(page) {
  return page.evaluate(() => (document.getAnimations ? document.getAnimations().filter((a) => a.playState === 'running').map((a) => a.animationName || 'waapi') : []))
}

export async function sampleStyle(page, selector, property) {
  return page.evaluate(({ selector, property }) => {
    const el = document.querySelector(selector)
    return el ? getComputedStyle(el)[property] : null
  }, { selector, property })
}

export async function sampleTexts(page, selector) {
  return page.evaluate((selector) => [...document.querySelectorAll(selector)].map((e) => e.textContent.trim()).filter(Boolean), selector)
}

export async function pixelHash(page, selector, index = 0) {
  return page.evaluate(({ selector, index }) => {
    const canvas = [...document.querySelectorAll(selector)][index]
    if (!canvas) return null
    const data = canvas.toDataURL()
    let hash = 0
    for (let i = 0; i < data.length; i += 1) hash = (hash * 31 + data.charCodeAt(i)) | 0
    return String(hash)
  }, { selector, index })
}

export async function layoutGeometry(page) {
  return page.evaluate(() => {
    const de = document.documentElement
    const nav = document.querySelector('nav')
    const footer = document.querySelector('footer')
    return {
      width: innerWidth,
      height: innerHeight,
      pageOverflow: de.scrollWidth - innerWidth,
      navbarHeight: nav ? Math.round(nav.getBoundingClientRect().height) : null,
      sectionCount: document.querySelectorAll('.hash-span').length,
      brokenImages: [...document.images].filter((img) => img.complete && img.naturalWidth === 0).length,
      canvasCount: document.querySelectorAll('canvas').length,
      footerVisible: !!footer && footer.getBoundingClientRect().height > 0,
      bodyHeight: Math.round(document.body.scrollHeight),
    }
  })
}

export async function navbarGeometry(page) {
  return page.evaluate(() => {
    const nav = document.querySelector('nav')
    const brand = nav?.querySelector('a')
    const brandText = brand?.querySelector('p')
    const ul = nav?.querySelector('ul')
    const menuImg = nav?.querySelector('img[alt="menu"]')
    const rect = (el) => {
      if (!el) return null
      const r = el.getBoundingClientRect()
      return { left: Math.round(r.left), right: Math.round(r.right), top: Math.round(r.top), height: Math.round(r.height) }
    }
    const br = rect(brandText)
    const ur = rect(ul)
    const display = ul ? getComputedStyle(ul).display : 'none'
    return {
      width: innerWidth,
      desktopVisible: display !== 'none',
      brandTextRight: br?.right ?? null,
      navLeft: ur?.left ?? null,
      overlapPx: br && ur && display !== 'none' ? Math.max(0, br.right - ur.left) : 0,
      navbarHeight: rect(nav)?.height ?? null,
      mobileMenuVisible: !!menuImg && getComputedStyle(menuImg.parentElement).display !== 'none',
      pageOverflow: document.documentElement.scrollWidth - innerWidth,
    }
  })
}

export async function earthGeometry(page) {
  return page.evaluate(() => {
    const section = document.querySelector('.hash-span#contact')?.closest('section')
    const canvas = section?.querySelector('canvas')
    if (!canvas) return null
    const parent = canvas.parentElement
    const cr = canvas.getBoundingClientRect()
    const pr = parent.getBoundingClientRect()
    const viewportRight = innerWidth
    const sectionRight = section.getBoundingClientRect().right
    return {
      canvasRight: Math.round(cr.right),
      parentRight: Math.round(pr.right),
      sectionRight: Math.round(sectionRight),
      viewportRight,
      overflowPx: Math.round(Math.max(0, cr.right - Math.min(pr.right, sectionRight, viewportRight))),
    }
  })
}
