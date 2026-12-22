import { describe, it, expect } from 'vitest'
import {
  SITE_METADATA,
  normalizeSiteUrl,
  buildPersonJsonLd,
  buildRobotsTxt,
  buildSitemapXml,
} from '../../src/seo/metadata.js'

describe('Phase 12: SEO metadata, canonical policy, JSON-LD & robots/sitemap builders', () => {
  it('rejects .git repo URLs, http://, and localhost in normalizeSiteUrl while normalizing valid HTTPS origins', () => {
    expect(normalizeSiteUrl('https://github.com/hariom710/harry-portfolio.git')).toBe('')
    expect(normalizeSiteUrl('http://example.com')).toBe('')
    expect(normalizeSiteUrl('https://localhost:4174')).toBe('')
    expect(normalizeSiteUrl('https://127.0.0.1:4174')).toBe('')
    expect(normalizeSiteUrl('')).toBe('')
    expect(normalizeSiteUrl('https://hariombalang.dev/')).toBe('https://hariombalang.dev')
  })

  it('builds consistent Schema.org Person JSON-LD grounded in verified facts', () => {
    expect(SITE_METADATA.description.length).toBeLessThanOrEqual(165)

    const schemaNoDomain = buildPersonJsonLd()
    expect(schemaNoDomain['@type']).toBe('Person')
    expect(schemaNoDomain.name).toBe('Hariom Balang')
    expect(schemaNoDomain.worksFor).toEqual({ '@type': 'Organization', name: 'Capgemini' })
    expect(schemaNoDomain.sameAs).toContain('https://github.com/hariom710')
    expect(schemaNoDomain.url).toBeUndefined()

    const schemaWithDomain = buildPersonJsonLd({ siteUrl: 'https://hariombalang.dev' })
    expect(schemaWithDomain.url).toBe('https://hariombalang.dev/')
    expect(schemaWithDomain.image).toBe('https://hariombalang.dev/og-image.png')
  })

  it('enforces preview Disallow / when allowIndexing is false and single-URL sitemap without fragments', () => {
    const previewRobots = buildRobotsTxt({
      siteUrl: 'https://deploy-preview-12--hariombalang.netlify.app',
      allowIndexing: false,
    })
    expect(previewRobots).toContain('Disallow: /')
    expect(previewRobots).not.toContain('Sitemap:')

    const prodRobots = buildRobotsTxt({ siteUrl: 'https://hariombalang.dev', allowIndexing: true })
    expect(prodRobots).toContain('Allow: /')
    expect(prodRobots).toContain('Sitemap: https://hariombalang.dev/sitemap.xml')

    const sitemap = buildSitemapXml('https://hariombalang.dev')
    expect(sitemap).toContain('<loc>https://hariombalang.dev/</loc>')
    expect(sitemap).not.toContain('#')
    expect(buildSitemapXml('https://github.com/hariom710/harry-portfolio.git')).toBe('')
  })
})
