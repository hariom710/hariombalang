import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Controlled release SEO: canonical, og:url and sitemap are emitted only when
// VITE_SITE_URL is explicitly supplied after domain ownership and deployment
// are confirmed. Without it, no fake canonical or sitemap URL is generated.
const siteUrl = (() => {
  const raw = process.env.VITE_SITE_URL?.trim()
  if (!raw) return null
  try {
    const url = new URL(raw)
    return url.protocol === 'https:' && url.pathname === '/' && !url.search && !url.hash
      ? url.origin + '/'
      : null
  } catch {
    return null
  }
})()

const releaseSeoPlugin = () => ({
  name: 'release-seo',
  transformIndexHtml(html) {
    if (!siteUrl) return html
    return html.replace('</head>', [
      `    <link rel="canonical" href="${siteUrl}" />`,
      `    <meta property="og:url" content="${siteUrl}" />`,
      `    <link rel="sitemap" type="application/xml" title="Sitemap" href="${siteUrl}sitemap.xml" />`,
      '  </head>',
    ].join('\n'))
  },
  generateBundle() {
    if (!siteUrl) return
    this.emitFile({
      type: 'asset',
      fileName: 'robots.txt',
      source: `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}sitemap.xml\n`,
    })
    this.emitFile({
      type: 'asset',
      fileName: 'sitemap.xml',
      source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${siteUrl}</loc></url>\n</urlset>\n`,
    })
  },
})

export default defineConfig({
  plugins: [react(), releaseSeoPlugin()],
  base: '',
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            { test: /node_modules[\\/](react|react-dom|react-router|react-router-dom)[\\/]/, name: 'vendor' },
            { test: /node_modules[\\/](three|three-stdlib|@react-three|maath)[\\/]/, name: 'three' },
            { test: /node_modules[\\/]framer-motion[\\/]/, name: 'motion' },
          ],
        },
      },
    },
  },
})
