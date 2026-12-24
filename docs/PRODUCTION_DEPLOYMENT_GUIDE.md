# Production Deployment Guide — Hariom Balang Portfolio

**Status:** LOCAL PREPARATION ONLY — **NOT DEPLOYED**
**Planned official domain:** `https://hariombalang.dev/` — **PENDING REGISTRATION** (owner has selected the name but has not purchased it)
**Planned host:** Cloudflare Pages Free
**Previous Netlify site:** intentionally deleted by owner; **do not recreate**
**Branch:** `main`
**Build output:** `dist`

---

## 0. Owner Approval Gates

| Gate | Status | Required before proceeding |
|---|---|---|
| Domain registration at Name.com | **PENDING** | Owner purchases `hariombalang.dev` (first year free under student offer; future renewals are a separate owner expense) |
| Cloudflare account + Pages project | **PENDING** | Owner creates/authorizes account and connects repository |
| Automatic production deployment | **DISABLED / PENDING** | Owner explicitly decides whether to enable or use manual deploy |
| `VITE_SITE_URL` canonical activation | **INACTIVE** | Only after domain ownership + live Pages deployment confirmed |
| EmailJS allowed-origin update | **PENDING** | Owner updates EmailJS dashboard for `https://hariombalang.dev` |
| Phase 20E production deployment | **UNAUTHORIZED** | Explicit owner approval required |
| Domain purchase / DNS / nameserver changes | **UNAUTHORIZED** | Owner performs these personally |

No deployment command or external account modification is authorized in Phase 20A–20D.

---

## 1. Verified Hosting Eligibility — Cloudflare Pages Free

Official sources:
- Limits: https://developers.cloudflare.com/pages/platform/limits/
- Build configuration: https://developers.cloudflare.com/pages/configuration/build-configuration/
- Build image: https://developers.cloudflare.com/pages/configuration/build-image/
- Headers: https://developers.cloudflare.com/pages/configuration/headers/
- Serving Pages / caching / SPA fallback: https://developers.cloudflare.com/pages/configuration/serving-pages/
- Custom domains: https://developers.cloudflare.com/pages/configuration/custom-domains/
- Compression: https://developers.cloudflare.com/speed/optimization/content/compression/
- Compression Rules (Free): https://developers.cloudflare.com/rules/compression-rules/
- Default cached extensions: https://developers.cloudflare.com/cache/concepts/default-cache-behavior/

| Requirement | Free-tier limit (verified 2026-12-24) | Actual portfolio | Result |
|---|---|---|---|
| Commercial/personal portfolio eligibility | Free plan supports personal sites and custom domains | Personal portfolio | **ELIGIBLE** |
| Monthly builds | 500/month | ~1–5/month | **PASS** |
| Concurrent builds | 1 | 1 | **PASS** |
| Build timeout | 20 minutes | ~2 s local | **PASS** |
| Files per site | 20,000 | 92 | **PASS** |
| Max single asset | 25 MiB | 4.08 MiB (`desktop_pc/scene.bin`) | **PASS** |
| Custom domains per project | 100 | 1 apex + optional `www` | **PASS** |
| `_headers` rules | 100 | 9 | **PASS** |
| Node.js version | Any version via `.node-version` / `NODE_VERSION` | `22.21.1` pinned | **PASS** |
| HTTPS certificate | Automatic for connected custom domain | `hariombalang.dev` (`.dev` requires HTTPS) | **READY AFTER SETUP** |
| SPA routing | Automatic fallback to root `index.html` when no root `404.html` | Hash-based anchors + BrowserRouter, no browser routes | **NO `_redirects` NEEDED** |
| Compression | Zstd default on Free; Gzip/Brotli available via Compression Rules (10 rules on Free) | `model/gltf+json` NOT in default compressed MIME list | **ACTION NEEDED POST-DEPLOY** |

**Conclusion:** Cloudflare Pages Free can host the **complete existing portfolio without deleting, downgrading or repackaging any asset**. No paid tier required. No alternative host needed.

---

## 2. Verified Build Settings

Verified locally with Node `22.21.1`, npm `11.11.0`:

| Setting | Value |
|---|---|
| Framework preset | React (Vite) |
| Production branch | `main` |
| Root directory | repository root |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Dependency install | `npm ci` (lockfile-based; Cloudflare auto-installs via `package-lock.json`) |
| Node version | `.node-version` = `22.21.1` (also used by GitHub Actions CI) |
| Environment variables | None required for build; optional `VITE_SITE_URL` only after live deployment |

Reproducible local build:
```powershell
npm ci
npm run build
```

---

## 3. Prepared Hosting Configuration Files

| File | Purpose | Status |
|---|---|---|
| `public/_headers` | Verified CSP, security headers, immutable caching for hashed chunks | **PREPARED** (copied to `dist/_headers`) |
| `.node-version` | Pins Node `22.21.1` for Cloudflare Pages and CI | **PREPARED** |
| `public/robots.txt` | `User-agent: * / Allow: /` | **ACTIVE** |
| `.env.example` | Documents public EmailJS identifiers and optional `VITE_SITE_URL` | **PREPARED** |
| `vite.config.js` | Controlled SEO plugin (emits canonical/og:url/sitemap only when `VITE_SITE_URL` is set) | **PREPARED** |
| `public/_redirects` | **Not required** — Pages SPA fallback already serves root `index.html` | **INTENTIONALLY OMITTED** |
| `wrangler.toml` / Functions | **Not required** — static application | **INTENTIONALLY OMITTED** |

---

## 4. Compression and Caching

### 4.1 Compression

Cloudflare Free compresses default MIME types using Zstd. **`model/gltf+json` is not in Cloudflare's default compressed MIME list.** The actual deployed model URL is:
```
https://hariombalang.dev/desktop_pc/scene.gltf   (1,787,071 B raw; 140,743 B gzip)
```
After the domain is proxied through Cloudflare, create a **Compression Rule** (Free plan includes 10 rules):
- Expression: `http.request.uri.path.extension eq "gltf"`
- Algorithm: `br`, `gzip` (or `zstd` if client supports)
- Confirm origin/Pages response does not include `cache-control: no-transform` on `.gltf`.

Live verification commands (Phase 20F, **NOT YET EXECUTED**):
```powershell
curl.exe -I -H "Accept-Encoding: br,gzip" https://hariombalang.dev/
curl.exe -I -H "Accept-Encoding: br,gzip" https://hariombalang.dev/desktop_pc/scene.gltf
curl.exe -I -H "Accept-Encoding: br,gzip" https://hariombalang.dev/desktop_pc/scene.bin
curl.exe -I https://hariombalang.dev/assets/herobg.webp
```
Check `Content-Type`, `Content-Encoding`, `Content-Length`, `Vary`, `Cache-Control`, `CF-Cache-Status`, HTTP status. **Do not claim compression works until these return live results.**

### 4.2 Caching Policy (`public/_headers`)

- Cloudflare Pages default: `Cache-Control: public, max-age=0, must-revalidate` + `Etag`/`304` + Tiered Cache (per Serving Pages docs) — safe for unversioned models/textures/hero WebP.
- Content-hashed Vite chunks (`/assets/index-*.js`, `index-*.css`, `three-*.js`, `vendor-*.js`, `motion-*.js`, `rolldown-runtime-*.js`, `es-*.js`): `public, max-age=31536000, immutable`.
- HTML: platform-managed revalidation (no custom override) so new deployments never serve stale HTML pointing at obsolete hashes.
- No service worker, no caching of contact submissions.

---

## 5. Security Headers (`public/_headers`)

Values verified locally in Phase 04C (report-only and enforced modes against production `dist`):

| Header | Value |
|---|---|
| `Content-Security-Policy` | `default-src 'self'; script-src 'self' 'wasm-unsafe-eval'; style-src 'self' 'unsafe-inline'; style-src-elem 'self' 'unsafe-inline' https://fonts.googleapis.com; style-src-attr 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self' data: https://fonts.gstatic.com; connect-src 'self' https://api.emailjs.com; worker-src 'self' blob:; object-src 'none'; frame-src 'none'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'; manifest-src 'self'; media-src 'self'` |
| `X-Content-Type-Options` | `nosniff` |
| `Referrer-Policy` | `strict-origin-when-cross-origin` |
| `X-Frame-Options` | `DENY` |
| `Permissions-Policy` | `camera=(), microphone=(), geolocation=(), payment=(), usb=(), serial=(), bluetooth=()` |

**Not enabled:** HSTS / HSTS preload (no live HTTPS site yet; irreversible domain-wide settings require separate owner evaluation), COOP/COEP/CORP (cross-origin isolation could affect fonts/EmailJS). Do not add `onload` inline script handlers to `<link>` tags — they violate this CSP.

---

## 6. Contact Form (EmailJS) Production Checklist

Local implementation verified (`src/hooks/useContactForm.js`, `src/utils/contactValidation.js`, `src/components/ui/ContactForm.jsx`):
- Public identifiers only (`VITE_EMAILJS_*` or existing public fallback values) — **no private keys in repository or reports**.
- Deferred `import('@emailjs/browser')` only on valid submit.
- Input validation, in-flight duplicate-submit guard, loading state, `role="alert"` / `role="status"` notices, render isolation from Earth/Comet canvases.

Owner actions after domain goes live (do **not** perform now):
1. In EmailJS dashboard, add `https://hariombalang.dev` to allowed origins / authorized domains (include `https://www.hariombalang.dev` only if `www` is used as a live origin, not merely as a redirect).
2. Confirm service/template recipients and rate limits.
3. Test submission on the live domain once, then verify receipt.

Automated tests use mocks and **never send real emails**.

---

## 7. Domain Registration and Cloudflare Pages Setup (Future Owner Actions)

**Selected domain:** `hariombalang.dev` — **PENDING REGISTRATION** at Name.com. First year free under student offer; future renewal is a separate owner expense.

1. **Register** `hariombalang.dev` at Name.com. Optionally disable auto-renewal if desired.
2. **Create/access Cloudflare account** and add `hariombalang.dev` as a zone.
3. **Review existing DNS records** (especially any MX / email-related records) before making changes.
4. **Update nameservers** at Name.com to the exact nameservers Cloudflare generates for the zone. Do not guess nameserver values.
5. **Verify domain ownership / zone activation** in Cloudflare.
6. **Create Cloudflare Pages project** connected to `https://github.com/hariom710/hariombalang.git`:
   - Framework preset: React (Vite)
   - Production branch: `main`
   - Build command: `npm run build`
   - Build output: `dist`
   - Root: `/`
   - **Disable automatic production deployment until the owner explicitly authorizes it** (or use branch deployment controls / manual deployment).
7. **Connect apex domain** `hariombalang.dev` in Pages → Custom domains. Cloudflare creates the zone apex CNAME automatically after nameservers are active.
8. **Optional `www`**: add `www.hariombalang.dev` as an alias or Redirect Rule `301` → `https://hariombalang.dev/` (never host two canonical copies).
9. **Canonical hostname:** apex `https://hariombalang.dev/`.
10. **Verify HTTPS certificate issuance** (Cloudflare automatic) and HTTP→HTTPS behavior; `.dev` requires HTTPS.
11. **Check DNS propagation** and CAA records (allow Cloudflare certificate issuance if CAA exists).
12. **Preserve email-related DNS records** (MX/TXT/SPF/DKIM) throughout.

Do not invent Cloudflare nameservers, verification tokens, Pages project URLs, or DNS targets. Use only provider-generated values.

---

## 8. Canonical URL and SEO Activation (Controlled)

Before live deployment: **no canonical, no `og:url`, no `sitemap.xml`** is emitted (verified in default `dist/index.html`). `public/robots.txt` allows crawling and has no fake sitemap reference. No GitHub repository URL is used as canonical.

After domain ownership + live Pages production deployment are confirmed:
```powershell
$env:VITE_SITE_URL = 'https://hariombalang.dev/'
npm run build
```
This emits:
- `<link rel="canonical" href="https://hariombalang.dev/" />`
- `<meta property="og:url" content="https://hariombalang.dev/" />`
- `<link rel="sitemap" ... href="https://hariombalang.dev/sitemap.xml" />`
- `dist/robots.txt` with `Sitemap: https://hariombalang.dev/sitemap.xml`
- `dist/sitemap.xml` containing only `https://hariombalang.dev/` (no nonexistent routes)

Set `VITE_SITE_URL` in Cloudflare Pages project environment variables (build-time) only when authorized. Existing title, description, Open Graph, Twitter card, Person JSON-LD, favicon and Google site verification meta remain unchanged and verified (SEO Lighthouse 100).

---

## 9. Live Website Smoke Tests (Phase 20F, Not Yet Executed)

```powershell
curl.exe -I https://hariombalang.dev/
curl.exe -I https://hariombalang.dev/robots.txt
curl.exe -I https://hariombalang.dev/desktop_pc/scene.gltf
curl.exe -I https://hariombalang.dev/assets/herobg.webp
```
Browser checks: hero + typewriter, 3D computer (desktop), all 13 technology balls, Earth, stars, comet, all sections, navigation, resume link, contact form (mocked), no console errors, no horizontal overflow.

Live performance measurement commands (Phase 20F):
```powershell
npx --yes lighthouse https://hariombalang.dev/ --preset=desktop --output=json --output-path=lh-live-desktop.json
npx --yes lighthouse https://hariombalang.dev/ --preset=perf --output=json --output-path=lh-live-mobile.json
```

---

## 10. Rollback

Known stable commit: `e56f7c0` (Phase 19P). Final prepared release commit: see `docs/Reports/PHASE_20_RELEASE_PREPARATION_REPORT.md`.

1. **Cloudflare Pages rollback:** Dashboard → Workers & Pages → project → Deployments → select previous successful production deployment → **Rollback to this deployment** (instant; no rebuild). Deployment retention: 30 days or 100 most recent + current production.
2. **Git-based recovery:** no `git reset --hard`, no force push. Revert the offending commit with a new commit on `main` (`git revert <sha>`), or re-run `npm ci && npm run build` from a known-good commit in an isolated checkout and deploy manually if authorized.
3. **Configuration rollback:** remove/adjust `public/_headers` or Compression Rule; unset `VITE_SITE_URL` and rebuild to remove canonical/sitemap.
4. **Domain/DNS recovery:** do not change DNS away from Pages and back (can cause errors until reactivation). Use an Origin Rule or Redirect Rule instead. Keep Name.com nameserver/record snapshots before any change.
5. **Post-rollback smoke test:** root HTTP 200, all 3D assets 200, header checks, hero/typewriter/contact form visual check.

---

## 11. Free-Tier Limitations

- 500 builds/month; 1 concurrent build; 20-minute build timeout.
- 20,000 files; 25 MiB max individual asset.
- 100 custom domains; 100 `_headers` rules; 10 Compression Rules.
- 30-day deployment retention (100 most recent + current always kept).
- Pages-managed minimum TLS / cipher suites cannot be overridden through zone settings.
- Compression Rules require proxied DNS records.
- `model/gltf+json` requires an explicit Compression Rule to compress.

---

## 12. Owner Manual Acceptance Checklist (Pending)

- [ ] Genuine Chrome browser zoom at 80%, 90%, 100%, 110%, 125%, 150%, 200% (use Chrome's real zoom controls or `chrome.tabs.setZoom`, **not** CSS zoom or `transform: scale`)
- [ ] Physical desktop/laptop verification
- [ ] Physical mobile verification
- [ ] Live window resizing without refresh
- [ ] Hero WebP visual acceptance
- [ ] Comet visual acceptance
- [ ] All 13 technology balls (desktop and mobile)
- [ ] Rotating Earth
- [ ] Interactive 3D computer (desktop)
- [ ] Green typewriter and all seven roles
- [ ] Navigation and mobile menu
- [ ] Resume download
- [ ] Contact form appearance (mocked test only; no real email)
- [ ] Overall visual quality and dark-only presentation

## 13. Status Summary

| Area | Status |
|---|---|
| Local build and artifact verification | **COMPLETE** |
| `public/_headers`, `.node-version`, controlled SEO | **COMPLETE** |
| Cloudflare Pages Free eligibility | **VERIFIED** against official docs |
| Actual deployment | **NOT PERFORMED — UNAUTHORIZED** |
| Domain registration | **PENDING OWNER** |
| DNS / nameserver changes | **NOT PERFORMED — UNAUTHORIZED** |
| Live compression / cache / HTTPS verification | **NOT TESTED** (no live site) |
| Phase 20E deployment authorization | **PENDING OWNER** |
