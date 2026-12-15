# Seo Master Specification

Version 1.0 | 2026-12-15 | Planning baseline `a7af6ffc2f3fb9d994074609d1bad42278a11597`

## Authority and evidence

Repository: `hariom710/hariombalang`, branch `main`; owner-confirmed production URL: https://hariombalang.netlify.app/ (canonical decision closed; live reachability and auto-deploy still unverified). Read root `AGENTS.md` v1.2 and `FRONTEND_MASTER_SPECIFICATION.md`. Latest explicit owner instructions prevail over historical recommendations. Source: frontend specification v1.0 and Phase 00 discovery report; their VERIFIED labels mean reported verification by OpenCode, not independent execution here. Revalidate against current checkout. All new methods and targets are proposals unless explicitly approved.

Preserve every existing animation, feature, original asset and file; no deletion, static 3D substitution, new mobile restrictions, quality reduction or light/theme switching. Reduced motion only on explicit visitor preference. No production deployment or deployment-triggering push without approval. Record before/after evidence, failures and rollback.

## SECTION 35 — Frontend SEO and discoverability

### 35.1 Current `[VERIFIED]`

`index.html:9–25` has title, description, keywords, author, robots, canonical, OG and Twitter metadata; JSON-LD Person at lines 28–56; Google verification at line 61; favicon `/logo.svg`. Canonical points to `https://github.com/hariom710/harry-portfolio.git` (line 14) — wrong target. No `robots.txt`/`sitemap.xml`, no `og:image`/`og:url`, no project structured data.

### 35.2 Requirements `[OWNER/PROPOSED]`

- Semantic HTML and heading hierarchy; crawlable section content (currently client-rendered).
- Canonical to the **owner-confirmed production domain** `https://hariombalang.netlify.app/` (decision closed under OD-09/AGENTS.md §27). The current `index.html:14` canonical is an incorrect implementation to be corrected only in an authorized SEO phase. Live reachability and Netlify automatic deployment behavior remain unverified technical checks; no deployment is authorized.
- Complete OG/Twitter tags including `og:image` and absolute URLs; structured Person data retained and validated; project structured data where appropriate and verified.
- Image alt text, direct hash links, correct anchors (Section 10), sitemap/robots integration in `public/`.
- Prerendering assessment `[PROPOSED]`: prototype against raw HTML/hydration/JS-disabled behavior; do not adopt blindly. SPA retention requires explicit decision.
- Frontend routing compatibility: hash sections remain functional; no backend/hosting redesign in this spec.

---

## Owner domain correction

The owner subsequently supplied https://hariombalang.netlify.app/ as the official production reference. Live deployment and headers remain unverified. Replace stale repository canonical only during authorized SEO phase.

## Implementation checklist

Audit rendered and initial HTML, title/description, canonical, OG URL/image, Twitter metadata, Person JSON-LD and verified claims. Use absolute production URLs; validate social image availability and dimensions. Add robots.txt and sitemap.xml listing canonical crawlable URLs; hash sections are not separate sitemap pages. Evaluate prerendering without removing client animation or causing hydration mismatch. Verify direct navigation, status codes, asset paths and metadata in production preview. Preserve verification file. Search Console submission only with authorized access; indexing is not guaranteed.

## Acceptance

Metadata assertions, structured data validation, robots/sitemap parse, link checks and crawler-visible content evidence. No production publish during testing.
