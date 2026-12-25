import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { describe, expect, it, afterEach } from 'vitest'
import { validateDistArtifacts } from '../../scripts/verify-build.mjs'
import { evaluateLintResults } from '../../scripts/check-lint-baseline.mjs'
import { evaluateAuditCounts } from '../../scripts/audit-summary.mjs'

describe('Phase 02C CI quality gate helpers', () => {
  const tempDirs: string[] = []

  const createValidDist = () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ci-dist-'))
    tempDirs.push(dir)
    fs.mkdirSync(path.join(dir, 'assets'))
    fs.mkdirSync(path.join(dir, 'desktop_pc'))
    fs.mkdirSync(path.join(dir, 'planet'))
    fs.writeFileSync(
      path.join(dir, 'index.html'),
      '<!doctype html><html><head><meta property="og:image" content="/og-image.png"><meta name="x-build-commit" content="abc123def456" /><script type="application/ld+json">{"@context":"https://schema.org","@type":"Person","name":"Hariom Balang"}</script></head><body><div id="root" data-prerendered="true" data-hydrated="false"><h1>Hariom</h1><h2>Overview.</h2><h2>Education.</h2><h2>Experience</h2><h2>Projects.</h2><h2>Certificates.</h2><h2>Contact.</h2></div><link rel="stylesheet" href="assets/index.css"><script src="assets/index.js"></script></body></html>',
    )
    fs.writeFileSync(path.join(dir, 'assets', 'index.js'), 'console.log("ok");')
    fs.writeFileSync(path.join(dir, 'assets', 'index.css'), 'body{margin:0}')
    fs.writeFileSync(path.join(dir, 'desktop_pc', 'scene.glb'), 'glTF')
    fs.writeFileSync(path.join(dir, 'planet', 'scene.glb'), 'glTF')
    fs.writeFileSync(path.join(dir, 'og-image.png'), 'PNG')
    fs.writeFileSync(path.join(dir, 'robots.txt'), 'User-agent: *\nAllow: /\n')
    fs.writeFileSync(
      path.join(dir, 'build-info.json'),
      JSON.stringify({ commit: 'abc123def456', nodeVersion: 'v22.0.0', allowIndexing: true, builtAt: '2026-12-25T00:00:00Z' }),
    )
    return dir
  }

  afterEach(() => {
    while (tempDirs.length > 0) {
      const dir = tempDirs.pop()
      if (dir && fs.existsSync(dir)) {
        fs.rmSync(dir, { recursive: true, force: true })
      }
    }
  })

  it('passes valid dist artifacts and rejects globalThis.Suspense or missing models', () => {
    const validDir = createValidDist()
    const okResult = validateDistArtifacts(validDir)
    expect(okResult.ok).toBe(true)
    expect(okResult.errors).toHaveLength(0)

    fs.writeFileSync(
      path.join(validDir, 'assets', 'index.js'),
      'globalThis.Suspense=function(){};fetch("http://127.0.0.1:4174");eval("1");',
    )
    fs.rmSync(path.join(validDir, 'planet', 'scene.glb'))
    fs.rmSync(path.join(validDir, 'build-info.json'))

    const badResult = validateDistArtifacts(validDir)
    expect(badResult.ok).toBe(false)
    expect(badResult.errors.some((e) => e.includes('globalThis.Suspense'))).toBe(true)
    expect(badResult.errors.some((e) => e.includes('Localhost URL'))).toBe(true)
    expect(badResult.errors.some((e) => e.includes('eval()'))).toBe(true)
    expect(badResult.errors.some((e) => e.includes('build-info.json'))).toBe(true)
    expect(badResult.errors.some((e) => e.includes('planet'))).toBe(true)
  })

  it('enforces zero-error / zero-warning lint gate after Phase 04 cleanup', () => {
    const passing = evaluateLintResults([{ errorCount: 0, warningCount: 0, messages: [] }])
    expect(passing.ok).toBe(true)

    const failing = evaluateLintResults([{ errorCount: 1, warningCount: 0, messages: [] }])
    expect(failing.ok).toBe(false)
    expect(failing.regressions[0]).toContain('1 > baseline ceiling 0')
  })

  it('enforces Phase 03 audit ceilings (0 critical, 0 high, <=7 dev moderate)', () => {
    const passing = evaluateAuditCounts({ critical: 0, high: 0, moderate: 7, low: 0, total: 7 })
    expect(passing.ok).toBe(true)

    const failing = evaluateAuditCounts({ critical: 1, high: 2, moderate: 6, low: 0, total: 9 })
    expect(failing.ok).toBe(false)
    expect(failing.regressions).toHaveLength(3)
  })
})
