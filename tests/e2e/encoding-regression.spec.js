import { test, expect } from '@playwright/test'
import fs from 'fs'
import path from 'path'

// Focused regression for the Education character-encoding bug (issue 09E-01).
// Verifies expected Unicode in source and rendered DOM, and detects the exact
// mojibake patterns that were introduced in commit eae60c6.

const MOJIBAKE = ['â€“', 'â€”', 'â€•', 'ðŸ', 'â†’', 'â€˜', 'â€™']

test('EN01 source files contain no confirmed mojibake patterns', () => {
  const files = ['src/components/sections/About.jsx', 'src/components/sections/Certifications.jsx', 'src/components/sections/Projects.jsx']
  for (const f of files) {
    const s = fs.readFileSync(path.join(process.cwd(), f), 'utf8')
    for (const bad of MOJIBAKE) expect(s.includes(bad), `${f} must not contain ${bad}`).toBe(false)
  }
})

test('EN02 education source has exact verified Unicode characters', () => {
  // Education source was split across constants/education.js and components/Education.jsx (12E-B/12E-C).
  const s = fs.readFileSync(path.join(process.cwd(), 'src/constants/education.js'), 'utf8')
    + fs.readFileSync(path.join(process.cwd(), 'src/components/sections/Education.jsx'), 'utf8')
  for (const ch of ['🎓', '📘', '📗', '🏫', '📅', '–', '—', '🎯']) expect(s).toContain(ch)
  expect(s).toContain('year: "2022 – 2026"')
  expect(s).toContain('year: "2019 – 2021"')
  expect(s).toContain('Nagpur — building')
})

test('EN03 UTF-8 source files have no BOM', () => {
  for (const f of ['src/components/sections/About.jsx', 'src/components/sections/Certifications.jsx', 'src/components/sections/Projects.jsx']) {
    const b = fs.readFileSync(path.join(process.cwd(), f))
    expect(b[0] === 0xEF && b[1] === 0xBB && b[2] === 0xBF, `${f} must not start with a UTF-8 BOM`).toBe(false)
  }
})

test('EN04 rendered Education section shows correct Unicode and no mojibake', async ({ page }) => {
  await page.goto('/#about', { waitUntil: 'load' })
  await page.locator('.hash-span#about').scrollIntoViewIfNeeded()
  const body = await page.evaluate(() => document.body.innerText)
  for (const bad of ['â€“', 'â€”', 'ðŸ']) expect(body.includes(bad), `rendered DOM must not contain ${bad}`).toBe(false)
  expect(body).toContain('🎓')
  expect(body).toContain('📅 2022 – 2026')
  expect(body).toContain('📅 2019 – 2021')
  expect(body).toContain('🏫 Yeshwantrao Chavan College of Engineering')
  expect(body).toContain('Nagpur — building')
})

test('EN05 all three education cards render with correct icons and no mojibake', async ({ page }) => {
  await page.goto('/#about', { waitUntil: 'load' })
  await page.locator('.hash-span#about').scrollIntoViewIfNeeded()
  const text = await page.evaluate(() => document.body.innerText)
  // Three cards: B.Tech (🎓), HSC (📘), SSC (📗)
  expect(text).toContain('Bachelor of Technology')
  expect(text).toContain('Higher Secondary Certificate')
  expect(text).toContain('Secondary School Certificate')
  expect(text).toContain('🎓')
  expect(text).toContain('📘')
  expect(text).toContain('📗')
  expect(text).toContain('CGPA: 8.05 / 10')
  expect(text).toContain('88%')
  expect(text).toContain('94.00%')
})

test('EN06 served JS bundle contains no mojibake sequences', async ({ request }) => {
  const html = await (await request.get('/')).text()
  const jsRef = html.match(/src="\.?\/?assets\/(index-[A-Za-z0-9_-]+\.js)"/)
  expect(jsRef).toBeTruthy()
  const js = await (await request.get('/assets/' + jsRef[1])).text()
  for (const bad of ['â€“', 'â€”', 'ðŸ', 'â†’']) expect(js.includes(bad), `bundle must not contain ${bad}`).toBe(false)
  expect(js).toContain('2022 – 2026')
})
