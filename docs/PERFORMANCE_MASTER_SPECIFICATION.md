# Performance Master Specification

Version 1.0 | 2026-12-15 | Planning baseline `a7af6ffc2f3fb9d994074609d1bad42278a11597`

## Authority and evidence

Repository: `hariom710/hariombalang`, branch `main`; owner-confirmed production URL: https://hariombalang.netlify.app/. Read root `AGENTS.md` v1.2 and `FRONTEND_MASTER_SPECIFICATION.md`. Latest explicit owner instructions prevail over historical recommendations. Source: supplied frontend specification v1.0 and Phase 00 discovery report; their VERIFIED labels mean reported verification by OpenCode, not independent execution here. Revalidate against current checkout. All new methods and targets are proposals unless explicitly approved.

Preserve every existing animation, feature, original asset and file; no deletion, static 3D substitution, new mobile restrictions, quality reduction or light/theme switching. Reduced motion only on explicit visitor preference. No production deployment or deployment-triggering push without approval. Record before/after evidence, failures and rollback.

**Permanent no-performance-regression requirement (OD-21, Phase 12E-A):** Component separation, dedicated cards and folder restructuring must not increase loading time. Preserve or improve initial/cold/warm loading, JS transfer, initial requests, CPU/GPU, memory, animation smoothness, WebGL init, React efficiency, layout stability and responsive behavior. Natural measurement variance is not a regression; a reproducible material regression is unacceptable, must be corrected or reverted before acceptance, and must never be offset by reducing animations, features or adding device restrictions. Do not claim unmeasured metrics as PASS. Phase 12E-A establishes the cumulative baseline (`docs/Reports/Phase_12EA_Evidence/`); compare each later subphase against it.

## SECTION 24 — 3D model and texture optimization

| Model | Path | Size | Meshes | Vertices | Materials | Textures | Notes |
|---|---|---|---|---|---|---|---|
| Desktop computer | `public/desktop_pc/scene.gltf` + `scene.bin` | 1.79 MB + 4.28 MB | 685 | ~88,539 | 86 | 51 | 1,514 nodes, 3,616 accessors, 0 clips |
| Planet/Earth | `public/planet/scene.gltf` + `scene.bin` | 10 KB + 1.65 MB | 2 | ~33,091 | 2 | 2 | 1 animation clip |

Largest textures `[VERIFIED]`: `Material_baseColor.jpeg` 2.93 MB (3840×2160), `Material.074_25_baseColor.jpeg` 1.69 MB (2048²), `Material_metallicRoughness.png` 640 KB (1024²), `Material.074_baseColor.png` 550 KB (1024²), `Clouds_baseColor.png` 713 KB (1024²), `Planet_baseColor.png` 612 KB (1024²).

Investigate: GLTF→GLB, Meshopt/Draco geometry compression, KTX2/Basis texture compression, material/texture reuse, atlas where compatible, preloading/decoding strategy and asset caching. **Keep original files.** Any optimized variant must pass visual comparison and measured before/after performance; no polygon/texture reduction causing perceptible degradation. Decoder overhead must be measured (historical docs warn about this).

---

## SECTION 25 — Image, icon and font optimization

- Hero background `src/assets/herobg.png` 930 KB (2880×1566) `[VERIFIED]`: investigate WebP/AVIF variant, responsive delivery and decoding priority; keep original.
- Project images (3 used WebP, 289–344 KB) and certificate images (9 WebP, 25–302 KB): preserve readability; add explicit dimensions/aspect-ratio; `loading="lazy"` already on cards.
- Company logos / tech icons / social icons: retain SVG where possible; optimize SVG markup without changing appearance; no rasterization of logos.
- Fonts: Poppins remote now; consider WOFF2 subset/self-host where licensing permits; preconnect; `font-display: swap`; fallback stack; no font change without visual approval.
- Responsive images via `srcset`/sizes where beneficial; avoid CLS via explicit dimensions.
- **Do not alter logo appearance or certificate readability. Do not delete originals.**

---

## SECTION 26 — Frontend performance and latency optimization

### 26.1 Strategy `[PROPOSED]`

| Area | Approach |
|---|---|
| Critical rendering path | Small shell CSS/JS, defer non-critical graphics, avoid blocking fonts |
| JavaScript | Keep manualChunks; tree-shaking; dynamic imports for below-the-fold/non-critical modules without hiding animations at section entry |
| CSS | Single compiled Tailwind CSS; avoid duplicate custom rules; token layer |
| Network | Cache hashed assets; preconnect only where needed; compress images/models |
| Progressive loading | Load graphics progressively; visitor sees complete visual experience on reaching a section |
| GPU initialization | Reuse resources; avoid duplicate context creation; measure before consolidating |
| React rendering | Memoize expensive children where profiling shows re-renders; no global state library |
| Main thread | Avoid long tasks; schedule non-critical work; measure with DevTools |
| Frame timing | Preserve 60 fps target where hardware allows; never lower animation density to fake gains |
| Memory | Dispose owned GPU resources; cleanup listeners/observers; long-duration tests |
| Scroll | passive listeners; no layout thrash; preserve smooth scroll |

### 26.2 Rules `[OWNER]`

- Progressive loading is permitted; **permanent offscreen static replacement is not**.
- Evaluate optimizations by measured results, not by feature removal.
- Before/after comparison is mandatory: same build mode, viewport, network/CPU throttling, repeated runs, median reported.

---

## SECTION 38 — Performance targets and measurement methodology

Governing project-level targets are defined in `AGENTS.md` §16 (v1.2); the values below are detailed engineering restatements, not an independent authority. They are `[PROPOSED — not achieved]`; do not represent them as measured results. `TESTING_MASTER_SPECIFICATION.md` §38 cross-references this section instead of duplicating values.

Phase 02D measured local laboratory baselines under AGENTS.md §16 governance. Median FCP/LCP: desktop cold 580 ms, desktop warm 916 ms, mobile-emulated cold 3888 ms, mobile-emulated warm 1328 ms. CLS medians were 0.0033/0/0.0052/0.0049 respectively. Mobile-emulated cold FCP/LCP exceed the 1.8 s/2.5 s targets; targets were not weakened. TBT and Lighthouse performance score were not measured; long tasks and frame progression were recorded. Full data: `docs/Reports/Phase_02D_Evidence/performance.json`. Phase 05B+05C build comparison: build duration about 26 s to about 4 s; emitted asset files 42 to 27 and total asset bytes 4,535,631 to 4,521,560 under comparable local conditions. This is a build-tooling observation, not a user-facing performance benchmark. Phase 05A research did not re-benchmark; it requires each 05B-05I migration to compare bundle sizes, build warnings, loading observations and animation frame progression against this baseline without sacrificing animation quality.

### 38.1 Proposed targets `[PROPOSED — not achieved]`

| Metric | Target |
|---|---|
| LCP | ≤ 2.5 s |
| FCP | ≤ 1.8 s |
| CLS | ≤ 0.1 |
| INP | ≤ 200 ms |
| TBT | ≤ 200 ms |
| Lighthouse Performance | ≥ 90 |
| Lighthouse Accessibility | ≥ 95 |
| Lighthouse Best Practices | ≥ 95 |
| Lighthouse SEO | ≥ 95 |
| ESLint errors | 0 |
| Unexplained application console errors | 0 |
| Required regression tests | 100% passing |
| Feature preservation | 100% |
| Animation preservation | 100% |
| Unapproved asset deletions | 0 |
| Unintended horizontal overflow | 0 |

### 38.2 Methodology

Record: hardware/CPU, Chrome version, viewport, DPR, network throttling, CPU throttling, cache conditions, production build hash, runs (≥3), median and range. Compare against baseline from Section 3.5 using identical conditions. Laboratory metrics (DevTools/Lighthouse) are distinct from real-user Core Web Vitals. No identical frame rate is guaranteed across hardware. **Animations are never sacrificed to hit targets.**

---

## Experiment protocol

Use production preview, same browser/hardware, viewport, DPR, network and CPU profile; run at least five cold and five warm trials per variant (proposed). Report median and range, transfer bytes, decoded texture memory estimates, long tasks and frame intervals. Separate startup from scrolling and contact interaction. Record cache and decoder overhead. Reject variants that change motion quality, density or interaction. Baseline current dev measurements are not production results.

## Acceptance

Record metric, baseline, candidate, delta, conditions, evidence and decision. Require no unexplained regressions, preserve A01–A31 and original assets. Targets are aspirational, not permission to disable graphics.

Phase 05F-B clean re-measurement (3 runs, loopback, 1280x720, DPR 1, normal motion): FCP median 596 ms
(raw 516/596/852), CLS 0, long tasks/TBT 0, 86 requests, ~20.36 MB transferred, 16 canvases / 16 WebGL contexts,
sampled heap 37 MB. Comparable to the verified candidate (584 ms) and baseline (724 ms); no improvement claimed.
LCP unavailable in this harness. Optimization priorities for Phases 06–09 are recorded in
`docs/Reports/Phase_05FB_Evidence/performance-handoff.md`.

## Phase 13A production baseline (2026-12-22)

Measured with `scripts/profile-animations.mjs` against `vite preview` on localhost:4199,
source commit `7fc9951`, Chrome 160.0.8195.19, desktop 1366x768 / mobile 390x844, DPR 1,
normal motion, 5 runs x 5 scenarios x 2 profiles, 15,002–15,055 ms observed per
steady-state window. Full data: `docs/Reports/Phase_13A_Evidence/baseline-measurements.json`;
validation: `baseline-validation.md`. Desktop hero median frame interval 16.7 ms
(~59 rAF callbacks/s); desktop techStack P95 50 ms; desktop contact and full-page scroll
medians 50.0 ms and 33.4 ms with the highest Long Tasks API counts (contact 68–222 per run).
Mobile hero median 16.7 ms; mobile contact/scroll medians 16.7 ms with occasional 33 ms
runs. 16 desktop / 15 mobile canvases, 13 technology balls on both. Zero page/console errors.
These are laboratory browser observations, not field Core Web Vitals or Lighthouse scores.
GPU renderer string, JS heap and hardware/software rendering classification were not collected;
current bundle hashes do not establish historical OD-21 architecture equivalence.
