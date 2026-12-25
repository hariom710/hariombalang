import fs from 'node:fs'
import path from 'node:path'
import { execSync } from 'node:child_process'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { build } from 'vite'
import {
  SITE_METADATA,
  normalizeSiteUrl,
  buildPersonJsonLd,
  buildRobotsTxt,
  buildSitemapXml,
} from '../src/seo/metadata.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const projectRoot = path.resolve(__dirname, '..')
const distDir = path.join(projectRoot, 'dist')
const ssrOutDir = path.join(projectRoot, '.ssr-temp')

const resolveBuildCommit = () => {
  const envSha = (process.env.COMMIT_REF || process.env.GITHUB_SHA || '').trim()
  if (/^[0-9a-f]{7,40}$/i.test(envSha)) {
    return envSha.slice(0, 12)
  }
  try {
    const sha = execSync('git rev-parse --short=12 HEAD', {
      cwd: projectRoot,
      stdio: ['ignore', 'pipe', 'ignore'],
      encoding: 'utf8',
    }).trim()
    return sha || 'unknown'
  } catch {
    return 'unknown'
  }
}

const REQUIRED_PRERENDER_MARKERS = [
  'Hariom',
  'Overview.',
  'Education.',
  'Experience',
  'Projects.',
  'Certificates.',
  'Coding Profiles.',
  'Contact.',
]

export const prerenderDistHtml = async () => {
  const indexHtmlPath = path.join(distDir, 'index.html')
  if (!fs.existsSync(indexHtmlPath)) {
    throw new Error(`Missing built HTML file at ${indexHtmlPath}. Run vite build first.`)
  }

  fs.rmSync(ssrOutDir, { recursive: true, force: true })

  try {
    await build({
      root: projectRoot,
      logLevel: 'silent',
      build: {
        ssr: 'src/entry-server.jsx',
        outDir: '.ssr-temp',
        emptyOutDir: true,
        rollupOptions: {
          output: {
            format: 'es',
            entryFileNames: 'entry-server.mjs',
          },
        },
      },
      ssr: {
        // Bundle CJS UI libraries so Node ESM imports them cleanly without CJS/ESM interop failures
        noExternal: [
          'react-tilt',
          'react-simple-typewriter',
          'react-vertical-timeline-component',
          'react-icons',
        ],
      },
    })

    const serverEntryUrl = pathToFileURL(path.join(ssrOutDir, 'entry-server.mjs')).href
    const { render } = await import(serverEntryUrl)
    const appHtml = render()

    if (!appHtml || typeof appHtml !== 'string') {
      throw new Error('SSR render() returned empty HTML.')
    }

    for (const marker of REQUIRED_PRERENDER_MARKERS) {
      if (!appHtml.includes(marker)) {
        throw new Error(`Prerendered HTML is missing essential content marker: "${marker}"`)
      }
    }

    let html = fs.readFileSync(indexHtmlPath, 'utf8')
    const rootPlaceholder = '<div id="root"></div>'
    if (!html.includes(rootPlaceholder)) {
      throw new Error('Could not find <div id="root"></div> placeholder in dist/index.html')
    }

    const siteUrl = normalizeSiteUrl(process.env.VITE_SITE_URL || '')
    const allowIndexing =
      process.env.CONTEXT !== 'deploy-preview' && process.env.VITE_NOINDEX !== 'true'

    if (!allowIndexing) {
      html = html.replace(
        /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/i,
        '<meta name="robots" content="noindex, nofollow" />',
      )
    }

    if (siteUrl) {
      html = html.replace(
        '<!-- SEO_CANONICAL_SLOT -->',
        `<link rel="canonical" href="${siteUrl}/" />\n    <meta property="og:url" content="${siteUrl}/" />`,
      )
      html = html
        .replace(
          '<meta property="og:image" content="/og-image.png" />',
          `<meta property="og:image" content="${siteUrl}${SITE_METADATA.ogImagePath}" />`,
        )
        .replace(
          '<meta name="twitter:image" content="/og-image.png" />',
          `<meta name="twitter:image" content="${siteUrl}${SITE_METADATA.ogImagePath}" />`,
        )
    } else {
      html = html.replace('<!-- SEO_CANONICAL_SLOT -->', '')
    }

    const jsonLdString = JSON.stringify(buildPersonJsonLd({ siteUrl }))
    html = html.replace(
      /<!-- SEO_JSONLD_SLOT_START -->[\s\S]*?<!-- SEO_JSONLD_SLOT_END -->/,
      `<script type="application/ld+json">${jsonLdString}</script>`,
    )

    const buildCommit = resolveBuildCommit()
    const builtAt = new Date().toISOString()

    html = html.replace(
      '</head>',
      `    <meta name="x-build-commit" content="${buildCommit}" />\n  </head>`,
    )

    html = html.replace(
      rootPlaceholder,
      `<div id="root" data-prerendered="true" data-hydrated="false">${appHtml}</div>`,
    )
    fs.writeFileSync(indexHtmlPath, html, 'utf8')

    fs.writeFileSync(
      path.join(distDir, 'build-info.json'),
      JSON.stringify(
        {
          commit: buildCommit,
          nodeVersion: process.version,
          allowIndexing,
          builtAt,
        },
        null,
        2,
      ) + '\n',
      'utf8',
    )

    // Write policy-aware robots.txt and optional single-URL sitemap.xml
    fs.writeFileSync(
      path.join(distDir, 'robots.txt'),
      buildRobotsTxt({ siteUrl, allowIndexing }),
      'utf8',
    )
    if (siteUrl && allowIndexing) {
      fs.writeFileSync(path.join(distDir, 'sitemap.xml'), buildSitemapXml(siteUrl), 'utf8')
    }

    const htmlBytes = Buffer.byteLength(appHtml, 'utf8')
    console.log(`Static prerender PASSED: injected ${htmlBytes} B of SSR HTML into dist/index.html.`)
  } finally {
    fs.rmSync(ssrOutDir, { recursive: true, force: true })
  }
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)

if (isMain) {
  prerenderDistHtml().catch((err) => {
    console.error('Static prerender FAILED:', err)
    process.exit(1)
  })
}
