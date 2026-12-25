import fs from 'node:fs'
import path from 'node:path'
import { spawnSync } from 'node:child_process'
import { describe, expect, it } from 'vitest'

const repoRoot = path.resolve(__dirname, '../..')

describe('Phase 13 Hosting, Security Headers & CI Configuration', () => {
  it('configures netlify.toml with matching Node version, noindex previews, security headers, and caching', () => {
    const netlifyToml = fs.readFileSync(path.join(repoRoot, 'netlify.toml'), 'utf8')
    const nvmrc = fs.readFileSync(path.join(repoRoot, '.nvmrc'), 'utf8').trim()

    expect(netlifyToml).toContain('command = "npm run build"')
    expect(netlifyToml).toContain('publish = "dist"')
    expect(netlifyToml).toContain(`NODE_VERSION = "${nvmrc}"`)

    expect(netlifyToml).toMatch(/\[context\.deploy-preview\.environment\][\s\S]*VITE_NOINDEX\s*=\s*"true"/)
    expect(netlifyToml).toMatch(/\[context\.branch-deploy\.environment\][\s\S]*VITE_NOINDEX\s*=\s*"true"/)

    expect(netlifyToml).toContain('X-Frame-Options = "DENY"')
    expect(netlifyToml).toContain('X-Content-Type-Options = "nosniff"')
    expect(netlifyToml).toContain('Referrer-Policy = "strict-origin-when-cross-origin"')
    expect(netlifyToml).toContain('Permissions-Policy = "camera=(), microphone=(), geolocation=()"')
    expect(netlifyToml).toContain('Strict-Transport-Security = "max-age=31536000; includeSubDomains"')

    const cspMatch = netlifyToml.match(/Content-Security-Policy-Report-Only\s*=\s*"([^"]+)"/)
    expect(cspMatch).not.toBeNull()
    expect(cspMatch![1]).not.toContain('unsafe-eval')
    expect(cspMatch![1]).toContain("default-src 'self'")
    expect(cspMatch![1]).toContain("script-src 'self'")
    expect(cspMatch![1]).toContain('https://api.emailjs.com')

    expect(netlifyToml).toContain('for = "/assets/*"')
    expect(netlifyToml).toContain('Cache-Control = "public, max-age=31536000, immutable"')
    expect(netlifyToml).toContain('for = "/desktop_pc/*"')
    expect(netlifyToml).toContain('for = "/planet/*"')
    expect(netlifyToml).toContain('for = "/index.html"')
    expect(netlifyToml).toContain('for = "/build-info.json"')
    expect(netlifyToml).toContain('Cache-Control = "public, max-age=0, must-revalidate"')
  })

  it('eliminates the legacy harry-portfolio.git deploy mismatch and guards npm run deploy', () => {
    const pkg = JSON.parse(fs.readFileSync(path.join(repoRoot, 'package.json'), 'utf8'))
    expect(pkg.scripts.deploy).not.toContain('harry-portfolio.git')
    expect(pkg.scripts.deploy).not.toContain('gh-pages')
    expect(pkg.scripts.deploy).toBe('node scripts/deploy-guard.mjs')

    const res = spawnSync(process.execPath, [path.join(repoRoot, 'scripts', 'deploy-guard.mjs')], {
      encoding: 'utf8',
    })
    expect(res.status).toBe(1)
    expect(res.stderr).toContain('Blocked')
  })

  it('maintains non-deploying CI workflow gates in .github/workflows/ci.yml', () => {
    const ciYaml = fs.readFileSync(path.join(repoRoot, '.github', 'workflows', 'ci.yml'), 'utf8')

    expect(ciYaml).toContain('quality-and-build')
    expect(ciYaml).toContain('browser-e2e')
    expect(ciYaml).toContain('npm run lint:gate')
    expect(ciYaml).toContain('npm run verify:build')
    expect(ciYaml).toContain('npm run audit:summary')
    expect(ciYaml).toContain('npx playwright test')
    expect(ciYaml).not.toContain('gh-pages')
    expect(ciYaml).not.toContain('netlify deploy')
  })
})
