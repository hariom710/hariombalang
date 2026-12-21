# Architecture Master Specification

Version 1.0 | 2026-12-15 | Planning baseline `a7af6ffc2f3fb9d994074609d1bad42278a11597`

## Authority and evidence

Repository: `hariom710/hariombalang`, branch `main`; owner-confirmed production URL: https://hariombalang.netlify.app/. Read root `AGENTS.md` v1.2 and `FRONTEND_MASTER_SPECIFICATION.md`. Latest explicit owner instructions prevail over historical recommendations. Source: supplied frontend specification v1.0 and Phase 00 discovery report; their VERIFIED labels mean reported verification by OpenCode, not independent execution here. Revalidate against current checkout. All new methods and targets are proposals unless explicitly approved.

Preserve every existing animation, feature, original asset and file; no deletion, static 3D substitution, new mobile restrictions, quality reduction or light/theme switching. Reduced motion only on explicit visitor preference. No production deployment or deployment-triggering push without approval. Record before/after evidence, failures and rollback.

**Phase 12E-D final structure (implemented, OD-21):** `components/layout/` (Navbar, Footer), `components/sections/` (Hero, About, Education, Experience, TechStack, Projects, Certifications, CodingProfiles, Contact, Feedbacks), `components/cards/` (7 cards), `components/canvas/` (Computers, Earth, Ball, Stars, Comet, relocated Loader, index, Comet.css), `components/ui/` (Tilt), root `components/index.js` barrel updated. All 14 relocations via git mv; implementation bodies byte-identical (imports stripped); 0 unresolved imports / 0 cycles; App.jsx direct imports updated, barrel export names preserved; anchors and section order unchanged; production bundle byte-identical to 12EC. Full cumulative verification remains 12E-E.

**Phase 12E-C intermediate structure (implemented):** All seven card components now exist under `src/components/cards/` (ServiceCard, EducationCard from 12E-B; ExperienceCard, ProjectCard, CertificateCard, ProfileCard, FeedbackCard from 12E-C). Sections renamed via git mv: Works→Projects (#works), Certificates→Certifications (#certificates), Tech→TechStack (#tech) with component identifiers and App/barrel imports updated; anchors unchanged. Coding profile data in `src/constants/codingProfiles.jsx` (byte-identical, SVG icons preserved). Contact form logic in `src/hooks/useContactForm.js` returning `{formRef,form,loading,notice,handleChange,handleSubmit}`; dynamic EmailJS import preserved at valid-submission boundary. Full folder relocation to layout/sections/ui remains 12E-D. 44 source files, 0 circular dependencies.

**Phase 12E-B intermediate structure (implemented):** `src/constants/education.js` (3 records, byte-identical to original), `src/components/cards/EducationCard.jsx`, `src/components/cards/ServiceCard.jsx`, `src/components/Education.jsx`. About retains the single `SectionWrapper(About,"about")` and renders `<Education/>` inline at the original JSX position (no second wrapper/anchor/App change). ServiceCard FE-I-43 corrected separately with `usePrefersReducedMotion()`. Full relocation to final folders remains 12E-D; no other cards/sections extracted yet.

**Owner-approved architecture refactor (OD-21, Phase 12E-A):** Component separation, dedicated card components (`components/cards/`), folder restructuring (`components/{layout,sections,cards,canvas,ui}`, `hooks/useContactForm.js`, `constants/{education.js,codingProfiles.jsx}`), and approved section renames (Works→Projects, Certificates→Certifications, Tech→TechStack with anchors unchanged) are approved. Revised sequence: 12C → 12E-A (audit/baseline) → 12E-B (About/Education) → 12E-C (cards/sections/data/contact logic) → 12E-D (folders/imports) → 12E-E (verification) → 12D (deferred, not cancelled) → 13 → 14–20. Permanent requirement: no loading-performance regression; separation must not become runtime fragmentation (no React.lazy per section/card, no new chunks, no new WebGL contexts, static imports preserved). Preserve all 31 animation families, 112 protected assets, .bak files, section anchors and the OD-20 Contact career block. No BaseCard abstraction, no duplicate implementations.

## SECTION 03 — Existing frontend baseline

### 3.1 Installed technology stack `[VERIFIED]`

Versions read from `node_modules/*/package.json` on 2026-12-15. Declared ranges are in `package.json`.

| Dependency | Installed version | Purpose / location |
|---|---|---|
| react | 18.2.0 | `src/main.jsx`, all components |
| react-dom | 18.2.0 | `createRoot` in `src/main.jsx:6–9` |
| vite | 4.5.14 (Phase 04A security patch) | `vite.config.js`, dev/build |
| @vitejs/plugin-react | 4.0.3 | JSX transform |
| three | 0.155.0 | all `src/components/canvas/*` |
| @react-three/fiber | 8.13.6 | `<Canvas>`, `useFrame`, `frameloop="demand"` |
| @react-three/drei | 9.122.0 (Phase 04A security patch) | `useGLTF`, `useTexture`, `Float`, `Decal`, `Points`, `OrbitControls`, `Preload`, `Html` |
| maath | 0.7.0 | `Stars.jsx:4,10` `random.inSphere` |
| framer-motion | 10.15.0 | `SectionWrapper`, all entrance/scroll/hover motion |
| react-tilt | 1.0.2 | About, Experience, Works, Certificates |
| react-simple-typewriter | 5.0.1 | `Hero.jsx:5,22–28` |
| react-router-dom | 6.30.6 (Phase 04A security patch) | `BrowserRouter` / `Link` |
| react-icons | 4.10.1 | `Footer.jsx:3` |
| react-vertical-timeline-component | 3.6.0 | `Experience.jsx:2,7` |
| @emailjs/browser | 3.11.0 | `Contact.jsx:3,37–48` |
| tailwindcss | 3.3.3 | `tailwind.config.js`, `index.css` |
| postcss | 8.5.35 (Phase 04A security patch) | CSS pipeline |
| autoprefixer | 10.4.14 | CSS pipeline |
| eslint | 8.46.0 | `npm run lint` |
| gh-pages | 5.0.0 | `package.json:7` deploy script (stale target) |

No TypeScript, no state-management library, no test framework, no CI config, no additional frontend framework.

Phase 04A added same-major `overrides` for cross-spawn, @babel/traverse, brace-expansion, braces, browserslist, flatted, js-yaml, lodash, minimatch and picomatch; no architecture or major-version change. Remaining critical/high advisories require Phase 05 semver-major upgrades (vitest/vite/react-router). Phase 04C added a local-only `tools/security-preview.mjs` header server for CSP verification and opener isolation on three programmatic `window.open` calls; no production runtime architecture changed. Phase 04D verified a peer mismatch: `@monogrid/gainmap-js@3.7.5` (via drei) requires three >=0.159.0 while three@0.155.0 is pinned; install and build succeed and all 104 output hashes reproduce identically, so the mismatch is recorded for Phase 05 rather than silently changed. Phase 05A researched two remediation paths: drei 9.100.x (no gainmap dependency, above the vulnerable drei range) with three 0.155, or three >=0.159 with current drei; the coordinated graphics migration is Phase 05F. Phase 05B+05C upgraded the build stack to Vite 8.4.4 and plugin-react 6.3.1, migrating `output.manualChunks` to `build.rolldownOptions.output.codeSplitting.groups` per the official Vite 8 migration guide; React and graphics dependencies were not changed. Phase 05D upgraded react-router-dom to 7.18.7 (react-router 7.18.7, @remix-run/router removed) while retaining the minimal BrowserRouter/Link architecture; no application source change was required and hash anchors remain handled by App's mount effect. Phase 05E upgraded React and React DOM to 18.3.1 as a transition release; no deprecated APIs or development warnings were found, and React 19 plus the graphics stack remain a coordinated Phase 05F migration.

### 3.2 Entry point, routing, composition `[VERIFIED]`

- `src/main.jsx:6–9`: `ReactDOM.createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>)`.
- `src/App.jsx:16–36`: `<BrowserRouter>` wraps a `div.relative.z-0.bg-primary`; sections are rendered in order: Navbar, Hero, About, Experience, Tech, Works, Certificates, CodingProfiles, StarsCanvas background, Contact, Footer. There are **no `<Route>` elements** — the router is used only for `<Link to="/">` in the navbar.
- `src/hoc/SectionWrapper.jsx:7–23`: wraps each section in `motion.section` with `variants={staggerContainer()}`, `initial="hidden"`, `whileInView="show"`, `viewport={{once:true, amount:0.05}}` and injects `<span className="hash-span" id={idName}>`.
- Anchor IDs actually rendered (browser snapshot): `hero, about, work, tech, works, certificates, profiles, contact, footer`. `Feedbacks` is absent because the component is not mounted.

```mermaid
flowchart TD
    M[main.jsx] --> A[App.jsx / BrowserRouter]
    A --> NAV[Navbar]
    A --> H[Hero → ComputersCanvas]
    A --> AB[About → ServiceCard ×4 + EducationCard ×3]
    A --> EX[Experience → VerticalTimeline ×5]
    A --> TE[Tech → BallCanvas ×13 / 6 mobile]
    A --> WO[Works → ProjectCard ×3]
    A --> CE[Certificates → CertificateCard ×8]
    A --> CP[CodingProfiles → ProfileCard ×4]
    A --> ST[StarsCanvas background]
    A --> CO[Contact → form + EarthCanvas]
    A --> FO[Footer]
    K[constants/index.js] --> NAV & AB & EX & TE & WO & CE & CO
    U[utils/motion.js] --> AB & EX & TE & WO & CE & CP & CO
    AS[assets/index.js] --> K & NAV & WO
    FB[Feedbacks.jsx] -. unmounted .-> X[not rendered]
```

### 3.3 State, CSS, animation, graphics `[VERIFIED]`

- **State:** only local `useState`/`useRef`: `Navbar` (active, toggle), `Tech` (isMobile), `ComputersCanvas` (isMobile), `Contact` (form, loading), `About.EducationCard` (isHovered). No Context, Redux, Zustand or global store. No error boundaries.
- **Responsive:** Tailwind `xs=450px` (`tailwind.config.js:18–20`), `sm/md/xl` defaults; `matchMedia("(max-width: 768px)")` in `Tech.jsx:11–17` and `Computers.jsx:38–57` with correct listener cleanup.
- **CSS:** Tailwind directives plus 446 lines of custom CSS in `src/index.css`; 9 CSS keyframes (`edu-node-breathe`, `edu-holographic`, `edu-border-pulse`, `edu-badge-shine`, `edu-float`, `snake-travel`, `timeline-border-shift`, `border-spin`, `mulShdSpin`), gradients, `.hash-span` anchor offset and global smooth scroll.
- **Animation:** Framer Motion variants in `src/utils/motion.js:1–88` (`textVariant`, `fadeIn`, `zoomIn`, `slideIn`, `staggerContainer`); `SectionWrapper` scroll reveals; 31 animation families inventoried in Section 22.
- **Graphics:** 16 DOM `<canvas>` elements were observed in Chrome (computer 1 + balls 13 + Earth 1 + stars 1); the active WebGL context count was **not independently verified** and must not be presented as a separately measured metric. GLTF data: desktop scene 685 meshes / 1,514 nodes / 86 materials / 54 textures / 51 images / 3,616 accessors / ~88,539 vertices / 0 animation clips; planet scene 2 meshes / 7 nodes / 2 materials / 2 textures / ~33,091 vertices / 1 clip. `frameloop="demand"` on Ball/Earth/Computers; continuous `useFrame` on Stars. `prefers-reduced-motion` is reported `true` in the earlier test browser but is not read anywhere in source.
- **Asset loading:** static ES imports via `src/assets/index.js`; `useGLTF`/`useTexture` from Drei; `<Suspense fallback={<CanvasLoader/>}>` inside canvas components; `Preload all` in all four canvases; `loading="lazy"` on Works/Certificates card images.
- **Phase 03B graphics correctness:** star positions come from `src/utils/stars.js` (shared with tests) using 4998 floats / 1666 complete XYZ groups. Ball decals are rasterized in memory from their native SVG sources before WebGL upload with single-level sampling; no renderer or asset conversion change.
- **Error handling:** `webglcontextlost` listeners only call `preventDefault()` (`Stars:51–55`, `Computers:72–76`, `Earth:39–43`); no restoration, no error boundary, no disposal. Contact form source uses `alert()` for validation/success/failure and `console.error` at `Contact.jsx:56`; this is source-integration evidence only. Actual successful message delivery is `NOT TESTED` and must never be claimed without a mocked or explicitly authorized test.
- **Testing infrastructure:** none. `npm run build` passes (1548 modules, 12.22 s, 879 KB Three chunk warning). `npm run lint` fails with 136 problems (109 errors, 27 warnings). `npm audit` reports 42 vulnerabilities (2 critical, 22 high, 17 moderate, 1 low).

### 3.4 Component inventory `[VERIFIED]`

| # | Component | Path | Responsibility / protected behavior |
|---|---|---|---|
| 1 | App | `src/App.jsx` | Section composition, Router |
| 2 | Navbar | `src/components/Navbar.jsx` | Fixed nav, desktop/mobile menu, resume links, hover effects |
| 3 | Hero | `src/components/Hero.jsx` | Typewriter ×7 roles, computer canvas, scroll dot |
| 4 | About | `src/components/About.jsx` | Intro, 4 ServiceCards, 3 EducationCards, 5 CSS keyframes |
| 5 | Experience | `src/components/Experience.jsx` | Tilt heading, vertical timeline ×5 |
| 6 | Tech | `src/components/Tech.jsx` | 13 balls; mobile cap of 6 + static icons |
| 7 | Works | `src/components/Works.jsx` | 3 project cards, Tilt, lazy images, link icons |
| 8 | Certificates | `src/components/Certificates.jsx` | 8 certificate cards, Tilt, lazy images, credential links |
| 9 | CodingProfiles | `src/components/CodingProfiles.jsx` | 4 profile cards, rotating conic-gradient borders |
| 10 | Contact | `src/components/Contact.jsx` | EmailJS form, rotating Google gradient, Earth |
| 11 | Feedbacks | `src/components/Feedbacks.jsx` | Testimonials — **not mounted** |
| 12 | Footer | `src/components/Footer.jsx` | 5 social links, hover scale |
| 13 | Loader | `src/components/Loader.jsx` | Drei `Html` progress spinner |
| 14 | Components barrel | `src/components/index.js` | Exports |
| 15 | SectionWrapper | `src/hoc/SectionWrapper.jsx` | Scroll reveal HOC + hash anchor |
| 16 | motion utils | `src/utils/motion.js` | 5 Framer variant factories |
| 17 | constants | `src/constants/index.js` | nav 3, services 4, technologies 13, experiences 5, testimonials 3, projects 3, certificates 8 |
| 18 | assets barrel | `src/assets/index.js` | 37 asset exports |
| 19 | BallCanvas | `src/components/canvas/Ball.jsx` | Float/Decal/OrbitControls ball |
| 20 | ComputersCanvas | `src/components/canvas/Computers.jsx` | GLTF computer, lights, OrbitControls, mobile-hidden |
| 21 | EarthCanvas | `src/components/canvas/Earth.jsx` | GLTF Earth, autoRotate |
| 22 | StarsCanvas | `src/components/canvas/Stars.jsx` | 5,000-point animated star field |
| 23 | Canvas barrel | `src/components/canvas/index.js` | Exports |
| 24 | styles | `src/styles.js` | Shared Tailwind class tokens |
| 25 | index.css | `src/index.css` | Gradient/keyframe/global styles |

### 3.5 Performance evidence — current vs historical

| Evidence class | Source | Values | Treatment |
|---|---|---|---|
| Current build `[VERIFIED]` | This investigation, `npx vite build` to temp dir | 1548 modules, 12.22 s; three 879.01 KB (gzip 240.87), vendor 152.62 KB (49.50), motion 96.47 KB (32.59), index 74.90 KB (25.92), CSS 33.06 KB (7.14), index.html 4.36 KB | Current baseline |
| Current dev browser `[VERIFIED]` | Attached Chrome, 1000×700, dev server | 187 requests, DCL 2026 ms, load 2029 ms, 16 canvases, 25 images / 0 broken, heap 57.7 MB used / 92.0 MB total, 1 NaN geometry error + 4 WebGL warnings | Current, dev only; not production |
| Historical `[HISTORICAL]` | `docs/Reports/questions1.md:803` | cold desktop FCP/LCP 1216 ms, 90 resources, 20.75 MB transferred, CLS 0.00706, 16 contexts; cached mobile 390×844 FCP/LCP 392 ms, 9.9 KB, 8 contexts | Not treated as current |
| Historical `[HISTORICAL]` | `docs/Reports/questions2.md:667,885` | Chrome 158, 1280×720 DPR1 / 390×844 DPR2; throttled FCP 4172/4184 ms; TBT/INP unavailable | Not treated as current |

**Do not invent measurements.** Any metric not present in the two current rows above is NOT MEASURED in this specification.

---

## SECTION 23 — 3D rendering architecture

### 23.1 Current architecture `[VERIFIED]`

- Four canvas components create **16 WebGL contexts**: `ComputersCanvas` (1), `BallCanvas` ×13, `EarthCanvas` (1), `StarsCanvas` (1).
- Cameras: computer `[20,3,5], fov 25`; Earth `fov 45, near .1, far 200, position [-4,3,6]`; stars `[0,0,1]`; balls default perspective. DPR `[1,1.5]` on computer/Earth/stars; balls default.
- Lighting: computer hemisphere .35 + ambient .2 + point 1.5 + spotlight with 1024 shadow map; balls ambient .25 + directional; Earth/stars rely on materials.
- Materials/geometries: computer primitive GLTF; balls `icosahedronGeometry([1,1])`, `meshStandardMaterial` flatShading with `Decal`; stars `Points`/`PointMaterial` size .002, `sizeAttenuation`, color `#f271c8`.
- Controls: `OrbitControls` on computer/Earth/balls (`enableZoom=false`, polar clamps on computer/Earth); Earth `autoRotate`.
- Render loops: computer/Earth/balls `frameloop="demand"`; stars continuous `useFrame`.
- Lifecycle: `Preload all` in all canvases; `useGLTF`/`useTexture` caching; `webglcontextlost` handlers only `preventDefault()`; no `webglcontextrestored`, no `dispose()`, no error boundary.
- Pointer/touch: OrbitControls handles drag; stars container has `pointerEvents:none`; mobile computer disabled by matchMedia; tech balls capped on mobile.

### 23.2 Proposed investigation `[PROPOSED]`

- Shared WebGL renderer / R3F `<View>` architecture with multiple scenes/viewports; shared geometries/materials/texture cache; instancing where compatible.
- Render scheduling that keeps continuous visual motion (Float, autoRotate, stars) without blanking offscreen scenes at section entry.
- Responsive canvas updates and camera aspect handled on resize without recreating contexts.
- Safe disposal respecting shared ownership; context-loss + restoration recovery bounded retries.

### 23.3 Governance `[OWNER]`

- Shared rendering is permitted **only** if visual and interaction behavior remains equivalent (A25–A28).
- Do **not** mandate a particular WebGL context count if achieving it requires removing or degrading animations.
- Isolated proof-of-concept phase first (FE-07); production migration only after visual parity tests and owner approval.

---

## SECTION 27 — React frontend architecture

### 27.1 Current `[VERIFIED]`

Flat component folders, static data in `constants/index.js`, local state only, HOC for section wrapper, `utils/motion.js` for animation factories, no providers/global store, `Suspense` only inside canvas components, no error boundaries.

```mermaid
graph LR
    subgraph Proposed
      A[App composition] --> S[Section components]
      A --> SH[Shared UI components]
      A --> G[Graphics components]
      A --> D[Content data]
      A --> H[Hooks: mediaQuery/activeSection/reducedMotion]
      A --> U[Utils: motion/assets/format]
      A --> E[Error boundaries + fallbacks]
      A --> L[Loading states]
    end
```

### 27.2 Proposal `[PROPOSED]`

- Keep the existing folder structure; add `src/hooks/` for reusable `useMediaQuery`, `useActiveSection`, `useReducedMotionPreference` (only for explicit visitor preference).
- Keep data in `constants`; consider typed data modules only if TypeScript migration is approved (not assumed).
- Add per-graphics error boundary with failure-only fallback; do not wrap functioning scenes in fallbacks.
- Minimal memoization based on profiling; no premature abstraction, no unnecessary providers, no global state library, no theme provider.
- Clear dependency boundaries: content → components → graphics; utilities pure; no circular imports.
- Component lifecycle: cleanup all listeners/observers/timers; shared GPU ownership rules before disposal.

---

## SECTION 32 — Frontend reliability and error handling

- Add React error boundaries around graphics only, with failure-only fallback; one failed canvas must not blank the page `[VERIFIED: currently no error boundary]`.
- WebGL context loss: keep `preventDefault()`, add bounded `webglcontextrestored` reinitialization; fallback only on genuine failure.
- Asset/texture/GLTF load failures: retry with bounded backoff; show loader timeout state; preserve rest of site.
- Font/network failures: fallback font stack; no layout collapse.
- Contact form failures: inline error, mocked in tests, no real sends.
- Cleanup: media-query listeners already cleaned in `Tech.jsx:11–17` and `Computers.jsx:38–57`; extend to all observers/timers; dispose owned GPU resources respecting shared ownership.
- **Confirmed defect:** Stars NaN geometry (`Stars.jsx:10` + `stride={3}` at line 23; maath writes 3 floats/point). Verify intended count is **5,000 points** before fixing with `new Float32Array(5000 * 3)`. Preserve rotation δ/10 and δ/15 and point density.
- **Investigate** WebGL warnings `texSubImage2D: bad image data` and `Texture is immutable` (browser console); likely SVG/decal or texture upload path; root cause `[UNVERIFIED]`.

---

## SECTION 36 — Frontend dependency modernization

| Dependency | Current | Purpose | Constraint / issue | Upgrade strategy | Animation risk | Regression | Rollback |
|---|---|---|---|---|---|---|---|
| react / react-dom | 18.2.0 | UI | R3F 8 requires React 18 | stay on 18 unless coordinated | high | A01–A31 + build | pin previous versions |
| vite | 4.4.7 | build/dev | outdated Browserslist data | controlled minor update | low | build + preview | lockfile revert |
| @vitejs/plugin-react | 4.0.3 | JSX | tied to Vite | match Vite | low | build | revert |
| three | 0.155.0 | 3D | API changes in newer majors | staged major update after PoC | high | A25–A28 visual diff | revert pin |
| @react-three/fiber | 8.13.6 | R3F | v9 needs React 19 | no jump without React plan | high | 3D traces | revert |
| @react-three/drei | 9.80.0 | helpers | transitive audit findings | controlled minor/patch | high | A22–A28 | revert |
| framer-motion | 10.15.0 | animation | API mostly stable | minor updates only after trace parity | high | A01–A24 | revert |
| react-router-dom | 6.14.2 | links | audit high via `@remix-run/router` | controlled minor | low | nav tests | revert |
| react-icons | 4.10.1 | footer icons | low risk | minor | low | visual | revert |
| @emailjs/browser | 3.11.0 | contact | config hardcoded | keep version; move config to env | low | mocked form | revert |
| react-tilt | 1.0.2 | tilt | unmaintained | consider maintained fork only with parity | high | A23 | revert |
| react-simple-typewriter | 5.0.1 | roles | keep words/timing | minor only with trace | high | A01 | revert |
| react-vertical-timeline-component | 3.6.0 | timeline | CSS import | minor | medium | timeline visuals | revert |
| maath | 0.7.0 | stars | NaN bug is in usage, not version | keep until fix verified | high | A28 | revert |
| tailwindcss | 3.3.3 | CSS | `mode:"jit"` legacy | controlled update | medium | visual diff | revert |
| postcss / autoprefixer | 8.4.27 / 10.4.14 | CSS | low risk | minor | low | build | revert |
| eslint | 8.46.0 | lint | config not R3F-aware | add R3F plugin, then update | medium | lint parity | revert |
| gh-pages | 5.0.0 | deploy script | stale target repo | config change only, no deploy | none | config check | revert |
| testing deps | none | tests | no framework | evaluate Vitest/RTL/Playwright/axe in FE-03 | none | new tests | remove |

Do **not** invent latest version numbers. Do **not** remove animation libraries to reduce bundle size. Do **not** force `npm audit fix --force`.

---

## Implementation gates

Inventory mount/unmount and event ownership; profile React commits before memoizing. Prototype shared renderer separately, checking scissor bounds, camera aspect, pointer routing, stacking and independent scene clocks. Compare A25–A28 under identical inputs. Test context loss/recovery and repeated resizing. Keep original implementation if parity fails; no file deletion. Validate production build, full regression and resource cleanup after each dependency group.

Phase 05F-B state: active architecture is React 19.3.1 / R3F 9.8.2 / drei 10.7.9 / three 0.180.0 with the original
16 Canvas components unchanged. Local `Tilt.jsx` replaces react-tilt; `Loader.jsx` uses a stable drei Html portal.
Shared rendering, canvas consolidation and renderer reuse remain unimplemented Phase 07 work.
