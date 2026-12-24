# Phase 20A–20D — Release Preparation Report

**Repository:** `D:\projets\hariombalang`
**Branch:** `main`
**Starting HEAD:** `e56f7c0c8a480ff4d9c057bb851414575dddac90`
**Planned official domain:** `https://hariombalang.dev/` — **PENDING REGISTRATION**
**Planned host:** Cloudflare Pages Free
**Classification:** **CONDITIONAL** (all local release preparation complete; external deployment/domain steps pending owner)
**Date:** 2026-12-24

---

## 1. Exact Files Changed (new in Phase 20A–20D)

| File | Change | Purpose |
|---|---|---|
| `public/_headers` | **Created** | Cloudflare Pages CSP + security headers + immutable caching for hashed Vite chunks |
| `.node-version` | **Created** | Pins Node `22.21.1` for Cloudflare Pages and CI |
| `vite.config.js` | **Modified** | Added `releaseSeoPlugin`: emits canonical, `og:url`, sitemap link, `robots.txt` Sitemap and `sitemap.xml` **only** when `VITE_SITE_URL` is explicitly set to an https origin |
| `.env.example` | **Modified** | Documents optional `VITE_SITE_URL` activation gate |
| `.github/workflows/ci.yml` | **Modified** | `node-version-file: .node-version` (reproducible Node pin) |
| `docs/PRODUCTION_DEPLOYMENT_GUIDE.md` | **Created** | Practical deployment/domain/DNS/rollback guide |
| `docs/IMPLEMENTATION_PROGRESS.md` | **Modified** | Phase 20A–20D status and domain marked PENDING REGISTRATION |
| `docs/Reports/PHASE_20_RELEASE_PREPARATION_REPORT.md` | **Created** | This report |
| `docs/Reports/phase20-evidence/dist-inventory.json` | **Created** | Release artifact inventory + SHA-256 hashes |
| `docs/Reports/phase20-evidence/visual-verification.json` | **Created** | 8-profile visual checks + matched hero WebP/PNG comparison |
| `scripts/phase20-visual-verification.cjs` | **Created** | Local verification script |

No existing production component, animation, asset, or dependency was modified or removed.

---

## 2–3. Cloudflare Pages Free Compatibility & Official References

**Result: PASS — compatible without deleting or reducing any asset.**

| Limit (Free) | Verified official value | Actual | Status |
|---|---|---|---|
| Builds/month | 500 | ~1–5/month | PASS |
| Build timeout | 20 min | ~2 s | PASS |
| Files/site | 20,000 | **92** | PASS |
| Max single asset | 25 MiB | **4.08 MiB** (`desktop_pc/scene.bin`, 4,282,040 B) | PASS |
| Custom domains/project | 100 | 1 apex + optional `www` | PASS |
| `_headers` rules | 100 | 9 | PASS |
| Node.js | Any version via `.node-version`/`NODE_VERSION` | `22.21.1` | PASS |
| HTTPS certificate | Automatic on connected custom domain | Pending domain | READY AFTER SETUP |
| SPA fallback | Automatic to root `index.html` when no root `404.html` | Hash anchors; no browser routes | NO `_redirects` NEEDED |

Official documentation URLs:
- https://developers.cloudflare.com/pages/platform/limits/
- https://developers.cloudflare.com/pages/configuration/build-configuration/
- https://developers.cloudflare.com/pages/configuration/build-image/
- https://developers.cloudflare.com/pages/configuration/headers/
- https://developers.cloudflare.com/pages/configuration/serving-pages/
- https://developers.cloudflare.com/pages/configuration/custom-domains/
- https://developers.cloudflare.com/speed/optimization/content/compression/
- https://developers.cloudflare.com/rules/compression-rules/
- https://developers.cloudflare.com/cache/concepts/default-cache-behavior/

---

## 4–5. Dist Inventory & Largest Assets

Source: `docs/Reports/phase20-evidence/dist-inventory.json` (newly generated).
- **Total files:** 92
- **Total size:** 21.93 MiB (23,006,xxx B)
- **Total JS:** 1,455,889 B raw / 415,934 B gzip
- **Total CSS:** 36,468 B raw / 8,379 B gzip
- **Largest files:** `desktop_pc/scene.bin` 4,282,040 B; `desktop_pc/textures/Material_baseColor.jpeg` 2,927,179 B; `desktop_pc/scene.gltf` 1,787,071 B; `desktop_pc/textures/Material.074_25_baseColor.jpeg` 1,732,669 B; `assets/three-Dr5Q3jIs.js` 976,868 B; `assets/herobg-CSqWnoE3.png` 930,529 B (preserved source copy in `src/assets`, not runtime); `assets/herobg.webp` 328,932 B (runtime hero).
- **Required models/textures/favicon/robots/_headers:** all present ✅
- **Disallowed files found:** none (`0` `.env`, heap snapshots, `.map`, reports, or diagnostic scripts in `dist`) ✅
- **sitemap.xml:** intentionally absent in default build (only emitted when `VITE_SITE_URL` is set) ✅

---

## 6–7. Verified Build Settings & Prepared Hosting Configuration

Node `22.21.1`, npm `11.11.0`; `npm run build` PASS (~2 s). Framework preset React (Vite), production branch `main`, root `/`, build command `npm run build`, output `dist`, lockfile install `npm ci`, `.node-version` = `22.21.1`.

Prepared: `public/_headers`, `.node-version`, `public/robots.txt`, `.env.example`, controlled SEO plugin in `vite.config.js`. Intentionally omitted: `_redirects`, `wrangler.toml`, Pages Functions, service worker.

---

## 8–9. Compression & Caching Configuration (Proposed / Locally Verified)

- **Critical finding:** `model/gltf+json` is **not** in Cloudflare's default compressed MIME list. `scene.gltf` 1,787,071 B raw → 140,743 B gzip requires a **Compression Rule** on Free plan (10 rules available) after the domain is proxied. Live compression **NOT TESTED** (no deployed site).
- **Caching:** Cloudflare Pages default `public, max-age=0, must-revalidate` + `Etag`/`304` + Tiered Cache for unversioned models/textures/hero. `public/_headers` grants `max-age=31536000, immutable` only to content-hashed Vite chunks. HTML keeps platform revalidation. No service worker; no caching of contact submissions.

---

## 10. Security Header Configuration

`public/_headers` carries the exact CSP and security headers verified locally in Phase 04C (report-only and enforced): CSP with `script-src 'self' 'wasm-unsafe-eval'`, `connect-src 'self' https://api.emailjs.com`, `style-src-elem 'self' 'unsafe-inline' https://fonts.googleapis.com`, `font-src 'self' data: https://fonts.gstatic.com`, `frame-ancestors 'none'`; plus `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: DENY`, `Permissions-Policy` disabling unused sensitive features. HSTS/HSTS preload not enabled (requires separate evaluation after live HTTPS). No secrets exposed.

---

## 11. Contact Form Production Readiness

- Public EmailJS identifiers only in `src/hooks/useContactForm.js`; deferred `@emailjs/browser` import on valid submit; validation, duplicate-submit guard, loading state, accessible notices, render isolation from Earth/Comet canvases preserved.
- Owner checklist after live deployment: add `https://hariombalang.dev` to EmailJS allowed origins; confirm recipient/template/rate limits; perform one controlled live test. No real emails sent during testing.

---

## 12–13. Planned Domain & SEO Activation Conditions

`hariombalang.dev` at Name.com — **PENDING REGISTRATION** (first year free under student offer; future renewal is owner expense). Apex `https://hariombalang.dev/` recommended canonical; optional `www` 301 redirect. Exact Cloudflare nameservers, tokens, and DNS targets must come from provider after owner setup — **none invented**.

**Controlled SEO (newly implemented and locally verified in both modes):**
- Default build (`VITE_SITE_URL` unset): **no canonical**, **no `og:url`**, **no `sitemap.xml`**, `robots.txt` = `User-agent: * / Allow: /`. Verified `dist/index.html` contains no canonical or GitHub URL.
- Activated build (`VITE_SITE_URL=https://hariombalang.dev/`): emits `<link rel="canonical" href="https://hariombalang.dev/" />`, `<meta property="og:url" ...>`, `<link rel="sitemap" ...>`, `robots.txt` + `Sitemap`, and `sitemap.xml` with **only** `https://hariombalang.dev/`. Reverted to default build afterward.
- Title, description, Open Graph, Twitter card, Person JSON-LD, favicon and Google site verification unchanged (Lighthouse SEO 100).

---

## 14. SPA Routing & Error Handling

Hash-based section navigation (`#about`, `#work`, `#tech`, `#contact`) + `BrowserRouter` with no browser routes. Cloudflare Pages automatically falls back to root `index.html` when no root `404.html` exists, so **no `_redirects` rule added** (avoids interfering with asset requests). Root, refresh, back/forward, resume/external links and missing asset behavior verified locally by 133/133 e2e tests.

---

## 15–16. Visual, Responsive & DPR Verification (newly executed)

`scripts/phase20-visual-verification.cjs` + `docs/Reports/phase20-evidence/visual-verification.json`:
- 8 profiles **PASS**: 320×568, 390×844, 768×1024, 844×390, 1024×768, 1366×768, 1920×1080, 2560×1440. Hero heading `"Hi, I'm Hariom"`, green typewriter `"Django Developer"`, navbar aligned, 0 real overflow, 0 runtime errors; 15 canvases ≤768px / 16 on desktop (OD-19 preserved).
- **Matched hero WebP vs original PNG** (1366×768, reduced-motion frozen, 3,147,264 channels): **mean absolute channel difference 0, max 1 → VISUALLY_EQUIVALENT**. Both original PNG and WebP retained. Owner visual acceptance remains pending.
- **DPR 1.25, 1.5, 2, 3 re-verified** after Phase 19P final changes (`docs/Reports/dpr-verification.json`): desktop 16 / mobile 15 canvases, buffers scale with existing `[1,1.5]`/`[1,2]` DPR caps, 0 runtime errors. One `overflow=true` flag at mobile DPR 3 was verified as the 18 px headless scrollbar artifact (`scrollWidth=innerWidth=390`).
- R01–R19 responsive e2e: **19/19 PASS**.

---

## 17. Heap Retention Release Assessment

Reused Phase 19P matched post-GC evidence (raw snapshots no longer accessible in temp): breakpoint crossings **17.09 → 27.65 MB (+11,080,280 B)** vs control **16.08 → 17.90 MB (+1,909,532 B)**; dominant growth `WebGLBuffer`, `WebGLUniformLocation`, `WebGLTexture` native wrappers with retaining paths via `Promise` → `PropertyArray` → WebGL wrapper chains. Source inspection of `Computers.jsx`, `useWebGLRecovery.js`, `useNearViewport.js` found no listener leak, pending async loader leak, or component-owned disposal defect. **No confirmed application-level ownership defect; no indiscriminate disposal applied; SUSPECTED_RETENTION retained; no leak-freedom claim.**

---

## 18. Performance Release Baseline (reused Phase 19P)

Desktop: Lighthouse Performance 68, FCP/LCP 779 ms, TBT 1036 ms, CLS 0.01. Mobile: Performance 40, FCP/LCP 5507 ms, TBT 1167 ms, CLS 0.01. Accessibility 100/95, Best Practices 100, SEO 100. OD-21 NO_DEMONSTRATED_REGRESSION. **Targets ≥90 Performance / ≤200 ms TBT remain unmet.** No runtime JS or dependencies added in Phase 20A–20D. Live deployment performance **NOT TESTED**.

---

## 19–20. CI, Tests, Lint, Build & Security Audit

- **Latest CI status (newly verified via public GitHub API):** run **#6 for `e56f7c0` = `success`** (`https://github.com/hariom710/hariombalang/actions/runs/51519727969`). No deployment job; `contents: read`; no secrets; no real emails.
- `npm run lint`: **PASS, 0 warnings**
- `npm run test:unit`: **44/44 PASS**
- `npm run build`: **PASS**
- `npx playwright test --workers=1 --retries=0`: **133/133 PASS** (177/177 total)
- `npm audit --audit-level=high`: **0 vulnerabilities**
- Public `/deployments` API: `[]` (no active GitHub deployment integration detected).

---

## 21. Animation & Asset Preservation

All 31 animation families A01–A31, 13 technology balls, interactive 3D computer, rotating Earth, animated stars, comet, seven typewriter roles, timeline, hover, tilt, animated borders, gradients, entrance/scroll effects, contact form state isolation, graphics recovery, OD-19 visibility policy, original assets (including `src/assets/herobg.png`), dark-only design and reduced-motion behavior **preserved**. No shared-renderer integration.

---

## 22. Owner Manual Acceptance Checklist

See `docs/PRODUCTION_DEPLOYMENT_GUIDE.md` §12 and the concise checklist below (owner-side, **NOT YET ACCEPTED**):
- [ ] Genuine Chrome browser zoom 80/90/100/110/125/150/200% (real browser zoom, not CSS zoom/transform)
- [ ] Physical desktop/laptop verification
- [ ] Physical mobile verification
- [ ] Live window resizing
- [ ] Hero WebP visual acceptance
- [ ] Comet visual acceptance
- [ ] All 13 technology balls, Earth rotation, 3D computer interaction, typewriter, navigation, resume download, contact form appearance, overall visual quality

---

## 23–25. Deployment Guide, Rollback, Blockers & Git

- **Deployment guide:** `docs/PRODUCTION_DEPLOYMENT_GUIDE.md`
- **Rollback:** Cloudflare Pages instant rollback to prior production deployment; Git revert without force push; configuration rollback (`public/_headers`, Compression Rule, unset `VITE_SITE_URL`); preserve DNS/MX records; post-rollback smoke tests. Not executed.
- **Remaining blockers:** domain registration pending; Cloudflare account/project/domain connection pending; EmailJS allowed-origin pending; live compression/caching/HTTPS/performance verification blocked until deployed; genuine browser zoom automation blocked (manual owner check); physical-device testing unavailable; comet visual acceptance pending; Lighthouse performance/TBT targets unmet locally.

```
Starting HEAD: e56f7c0c8a480ff4d9c057bb851414575dddac90
Final HEAD:    Phase 20A-20D release preparation commit (see git log -1)
origin/main:   synchronized
```
22 unrelated untracked artifacts preserved; no force push, no branch, no tag, no release, **no production deployment**, no Netlify recreation.

---

## 26–27. Final Classification: CONDITIONAL

All local release preparation (Phase 20A–20D) complete and verified: Cloudflare Pages Free compatibility confirmed against current official docs, `_headers`/Node pin/controlled SEO implemented, artifact inventory clean, visual/DPR/responsive/regression/security checks PASS. **External domain registration, DNS, Cloudflare deployment, EmailJS origin update, and live verification remain owner-dependent.** Stop after Phase 20A–20D and wait for explicit Phase 20E production deployment authorization.
