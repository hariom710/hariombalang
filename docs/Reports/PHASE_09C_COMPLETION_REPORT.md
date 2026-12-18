# PHASE 09C — Viewport-Aware Resource Preparation and WebGL Initialization Optimization

## 1. Phase status

PHASE 09C COMPLETE. Viewport-aware preparation accepted and integrated: the Earth model/textures and all 13 technology-ball texture/geometry/shader work are now deferred until their sections approach, while all 16 canvases (13 balls) and 16/15 WebGL contexts remain mounted at startup. Measurable benefits: ~2.95 MB less initial transfer, 5 fewer initial requests, and substantially reduced main-thread blocking. Full regression passing. No production deployment. Phase 09D not started.

## 2. Starting and ending Git state

- Starting HEAD: `7f55d060b5a99913e25199a31a2b7a1f49ade712`, synchronized with origin/main.
- Starting status: ` M playwright.config.js` (owner), 3 pre-existing untracked paths.
- Owner hash check: `playwright.config.js` SHA256 `01BCD2209CD4E15362D2CA38D927771287C7F0C4A9D39C5271A0667999238554` (unchanged); README SHA256 `9E71563135356752576137D08E0C55AFB48CE5DF28FE886A8DF6555F31EFFCD2` (unchanged, committed in f0432fe).
- Ending HEAD: reported after commit. Ending status: owner files + pre-existing untracked preserved.

## 3. Actual files changed

- `src/utils/useNearViewport.js` (new) — reusable IntersectionObserver-based preparation hook.
- `src/components/canvas/Earth.jsx` — Canvas stays mounted; `<Earth>` + `<Preload>` gated on near-viewport.
- `src/components/canvas/Ball.jsx` — Canvas stays mounted; `<Ball>` + `<DemandLoopKick>` + `<Preload>` gated on near-viewport.
- `docs/Reports/PHASE_09C_COMPLETION_REPORT.md`, `docs/Reports/Phase_09C_Evidence/*`, `tools/phase09c-*.cjs`.
- No assets, config, dependencies, AGENTS.md, historical reports, or owner files modified.

## 4. Resource loading root causes

Phase 09A's "57 premature requests / 18.4 MB" was re-verified and reclassified (`Phase_09C_Evidence/resource-ownership.md`):
- 53 `desktop_pc/*` requests / 15.4 MB: the **visible hero computer** model + textures — NOT offscreen, must stay (owner: preserve visible hero graphics).
- 4 `planet/*` requests / 2.947 MB: the **Earth** model (`scene.gltf` 10 KB, `scene.bin` 1,611 KB) + 2 textures (1,326 KB), loaded at ~1,571–1,811 ms — genuinely below-fold (contact section).
- 13 technology decals: inline data URLs (66 KB, no network); cost is WebGL texture rasterization + geometry/shader init, triggered at mount.
- Root cause: `App.jsx` statically mounts every section; `useGLTF`/`useTexture` execute at mount regardless of visibility.

## 5. Candidates evaluated

- **A — Baseline (Phase 09B):** all scenes initialize at startup.
- **B — Viewport-aware Earth preparation:** ACCEPTED.
- **C — Viewport-aware technology-ball preparation:** ACCEPTED.
- **D — Coordinated offscreen WebGL initialization (staggering):** Rejected — visible canvases must retain startup behavior; no shared renderer; staggering 13 demanded-frame canvases risks visible missing content; no defensible independent benefit over C.
- **E — Combined (B+C):** ACCEPTED (the integrated implementation).
- Canvas-element gating: Rejected — 4 existing tests (`smoke.spec.js:15`, `graphics.spec.js:168`, `animations.spec.js:104`, `browser-security.spec.js:65`) require 16 canvases/13 balls at initial load with no scroll; owner forbids weakening tests. Gating only the inner scene preserves the invariant.

## 6–7. Accepted implementation

`useNearViewport({ rootMargin:'700px', hashId })` — IntersectionObserver, latches ready=true permanently (never unmounts an initialized scene), handles direct hash navigation (`hashId` + `hashchange`), cleans up observer/listener, no artificial delays. Applied to Earth (`hashId:'contact'`) and each Ball (`hashId:'tech'`). `<Canvas>` and OrbitControls stay mounted from startup; only `useGLTF`/`useTexture` scene components gate.

## 8–10. Before/after initial requests and transferred bytes

Corrected methodology (`tools/phase09c-measure.cjs`, 3 runs, medians, real warm cache, TBT from FCP-to-load window blocking portions, 304s tracked, transfer/encoded/decoded separated). Baseline vs candidate:

| Config | Requests | Total transfer | Planet reqs | Planet bytes | TBT (custom windowed) | Total long-task |
|---|---|---|---|---|---|---|
| desktop cold | 76 → **71** | 20,323 → **17,371 KB** | 4 → **0** | 2,947 → **0 KB** | 771 → **510 ms** | 1,162 → **709 ms** |
| desktop warm | 76 → **71** | 20,323 → **17,371 KB** | 4 → **0** | 2,947 → **0 KB** | 747 → **352 ms** | 997 → **502 ms** |
| mobile cold | 21 → **16** | 4,816 → **1,865 KB** | 4 → **0** | 2,947 → **0 KB** | 322 → **114 ms** | 620 → **306 ms** |
| mobile warm | 21 → **16** | 4,816 → **1,865 KB** | 4 → **0** | 2,947 → **0 KB** | 337 → **148 ms** | 495 → **198 ms** |
| throttled desktop cold | 19 → **17** | 1,021 → 1,006 KB | 4 → **0** | — | 642 → **591 ms** | 2,312 → **1,873 ms** |
| throttled mobile cold | 17 → **16** | 971 → 971 KB | 4 → **0** | — | 738 → **562 ms** | 2,437 → **1,876 ms** |

Initial-load network saving: **~2,952 KB (2.9 MB)** on cold desktop/mobile — the Earth model/textures. FCP/LCP medians: desktop cold 528→492 ms, mobile cold 476→468 ms, warm 332→300 / 256→236 ms; throttled essentially unchanged (3,660→3,656 / 3,660→3,688 ms). The dominant measured benefit is reduced startup main-thread work and deferred network, not throttled FCP.

FCP variability (3 runs): desktop cold baseline 456–760 ms, candidate 484–676 ms; conclusions therefore rest on the consistent request/byte/TBT reductions, not small FCP deltas. TBT here is a **custom FCP-to-load windowed blocking metric**, not Lighthouse TBT.

## 11–13. WebGL initialization and visible readiness

`tools/phase09c-verify.cjs`:
- INITIAL: 16 canvases, 16 contexts, 13 ball canvases; planet reqs **0** (baseline: 4); desktop reqs 53 (hero preserved).
- After scrolling to contact: planet reqs 4, Earth visible ink 331 (baseline 345) — Earth ready on arrival.
- After scrolling to tech: ball ink 553 (baseline 556) — balls ready on arrival.
- Direct `#contact`: 4 planet reqs at load (navigation intent honored). `#tech`/`#about`: 0 planet reqs.
- Canvas count and context counts unchanged; no scene unmounted on scroll.

## 14–16. Animation, responsive, and functionality verification

All A01–A31 families implemented; A04/A06/A22/A24/A25 remain honest PARTIAL. 13 desktop + 13 mobile balls individually verified animated (C01/C02/T056/T059). Earth rotation (T055/T060/A27), Stars (A28/TA28), computer (A25), typewriter, timelines, Tilt, gradients/borders, contact animations all pass. R01–R19 (320–3840 px), live resize (T044/FE-I-30/T040), direct hash navigation, navbar/mobile menu all pass. Reduced-motion (T060/T062/FE-I-08) and WebGL recovery (T045/FE-I-18) pass.

## 17. Security verification

CSP enforced and report-only specs pass; no new external services; EmailJS still submit-time dynamic import with mocked form; no real email sent; no CSP violations; 0 audit vulnerabilities (full and production).

## 18. Asset integrity

`git diff --name-only` shows only `playwright.config.js` (owner), `Ball.jsx`, `Earth.jsx` — no asset files modified. All 112 protected original assets preserved (no model/texture/image/svg/gltf/bin/license touched).

## 19. Owner file preservation

`playwright.config.js` (hash `01BCD220…`) and README (`9E7156…`) preserved unstaged/committed respectively; three pre-existing untracked paths preserved; no broad staging.

## 20. Preview and bundle identity

Vite production preview `http://localhost:4180/` (existing owner process, HTTP 200), Chrome 159. Served bundle rebuilt from candidate source (`Earth.jsx`/`Ball.jsx` gating active). No unrelated owner process stopped.

## 21. Commit and push

Reported in final summary.

## 22–23. Remaining risks and Phase 09D handoff

Risks: headless software WebGL, emulated mobile/network (no physical device), FCP variability; the saved 2.9 MB is deferred (still downloaded on contact arrival), not eliminated; full-visit transfer unchanged. Reduced-motion and hash-navigation verified.

Phase 09D handoff: remaining opportunities involve model request coordination (hero computer 53 reqs/15.4 MB), texture request prioritization, image loading priority, duplicate `logo.svg` requests (3×, 2× HTTP 304), shared resource caching, decoder/upload overhead, and visible readiness under contention. These belong to Phase 09D. Not started.
