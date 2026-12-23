# Phase 13D Completion Report — Lifecycle, Memory, WebGL Resource Management and Isolated Renderer Investigation

**Repository:** `D:\projets\hariombalang`
**Branch:** `main`
**Starting HEAD:** `a1224d9101eb49c57a30970a86109e7ca9e2d76f`
**Classification:** CONDITIONAL
**Authorization:** Explicit owner authorization for Phase 13D

---

## 1. Executive Summary

Phase 13D investigated resource ownership, long-duration memory stability, repeated responsive/navigation lifecycles, graphics recovery, hardware-accelerated GPU behavior, `preserveDrawingBuffer`, and an isolated shared-renderer proof of concept. One narrow production correction was accepted: Comet timer-chain unmount guards (`src/components/canvas/Comet.jsx`) with a focused 2-test regression file. All other lifecycle cleanup paths were verified symmetric; blanket disposal and cache clearing were rejected based on R3F 9.8.2 / Drei ownership semantics. Hardware Chrome 159 (AMD Radeon D3D11) was discovered with working `EXT_disjoint_timer_query_webgl2`, overturning Phase 13C's software-only assumption. The isolated 13-ball shared-renderer PoC reduced 16 contexts to 1 and TaskDuration 4.784 s → 0.615 s per 8 s, but remains **PROMISING / not production-ready** due to unresolved context-loss, controls-routing, stacking and responsive parity risks.

---

## 2. Final Classification: CONDITIONAL

- ✅ Accurate resource ownership matrix and symmetric cleanup verification.
- ✅ 5-minute steady-state observations on both profiles; post-GC retained delta +3,992 B desktop / +3,804 B mobile (STABLE_OBSERVED_WINDOW).
- ✅ 20 resize cycles, 10 navigation cycles, 5 mounts, controlled recovery observation.
- ✅ Hardware GPU discovery and asynchronous per-draw GPU timer queries.
- ✅ One justified production correction with focused test; no confirmed leaks.
- ✅ All 31 animation families, 13 technology balls, dark-only design and functionality preserved; full regression pass.
- ⚠ 20 resize cycles show **SUSPECTED_RETENTION** (~8 MB post-GC increase from repeated computer renderer creation/disposal); no heap-snapshot retained-reference analysis → not a confirmed leak, carried to Phase 13E.
- ⚠ Shared-renderer PoC not production-ready; requires owner-approved parity phase.
- ⚠ Actual Chrome zoom, DPR variants beyond 1, physical-device, Lighthouse/TBT, INP and OD-21 cumulative architecture comparison remain carried forward.

---

## 3. Preflight Verification

- Starting HEAD `a1224d9101eb49c57a30970a86109e7ca9e2d76f`, branch `main`, synchronized with `origin/main`.
- Four previously untracked Phase 13B files confirmed tracked at starting HEAD; all 11 Phase 13C evidence files + completion report confirmed tracked. Fixed a trailing literal `\n` in `docs/Reports/Phase_13C_Evidence/bundle-inventory.json` (invalid JSON → valid JSON).
- Node `v22.21.1`, npm `11.11.0`, React `19.3.1`, Three.js `0.180.0`, R3F `9.8.2`, Drei `10.7.9`, Framer Motion `12.43.0`, Vite `8.4.4`, Playwright `1.66.0`, Vitest `5.1.2`.
- Windows 10 (10.0.26300) x64, AMD Ryzen 5 5600H (12 logical cores), 7.3 GB RAM, NVIDIA GTX 1650 + AMD Radeon integrated graphics.
- Current `dist/` verified byte-identical to Phase 13C evidence before any Phase 13D build: 7/7 emitted files match SHA-256/raw/gzip; entry `index-fg7bQYtI.js`, total JS 1,455,730 B raw / 414,874 B gzip.
- Baseline startup/animation measurements reused from `docs/Reports/Phase_13B_Evidence/final-measurements.json` (environment and build comparable); new lifecycle and memory baselines collected.

---

## 4. Resource Ownership & Lifecycle Findings

Full matrix: `docs/Reports/Phase_13D_Evidence/resource-ownership-matrix.md`.

Framework semantics verified in R3F 9.8.2: `removeChild` disposes non-primitive R3F objects on unmount unless `dispose={null}`, never disposes `<primitive>` or `THREE.Scene`; `unmountComponentAtNode` unwatches DPR, disconnects events/XR, disposes scene and releases owned renderer with `forceContextLoss()`. Drei `useGLTF` / `useTexture` use shared `suspend-react` caches.

- **COMPONENT_OWNED:** `useWebGLRecovery` listeners, `useNearViewport` IntersectionObserver + hashchange, `usePrefersReducedMotion` and `Computers` matchMedia listeners, `Navbar` keydown, `App` rAF, Comet timers, Contact form state. All symmetric add/remove, disconnect or cancel confirmed.
- **SHARED_CACHE_OWNED:** GLTF models, 13 ball textures — intentionally retained; clearing would cause repeated asset requests and OD-21 loading regression.
- **FRAMEWORK_OWNED / RENDERER_OWNED:** Canvas/WebGLRenderer, ball geometries/materials/Decals, Stars BufferAttribute, OrbitControls — handled by R3F/Drei; blanket `scene.traverse(dispose)` rejected.
- **One narrow defect fixed (P13D-C01):** Comet timer chain could reschedule after unmount when a callback was already dequeued; added `aliveRef` guard in `scheduleNext`, in-flight guard in the 50 ms callback, and StrictMode-safe reset in cleanup. Verified by `tests/component/comet-lifecycle.test.jsx` (2/2 PASS). No animation timing, randomization or visual change.

---

## 5. Memory and Lifecycle Measurements (Hardware Chrome 159, AMD Radeon D3D11, DPR 1)

Profiler: `scripts/profile-lifecycle.mjs` with `scripts/lib/lifecycle-math.mjs` and 5 unit tests (`tests/unit/lifecycle-math.test.js`). Two distinct tracks: natural (no forced GC) and diagnostic post-GC (`HeapProfiler.collectGarbage` at designated checkpoints only). JSHeapUsedSize is not total process/GPU memory; counts are not memory bytes.

### 5.1 Long-duration steady (5 minutes, 20 samples / 15 s)
| Profile | Natural heap | Post-GC retained | Canvas / listeners / nodes | Classification |
|---|---|---|---|---|
| Desktop | 21–32 MB sawtooth, final 26.1 MB vs initial 31.7 MB (-17.7%), slope -5.4 KB/s | 20.588 → 20.592 MB (+3,992 B / +0.019%) | 16 canvases, 852 listeners, ~1695 nodes constant | STABLE_OBSERVED_WINDOW |
| Mobile | 13.6–21.2 MB sawtooth, final 19.9 MB vs initial 13.6 MB (+46.4% fluctuation), slope +7.7 KB/s | 13.531 → 13.535 MB (+3,804 B / +0.028%) | 15 canvases, ~686–837 listeners | STABLE_OBSERVED_WINDOW |

The positive mobile natural slope is GC sawtooth, not retention: post-GC retained changed by 3.8 KB.

### 5.2 Repeated responsive transitions (20 desktop/mobile cycles)
Desktop 16 / mobile 15 canvases stable on every cycle; listener counts oscillated 688–928 without monotonic growth; no detached DOM accumulation (1754 nodes post-settle). Desktop natural heap rose ~21→57 MB; focused post-GC confirmation: 24 MB initial → 32 MB post-GC (+8 MB), consistent with repeated computer renderer/shader cache and V8 retention. **SUSPECTED_RETENTION** — not a confirmed leak; assigned to Phase 13E heap-snapshot analysis.

### 5.3 Navigation and viewport preparation (10 full cycles per profile)
Constant 16 canvases, flat listener counts (desktop 713–738, mobile stable), 0 repeated already-prepared asset requests (desktop 2 unique, mobile 8 unique). **EXPECTED_CACHE_GROWTH**.

### 5.4 Mount/reload (5 reloads)
Desktop natural heap sawtooth 34–72 MB; post-GC retained 18 MB vs 24 MB initial → **STABLE_OBSERVED_WINDOW**. Mobile post-GC 17 MB vs initial — stable.

### 5.5 Graphics recovery
`WEBGL_lose_context` supported; controlled single-context loss/restore observed 16→16 canvases on both profiles. Authoritative e2e T045 (animation resumes after restoration) and FE-I-18 (per-canvas listener ownership and cleanup) PASS.

---

## 6. Hardware GPU Diagnostics

- Installed Google Chrome 159.0.8154.113 (separate Playwright temp profiles; owner's personal profile untouched) uses **`ANGLE (AMD, AMD Radeon(TM) Graphics Direct3D11 vs_5_0 ps_5_0, D3D11)`**, WebGL2, `EXT_disjoint_timer_query_webgl2` = true, `WEBGL_lose_context` = true, MAX_TEXTURE_SIZE 16384. Playwright Chromium 160 headless uses SwiftShader (timer query unavailable).
- Asynchronous per-draw GPU timer queries (non-blocking `QUERY_RESULT_AVAILABLE` polling, `GPU_DISJOINT_EXT` checked, invalid samples discarded, queries deleted; no `gl.finish` or busy waiting, no extra contexts): median 0.0098–0.0303 ms per draw, P95 0.056–0.271 ms across Hero/Tech/Contact desktop and mobile; TaskDuration 2.3–3.6 s per 5 s. Per-draw GPU time excludes compositing/present overhead and is not total GPU memory or rendered FPS.
- **Phase 13C SwiftShader TaskDuration (~9–10 s / 10 s) is not a hardware GPU bottleneck**; hardware backend is substantially lighter.

---

## 7. preserveDrawingBuffer Investigation
No production code uses `toDataURL` / `toBlob` / `readPixels` / `captureStream`; only `tests/e2e/helpers.js:68` depends on it. Isolated diagnostic build with setting removed on hardware Chrome showed no improvement (TaskDuration 8.522 → 9.114 s, rAF ticks 1398 → 1074 per 10 s). Restored fully. **REJECTED / NO CHANGE REQUIRED.**

---

## 8. Isolated Shared-Renderer PoC
Scope: 13 balls only using Drei `<View>` + `<View.Port>` in one `<Canvas>`, outside the production entry graph (temp harness). Hardware comparison (8 s): 16 → 1 WebGL contexts, 31,212 → 30,004 draws, TaskDuration 4.784 → 0.615 s, ScriptDuration 1.340 → 0.448 s, 0 page errors. Screenshot confirms all 13 distinct logos, unchanged icosahedron/Decal appearance and 5+5+3 layout.
**Disposition: PROMISING (not merged).** Blocking parity risks: single-context failure affects all 13 views; 13 OrbitControls sharing one eventSource require per-view pointer/touch isolation; fixed-Canvas stacking/scroll/live-resize/DPR parity; startup preparation equivalence (OD-21). Separate owner approval required before any integration phase.

---

## 9. Performance, Bundle and Test Verification

- **Startup (warm median of 4):** desktop FCP/LCP 293→280 ms, DCL 197.7→183.3 ms, Load 198.1→183.5 ms, 79 requests both; mobile FCP/LCP 234→208 ms, DCL 143.1→121.0 ms, Load 143.3→121.4 ms, 23 requests both. Cold first observations vary (desktop FCP 4156→600 ms, mobile 648→848 ms) and are **not** claimed as improvement; one cold observation is not a median. Desktop warm Resource Timing `transferredBytes` variation (2.96 MB→23.4 KB) reflects cache-reporting differences, not a real transfer reduction; cold bytes 17,376,496→17,376,519 (+23 B).
- **Animation (5+5 runs, 11,804 desktop + 14,847 mobile post-change samples; 25,789 baseline samples):** all profile/scenario medians within ordinary run variability (hero 16.7 ms, desktop tech 16.7 ms, desktop contact 50 ms, mobile scenarios 16.7 ms). Scenario long-task overlap varied substantially between runs; no statistically demonstrated improvement or regression.
- **Bundle:** 7 emitted files, 6 byte-identical; only entry `index-fg7bQYtI.js` → `index-povx9gmp.js` changed (+53 B raw / +21 B gzip total JS: 1,455,730→1,455,783 raw, 414,874→414,895 gzip). Dynamic `es-DoHG4M1B.js` remains deferred. No diagnostic code in production bundles.
- **Lint:** `npm run lint` — 0 warnings. **Build:** `npm run build` — successful.
- **Unit + component tests:** `npm run test:unit` — **44/44 PASS** (10 files; 5 new lifecycle math, 2 new Comet lifecycle).
- **Browser tests:** `npx playwright test --workers=1 --retries=0` — **133/133 PASS**, 0 failed/skipped/retries (total discovered 177: 44 unit + 133 browser).
- **Preservation:** all 31 animation families, 13 technology balls desktop/mobile, Earth, computer, stars, comet (owner visual acceptance PENDING), green typewriter, timeline, hover/tilt, borders, entrance effects; R01–R19; dark-only; ContactForm isolation; no new restrictions; no original assets or dependencies modified.
- **Clean-checkout tracking:** all newly imported production/test/profiler modules and evidence files staged explicitly; verified via `git diff --cached --name-status`.

---

## 10. Phase 13E Handoff & Remaining Limitations

**Accepted lifecycle correction:** P13D-C01 Comet unmount timer guard.
**Confirmed ownership:** documented in `resource-ownership-matrix.md`; no blanket disposal or cache clearing.
**Memory stability:** steady/navigation/mount stable; 20 resize cycles suspected ~8 MB retained increase — Phase 13E heap-snapshot retained-reference analysis.
**Hardware GPU:** AMD Radeon D3D11 verified, timer queries available; SwiftShader-only results superseded for hardware interpretation.
**Shared-renderer PoC:** PROMISING, unmerged, requires dedicated owner-approved parity phase.
**preserveDrawingBuffer:** retained (no benefit, test dependency).
**Carry forward:** actual Chrome zoom 7 levels, remaining DPR coverage, touch/mouse/keyboard combinations, physical-device testing, browser compatibility, intermediate responsive geometry, Lighthouse, TBT, INP, historical bundle-hash reconciliation, OD-21 cumulative architecture performance comparison, comet owner visual acceptance, hardware GPU memory limitations.

**Recommendation:** Phase 13E (integrated performance verification) requires explicit owner authorization; start with suspected resize retention verification and cumulative OD-21 comparison.

---

## 11. Git and Deployment Status
Commit `test(performance): validate memory lifecycle and WebGL resource stability` on `main`, pushed to `origin/main`. No force push, new branch, release, hosting recreation or production deployment.
