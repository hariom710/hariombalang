# PHASE 09D — Model, Texture and Image Loading Coordination

## 1. Phase status

PHASE 09D COMPLETE. One accepted optimization: native lazy loading + async decoding for below-the-fold section images (4 fewer initial requests, ~399 KB less initial transfer). Six focused regression tests added for the Phase 09C viewport-preparation mechanism (addressing the §7 gap). Phase 09C verification gaps investigated and corrected (warm-cache measurement bug, 700px margin adequacy, rapid scroll/direct-hash readiness, ink-based readiness). All other candidates rejected with evidence. Full regression: 123 tests passing (19 unit + 104 browser). No production deployment. Phase 09E not started.

## 2. Starting and ending Git state

- Starting HEAD `05b4c36657ee1b844e145f4e3192bade73caabd7`, synchronized with origin/main.
- Starting status: ` M playwright.config.js` (owner), 3 pre-existing untracked paths.
- Owner hashes: `playwright.config.js` `01BCD2209CD4E15362D2CA38D927771287C7F0C4A9D39C5271A0667999238554`; README `9E71563135356752576137D08E0C55AFB48CE5DF28FE886A8DF6555F31EFFCD2`. Unchanged.
- Ending HEAD and status reported after commit.

## 3. Actual files changed

- `src/components/Experience.jsx` — company icon `<img>`: added `loading="lazy"` + `decoding="async"`.
- `src/components/Works.jsx` — project image + github icon `<img>`: added `loading="lazy"`/`decoding="async"`.
- `src/components/Certificates.jsx` — certificate image `<img>`: added `decoding="async"`.
- `tests/e2e/viewport-preparation.spec.js` (new) — 6 focused tests (VP01–VP06).
- `docs/Reports/PHASE_09D_COMPLETION_REPORT.md`, `docs/Reports/Phase_09D_Evidence/*`, `tools/phase09d-*.cjs`, `playwright.verify.config.cjs` (temporary verification config; does not modify owner config).
- No assets, models, textures, images, config (owner config untouched), dependencies, AGENTS.md or historical reports modified.

## 4. Phase 09C verification corrections

See `Phase_09D_Evidence/findings.md`. Summary:
- **Warm cache:** Phase 09C reported warm transfer = cold (17,371 KB). Corrected diagnostic: genuine warm transfer is **21 KB** (52 HTTP 304 revalidations, 10 memory-cache hits). Bug: Phase 09C's prime load had cache disabled. Corrected in `tools/phase09d-measure.cjs`.
- **700px margin:** sufficient — Earth ink-ready 40 ms after rapid-scroll arrival; direct `#contact` ready ~2.98 s from DOMContentLoaded.
- **Ink adequacy:** ink used together with request counts, DOM/canvas counts, and motion checks in new VP tests.
- **New tests:** 6 VP tests added (previously missing).

## 5. Hero model resource inventory

53 requests / 15,456 KB; 51 unique image URIs (all referenced by 86 materials); scene.gltf 1,745 KB at 996 ms, scene.bin 4,182 KB at 1,416 ms, textures from 1,447 ms. All required for the first complete visible hero render. Preserved.

## 6. Texture / image / shader / duplicate findings

- Textures: `useGLTF` shared loader cache, no duplicate decode/upload observed; inline SVG ball decals have no network cost. No coordination defect.
- Images: 3 Experience logos (~388 KB) + Works github icon were eager below-fold; fixed (accepted).
- Shader: current CPU profile no longer shows `getProgramInfoLog` dominant (native `(program)` 1,900 ms, `texSubImage2D` 278 ms); 09A's 1,483 ms sample not reproduced after 09C gating. No safe compatible async-compile change.
- Logo: single cold request (4,103 bytes), 1 DOM ref; 09A's "3 requests/2× 304" was a cumulative-list artifact. No fix.

## 7. Candidates evaluated

- A baseline; **D (section images) ACCEPTED**; B (critical model prep), C (texture coordination), E (shader), F (duplicate logo) REJECTED with evidence; G combined = A + D.

## 8–10. Results (3 runs, corrected methodology)

| Config | Requests | Transfer | FCP median | TBT* median |
|---|---|---|---|---|
| desktop cold | 71 → **67** | 17,371 → **16,972 KB** | 672 → 616 ms | 843 → 784 ms |
| desktop warm | 71 → **67** | 17,371 → **16,972 KB** | 704 → 408 ms | 738 → 760 ms |
| mobile cold | 16 → **12** | 1,865 → **1,465 KB** | 632 → 680 ms | 353 → 363 ms |
| mobile warm | 16 → **12** | 1,865 → **1,465 KB** | 304 → 232 ms | 317 → 161 ms |
| throttled desktop cold | 17 → **13** | 1,006 → **606 KB** | 4,336 → 3,684 ms | 1,005 → 569 ms |
| throttled mobile cold | 16 → **12** | 1,865 → **1,465 KB** | 4,628 → 3,720 ms | 1,145 → 641 ms |

Defensible benefit: 4 fewer initial requests and ~399 KB less initial transfer in every config. FCP ranges were wide (e.g., desktop cold baseline 564–944 ms, candidate 460–852 ms); the request/byte reductions are the primary evidence, with FCP/TBT improvements reported but not overstated. TBT is a custom FCP-to-load windowed blocking metric, not Lighthouse TBT. Full data: `Phase_09D_Evidence/measure-{baseline,candidate}.json`.

## 11. Initial vs full-traversal costs

Deferring 4 images reduces initial cost; on full traversal the images still download when their sections approach (not eliminated). Earth's ~2.95 MB (Phase 09C) likewise deferred, not eliminated. Full-traversal total transfer unchanged.

## 12. Visible graphics readiness

Phase 09C latched preparation preserved. VP tests confirm Earth/balls ready on scroll and direct hash; no blank sections; scenes remain mounted after leaving viewport.

## 13–16. Animation, responsive, tests, security

- All 31 families implemented; A04/A06/A22/A24/A25 remain PARTIAL. 13+13 balls, Earth, Stars, computer, typewriter, timelines, Tilt, gradients/borders, contact verified by e2e.
- R01–R19 (320–3840 px), live resize, direct hash, rapid scroll pass.
- **19/19 unit + 104/104 browser = 123 passing** (6 new VP tests; existing 117 unchanged). 0 lint errors; build EXIT=0; 0 audit vulnerabilities (full + production); CSP enforced/report-only pass; EmailJS mocked; no real email sent; no new console errors.
- Critical verification note: default Playwright config reused a stale server on port 4174; full suite was re-run against the verified 4180 production preview via a temporary config (owner config untouched): 104/104 passed.

## 17–18. Asset integrity and owner preservation

No asset files modified (`git diff --name-only` shows only the 3 components + owner's playwright.config.js). All 112 protected assets preserved; model replacement proposals not implemented. Owner `playwright.config.js` and README preserved; 3 pre-existing untracked paths untouched.

## 19–20. Preview and Git

Preview `http://localhost:4180/` (HTTP 200, Chrome 159, current build `index-DTNYftOO.js`). Commit/push in final summary.

## 21. Risks & Phase 09E handoff

Risks: emulated mobile/network, headless software WebGL, FCP variance, deferred bytes still downloaded full-visit, stale-server measurement pitfall documented. Phase 09E handoff: browser caching (52 HTTP 304 revalidations on warm loads), immutable hashed assets, compressed delivery, Cache-Control strategy, hosting config (no hosting currently exists; owner decision required), cache invalidation, deployment-independent local verification. Phase 09E not started.
