import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

/**
 * Validates built production artifacts inside dist/ to catch empty outputs,
 * missing 3D assets, localhost URL leaks, or reintroduction of global Suspense shims.
 */
export const validateDistArtifacts = (distDir) => {
  const errors = []

  if (!fs.existsSync(distDir)) {
    const buildInfoPath = path.join(distDir, 'build-info.json')
  if (!fs.existsSync(buildInfoPath) || fs.statSync(buildInfoPath).size === 0) {
    errors.push('Missing or empty dist/build-info.json provenance file')
  } else {
    try {
      const buildInfo = JSON.parse(fs.readFileSync(buildInfoPath, 'utf8'))
      if (!buildInfo.commit || !buildInfo.nodeVersion || !buildInfo.builtAt) {
        errors.push('dist/build-info.json is missing required commit, nodeVersion, or builtAt fields')
      }
    } catch {
      errors.push('dist/build-info.json contains invalid JSON')
    }
  }

  return { ok: false, errors: [`Missing build output directory: ${distDir}`], metrics: null }
  }

  const indexPath = path.join(distDir, 'index.html')
  if (!fs.existsSync(indexPath)) {
    errors.push('Missing dist/index.html')
  }

  let indexHtml = ''
  if (fs.existsSync(indexPath)) {
    indexHtml = fs.readFileSync(indexPath, 'utf8')
    if (!indexHtml.includes('id="root"')) {
      errors.push('dist/index.html is missing #root mount element')
    }
    if (!indexHtml.includes('data-prerendered="true"')) {
      errors.push('dist/index.html is missing data-prerendered="true" SSR markup')
    }
    for (const marker of ['Hariom', 'Overview.', 'Education.', 'Experience', 'Projects.', 'Certificates.', 'Contact.']) {
      if (!indexHtml.includes(marker)) {
        errors.push(`dist/index.html is missing prerendered essential content: "${marker}"`)
      }
    }
    if (/fonts\.(googleapis|gstatic)\.com/i.test(indexHtml)) {
      errors.push('dist/index.html still references external Google Fonts instead of self-hosted fonts')
    }
    if (/rel="modulepreload"[^>]*three-/i.test(indexHtml)) {
      errors.push('dist/index.html eagerly modulepreloads lazy three bundle')
    }
    if (/<link[^>]+rel="canonical"[^>]+href="[^"]*\.git[^"]*"/i.test(indexHtml)) {
      errors.push('dist/index.html contains invalid .git repository URL in canonical tag')
    }
    if (!/<meta[^>]+property="og:image"/i.test(indexHtml)) {
      errors.push('dist/index.html is missing og:image metadata')
    }
    if (!/<meta[^>]+name="x-build-commit"[^>]+content="[^"]+"/i.test(indexHtml)) {
      errors.push('dist/index.html is missing x-build-commit provenance metadata')
    }
    const jsonLdMatch = indexHtml.match(
      /<script[^>]+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/i,
    )
    if (!jsonLdMatch) {
      errors.push('dist/index.html is missing JSON-LD structured data')
    } else {
      try {
        const parsed = JSON.parse(jsonLdMatch[1])
        if (parsed['@type'] !== 'Person' || parsed.name !== 'Hariom Balang') {
          errors.push('dist/index.html JSON-LD Person metadata is incomplete or inconsistent')
        }
      } catch {
        errors.push('dist/index.html JSON-LD structured data is invalid JSON')
      }
    }
    if (!/assets\/[^"']+\.js/i.test(indexHtml)) {
      errors.push('dist/index.html does not reference a built JS bundle under assets/')
    }
    if (!/assets\/[^"']+\.css/i.test(indexHtml)) {
      errors.push('dist/index.html does not reference a built CSS bundle under assets/')
    }
  }

  const assetsDir = path.join(distDir, 'assets')
  let jsFiles = []
  let cssFiles = []

  if (!fs.existsSync(assetsDir)) {
    errors.push('Missing dist/assets directory')
  } else {
    const entries = fs.readdirSync(assetsDir)
    jsFiles = entries.filter((name) => name.endsWith('.js'))
    cssFiles = entries.filter((name) => name.endsWith('.css'))

    if (jsFiles.length === 0) {
      errors.push('No JS bundles found in dist/assets')
    }
    if (cssFiles.length === 0) {
      errors.push('No CSS bundles found in dist/assets')
    }

    for (const file of [...jsFiles, ...cssFiles]) {
      const fullPath = path.join(assetsDir, file)
      const size = fs.statSync(fullPath).size
      if (size === 0) {
        errors.push(`Built asset is empty (0 bytes): assets/${file}`)
      }
      if (file.endsWith('.js')) {
        const content = fs.readFileSync(fullPath, 'utf8')
        if (/globalThis\.Suspense\s*=/.test(content)) {
          errors.push(`Forbidden globalThis.Suspense shim detected in assets/${file}`)
        }
        if (/https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?/i.test(content)) {
          errors.push(`Localhost URL detected in production bundle assets/${file}`)
        }
        if (/\beval\s*\(/.test(content) || /\bnew\s+Function\s*\(/.test(content)) {
          errors.push(`Forbidden eval() or new Function() detected in assets/${file}`)
        }
      }
    }
  }

  const requiredPublicAssets = [
    path.join('desktop_pc', 'scene.glb'),
    path.join('planet', 'scene.glb'),
    'og-image.png',
    'robots.txt',
  ]

  for (const relAsset of requiredPublicAssets) {
    const assetPath = path.join(distDir, relAsset)
    if (!fs.existsSync(assetPath) || fs.statSync(assetPath).size === 0) {
      errors.push(`Missing or empty static model asset in dist: ${relAsset}`)
    }
  }

  const buildInfoPath = path.join(distDir, 'build-info.json')
  if (!fs.existsSync(buildInfoPath) || fs.statSync(buildInfoPath).size === 0) {
    errors.push('Missing or empty dist/build-info.json provenance file')
  } else {
    try {
      const buildInfo = JSON.parse(fs.readFileSync(buildInfoPath, 'utf8'))
      if (!buildInfo.commit || !buildInfo.nodeVersion || !buildInfo.builtAt) {
        errors.push('dist/build-info.json is missing required commit, nodeVersion, or builtAt fields')
      }
    } catch {
      errors.push('dist/build-info.json contains invalid JSON')
    }
  }

  return {
    ok: errors.length === 0,
    errors,
    metrics: {
      jsBundleCount: jsFiles.length,
      cssBundleCount: cssFiles.length,
      htmlBytes: Buffer.byteLength(indexHtml, 'utf8'),
    },
  }
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)

if (isMain) {
  const distDir = path.resolve(process.cwd(), 'dist')
  const result = validateDistArtifacts(distDir)

  if (!result.ok) {
    console.error('Build artifact verification FAILED:')
    for (const err of result.errors) {
      console.error(` - ${err}`)
    }
    process.exit(1)
  }

  console.log(
    `Build artifact verification PASSED: ${result.metrics.jsBundleCount} JS bundles, ${result.metrics.cssBundleCount} CSS bundles, index.html (${result.metrics.htmlBytes} B).`,
  )
}
