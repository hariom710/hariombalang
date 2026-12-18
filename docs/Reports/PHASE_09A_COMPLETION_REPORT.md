# PHASE 09A — Comprehensive Loading Performance Profiling and Critical Rendering Path Analysis

## 1. Phase completion status

PHASE 09A COMPLETE. Actual controlled benchmarks (6 configurations × 3 runs = 18 runs), network waterfalls, CPU profile, navigation scenarios and critical-path measurements were executed against a verified production build. This is a profiling-only phase: no runtime changes, no code splitting, no progressive loading, no animation or asset changes. Stop for owner review before Phase 09B.

## 2. Phase 08D final closure status (verified gate)

- Local HEAD `89c646465e4e996f46e03748038b22923cd06ffe`, origin/main identical. Phase 08D commit `89c6464` present; `git status` clean of Phase 08D work.
- Phase 08D results confirmed from actual evidence: 19/19 unit tests, 98/98 browser tests (background output file inspected, `98 passed (6.2m)`), 0 lint errors, 0 audit vulnerabilities.
- Font optimization: unused Poppins weights 100/200/300 removed; stylesheet 10,910→7,272 raw bytes (663→580 gzip), 83 bytes gzip saved; typography verified identical.
- README.md was updated in the separate owner-authorized commit `f0432fe`; preserved, not reverted. SHA256 `9E71563135356752576137D08E0C55AFB48CE5DF28FE886A8DF6555F31EFFCD2`.

## 3. Actual starting repository state

Working dir `D:\projets\hariombalang`; branch main; HEAD `89c6464`; synchronized with origin. Unstaged `playwright.config.js` (owner modification, protected, not staged). Three pre-existing untracked paths preserved (`PHASE_07CD_COMPLETION_REPORT.md`, `Phase_05GH_COMPLETION_REPORT.md`, `Phase_05GH_Evidence/`). Node v22.21.1, npm 11.11.0.

## 4. Benchmark environment

| Item | Value |
|---|---|
| OS | Windows_NT 10.0.26300 (win32 x64) |
| CPU | AMD Ryzen 5 5600H with Radeon Graphics, 12 logical cores |
| System memory | 7.3 GB |
| Node / npm | v22.21.1 / 11.11.0 |
| Browser | Chrome 159.0.8154.59 (Playwright channel chrome, headless) |
| Graphics | Software/virtualized headless WebGL renderer (SwiftShader-class); not a physical GPU |
| Production build | Vite 8.4.4, built in 2.79s; 1065 modules transformed |
| Build identity | index.html 4.44 kB; JS `index-H2yu9r8w.js`, `three-Dr5Q3jIs.js`, `vendor-Ysn8LwUg.js`, `motion--4TosrR-.js`, `rolldown-runtime-Dd404Og2.js`; CSS `index-nks9mvy2.css` |
| Preview URL | `http://localhost:4180/` (existing owner preview, HTTP 200, serves verified fresh build — confirmed 6-weight font, `index-H2yu9r8w.js`) |
| Configurations | Desktop 1440×900 DPR1; Mobile 390×844 DPR2; throttled 1.6 Mbps down / 750 Kbps up / 150 ms latency / 4× CPU |
| Cache | cold = cache cleared + cache disabled; warm = cache enabled after cold prime |
| Motion | no-preference (normal) for all runs |
| Runs | 3 per configuration, medians reported below |

Limitation: mobile configurations are viewport/DPR/network/CPU emulation of desktop Chrome, NOT physical mobile-device testing. Headless WebGL uses software rendering; GPU timing is not representative of real hardware.

## 5–10. Controlled measurements (medians of 3 runs)

| Config | FCP | LCP | CLS | TTFB | DCL | Load | Requests | Transfer | Long tasks | WebGL contexts | First WebGL |
|---|---|---|---|---|---|---|---|---|---|---|---|
| A Desktop cold | 644 ms | 644 ms | 0.002 | 9 ms | 376 ms | 377 ms | 76 | 20,322 KB | 10 / 1,979 ms | 16 | 741 ms |
| B Desktop warm | 584 ms | 584 ms | 0.002 | 7 ms | 337 ms | 337 ms | 76 | 20,322 KB | 10 / 1,633 ms | 16 | 693 ms |
| C Mobile cold | 596 ms | 596 ms | 0.005 | 6 ms | 335 ms | 336 ms | 21 | 4,816 KB | 6 / 1,218 ms | 15 | 731 ms |
| D Mobile warm | 576 ms | 576 ms | 0.005 | 6 ms | 339 ms | 341 ms | 21 | 4,816 KB | 7 / 1,192 ms | 15 | 711 ms |
| E Throttled desktop cold | 3,948 ms | 3,948 ms | 0.002 | 154 ms | 2,848 ms | 2,855 ms | 18 | 725 KB* | 14 / 3,304 ms | 16 | 4,472 ms |
| F Throttled mobile cold | 4,012 ms | 4,012 ms | 0.005 | 154 ms | 2,862 ms | 2,869 ms | 16 | 675 KB* | 13 / 3,413 ms | 15 | 4,545 ms |

\* Throttled transfer figures reflect resources completed within the fixed capture window; model/texture requests remained in flight at capture end (see evidence JSON). FCP/LCP targets (1.8 s / 2.5 s) are met in unthrottled conditions and missed under the 1.6 Mbps/4× CPU profile — expected for an uncompressed ~20 MB desktop load; no claim of improvement is made here.

LCP element (all configs): the hero heading block `DIV.sm:px-16 px-6 absolute inset-0 top-[120px...]` (text, not the background image). FCP = LCP in every run.

## 11–16. Network and transfer evidence (CDP waterfall, cold runs)

| Category | Desktop cold (count / KB) | Mobile cold (count / KB) |
|---|---|---|
| Document | 1 / ~2 | 1 / ~2 |
| Stylesheet (local CSS + Google Fonts CSS) | 2 / ~8 | 2 / ~8 |
| JavaScript (5 chunks) | 5 / 407 | 5 / 407 |
| Fonts (9 WOFF2 + CSS) | 10 / 64 | 10 / 64 |
| Images (project/cert/hero/logo/icons) | 12 / 1,505 | 10 / 1,455 |
| Models (2 GLTF + 2 BIN) | 4 / 7,548 | 2 / 1,621 |
| Textures | 53 / 10,853 | 2 / 1,326 |
| Total | 86 requests / ~20,322 KB | 31 requests / ~4,816 KB |

Largest desktop resources: `desktop_pc/scene.bin` 4,182 KB, `Material_baseColor.jpeg` 2,859 KB, `desktop_pc/scene.gltf` 1,745 KB, `Material.074_25_baseColor.jpeg` 1,692 KB, `planet/scene.bin` 1,611 KB, `herobg.png` 909 KB, `Clouds_baseColor.png` 713 KB, `Material_metallicRoughness.png` 640 KB, `Planet_baseColor.png` 613 KB.

Font transfer: 9 WOFF2 files totaling 63,464 bytes + stylesheet ~1,054 bytes (= Phase 08D measurement). Model transfer: 7,548 KB desktop / 1,621 KB mobile. Texture transfer: 10,853 KB desktop / 1,326 KB mobile. Initial JS transfer: 406–407 KB across 5 chunks (three 255 KB, vendor 78–80 KB, motion 38 KB, index 34 KB, runtime 1 KB).

## 10. User-visible readiness milestones (Performance API + DOM/canvas instrumentation)

| Milestone | Desktop cold | Mobile cold | Throttled mobile cold |
|---|---|---|---|
| Navbar / first H1 in DOM & visible | 570 ms | 455 ms | 3,327 ms |
| LCP (hero heading block) | 920 ms (detail run) / 644 ms median FCP | 668 ms detail / 596 ms median | 4,032 ms |
| First WebGL context created | 856 ms | 783 ms | 4,441 ms |
| WebGL contexts at readiness | 16 desktop / 15 mobile | 15 | 15 |
| Hero background CSS image request | 549 ms | 431 ms | in flight at capture end |

Distinctions honored: resource download (Resource Timing) ≠ decoded ≠ React mount ≠ Three.js init ≠ first frame ≠ visible animation ≠ interaction ready. The profiler recorded request start/duration and context-creation times, not a per-frame visual content analysis; first-frame rendering is inferred from context creation + LCP, reported as such.

## 12. Initial viewport vs complete website

- Initial navigation (desktop cold): 76–86 requests; the full page's models, textures and offscreen images are requested during initial load, not deferred to section approach.
- Offscreen requests counted (detail runs): desktop 57 requests / 18,403 KB; mobile 4 requests / 2,947 KB; throttled mobile 1 request / 10 KB (rest in flight).
- Complete-page traversal (rapid scroll to bottom): +9 image requests. Direct `#contact`: +7 (logo + 6 certificate images). Direct `#tech`: +4 (logo + 3 project images). Navbar section click: +0. Live resize: +0 (canvas count 16↔15 as mobile computer is hidden). These are documented in `navigation-data.json`.

## 13. JavaScript bundle analysis

| Chunk | Raw KB | Gzip KB | Role |
|---|---|---|---|
| three-Dr5Q3jIs.js | 976.86 | 263.28 | Three.js + GLTFLoader + R3F runtime |
| vendor-Ysn8LwUg.js | 254.20 | 80.54 | React, ReactDOM, router, general deps |
| motion--4TosrR-.js | 120.51 | 38.99 | Framer Motion |
| index-H2yu9r8w.js | 97.67 | 34.42 | Application code |
| rolldown-runtime | 1.05 | 0.57 | Module runtime |
| Total | 1,450.29 | 417.80 | Loaded and initialized immediately |

Vite emits modulepreload links for all chunks; the entire application is loaded/evaluated at startup. No duplicate module inclusion observed. Code splitting is deferred to Phase 09B (not implemented here).

## 14. Critical rendering path (observed)

HTML (TTFB 6–13 ms) → local CSS 7.3 KB + render-blocking Google Fonts CSS (~370 ms throttled) → 5 JS module chunks (three.js 2,256 ms download under throttle) → React mount → H1 visible (455–570 ms unthrottled) → hero background request (~430–550 ms) → WebGL context creation (~740–860 ms) → model/texture fetches begin (~1,000–1,800 ms) → offscreen images alongside. Under 4× CPU/1.6 Mbps, first WebGL at ~4,440 ms and LCP ~4,000 ms. The hero text is not blocked by models, but model/texture/shader work competes for main thread immediately (long tasks 1,600–3,400 ms cumulative). Diagram: `HTML → CSS+FontCSS → JS chunks → React → H1/LCP → [hero bg ∥ WebGL init → models/textures/shaders] → sections`.

## 15–19. Hero, offscreen, technology-ball, Earth and image profiling

- Hero: background PNG 909 KB requested via CSS at ~430–550 ms; computer model/textures (desktop) begin ~1,000–1,500 ms; first WebGL ~740–860 ms. On mobile the computer canvas is hidden (`ComputersCanvas` returns null) but Earth model/textures still load (~1.6 MB + 1.3 MB) at initial load because the Earth canvas mounts immediately.
- Technology balls: 13 desktop + 13 mobile SVG/PNG decals initialize with their canvases; 16/15 total WebGL contexts created before first interaction. SVG data URLs dominate ball textures and are generated at runtime (no network cost), but add CPU/decode work within the WebGL init window.
- Earth: `planet/scene.gltf` (10 KB) + `scene.bin` (1,611 KB) + 2 textures (1,326 KB) fetched at initial load on both desktop and mobile, before the contact section approaches the viewport. Automatic rotation initialized at scene setup.
- Images: project/certificate images are requested at initial load on desktop (12 images, 1,505 KB); under direct hash navigation or rapid scroll, additional image requests fire. No `loading="lazy"` observed; no width/height reservation on many cards (CLS small but nonzero: 0.002 desktop, 0.005 mobile).

## 20. Font verification

Reuses Phase 08D evidence; no reopening. 9 WOFF2 weights (400/500/600/700/800/900 with latin+latin-ext subsets) + 1 CSS request, 64 KB total. Removed weights remain unnecessary. `display=swap` and preconnects present.

## 21. Main-thread bottlenecks (CPU profile)

Top self-time (5.3 s sample): `(program)` 1,591 ms; `getProgramInfoLog` 1,483 ms; `texSubImage2D` 450 ms; `getContext` 121 ms; `getExtension` 67/49 ms; GC 52 ms; `setSize` (three.js) ~98 ms combined; Framer Motion functions ~76 ms; three.js `render` 14 ms. Dominant cost is WebGL shader/program validation, texture upload and context creation across 16 contexts — graphics initialization, not animation runtime. Sampled self-time is not exact GPU time.

## 22. Graphics and memory

16 desktop / 15 mobile WebGL contexts (matches baseline). JS heap ~36 MB desktop / ~21 MB mobile cold. 16 canvases desktop / 15 mobile. No context-loss events during profiling. Renderer.info counters not used as VRAM; estimated texture storage not reported as measured VRAM.

## 23. Cache and duplicate requests

Warm vs cold: FCP improves 644→584 ms desktop, 596→576 ms mobile; long-task time drops ~350 ms desktop. `logo.svg` requested 3× in prior Phase 08D capture (2× HTTP 304); model loader cache and hashed assets otherwise prevent duplicates. No service worker introduced.

## 24. Navigation scenarios

Covered: normal load, direct `#contact` (+7), direct `#tech` (+4), rapid scroll (+9), navbar click (+0), live resize both directions (+0). Fast/direct navigation triggers image requests on demand rather than preloading; this must be handled by any future scheduling strategy to avoid blank sections.

## 25. Slow-network / failure behavior

Under throttling, hero text renders ~3.3 s, first WebGL ~4.4 s; canvas loaders (Suspense fallback) are the existing indicators; no blank-image failures observed; model requests remained in flight at capture window end. WebGL recovery/reduced-motion behavior reused from Phase 08D e2e (98 tests passed). No application behavior modified; no real EmailJS calls (external contact endpoint blocked in profiler).

## 26–27. Loading strategy evaluation and proposed architecture (research only)

A eager (current): simplest, ~20 MB desktop initial, highest readiness contention. B critical-resource prioritization: high benefit, low animation risk. C section-based code splitting: high benefit for JS, medium complexity. D viewport-aware preparation: high benefit for 53 textures + 4 models, requires careful fast-scroll/direct-nav handling. E navigation-intent preparation: complements D. F coordinated background loading: medium benefit. G caching/dedup: low-medium. H hosting compression/CDN: high potential, no runtime risk, requires owner/deployment decision. Adaptive priority groups: P1 HTML/CSS/core JS/fonts/navbar/hero text; P2 hero bg, Stars, typewriter, computer; P3 upcoming sections/nav targets; P4 remaining background prep — adapted to viewport, intent, and measured conditions, never a fixed blind sequence. All protected animations must remain available; preloading (not unmounting) scenes; no static substitutes; reject any strategy that changes observable animation.

## 28. Animation-preserving progressive loading design

Future preparation must keep all 13 balls, Earth rotation, computer interaction, Stars, timeline light, scroll entrances, Tilt/hover active. Preload resources before section visibility with margin for rapid scroll/direct hash; distinguish preloading from mounting; do not unmount initialized scenes on viewport exit if it resets state. Any observable animation change requires owner approval.

## 29. Prioritized opportunity register (IDs, evidence-based)

| ID | Opportunity | Source | Impact | Confidence | Risk | Phase |
|---|---|---|---|---|---|---|
| P09-01 | Defer desktop computer model/textures (7.5 MB models + ~10.8 MB textures) until hero ready / viewport approach | `Computers.jsx` useGLTF + Preload | High (measured 18 MB offscreen) | High | Animation: keep scene available on approach | 09C/09D |
| P09-02 | Defer Earth model/textures (~2.9 MB) until contact approach | `Earth.jsx` useGLTF + Preload | High (measured initial load) | High | Must rotate on arrival | 09C/09D |
| P09-03 | Code-split Three.js/R3F/drei (263 KB gzip) from initial critical JS | Vite chunks, `App.jsx` imports | High | Medium | R3F canvas mount timing | 09B |
| P09-04 | Hero background 909 KB fetch priority / earlier discovery | `tailwind.config.js` hero-pattern | Medium | High | Visual parity | 09B |
| P09-05 | Image `loading="lazy"` + dimension reservation for projects/certs | `Works.jsx`, `Certificates.jsx` | Medium | High | CLS/nav fast-scroll | 09C/09D |
| P09-06 | Stagger WebGL context creation to reduce 1,483 ms shader-log cost | Canvas mount in `canvas/*` | High | Medium | Must preserve all canvases/animations | 09C |
| P09-07 | Eliminate duplicate `logo.svg` (3× / 2× 304) | `index.html`, `Navbar.jsx` | Low | High | None | 09E |
| P09-08 | Hosting Brotli/gzip + immutable caching for hashed assets | deployment config (owner decision) | High | Medium | Requires owner hosting approval | 09E |
| P09-09 | Font preload of the single critical 400/900 weights | `index.html` | Low | Medium | FOUT/CLS | 09E |
| R-01 | Blur/placeholder images, lower texture/model quality, animation disabling | — | Rejected | — | Violates permanent requirements | Rejected |

## 30. Performance targets (from evidence, not guarantees)

FCP ≤1.8 s (met unthrottled, 584–644 ms; missed throttled 3.9–4.0 s), LCP ≤2.5 s (same), CLS ≤0.1 (met, 0.002–0.005), TBT ≤200 ms (long-task total 1.2–3.4 s — not met; target for 09B–09F). Project-specific baselines to beat: initial viewport transfer 20.3 MB desktop / 4.8 MB mobile; initial JS 407 KB; hero text 455–570 ms unthrottled; first WebGL 741–856 ms; desktop computer first render after ~1.0–1.5 s; Earth readiness ~1.8–3.1 s; duplicate requests ≥3 (`logo.svg`). No quality sacrificed for targets.

## 31. Phase 09 implementation roadmap handoffs

09B: critical CSS/JS, module preload prioritization, hero readiness — files `index.html`, `tailwind.config.js`, `vite.config.js`; acceptance FCP/LCP maintained or improved, all animations present, 117 tests pass. 09C: viewport/navigation-aware scheduling — `App.jsx`, `hoc/SectionWrapper.jsx`, `canvas/*`; acceptance no blank sections on fast scroll/direct hash. 09D: model/texture/image coordination — `Computers.jsx`, `Earth.jsx`, `Works.jsx`, `Certificates.jsx`; acceptance 13 balls + Earth rotation + computer interaction intact. 09E: caching/dedup, hosting compression (owner approval) — no runtime service worker without authorization. 09F: integrated before/after benchmark + full regression. Each needs rollback via git revert of the specific commit and animation-preservation verification.

## 32. Verification performed

Fresh production build EXIT=0; preview HTTP 200 serving verified bundle; 117/117 tests reused from Phase 08D (source/deps unchanged); 0 lint errors; 0 audit vulnerabilities (full + production); original assets unchanged; A01–A31 implemented, A04/A06/A22/A24/A25 remain PARTIAL; reduced-motion and WebGL recovery verified in Phase 08D e2e; no production deployment.

## 33. Exact changed files

`docs/Reports/PHASE_09A_COMPLETION_REPORT.md`, `docs/Reports/Phase_09A_Evidence/` (benchmark-data.json, detail-data.json, navigation-data.json, cpu-profile-summary.md), `tools/phase09a-profile.cjs`, `tools/phase09a-detail.cjs`, `tools/phase09a-nav.cjs`, `tools/phase09a-summarize.cjs`, `tools/phase09a-detailsum.cjs`, `tools/phase09a-agg.cjs`. No application source, config, asset or dependency changed.

## 34. Documentation and evidence paths

Report and evidence as above. Roadmap/progress registers intentionally not rewritten: no AGENTS.md or historical document modified; findings are consolidated here for owner review.

## 35–40. Git, preview, limitations, readiness

Commit created in this closure step; hashes in final report. Preview `http://localhost:4180/`, Chrome 159, build `index-H2yu9r8w.js`. Limitations: emulated mobile/throttling, headless software WebGL, no real-user field data, FCP/LCP from PerformanceObserver but no Lighthouse performance score (tool does not benchmark), BRT/TBT derived from long tasks not Lighthouse, throttled transfer window incomplete. Phase 09B not started; ready on owner approval.
