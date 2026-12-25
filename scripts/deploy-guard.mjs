/**
 * Deploy safety guard replacing the legacy gh-pages / harry-portfolio.git deploy script (ARCH-07).
 * Prevents accidental publishes to stale external repositories or unapproved production targets.
 */
console.error(
  'Blocked: npm run deploy is disabled. Production deployment uses Netlify with explicit owner approval (OD-025).',
)
process.exit(1)
