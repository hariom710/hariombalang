export const SITE_METADATA = {
  title: 'Hariom Balang — Software Engineer & ML Portfolio',
  ogTitle: 'Hariom Balang | Software Engineer & ML Developer',
  description:
    'Portfolio of Hariom Balang, Software Engineer and B.Tech Computer Technology undergraduate at YCCE Nagpur focusing on Python, Django, .NET, React, and ML.',
  twitterDescription:
    'Portfolio of Hariom Balang — Backend engineering, applied machine learning, and interactive web applications.',
  siteName: 'Hariom Balang Portfolio',
  author: 'Hariom Balang',
  themeColor: '#050816',
  ogImagePath: '/og-image.png',
  ogImageAlt: 'Hariom Balang — Software Engineer & Machine Learning Portfolio',
  sameAs: [
    'https://github.com/hariom710',
    'https://www.linkedin.com/in/hariombalang/',
    'https://leetcode.com/u/hariom71/',
    'https://www.codechef.com/users/hariom710',
    'https://codeforces.com/profile/hariom017',
  ],
  knowsAbout: [
    'Python',
    'Django',
    'C#',
    '.NET',
    'JavaScript',
    'TypeScript',
    'React',
    'Three.js',
    'Machine Learning',
    'Docker',
    'SQL',
  ],
}

/**
 * Validates and normalizes an approved production site origin.
 * Rejects empty strings, repository URLs (.git), localhost, and non-HTTPS origins.
 */
export const normalizeSiteUrl = (rawUrl) => {
  if (typeof rawUrl !== 'string') return ''
  const trimmed = rawUrl.trim()
  if (!trimmed) return ''

  let parsed
  try {
    parsed = new URL(trimmed)
  } catch {
    return ''
  }

  if (parsed.protocol !== 'https:') return ''
  if (/^(localhost|127\.0\.0\.1)$/i.test(parsed.hostname)) return ''
  if (/\.git$/i.test(parsed.pathname)) return ''

  return parsed.origin
}

/**
 * Builds structured Schema.org Person JSON-LD grounded strictly in verified portfolio data.
 */
export const buildPersonJsonLd = ({ siteUrl = '' } = {}) => {
  const cleanOrigin = normalizeSiteUrl(siteUrl)

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Hariom Balang',
    jobTitle: 'Software Engineer & Trainee Analyst',
    description: SITE_METADATA.description,
    worksFor: {
      '@type': 'Organization',
      name: 'Capgemini',
    },
    alumniOf: [
      {
        '@type': 'CollegeOrUniversity',
        name: 'Yeshwantrao Chavan College of Engineering (YCCE), Nagpur',
        department: 'Computer Technology',
      },
      {
        '@type': 'HighSchool',
        name: 'Jawahar Navodaya Vidyalaya, Washim',
      },
    ],
    knowsAbout: SITE_METADATA.knowsAbout,
    sameAs: SITE_METADATA.sameAs,
    hasCredential: [
      {
        '@type': 'EducationalOccupationalCredential',
        credentialCategory: 'certification',
        name: 'Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate',
        recognizedBy: { '@type': 'Organization', name: 'Oracle' },
      },
      {
        '@type': 'EducationalOccupationalCredential',
        credentialCategory: 'degree',
        name: 'B.Tech in Computer Technology (2022–2026)',
        recognizedBy: { '@type': 'Organization', name: 'YCCE Nagpur' },
      },
    ],
  }

  if (cleanOrigin) {
    schema.url = `${cleanOrigin}/`
    schema.image = `${cleanOrigin}${SITE_METADATA.ogImagePath}`
  }

  return schema
}

/**
 * Generates robots.txt policy honoring deploy-preview indexing restrictions (SEO-08).
 */
export const buildRobotsTxt = ({ siteUrl = '', allowIndexing = true } = {}) => {
  const cleanOrigin = normalizeSiteUrl(siteUrl)
  if (!allowIndexing) {
    return ['User-agent: *', 'Disallow: /', ''].join('\n')
  }

  const lines = ['User-agent: *', 'Allow: /']
  if (cleanOrigin) {
    lines.push(`Sitemap: ${cleanOrigin}/sitemap.xml`)
  }
  lines.push('')
  return lines.join('\n')
}

/**
 * Generates valid single-canonical XML sitemap when an approved HTTPS production domain exists.
 */
export const buildSitemapXml = (siteUrl) => {
  const cleanOrigin = normalizeSiteUrl(siteUrl)
  if (!cleanOrigin) return ''

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    '  <url>',
    `    <loc>${cleanOrigin}/</loc>`,
    '  </url>',
    '</urlset>',
    '',
  ].join('\n')
}
