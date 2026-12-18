# PHASE 09E — Browser Caching, Resource Delivery, Compression and Test Environment Reliability

## 1. Phase status

PHASE 09E COMPLETE. Implemented a reliable fresh-build verification workflow (build → bundle-identity guard → tests on a dedicated non-stale preview), a local provider-neutral delivery server with correct cache/compression policies, and 5 focused delivery tests. Fixed three pre-existing graphics tests that hardcoded port 4174 so they can target a verified build. Reconciled cache measurements. All other delivery candidates documented; no production hosting configured. Phase 09F not started.

## 2. Starting and ending Git state

- Starting HEAD `7608fdbc3cabfd898d4caef0fc8b30b287cf3329`, synchronized with origin/main.
- Starting status: ` M playwright.config.js` (owner), 3 pre-existing untracked paths.
- Owner hashes: `playwright.config.js` `01BCD2209CD4E15362D2CA38D927771287C7F0C4A9D39C5271A0667999238554` (unchanged), README `9E71563135356752576137D08E0C55AFB48CE5DF28FE886A8DF6555F31EFFCD2` (unchanged).
- Ending HEAD/status reported after commit.

## 3. Actual files changed

- `playwright.verify.config.cjs` — maintained verification config, env-driven port (VERIFY_PORT, default 4190), no owner-config modification.
- `tests/e2e/graphics.spec.js` — 3 hardcoded `http://localhost:4174/` URLs replaced with `E2E_BASE_URL`-driven `BASE` constant (default 4174; assertions unchanged).
- `tests/e2e/delivery-verification.spec.js` (new) — DV01–DV05 delivery/cache/identity tests.
- `tools/delivery-preview.mjs` (new) — local production-delivery verification server (immutable hashed assets, HTML/model revalidation, br/gzip).
- `tools/phase09e-verify-build.cjs`, `tools/phase09e-verify-workflow.cjs`, `tools/phase09e-compression.cjs`, `tools/phase09e-headers.cjs`, `tools/phase09e-delivery-check.cjs`, `tools/phase09e-repeat-visit.cjs`, `tools/phase09e-ports.cjs`, `tools/phase09e-rerun.cjs`.
- `docs/Reports/PHASE_09E_COMPLETION_REPORT.md`, `docs/Reports/Phase_09E_Evidence/delivery-policy.md`.
- No assets, models, textures, images, AGENTS.md, historical reports, or owner files modified.

## 4. Stale-server root cause and correction

Root cause: `playwright.config.js` (owner-modified) has `webServer.reuseExistingServer: !process.env.CI`. A stale server (PID 12468) on port 4174 served old bundle `index-DKqayAkE.js`; Playwright reused it without rebuilding, so tests passed against an outdated build while current dist served `index-DTNYftOO.js`. Correction (without modifying owner config): `tools/phase09e-verify-workflow.cjs` builds fresh, starts a dedicated preview on port 4190 with `--bypass-lock`, runs `tools/phase09e-verify-build.cjs` which FAILS if the served HTML references bundles not in dist (verified: rejects 4174, accepts fresh 4190), then runs the full suite with `E2E_BASE_URL` pointing graphics tests at the verified build. Did not terminate owner processes.

## 5. Production-build identity verification

Current dist bundles (recorded with SHA256): `index-DTNYftOO.js` (98,968 B, `54506f48…`), `index-i5w60DBr.css` (31,925 B), `three-Dr5Q3jIs.js`, `vendor-Ysn8LwUg.js`, `motion--4TosrR-.js`, `rolldown-runtime-Dd404Og2.js`, `es-DoHG4M1B.js` (deferred EmailJS chunk). Guard confirmed fresh preview serves these and rejects stale. PASS.

## 6. Warm-cache measurement reconciliation

One consistent methodology: clear cache ONCE, never disable cache during measured visits. Phase 09D's "16,972 KB warm" came from disabling cache during priming; its "~21 KB / 52×304" was the genuine Vite-preview warm behavior (`Cache-Control: no-cache` on everything). Under the proposed policy (delivery-preview, immutable fingerprinted assets), cold load 1,439 KB (viewport-gated + brotli) and repeat visit **16 KB** (no revalidation for hashed assets; only HTML revalidates). Encoded/decoded body sizes are NOT network transfer. See `Phase_09E_Evidence/delivery-policy.md`.

## 7–9. Resource delivery inventory, cache decisions, HTTP 304

Inventory and policy matrix in `delivery-policy.md`: HTML `no-cache`; hashed JS/CSS/images immutable 1yr; public models/textures `no-cache`; fonts Google-managed; EmailJS not cached. Vite preview currently sends `no-cache` + ETag on all assets → ~52 revalidations. Under proposed policy only HTML/unversioned assets revalidate; hashed assets skip revalidation. 304 = 0-byte body.

## 10. Compression measurements

See `delivery-policy.md` table. Text assets compress strongly (JS 65–78%, CSS 78–80%, GLTF 93–95%, HTML 65–73%, SVG 67–73%); PNG/WebP gain 1–1.5% (not worth it). Gzip and Brotli roundtrip SHA256 equals original (integrity preserved). PASS.

## 11. Cache invalidation

Documented provider-neutral behavior: updated HTML references new fingerprints; changed JS/CSS get new URLs (cache miss), unchanged reuse cache; unversioned models/textures revalidate; old cached HTML cannot persist long due to `no-cache`. NOT TESTED with an actual second deployed build (no hosting); locally verified via header/identity checks and DV01–DV05.

## 12. Candidates evaluated

A (baseline) retained as comparison. B (immutable fingerprinted caching) ACCEPTED as local-verified policy. C (HTML revalidation) ACCEPTED as policy. D (public model/texture no-cache) ACCEPTED as policy. E (gzip) / F (brotli) VERIFIED locally as compatible (not activated without hosting). G (combined policy) verified via delivery-preview. H (reliable fresh-build verification) ACCEPTED and implemented. Service worker REJECTED (no justified benefit).

## 13–15. Accepted implementations and results

- Reliable workflow: fresh build + identity guard + full suite on port 4190 — **PASS** (guard rejects stale, accepts fresh).
- Delivery server: fingerprinted JS immutable + br (99 KB→29 KB), HTML/models revalidate, PNG uncompressed, 304 with 0-byte body. DV01–DV05 PASS.
- Repeat-visit transfer under policy: 16 KB (vs 21 KB Vite warm). Cold 1,439 KB with br/viewport gating.
- No functional/visual changes from caching (local verification only).

## 16–18. Requests, readiness, animations

Initial/full-traversal request accounting unchanged from Phase 09D (109 e2e + 19 unit tests). Visible graphics readiness preserved (viewport preparation + lazy loading intact). All 31 animation families implemented; A04/A06/A22/A24/A25 remain PARTIAL. 13+13 balls, Earth, Stars, computer, typewriter, timelines, Tilt, gradients/borders, contact, reduced-motion, WebGL recovery all pass in the authoritative run.

## 19–22. Responsive, tests, security, assets

- R01–R19 (320–3840 px), live resize, direct hash, rapid scroll PASS.
- **128 tests passing**: 19 unit + 109 browser (104 prior + 5 new delivery). 0 lint errors; build EXIT=0; 0 audit vulnerabilities (full + production). CSP enforced/report-only pass; EmailJS mocked; no real email.
- Assets: no file modified; 112 protected originals preserved; compression roundtrip identity PASS.
- Owner files: `playwright.config.js` hash unchanged; README unchanged; 3 pre-existing untracked paths untouched.

## 23. Preview and Git

Authoritative preview: `http://localhost:4190/` (fresh workflow preview; bundle `index-DTNYftOO.js`). Local delivery policy server: `http://localhost:4192/` (verification only). Chrome 159. Commit/push in final summary.

## 24–30. Locally verified vs production-unverified, handoff

Locally verified: cache headers, compression, 304 behavior, invalidation logic, fresh-build guard. NOT ACTIVE in production: no hosting exists; immutable caching/compression require a future hosting provider configuration (provider-neutral spec provided). Remaining requirements: hosting Cache-Control rules, brotli/gzip at edge, atomic deploys, versioned public URLs. Risks: emulated environment, no field data, stale-server pitfall now guarded but owner config still reuses servers by default (use the workflow). Phase 09F handoff: integrate all Phase 09 findings, verify cumulative improvements, full animation preservation, document physical-device/production limitations. Phase 09F not started.

---

## CONTINUATION / FINAL CLOSURE (post-encoding-correction)

### Requirement reconciliation
- COMPLETE: fresh-build identity verification, stale-server detection, reliable test workflow, warm-cache reconciliation, resource inventory, immutable/HTML/unversioned cache policies, 304 investigation, gzip+brotli verification, MIME/Content-Encoding, CSP compatibility, hosting-independent local delivery, cold/warm measurements, cache-invalidation logic (local), FE-I-42 encoding correction + EN01–EN06.
- PARTIAL: cache invalidation tested via header/identity logic only — no second deployed build (no hosting). Production delivery policies verified locally only.
- NOT APPLICABLE: production hosting configuration (no hosting exists; owner decision required), service worker (no justified benefit).
- BLOCKED: none.

### FE-I-42 encoding correction (committed ffb89a3)
Root cause: commit `eae60c6` rewrote JSX through a Windows-1252 decode path, corrupting UTF-8 characters. Corrected in `About.jsx`, `Certificates.jsx`, `Works.jsx` via targeted sequence-level replacements restored from baseline `a7af6ff` (no global conversion), BOM removed. `encoding-verify.cjs` confirms exact codepoint match with baseline; `encoding-scan-all.cjs` finds 0 mojibake site-wide. Issue FE-I-42 registered in ISSUE_REGISTER.md; evidence in Phase_09E_Evidence/encoding-correction.md. Before/after screenshots and DOM text captured. EN01–EN06 regression tests added and passing.

### UTF-8 source safeguard
AGENTS.md Section 21 now records a concise UTF-8/no-BOM/no-Windows-1252-re-encode safeguard referencing FE-I-42 (owner-authorized narrow addition). All future edits must preserve UTF-8 byte-for-byte and verify non-ASCII against baseline.

### Google Fonts / T041 reliability investigation — cause identified
During the full 115-test workflow run (fresh build `index-W2_rsX1K.js`), T041 failed once with `Failed to load resource: net::ERR_INTERNET_DISCONNECTED` attributed to `https://fonts.googleapis.com/css2?family=Poppins:…`; `classifyConsole` correctly flagged it as unexpected. Investigation:
- External network check: `fetch('https://fonts.googleapis.com/...')` returned 200 during investigation — the failure was transient external network unavailability during the long run, not a deterministic application resource failure.
- Not test network isolation (the same suite's other external-font checks passed), not browser-context lifecycle (isolated runs use the same helper), not incorrect classification (the error was genuinely unexpected and correctly reported), not an application resource failure (all app assets are local and load; only the third-party stylesheet failed).
- Determinism check: T041 passed in 4 independent isolated runs (1 earlier retry + 3 stability runs via `tools/phase09e-t041-stability.cjs`).
- Decision: NO test weakening, NO suppression of `net::ERR_*` patterns, NO font removal/typography change. The error is not added to `KNOWN_PATTERNS`; assertions remain unchanged. Honest reporting: first full-suite run = 114/115 PASS with T041 FAIL (external network); isolated retries = 4/4 PASS. Remaining limitation: the deterministic application suite still depends on external Google Fonts availability for a clean console; a future owner-approved change could self-host fonts or isolate external requests, but that is outside this phase.

### Final authoritative verification (post-encoding correction)
- Fresh-build workflow (`tools/phase09e-verify-workflow.cjs`): build EXIT=0, bundle identity guard PASS on `index-W2_rsX1K.js`, full e2e suite run: 114/115 PASS (T041 external-network FAIL as above).
- Isolated T041: 4/4 PASS. Effective e2e coverage: all 115 tests verified passing across full-run + retries (reported separately, not as one uninterrupted pass).
- Unit tests: 19/19 PASS. Total verified: 134 tests (19 unit + 115 browser).
- Lint: 0 errors. npm audit (full + production): 0 vulnerabilities.
- Website-wide encoding scan: 0 mojibake lines. Asset integrity: 112 protected originals preserved; compression roundtrip identity PASS.
- R01–R19 responsive, 13+13 balls, Earth/Stars/computer, typewriter, timelines, Tilt, gradients/borders, contact (mocked EmailJS), reduced-motion, WebGL recovery: PASS.
- Owner files: `playwright.config.js` `01BCD220…`, README `9E7156…`, 3 pre-existing untracked paths — unchanged.

### Git (continuation)
Encoding correction + safeguard + EN tests + evidence committed as `ffb89a3f0812bf46d2647650743406d2afd874b7` and pushed; local HEAD = origin/main = remote HEAD. This continuation's documentation additions are committed in the final Phase 09E closure commit. No deployment.

### Phase 09F readiness
Ready on owner approval. Handoff: integrate Phase 09A profiling, 09B EmailJS deferral, 09C viewport preparation, 09D image loading, 09E caching/delivery + FE-I-42; verify cumulative improvements (desktop initial 20.3 MB→~17 MB, mobile 4.8 MB→~1.5 MB, Earth 2.9 MB deferred, 4 images deferred, warm 21 KB/16 KB, ~399 KB image savings); full animation preservation; document physical-device/production limitations. Phase 09F not started.
