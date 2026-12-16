# Future production security-header specification (not deployed)

All values were tested locally against the production `dist` build using `tools/security-preview.mjs`.

| Header | Proposed value | Purpose | Compatibility / status |
|---|---|---|---|
| Content-Security-Policy | `default-src 'self'; script-src 'self' 'wasm-unsafe-eval'; style-src 'self' 'unsafe-inline'; style-src-elem 'self' 'unsafe-inline' https://fonts.googleapis.com; style-src-attr 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self' data: https://fonts.gstatic.com; connect-src 'self' https://api.emailjs.com; worker-src 'self' blob:; object-src 'none'; frame-src 'none'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'; manifest-src 'self'; media-src 'self'` | Least-privilege resource policy | VERIFIED locally in report-only and enforced modes; no unsafe-inline/eval script permission. `wasm-unsafe-eval` and style `unsafe-inline` are documented, necessary exceptions. |
| Content-Security-Policy-Report-Only | same policy | Safe pre-deployment validation | VERIFIED locally; no external reporting endpoint. |
| X-Content-Type-Options | `nosniff` | MIME sniffing protection | VERIFIED locally, correct MIME types for js/css/svg/gltf. |
| Referrer-Policy | `strict-origin-when-cross-origin` | Referrer privacy | VERIFIED as response header; no per-link noreferrer conflict. |
| X-Frame-Options | `DENY` | Clickjacking compatibility fallback | VERIFIED locally with iframe harness. |
| Permissions-Policy | `camera=(), microphone=(), geolocation=(), payment=(), usb=(), serial=(), bluetooth=()` | Disable unused sensitive features | VERIFIED via featurePolicy API; camera/geolocation false. |
| Cross-Origin-Opener-Policy | deferred | Opener isolation | Not enabled: cross-origin isolation could affect external links/EmailJS; `noopener` already applied. Hosting-level test required. |
| Cross-Origin-Embedder-Policy | deferred | Cross-origin isolation | Not enabled: would require CORP headers on fonts/EmailJS and could break resources. |
| Cross-Origin-Resource-Policy | deferred | Resource isolation | Requires verified hosting topology. |
| Strict-Transport-Security | future only | HTTPS enforcement | No production URL/HTTPS established; do not enable or preload. |

Hosting integration is required before deployment. Local enforcement is not proof that production headers are active.
