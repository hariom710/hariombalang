## Final verification (read first)

- **Both requested documents were unavailable.** `docs/` does not exist in the worktree; glob for `*AUDIT*.md` returned no files. I used the Round 1–2 reports in conversation as the historical record, as instructed.
- **All 50 questions (101–150) are answered** below. **No source files, documentation files, configuration files, dependencies, or Git history were modified.** No branch changed, no commit/push/deploy, no real contact message submitted. Only temporary browser instrumentation and ignored artifacts (`dist/`, `.playwright-mcp/`) exist. Working tree remains clean at `7f3a0c9`.
- Delivered in conversation as instructed; I did not write files (Plan mode).

---

# Hariom Balang Portfolio — Round 3 Report (Questions 101–150)

## Section L — Frontend Architecture and Component Engineering

### Question 101 — Complete React Component Hierarchy

**Root chain (verified):** `index.html#root` → `src/main.jsx` → `React.StrictMode` → `<App/>` → `BrowserRouter` (only provider) → `div.relative.z-0.bg-primary`.

**Full tree:**
```
BrowserRouter                                   App.jsx:1,16,36
└─ div.relative.z-0.bg-primary                  App.jsx:17
   ├─ div.bg-hero-pattern                       App.jsx:18
   │  ├─ Navbar                                 Navbar.jsx:7
   │  │  ├─ Link to="/" (logo + name)           Navbar.jsx:17–30
   │  │  ├─ ul.hidden.sm:flex → navLinks×3 + Resume (desktop)
   │  │  └─ div.sm:hidden → img(menu/close) → dropdown ul×3 + Resume (mobile)
   │  └─ SectionWrapper(Hero,"hero")            Hero.jsx:59
   │     └─ Hero → Typewriter (7 roles) → ComputersCanvas → Canvas →
   │                Suspense → CanvasLoader + OrbitControls + Computers →
   │                <primitive gltf> ; scroll-dot motion.div
   ├─ SectionWrapper(About,"about")             About.jsx:295
   │  └─ About → [intro motion.div/p] → ServiceCard×4 (Tilt→motion.div→div[options])
   │           → [Education heading] → EducationCard×3 (motion.div, node, particles, shimmer)
   │           → completion badge
   ├─ SectionWrapper(Experience,"work")         Experience.jsx:87
   │  └─ Experience → Tilt(header) → VerticalTimeline → VerticalTimelineElement×5
   ├─ SectionWrapper(Tech,"tech")               Tech.jsx:39
   │  └─ Tech → [isMobile? BallCanvas : img] ×13
   │           BallCanvas→Canvas→Suspense→OrbitControls→Ball→Float→mesh→Decal
   ├─ SectionWrapper(Works,"works")             Works.jsx:109
   │  └─ Works → ProjectCard×3 (motion.div→Tilt→img + 2 window.open buttons + tags)
   ├─ SectionWrapper(Certificates,"certificates") Certificates.jsx:112
   │  └─ Certificates → CertificateCard×8 (Tilt→img + link icon + tags + credential link)
   ├─ SectionWrapper(CodingProfiles,"profiles") CodingProfiles.jsx:115
   │  └─ CodingProfiles → ProfileCard×4 (motion.a → rotating border → inline SVG icon)
   └─ div.relative.z-0                          App.jsx:28
      ├─ StarsCanvas (absolute inset-0 z-0, pointer-events:none) → Canvas → Stars → Points
      └─ div.relative.z-[1]                     App.jsx:30
         ├─ SectionWrapper(Contact,"contact")   Contact.jsx:141
         │  └─ Contact → motion.div(form + rotating conic border) + motion.div(EarthCanvas)
         │                EarthCanvas → Canvas → Suspense → OrbitControls(autoRotate) → Earth
         └─ SectionWrapper(Footer,"footer")     Footer.jsx:79
            └─ Footer → 5 social <a> + copyright
```

**Shared:** `SectionWrapper`, `Navbar`, `Footer`, `Loader`, all four canvases, `styles.js`, `utils/motion.js`, `constants/index.js`, `assets/index.js`.
**Desktop-only rendering:** `ComputersCanvas` returns `null` when `isMobile` (`Computers.jsx:59`); 13 `BallCanvas` instances (mobile: 6 + 7 `<img>`). Measured 16 desktop vs 8 mobile contexts.
**Mobile-only:** hamburger dropdown branch (`Navbar.jsx:60–101`); `<img>` fallbacks in Tech.
**Imported but never rendered:** `Feedbacks.jsx` (defined, exported, not imported by `App.jsx` or `components/index.js`), `testimonials` data (only consumer is Feedbacks), `smartfarm` asset imported in `assets/index.js:29` and exported at line 70 but unused in JSX (still emitted into `dist/`). `Loader.jsx` is rendered (Suspense fallback in 3 canvases), not unused. `SectionWrapper` imported unused in `Computers.jsx:4`.
**Diagram** provided as appendix 4. **Verification status:** Verified. **Limitations:** no React DevTools component-tree dump; inference from source + DOM measurement.

---

### Question 102 — Component Responsibility Audit

| Component | Mixed responsibilities | Assessment |
|---|---|---|
| `About.jsx` (295 lines) | Content data (`education` array), presentation, Framer Motion animation, local hover state, Tilt, CSS-driven effects | **Excessive** — three distinct sections (intro/services, education, badge) in one file |
| `Contact.jsx` (141) | Form UI, validation, loading state, EmailJS SDK config + network call, alert feedback, 3D panel | **High but cohesive** — form logic and UI belong together; third-party config should be external |
| `Computers.jsx` (101) | Responsive detection (matchMedia), lifecycle, 3D scene, lights, controls, context-loss handler, Suspense | Acceptable for a self-contained canvas; could extract `useIsMobile` |
| `Stars.jsx` (68) | Geometry generation, `useFrame` animation, canvas config, pointer-events layout | Acceptable |
| `Navbar.jsx` (108) | Navigation UI, active state, mobile toggle, Resume link, scroll behavior | Acceptable |
| `Tech.jsx` (39) | Responsive detection + data-driven icon list | Good |
| `CertificateCard`/`ProjectCard`/`ProfileCard`/`ServiceCard` | Presentation + external-link behavior | Good; repeated pattern (Q104) |
| `SectionWrapper.jsx` | Layout + animation + anchor + HOC identity | Coupled (Q109) |

**Recommendation boundaries:** extract `EducationSection` + `EducationCard` into own file; extract `useIsMobile()` hook shared by `Tech`/`Computers`; move EmailJS IDs to config module; keep cards and canvases as-is. Avoid creating a generic "Card" abstraction — the four card types have genuinely different content. **Complexity:** low-to-medium. **Regression:** visual snapshot of About and Contact after extraction. **Verification status:** Verified (source-based judgment).

---

### Question 103 — Component Complexity Analysis

Measured with PowerShell line/tag/hook counts (exact command in appendix 54):

| Rank | File | Lines | JSX tag occurrences | Hook/3D-hook refs |
|---:|---|---:|---:|---:|
| 1 | `constants/index.js` | 450 | 0 | 0 |
| 2 | `index.css` | 446 | — | — |
| 3 | `About.jsx` | 295 | 44 | 2 |
| 4 | `Contact.jsx` | 141 | 21 | 5 |
| 5 | `CodingProfiles.jsx` | 115 | 22 | 0 |
| 6 | `Certificates.jsx` | 112 | 22 | 0 |
| 7 | `Works.jsx` | 109 | 21 | 0 |
| 8 | `Navbar.jsx` | 108 | 19 | 3 |
| 9 | `canvas/Computers.jsx` | 101 | 14 | 6 |
| 10 | `canvas/Stars.jsx` | 68 | 8 | 7 |

**Necessary vs accidental:** `About.jsx` complexity is partly necessary (rich education animation) but the 3-in-1 file structure and ~20 inline `motion` elements are accidental. `constants/index.js` size is necessary data, not logic. `CodingProfiles.jsx` carries 4 large inline SVG path strings — data-like, could be moved. Repetition across card components is accidental duplication.
**Simplification:** split `About`, extract `ServiceCard`, share a `useIsMobile`, move SVG icon strings to `assets/`, deduplicate card shells. Do not refactor solely by line count.
**Regression:** per-section visual diff + lint. **Verification status:** Verified counts; complexity judgment partially subjective.

---

### Question 104 — Component Reusability Assessment

**Repeated patterns (evidence):**
- Section heading pairs (`p.sectionSubText` + `h2.sectionHeadText`) in About, Experience, Works, Certificates, CodingProfiles, Contact — 6 sites.
- Card shell `motion.div → Tilt → image + title + tags` in Works (3), Certificates (8), CodingProfiles (4), About services (4) — 19 instances.
- External-link buttons repeated: Resume ×2, credential ×8, profile ×4, project ×3.
- Gradient borders: `green-pink-gradient`, `.gradient-border-hover`, `conic-gradient` inline in Contact ×1 and CodingProfiles ×4.
- Animation wrappers: `fadeIn("up","spring",index%3*0.5,0.75)` duplicated exactly in Works and Certificates.

**Should become primitives (small, justified):** `SectionHeading` (2 props), `ExternalLink` (enforces `rel`), `GradientBorder` (CSS class already exists), `useStagger(index)` helper. **Keep specialized:** `ProjectCard` vs `CertificateCard` vs `ProfileCard` vs `EducationCard` — their content and interactions differ; a generic card would need many conditionals. Technology icons are already data-driven.
**Benefits:** consistent `noopener`, consistent heading semantics, fewer copy-paste defects. **Cost:** small abstraction layer; avoid building a component library. **Complexity:** low. **Regression:** heading-order + link-rel audit. **Verification status:** Verified.

---

### Question 105 — State Management Architecture

| State | Owner | Init | Update trigger | Consumers | Persistence | Render impact |
|---|---|---|---|---|---|---|
| `active` (string) | `Navbar.jsx:8` | `""` | nav click, logo click | link classes | none | re-renders Navbar only |
| `toggle` (bool) | `Navbar.jsx:9` | `false` | hamburger click, link click | dropdown | none | Navbar |
| `isHovered` (bool) ×3 | `About.jsx:46` per card | false | mouse enter/leave | node glow | none | single EducationCard |
| `isMobile` | `Tech.jsx:9`, `Computers.jsx:36` | false | matchMedia change | icon/canvas choice | none | Tech / Computers; triggers canvas remount |
| `sphere` (Float32Array) | `Stars.jsx:10` useMemo | generated once | never | Points geometry | module lifetime | none |
| `form` {name,email,message} | `Contact.jsx:19` | empties | every keystroke | inputs + submit | none | Contact subtree per keystroke |
| `loading` | `Contact.jsx:24` | false | submit start/finally | button label | none | Contact |
| `formRef` | `Contact.jsx:18` | undefined | React ref | `form` element | none | none |
| `ref` | `Stars.jsx:9` | undefined | R3F ref | useFrame | none | none |
| `offset` | drei `Float` internal | Math.random | useFrame | Float transform | none | continuous |

**Unnecessary/duplicated:** `isMobile` computed independently in two components with identical `matchMedia("(max-width:768px)")` — duplicated state; a shared hook would synchronize them. `active` is not derived from scroll position (Q89). No context, reducer, or external store exists; none is needed for this scale. **Sync risks:** breakpoint change creates/destroys 8 canvases (measured +2910 draws on re-mount). **Verification status:** Verified.

---

### Question 106 — React Re-render Analysis

React commit counts captured by injecting `window.__REACT_DEVTOOLS_GLOBAL_HOOK__` before app load (production build):

| Phase | Duration | Commits | WebGL draws |
|---|---:|---:|---:|
| Initial load + settle | 6 s | **327** | 1,835 |
| Scroll to bottom | 2.5 s | +41 (368) | +1,691 |
| Form typing (2 keystrokes) | ~2.1 s incl. scroll-top | +65 (433) | +2,151 |
| Resize to 390×844 | 2.5 s | +46 (479) | +945 |
| Resize back to 1280×720 | 2 s | +23 (502) | +2,910 |

**Interpretation:** 327 commits in 6 s is high for a static page; includes R3F's independent reconciler roots (each canvas commits) plus Framer Motion animation frames and Typewriter updates. Form typing causes React commits in `Contact` only (65 includes unrelated animation commits — cannot isolate exactly without a profiler). Scroll adds 41 commits (Framer Motion `whileInView` triggers). Resize triggers 8 canvases to be created/destroyed and ~23–46 commits.
**Unavailable:** React DevTools Profiler ranked commit breakdown / per-component render durations — the injected hook counted commits but did not attribute fibers. **Do not claim exact per-component render counts.** **Verification status:** Verified commit/draw counts; attribution Estimated.

---

### Question 107 — Memoization and Rendering Optimization

**Existing memoization:** only `useMemo` in `Stars.jsx:10` for the 5,000-float sphere (correct — avoids regenerating on every render); no `React.memo`, no `useCallback` anywhere.
**Meaningful candidates:** `BallCanvas`/`Ball` receive stable `icon` props from a static array — `React.memo(BallCanvas)` would avoid re-rendering 13 canvases when unrelated state changes (e.g. Navbar toggle or Contact typing). `ServiceCard`, `EducationCard`, `ProjectCard`, `CertificateCard`, `ProfileCard` all receive static props from module-level arrays — `React.memo` is cheap and effective. `handleChange`/`handleSubmit` in Contact are recreated each render but only passed to DOM elements, so `useCallback` adds no value. `fadeIn(...)` variants are recreated on every render of the parent; hoisting them to module constants would avoid object churn.
**Unstable references:** `SectionWrapper` creates a new anonymous HOC component on every module evaluation (not per render) — fine. Inline `style={{...}}` objects in gradients are recreated but only on parent render.
**Memoization cost:** wrapping 13 balls + 20 cards adds trivial overhead; benefit is avoiding R3F canvas reconciliation during typing/scroll. **Do not blanket-memoize** `Navbar` or `Contact` stateful branches. **Complexity:** low. **Regression:** draw/commit counters before/after. **Verification status:** Verified inventory; benefit Estimated.

---

### Question 108 — Effects, Timers and Event Listener Lifecycle

| Mechanism | Location | Cleanup | Finding |
|---|---|---|---|
| `matchMedia("(max-width:768px)")` + `addEventListener("change")` | `Tech.jsx:11–17`, `Computers.jsx:38–57` | `removeEventListener` in both | Correct |
| `webglcontextlost` listener | `Computers.jsx:73`, `Earth.jsx:40`, `Stars.jsx:52` | none | `preventDefault()` only; no restore — confirmed defect (Q119) |
| `useFrame` rAF callbacks | R3F: Stars, 13 Float balls, Earth autoRotate, OrbitControls | auto by R3F on unmount | Continuous while off-screen (Q114) |
| CSS infinite keyframes | `index.css` (~11 animations) | n/a | 58 running animations even with reduced-motion (Q146) |
| Typewriter timers | `react-simple-typewriter` internal | library-managed | Continues under reduced-motion |
| `useEffect` in Tech/Computers | deps `[]` | correct | StrictMode double-invoke safe (listeners removed/re-added) |
| No `setTimeout`, `setInterval`, `ResizeObserver`, `IntersectionObserver`, `visibilitychange` in app source | grep verified | — | No explicit background suspension (Q115) |
| Contact async `setState` | `Contact.jsx:35–61` | no abort | Possible state-after-unmount if navigation added; benign today |

**Confirmed defects:** context-loss without restore; no `visibilitychange`/reduced-motion handling. **Not leaks:** drei's GLTF/texture caches are intentional. **Verification status:** Verified.

---

### Question 109 — SectionWrapper Architecture

Current HOC (`SectionWrapper.jsx:7–23`):
```jsx
const SectionWrapper = (Component, idName) => function HOC() {
  return <motion.section variants={staggerContainer()} initial='hidden' whileInView="show"
    viewport={{once:true, amount:0.05}} className={`${styles.padding} max-w-7xl mx-auto relative z-0`}>
    <span className='hash-span' id={idName}>&nbsp;</span><Component />
  </motion.section>
}
```
- **Identity:** new anonymous component per wrap → React Fast Refresh warnings at 9 export sites (Q69).
- **Animation coupling:** every section forced into one animation contract; children must opt into variants. `staggerContainer()` called with no args → no real stagger.
- **Semantics:** `<motion.section>` is correct HTML, but no `<main>` landmark; the hash `<span>` is decorative text (`&nbsp;`) exposed to AT.
- **Deep links:** hash spans exist but direct URL scroll fails (Q139) because React mounts after browser's initial hash scroll.
- **Alternatives:** (A) reusable `<Section id title eyebrow>` component with `motion` inside and explicit `useInView` — clearer, named, testable; (B) plain semantic `<section>` + independent `useInView` animation hook per section — most flexible, more code; (C) lightweight layout primitive padding/max-width only, animation left to sections — smallest change, preserves behavior.
- **Recommendation:** (A) for maintainability; (C) as lowest-risk step. **Complexity:** A medium, C low. **Regression:** hash navigation + scroll-reveal snapshot. **Verification status:** Verified.

---

### Question 110 — Frontend Architecture Alternatives

| | A: incremental React SPA | B: rebuild presentation, keep React/Vite | C: static-first/prerendered + islands |
|---|---|---|---|
| Initial JS | 341 kB gzip (unchanged initially) | could drop to ~150 kB if 3D lazy | near-zero shell; 3D on demand |
| FCP/LCP | 2.85 s cold desktop | ~1 s if 3D/fonts deferred | <1 s likely (HTML prerendered) |
| SEO | SPA meta only (JSON-LD present) | same unless prerender | best (static HTML) |
| Accessibility | current defects remain until fixed | can design semantics fresh | can design fresh |
| Three.js | unchanged | preserved, lazy-mounted | islands/canvas on interaction |
| Browser compat | current | same | best baseline (no-JS content visible) |
| Migration risk | lowest | medium | high |
| Effort estimate* | days–1 week | 2–4 weeks | 4–8 weeks |
| Maintenance | familiar | cleaner boundaries | two rendering models |

*Assumption: one developer, no new dependencies, no content rewrite. Estimates are judgments, not measurements.*
**Recommendation:** A first (fix error boundary, Stars, lazy 3D, fonts), then decide B/C based on measured post-fix LCP; C only if SEO/no-JS resilience becomes a requirement. **Verification status:** Estimated. **Limitations:** no prototype built.

---

## Section M — Three.js, WebGL, GPU and Animation Architecture

### Question 111 — Complete 3D Scene Inventory

| Scene | File | Camera | Lights | Geometry / Materials | Textures | Controls | Animation | Render settings |
|---|---|---|---|---|---|---|---|---|
| Desktop computer | `canvas/Computers.jsx` | pos [20,3,5], fov 25 | hemisphere .35, ambient .2, point 1.5, spot 1.5 (shadow 1024) | glTF primitive: 685 meshes/primitives, 86 materials, 86,272 triangles, 88,539 vertices | 51 images, 54 texture refs | OrbitControls, no zoom, polar π/2 | static | frameloop demand, dpr [1,1.5], antialias false, low-power, shadows |
| Earth | `canvas/Earth.jsx` | fov 45, near .1, far 200, pos [-4,3,6] | none | glTF: 2 meshes, 2 materials, 47,352 triangles, 33,091 vertices | 2 (Clouds, Planet) | OrbitControls autoRotate | continuous rotation | demand + autoRotate invalidation, dpr [1,1.5] |
| Technology balls ×13 (desktop) / ×6 (mobile) | `canvas/Ball.jsx` | default | ambient .25, directional [0,0,.05] | icosahedronGeometry [1,1], meshStandardMaterial flatShading, polygonOffset -5 | 1 SVG Decal each | OrbitControls, no zoom | `Float` continuous | frameloop demand (Float invalidates) |
| Stars | `canvas/Stars.jsx` | pos [0,0,1] | none | Points, 5,000-float buffer, PointMaterial #f271c8 size .002 | none | none | `useFrame` rotation | default frameloop (continuous), alpha true, dpr [1,1.5], 1265×1371 CSS px |
| Loader | `Loader.jsx` | n/a | n/a | drei `Html` overlay | none | none | CSS spinner + progress % | not a WebGL scene |

**Shared:** `three@0.155.0` deduped across all; no shared geometry/material/texture between canvases. Each ball creates its own icosahedron + material + Decal (13 duplicates). **Professional value:** computer and balls signal 3D skill; Earth and stars are decorative and add little professional information. **Verification status:** Verified (source + glTF parsing).

---

### Question 112 — WebGL Context Ownership

Context map from instrumented `getContext` + DOM rects:
- `ctx1` = computer canvas, rect [64,88,1137,720], 1,370 draws in 6 s (~229/s)
- `ctx2–ctx14` = 13 tech balls, each ~2 draws initially (demand-based, one frame)
- `ctx15` = Stars, rect [0,10185,1265,1371], 568→932 draws over 2.5 s (~146/s)
- `ctx16` = Earth, rect [1201,10289,624,895], 14 draws at top → 710 after scrolling to Contact (autoRotate begins when visible/invalidated)

Mobile: 8 contexts = 6 balls + Stars + Earth; computer returns `null` before creating a canvas (`Computers.jsx:59`). Contexts created on mount (all 16 present at ~587 ms), destroyed/recreated on breakpoint changes (measured 8↔16 transitions). No unmount in normal navigation (single page). **Caveat:** no universal 16-context limit assumed; browser/GPU dependent (Q84). **Verification status:** Verified via instrumentation.

---

### Question 113 — Frame-Loop Configuration Verification

| Canvas | Configured | Actual behavior (measured) |
|---|---|---|
| Computers | `frameloop="demand"` | ~2 draws then idle — genuine demand |
| Earth | `frameloop="demand"` + `autoRotate` | 14 draws at top, 710 after scroll → autoRotate drives continuous invalidation when mounted/visible |
| Ball ×13 | `frameloop="demand"` + `Float` | ~2 draws each initially; earlier instrumented total rose with scroll — Float invalidates continuously |
| Stars | default (`always`) | ~146 draws/s continuous; highest steady cost |

`OrbitControls` (drei) also invalidates on change; `Preload all` triggers initial uploads. **Reconciliation:** Round 1 said "demand on all four" — corrected: only the computer is truly idle; the other three animate continuously despite demand settings because `Float`, `autoRotate`, and `useFrame` call `invalidate()`. **Verification status:** Verified by draw-call counters.

---

### Question 114 — Off-Screen Rendering Behavior

Draw deltas while viewing different sections (2.5 s windows, 1280×720):
- Hero top: total +~? (from experiment: computer ctx1 ~685/2.5 s, Stars ctx15 ~364/2.5 s, balls 0, Earth 0)
- Contact bottom: computer +685, Stars +352, Earth +696, balls +2
- **Conclusion:** below-fold Stars and computer continue rendering at essentially the same rate when off-screen. Tech balls remain near-idle (demand). Earth renders only after it becomes visible/invalidated.
- **IntersectionObserver gating** would let Stars/computer pause when off-screen; **pausing vs disposing:** pausing keeps GPU memory but stops draw calls; disposing frees memory but causes reload/reinit cost on return. For Stars (cheap geometry) pausing is better; for the computer (15 MB textures) disposal saves memory at a high reload cost. **Verification status:** Verified by per-context counters. **Limitations:** no GPU utilization measurement.

---

### Question 115 — Hidden-Tab and Background Behavior

Clean phase measurement (3 s windows, draw-call counter, `bringToFront` switching):
- Foreground idle: **434 draws / 3 s**
- Backgrounded: **50 draws / 3 s** (~88 % reduction)
- Foreground again: **433 draws / 3 s**

`document.visibilityState` remained `"visible"` in the headless instrumentation, so the reduction is browser rAF throttling rather than app logic. **No app-level `visibilitychange`, `IntersectionObserver`, or explicit suspension exists** (grep verified). Recommendation: add `visibilitychange` → `invalidate()` suppression / `frameloop="never"` for backgrounded canvases; pause Typewriter timers. **Complexity:** medium. **Regression:** draw counters before/after. **Verification status:** Verified (counts); headless caveat noted.

---

### Question 116 — CPU, GPU and Frame-Rate Baseline

Environment: Chrome 158.0.0.0, ANGLE/AMD Radeon D3D11, Windows 11, 1280×720 DPR 1.
- Frame timing over 180 rAF samples at idle: **median 6.90 ms, p95 7.00 ms, max 48.60 ms, 4/180 frames >33 ms** (~2.2 %).
- Implied refresh ≈145 Hz; **cannot claim 60 FPS** from this display.
- Long tasks: 1 per cold run, 61/71/75 ms desktop, 55–134 ms mobile (Round 2).
- GPU renderer info verified; **GPU utilization %, power draw, thermal data unsupported** by available tools.
- CPU activity during load inferred from long tasks and commit counts; no CDP tracing profile captured.
**Verification status:** Verified frame timings; unsupported metrics reported as unavailable.

---

### Question 117 — Three.js Draw Calls and Scene Statistics

`renderer.info` is not exposed by the app and no source modification was allowed, so direct draw-call/triangle counts per frame are unavailable. Alternatives used:
- Instrumented `drawElements`/`drawArrays` counters (Q112–115) — aggregate draw calls.
- glTF JSON parsing: computer 685 primitives / 86,272 triangles / 88,539 vertices / 86 materials / 54 texture refs; Earth 2 primitives / 47,352 triangles / 33,091 vertices / 2 materials / 2 textures.
- Ball: 1 icosahedron per canvas ×13 → ~13 × (20 faces subdivided) small meshes.
- Shader programs/material counts cannot be extracted without renderer access — **Unknown**.
- 16 independent canvases mean 16 render passes per frame; Stars alone adds a 1265×1371 transparent full-surface pass.
**Verification status:** Partially Verified. **Limitations:** no renderer.info, no per-frame triangle counts, no source maps.

---

### Question 118 — Shared Canvas and Instancing Architecture

| Option | GPU | Memory | JS | Quality | Complexity | Failure isolation |
|---|---|---|---|---|---|---|
| Current 16 canvases | highest (16 contexts) | high | high | current | none | good (independent) |
| Single shared canvas, multiple views | 1 context | lower | medium | same possible | high | poor (one failure blanks all) |
| Shared geometry/material for balls | same contexts | lower | low | same | low | good |
| Instanced mesh for 13 balls | 1 context for balls | much lower | medium | same | medium | medium |
| Static SVG/HTML icons | zero WebGL | lowest | lowest | flatter | low | best |

**Recommendation:** keep the computer and Earth as independent canvases (professional value, failure isolation) but replace 13 ball canvases with either one instanced/shared canvas or static SVG icons; use `<img>` on mobile as already done. Shared single canvas for everything is not worth the coupling risk given the whole-page-failure defect. **Verification status:** Estimated (no prototype).

---

### Question 119 — 3D Failure Isolation and Recovery Architecture

Confirmed failure: blocking `scene.gltf` or disabling WebGL blanks the entire page (`h1=0`, `form=0`) — no error boundary exists.
**Proposed boundaries:**
1. `<ErrorBoundary fallback={<StaticHero/>}>` around each canvas independently.
2. `useWebGLSupport()` capability check → render static image/SVG instead of `<Canvas>`.
3. `<Suspense fallback={<CanvasLoader/>}>` retained; add `onError` around `useGLTF` via bounded query or explicit preload with catch.
4. `webglcontextlost` → set state, show fallback; `webglcontextrestored` → reinitialize.
5. Retry with backoff (max 2) for transient network failures.
6. Reduced-motion/low-resource branch → static visuals.
7. CSS fallback images generated from the GLTF (one-off render) shipped as WebP.
**Regression tests:** route-abort `scene.gltf` → assert `h1` and form visible; `getContext` override → assert static hero; dispatch `webglcontextlost` → assert fallback; all section hashes still scroll.
**Complexity:** medium. **Verification status:** Verified defect; design proposed, not implemented.

---

### Question 120 — Individual 3D Retention Decision Matrix

| Element | Professional value | Initial bandwidth | JS/GPU | Recommendation | Owner approval? |
|---|---|---|---|---|---|
| Desktop computer | High (signature 3D hero) | ~15.08 MB | high (685 meshes) | **Optimize + lazy-load** (Draco/KTX2, decode fallback) | Yes for format change |
| Earth | Low–medium (decorative contact) | 2.88 MB | 47k triangles, autoRotate | **Optimize or replace with static WebP**; keep if brand value | Yes |
| Technology balls ×13 | Medium (skills display) | small assets, 13 contexts | 13 Float loops | **Replace with static SVG or single instanced canvas** | Yes |
| Stars | Low (background sparkle) | none | 5,000 points, continuous full-surface pass | **Retain but fix geometry length + pause off-screen; or remove** | Yes |

Do not remove without owner sign-off. **Verification status:** Verified resource data; value judgment subjective.

---

## Section N — Asset, Bundle and Resource Optimization

### Question 121 — Complete Static Asset Inventory

51 files in `src/assets` (3.31 MB) + 61 in `public` (18.84 MB). Format summary:
- Images: 4 project WebP (1.26 MB), 9 certificate WebP (~0.64 MB), 1 hero PNG (930,529 B), 4 service PNG (0.13 MB), GitHub PNG (11 kB), company SVG (5), tech SVG/PNG (22), logos/menu/close SVG.
- 3D: `public/desktop_pc/scene.gltf` 1,787,071 B + `scene.bin` 4,282,040 B + 51 textures 9.29 MB (JPEG/PNG, e.g. `Material_baseColor.jpeg` 2,927,179 B @3840×2160); `public/planet/scene.gltf` 10,226 B + `scene.bin` 1,649,176 B + 2 textures 1.29 MB (`Clouds_baseColor.png` 730,186 B, `Planet_baseColor.png` 627,053 B).
- Fonts: none local; Google Fonts remote (6 WOFF2).
- Public extras: `logo.svg`, `googlec…html`.
- Generated `dist/assets/*` are hashed copies; all 3D resources copied verbatim.
- Initial-load inclusion: hero PNG, logo/menu SVGs, certificate WebP (near-viewport), all GLTF/textures; `SMARTFARM.webp` **bundled but not requested**.
**Top 25 sizes** in appendix 23. **Verification status:** Verified.

---

### Question 122 — Asset Size Distribution

Top 25 total ≈ **22.6 MB** (sum of listed files). Contributions:
- Desktop model: 15.08 MB ≈ **72.7 % of public**, ≈68 % of build.
- Earth: 2.88 MB ≈13.9 % of public.
- Hero PNG: 930 kB ≈28 % of `src/assets`, ~4.2 % of build; **930,829 B transferred on initial desktop load** (~4.5 % of 20.75 MB).
- 3D fetch total (desktop cold): 18.84 MB ≈ **90.8 % of initial transfer**.
- Mobile avoids desktop model → 4.93 MB transfer; Earth+textures ≈2.88 MB ≈58 % of mobile initial.
- `SMARTFARM.webp` 352 kB affects **build size only**, not transfer (not requested).
**Distinct metrics:** build-size reduction (remove unused asset) ≠ transfer reduction (defer model) ≠ session transfer (caching) ≠ decoded memory (texture dimensions). **Verification status:** Verified sizes; percentages computed from measured totals.

---

### Question 123 — Desktop Computer Model Optimization

Measured: 685 mesh primitives, 86,272 triangles, 88,539 vertices, 86 materials, 54 texture references, 51 image files, `scene.bin` 4,282,040 B, `scene.gltf` 1,787,071 B, textures 9.29 MB; largest texture 3840×2160 JPEG 2.93 MB; generator Sketchfab 12.82.3. No animation data observed (glTF `animations` not present in parsed summary).
**Options:** geometry simplification (modest gain — 86k triangles is not huge); **material/texture consolidation** (86 materials/51 textures is the main cost); texture downscale to 1024/2048 (biggest measurable gain); texture atlas; Draco/Meshopt (binary 4.28 MB → smaller, needs decoder); KTX2/Basis (9.29 MB textures → much smaller, needs transcoder); GLB conversion (single file, similar total bytes); LOD/static render.
**Decoder overhead/browser compatibility:** Draco/KTX2 require WASM/JS decoders (~100–300 kB) added to the 879 kB `three` chunk; broad WebGL2 support but older Safari risk. Static WebP render saves all decoder cost but loses interactivity.
**Estimates:** resizing 3840×2160 → 2048 could save ~2 MB; not measured — **Estimated**. **Verification status:** Verified inventory; savings estimated.

---

### Question 124 — Earth Model Optimization

Measured: 2 meshes/2 materials, 47,352 triangles, 33,091 vertices, `scene.bin` 1,649,176 B, `scene.gltf` 10,226 B, 2 textures totaling 1.29 MB (Clouds 730 kB, Planet 627 kB), autoRotate only. Visual contribution: rotating globe behind contact form — attractive but largely decorative.
**Comparison:** optimized GLB (compress bin, resize textures) keeps 3D; static WebP frame removes 2.88 MB + autoRotate GPU cost; SVG/CSS globe cheaper but lower fidelity; removal saves 2.88 MB on **both** desktop and mobile.
**Verdict:** professional contribution is moderate; for a portfolio whose signature 3D is the computer hero, an optimized GLB or static WebP is more resource-efficient. **Owner approval required.** **Verification status:** Verified data; recommendation judgment.

---

### Question 125 — Technology Icon Pipeline

13 tech icons are **SVG** files used as `Decal` maps via `useTexture([props.imgUrl])` (`Ball.jsx:9,23–30`). Round 2 instrumentation confirmed `texSubImage2D` warnings for `html5…svg`, `css…svg`, `javascript…svg`, `typescript…svg`, `reactjs…svg`, `redux…svg` + `Texture is immutable` on two contexts. Each ball creates its own icosahedron geometry, MeshStandardMaterial, and Decal — 13 duplicates. SVG textures can decode at intrinsic size (e.g. nodejs.svg 15,327 B) with GPU memory overhead disproportionate to visual value; SVGs with no explicit dimensions can produce unpredictable texture sizes.
**Alternatives:** rasterize icons to 128×128 WebP/PNG (fix warnings, predictable memory); shared geometry/material with per-instance decal (still needs separate textures); static inline SVG icons (zero WebGL, best accessibility, flatter look); single instanced canvas.
**Accessibility:** current canvas balls expose no names; SVG `<img>` alternatives would give names via `alt`. **Complexity:** low (rasterize) to medium (instancing). **Verification status:** Verified warnings + source; GPU memory savings Estimated.

---

### Question 126 — Project and Certificate Image Optimization

Measured formats/sizes: projects CRYPTO 344,396 B, EVOPTIMA 335,432 B, SAFARI 289,262 B (all WebP); certificates ISRO 302,216 B, SPORT 73,780 B, ORACLE1 64,902 B, others 25–55 kB. Display size ~360×230 CSS px (`Works.jsx:27`, `Certificates.jsx:24`). All card images use `loading="lazy"`; no `width`/`height` attributes, no `srcset`, no `fetchpriority`; project WebPs are already compressed (gzip slightly increases size).
**Issues:** oversized relative to display (WebP dimensions not measured here — Unknown); no explicit dimensions → CLS risk (measured CLS 0 in tests, but fonts/images could shift on slower connections); lazy loading still fetches near-viewport certificates early (ISRO 302 kB at 561 ms in Round 1).
**Strategy:** verify intrinsic dimensions, downscale to ≤720×460, add `width`/`height` or `aspect-ratio`, keep WebP (AVIF optional), `srcset` for DPR, `decoding="async"`, `fetchpriority="low"` for below-fold. **Regression:** CLS + LCP + network transfer. **Verification status:** Partially Verified (dimensions unknown).

---

### Question 127 — Unused and Duplicate Asset Verification

- `SMARTFARM.webp` 352,392 B: imported `assets/index.js:29`, exported line 70, **no JSX consumer**; **present in `dist/assets/SMARTFARM-cf9a2a24.webp`**; browser network log did not include it → affects **build size only**, not transfer.
- `Feedbacks.jsx` + `testimonials`: dead code/data (not in runtime).
- Unused tracked assets (not imported → absent from `dist/`): `logo2.svg`, `tech/{cpp,csharp,django,github,java,mysql,python,salesforce}.svg`, `tech/mongodb.png`, `company/{HACKERRANK.png,ISRO.svg}`.
- Commented-out code: `Contact.jsx:9–11`, `Computers.jsx:93–99`.
- Duplicate versions: maath 0.7.0 + 0.6.0; fflate 0.6.10 + 0.8.2 (types peer).
**Verification status:** Verified via import grep + `dist/` listing + network logs. No deletion recommended without owner approval.

---

### Question 128 — JavaScript Bundle Attribution

Measured `dist/assets` (raw/gzip/Brotli from Round 1–2):
| Chunk | Raw | Gzip | Brotli | Attribution |
|---|---:|---:|---:|---|
| `three-*.js` | 879,010 | 240,871 | 197,121 | three, R3F, drei + three-stdlib, chevrotain, fflate, mediapipe, @react-spring, zustand |
| `vendor-*.js` | 152,624 | 49,503 | 43,140 | react, react-dom, react-router, @remix-run/router |
| `motion-*.js` | 96,465 | 32,590 | 29,247 | framer-motion |
| `index-*.js` | 74,938 | 25,923 | 21,773 | app code + EmailJS + tilt + typewriter + timeline + icons + maath |
| `index-*.css` | 33,055 | 7,138 | 6,223 | Tailwind + custom CSS |

All four JS chunks start at ~66 ms and are downloaded in parallel. **Installed package size ≠ emitted bundle size:** e.g. `@react-three/drei` is 9.80.0 installed but only the imported helpers survive tree-shaking; `@chevrotain/utils` survives (build `eval()` warning) despite being transitive. **Unused JavaScript coverage** could not be measured (no CDP coverage run) — Unknown. **Limitations:** no source maps/bundle analyzer installed (forbidden to install). **Verification status:** Verified sizes; module-level attribution Estimated.

---

### Question 129 — Code Splitting and Lazy-Loading Architecture

**Current:** all four JS chunks static; all 16 canvases mount on first render; GLTF/textures fetched eagerly at ~1.6 s; `Preload all` in every canvas; below-fold certificate images still fetched early.
**Proposed boundaries:** (1) essential shell (HTML/CSS + React) — immediate; (2) Hero text — immediate; (3) professional sections (About/Experience/Works/Certificates/Profiles/Contact form) — immediate HTML content, Framer Motion deferred; (4) optional 3D → dynamic `import()` + IntersectionObserver; (5) computer model → prefetch only when hero visible; (6) Stars/Earth → mount on intersection; (7) below-fold images → native lazy + low priority.
**Modes:** viewport-based (best UX), interaction-based (best bandwidth — e.g. "View 3D" toggle), idle-time (predictable). **Caveat:** existing `Preload all` defeats intended laziness by forcing texture uploads at mount. **Complexity:** medium-high. **Regression:** LCP, transfer, draw counts, error-boundary tests. **Verification status:** Verified current behavior; design proposed.

---

### Question 130 — CSS, Typography and Font Loading Optimization

CSS pipeline: Tailwind JIT scans `src/**/*.{js,jsx}` → `index.css` has `@tailwind base/components/utilities` + ~430 lines custom CSS + inline `style={{...}}` ×15. Built CSS 33,055 B / 7,138 B gzip / 6,223 B Brotli. Fonts: Google Fonts stylesheet (blocking, ~356 ms, 965 B transfer) + 6 WOFF2 from `fonts.gstatic.com` (Poppins weights 100–900); `display=swap`; `preconnect` present.
**Findings:** no variable font (6 separate weights), no self-hosting (third-party RTT on critical path), no `font-display` control beyond `swap`, no font subsetting, no `preload` of the critical weight, fallback font family `"Poppins", sans-serif` only. Inline styles prevent strict CSP (Round 2 Q78). Animation keyframes always run.
**Options (not implemented):** self-host 2–3 WOFF2 (400/700) locally with `preload`; system-font fallback stack; variable Poppins; extract inline styles to CSS custom properties; purge unused custom CSS; `@media (prefers-reduced-motion)` guard. **Impact measured:** font CSS is a blocking resource starting at 65 ms; cold FCP 2.85 s. **Complexity:** low–medium. **Licensing:** Poppins is OFL — self-hosting permitted (verify before action). **Verification status:** Verified pipeline; savings Estimated.

---

## Section O — Responsive Design and Interaction Reliability

### Question 131 — Complete Responsive Breakpoint Inventory

| Mechanism | Value | Location |
|---|---|---|
| Tailwind `xs` | 450 px | `tailwind.config.js:19` |
| Tailwind `sm` | 640 px | default |
| Tailwind `md/lg/xl/2xl` | 768/1024/1280/1536 px | default |
| CSS media query | `max-width:1169px` | `index.css:268` (timeline left alignment) |
| `matchMedia` JS | `(max-width:768px)` | `Tech.jsx:12`, `Computers.jsx:40` |
| DPR | `dpr=[1,1.5]` clamp | all 4 canvases |
| Orientation / pointer / hover queries | **none** | grep verified |

**Conflicts:** JS breakpoint 768 vs Tailwind `md` 768 consistent; but `Computers` returns null at ≤768 while desktop nav appears at `sm` (640) — fine. CSS 1169 px timeline query has no JS counterpart. **Desktop resource download before evaluation:** at 768 viewport, 8 canvases (computer skipped) but hero PNG and certificate WebPs still load — responsive image `srcset` absent. **Verification status:** Verified.

---

### Question 132 — Comprehensive Multi-Viewport Testing

Measured with Playwright `setViewportSize` on production preview (evidence: appendix 35):

| Viewport | scrollW−clientW | Canvases | h1 font | h1 top | Visible nav anchors | Defects |
|---|---:|---:|---|---:|---:|---|
| 320×568 | **+36** | 8 | 40 px | 192 | 1 | horizontal overflow; cards too wide |
| 360×800 | **+36** | 8 | 40 px | 192 | 1 | same |
| 390×844 | **+36** | 8 | 40 px | 192 | 1 | same |
| 414×896 | **+36** | 8 | 40 px | 192 | 1 | same |
| 768×1024 | 0 | 8 | 60 px | 216 | 5 | none major |
| 1024×768 | 0 | 16 | 80 px | 216 | 5 | canvas remount at boundary |
| 1280×720 | 0 | 16 | 80 px | 216 | 5 | none |
| 1440×900 | 0 | 16 | 80 px | 216 | 5 | none |
| 1920×1080 | 0 | 16 | 80 px | 216 | 5 | Contact canvas partially offscreen right |
| 2560×1440 | 0 | 16 | 80 px | 216 | 5 | Earth canvas extends to x=2931 > viewport |
| 844×390 (landscape) | 0 | 16 | 60 px | 216 | 5 | short-height hero may clip scroll indicator |

**Screenshots:** snapshots generated by Playwright MCP (`.playwright-mcp/`); not embedded. **Verification status:** Verified DOM metrics; visual judgment from bounding boxes.

---

### Question 133 — Horizontal Overflow and Layout Stability

**Root cause confirmed:** at 390 px, `document.documentElement.scrollWidth=411`, `clientWidth=375`. Overflowing elements with right=411: `div.relative.w-full` (EducationCard wrapper) and `div.flex.items-start.gap-5` at left=84, width=327. Source `About.jsx:50` sets initial `x: index % 2 === 0 ? -60 : 60`; the +60 offset on odd cards pushes content 60 px right of the 24 px padded content box (24+327+60=411). Overflow persisted after scrolling to `#about`/`#work`, so the hidden transform (or a residual offset) is the culprit, not just initial state. Secondary contributors: `.absolute.inset-[-50%].animate-spin-slow` gradient borders (right 619/590) inside overflow-hidden ancestors at desktop, and `edu-shimmer` x animation.
**Root-cause fix:** clamp animation translation on small viewports (`x: isMobile ? 0 : ±60`) or wrap section in `overflow-x: clip` at the section level (not global `body`). **Layout shifts:** CLS 0 measured in all viewport/load runs; font loading caused CLS 0.007 in Round 1 warm run. **Verification status:** Verified (element geometry + source).

---

### Question 134 — Mobile Navigation Behavior

Tests at 390×844:
- Menu button exists (`img[alt="menu"]`), click opens dropdown: visible anchors go 1 → 5 (logo, About, Work, Contact, Resume).
- **Alt text bug:** `Navbar.jsx:65` hardcodes `alt='menu'`; after opening, the image is still `alt="menu"` even though it shows the `close` icon — confirmed.
- **Escape does not close** the menu (5 links still visible after `Escape`) — confirmed.
- No `aria-expanded`, no `<button>` role (it's an `<img onClick>`), no focus management, no scroll lock, no outside-click handler (only clicking a link or the icon closes it).
- Orientation resize: menu stays open; link tap closes it and sets active.
**Impact:** keyboard and screen-reader users cannot reliably operate the mobile menu. **Fix:** use `<button aria-expanded aria-controls>`, dynamic `aria-label`, Escape listener, focus return. **Complexity:** low. **Regression:** keyboard + ARIA tree test. **Verification status:** Verified.

---

### Question 135 — Hero Section Responsiveness

- h1 font 40 px (≤414), 60 px at 768/844 landscape, 80 px ≥1024.
- h1 top 192 px mobile / 216 px desktop; typewriter role text wraps but stays within viewport; scroll indicator at `bottom-32` on mobile, `xs:bottom-10` above 450 px.
- At 320×568, header + h1 + typewriter occupy most of the fold; **essential identity and role text are visible**, but the three-line role list may be truncated visually (Typewriter cycles one at a time).
- Computer canvas hidden ≤768 (no mobile hero 3D); 8 canvases still created below fold.
- No measured overlap with navbar; `hash-span` offset accounts for fixed header.
**Recommendation:** allow slightly smaller top offset on short-height landscape, and guarantee a static role line for reduced-motion/no-JS users. **Verification status:** Verified metrics; visual judgment Partial.

---

### Question 136 — Card Layout Responsiveness

- Education cards: `w-full` inside `px-6` section; overflow defect from x transform (Q133).
- Service cards: `xs:w-[250px] w-full` with inner `px-12` — at 320 px, inner content is cramped; negative-left elements observed (−76) from fadeIn x:−100 hidden state.
- Project/Certificate cards: `sm:w-[360px] w-full`, images `h-[230px]` object-cover; at 320 px they fit width; long titles wrap to multiple lines but no clipping observed.
- Coding profiles: `sm:w-[250px] w-full`, fine.
- Tech: 28×28 wrappers with 20×20 icons; 13 balls wrap into 2 rows at 390 px (measured y 5566 and 5718).
- Experience: `VerticalTimeline` CSS switches to left-aligned at ≤1169 (`index.css:268`), fine.
**Recommendation:** consistent card shell with `min-width:0`, explicit aspect-ratio, and breakpoint-aware animation offsets. **Verification status:** Verified via bounding boxes.

---

### Question 137 — Contact Section Responsiveness

At 390 px: form panel `flex-[0.75]` with `bg-black-100 p-8`, inputs `py-4 px-6`, button `w-fit`; Earth canvas `h-[350px]` below form (`flex-col-reverse`). Layout order: canvas first visually reversed? Source `flex-col-reverse` means form appears first on mobile — correct. No horizontal overflow from the form. Earth canvas 327×350 on mobile renders continuously when visible; no measured usability block by the canvas.
Validation feedback uses `alert()` (blocking modal); loading state changes button text. `alert()` is not ideal for accessibility (no programmatic status announcement). Mobile keyboard behavior not directly measurable in headless Playwright — **Unknown**. Safe request interception could test submit without sending; not performed here to avoid EmailJS traffic. **Verification status:** Partially Verified.

---

### Question 138 — Touch, Pointer and Interaction Design

- Tilt effects rely on pointer movement; on touch they may trigger on tap or not at all — hover-only depth effect is unavailable to touch users (no information lost).
- Project/certificate "open" buttons are `<div onClick>` with no `role="button"`, no keyboard handler, no accessible name for the globe/🔗 icon — confirmed via keyboard walkthrough (focus landed on an unnamed `<a>` at step 6; icon-only `<div>`s are not in tab order at all).
- Tap targets: GitHub/globe buttons 40×40 px — meets WCAG 2.2 minimum 24×24 but below 44×44 recommended.
- Canvas `OrbitControls` on touch supports drag/rotate; no pinch zoom (`enableZoom=false`); users may accidentally scroll vs rotate — `touch-action` not configured.
- Focus states: browser default `outline: auto` visible on anchors (measured).
**Recommendation:** convert icon `<div>`s to `<a>`/`<button>` with `aria-label`, 44×44 targets, explicit `touch-action`. **Complexity:** low. **Verification status:** Verified.

---

### Question 139 — Navigation and Deep-Link Reliability

Fresh-context tests:
- In-page hash changes work: `#about→scrollY 836`, `#work→2815`, `#tech→5442`, `#works→5858`, `#certificates→7225`, `#profiles→9544`, `#contact→10149`, `#footer→10835` (footer target top 376 — hash span near bottom cannot reach top).
- **Direct URL `/#contact`, `/#about`, `/#works` in fresh contexts → `scrollY = 0`** — confirmed (Round 2 finding stands; a non-zero result in an earlier test was caused by reusing a context with existing hash state).
- **Reload of a hashed page → scrollY 0** — confirmed.
- Browser back after hash changes restores previous scroll (measured).
- Nav "Work" points to Experience (`#work`); Projects is `#works` — confirmed mismatch.
- Navigation with WebGL unavailable: page is blank (Round 2), so navigation is impossible — confirmed.
**Root cause:** hash spans are inserted by React after the browser's initial hash-scroll pass; no `useEffect` re-scrolls. **Fix:** on mount, `requestAnimationFrame(() => document.getElementById(location.hash.slice(1))?.scrollIntoView())`. **Verification status:** Verified.

---

### Question 140 — Responsive Stability During Dynamic Changes

- Resize 1280→390→1280 measured: canvases 16→8→16, +945 draws on mobile settle, +2,910 draws on desktop remount; React commits +46/+23. State `isMobile` flips via matchMedia; no other state reset observed; no new network requests after resize (assets cached) — cannot fully verify cold-cache resize requests.
- Orientation 844×390: canvases 16 (width >768), layout otherwise stable, no overflow.
- DPR change: `dpr=[1,1.5]` clamps; DPR 4 test showed no change in layout (scrollW still 341 at 320 px) — simulated via deviceScaleFactor, not physical device.
- Zoom/text enlargement: 320 px equivalent shows +36 px overflow (Q133); browser zoom (Ctrl+Plus) and real text-only enlargement not executed — **Unknown**.
- Reduced-motion change after load not tested dynamically (only context-level emulation).
**Verification status:** Partially Verified; physical-device behavior Unknown.

---

## Section P — Accessibility and Browser Compatibility

### Question 141 — Semantic HTML and Document Structure

Measured DOM: `header=0`, `nav=1`, `main=0`, `footer=1`, `section=10`, `h1=1`, `h2=6`, `h3=27`, skip-link=0. `html lang="en"` present (`index.html:2`). Headings follow h1→h2→h3 hierarchy (snapshot verified). Experience timeline items render as `VerticalTimelineElement` divs, not semantic `<ol>/<li>` — screen reader loses list structure. No `<main>` landmark; no `<header>`; no skip link. Decorative emoji nodes (🎓, 🏫, 📅, 🌐) are exposed as text in the accessibility tree (snapshot). Canvas elements have no accessible names or `aria-hidden`.
**Recommendations:** add `<header>`, wrap sections in `<main id="main">`, skip link, `aria-hidden="true"` on decorative emoji/canvases, semantic lists for timelines/cards. **WCAG 2.2 AA:** missing landmarks/skip link affect 1.3.1/2.4.1. **Complexity:** low–medium. **Regression:** axe + snapshot. **Verification status:** Verified.

---

### Question 142 — Keyboard Navigation Audit

Desktop Tab sequence (12 presses): logo link → About → Work → Contact → Resume → unnamed `<a>` (hero scroll dot) → 6× "View Credential →". Focus outline `auto` (visible) on all. No keyboard trap detected in first 12 tabs. Icon-only `<div onClick>` project/certificate buttons are **not focusable** — their function is keyboard-inaccessible. Mobile menu `<img onClick>` is not focusable/operable by keyboard. No Escape handling (Q134). Form inputs and Send button reachable later. No `accesskey`/skip link.
**Reproduction:** load page, press Tab 6 times → focus lands on unlabeled hero link; try reaching GitHub icon button on project card → never focused. **Verification status:** Verified.

---

### Question 143 — Accessible Names and ARIA Audit

From DOM + accessibility snapshot:
- Unnamed links: hero scroll-dot `<a href="#about">` (no text), 5 footer social `<a>` (icon-only, no aria-label), project GitHub/globe `<div>`s (not controls), certificate link icon `<div>`.
- `img "logo"`, `img "menu"` have alt text; menu alt never changes to "close" and has no `aria-expanded`.
- Form inputs have `placeholder` but **no associated `<label for>`** (labels wrap inputs, so accessible name derives from wrapping text — snapshot shows placeholders; wrapping label text is adjacent). `required` present.
- No ARIA live region for form success/error (`alert()` used).
- `aria-*` usage: none found. No redundant roles.
**Recommendations:** add `aria-label` to icon links/buttons, `aria-expanded`/`aria-controls` to menu, `role="status"` for form feedback. **Verification status:** Verified.

---

### Question 144 — Screen-Reader Experience Assessment

**No real screen reader was available** — assessment is from Playwright accessibility snapshot only, not actual NVDA/VoiceOver testing.
Snapshot observations: hero heading and paragraph present; Typewriter role text appears as an empty `<p>` at one sampling moment (dynamic text may be announced repeatedly as it cycles); education Emoji exposed as generic text; Experience section snapshot showed heading but timeline card contents were not visible in the truncated snapshot (possibly off-screen/hidden animation); projects/certificates readable; 5 footer links unnamed; canvases not present in tree (no names) — effectively decorative but not explicitly hidden.
**Risks:** continuous Typewriter updates can generate repeated announcements; decorative canvases/emoji should be hidden; `alert()` modals are announced but block context. **Verification status:** Partially Verified (snapshot, not real SR).

---

### Question 145 — Color Contrast and Visual Accessibility

Measured in-browser WCAG relative-luminance ratios:

| Element | FG / BG (RGB) | Ratio | AA (normal text) |
|---|---|---:|---|
| Body text `text-[17px]` | 229,231,235 / 5,8,22 | **16.11** | Pass |
| Section subtitle | 170,166,195 / 5,8,22 | **8.50** | Pass |
| Timeline bullet | 243,243,243 / 29,24,54 | **15.31** | Pass |
| Certificate description | 170,166,195 / 5,8,22 | **8.50** | Pass |
| Submit button | 255,255,255 / 14,116,144 | **5.36** | Pass |
| Nav link | 170,166,195 / 5,8,22 | **8.50** | Pass |
| Input text | 255,255,255 / 21,16,48 | **18.28** | Pass |

Gradient text (`blue/green-text-gradient` with transparent fill) and placeholder text were **not measurable** by this method (gradient backgrounds / text-fill-color transparent) — Unknown, require manual/axe assessment. All measured pairs pass AA. **Verification status:** Verified for measured pairs. **Limitations:** gradients, hover/focus states, image-backed backgrounds not measured.

---

### Question 146 — Reduced-Motion Accessibility

Context created with `reducedMotion:'reduce'`: `matchMedia('(prefers-reduced-motion: reduce)').matches === true`, yet **58 CSS animations running**, `.edu-completion-badge` animation duration `3s`, Typewriter still cycling. No `@media (prefers-reduced-motion)` in `index.css` (grep verified); Framer Motion not configured with `MotionConfig reducedMotion="user"`; react-tilt/Stars/Earth/Float unaffected.
**Impact:** users with vestibular disorders get continuous motion; no content is removed, so accessibility would not be lost if disabled. **Recommendation:** centralized CSS `@media (prefers-reduced-motion: reduce) { *,*::before,*::after { animation-duration:.01ms!important; transition-duration:.01ms!important }}` plus Framer `MotionConfig`, `Typewriter` static role, and disabling Float/autoRotate/Stars rAF. **Complexity:** low–medium. **Regression:** `document.getAnimations().filter(running).length === 0` under emulation. **Verification status:** Verified.

---

### Question 147 — Zoom, Text Enlargement and Reflow

- 320×568 with DPR 4 (high-density equivalent): `scrollWidth 341 > clientWidth 320`, h1 40 px — horizontal scrolling, fails WCAG 1.4.10 reflow at 320 px equivalent.
- Real browser zoom (Ctrl+Plus) and text-only enlargement were **not executed** — headless emulation via viewport/DPR is not equivalent; **Unknown**.
- Fixed-height containers: `h-[230px]` images (object-cover), `min-h-[280px]` service cards, `h-[350px]` Earth — may clip enlarged text.
- Hero and form remain readable at 320 px apart from the 36 px overflow.
**Verification status:** Verified viewport simulation; actual zoom Unknown.

---

### Question 148 — Cross-Browser Compatibility

Available browsers: Playwright Chromium 1254/1255 + headless shell only; `chrome`, `msedge`, `firefox`, `webkit` binaries not found on PATH. **Tested:** Chromium 158 only. **Untested:** Chrome stable, Edge, Firefox, Safari, iOS Safari, Android Chrome.
Matrix (source-based risks):
| Feature | Chromium | Firefox/Safari risk |
|---|---|---|
| WebGL2 via R3F 8 | Verified | likely OK; context limits differ |
| SVG as WebGL texture | warnings reproduced | may differ/fail on Safari |
| `matchMedia.addEventListener` | OK | Safari <14 needs legacy `addListener` |
| `window.open("_blank")` noopener | implicit | older browsers expose opener |
| WebP/AVIF | OK | Safari WebP supported ≥14; AVIF partial |
| CSS `conic-gradient`, `-webkit-mask-composite` | OK | Safari needs `-webkit-mask` (present partially) |
| `color-scheme`, `aspect-ratio` | OK | modern browsers OK |
| EmailJS SDK | generic fetch | OK |
**Verified defects:** mobile nav keyboard/ARIA, overflow, reduced-motion — browser-independent. **Physical-device testing required.** **Verification status:** Partially Verified; no false cross-browser claims.

---

### Question 149 — Accessibility Remediation Architecture

| Priority | Component | Problem | WCAG | Remediation | Complexity | Impact | Regression |
|---|---|---|---|---|---|---|---|
| P1 | Navbar | img-as-button, no aria-expanded, Escape fails | 2.1.1,4.1.2 | `<button>` + ARIA + Escape | low | high | keyboard test |
| P1 | App | no `<main>`/skip link/`<header>` | 1.3.1,2.4.1 | landmarks + skip | low | high | axe |
| P1 | Canvases | whole-page blank on failure | 4.1, availability | Q119 boundary | medium | critical | interception |
| P2 | Cards | unnamed icon controls | 4.1.2,2.4.4 | `<a aria-label>` 44×44 | low | high | name audit |
| P2 | Hero | unnamed scroll link; typewriter churn | 2.4.4,4.1.3 | label + static text | low | medium | snapshot |
| P2 | Global | reduced-motion ignored | 2.3.3 | centralized CSS/Framer | low | high | getAnimations |
| P2 | About | 36 px overflow at 320–414 | 1.4.10 | breakpoint-aware x offset | low | high | reflow test |
| P3 | Form | `alert()` feedback, no status | 4.1.3 | `role="status"` | low | medium | SR test |
| P3 | Timeline | non-semantic list | 1.3.1 | `<ol>/<li>` | medium | medium | snapshot |
| P3 | Emoji | decorative text exposed | 1.1.1 | `aria-hidden` | low | low | snapshot |

**Automated vs manual:** axe/snapshot can verify names/landmarks/contrast; actual screen-reader announcement quality, touch, and reduced-motion comfort need manual testing. **A perfect Lighthouse a11y score does not prove WCAG compliance.** **Verification status:** Verified problems; plan proposed.

---

### Question 150 — Consolidated Round 3 Assessment

**Newly confirmed defects:** whole-page failure on WebGL/model failure (carried from R2, re-confirmed); EducationCard transform causing 36 px overflow at 320–414 px; mobile menu alt/aria/Escape defects; unnamed icon controls; no landmarks/skip link; reduced-motion ignored; direct-hash/reload scroll failure re-confirmed in fresh contexts; demand-based canvases still animate continuously; off-screen Stars/computer continue drawing; background rAF throttled ~88 % by browser, not app.
**Corrections:** both requested `docs/` files are missing (reported); Round 2's "16 is universal limit" nuance retained; hash scroll failure confirmed only in fresh contexts (earlier non-zero result was context-state artifact); `prefers-reduced-motion` was previously unknown — now measured.
**Priorities:** P1 = 3D failure isolation, mobile menu keyboard/ARIA, landmarks/skip, responsive overflow, reduced-motion. P2 = continuous off-screen rendering, 16 contexts, SVG textures, font critical path, card/link names, direct-hash. P3 = unused assets, caniuse-lite, Fast Refresh warnings, same-repo mismatch.
**Highest-impact opportunities:** error boundary + static fallback; fix Stars allocation; breakpoint-aware animations; lazy/intersection-gated canvases; self-host fonts; replace 13 balls with SVG/instanced; optimize 15 MB computer textures.
**Owner decisions required:** retain/remove computer, Earth, balls, Stars; brand tolerance for flatter static icons; hosting/build source for Netlify; EmailJS dashboard controls.
**Round 4 topics:** real-device and cross-browser testing; post-fix LCP/transfer deltas; actual SR testing; CDP coverage + renderer.info instrumentation; Netlify build provenance.
**Verification status:** Verified assessment; estimates marked.

---

# Required appendices (1–58)

1. **Executive summary** — Q150; both `docs/` files missing; no changes made.
2. **Previous documentation review** — `docs/` absent; glob `*AUDIT*.md` → 0 files; Round 1–2 conversation used instead.
3. **Complete React component hierarchy** — Q101.
4. **Component architecture diagram** — Q101 ASCII tree.
5. **Component responsibility matrix** — Q102.
6. **Component complexity table** — Q103.
7. **State management inventory** — Q105.
8. **React rendering measurements** — Q106: 327 commits/6 s; +41/+65/+46/+23 by phase; draws 1,835→3,526→5,677→6,622→9,532.
9. **Memoization assessment** — Q107.
10. **Effect and event listener inventory** — Q108.
11. **Frontend architecture alternatives** — Q110.
12. **Complete Three.js scene inventory** — Q111.
13. **WebGL context ownership matrix** — Q112 (ctx1 computer, ctx2–14 balls, ctx15 stars, ctx16 earth).
14. **Canvas frame-loop matrix** — Q113.
15. **Off-screen rendering measurements** — Q114; Stars ~146 draws/s, computer ~229 draws/s while off-screen.
16. **Background-tab behavior** — Q115: 434 → 50 → 433 draws/3 s.
17. **CPU/GPU measurement results** — Q116; renderer ANGLE/AMD, no GPU % available.
18. **Frame-time/FPS results** — Q116: median 6.90 ms, p95 7.00 ms, max 48.60 ms, 4/180 >33 ms.
19. **Draw-call and scene statistics** — Q117; glTF triangle/vertex counts; renderer.info unavailable.
20. **Graphics failure-isolation architecture** — Q119.
21. **Individual 3D retention matrix** — Q120.
22. **Complete static asset inventory** — Q121; 51 src assets 3.31 MB, 61 public 18.84 MB.
23. **Largest 25 assets** — Q121/Q122; top: scene.bin 4,282,040 B; Material_baseColor.jpeg 2,927,179 B; scene.gltf 1,787,071 B; Material.074_25 1,732,397 B; planet scene.bin 1,649,176 B; herobg.png 930,529 B.
24. **Computer model optimization assessment** — Q123.
25. **Earth model optimization assessment** — Q124.
26. **Technology icon optimization** — Q125.
27. **Project/certificate image assessment** — Q126.
28. **Unused/duplicate assets** — Q127.
29. **JavaScript bundle attribution** — Q128.
30. **Proposed code-splitting architecture** — Q129.
31. **Proposed resource-loading architecture** — Q129.
32. **CSS optimization assessment** — Q130.
33. **Font-loading assessment** — Q130.
34. **Responsive breakpoint matrix** — Q131.
35. **Multi-viewport results** — Q132 table.
36. **Horizontal overflow findings** — Q133: +36 px at 320–414; EducationCard x offset.
37. **Mobile navigation findings** — Q134.
38. **Responsive defect register** — Q132–140.
39. **Touch/pointer findings** — Q138.
40. **Navigation reliability results** — Q139.
41. **Semantic HTML audit** — Q141.
42. **Keyboard navigation results** — Q142.
43. **Accessible name and ARIA findings** — Q143.
44. **Accessibility tree assessment** — Q144 (snapshot-based, no real SR).
45. **Color contrast table** — Q145.
46. **Reduced-motion results** — Q146: 58 running animations under `reduce`.
47. **Zoom/reflow results** — Q147: 320 px +36 px; real zoom unavailable.
48. **Browser compatibility matrix** — Q148: Chromium only.
49. **Accessibility remediation plan** — Q149.
50. **Corrections to previous rounds** — Q150 + missing docs.
51. **Prioritized engineering risk register** — Q150.
52. **Estimated optimization opportunities** — Q120/Q123–130; estimates labelled.
53. **Decisions requiring owner approval** — Q120/Q150.
54. **Exact commands and tools used** — PowerShell `Get-ChildItem/Measure-Object/Select-String`, `grep -rn`, `npm ls`, `git status`, Playwright `browser_run_code_unsafe` (CDP, init scripts, addInitScript hook, route interception, viewport loop, accessibility snapshot), `read`/`glob`.
55. **Unavailable tools/blocked investigations** — docs missing; React Profiler attribution; renderer.info/source maps; real browsers other than Chromium; real screen reader; browser zoom; GPU power/thermal; physical devices; EmailJS dashboard; Netlify build source.
56. **Remaining uncertainties** — Q150.
57. **Round 4 topics** — Q150.
58. **Initial and final Git status** — both clean, detached HEAD `7f3a0c939a7c6fa2ce6ce96c0bd1582f42855e99`; ignored artifacts only (`dist/`, `node_modules/`, `.playwright-mcp/`).

---

**What I skipped / risk to know:** the two required `docs/` files were absent, so this round rests on the Round 1–2 conversation record; I could not run React Profiler attribution, renderer.info, real screen readers, non-Chromium browsers, or physical-device zoom — those findings are explicitly marked Partial/Unknown rather than fabricated. No changes were made, and Round 4 was not started.