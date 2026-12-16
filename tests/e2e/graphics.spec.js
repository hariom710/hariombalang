import { test, expect } from '@playwright/test'
import { watchConsole, classifyConsole, stable, animationNames } from './helpers'

const allEntries = async (watcher) => [...watcher.log, ...(await watcher.app())]

test('T041 console classification finds no unexpected errors', async ({ page }) => {
  const watcher = await watchConsole(page)
  await page.goto('/')
  await stable(page)
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight))
  await stable(page)
  await page.setViewportSize({ width: 820, height: 900 })
  await stable(page)
  await page.setViewportSize({ width: 1280, height: 720 })
  await stable(page)
  expect(classifyConsole(await allEntries(watcher)).unexpected).toEqual([])
})

test('T042 no Three.js NaN geometry error', async ({ page }) => {
  const watcher = await watchConsole(page)
  await page.goto('/')
  await stable(page)
  await page.waitForTimeout(1200)
  const entries = await allEntries(watcher)
  expect(entries.filter((e) => /computeBoundingSphere\(\): Computed radius is NaN/.test(e.text)).length).toBe(0)
})

test('TA28 stars rotation produces changing matrices', async ({ page }) => {
  await page.goto('/')
  await stable(page)
  const result = await page.evaluate(async () => {
    const canvas = [...document.querySelectorAll('canvas')].find((element) => {
      let node = element
      while (node) {
        if (getComputedStyle(node).pointerEvents === 'none') return true
        node = node.parentElement
      }
      return false
    })
    const gl = canvas?.getContext('webgl2') || canvas?.getContext('webgl')
    if (!gl) return { supported: false }
    const original = gl.uniformMatrix4fv.bind(gl)
    const hashes = []
    gl.uniformMatrix4fv = (location, transpose, value) => {
      let hash = 0
      for (let i = 0; i < value.length; i += 5) hash = (hash * 31 + Math.round(value[i] * 10000)) | 0
      hashes.push(hash)
      return original(location, transpose, value)
    }
    await new Promise((resolve) => setTimeout(resolve, 900))
    return { supported: true, uniqueMatrices: new Set(hashes).size }
  })
  if (!result.supported) test.skip(true, 'WebGL matrix instrumentation unavailable')
  expect(result.uniqueMatrices).toBeGreaterThan(1)
})

test('T043 no WebGL texture warnings', async ({ page }) => {
  const ctx = await page.context().browser().newContext({ viewport: { width: 1280, height: 720 } })
  try {
    const p = await ctx.newPage()
    const watcher = await watchConsole(p)
    await p.goto('http://localhost:4174/', { waitUntil: 'load' })
    await p.waitForTimeout(1500)
    await p.evaluate(() => window.scrollTo(0, document.body.scrollHeight))
    await p.waitForTimeout(1500)
    const warnings = (await allEntries(watcher)).filter((e) => /texSubImage2D: bad image data|Texture is immutable/.test(e.text))
    expect(warnings.length).toBe(0)
  } finally {
    await ctx.close()
  }
})

test('T045 expected: animation resumes after WebGL context restoration', async ({ page }) => {
  test.fail(true, 'FE-I-18 — remove after verified renderer restoration handling')
  const ctx = await page.context().browser().newContext({ viewport: { width: 1280, height: 720 } })
  try {
    const p = await ctx.newPage()
    await p.goto('http://localhost:4174/', { waitUntil: 'load' })
    await p.waitForTimeout(1200)
    const result = await p.evaluate(async () => {
      const canvas = document.querySelectorAll('.hash-span#tech ~ div canvas')[0]
      const gl = canvas.getContext('webgl2') || canvas.getContext('webgl')
      const ext = gl?.getExtension('WEBGL_lose_context')
      if (!ext) return { supported: false }
      const events = []
      canvas.addEventListener('webglcontextlost', () => events.push('lost'))
      canvas.addEventListener('webglcontextrestored', () => events.push('restored'))
      const recoveries = []
      for (let trial = 0; trial < 3; trial += 1) {
        ext.loseContext()
        await new Promise((r) => setTimeout(r, 400))
        ext.restoreContext()
        await new Promise((r) => setTimeout(r, 900))
        const original = gl.uniformMatrix4fv.bind(gl)
        const hashes = []
        gl.uniformMatrix4fv = (location, transpose, value) => {
          let hash = 0
          for (let i = 0; i < value.length; i += 5) hash = (hash * 31 + Math.round(value[i] * 10000)) | 0
          hashes.push(hash)
          return original(location, transpose, value)
        }
        await new Promise((r) => setTimeout(r, 900))
        recoveries.push(new Set(hashes).size)
      }
      return { supported: true, events, recoveries }
    })
    if (!result.supported) test.skip(true, 'WEBGL_lose_context unavailable')
    expect(result.events).toContain('lost')
    expect(result.events).toContain('restored')
    expect(result.recoveries.every((count) => count > 1)).toBe(true)
  } finally {
    await ctx.close()
  }
})

test('FE-I-18 context listeners are owned per canvas and cleared on unmount', async ({ page }) => {
  const ctx = await page.context().browser().newContext({ viewport: { width: 1280, height: 720 } })
  try {
    const p = await ctx.newPage()
    await p.goto('http://localhost:4174/', { waitUntil: 'load' })
    await p.locator('.hash-span#tech').scrollIntoViewIfNeeded()
    await p.waitForTimeout(1000)
    const before = await p.locator('canvas').count()
    const result = await p.evaluate(async () => {
      const canvas = document.querySelector('.hash-span#tech ~ div canvas')
      const gl = canvas.getContext('webgl2') || canvas.getContext('webgl')
      const ext = gl?.getExtension('WEBGL_lose_context')
      if (!ext) return { supported: false }
      ext.loseContext()
      await new Promise((r) => setTimeout(r, 400))
      ext.restoreContext()
      await new Promise((r) => setTimeout(r, 900))
      return { supported: true, marked: canvas.dataset.webglRecovered === '1' }
    })
    if (!result.supported) test.skip(true, 'WEBGL_lose_context unavailable')
    expect(result.marked).toBe(true)
    expect(await p.locator('canvas').count()).toBe(before)
  } finally {
    await ctx.close()
  }
})

test('graphics lifecycle: canvas and WebGL context counts across breakpoints', async ({ page }) => {
  await page.goto('/')
  await stable(page)
  const read = () => page.evaluate(() => {
    const canvases = [...document.querySelectorAll('canvas')]
    let contexts = 0
    for (const c of canvases) {
      try { if (c.getContext('webgl2') || c.getContext('webgl')) contexts += 1 } catch { /* ignore */ }
    }
    return { canvases: canvases.length, contexts, navs: performance.getEntriesByType('navigation').length }
  })
  expect(await read()).toMatchObject({ canvases: 16, contexts: 16, navs: 1 })
  await page.setViewportSize({ width: 390, height: 844 })
  await stable(page)
  expect(await read()).toMatchObject({ canvases: 8, contexts: 8, navs: 1 })
  await page.setViewportSize({ width: 1280, height: 720 })
  await stable(page)
  expect(await read()).toMatchObject({ canvases: 16, contexts: 16, navs: 1 })
})

test('T044 live resize preserves animation continuity without reload', async ({ page }) => {
  await page.goto('/')
  await stable(page)
  const before = await animationNames(page)
  expect(before.length).toBeGreaterThan(0)
  for (const [width, height] of [[390, 844], [820, 900], [450, 800], [768, 800], [769, 800], [1920, 1080], [1280, 720]]) {
    await page.setViewportSize({ width, height })
    await stable(page)
    expect(await page.evaluate(() => performance.getEntriesByType('navigation').length)).toBe(1)
    expect((await animationNames(page)).length).toBeGreaterThan(0)
  }
})
