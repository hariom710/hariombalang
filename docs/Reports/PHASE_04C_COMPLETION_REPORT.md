# Phase 04C Completion Report — Browser Security, CSP and External-Link Isolation

**Version:** 1.0
**Date:** 2026-12-16
**Baseline commit:** `9f0b94f15221293edb0e59f838d5e59cc8c82fa6`
**Result:** **COMPLETE WITH LIMITATIONS.** A least-privilege CSP and security headers were verified against the production build locally. Production hosting integration remains unavailable.

---

## 1. Phase completion status

PASS for baseline documentation, resource inventory, CSP design, report-only/enforced verification, opener isolation, header and framing tests, contact compatibility, full regression, build and lint. Hosting deployment and production header activation are out of scope and unverified.

## 2. Starting and ending repository state

Starting: `main` / `9f0b94f`, remote same, clean tree, 105 tests, lint 136, build PASS. Ending: new local commits, remote synchronized after push, clean tree.

## 3. Created and modified files

Created: `tools/security-preview.mjs`, `tests/e2e/browser-security.spec.js`, this report and 6 evidence files. Modified: `Works.jsx`, `Certificates.jsx` (opener isolation), Security, Deployment, Architecture, Issue, Test-case, Testing, Roadmap and Progress documents.

## 4. Browser security baseline

No existing CSP, meta CSP or security headers. JSON-LD data block is not executable. React/Framer inline style attributes are required. External origins are fonts.googleapis.com, fonts.gstatic.com and api.emailjs.com. Vite dev-server behavior is not treated as production security.

## 5. Confirmed browser security defects

Three programmatic `window.open(..., "_blank")` calls lacked opener isolation; fixed with `noopener,noreferrer`. No CSP or response-header policy existed; a hosting-independent specification and local enforcement were added. No unsafe DOM APIs or dynamic script generation were found.

## 6. Complete resource-origin inventory

Recorded in `resource-origin-inventory.json`: self-hosted modules/CSS/images/models, Google Fonts origins, Blob worker for the Three.js decoder, EmailJS endpoint, and inline style attributes. Every exception is documented; no wildcard or broad `https:` allowance was used.

## 7. Final proposed CSP

`default-src 'self'; script-src 'self' 'wasm-unsafe-eval'; style-src 'self' 'unsafe-inline'; style-src-elem 'self' 'unsafe-inline' https://fonts.googleapis.com; style-src-attr 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self' data: https://fonts.gstatic.com; connect-src 'self' https://api.emailjs.com; worker-src 'self' blob:; object-src 'none'; frame-src 'none'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'; manifest-src 'self'; media-src 'self'`.

## 8. CSP exception rationale

`wasm-unsafe-eval` is required by a Three.js WASM decoder worker (confirmed by a report-only `wasm-eval` violation from the three chunk); no `unsafe-eval` was granted. Style `unsafe-inline` is required for React/Framer runtime transforms that preserve protected animations. `data:`/`blob:` image allowances cover canvas-generated textures and the decoder worker. Google Fonts origins are explicit and trusted.

## 9. Report-only verification

Initial report-only run found exactly one violation (`wasm-eval` from `three-*.js`). After the narrow exception, report-only produced **0 violations**, all 16 canvases, 13 balls and 37 running CSS animations loaded, with no failed requests.

## 10. Enforced CSP verification

Enforced policy produced **0 violations before test injections**, 16 canvases, 13 technology balls, 36 running CSS animations and 27 loaded fonts. Earth, balls, timeline and typewriter showed changing rendered frames/positions.

## 11. Prohibited-resource blocking results

A harmless injected inline script did not execute (`window.__evil` undefined, `script-src-elem` violation). A harmless external image request to `example.invalid` was blocked (`img-src` violation). No external reporting service was used.

## 12. External-link isolation results

All `target="_blank"` anchors carry `noopener noreferrer`. A stubbed `window.open` confirmed three programmatic project/certificate opens now pass `"noopener,noreferrer"` as the third argument. Destinations, target behavior, icons and accessible names are unchanged.

## 13. Programmatic navigation results

No dynamic untrusted URL construction or `javascript:` navigation was found. Stubbed navigation captured the intended static URLs only.

## 14. Referrer Policy results

`Referrer-Policy: strict-origin-when-cross-origin` is present in local responses and does not conflict with per-link `noreferrer`.

## 15. Clickjacking protection results

`X-Frame-Options: DENY` and CSP `frame-ancestors 'none'` are present. A local iframe harness could not frame the application. `frame-ancestors` is enforced only through the HTTP header, not a meta policy.

## 16. MIME-sniffing protection results

`X-Content-Type-Options: nosniff` is present; JS, CSS, SVG and GLTF responses carry correct MIME types from the local server. No original asset was altered.

## 17. Permissions Policy results

Camera, microphone, geolocation, payment, USB, serial and Bluetooth are disabled. Feature-policy API confirmed camera and geolocation are unavailable. No graphics or accessibility capability was restricted.

## 18. Cross-origin policy decisions

COOP, COEP and CORP were deferred: no verified hosting topology, and strict isolation could affect fonts, EmailJS or external links. Programmatic `noopener` already addresses the relevant opener risk.

## 19. HTTPS and HSTS requirements

No production URL or HTTPS deployment exists. HSTS/preload must not be enabled until a verified domain and redirect behavior are established. Local HTTP testing is not production HTTPS verification.

## 20. Contact-form compatibility

With enforced CSP, the mocked EmailJS request completed and the success notice appeared (`connect-src` includes only `https://api.emailjs.com`). Phase 04B validation, in-flight guard and error handling remain intact.

## 21. Earth, technology-ball and timeline animation verification

Under enforced CSP, Earth produced 4 distinct rendered frames without input, sampled balls produced 3 distinct frames, and the timeline pseudo-element produced 4 distinct positions. Typewriter produced 3 distinct text samples. These are runtime measurements, not source declarations.

## 22. Other animation and graphics preservation

All 31 families remain in the complete suite; Stars, computer, hover/tilt, entrance, reduced-motion and live-preference tests pass. A04, A06, A22, A24 and A25 remain PARTIAL. No animation code was changed except opener isolation in interaction handlers.

## 23. Responsive and accessibility preservation

R01–R19 and live-resize tests pass; no new overflow, context loss or missing canvases. Accessibility, landmark, link-name, contrast and reduced-motion tests pass. Native zoom/physical-device verification not performed.

## 24. Complete automated test counts

**113 unique tests (19 unit/component + 94 browser) — 113 normal PASS, 0 expected failures, 0 unexpected failures, 0 skipped.**

## 25. Expected and unexpected failures

None. No expected-failure annotation introduced.

## 26. Build and lint

Production build PASS (~14.5 s, unchanged chunk warning). Lint unchanged at baseline: 136 problems (109 errors, 27 warnings); one transient `process` no-undef in the new test was fixed with a global declaration, no unrelated cleanup.

## 27. Dependency and asset preservation

No dependency changed; lockfile unchanged; original assets unchanged; no package installed for headers or CSP.

## 28. Performance observations

No extra runtime scripts, duplicate handlers or external CSP reporting requests. Animation regressions pass. No full Phase 02D benchmark repeated.

## 29. Updated registers and evidence paths

Security, Deployment, Architecture, Issue, Test-case, Testing, Roadmap and Progress documents updated. Evidence: `docs/Reports/Phase_04C_Evidence/` (baseline, resource inventory, policy verification, header specification, regression log).

## 30. Final verification and commit

Commit: `273a07cf2ca2c8fdf4f884d8f4129d400bddb822` — `fix: harden browser security policies and external navigation`. A follow-up documentation commit records final verification. Remote `main` before push was `9f0b94f15221293edb0e59f838d5e59cc8c82fa6`; fast-forward push succeeded (`9f0b94f..273a07c main -> main`). No deployment or hosting change occurred.

## 31. Remaining security limitations

Production hosting headers are not active or verified. Provider-side EmailJS settings remain owner actions. Report-only/enforced checks are local Chromium only. CSP alone does not eliminate all browser risks.

## 32. Future hosting requirements

Apply the security-header specification at the future host, verify HTTPS, re-run report-only then enforced CSP, confirm fonts/models/EmailJS/animations, and only then consider COOP/CORP and HSTS. Do not recreate the deleted Netlify site without owner approval.

## 33. Phase 04D readiness

**READY** for final supply-chain security verification and closure, pending owner authorization. No Phase 04D work performed.

**Skipped:** dependency work, Phase 04B repetition, external account changes, COOP/COEP/CORP activation, HSTS, hosting changes, deployment.
