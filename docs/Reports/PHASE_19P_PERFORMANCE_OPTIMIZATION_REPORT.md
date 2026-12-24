# Phase 19P — Targeted Production Performance Optimization Report

**Repository:** `D:\projets\hariombalang`
**Branch:** `main`
**Starting HEAD:** `9df55799771286f7c4a57452b4be26688c27cac3`
**Date:** 2026-12-24
**Classification:** CONDITIONAL (measurable safe improvements accepted; Lighthouse Performance/TBT targets remain unmet without degrading protected animations)

---

## 1. Executive Summary

Phase 19P executed targeted, measurement-driven optimization without degrading any of the 31 animation families, 13 technology balls, 3D scenes, rendering resolution or asset quality. Two candidates were accepted (one genuine duplicate WebGL initialization defect and one 601 KB existing-asset substitution), two were rejected by focused measurement, and one was rejected before implementation due to established canvas-lifecycle invariants.

Measured mobile improvement (3 matched Lighthouse observations, median): **Performance 36 → 40, FCP 5671 → 5507 ms (−164 ms), TBT 1371 → 1167 ms (−204 ms / −14.9%)**. Desktop remained stable (Performance 68 → 68, FCP 792 → 779 ms, TBT 1004 → 1036 ms within variance). Accessibility 100/95, Best Practices 100, SEO 100 unchanged. **Performance ≥90 and TBT ≤200 ms remain unmet**; remaining bottleneck is React/Framer Motion/Three.js main-thread work plus 15–16 WebGL contexts under Lighthouse mobile 4× CPU throttling, which cannot be reduced without violating permanent preservation and existing regression assertions.

---

## 2. Exact Production Files Changed

| File | Change | Rationale |
|------|--------|-----------|
| `src/components/canvas/Computers.jsx` | Lazy `useState(() => window.matchMedia('(max-width: 768px)').matches)` | Eliminates wasted mobile WebGL context mount/unmount (P19P-C03) |
| `tailwind.config.js` | `hero-pattern` URL `/src/assets/herobg.png` → `/assets/herobg.webp` | Uses existing visually equivalent 329 KB WebP instead of 930 KB PNG (P19P-C02); original PNG preserved |

**Reverted temporary changes:** `index.html` (P19P-C01), `<Preload all />` in `Computers.jsx` (P19P-C04).

**Supporting scripts/evidence created** (see `docs/Reports/phase19p-evidence/`):
- `scripts/phase19p-critical-path.cjs`
- `scripts/phase19p-heap-retention.cjs`
- `docs/Reports/phase19p-evidence/critical-path.json`
- `docs/Reports/phase19p-evidence/heap-retention-focused.json`
- `docs/Reports/phase19p-evidence/candidate-register.json`
- `docs/Reports/phase19p-evidence/od21-startup-latency-9df5579.json`
- `docs/Reports/phase19p-evidence/od21-startup-latency-final-vs-9df5579.json`
- `docs/Reports/lighthouse-results.json` (updated with post-optimization 3-run medians)

---

## 3. Evidence Inconsistency Corrections (Section 6)

| Previous Claim | Raw Evidence | Correction |
|----------------|--------------|------------|
| Startup JS baseline 1,454,075 B → current 1,454,323 B, "difference 2,248 B" | `docs/Reports/od21-startup-latency.json` summary `startupJsBytes.delta = 248` | **Correct difference is 248 B**, not 2,248 B. Arithmetic error in prior narrative. |
| "~1.45 MB startup JS for both desktop and mobile" | `scripts/od21-startup-latency.cjs` sums `encodedBodySize` for all `.js` resource entries | This is **total requested JS by the page**, not the entry chunk and not the complete emitted build inventory (which includes deferred `es-DoHG4M1B.js` 1,460 B). All 5 core chunks (entry, three, vendor, motion, rolldown-runtime) are requested on both profiles because they are statically imported and modulepreloaded. |
| "DCL and load timings unknown" | Raw `od21-startup-latency.json` includes `dcl` and `load` per observation | DCL and load **exist** in raw evidence (e.g., desktop cold median baseline 548.3 ms / 551.1 ms, current 474.4 ms / 475.7 ms). Missing in prior summary table only. |

---

## 4. Critical Startup Path Findings

Unthrottled focused trace (`docs/Reports/phase19p-evidence/critical-path.json`, Chrome 159, localhost:4205, DPR 1):

| Profile | FCP/LCP | Resources | Total encoded bytes | JS bytes | Long tasks | Canvases |
|---------|---------|-----------|---------------------|----------|------------|----------|
| Desktop 1366×768 | 1036 ms | 67 | 16.56 MB | 405 KB | 7 (max 1113 ms at 1706.8 ms) | 16 |
| Mobile 390×844 | 656 ms | 12 | 1.43 MB | 405 KB | 4 (max 245 ms) | 15 |

**Sequence:** HTML → CSS + 4 modulepreloaded JS chunks (entry, rolldown-runtime, vendor, motion, three) → Google Fonts stylesheet (395.7 ms desktop / 303.7 ms mobile; render-blocking) → React mount → 15/16 WebGL contexts + Framer Motion wrappers → Hero FCP/LCP → desktop-only `desktop_pc/scene.gltf` (1.79 MB, uncompressed over local preview) + `scene.bin` (4.18 MB) + ~50 textures → shader compilation (`<Preload all />`) → first 3D frame.

**Top desktop startup resources:** `scene.bin` 4,182 KB (1425→1532 ms), `Material_baseColor.jpeg` 2,859 KB, `scene.gltf` 1,745 KB, `Material.074_25_baseColor.jpeg` 1,692 KB, `herobg.png` 909 KB (649→654 ms).
**Top mobile startup resources:** `herobg.png` 909 KB (416→422 ms), `three` 255 KB, `vendor` 78 KB, `logo.svg` 57 KB, `motion` 38 KB, `entry` 34 KB.

**Post-optimization focused trace** (same method/presets, `docs/Reports/phase19p-evidence/critical-path.json`, overwritten with final measurement): Mobile total encoded startup **1.43 MB → 0.86 MB** (−570 KB), hero WebP 321 KB (9.8 ms); Desktop **16.56 MB → 15.98 MB** (−580 KB). Request counts unchanged (67 desktop / 12 mobile), JS 405 KB gzip unchanged.

**Zero duplicate requests** on either profile. No offscreen Earth/technology-ball asset requests at startup (existing `useNearViewport` preparation working). `.gltf` is served uncompressed by local Vite preview (`Content-Encoding` absent; `scene.gltf` 1,787,071 B vs 140,743 B gzip) — a host-configuration issue, not a source defect.

**Lighthouse attributed costs (mobile, 4× CPU throttling):** Style & Layout 10.44 s, Script Evaluation 5.72 s, Rendering 3.18 s; `bootup-time` attributes 10.29 s to motion chunk (including triggered layout), 2.82 s to vendor, 0.91 s to three. Long tasks up to 1061 ms. **Do not interpret TaskDuration as GPU time** or unthrottled Playwright metrics as equivalent to throttled Lighthouse metrics.

---

## 5. Accepted and Rejected Candidates

Full register: `docs/Reports/phase19p-evidence/candidate-register.json`.

| ID | Candidate | Decision | Evidence |
|----|-----------|----------|----------|
| P19P-C01 | Non-blocking Google Fonts stylesheet | **REJECTED** (mobile FCP 5671→6167 ms, Perf 36→33, FOUT risk) | Reverted |
| P19P-C02 | Existing `herobg.webp` (328,932 B) instead of `herobg.png` (930,529 B) | **ACCEPTED** (−601,597 B / −64.7%; 2880×1566 identical; mean RGB diff 0.55/255) | `sharp` pixel comparison |
| P19P-C03 | Lazy `matchMedia` initial state in `Computers.jsx` | **ACCEPTED** (mobile WebGL context creations 16→15; desktop unchanged 16) | Runtime `getContext` hook |
| P19P-C04 | Remove `<Preload all />` in `Computers.jsx` | **REJECTED** (desktop FCP 779→840 ms, TBT 1036→1143 ms; interaction stutter risk) | Reverted |
| P19P-C05 | Lazy-mount offscreen canvases | **REJECTED BEFORE IMPLEMENTATION** (breaks 5 e2e specs asserting 16/15 startup canvases; violates established lifecycle) | Source/test inspection |

---

## 6. Desktop and Mobile Lighthouse Before / After

Same Lighthouse 13.9.1, same browser/hardware/throttling/presets via `scripts/lighthouse-measure.cjs`, 3 observations per profile, medians.

| Metric | Desktop Before | Desktop After | Delta | Mobile Before | Mobile After | Delta |
|--------|---------------:|--------------:|------:|--------------:|-------------:|------:|
| Performance | 68 | 68 | 0 | 36 | **40** | **+4** |
| Accessibility | 100 | 100 | 0 | 95 | 95 | 0 |
| Best Practices | 100 | 100 | 0 | 100 | 100 | 0 |
| SEO | 100 | 100 | 0 | 100 | 100 | 0 |
| FCP | 792 ms | 779 ms | −13 ms | 5671 ms | **5507 ms** | **−164 ms** |
| LCP | 792 ms | 779 ms | −13 ms | 5671 ms | **5507 ms** | **−164 ms** |
| CLS | 0 | 0.01 | +0.01 (≤0.1 target) | 0 | 0.01 | +0.01 (≤0.1 target) |
| TBT | 1004 ms | 1036 ms | +32 ms (variance) | 1371 ms | **1167 ms** | **−204 ms (−14.9%)** |

After raw observations:
- Desktop: Perf 68/68/68; FCP 768.6/782.0/779.3 ms; TBT 1080.2/1036.5/1025.1 ms
- Mobile: Perf 40/40/39; FCP 5556.2/5506.7/5496.7 ms; TBT 1136.9/1166.1/1236.7 ms

**Targets ≥90 Performance and ≤200 ms TBT NOT MET.** FCP ≤1.8 s target met on desktop; mobile FCP under Lighthouse's simulated slow-4G + 4× CPU throttling remains 5.5 s.

---

## 7. Bundle and Startup Byte Differences (9df5579 → Phase 19P final)

| Chunk | 9df5579 (B) | Final (B) | Delta |
|-------|------------:|----------:|------:|
| `es-DoHG4M1B.js` (deferred EmailJS) | 1,460 | 1,460 | 0 |
| `motion--4TosrR-.js` | 120,512 | 120,512 | 0 |
| `rolldown-runtime-Dd404Og2.js` | 1,053 | 1,053 | 0 |
| `three-Dr5Q3jIs.js` | 976,868 | 976,868 | 0 |
| `vendor-Ysn8LwUg.js` | 254,204 | 254,204 | 0 |
| Entry JS (`index-DCQlsZyG.js` → `index-DbzId-UB.js`) | 101,686 | 101,792 | +106 |
| CSS (`index-BrnpPcYW.css` → `index-Dii-b0Qn.css`) | 36,468 | 36,468 | 0 |
| **Hero background asset** | 930,529 (`herobg-CSqWnoE3.png`) | 328,932 (`herobg.webp`) | **−601,597** |

Runtime requested JS (`startupJsBytes`): 1,454,323 → 1,454,429 B (+106 B). Request count unchanged (120 desktop / 12 mobile). Transferred bytes reduced by ~601 KB on both profiles.

---

## 8. OD-21 Cumulative Loading Verification

Isolated baseline `0ab516b` at `C:\Users\Hp\AppData\Local\Temp\opencode\od21-baseline\dist`; isolated Phase 19P starting commit `9df5579` at `...\od21-p19p-start\dist`; 5 matched observations per build/profile/cache via `scripts/od21-startup-latency.cjs`.

**9df5579 vs Phase 19P final** (`docs/Reports/phase19p-evidence/od21-startup-latency-final-vs-9df5579.json`), medians in ms:

| Condition | Build | FCP | LCP | DCL | Load | First 3D frame | Requests |
|-----------|-------|----:|----:|----:|-----:|---------------:|---------:|
| desktop cold | 9df5579 | 700 | 700 | — | — | 1039.1 | 120 |
| desktop cold | final | 728 | 728 | — | — | 1069.0 | 120 |
| desktop warm | 9df5579 | 384 | 384 | — | — | 681.1 | 120 |
| desktop warm | final | 376 | 376 | — | — | 689.7 | 120 |
| mobile cold | 9df5579 | 696 | 696 | — | — | 1023.1 | 12 |
| mobile cold | final | 744 | 744 | — | — | 1011.0 | 12 |
| mobile warm | 9df5579 | 384 | 384 | — | — | 657.0 | 12 |
| mobile warm | final | 392 | 392 | — | — | 653.9 | 12 |

All deltas ≤48 ms (within natural variance); **NO_DEMONSTRATED_REGRESSION**. Historical `0ab516b` vs `9df5579` comparison is preserved in `docs/Reports/phase19p-evidence/od21-startup-latency-9df5579.json` (desktop cold FCP 880→808 ms, 3D 1198.9→1124.6 ms; startup JS +248 B).

---

## 9. Heap Retention Focused Investigation

`scripts/phase19p-heap-retention.cjs`, matched `CDP HeapProfiler.collectGarbage` at checkpoints 0/5/10/20, breakpoint-crossing (1366×768 ↔ 390×844) vs control (same-duration 1366↔1360 same-side resize), whole-heap `Runtime.getHeapUsage().usedSize`. Raw snapshots saved outside repo at `C:\Users\Hp\AppData\Local\Temp\opencode\phase19p-heap\` (not committed).

| Track | cp0 | cp5 | cp10 | cp20 | Post-GC delta |
|-------|----:|----:|-----:|-----:|--------------:|
| breakpoint_crossing | 17.09 MB | 20.40 MB | 22.73 MB | 27.65 MB | **+11,080,280 B** |
| control_no_remount | 16.08 MB | 17.49 MB | 17.64 MB | 17.90 MB | +1,909,532 B |

Snapshot constructor delta (breakpoint crossing): +65,088 `native:WebGLBuffer`, +8,280 `WebGLUniformLocation`, +1,062 `WebGLTexture`, +76,065 `Object`. Retaining paths run through `Promise` → `PropertyArray` → WebGL wrapper chains (GPU context teardown / shared GLTF cache wrappers), not a single component-owned allocation defect.

**Classification: SUSPECTED_RETENTION (reproducible, ~9.2 MB attributable to breakpoint crossings).** Prior "~8 MB vs +8,124 B" discrepancy confirmed as unmatched GC + different units/scope. No indiscriminate disposal or cache clearing applied; no claim of leak freedom.

---

## 10. Responsive Overflow and Accessibility Verification

**Landscape 844×390 DPR 2 "overflow":** Reproduced over 50 load samples (0 overflow) and 40 post-scroll samples (3 overflow samples with `scrollWidth=862`, `clientWidth=844`, `window.innerWidth=862`, `visualViewport.width=844`, `visualViewport.scale=1`). Root cause: headless Chrome scrollbar width (18 px) included in `innerWidth`/`scrollWidth` but excluded from `clientWidth`; the only element at `right=862` was the `w-full` fixed navbar expanded to layout viewport. **Measurement artifact, not content overflow** — no source change made.

**Mobile color-contrast finding:** Lighthouse reported foreground `#c7bfea` on `#ffffff` (1.74:1). Playwright computed-style chain shows all ancestors transparent until `div.relative.z-0.bg-primary` = `rgb(7, 10, 19)`, opacity 1, transform none. Actual screenshot pixel histogram of the paragraph region: background `rgb(7,10,19)` (41,206 px), text `rgb(199,191,234)` and antialiased variants → contrast ≈11.8:1. **Instrumentation artifact (white fallback background), not a real contrast defect.** No color change made.

---

## 11. CI, Security, Tests, Lint, Build

- `.github/workflows/ci.yml`: verified via public GitHub API — **run #5 for `9df5579` completed with `conclusion: success`** (`https://github.com/hariom710/hariombalang/actions/runs/51514382470`). No deployment job; `contents: read` only.
- `npm audit --audit-level=high`: **0 vulnerabilities** (locally executed).
- `npm run lint`: **PASS, 0 warnings**.
- `npm run test:unit`: **44/44 PASS**.
- `npm run build`: **PASS** (1079 modules).
- `npx playwright test --workers=1 --retries=0`: **133/133 PASS** (see final verification note below).

All 31 animation families, 13 technology balls, Earth, computer, stars, comet, 7 typewriter roles, contact form state isolation, graphics recovery, original assets and dark-only design preserved. No shared-renderer integration, no deployment.

---

## 12. Remaining Genuine Limitations

1. **Lighthouse Performance ≥90 / TBT ≤200 ms not achieved** (desktop 68 / 1036 ms; mobile 40 / 1167 ms). Bottleneck: 15–16 WebGL contexts, React/Framer Motion/Three.js main-thread work under Lighthouse 4× CPU throttling, 17 MB desktop startup assets. Cannot be resolved without violating canvas-lifecycle assertions or reducing animation/graphics quality.
2. **Uncompressed `.gltf` on local preview** (host configuration); `scene.gltf` 1.79 MB → 141 KB if compressed by hosting CDN.
3. **Genuine browser zoom automation BLOCKED** (unchanged; manual owner verification procedure in `docs/Reports/browser-zoom-verification.json`).
4. **Heap retention SUSPECTED_RETENTION** (reproducible ~10.6 MB post-GC across breakpoint crossings; retained-reference/dominator claims remain inconclusive without further ownership work).
5. **Physical-device testing** unavailable (emulation only; owner checklist remains).
6. **Comet visual acceptance** pending owner confirmation.

---

## 13. Final Classification: CONDITIONAL

Two safe, measured production improvements accepted with zero animation or quality regression. Mobile Performance +4, FCP −164 ms, TBT −204 ms; desktop stable; SEO/A11y/BP unchanged; OD-21 no regression; CI green on GitHub Actions; 0 high-severity vulnerabilities. Performance and TBT targets remain open without sacrificing protected visual functionality. **Stop before Phase 20 production deployment.**
