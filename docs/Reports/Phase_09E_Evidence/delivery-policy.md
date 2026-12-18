# Phase 09E Provider-Neutral Delivery Specification (LOCAL VERIFICATION ONLY)

No production hosting exists; the former Netlify site was intentionally deleted. This is a
provider-neutral specification verified locally with `tools/delivery-preview.mjs`. It is NOT
an active deployment and makes NO hosting/DNS changes.

## Resource classification and cache policy

| Class | URL pattern | Fingerprinted | Cache-Control | Compression |
|---|---|---|---|---|
| HTML entry | `/` | no | `no-cache` (revalidate) | br/gzip eligible |
| Hashed JS/CSS | `/assets/*-<hash>.js|.css` | yes | `public, max-age=31536000, immutable` | br/gzip |
| Imported images | `/assets/*-<hash>.png|webp|svg` | yes | `public, max-age=31536000, immutable` | PNG/WebP not compressed; SVG br/gzip |
| Public models | `/desktop_pc/scene.gltf`, `scene.bin` | no | `no-cache` (revalidate) | GLTF JSON br/gzip (93-95%); BIN not compressed |
| Public textures | `/desktop_pc/textures/*`, `/planet/textures/*` | no | `no-cache` (revalidate) | PNG/JPEG not compressed |
| Fonts | third-party fonts.gstatic.com | yes (Google) | Google immutable cache (1yr) | WOFF2 already compressed |
| EmailJS | api.emailjs.com | n/a | not cached (contact submissions) | n/a |

## Measured compression (tools/phase09e-compression.cjs, Node zlib level 9 / br quality 11)

| Resource | raw | gzip | brotli | roundtrip identity |
|---|---|---|---|---|
| index.html | 4.3 KB | 1.5 KB (-65.3%) | 1.2 KB (-73.0%) | PASS |
| index JS | 96.6 KB | 33.8 KB (-65.0%) | 28.7 KB (-70.3%) | PASS |
| three JS | 954 KB | 254 KB (-73.4%) | 209 KB (-78.1%) | PASS |
| CSS | 31.2 KB | 7.0 KB (-77.7%) | 6.1 KB (-80.4%) | PASS |
| hero PNG | 908.7 KB | 897.8 KB (-1.2%) | 894.9 KB (-1.5%) | PASS (not worth compressing) |
| logo SVG | 175.8 KB | 57.1 KB (-67.5%) | 48.2 KB (-72.6%) | PASS |
| scene.gltf | 1745 KB | 126.7 KB (-92.7%) | 87.8 KB (-95.0%) | PASS |

Decompressed SHA256 equals original for every asset — HTTP transport compression does not
change decoded content (asset integrity preserved).

## Cache measurement reconciliation

Two prior figures are reconciled with one consistent methodology:
- Phase 09D warm diagnostic ~21 KB with 52 HTTP 304 revalidations: Vite preview sets
  `Cache-Control: no-cache` on ALL resources (including fingerprinted), forcing revalidation.
- Phase 09D warm benchmark 16,972 KB: its warm prime had cache DISABLED (`setCacheDisabled(true)`),
  so no resource was cached and the reload transferred full bodies.
- Correct methodology: clear cache ONCE, never disable cache during measured visits.
- Under Vite preview (no-cache everywhere): cold 17,371 KB, warm 16,972 KB first warm (prime
  effects), then ~21 KB once genuinely warm (revalidations).
- Under the proposed policy (delivery-preview, immutable hashed assets): cold 1,439 KB
  (viewport-gated + brotli), repeat visit **16 KB** — fingerprinted assets served from cache
  with NO revalidation; only HTML revalidates.

## HTTP 304 findings

Vite preview returns `no-cache` + weak ETag for every asset, producing ~52 revalidations on
warm visit. Under the proposed policy, only HTML and unversioned public models/textures
revalidate; fingerprinted assets are immutable and skip revalidation entirely. 304 responses
transfer headers only (0-byte bodies) — not full assets.

## Cache invalidation (provider-neutral requirement)

- Updated HTML (no-cache) is fetched/revalidated on each visit and references new fingerprinted
  bundle filenames.
- Changed JS/CSS get new content hashes → new URLs → cache miss → correct new code.
- Unchanged bundles keep the same URL → served from cache.
- Unversioned public models/textures must revalidate; a future hosting provider may add a
  versioned directory or content-addressed URL scheme, retaining originals.
- Old cached HTML must not be pinned for long; `no-cache` prevents stale HTML from surviving a
  deployment. If old HTML references removed chunks, those requests 404 — mitigated by short
  HTML caching and atomic deploys (future hosting responsibility).

## Security compatibility

- CSP unchanged: `script-src 'self' 'wasm-unsafe-eval'`, `style-src`, `font-src`, `connect-src`
  with api.emailjs.com. `delivery-preview` sends `X-Content-Type-Options: nosniff` and
  `Referrer-Policy: strict-origin-when-cross-origin`. Correct MIME types for JS modules.
- Contact submissions are never cached; EmailJS remains submit-time dynamic import.
- No unsafe CSP relaxation; no third-party services added.

## Service worker assessment

Not introduced. Normal HTTP caching is sufficient for repeat-visit savings; a service worker
would add stale-content risk, update lifecycle complexity, graphics resource ownership concerns,
and no justified benefit for this portfolio. Any PWA/offline feature remains a separate proposal.
