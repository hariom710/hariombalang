# Phase 00B Baseline Report — Responsive, Graphics and Performance

**Version:** 1.0
**Date:** 2026-12-15
**Baseline commit:** `a7af6ffc2f3fb9d994074609d1bad42278a11597`
**Mode:** local production build served by `vite preview` at `http://localhost:4173/` (development server on `5174` was started but all reported measurements are from production preview)
**Result classification:** PASS | FAIL | BLOCKED | NOT TESTED | NOT APPLICABLE

---

## 1. Phase completion status

**COMPLETE WITH LIMITATIONS.** All R01–R19 viewport checkpoints, live viewport transitions, runtime animation sampling, WebGL diagnostics, functional smoke checks, a production build and representative loading measurements were executed. Native browser zoom, Lighthouse performance score, GPU utilization, field INP, physical-device performance and draw-call/triangle counts were not measurable with the available tooling. Website defects were confirmed; the baseline phase can complete with defects.

## 2. Repository and runtime environment

| Item | Value |
|---|---|
| Repository root | `D:\projets\hariombalang` |
| Branch / HEAD | `main` / `a7af6ff` |
| Starting status | Approved documentation changes + 12 historical relocations; source/config clean |
| Node / npm | 22.21.1 / 11.11.0 |
| OS | Windows 11 Home Single Language 10.0.26300 |
| RAM | ~7.34 GB visible total |
| GPU | ANGLE (AMD Radeon(TM) Graphics, Direct3D11) |
| Browser | Chromium via Playwright and OpenCode browser MCP; exact version NOT TESTED |
| Viewport / DPR | 1280×720 DPR 1 for desktop baseline; 390×844 DPR 1 for emulated mobile |
| Emulation | CPU 4×, 150 ms latency, 160 kbps down / 75 kbps up for one cold mobile run |
| Cache | Cold runs had `Network.setCacheDisabled`; warm run did not |
| Build mode | Production preview (`vite build` → temp dir → `vite preview`) |

## 3. Browser capability and permission results

| Capability | Result | Evidence |
|---|---|---|
| Navigation | PASS | `browser_navigate` to preview URL |
| Viewport resizing | PASS | `browser_resize` across all 19 widths |
| Device emulation | PARTIAL | viewport + CDP CPU/network throttling worked; DPR emulation NOT TESTED |
| Screenshots | PASS | previous `Permission denied: edit` failure revalidated — Playwright `browser_take_screenshot` succeeded |
| JavaScript evaluation | PASS | in-page metrics and async sampling |
| Console / network inspection | PASS | saved to `console-final.log`, `network-final.log` |
| CDP | PASS | `Network.setCacheDisabled`, `Network.emulateNetworkConditions`, `Emulation.setCPUThrottlingRate` |
| WebGL diagnostics | PASS | context creation, renderer string, context-loss counting |
| Lighthouse | PASS | a11y 0.85, best-practices 1.0, SEO 1.0; no performance score offered by tool; report copied to `lighthouse.json` |
| Performance traces | NOT TESTED | not required after equivalent CDP/PerformanceObserver metrics were obtained |
| Native browser zoom | BLOCKED | available tools resize viewports; no native zoom control; viewport resizing was not reported as zoom |

## 4. Responsive matrix (R01–R19)

| Width | Page overflow | DOM canvases | Notes |
|---|---|---|---|
| 320 | +21 px | 8 | horizontal overflow; mobile layout |
| 360 | +21 px | 8 | same |
| 375 | +21 px | 8 | same |
| 390 | +21 px | 8 | same |
| 414 | +21 px | 8 | same |
| 430 | +21 px | 8 | same |
| 480 | +21 px | 8 | same |
| 600 | +21 px | 8 | same |
| 768 | 0 | 8 | at `max-width:768px` boundary |
| 820 | 0 | 16 | computer + 13 balls mount |
| 912–2560 | 0 | 16 | at 2560 Earth canvas extends ~371 px past viewport but page scroll is suppressed |
| 3840 | 0 | 16 | no reported overflow |

All required IDs `hero, about, work, tech, works, certificates, profiles, contact, footer` were present at every width. Broken images: 0 at every width. Screenshots: `mobile-390.png`, `desktop-1440.png`, `ultrawide-2560.png`. Intermediate/boundary widths 449/451/767/769 were also exercised during transition testing.

## 5. Live transitions and zoom

Sequence: 1280→390→820→1280→449→451→767→769→1280→1920→1280.

- `performance.getEntriesByType('navigation').length` stayed **1**: no page reload.
- Canvas count changed only at the 768/769 boundary: 8 → 16 → 8 → 16 as expected from existing `matchMedia` behavior.
- **8 `webglcontextlost` events** were observed when 8 canvases unmounted crossing to mobile; no restore event was captured.
- JS heap ranged 38–55 MB during transitions with no monotonic growth over 11 steps.
- Native browser zoom at 80/90/100/110/125/150/200%: **BLOCKED** (tool limitation); viewport-based reflow at all widths was still verified.

## 6. Animation A01–A31 verification summary

| Family | Runtime observation | Result |
|---|---|---|
| A01 Typewriter | text changed from “Cloud & DevOps En…” to “Learn…” in 1.4 s | PASS |
| A02 Scroll dot | inline transform changed (y 9.84 → 13.53) | PASS |
| A19/A20 CSS keyframes | 56 running CSS animations; names include `edu-node-breathe`, `edu-holographic`, `edu-border-pulse`, `edu-badge-shine` | PASS |
| A21 Rotating borders | conic-gradient element transform changed | PASS |
| A03–A18, A22–A24, A29–A31 | source-confirmed but not individually sampled in this phase | NOT TESTED |
| A25 Computer / A26 balls | canvas counts confirm mounting behavior (1/13 desktop, 0/6 mobile) | PARTIAL |
| A27 Earth / A28 Stars | canvases present and WebGL2 contexts active; rotation/point density not sampled | PARTIAL |
| Reduced motion | with `prefers-reduced-motion: reduce` emulated, 56 animations still ran and typewriter/dot/border still changed | FAIL (ignored, consistent with FE-I-08) |

Default animation behavior was not modified. Static screenshots were not treated as animation proof.

## 7. WebGL and graphics findings

- 16 DOM canvases and **16 successfully created WebGL2 contexts** at desktop; 8 canvases / 8 contexts at ≤768 px. DOM count and initialized-context count matched, but driver-level GPU resource usage and active render-context count were not independently measurable.
- Renderer string: `ANGLE (AMD Radeon(TM) Graphics (0x00001638) Direct3D11 …)`.
- Console (production preview): 1 error — `THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN`; warnings — `WebGL: INVALID_VALUE: texSubImage2D: bad image data` (2×) and `GL_INVALID_OPERATION … Texture is immutable` (2×).
- Star defect: `Stars.jsx:10` allocates `Float32Array(5000)` while `Points` uses `stride={3}`; maath writes 3 floats per point, so ~1,666 valid points are produced. **Intended visual density is not established**; 5,000 points is not assumed to be the target.
- Draw calls, triangles, texture allocation and sustained GPU utilization: NOT TESTED.

## 8. Mobile 3D restoration feasibility

| Approach | Classification | Basis |
|---|---|---|
| Directly mount computer + 13 balls at ≤768 px | Promising but unverified | Would reach 16 WebGL contexts on mobile, matching the desktop count; no per-context budget evidence on target devices. |
| Shared R3F renderer / `View` with multiple scenes | Promising but unverified | Could reduce contexts while preserving scenes; requires isolated proof of concept and visual/interaction parity. |
| Geometry/material/texture reuse and instancing | Promising but unverified | Source shows per-ball canvas and per-texture loading; benefit unmeasured. |
| Static replacements for any ball/computer | Unsuitable | Violates owner animation preservation and OD-05/OD-06. |

Existing restrictions: computer unmounted at ≤768 px (`Computers.jsx:59`), 6 balls animated + 7 static icons (`Tech.jsx:6,23–31`). No restoration was implemented.

## 9. Performance measurements

| Condition | FCP | LCP | CLS | TTFB | DCL / load | Requests | Transfer | Long tasks |
|---|---|---|---|---|---|---|---|---|
| Desktop cold, local, no throttle | 428 ms | 428 ms | 0.0004 | 9 ms | 305 / 307 ms | 90 | 19.8 MB | 215, 949 ms |
| Desktop warm, local | 320 ms | 320 ms | 0 | 12 ms | 157 / 158 ms | 105 | 1.22 MB | 101, 157, 646 ms |
| 390×844, DPR 1, 150 ms, 160 kbps, CPU ×4, cold | 3384 ms | 3384 ms | 0.0103 | 153 ms | 2947 / 2951 ms | 30 | 0.62 MB | 28 long tasks |

Single run per condition; laboratory local-preview values, not field Core Web Vitals and not physical-device performance. FCP/LCP are early text paints and do not imply all 3D assets have loaded. No synthetic INP was reported.

## 10. Production build results

PASS — 15.08 s wall time, 1548 modules transformed, 104 output files, 23,369,028 bytes total. CSS 33.06 kB (gzip 7.14); entry JS 74.90 kB (25.92); motion 96.47 kB (32.59); vendor 152.62 kB (49.50); three 879.01 kB (240.87). Warning: chunk >500 kB. Browserslist data outdated; `eval` warnings from Chevrotain/Mediapipe dependencies. Build log: `Phase_00B_Evidence/build.log`.

## 11. Stability and resource measurements

- JS heap 38–55 MB across live resize sequence; 53 MB after cold desktop load, 80 MB after warm desktop reload (single samples, not leak proof).
- 8 context-loss events occurred at the mobile unmount boundary; no navigation reload and no observed page crash.
- Sustained long-duration session, repeated-scroll heap trend and frame-time distribution: NOT TESTED.

## 12. Functional smoke checks

| Check | Result |
|---|---|
| Nav anchor `#about` | PASS — scrollY 836 |
| Mobile menu open | PASS — `display: flex` |
| Escape closes mobile menu | FAIL — remained `flex` |
| Form labels / required fields | PASS — Name, Email, Message; all required |
| External link safety | PASS — 0 `target="_blank"` links missing `noopener` |
| Resume / project / certificate / profile link presence | PASS (DOM) |
| Contact message delivery | NOT TESTED — no EmailJS submission performed |

## 13. Confirmed defects and issue IDs

| ID | Defect | Classification |
|---|---|---|
| FE-I-01 | Stars NaN geometry confirmed in production preview; intended density unverified | FAIL / open |
| FE-I-02 | WebGL texture warnings confirmed (4 warnings) | FAIL / open |
| FE-I-03 | 16 desktop / 8 mobile WebGL contexts independently confirmed | FAIL / open |
| FE-I-08 | Reduced-motion preference ignored at runtime | FAIL / open |
| FE-I-18 | Context-loss handling lacks restoration; 8 loss events observed | FAIL / open |
| FE-I-27 | 21 px horizontal overflow at 320–600 px | FAIL / open |
| FE-I-28 | Earth canvas extends ~371 px beyond viewport at 2560 px | FAIL / open |
| FE-I-29 | Escape does not close mobile menu | FAIL / open |

## 14. Missing measurements and actual blockers

Native browser zoom; Lighthouse performance score (tool did not provide one); GPU utilization; frame-time distribution; field INP; physical-device performance; DPR emulation; draw calls/triangles; repeated cold-run medians; sustained-session memory trend. No permission failure blocked execution: screenshot and Lighthouse failures from earlier phases were revalidated as PASS.

## 15. Evidence file paths

All under `docs/Reports/Phase_00B_Evidence/`: `summary.json`, `environment.json`, `build.log`, `console-initial.log`, `console-final.log`, `network-initial.log`, `network-final.log`, `animations-normal.json`, `animations-reduced-motion.json`, `lighthouse.json`, `responsive-320.json` … `responsive-3840.json`, `desktop-4173.png`, `mobile-390.png`, `desktop-1440.png`, `ultrawide-2560.png`.

## 16. Updated register counts and statuses

- Responsive register: R01–R19 executed at primary widths; 320–600 FAIL (overflow), 768–3840 PASS; zoom cases BLOCKED.
- Animation register: 4 families PASS, 3 PARTIAL, remaining A01–A31 families NOT TESTED; reduced-motion FAIL added as FE-I-08 evidence.
- Test case register: 88 planned cases remain; executed cases updated with PASS/FAIL evidence, unexecuted cases remain NOT TESTED.
- Issue register: FE-I-27/28/29 added; FE-I-01/02/03/08/18 strengthened with new evidence.
- Implementation progress: Phase 00B COMPLETE WITH LIMITATIONS.

## 17. Source, asset and animation preservation verification

No source, asset, animation, dependency or configuration file was modified. Build output was written only to `%TEMP%\opencode\phase00b-build`. No animation was disabled or degraded during investigation; reduced-motion emulation was a test-only observer.

## 18. Starting and ending Git status

Unchanged apart from authorized documentation/evidence files: 12 approved historical path deletions, tracked `docs/MASTER_PROJECT_REQUIREMENTS.md` modification from Phase 01B, untracked active docs, `AGENTS.md`, `docs/Reports/` and `docs/Reports/Phase_00B_Evidence/`. No staging, commit, push or deployment.

## 19. Recommended Phase 02 testing infrastructure priorities

1. Playwright harness for the R01–R19 matrix and live resize, with overflow assertions (FE-I-27/28).
2. Animation-presence/timing suite for A01–A31, including explicit reduced-motion expectation tests (FE-I-08).
3. Console-error gate for NaN and WebGL warnings (FE-I-01/02).
4. WebGL context/context-loss instrumentation (FE-I-03/18).
5. Keyboard/mobile-menu accessibility tests including Escape (FE-I-29).
6. Mocked contact-form tests only; no real EmailJS sends.
7. Lighthouse CI for a11y/best-practices/SEO, with performance metrics treated separately.

**Skipped:** no source fixes, no mobile 3D restoration, no dependency installation, no deployment. Main residual risk: the 21 px mobile overflow and WebGL context count are confirmed but their root-cause fixes are outside this phase.
