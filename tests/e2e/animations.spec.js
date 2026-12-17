import { test, expect } from '@playwright/test'
import { stable, animationNames, sampleStyle, pixelHash } from './helpers'

test('A01 typewriter and A02 scroll dot produce observable motion', async ({ page }) => {
  await page.goto('/')
  await stable(page)
  const text = () => page.evaluate(() => {
    const section = document.querySelector('.hash-span#hero').closest('section')
    return [...section.querySelectorAll('p span')].map((e) => e.textContent.trim()).filter(Boolean)
  })
  const t1 = await text()
  const dot1 = await sampleStyle(page, 'a[href="#about"] .w-3', 'transform')
  await page.waitForTimeout(1400)
  const t2 = await text()
  const dot2 = await sampleStyle(page, 'a[href="#about"] .w-3', 'transform')
  expect(JSON.stringify(t1)).not.toBe(JSON.stringify(t2))
  expect(dot1).not.toBe(dot2)
})

test('A19 CSS keyframes and A21 rotating borders run', async ({ page }) => {
  await page.goto('/')
  await stable(page)
  const names = await animationNames(page)
  const targets = ['edu-node-breathe', 'edu-holographic', 'edu-border-pulse', 'edu-badge-shine', 'border-spin', 'mulShdSpin']
  expect(names.some((n) => targets.includes(n))).toBe(true)
  const spin1 = await sampleStyle(page, '.animate-spin-slow', 'transform')
  await page.waitForTimeout(700)
  const spin2 = await sampleStyle(page, '.animate-spin-slow', 'transform')
  expect(spin1).not.toBe(spin2)
})

test('A08–A18 education animations remain observable', async ({ page }) => {
  await page.goto('/#about')
  await stable(page)
  const selectors = ['.edu-shimmer', '.edu-score-badge', '.edu-completion-badge', '.edu-timeline-node']
  const before = await Promise.all(selectors.map((s) => sampleStyle(page, s, 'transform')))
  await page.waitForTimeout(1000)
  const after = await Promise.all(selectors.map((s) => sampleStyle(page, s, 'transform')))
  expect(before.filter((v, i) => v !== after[i]).length).toBeGreaterThanOrEqual(2)
  const particles = await page.locator('.edu-particles > div').count()
  expect(particles).toBeGreaterThanOrEqual(6)
})

test('A23 Tilt and A24 card reveal respond to interaction', async ({ page }) => {
  await page.goto('/#works')
  await stable(page)
  const card = page.locator('.gradient-border-hover').first()
  await card.waitFor({ state: 'visible', timeout: 20000 })
  await card.scrollIntoViewIfNeeded()
  const box = await card.boundingBox()
  expect(box).not.toBeNull()
  await page.mouse.move(box.x + box.width * 0.2, box.y + box.height * 0.2)
  await stable(page)
  const t1 = await card.evaluate((el) => getComputedStyle(el).transform)
  await page.mouse.move(box.x + box.width * 0.8, box.y + box.height * 0.8)
  await stable(page)
  const t2 = await card.evaluate((el) => getComputedStyle(el).transform)
  expect(t1).not.toBe(t2)
})

test('A25 computer scene renders and responds to drag', async ({ page }) => {
  await page.goto('/')
  await stable(page)
  const canvas = page.locator('canvas').first()
  await canvas.scrollIntoViewIfNeeded()
  // Wait for the GLTF scene to replace the loader before sampling the drag baseline.
  await page.waitForTimeout(1500)
  const before = await pixelHash(page, 'canvas', 0)
  const box = await canvas.boundingBox()
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2)
  await page.mouse.down()
  await page.mouse.move(box.x + box.width / 2 + 80, box.y + box.height / 2 + 20, { steps: 6 })
  await page.mouse.up()
  await stable(page)
  const after = await pixelHash(page, 'canvas', 0)
  expect(before).not.toBeNull()
  expect(before).not.toBe(after)
})

test('A26 technology balls and A27 Earth remain animated', async ({ page }) => {
  await page.goto('/')
  await page.locator('.hash-span#tech').scrollIntoViewIfNeeded()
  await stable(page)
  const ball1 = await pixelHash(page, '.hash-span#tech ~ div canvas', 0)
  await expect.poll(() => pixelHash(page, '.hash-span#tech ~ div canvas', 0), { timeout: 8000 }).not.toBe(ball1)

  await page.locator('.hash-span#contact').scrollIntoViewIfNeeded()
  await stable(page)
  const earth1 = await pixelHash(page, '.hash-span#contact ~ div canvas', 0)
  await expect.poll(() => pixelHash(page, '.hash-span#contact ~ div canvas', 0), { timeout: 8000 }).not.toBe(earth1)
})

test('A28 stars scene is present with a WebGL context; density defect is covered by T042', async ({ page }) => {
  await page.goto('/')
  await stable(page)
  const info = await page.evaluate(() => {
    const canvases = [...document.querySelectorAll('canvas')]
    let contexts = 0
    for (const c of canvases) {
      try { if (c.getContext('webgl2') || c.getContext('webgl')) contexts += 1 } catch { /* ignore */ }
    }
    return { canvases: canvases.length, contexts }
  })
  expect(info.canvases).toBe(16)
  expect(info.contexts).toBe(16)
})

test('A29 footer and A30 navbar hover states respond', async ({ page }) => {
  await page.goto('/')
  await stable(page)
  const nav = page.locator('nav a[href="#about"]').first()
  const before = await nav.evaluate((el) => getComputedStyle(el).color)
  await nav.hover()
  await stable(page)
  const after = await nav.evaluate((el) => getComputedStyle(el).color)
  expect(before).not.toBe(after)
  const footer = page.locator('footer a').first()
  await footer.scrollIntoViewIfNeeded()
  const tf1 = await footer.evaluate((el) => getComputedStyle(el).transform)
  await footer.hover()
  await stable(page)
  const tf2 = await footer.evaluate((el) => getComputedStyle(el).transform)
  expect(tf1).not.toBe(tf2)
})

test('A31 global smooth scrolling is preserved', async ({ page }) => {
  await page.goto('/')
  await stable(page)
  const behavior = await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior)
  expect(behavior).toBe('smooth')
})

test('A03–A07/A20/A22 declarations and utility variants are present', async ({ page }) => {
  await page.goto('/')
  await stable(page)
  const keyframes = await page.evaluate(() => {
    const names = []
    for (const sheet of document.styleSheets) {
      try {
        for (const rule of sheet.cssRules) if (rule.type === CSSRule.KEYFRAMES_RULE) names.push(rule.name)
      } catch { /* cross-origin sheet */ }
    }
    return names
  })
  for (const name of ['snake-travel', 'timeline-border-shift', 'mulShdSpin', 'edu-float']) {
    expect(keyframes).toContain(name)
  }
})

const reducedMotionState = (page) => page.evaluate(() => {
  const running = document.getAnimations().filter((a) => a.playState === 'running')
  const cssNames = running.filter((a) => a.animationName).map((a) => a.animationName)
  const transformCount = running.filter((a) => {
    try { return (a.effect?.getKeyframes() || []).some((frame) => 'transform' in frame) } catch { return false }
  }).length
  return { cssNames, transformCount, scrollBehavior: getComputedStyle(document.documentElement).scrollBehavior }
})

const heroRoleText = (page) => page.evaluate(() => {
  const section = document.querySelector('.hash-span#hero')?.closest('section')
  return [...(section?.querySelectorAll('p span') || [])].map((e) => e.textContent.trim()).filter(Boolean).join(' ')
})

test('FE-I-08 visitor reduced-motion preference changes nonessential motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  await stable(page)
  const state = await reducedMotionState(page)
  expect(state.cssNames).toEqual([])
  expect(state.transformCount).toBe(0)
  expect(state.scrollBehavior).toBe('auto')
  const before = await heroRoleText(page)
  expect(before).toContain('Django Developer')
  await page.waitForTimeout(1200)
  expect(await heroRoleText(page)).toBe(before)
  const about = page.locator('.hash-span#about').locator('xpath=..')
  await expect(about).toBeVisible()
})

test('FE-I-08 live preference change applies without reload', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto('/')
  await stable(page)
  expect((await reducedMotionState(page)).transformCount).toBeGreaterThan(0)
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await stable(page)
  const state = await reducedMotionState(page)
  expect(state.cssNames).toEqual([])
  expect(state.transformCount).toBe(0)
  expect(state.scrollBehavior).toBe('auto')
  expect(await page.evaluate(() => performance.getEntriesByType('navigation').length)).toBe(1)
})
