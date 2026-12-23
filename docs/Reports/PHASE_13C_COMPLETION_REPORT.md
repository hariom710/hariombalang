# Phase 13C Completion Report — Three.js / WebGL / 3D Rendering Performance Optimization

**Repository:** `D:\projets\hariombalang`
**Branch:** `main`
**Starting HEAD:** `b3b799d94b6ea95dd927ed8bc4fa4bc4ecece26a`
**Classification:** CONDITIONAL
**Authorization:** Explicit owner authorization for Phase 13C

---

## 1. Executive Summary

Phase 13C investigated the existing Three.js, React Three Fiber, Drei and WebGL rendering systems using controlled, diagnostic-only instrumentation while preserving every animation, visual quality and interaction.

**Outcome:** Profiling and diagnostic-only; **zero production rendering-source changes accepted**. Current R3F 9.8.2 scheduling already uses one global browser rAF loop across all 16/15 canvases; project `useFrame` callbacks contain zero avoidable object allocations; Earth, stars, computer and technology ball workloads are already minimal in JavaScript. The measured cost is WebGL rasterization/compositing of 15–16 required continuous contexts under the software SwiftShader backend (TaskDuration ~9–10 s per 10 s while ScriptDuration < 1 s). Reducing that cost would require reducing context count, DPR, antialiasing, geometry/object count, animation continuity, or adopting a shared-renderer architecture with unresolved parity risks — all explicitly prohibited or deferred.

**Additional required reconciliation (not a rendering optimization):** four essential Phase 13B files that were left untracked (`src/components/ui/ContactForm.jsx`, `scripts/lib/perf-math.mjs`, `tests/unit/profiling-math.test.js`, `tests/component/contact-render-isolation.test.jsx`) are committed in this phase so the tracked production source, profiler and test suite are self-consistent on a clean checkout.

---

## 2. Final Classification: CONDITIONAL

- ✅ Accurate rendering architecture inventory and renderer/scheduler map produced from current source and dependency implementation.
- ✅ Confirmed bottlenecks documented with CDP and WebGL API diagnostic evidence.
- ✅ All 8 optimization candidates classified with evidence-backed dispositions.
- ✅ All 31 animation families, 13 technology balls, Earth, computer, stars and comet preserved; no new restrictions.
- ✅ Build byte-identical to the validated Phase 13B final baseline (all 7 emitted files match SHA-256); no loading regression.
- ⚠ GPU timing BLOCKED (`EXT_disjoint_timer_query_webgl2` unavailable on SwiftShader); hardware GPU behavior NOT TESTED.
- ⚠ Shared-renderer architecture risk remains unresolved; deferred to a separate proof of concept / Phase 13D.
- ⚠ Outstanding historical verification items (actual Chrome zoom, DPR variants, physical device, Lighthouse/TBT, comet owner visual acceptance, OD-21 cumulative architecture comparison) remain assigned to future phases.

---

## 3. Git and Environment Identities

| Item | Value |
|---|---|
| Working directory | `D:\projets\hariombalang` |
| Branch | `main` |
| Starting HEAD | `b3b799d94b6ea95dd927ed8bc4fa4bc4ecece26a` |
| Remote origin/main (start) | `b3b799d94b6ea95dd927ed8bc4fa4bc4ecece26a` |
| Node / npm | `v22.21.1` / `11.11.0` |
| React / react-dom | `19.3.1` (installed), `^19.3.1` (declared) |
| Three.js | `0.180.0` (installed), `^0.180.0` (declared) |
| @react-three/fiber | `9.8.2` (installed), `^9.8.2` (declared) |
| @react-three/drei | `10.7.9` (installed), `^10.7.9` (declared) |
| framer-motion | `12.43.0` (installed), `^12.43.0` (declared) |
| Vite | `8.4.4` |
| @playwright/test / vitest | `1.66.0` / `5.1.2` |
| Browser | Playwright Chromium 1259 (`chrome.exe`, Chrome 160.0.8195.19), headless |
| WebGL renderer | `ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver)` |
| Preview server | `npx vite preview --port 4199 --strictPort`, `http://localhost:4199` |
| GPU timer query | `EXT_disjoint_timer_query_webgl2` = unavailable (BLOCKED) |

---

## 4. Phase 13B Preflight Reconciliation

- `docs/Reports/PHASE_13B_COMPLETION_REPORT.md` and all 7 required `docs/Reports/Phase_13B_Evidence/` files exist and are tracked at `b3b799d` (Phase 13B-R2).
- **Critical reconciliation found:** `src/components/ui/ContactForm.jsx` (imported by tracked `src/components/sections/Contact.jsx`), `scripts/lib/perf-math.mjs` (imported by tracked `scripts/profile-animations.mjs`), `tests/unit/profiling-math.test.js` (11 tests) and `tests/component/contact-render-isolation.test.jsx` (2 tests) were **untracked** at starting HEAD. All four are legitimate existing Phase 13B deliverables and are committed in Phase 13C without modification. No tests were recreated.
- Raw Phase 13B measurements validated programmatically:
  - `corrected-baseline-measurements.json`: 5 desktop + 5 mobile runs, 50 scenario records, **26,002** frame samples, 0 errors, 0 invalid intervals, 0 boundary violations, 7 emitted files, dynamic `es-DoHG4M1B.js` chunk included.
  - `final-measurements.json`: 5 desktop + 5 mobile runs, 50 scenario records, **25,789** frame samples, 0 errors, 0 invalid intervals, 0 boundary violations, 7 emitted files, dynamic chunk included.
- **Baseline selection:** Phase 13B final measurements reused as the Phase 13C historical baseline. Current `dist/` build is **byte-identical** to all 7 recorded SHA-256/raw/gzip entries (`index-fg7bQYtI.js` entry). Browser, viewport, DPR, cache, duration, scenario definitions and environment match. No repeated 5+5 baseline run was necessary.

---

## 5. Current Rendering Architecture and Renderer Counts

| System | Path | Canvas | Frameloop | Continuous | Observed draws/frame |
|---|---|---|---|---|---|
| Computer | `src/components/canvas/Computers.jsx` | 1 (desktop only) | demand | No (0 draws in 5 s hero steady state) | 0 static; interaction only |
| Earth | `src/components/canvas/Earth.jsx` | 1 | always | Yes (OrbitControls autoRotate) | 1 |
| 13 balls | `src/components/canvas/Ball.jsx` | 13 | demand + Float `autoInvalidate` | Yes (normal motion) | 2 per ball (26 total) |
| Stars | `src/components/canvas/Stars.jsx` | 1 | always | Yes (`useFrame` scalar rotation) | 1 |
| Comet | `src/components/canvas/Comet.jsx` | **0 (CSS/DOM overlay)** | n/a | CSS animation | 0 |

**Actual counts:** Desktop **16 canvases / 16 WebGL2 / 0 WebGL1** (1 computer + 13 balls + 1 stars + 1 Earth); Mobile **15 canvases / 15 WebGL2 / 0 WebGL1** (computer unmounted by existing approved policy; all 13 balls present). Matches historical reference values.

---

## 6. Frameloop and Scheduler Findings

- Verified directly in `@react-three/fiber` 9.8.2 (`dist/events-98e95d43.cjs.prod.js:8794-8856`): **one global `requestAnimationFrame` loop** iterates `_roots.values()`; each active root calls `state.gl.render` once per tick. Multiple `<Canvas>` components do **not** create independent browser rAF loops.
- Observed rAF wrapper callbacks: 1200 / 10 s = 2 global rAF callbacks per frame (R3F loop + one other animation loop).
- **Zero avoidable allocations in project `useFrame` code**: only `Stars.jsx:14-18` exists in project source, performing scalar subtraction on `ref.current.rotation`.
- `DemandLoopKick` (`Ball.jsx:13-18`) calls `invalidate(2)` once on mount / preference change — necessary to resume demand loops after reduced-motion is disabled. No per-frame redundant invalidation.
- Drei `OrbitControls` calls `controls.update()` every frame in 14 canvases; required for Earth autoRotate and pointer interaction. Not redundant.

---

## 7. Diagnostics and Confirmed Bottlenecks

### 7.1 CPU (CDP `Performance.getMetrics`, instrumented 10 s windows)

| Profile | Scenario | TaskDuration (s) | ScriptDuration (s) | LayoutDuration (s) | RecalcStyleDuration (s) | rAF ticks |
|---|---|---|---|---|---|---|
| Desktop | Hero | 2.586 | 0.420 | 0.125 | 0.920 | 1200 |
| Desktop | Tech | 9.230 | 0.803 | 0.082 | 0.725 | 1074 |
| Desktop | Contact | 10.049 | 0.334 | 0.044 | 0.330 | 438 |
| Mobile | Hero | 1.967 | 0.319 | 0.091 | 0.743 | 1200 |
| Mobile | Tech | 8.746 | 0.797 | 0.099 | 0.786 | 1198 |
| Mobile | Contact | 9.939 | 0.596 | 0.077 | 0.643 | 946 |

**Interpretation:** TaskDuration is ~9–10 s per 10 s at Tech/Contact while ScriptDuration stays below 1 s. Dominant work is WebGL rasterization/compositing in the software SwiftShader backend across 15–16 required contexts, not JavaScript scheduling.

### 7.2 WebGL draw-call and resource diagnostics (instrumented 5 s windows)

| Profile | Scenario | Total draws | Global rAF ticks | Draws/frame | New textures/buffers/programs |
|---|---|---|---|---|---|
| Desktop | Hero | 302 | 302 | 1 (Stars) | 0 / 0 / 0 |
| Desktop | Tech | 7155 | 265 | 27 (13×2 balls + Stars) | 0 / 0 / 0 |
| Desktop | Contact | 3219 | 111 | 29 (+ Earth) | 0 / 0 / 0 |
| Mobile | Hero | 301 | 301 | 1 (Stars) | 0 / 0 / 0 |
| Mobile | Tech | 8127 | 301 | 27 | 0 / 0 / 0 |
| Mobile | Contact | 6641 | 229 | 29 | 0 / 0 / 0 |

Zero GL resource creation during steady-state 5 s windows — no repeated geometry, texture, shader or program construction.

### 7.3 GPU timing
**BLOCKED / NOT TESTED:** `EXT_disjoint_timer_query_webgl2` unavailable on ANGLE SwiftShader. CPU timing is not substituted for GPU timing; hardware acceleration is not claimed from WebGL2 availability.

---

## 8. Candidate Dispositions

| ID | Candidate | Classification | Disposition |
|---|---|---|---|
| P13C-C01 | Per-frame `useFrame` allocations | REJECTED (not present) | NO CHANGE REQUIRED |
| P13C-C02 | Earth repeated traversal / config | REJECTED | NO CHANGE REQUIRED |
| P13C-C03 | Cross-context geometry/material/texture sharing | REJECTED | REJECTED (JS sharing ≠ GPU sharing across 16 contexts; ownership/disposal risk) |
| P13C-C04 | Shared Canvas / Drei View / scissor architecture | UNVERIFIED | DEFERRED (Phase 13D / isolated PoC; Phase 07CD parity risks unresolved) |
| P13C-C05 | Remove `preserveDrawingBuffer` | REJECTED | REJECTED (breaks `canvas.toDataURL()` motion verification) |
| P13C-C06 | Disable shadows / antialias / reduce DPR | REJECTED | REJECTED (prohibited visual degradation) |
| P13C-C07 | Stars buffer / rotation | REJECTED | NO CHANGE REQUIRED |
| P13C-C08 | Demand frameloop for animated scenes | REJECTED | REJECTED (prohibited animation pausing) |

**Accepted production rendering changes: none.** This is a legitimate profiling-only outcome under Section 15 of the Phase 13C authorization.

---

## 9. Performance and Bundle Comparison

No accepted production rendering changes; final build is byte-identical to the reused Phase 13B final baseline. Full recalculated startup and per-scenario animation statistics (median, mean, P95, P99, max, rAF callback frequency, >17 / >33.3 / >50 ms percentages, scenario long-task count and overlap) are in `docs/Reports/Phase_13C_Evidence/performance-comparison.json`. rAF callback frequency is **not** rendered GPU FPS.

| Bundle metric | Baseline (13B final) | Phase 13C final | Delta |
|---|---|---|---|
| Emitted JS/CSS files | 7 | 7 | 0 |
| Total JS raw | 1,455,730 B | 1,455,730 B | 0 |
| Total JS gzip | 414,874 B | 414,874 B | 0 |
| Entry JS | `index-fg7bQYtI.js` (101,633 B / 35,108 B gzip) | identical | 0 |
| Dynamic EmailJS chunk | `es-DoHG4M1B.js` (deferred) | identical | 0 |

---

## 10. Preservation, Testing and Verification

- **Animation preservation:** all 31 families preserved; 13 technology balls on desktop and mobile; Earth, computer, stars, comet, green typewriter, timeline, hover, tilt, borders and entrance effects unchanged. No new restrictions.
- **Lint:** `npm run lint` — 0 warnings.
- **Build:** `npm run build` — production successful; 7 emitted JS/CSS files byte-identical to baseline.
- **Unit + component tests:** `npm run test:unit` — 37/37 PASS (including 11 profiling math and 2 contact render isolation).
- **Browser regression suite:** `npx playwright test --workers=1 --retries=0` — **133/133 PASS** on the verified final production preview, 0 failed, 0 skipped, 0 blocked, 0 retries. Total discovered tests: 170 (37 unit + component + 133 browser).
- **Assets and dependencies:** no original assets modified or deleted; no dependency changes.
- **Visual parity:** production source unchanged → visual identity identical. Screenshot capture was not repeated against an identical build.

---

## 11. Phase 13D Handoff and Remaining Limitations

### Phase 13D priorities
- Renderer lifecycle, resource disposal, geometry/material/texture ownership and shared-resource lifetime
- Context recovery, listener/observer/timer cleanup, repeated mount/unmount and long-duration memory stability
- Isolated shared-renderer proof of concept with complete parity verification (P13C-C04)
- CPU vs GPU workload separation with hardware GPU timing where available

### Carried-forward limitations (appropriate future phases)
- Actual Chrome zoom at seven levels (NOT TESTED — not genuine browser zoom)
- DPR variants 1.25 / 1.5 / 2 / 3 (NOT TESTED; DPR 1 verified)
- Touch/mouse/keyboard combinations and intermediate responsive geometry
- Physical-device testing and GPU memory profiling (BLOCKED in headless SwiftShader)
- Lighthouse and TBT measurements
- Historical per-chunk bundle-hash reconciliation and OD-21 cumulative architecture performance comparison
- Comet owner visual acceptance (PENDING)

---

## 12. Git and Deployment Status

- Committed deliverables: 11 Phase 13C evidence files, Phase 13C completion report, required active documentation updates, plus the 4 reconciled untracked Phase 13B essential files.
- No production rendering-source changes; no dependency changes; no branch creation; no force push; **no production deployment**.
- Remaining untracked files: unrelated Phase 13A relics and temporary investigation utilities (`ABOUT_TIME`, `CONFIRMED`, `DONE`, `PHASE_13A-R2_FINAL.txt`, `PHASE_13A-R2_SUMMARY.txt`, `REPORTCARD`, `docs/Reports/Phase_13B_Evidence/corrected-smoke.json`, `profiling-smoke.json`, root-level `.cjs` extraction/validation scripts, `scripts/compare-baselines.mjs`, `scripts/extract-*.mjs`, `scripts/swap-contact-source.mjs`, `scripts/validate-profiler-output.mjs`, `scripts/write-bundle-inventory.mjs`, `tests/unit/validate-corrected-smoke.cjs`).

---

## 13. Recommendation on Phase 13D Readiness

Phase 13D is **ready for scoped investigation** of lifecycle/resource management and an isolated shared-renderer proof of concept, **not** for broad renderer replacement. Explicit owner authorization is required.
