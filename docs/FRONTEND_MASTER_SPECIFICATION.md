# FRONTEND MASTER SPECIFICATION

**Project:** Hariom Balang Portfolio Website — frontend modernization
**Repository:** https://github.com/hariom710/hariombalang.git
**Local directory:** `D:\projets\hariombalang`
**Document version:** 1.0
**Creation date:** 2026-12-15
**Repository baseline commit:** `a7af6ffc2f3fb9d994074609d1bad42278a11597` (`main`, “Initial commit: portfolio site”)
**Status:** AUTHORITATIVE for frontend implementation; implementation is **not** authorized by this document
**Scope:** Frontend only. Backend, database, cloud infrastructure, API contracts and production deployment execution are out of scope.

**OD-21 architecture note (Phase 12E-A):** The owner approved component separation, dedicated card components, folder restructuring (`components/{layout,sections,cards,canvas,ui}`, `hooks/`, `constants/`) and section renames (Works→Projects, Certificates→Certifications, Tech→TechStack; anchors unchanged). These are structural changes only — all section behavior, 31 animation families, 112 protected assets, section anchors, responsive card capacity and the OD-20 Contact career block are preserved. No loading-performance regression is permitted (see PERFORMANCE_MASTER_SPECIFICATION.md and `docs/Reports/Phase_12EA_Evidence/`). Phase 12E-A is audit/baseline only; extraction begins in 12E-B.

> **Status legend used throughout:** `[OWNER]` = explicit owner requirement (highest priority) · `[VERIFIED]` = confirmed by direct source/browser/build inspection in this or Phase 00 investigation · `[HISTORICAL]` = claim from the 13 historical documents, not re-measured as current · `[PROPOSED]` = engineering recommendation, not yet approved · `[UNVERIFIED]` = requires measurement or owner confirmation · `[REJECTED]` = conflicts with owner requirements.

> **Owner clarification (Phase 10A, authoritative):** The portfolio is a **personal Software Engineer portfolio for Hariom Balang — not an Apple website or Apple product showcase**. All "Apple-inspired" language in this specification denotes **transferable design principles only**: strong typography, clear hierarchy, consistent spacing, refined dark surfaces, purposeful whitespace, thoughtful motion and high-quality interaction polish. It does **not** authorize Apple logos, product styling, marketing language or brand imitation. The site must retain its **own distinctive identity**. This clarification does **not** relax any preservation requirement (animations, 3D graphics, sections, assets) and does **not** authorize new mobile graphics restrictions or reduced animation quality. See `docs/Reports/PHASE_10A_COMPLETION_REPORT.md` and `Phase_10A_Evidence/visual-identity-proposal.md`.

---

## Table of Contents

1. [SECTION 01 — Frontend vision and objectives](#section-01--frontend-vision-and-objectives)
2. [SECTION 02 — Non-negotiable owner requirements](#section-02--non-negotiable-owner-requirements)
3. [SECTION 03 — Existing frontend baseline](#section-03--existing-frontend-baseline)
4. [SECTION 04 — Apple-inspired design philosophy](#section-04--apple-inspired-design-philosophy)
5. [SECTION 05 — Premium dark color system](#section-05--premium-dark-color-system)
6. [SECTION 06 — Typography system](#section-06--typography-system)
7. [SECTION 07 — Spacing, layout and alignment system](#section-07--spacing-layout-and-alignment-system)
8. [SECTION 08 — Frontend design tokens](#section-08--frontend-design-tokens)
9. [SECTION 09 — Reusable component design system](#section-09--reusable-component-design-system)
10. [SECTION 10 — Navigation redesign](#section-10--navigation-redesign)
11. [SECTION 11 — Hero section redesign](#section-11--hero-section-redesign)
12. [SECTION 12 — About section redesign](#section-12--about-section-redesign)
13. [SECTION 13 — Education section redesign](#section-13--education-section-redesign)
14. [SECTION 14 — Experience section redesign](#section-14--experience-section-redesign)
15. [SECTION 15 — Technology section redesign](#section-15--technology-section-redesign)
16. [SECTION 16 — Projects section redesign](#section-16--projects-section-redesign)
17. [SECTION 17 — Certificates section redesign](#section-17--certificates-section-redesign)
18. [SECTION 18 — Coding profiles redesign](#section-18--coding-profiles-redesign)
19. [SECTION 19 — Contact section redesign](#section-19--contact-section-redesign)
20. [SECTION 20 — Footer redesign](#section-20--footer-redesign)
21. [SECTION 21 — Existing hidden and optional components](#section-21--existing-hidden-and-optional-components)
22. [SECTION 22 — Complete animation preservation register](#section-22--complete-animation-preservation-register)
23. [SECTION 23 — 3D rendering architecture](#section-23--3d-rendering-architecture)
24. [SECTION 24 — 3D model and texture optimization](#section-24--3d-model-and-texture-optimization)
25. [SECTION 25 — Image, icon and font optimization](#section-25--image-icon-and-font-optimization)
26. [SECTION 26 — Frontend performance and latency optimization](#section-26--frontend-performance-and-latency-optimization)
27. [SECTION 27 — React frontend architecture](#section-27--react-frontend-architecture)
28. [SECTION 28 — Complete responsive design engineering](#section-28--complete-responsive-design-engineering)
29. [SECTION 29 — Live desktop-to-mobile transitions](#section-29--live-desktop-to-mobile-transitions)
30. [SECTION 30 — Frontend interaction and motion design](#section-30--frontend-interaction-and-motion-design)
31. [SECTION 31 — Accessibility](#section-31--accessibility)
32. [SECTION 32 — Frontend reliability and error handling](#section-32--frontend-reliability-and-error-handling)
33. [SECTION 33 — Professional frontend content presentation](#section-33--professional-frontend-content-presentation)
34. [SECTION 34 — Useful new frontend features](#section-34--useful-new-frontend-features)
35. [SECTION 35 — Frontend SEO and discoverability](#section-35--frontend-seo-and-discoverability)
36. [SECTION 36 — Frontend dependency modernization](#section-36--frontend-dependency-modernization)
37. [SECTION 37 — Frontend testing strategy](#section-37--frontend-testing-strategy)
38. [SECTION 38 — Performance targets and measurement methodology](#section-38--performance-targets-and-measurement-methodology)
39. [SECTION 39 — Frontend implementation roadmap](#section-39--frontend-implementation-roadmap)
40. [SECTION 40 — Frontend issue register](#section-40--frontend-issue-register)
41. [SECTION 41 — Frontend risk register](#section-41--frontend-risk-register)
42. [SECTION 42 — Rejected frontend approaches](#section-42--rejected-frontend-approaches)
43. [SECTION 43 — Final frontend acceptance criteria](#section-43--final-frontend-acceptance-criteria)
44. [SECTION 44 — OpenCode implementation rules](#section-44--opencode-implementation-rules)
45. [SECTION 45 — Document authority and change control](#section-45--document-authority-and-change-control)

---

## SECTION 01 — Frontend vision and objectives

### 1.1 Final vision `[OWNER]`

A **premium, professional, Apple-inspired dark immersive 3D portfolio** that combines excellent visual design, responsive layouts, smooth animations, strong performance, accessibility and maintainable frontend architecture. The existing website is **enhanced, not replaced** with a generic portfolio template. The site remains visually distinctive: cinematic 3D, animated gradients, particles, glows, shimmer and precise typography are part of its identity.

### 1.2 Primary objectives `[OWNER]`

| # | Objective | Practical meaning |
|---|---|---|
| 1 | Premium visual appearance | Refined dark surfaces, consistent radii, deliberate depth, high-quality type. |
| 2 | Professional software engineering identity | Content presents verified skills, experience, projects and certifications clearly. |
| 3 | Excellent typography | Fluid, readable scale; no clipped headings or wrapping typewriter overflow. |
| 4 | Consistent spacing and alignment | One spacing scale, shared container widths, aligned timelines and grids. |
| 5 | Strong information hierarchy | Clear section roles, headings, labels and recruiter scanning paths. |
| 6 | Immersive 3D presentation | Computer, 13 balls, Earth and stars stay live and interactive. |
| 7 | Complete animation preservation | All 31 animation families in Section 22 remain intact with behavior preserved. |
| 8 | Reduced loading latency | Better critical path, caching, compression and progressive loading. |
| 9 | Reduced unnecessary CPU/GPU usage | Engineering efficiency, not feature removal. |
| 10 | Smooth scrolling and interaction | Preserved smooth scroll + responsive, low-jank input. |
| 11 | Responsive across all Chrome viewports | Section 28 matrix, with live resizing per Section 29. |
| 12 | Reliable frontend behavior | Error isolation, context recovery, no unexplained console errors. |
| 13 | Accessible navigation and controls | WCAG 2.2 AA target with animations enabled by default. |
| 14 | Maintainable architecture | Clear boundaries, minimal state, reusable utilities, no premature abstraction. |
| 15 | Excellent recruiter experience | Fast access to identity, role, projects, resume and contact. |

### 1.3 Simplifying visual organization vs removing functionality `[OWNER]`

- **Allowed:** reducing redundant decoration *layout*, improving alignment, harmonizing radii/colors/spacing, grouping related controls, improving typography and removing *visual noise* such as inconsistent paddings.
- **Not allowed:** deleting an animation, hiding a 3D scene, converting a live canvas to an image, lowering frame rate/density/speed, removing a section, asset, file or interaction to make the layout simpler or faster.
- A clean, refined design is achieved through **organization and consistency**, not through subtraction of immersive behavior.

---

## SECTION 02 — Non-negotiable owner requirements

### 2.1 Animation preservation `[OWNER]`

Do **not** delete, disable, simplify, replace or intentionally degrade any existing animation. Preserve all existing:

- Three.js graphics, React Three Fiber scenes, Drei functionality, WebGL rendering.
- 3D computer model; all **13 animated technology balls**; rotating Earth; animated star field.
- Typewriter animation and all seven rotating professional roles.
- Rotating gradient borders, animated timeline connectors, floating particles, shimmer effects, glowing effects, gradient animations.
- Hover animations, Tilt effects, scroll-triggered animations, entrance animations, loading animations, smooth scrolling and existing interaction behavior.
- Existing timing, easing, movement, density, quality, looping behavior and interaction capabilities.

Additional rules:

- No live 3D scene may be replaced by a static image as an optimization.
- Animation quality must not be reduced merely to improve performance scores.
- No **new** device-specific animation restrictions may be introduced.
- Reduced-motion handling is permitted **only when explicitly preferred by the visitor**.
- Graphics failure handling must be limited to genuine graphics failures and must never become a normal-operation mechanism for disabling animations.

### 2.2 Asset preservation `[OWNER]`

- Retain all existing assets, original 3D models, textures and images.
- Retain existing files and components, including apparently unused ones.
- Optimized asset variants may be added; originals must remain available.
- Compression is permitted only without perceptible quality loss.
- No deletion of assets/files without explicit owner permission.

### 2.3 Technology preservation `[OWNER]`

Do not remove existing animation technologies merely to reduce bundle size. Compatible dependency modernization and rendering-architecture improvements are permitted **only** when functionality and visual behavior are preserved.

### 2.4 Theme restriction `[OWNER]`

The site remains a **single premium dark theme**. Prohibited: light theme, light/dark switching, theme toggle buttons, system color-theme detection, theme preference storage, any light/dark theme provider, automatic light-mode activation. Accessibility preferences such as reduced motion are **not** a theme system and remain permitted.

### 2.5 Repository and deployment restrictions `[OWNER]`

- Use the **`main`** branch. Do not create or switch to another development branch (including `portfolio-modernization`) without permission. `[VERIFIED: current branch is main; `portfolio-modernization` does not exist locally or remotely.]`
- Do not delete existing files without permission.
- Do not deploy to production without explicit owner approval.
- **Verify before implementation** whether pushing to `main` can trigger an automatic deployment: no CI workflow, `netlify.toml` or build hook config exists in the repository `[VERIFIED]`, but hosting-side build hooks are external to the repo and remain `[UNVERIFIED]`. This verification belongs to FE-02/FE-18.

---

## SECTION 03 — Existing frontend baseline

### 3.1 Installed technology stack `[VERIFIED]`

Versions read from `node_modules/*/package.json` on 2026-12-15. Declared ranges are in `package.json`.

| Dependency | Installed version | Purpose / location |
|---|---|---|
| react | 18.2.0 | `src/main.jsx`, all components |
| react-dom | 18.2.0 | `createRoot` in `src/main.jsx:6–9` |
| vite | 4.4.7 | `vite.config.js`, dev/build |
| @vitejs/plugin-react | 4.0.3 | JSX transform |
| three | 0.155.0 | all `src/components/canvas/*` |
| @react-three/fiber | 8.13.6 | `<Canvas>`, `useFrame`, `frameloop="demand"` |
| @react-three/drei | 9.80.0 | `useGLTF`, `useTexture`, `Float`, `Decal`, `Points`, `OrbitControls`, `Preload`, `Html` |
| maath | 0.7.0 | `Stars.jsx:4,10` `random.inSphere` |
| framer-motion | 10.15.0 | `SectionWrapper`, all entrance/scroll/hover motion |
| react-tilt | 1.0.2 | About, Experience, Works, Certificates |
| react-simple-typewriter | 5.0.1 | `Hero.jsx:5,22–28` |
| react-router-dom | 6.14.2 | `BrowserRouter` / `Link` |
| react-icons | 4.10.1 | `Footer.jsx:3` |
| react-vertical-timeline-component | 3.6.0 | `Experience.jsx:2,7` |
| @emailjs/browser | 3.11.0 | `Contact.jsx:3,37–48` |
| tailwindcss | 3.3.3 | `tailwind.config.js`, `index.css` |
| postcss | 8.4.27 | CSS pipeline |
| autoprefixer | 10.4.14 | CSS pipeline |
| eslint | 8.46.0 | `npm run lint` |
| gh-pages | 5.0.0 | `package.json:7` deploy script (stale target) |

No TypeScript, no state-management library, no test framework, no CI config, no additional frontend framework.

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
    A --> TE[Tech → BallCanvas ×13 desktop and mobile (Phase 03E)]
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
- **Graphics:** 16 WebGL contexts measured in Chrome (computer 1 + balls 13 + Earth 1 + stars 1). GLTF data: desktop scene 685 meshes / 1,514 nodes / 86 materials / 54 textures / 51 images / 3,616 accessors / ~88,539 vertices / 0 animation clips; planet scene 2 meshes / 7 nodes / 2 materials / 2 textures / ~33,091 vertices / 1 clip. `frameloop="demand"` on Ball/Computers, `frameloop="always"` on Earth since Phase 03E so autoRotate actually progresses; continuous `useFrame` on Stars. `prefers-reduced-motion` is honored via root `MotionConfig`, a CSS reduce query and scene-specific guards fed by a live matchMedia hook; default no-preference behavior is unchanged.
- **Asset loading:** static ES imports via `src/assets/index.js`; `useGLTF`/`useTexture` from Drei; `<Suspense fallback={<CanvasLoader/>}>` inside canvas components; `Preload all` in all four canvases; `loading="lazy"` on Works/Certificates card images.
- **Error handling:** `webglcontextlost` listeners only call `preventDefault()` (`Stars:51–55`, `Computers:72–76`, `Earth:39–43`); no restoration, no error boundary, no disposal. Contact form uses `alert()` for validation/success/failure and `console.error` at `Contact.jsx:56`.
- **Testing infrastructure:** none. `npm run build` passes (1548 modules, 12.22 s, 879 KB Three chunk warning). `npm run lint` fails with 136 problems (109 errors, 27 warnings). `npm audit` reports 42 vulnerabilities (2 critical, 22 high, 17 moderate, 1 low).

### 3.4 Source/component inventory `[VERIFIED]`

This inventory lists JSX section/component/canvas entries plus data, utility, style and barrel files. `src/main.jsx` is the application entry point and is included here as an additional source file; it was previously omitted from the component row list.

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

## SECTION 04 — Apple-inspired design philosophy

### 4.1 Principles `[OWNER]`

- **Simplicity through organization:** one spacing scale, one container width, predictable alignment; not fewer features.
- **Clarity:** every section has one primary message and a clear next action.
- **Premium typography:** large, confident headings; restrained body copy; fluid sizes.
- **Purposeful whitespace:** generous but bounded padding; no empty voids on wide screens.
- **Hierarchy:** eyebrow → heading → supporting text → content, repeated consistently.
- **Refined dark surfaces:** layered `#08090D`-style backgrounds with subtle elevation and border contrast.
- **Consistent component styling:** shared radii, shadows, focus rings and states.
- **Cinematic 3D:** the computer, balls, Earth and stars remain hero moments, not background props.
- **Natural depth:** shadows and glows communicate elevation without obscuring text.
- **Controlled contrast:** bright accents on dark surfaces, verified for WCAG.
- **Usability:** keyboard, touch and zoom behave correctly.

### 4.2 Coexistence with the current animated portfolio `[OWNER]`

Apple-inspired refinement is applied to **organization, typography, surface treatment and interaction polish**, while the portfolio keeps its immersive character. Specifically:

- Keep every animated gradient, particle, shimmer, glow and 3D scene; refine their framing, spacing and surrounding typography.
- Use calm, consistent surrounding surfaces so animated elements remain focal points.
- Avoid "minimalist" reinterpretations that strip decoration — that would violate Section 2.1.
- Visual identity is *distinctive dark tech portfolio*, not a copy of any other site.

---

## SECTION 05 — Premium dark color system

### 5.1 Current palette `[VERIFIED]`

`tailwind.config.js:7–14`: primary `#050816`, secondary `#aaa6c3`, tertiary `#151030`, black-100 `#100d25`, black-200 `#090325`, white-100 `#f3f3f3`. Accents in source/CSS: `#915eff` violet, `#00cea8` cyan/green, Google-style conic gradients (`#4285F4`, `#EA4335`, `#FBBC05`, `#34A853`) in `index.css:253–261,307,341` and `CodingProfiles.jsx:67`, `Contact.jsx:74`; typewriter gradient in `index.css:44–121`.

### 5.2 Proposed semantic tokens `[PROPOSED]`

Candidates from the owner brief are **candidates, not automatic replacements**; every final value must be visually compared against the current site.

| Token | Candidate | Notes |
|---|---|---|
| `--bg-page` | `#08090D` (refined) or retain `#050816` | Decide after visual A/B; 3D scenes must still read against it |
| `--bg-section` | `#0B0D14` / current `#100d25` | Slight elevation between sections |
| `--bg-surface` | `#151030` / `#16171D` | Cards, form panel, elevated surfaces |
| `--bg-overlay` | `rgba(5,8,22,0.72)` + backdrop blur | Menus/dialogs; measure GPU cost |
| `--text-primary` | `#F5F5F7` | High contrast on dark |
| `--text-secondary` | `#A1A1AA` | Body/supporting text |
| `--text-muted` | accessible neutral gray | Must meet 4.5:1 for normal text |
| `--border-subtle` | `#38383A` or compatible | Dividers/card borders |
| `--accent-primary` | `#915EFF` or `#8B5CF6` | Current violet; do not change without A/B |
| `--accent-secondary` | `#00CEA8` | Current cyan/green |
| `--state-success` | green (accessible on dark) | Form success, verified status |
| `--state-warning` | amber | Validation warnings |
| `--state-error` | red | Validation errors |
| `--state-info` | blue | Informational messages |
| `--focus` | high-contrast cyan/violet ring | WCAG 2.2 focus appearance |
| `--gradient-*` | existing conic/linear gradients | Preserve animated gradients exactly |

### 5.3 Integration with existing effects `[OWNER/PROPOSED]`

- Existing animated gradients (`edu-holographic`, `border-spin`, timeline gradients, coding-profile and contact conic borders) keep their colors and durations (Section 22).
- New surface tokens may be introduced *around* those effects; do not recolor or flatten them without owner approval.
- 3D scenes use transparent/alpha canvases over dark surfaces; background changes must be tested against the star field and Earth for readability.
- **Contrast verification required** for all text tokens: target ≥4.5:1 normal text, ≥3:1 large text and UI boundaries. No measured ratios are claimed here.
- **No light-theme palette exists or will be added.**

---

## SECTION 06 — Typography system

### 6.1 Current state `[VERIFIED]`

- `index.css:9` sets `font-family: "Poppins", sans-serif` globally.
- `index.html:58–60` loads Google Fonts Poppins weights 100–900; six WOFF2 files appear in the browser network log.
- `styles.js:6–14` uses fixed responsive sizes: hero `40/50/60/80px`, section heads `30/40/45/50px`, subtext `15/18px`.

### 6.2 Font decision `[PROPOSED]`

Retain **Poppins** unless a documented visual comparison shows a premium system stack is better; changing the font changes identity and requires owner approval. If retained, self-host WOFF2 subsets where licensing permits to reduce third-party requests; keep a robust fallback stack (`system-ui, -apple-system, "Segoe UI", sans-serif`). Evaluate: readability, loading cost, weight coverage, typewriter width stability.

### 6.3 Fluid scale `[PROPOSED]`

Use `clamp()` for fluid sizing; replace excessive breakpoint-specific sizes gradually, preserving the current visual result at key widths.

```css
/* Illustrative only — not implemented by this document */
--font-display: clamp(2.5rem, 1.8rem + 3.2vw, 5rem);
--font-section: clamp(1.875rem, 1.4rem + 1.8vw, 3.125rem);
--font-card: clamp(1.125rem, 1.05rem + 0.4vw, 1.5rem);
--font-body: clamp(0.9375rem, 0.9rem + 0.2vw, 1.0625rem);
--font-caption: clamp(0.75rem, 0.72rem + 0.15vw, 0.875rem);
```

| Context | Family | Weight | Size | Line height | Letter spacing | Max width |
|---|---|---|---|---|---|---|
| Hero heading | Poppins | 800–900 | `--font-display` | 0.95–1.05 | −0.03em | ~18ch |
| Section heading | Poppins | 800 | `--font-section` | 1.1 | −0.02em | ~24ch |
| Card heading | Poppins | 700 | `--font-card` | 1.25 | −0.01em | card width |
| Body text | Poppins | 400 | `--font-body` | 1.6–1.7 | 0 | 65–75ch |
| Supporting text | Poppins | 400 | `--font-body` | 1.6 | 0 | 65ch |
| Caption / label | Poppins | 500–600 | `--font-caption` | 1.4 | 0.04em uppercase labels | — |
| Buttons / nav | Poppins | 500–600 | 0.875–1rem | 1.2 | 0.01em | — |
| Technology labels | Poppins | 500 | 0.75–0.875rem | 1.3 | 0.02em | — |
| Project metadata | Poppins | 500 | 0.8125rem | 1.4 | 0.02em | — |
| Timeline content | Poppins | 400–600 | 0.875–1rem | 1.55 | 0 | 60ch |
| Form inputs | Poppins | 500 | 1rem | 1.4 | 0 | full width |
| Error messages | Poppins | 500 | 0.8125–0.875rem | 1.4 | 0 | — |
| Footer | Poppins | 400–500 | 0.8125–0.875rem | 1.5 | 0 | — |

### 6.4 Loading and overflow `[OWNER/PROPOSED]`

- Use `font-display: swap` equivalent behavior; preconnect to font origin if remote fonts remain.
- Reserve heading space to prevent CLS; `min-height` or measuring the longest typewriter word.
- Prevent typewriter overflow on narrow screens: allow wrapping or reserve width for the longest role ("Cloud & DevOps Engineer"), without changing words, speed or loop.
- Verify at 320px, 200% zoom and landscape short heights.

---

## SECTION 07 — Spacing, layout and alignment system

### 7.1 Spacing scale `[PROPOSED]`

4px-based scale: `4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 128px`; Tailwind extension names `space-1 … space-12`. Existing `styles.padding` values (`sm:px-16 px-6`, `sm:py-16 py-6/10`) are the starting point, not a reason to change visual rhythm abruptly.

### 7.2 Layout rules `[OWNER/PROPOSED]`

| Item | Requirement |
|---|---|
| Page margins | fluid `clamp(16px, 4vw, 64px)`, matching current `px-6`/`sm:px-16` intent |
| Container | `max-w-7xl` (~1280px), centered; wide screens cap content and canvas widths |
| Section padding | fluid vertical rhythm; avoid large empty gaps on tall viewports |
| Card padding | 20–32px; current `p-5`, `p-6 sm:p-8` retained or refined |
| Grid gaps | 20–28px (`gap-7` current) with consistent wrap behavior |
| Vertical rhythm | heading → eyebrow → body → content spacing tokenized |
| Button spacing | 8–12px internal padding, consistent hit areas ≥44px on touch |
| Form spacing | uniform `gap-8` currently; keep or tokenize |
| Navigation spacing | desktop `gap-10`; mobile menu `gap-4`; touch targets ≥44px |
| Mobile safe areas | respect `env(safe-area-inset-*)` for fixed nav and bottom controls |
| Max content width | 1280px for sections, ~65–75ch for paragraphs |
| Responsive section heights | hero `h-screen` with safe-area fallback; min-heights instead of fixed where possible |
| Alignment | timelines centered on desktop, left-rail on mobile; cards aligned to grid |

Use CSS Grid for card galleries, Flexbox for nav/timeline rows, and fluid sizing (`clamp`, `minmax`, `aspect-ratio`). Avoid arbitrary fixed widths that caused historical 36px mobile overflow `[HISTORICAL: docs/Reports/questions4.md:17]`.

---

## SECTION 08 — Frontend design tokens

### 8.1 Token architecture `[PROPOSED]`

Single source of truth: CSS custom properties in `:root` in `src/index.css`, mirrored into `tailwind.config.js` via `var(--token)` values. Components consume Tailwind utilities; raw hex values appear only in the token layer and in preserved animation styles (Section 22).

Token groups: colors, typography, spacing, radii, border widths, shadows, gradients, glows, container widths, breakpoints, z-index layers, component dimensions, focus indicators, interaction states, animation durations, easing and delays.

```css
/* Illustrative token layer — not implemented */
:root {
  --color-bg: #08090D;
  --color-surface: #151030;
  --color-text: #F5F5F7;
  --color-text-muted: #A1A1AA;
  --color-accent: #915EFF;
  --color-accent-2: #00CEA8;
  --radius-card: 20px;
  --radius-button: 12px;
  --shadow-card: 0 35px 120px -15px #211e35;
  --focus-ring: 0 0 0 3px rgba(0, 206, 168, .7);
  --dur-press: 120ms;
  --ease-out: cubic-bezier(.2,.8,.2,1);
}
```

### 8.2 Preservation constraint `[OWNER]`

Existing protected animation values (typewriter 90/50/1500, scroll dot 1.5 s, `spin-slow` 3 s, `edu-*` 3/6 s, snake 4 s, loader 1.1 s, Float 1.75, etc.) **must not be changed merely to standardize tokens**. Tokens may describe them, not overwrite them.

---

## SECTION 09 — Reusable component design system

### 9.1 Component inventory and proposed styling `[PROPOSED]`

| Component | Proposed radius | States | Preservation notes |
|---|---|---|---|
| Navbar | 0 (full-width bar) | default, scrolled, hover, focus | Keep logo text + hover color; translucent/blur optional after GPU test |
| Mobile navigation | 16–20px panel | closed, open, focus, Escape, outside-click | Convert `<img onClick>` to accessible button without removing animation |
| Primary button | 10–12px or pill | default, hover, active, disabled, loading, focus | Resume/Send buttons keep hover transitions |
| Secondary button | 10–12px | same | New optional CTAs only |
| Icon buttons | 10–12px / pill | default, hover, focus, disabled | Project/certificate link icons need accessible names; keep hover color |
| Text links | n/a | default, hover, focus, visited | Keep underline/hover behavior |
| Section headings | n/a | default | Keep gradient text classes |
| Cards | 16–24px | default, hover, focus-within | Keep Tilt and hover gradients |
| Bento cards | 16–24px | default, hover | New layouts only if they preserve content |
| Project cards | 20–24px | default, hover, loading image | Keep Tilt, lazy images, links |
| Certificate cards | 20–24px | default, hover, dialog-open | Keep Tilt + credential links |
| Technology cards | 20–28px ball containers | default, hover, focus | Balls remain animated; container styling only |
| Experience timeline cards | 16–20px | default, hover | Keep timeline animations |
| Education timeline cards | 20–24px | default, hover | Keep particles, glow, shimmer, connector |
| Coding profile cards | 16–24px | default, hover | Keep rotating gradient border |
| Badges / tags | pill | default, hover | Keep score badge animation |
| Inputs | 10–12px | default, focus, error, disabled | Keep cyan border identity |
| Textareas | 10–12px | same | 5 rows retained or fluid |
| Form labels | n/a | default, error | Add visible error association |
| Dialogs | 20–24px | open, close, focus-trap, Escape | New certificate/image previews only |
| Tooltips | 8–12px | show/hide | Optional |
| Dropdowns | 12–16px | open/close | Optional |
| Notifications | 12–16px | info/success/error | Replace `alert()` only with verified alternative |
| Loading indicators | n/a | loading, complete | Keep `canvas-loader` spinner |
| Error messages | 8–12px | error | Inline, announced |
| Empty states | n/a | empty | Optional |
| Footer | n/a | default, hover | Keep 5 social links + hover scale |
| 3D canvas containers | 16–24px | loading, ready, failed | Keep transparent overlays and pointer behavior |

### 9.2 Rules `[OWNER]`

- Default/hover/focus/active/disabled/loading/error states must be defined for interactive components.
- Preserve all existing animated component effects; new simple interactions may use lightweight CSS transitions (Section 30).
- Avoid unnecessary abstraction: prefer extending existing components over creating wrapper libraries.

---

## SECTION 10 — Navigation redesign

### 10.1 Current `[VERIFIED]`

`Navbar.jsx:12–105`: fixed top bar, logo `<Link to="/">` with `window.scrollTo(0,0)`, desktop `<ul>` with `navLinks` (About, Work, Contact) + Resume link to Google Drive (`target=_blank rel=noopener noreferrer`), mobile hamburger `<img onClick>` toggling a black-gradient panel. Hover color transitions exist; active state is click-only, not scroll-synced.

### 10.2 Requirements `[OWNER/PROPOSED]`

- Premium dark navbar with existing logo and wordmark; refine typography and spacing.
- Add navigation links for important sections: About, Education (or About#education), Experience, Tech/Skills, Projects, Certificates, Coding Profiles, Contact. Keep existing links intact; **correct `#work` vs `#works` mismatch** (`constants/index.js:43` points to Experience while Projects is `works`).
- Active section highlighting via IntersectionObserver or scroll position; preserve click-set active behavior.
- Smooth section navigation via existing `scroll-behavior: smooth`; handle fixed-navbar offset (`.hash-span` currently uses `margin-top:-100px;padding-bottom:100px`).
- Direct hash-link navigation must work on initial load and reload (historical defect `[HISTORICAL: questions2.md:638]`).
- Accessible keyboard interaction: mobile menu as `<button aria-expanded aria-controls>`, Escape closes, outside-click closes, focus moves into menu and returns to trigger, visible focus ring.
- Touch targets ≥44px; translucent surface + subtle backdrop blur only if GPU cost is measured as acceptable.
- Resume access retained in desktop and mobile menus.
- **No theme switcher.**

### 10.3 Verification

Functional tests for every link, keyboard Escape/focus, hash reload, anchor offset at all breakpoints, hover animation parity, and no horizontal overflow from the open mobile menu.

---

## SECTION 11 — Hero section redesign

### 11.1 Preserve `[OWNER]`

3D computer model (`ComputersCanvas`), typewriter with all seven roles and loop, scroll indicator y-animation, hero gradients, interactive OrbitControls, background pattern.

### 11.2 Improve `[PROPOSED]`

- Name presentation and professional introduction with clearer hierarchy; keep "Hi, I'm Hariom" identity or approved refinement.
- Add a visible description line and two CTAs (e.g., “View projects” → `#works`, “Resume” → existing Drive link) without hiding the typewriter.
- Balance text column and 3D computer; refine camera framing (`camera position [20,3,5], fov 25` currently) and canvas dimensions only via visual parity checks.
- Improve loading experience: keep `CanvasLoader` progress; avoid blank hero while GLTF loads.
- Desktop: two-column composition. Tablet: stacked with computer below or beside based on measured space. Mobile: text-first, computer framed without overflow.
- **Investigate** restoring the hidden mobile computer scene (`Computers.jsx:59` returns `null` for `max-width:768px`) `[VERIFIED]`. Any change to existing mobile behavior requires owner approval because the owner prohibits new restrictions but also requires preserving current functionality.

### 11.3 Acceptance

All seven roles still cycle with original speeds; computer remains interactive on desktop; scroll dot loops at 1.5 s; no typewriter clipping at 320px; mobile computer decision documented and approved before change.

---

## SECTION 12 — About section redesign

Preserve service cards (`services` ×4 with Tilt and `fadeIn("right","spring",0.5*index,0.7)`), all content, entrance animations, gradients and icons. Improve paragraph readability (current long 17px paragraph at `About.jsx:229`), service-card hierarchy, icon consistency and bento-style grouping where it does not remove cards. Use responsive grid/flex; keep `Tilt` options `max:45, scale:1, speed:450`. Add accessible descriptions for icons. Do not shorten content merely for brevity.

---

## SECTION 13 — Education section redesign

Preserve all 3 education cards and every animation at `About.jsx:45–196` and `index.css:125–237`: animated connector line, timeline node hover rotate 360°, pulse ring, card hover lift, gradient border, 6 floating particles per card, score-badge glow/shine, highlight tag pop-in, bottom shimmer, completion badge float, plus 5 CSS keyframes. Improve information hierarchy (degree, field, institution, year, score), timeline alignment and mobile usability without deleting effects. Narrow screens must keep connectors and particles visible and non-overlapping.

---

## SECTION 14 — Experience section redesign

Preserve 5 entries from `constants/index.js:126–198`, Tilt heading (`Experience.jsx:57–66`), vertical timeline CSS (`index.css:239–318`). Improve company branding, role title, dates, responsibilities and technical contributions presentation; add technology chips only when verified from existing content. **Do not invent employment history or achievements.** Recruiter readability: dates visible without hover, consistent bullet rhythm, responsive card widths, preserved snake-travel and timeline-border-shift animations.

---

## SECTION 15 — Technology section redesign

### 15.1 Preserve `[OWNER]`

All **13** animated technology balls (`technologies` in `constants/index.js:71–124`), Drei `Float` (`speed=1.75`, `rotationIntensity=1`, `floatIntensity=2`), `Decal` textures, `OrbitControls`, lighting, loading spinner.

### 15.2 Investigate `[PROPOSED/UNVERIFIED]`

- Shared rendering infrastructure (Section 23) to reduce 13 contexts without changing appearance/interaction.
- Restoring all 13 animated balls on mobile: currently only first 6 are canvases and 7 are static `<img>` (`Tech.jsx:6,23–31`) `[VERIFIED]`. Feasibility requires performance/visual testing on target hardware; **owner approval required** before changing existing mobile behavior.
- Technology labels and accessible descriptions; grid spacing and consistent ball dimensions; touch/pointer behavior; camera and lighting parity; texture quality.

### 15.3 Verification

Count `BallCanvas` instances (13 desktop, agreed mobile count), compare rendered stills and interaction traces before/after, confirm no new device-specific restriction.

---

## SECTION 16 — Projects section redesign

Preserve 3 projects, images, Tilt (`Works.jsx:19–25`), hover link effects, `fadeIn` entrance animations and lazy images. Improve card layout, title/description hierarchy, technology tags, GitHub and live-demo links, aspect ratios and alignment.

Optional additions `[PROPOSED, not committed]`: detail pages/case studies, filtering by technology, shareable links, architecture diagrams, verified screenshots/results. Each requires purpose, cost and acceptance criteria in FE-15. **Do not fabricate project statistics or achievements.** Use only verified information from `constants/index.js:227–329`.

---

## SECTION 17 — Certificates section redesign

Preserve all 8 certificates, images, Tilt, entrance animations and credential links. Improve gallery consistency: aspect ratios, readable titles, issuer, date, description and “View Credential” affordance. Add accessible image descriptions and optional preview dialog with keyboard focus management. Verify every credential URL during implementation (historical docs note a shared Google Drive folder link used repeatedly). No certificate may be deleted or replaced.

---

## SECTION 18 — Coding profiles redesign

Preserve 4 cards and rotating conic-gradient borders (`CodingProfiles.jsx:62–70`, Tailwind `animate-spin-slow` 3 s) exactly. Improve platform icons, profile descriptions, hover/focus states, external-link safety and responsive layout. Display **only verified coding statistics** — none are currently rendered; do not fabricate ranks/ratings. No static border replacement.

---

## SECTION 19 — Contact section redesign

### 19.1 Preserve `[OWNER]`

Rotating Earth (`EarthCanvas` autoRotate), animated stars background, rotating Google-color form border (`Contact.jsx:69–77`), `slideIn` entrance animations, 3-field EmailJS form functionality.

### 19.2 Improve `[PROPOSED]`

- Form labels, inline validation, loading state, success/error messages with `role="status"`/`role="alert"` instead of blocking `alert()`; keep the same EmailJS service/template and payload contract.
- Keyboard accessibility, visible focus, ≥44px touch targets, responsive form/Earth positioning (`flex-col-reverse` currently).
- Earth canvas framing/DPR and interaction parity; stars remain behind the section.
- Frontend configuration: move EmailJS IDs/key to environment variables with **identical live values** (`Contact.jsx:9–15` currently hardcoded and commented alternatives conflict) `[VERIFIED]`. No backend or API contract redesign.
- Automated tests **must mock EmailJS send** — never send real messages.

### 19.3 Verification

Mocked success/failure/validation tests, keyboard journey, reduced-motion-per-preference test, Earth still auto-rotates, no static replacement.

---

## SECTION 20 — Footer redesign

Preserve all 5 social links and hover scale animations (`Footer.jsx:13–60`). Improve layout, section navigation, contact information (verified only), copyright and branding alignment. Investigate and correct the incorrect Facebook-icon → Instagram link (`Footer.jsx:12–20`) during implementation without removing the link. External links retain `rel="noopener noreferrer"`. Responsive alignment and accessible names required.

---

## SECTION 21 — Existing hidden and optional components

| Component | Current purpose | Implementation | Mounted? | Authenticity | Animations/assets | Future use |
|---|---|---|---|---|---|---|
| `Feedbacks.jsx` | Testimonials section | 3 cards, `fadeIn` variants, remote `randomuser.me` images from `constants/index.js:200–225` | **No** — not imported by `App.jsx` or `components/index.js` `[VERIFIED]` | `[UNVERIFIED]` names include “Harry Potter”, “Hari Bhai” — likely fabricated | Framer fadeIn, avatar images | **Optional feature — owner approval + content verification required** |
| `testimonials` constant | data for Feedbacks | 3 objects | Consumed only by unmounted component | See above | remote images | Retain; do not expose fabricated content |
| `SMARTFARM.webp` | project asset | imported at `assets/index.js:29`, unused in projects array | n/a | n/a | static image | Retain by owner rule; report only |
| `mongodb.png`, `logo2.svg` | legacy assets | present, unused | n/a | n/a | static | Retain by owner rule |

No hidden component or unused asset may be deleted. Activation of Feedbacks is classified as optional and requires verified testimonials.

---

## SECTION 22 — Complete animation preservation register

**Count verification:** Phase 00 identified 31 animation families; source re-check confirms the same 31 (A01–A31). Each row is a separate preservation unit. Regression method applies to every row: automated trigger check + timing trace + visual snapshot comparison + manual interaction check.

| ID | Name | Source | Component | Library | Trigger | Timing / Easing | Motion / Scale / Opacity / Rotation | Loop / Interaction | Desktop / Mobile | Assets | Perf | Preservation requirement | Safe optimization | Regression test |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| A01 | Typewriter roles | `Hero.jsx:22–28` | Hero | react-simple-typewriter | mount | type 90, delete 50, delay 1500 | text swap across 7 words | loop true | same | none | low | keep words, order, speeds | reserve width to stop overflow | assert 7 words + speeds + loop |
| A02 | Scroll cue dot | `Hero.jsx:39–49` | Hero | Framer Motion | mount | 1.5 s, repeat Infinity, loop | y [0,24,0] | infinite | same | none | low | keep path/duration | none | trace y keyframes |
| A03 | Section reveal | `SectionWrapper.jsx:10–13`, `motion.js:78–88` | all sections | Framer | in view | `once`, amount 0.05, stagger | variant propagation | once | same | none | medium | keep viewport once/amount | none | scroll test per section |
| A04 | textVariant | `motion.js:1–17` | headings | Framer | variant | spring 1.25 s | y −50→0, opacity 0→1 | once | same | none | low | preserve | none | variant snapshot |
| A05 | fadeIn | `motion.js:19–38` | cards | Framer | variant | configurable, easeOut | x/y ±100, opacity | once | same | none | low | preserve | none | variant snapshot |
| A06 | zoomIn | `motion.js:40–57` | education badge | Framer | variant | tween easeOut | scale 0→1, opacity | once | same | none | low | preserve | none | variant snapshot |
| A07 | slideIn | `motion.js:59–76` | Contact | Framer | variant | configurable tween | x/y ±100% | once | same | none | low | preserve | none | variant snapshot |
| A08 | Education entrance | `About.jsx:49–57` | EducationCard | Framer | in view | spring 0.75, delay .15·i | x ±60→0, opacity | once | same | none | low | preserve | none | scroll trace |
| A09 | Connector line | `About.jsx:60–69` | EducationCard | Framer | in view | 1 s, delay .5+index·.3 | height 0→calc(100%+20px) | once | same | gradient | low | preserve | none | height animation check |
| A10 | Node hover rotate | `About.jsx:74–79` | EducationCard | Framer | hover | spring stiffness 200 | scale 1.2, rotate 360, glow | hover | hover/touch | emoji icon | low | preserve | none | hover/tap trace |
| A11 | Pulse ring | `About.jsx:82–87` | EducationCard | Framer | mount | 2 s easeInOut repeat | scale [1,1.5,1], opacity [.6,0,.6] | infinite | same | none | low | preserve | pause only per visitor preference | rAF/animation check |
| A12 | Card hover lift | `About.jsx:91–95` | EducationCard | Framer | hover | spring 300/20 | scale 1.02, y −5 | hover | same | none | low | preserve | none | hover trace |
| A13 | Gradient border | `About.jsx:96–99` | EducationCard | CSS/Framer | mount | continuous | gradient opacity | infinite | same | gradient | low | preserve | none | computed style check |
| A14 | Floating particles | `About.jsx:102–112` | EducationCard | Framer | mount | 2+i·0.5 s, delay i·0.3, repeat | y ±10, opacity, scale | infinite | same | none | medium | 6 particles/card | pause offscreen only if no visual change at section entry | particle count + trace |
| A15 | Score badge glow | `About.jsx:126–133` | EducationCard | Framer | mount | 2 s repeat | boxShadow keyframes | infinite | same | none | low | preserve | none | style trace |
| A16 | Highlight tag pop-in | `About.jsx:159–170` | EducationCard | Framer | in view | staggered spring | opacity/scale 0→1 | once | same | none | low | preserve | none | scroll trace |
| A17 | Bottom shimmer | `About.jsx:185–190` | EducationCard | Framer | mount | 3 s linear repeat | x −100→100% | infinite | same | none | low | preserve | none | transform trace |
| A18 | Completion badge | `About.jsx:270–288` | About | Framer | in view | 3 s linear + spring | x sweep + scale | infinite | same | none | low | preserve | none | transform trace |
| A19 | Education CSS keyframes | `index.css:144–147,173–176,183–187,206–210,227–230` | About | CSS | mount | 3/6/3/3/3 s | breathe, rotate, opacity, shine, float | infinite | same | gradients | low | preserve all 5 | none | `getAnimations()` check |
| A20 | Timeline snake + border shift | `index.css:244–290,293–314` | Experience | CSS | mount | 4 s / 3 s | top/opacity, translateX | infinite | same | Google gradient | low | preserve | none | computed style trace |
| A21 | Gradient border spin | `index.css:320–357`, `tailwind.config.js:24–26`, `CodingProfiles:63–69`, `Contact:70–77` | Profiles/Contact/Works/Certs | CSS | mount/hover | 3 s linear | conic-gradient rotation, hover opacity | infinite | same | gradients | medium | preserve | none | computed style + hover |
| A22 | Canvas loader spinner | `index.css:360–446`, `Loader.jsx:16` | all canvases | CSS | loading | 1.1 s infinite ease | box-shadow spinner | infinite | same | none | low | preserve | none | loading screenshot |
| A23 | Tilt effects | `About.jsx:200–216`, `Experience:57–66`, `Works:19–25`, `Certificates:16–22` | 4 sections | react-tilt | pointer | max45, scale1, speed450 | rotateX/Y | pointer | pointer/touch | none | low | preserve | move misplaced options in About to `<Tilt>` without visual change | pointer trace |
| A24 | Project/cert reveal | `Works.jsx:14–18`, `Certificates.jsx:10–14` | cards | Framer | in view | spring, delay (i%3)·.5, .75 s | y up, opacity | once | same | images | low | preserve | none | scroll trace |
| A25 | 3D computer | `Computers.jsx:25–88` | Hero | R3F/Drei | mount/drag | demand frameloop | camera/lights/OrbitControls | drag | desktop only (mobile hidden currently) | GLTF + 51 textures | high | preserve desktop; mobile change needs approval | shared resources, lazy load without blanking | GLTF load + drag trace |
| A26 | 13 technology balls | `Ball.jsx`, `Tech.jsx` | Tech | R3F/Drei | mount/pointer | Float 1.75/1/2 + autoInvalidate | float/rotate/decal | continuous | desktop 13; mobile 13 since Phase 03E (OD-06) | 13 icons | high | preserve count/timing | shared renderer/instancing after PoC | rendered-frame traces + count |
| A27 | Rotating Earth | `Earth.jsx` | Contact | R3F/Drei | mount | continuous frameloop + autoRotate | continuous rotation | continuous | same | GLTF + 2 textures | high | preserve autoRotate + interaction | texture/geometry optimization with A/B | rendered-frame rotation + drag trace |
| A28 | Animated stars | `Stars.jsx:8–37` | App background | R3F/maath | mount | δ/10, δ/15, 5,000 points | rotation x/y | continuous | same | none | high | preserve 5,000-point density + rotation | fix buffer length: `Float32Array(5000*3)` | point count + rotation + no NaN |
| A29 | Social hover | `Footer.jsx:17,27,37,47,57` | Footer | CSS | hover | 300 ms | scale 1.25, color | hover | hover/touch | icons | low | preserve | none | hover trace |
| A30 | Nav hover states | `Navbar.jsx:38,51,92` | Navbar | CSS | hover | transition | color/background | hover | same | none | low | preserve | none | hover trace |
| A31 | Global smooth scroll | `index.css:10` | global | CSS | anchor click | native | scroll behavior | per click | same | none | low | preserve | none | anchor timing check |

**Preservation verification method:** every implementation phase must run the A01–A31 suite before and after; any difference in timing, count, loop, easing or interaction is a blocking regression unless explicitly approved in change control (Section 45).

---

## SECTION 23 — 3D rendering architecture

### 23.1 Current architecture `[VERIFIED]`

- Four canvas components create **16 WebGL contexts**: `ComputersCanvas` (1), `BallCanvas` ×13, `EarthCanvas` (1), `StarsCanvas` (1).
- Cameras: computer `[20,3,5], fov 25`; Earth `fov 45, near .1, far 200, position [-4,3,6]`; stars `[0,0,1]`; balls default perspective. DPR `[1,1.5]` on computer/Earth/stars; balls default.
- Lighting: computer hemisphere .35 + ambient .2 + point 1.5 + spotlight with 1024 shadow map; balls ambient .25 + directional; Earth/stars rely on materials.
- Materials/geometries: computer primitive GLTF; balls `icosahedronGeometry([1,1])`, `meshStandardMaterial` flatShading with `Decal`; stars `Points`/`PointMaterial` size .002, `sizeAttenuation`, color `#f271c8`.
- Controls: `OrbitControls` on computer/Earth/balls (`enableZoom=false`, polar clamps on computer/Earth); Earth `autoRotate`.
- Render loops: computer/balls `frameloop="demand"` with Float auto-invalidation; Earth `frameloop="always"`; stars continuous `useFrame`.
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

## SECTION 28 — Complete responsive design engineering

### 28.1 Required Chrome viewport matrix `[OWNER]`

Test widths: **320, 360, 375, 390, 414, 430, 480, 600, 768, 820, 912, 1024, 1280, 1366, 1440, 1536, 1920, 2560, 3840 px**, plus intermediate widths and varied heights (short landscape and tall portrait). Do not design only for checkpoints; fluid behavior is required throughout.

### 28.2 Engineering requirements `[OWNER/PROPOSED]`

- Mobile-first or fluid-first CSS with `clamp()`, `minmax()`, `aspect-ratio`, Grid/Flexbox; container queries where useful.
- Responsive navigation, card grids, timelines (centered → left rail), forms, images and 3D canvases.
- Canvas/camera updates on resize; no stretched 3D models; no canvas overflow.
- Portrait and landscape layouts; touch targets ≥44px; safe-area insets.
- **Zero** unintended horizontal overflow, overlapping components, clipped text, distorted images, unexpected content disappearance or broken animations.
- Historical 36px mobile overflow `[HISTORICAL: docs/Reports/questions4.md:17]` and ultrawide overflow must be re-tested, not assumed fixed.

### 28.3 Verification

Automated overflow detector at every matrix width; screenshots at 320/390/768/1024/1440/2560/3840; canvas bounding-box checks; animation continuity checks.

---

## SECTION 29 — Live desktop-to-mobile transitions

### 29.1 Required scenarios `[OWNER]`

Adapt without refresh when the visitor resizes Chrome, opens DevTools, switches device emulation on/off, changes width/height, rotates orientation, maximizes/restores the window, changes zoom, and crosses breakpoints repeatedly.

Zoom levels: **80, 90, 100, 110, 125, 150, 200%**; test reflow at higher zoom.

### 29.2 Requirements `[OWNER/PROPOSED]`

- Canvas resizes with correct camera aspect and model position; no context recreation unless genuinely necessary.
- Animations continue; no restart on breakpoint crossing; scroll position, navigation state and form state preserved.
- Pointer/touch event handling updates correctly; WebGL context lifecycle stable; memory stable across repeated resizes.
- No page refresh required to correct layout.

### 29.3 Verification

Scripted resize sequences (`1280→390→1280`, repeated), context-count before/after, heap samples, frame traces, form/nav state assertions, screenshot diffs at each crossing.

---

## SECTION 30 — Frontend interaction and motion design

- Define hover, active, focus, press, loading and error states for all interactive elements.
- New simple interactions may use lightweight CSS transitions (~80–120 ms press, 150–250 ms hover, 250–400 ms entrance) `[PROPOSED]`.
- Preserve all existing complex Framer/Three animations exactly; do not replace them with CSS-only alternatives for simplification.
- Dialog/dropdown transitions must be short, keyboard-accessible and not block content.
- Scroll behavior remains smooth; loading feedback must not hide functioning content.
- New motion must be purposeful and measured for latency; no decorative loops that were not approved.

---

## SECTION 31 — Accessibility

### 31.1 Target `[OWNER]`

WCAG 2.2 AA where applicable, with **default animations enabled**.

### 31.2 Requirements `[OWNER/PROPOSED]`

- Semantic HTML, logical heading hierarchy (currently one `h1` at `Hero.jsx:18`), landmarks (`header`, `nav`, `main` where appropriate, `footer`).
- Skip-to-content link; keyboard navigation for all controls; visible focus indicators.
- Mobile menu as a real button with `aria-expanded`, focus management, Escape and outside-click.
- Form labels programmatically associated, inline validation with `role="alert"`, success `role="status"`; no blocking `alert()`.
- Accessible names for icon-only buttons (project GitHub, certificate link, social icons), decorative emoji hidden from AT where appropriate.
- Alternative text for images; canvases named or marked decorative appropriately.
- Contrast targets (Section 5), touch targets ≥44px, browser zoom to 200%, responsive reflow.
- Reduced-motion preference honored **only when explicitly set by visitor**; no automatic disable by device type.
- Accessible text/content alternative for 3D interactions where appropriate (descriptions, not static replacements).
- Dialogs with focus trap and Escape.

### 31.3 Verification

axe-core scans, keyboard-only journey, focus order, screen reader where available, contrast checks, zoom/reflow tests, reduced-motion emulation with A01–A31 final states verified.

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

## SECTION 33 — Professional frontend content presentation

- Hero: clear identity (name + verified professional identity) and two CTAs; typewriter roles retained.
- About: concise but complete introduction; service cards reflect verified skills.
- Education: degrees, institutions, years, scores from `About.jsx:9–43`.
- Experience: 5 verified entries from `constants/index.js:126–198`; no invented achievements.
- Projects: consistent structure — name, problem, approach, technologies, verified outcomes/links, images. Patent claim for EVOptima comes from existing content; do not embellish.
- Certifications: title, issuer, date, credential link; 8 existing entries.
- Coding profiles: verified usernames only; no fabricated statistics.
- Resume: existing Google Drive link retained; investigate preview/download only if verified.
- Contact: verified email behavior via EmailJS; do not publish unverified addresses.
- Grammar, consistency and recruiter readability improvements are allowed; content removal is not (Section 2.2).

---

## SECTION 34 — Useful new frontend features

All entries are `[PROPOSED]`, evaluated in FE-15; none is committed.

| Feature | Purpose / benefit | Approach | Cost | A11y | Dependencies | Priority | Acceptance criteria |
|---|---|---|---|---|---|---|---|
| Project detail pages | deeper case studies | React routes/modals | medium | focus management | router already present | medium | verified content, links work |
| Project filtering | faster discovery | client-side tags | low | keyboard labels | none | medium | all 3 projects reachable |
| Certificate preview dialog | readable certificates | dialog + focus trap | low | WCAG dialog | none | medium | Esc/close works, images readable |
| Resume preview | quick access | iframe/link to existing file | low | labeled control | external file | low | link verified |
| Resume download | offline access | link with `download` | low | labeled | external file | low | verified |
| Skills categorization | recruiter scanning | group existing 13 tech | low | labels | none | medium | 13 balls still animate |
| Copy contact info | convenience | clipboard API + status | low | status region | none | low | fallback for insecure context |
| Shareable project links | sharing | hash/query per project | low | titles | none | low | deep link resolves |
| Back-to-top control | navigation | button, smooth scroll | low | target size | none | low | respects smooth scroll |
| Active-section nav | orientation | IntersectionObserver | low | aria-current | none | high | matches visible section |
| Accessible image preview | certificate/project images | dialog | low | focus trap | none | medium | keyboard + Esc |
| Verified GitHub info | freshness | static/manual verification only | medium | labels | none | low | no fabricated data |

No light mode, theme switching or automatic system theme detection.

---

## SECTION 35 — Frontend SEO and discoverability

### 35.1 Current `[VERIFIED]`

`index.html:9–25` has title, description, keywords, author, robots, canonical, OG and Twitter metadata; JSON-LD Person at lines 28–56; Google verification at line 61; favicon `/logo.svg`. Canonical points to `https://github.com/hariom710/harry-portfolio.git` (line 14) — wrong target. No `robots.txt`/`sitemap.xml`, no `og:image`/`og:url`, no project structured data.

### 35.2 Requirements `[OWNER/PROPOSED]`

- Semantic HTML and heading hierarchy; crawlable section content (currently client-rendered).
- Former domain `https://hariombalang.netlify.app/` was intentionally deleted under OD-11; no current production domain is established. The current `index.html:14` canonical points to a GitHub repository and is an incorrect implementation, but correction awaits an explicitly chosen production host and an authorized SEO phase. Do not use the deleted URL as canonical; no deployment is authorized.
- Complete OG/Twitter tags including `og:image` and absolute URLs; structured Person data retained and validated; project structured data where appropriate and verified.
- Image alt text, direct hash links, correct anchors (Section 10), sitemap/robots integration in `public/`.
- Prerendering assessment `[PROPOSED]`: prototype against raw HTML/hydration/JS-disabled behavior; do not adopt blindly. SPA retention requires explicit decision.
- Frontend routing compatibility: hash sections remain functional; no backend/hosting redesign in this spec.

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

## SECTION 37 — Frontend testing strategy

### 37.1 Tools to evaluate `[PROPOSED]`

Vitest (unit), React Testing Library (components), Playwright (browser/responsive/visual), axe-core (a11y), Lighthouse (a11y/SEO/best practices), Chrome DevTools (performance). Installation requires owner approval in FE-03.

Test status vocabulary: **PASS | FAIL | BLOCKED | NOT TESTED | NOT APPLICABLE**. Every report must classify every test.

### 37.2 Functional tests

Navigation links and anchors; mobile menu open/close/Escape/outside-click; resume links; project GitHub/live links; certificate credential links; coding profile links; social links; contact form validation/success/failure with **mocked EmailJS**; section anchors and direct hash reload; error isolation; back/forward behavior.

### 37.3 Animation tests (A01–A31)

Trigger, timing, delay, easing, movement, scale, opacity, rotation, loop, interaction, desktop/mobile behavior for every family; 3D model drag/autoRotate; all 13 balls; Earth; stars point count and rotation; typewriter; rotating borders; particles; hover and Tilt; scroll reveals; loader spinner. Any protected animation missing or changed = FAIL.

### 37.4 Responsive tests

Full Section 28 matrix; intermediate widths; varied heights; zoom 80–200%; portrait/landscape; live resize sequences from Section 29; touch/pointer; horizontal overflow detection at each width.

### 37.5 Visual regression tests

Section and full-page screenshots; component screenshots; controlled animation states (freeze typewriter, pause CSS where permitted, deterministic fonts); 3D scene comparisons; asset quality comparisons; responsive screenshots. Intentional approved design changes are recorded as approved baselines; unintended diffs are failures. **Pixel-identical layouts are not required where redesign is approved**, but protected animation behavior must match.

### 37.6 Performance tests

Cold/warm cache; production build; network transfer; main-thread long tasks; frame timing; CPU/GPU where measurable; memory growth; WebGL context count; repeated resizing; long-duration usage.

### 37.7 Accessibility tests

axe scans; keyboard navigation; focus management; screen-reader checks where available; contrast; zoom/reflow; reduced-motion preference emulation.

---

## SECTION 38 — Performance targets and measurement methodology

Governing project-level targets are defined in `AGENTS.md` §16 (v1.2); the table below is a detailed frontend restatement, not an independent authority. See `PERFORMANCE_MASTER_SPECIFICATION.md` §38 for measurement conditions. No target is represented as achieved without measured evidence.

### 38.1 Proposed targets `[PROPOSED - not achieved]`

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

## SECTION 39 — Frontend implementation roadmap

Frontend phase IDs (FE-xx) are a **sub-plan** and do not replace overall phase numbering. Reconciled crosswalk (see `docs/MASTER_IMPLEMENTATION_ROADMAP.md`): FE-00→00; FE-01→00B (pending/BLOCKED); FE-02→01A/01B governance; FE-03→02; FE-04→03; FE-05→04/05; FE-06→06; FE-07→07; FE-08→08; FE-09→09; FE-10→10; FE-11→11; FE-12→12; FE-13→13; FE-14→14; FE-15→15; FE-16→16; FE-17→17; FE-18→18/19 verification. Phase 20 release is outside FE and requires explicit owner approval.

| Phase | Objective & scope | Tasks & approach | Depends on | Files affected (expected) | Risks / preservation | Testing & acceptance | Completion evidence | Rollback | Complexity | Owner approval |
|---|---|---|---|---|---|---|---|---|---|---|
| **FE-00** Frontend discovery | Rec Confirm source/component/animation/asset baseline | Read all source, 3D, animations, assets; record baseline | none | none (read-only) | incomplete inventory | inventory complete, source unchanged | baseline report | n/a | Low | none |
| **FE-01** Responsive investigation | Viewport testing, canvas resize, mobile restrictions | Chrome matrix, DevTools, snapshot overflow/canvas checks | FE-00 | none (investigation) | historical defects may differ | matrix results, defect list | test log | n/a | Medium | none |
| **FE-02** Requirements & governance | Finalize rules, decisions, acceptance | Resolve owner questions, verify main-push deploy trigger | FE-00/01 | this doc revisions | requirement drift | sign-off checklist | approved spec v1.x | revert doc | Low | **yes** |
| **FE-03** Testing infrastructure | Unit/component/browser/visual/animation harness | Evaluate & install Vitest/RTL/Playwright/axe; create baselines | FE-02 | `package.json`, test config, tests | new deps | harness runs green | test reports | remove deps/config | Medium | **yes** |
| **FE-04** Critical defect fixes | Stars NaN, warnings, error boundaries, nav anchors, form, cleanup | Fix buffer length, isolate graphics, hash nav, inline form errors | FE-03 | `Stars.jsx`, canvas files, `Navbar`, `constants`, `Contact` | animation regressions | A01–A31 + defect tests | before/after traces | git revert | Medium | no (defects) |
| **FE-05** Dependency modernization | Compatible controlled upgrades | Audit, upgrade one group at a time, test | FE-04 | `package.json`, lockfile | API breaks | build + A01-A31 | audit diff | lockfile revert | Medium for incremental | Compatible upgrades authorized; risky major upgrades require owner approval |
| **FE-06** Architecture modernization | Hooks, utilities, boundaries | Add hooks, error boundaries, memoization by profiling | FE-05 | `src/hooks`, components | premature abstraction | unit + visual | code review | git revert | Medium | no |
| **FE-07** 3D rendering modernization | Shared renderer PoC, migration | PoC first; visual parity; controlled migration | FE-06 | canvas components, render utils | context/visual change | A25–A28 + perf | parity report | revert migration | High | **yes** |
| **FE-08** Asset optimization | Images/models/textures/icons/fonts | Add optimized variants, keep originals | FE-07 | `public`, `src/assets`, config | quality loss | visual diff + transfer | before/after | keep originals | Medium | no |
| **FE-09** Loading/latency | Code splitting, caching, progressive load | Dynamic imports, preload strategy | FE-08 | `vite.config.js`, components | hidden animations | perf tests | metrics report | revert chunks | Medium | no |
| **FE-10** Premium dark design system | Tokens, type, spacing, components | CSS vars + Tailwind theme; no theme switch | FE-09 | `index.css`, `tailwind.config.js` | visual identity drift | visual regression | screenshots | revert tokens | Medium | **yes** |
| **FE-11** Section redesign | Navbar→Footer per Sections 10–20 | Section-by-section refinements | FE-10 | all section components | animation/content loss | A01–A31 + visual | screenshots | revert section | High | **yes** |
| **FE-12** Responsive engineering | Fluid layouts & live transitions | Grid/flex/clamp, canvas resize | FE-11 | styles/components/canvas | overflow/regress | full matrix + resize | test log | revert CSS | High | no |
| **FE-13** Animation optimization/preservation | Continuity & frame consistency | Optimize without changing behavior | FE-12 | motion utils/canvas | timing change | A01–A31 audit | traces | revert | Medium | no |
| **FE-14** Content enhancement | Recruiter-focused verified content | Copy edits, project structure | FE-13 | `constants`, components | invented claims | content review | diff | revert | Low | **yes** for claims |
| **FE-15** Optional features | Evaluate/implement justified features | Per Section 34 | FE-14 | new components | perf/a11y cost | feature tests | acceptance | revert feature | Medium | **yes** |
| **FE-16** Accessibility | Keyboard/AT/contrast/reflow/reduced motion | A11y fixes | FE-15 | components/styles | default motion off | axe + manual | audit report | revert | Medium | no |
| **FE-17** Frontend SEO | Metadata/semantics/crawlability | Canonical, OG, robots/sitemap | FE-16 | `index.html`, `public` | wrong domain | SEO checks | audit | revert | Low | domain decision |
| **FE-18** Final verification | Full regression + stability | Functional/animation/responsive/visual/perf/a11y | all | none (verification) | incomplete evidence | 100% required tests | signed report | n/a | High | **deploy approval** |

---

## SECTION 40 — Frontend issue register

Status: V = verified current, H = historical not re-verified, P = potential/unverified.

| ID | Cat. | Sev. | Priority | Description | Evidence | Component | Viewport | Impact | Root cause | Solution | Animation | Pres. risk | Phase | Test | Status |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| FE-I-01 | Runtime | High | P0 | Stars geometry NaN | `Stars.jsx:10,23`; browser console | Stars | all | geometry error, ~1666 pts | `Float32Array(5000)` with stride 3 | `Float32Array(5000*3)` | A28 | low | FE-04 | point count + no error | V |
| FE-I-02 | Runtime | Med | P1 | WebGL texture warnings | browser console ×4 | balls/decals | desktop | possible decal loss | `[UNVERIFIED]` | isolate texture path | A26 | medium | FE-04 | console clean | V symptom |
| FE-I-03 | Rendering | High | P1 | 16 WebGL contexts | browser canvas count | all 3D | desktop | context/GPU limit | independent canvases | shared renderer PoC | A25–A28 | high | FE-07 | context trace | V |
| FE-I-04 | Reliability | High | P0 | No error boundary | no `componentDidCatch` in src | all | all | 3D failure may blank page | missing boundary | failure-only fallback | all | medium | FE-04 | failure injection | V |
| FE-I-05 | SEO | Med | P2 | Canonical → repo URL | `index.html:14` | head | all | misattribution | stale config | confirm domain, update | — | none | FE-17 | meta test | V |
| FE-I-06 | Deploy | High | P1 | Deploy script targets other repo | `package.json:7` | config | all | wrong deploy | stale config | align after owner decision | — | none | FE-02/17 | config check | V |
| FE-I-07 | Config | Med | P2 | Hardcoded/conflicting EmailJS values | `Contact.jsx:9–15` | Contact | all | config drift | env commented out | env vars, same values | — | low | FE-04 | mocked form | V |
| FE-I-08 | A11y | Med | P1 | No reduced-motion handling | source grep; browser pref true | global | all | motion sensitivity | not implemented | opt-in preference | all | high | FE-16 | emulation | V |
| FE-I-09 | Feature | Low | P2 | Feedbacks unmounted | `App.jsx`, `components/index.js` | Feedbacks | all | hidden content | not imported | decide expose/keep | A24 | medium | FE-15 | content check | V |
| FE-I-10 | UX | Med | P1 | `#work` vs `#works` | `constants:43`, `Works` HOC | Navbar | all | wrong anchor | ID mismatch | add/rename links | — | low | FE-04 | nav tests | V |
| FE-I-11 | SEO | Low | P2 | No robots/sitemap | `public/` listing | static | all | crawlability | absent | add files | — | none | FE-17 | HTTP check | V |
| FE-I-12 | Quality | Med | P1 | Lint 136 problems | `npm run lint` | many | all | CI blocked | config + code | R3F lint config + fixes | A23 | low | FE-03/04 | lint green | V |
| FE-I-13 | Security | High | P1 | 42 npm vulns | `npm audit` | deps | all | supply chain | transitive | staged updates | none | medium | FE-05 | audit | V |
| FE-I-14 | Compat | Med | P1 | Mobile 3D restrictions | `Computers.jsx:59`, `Tech.jsx:23–31` | Tech/Hero | ≤768 | fewer animations | matchMedia cap | owner decision | A25/A26 | high | FE-01/15 | count tests | V |
| FE-I-15 | Perf | Med | P2 | Three chunk 879 KB | build warning | bundle | all | initial JS | chunk size | splitting/lazy | A25–A28 | medium | FE-09 | build compare | V |
| FE-I-16 | Testing | High | P0 | No tests | package/test scan | project | all | no regression safety | absent | FE-03 harness | all | none | FE-03 | harness | V |
| FE-I-17 | Code | Low | P2 | Tilt `options` on div | `About.jsx:203` | About | all | options unused | wrong element | move to `<Tilt>` | A23 | low | FE-04 | hover trace | V |
| FE-I-18 | Reliability | Med | P1 | No context restore/dispose | canvas handlers | 3D | all | leaks/crash | missing handlers | restore + dispose | A25–A28 | medium | FE-04/07 | lifecycle | V |
| FE-I-19 | Assets | Med | P2 | 4K/2K textures large | file inventory | models | all | download/GPU | source resolution | optimized variants | A25/A27 | medium | FE-08 | visual diff | V |
| FE-I-20 | Assets | Low | P3 | Unused assets present | import scan | assets | all | repo weight | legacy | **retain** | — | none | none | file check | V |
| FE-I-21 | Security | Low | P2 | No CSP/headers in repo | config scan | hosting | all | defense in depth | hosting config | add headers config | — | low | FE-17 | header check | V |
| FE-I-22 | UX | Med | P1 | 36px mobile overflow | historical doc | global | 320–430 | horizontal scroll | animation offsets | verify + fix | A01–A31 | medium | FE-01/12 | overflow test | H |
| FE-I-23 | UX | Med | P1 | Direct hash reload fails | historical doc | nav | all | deep link broken | mount timing | re-scroll after mount | — | low | FE-04 | hash test | H |
| FE-I-24 | A11y | Med | P1 | Icon controls unnamed/keyboard | historical doc | Works/Certs/Nav | all | AT/keyboard gap | div/img controls | buttons + names | A30 | low | FE-16 | a11y test | H |
| FE-I-25 | Perf | High | P2 | 20.75 MB cold transfer | historical doc | whole site | desktop | slow load | assets | FE-08/09 | A25–A28 | medium | FE-09 | perf | H |
| FE-I-26 | 3D | Med | P2 | Planet has 1 animation clip | GLTF parse | Earth | all | unused? clip | source asset | verify usage; retain | A27 | medium | FE-07 | trace | P |

---

## SECTION 41 — Frontend risk register

| Risk | Likelihood | Impact | Mitigation | Detection | Rollback | Approval |
|---|---|---|---|---|---|---|
| Animation regression | Medium | High | A01–A31 suite every phase | trace + visual diff | git revert | owner if intentional |
| WebGL context limit | High | High | PoC, context monitoring | context count | revert migration | owner for consolidation |
| Graphics compatibility | Medium | High | Chrome-primary testing, fallbacks only on failure | browser matrix | revert | none |
| Dependency upgrade break | Medium | High | one group at a time, pins | build + tests | lockfile revert | owner |
| Shared renderer visual drift | Medium | High | isolated PoC + parity | screenshots + traces | revert PoC | owner |
| Texture compression quality loss | Medium | Medium | A/B visual, keep originals | visual diff | use original | none |
| Model compression artifacts | Low | High | measure decoder overhead + visual | visual diff | use original | none |
| Mobile GPU limits | High | Medium | measure on target viewport/hardware | perf tests | revert change | owner for behavior change |
| Responsive regression | High | High | full matrix + live resize | overflow detector | revert CSS | none |
| Font change identity/CLS | Medium | Medium | visual A/B, reserved space | screenshots + CLS | revert font | owner |
| Visual identity change | Medium | High | token review, dark only | design review | revert tokens | owner |
| Accessibility conflict with motion | Medium | Medium | motion enabled by default; opt-in reduced motion | axe + manual | revert | none |
| Performance regression | Medium | Medium | before/after medians | perf harness | revert | none |
| Browser compatibility | Low | Medium | Chrome-primary, others smoke | smoke tests | revert | none |
| Unintended asset deletion | Low | High | file inventory check | `git status` + list | restore file | owner |
| Accidental production deployment | Low | High | no deploy commands; verify main-push hooks | config review | n/a | **owner always** |

---

## SECTION 42 — Rejected frontend approaches

| Rejected approach | Why it conflicts with owner requirements |
|---|---|
| Removing the 3D computer | Deletes protected Three.js scene and interaction. |
| Replacing 13 animated balls with static icons | Removes protected animation and reduces density. |
| Replacing rotating Earth with static image | Deletes live 3D scene and autoRotate. |
| Replacing animated stars with static background | Removes WebGL animation and point density. |
| Removing typewriter | Deletes protected rotating roles. |
| Removing rotating borders | Deletes protected animated effects. |
| Removing particles/shimmer/gradients/glows | Deletes protected visual effects. |
| Removing Tilt effects | Deletes protected hover interaction. |
| Removing scroll animations | Deletes protected entrance behavior. |
| Removing animation libraries merely for bundle size | Violates technology preservation. |
| New mobile animation restrictions | Explicitly prohibited. |
| Intentionally reducing quality/density/speed | Explicitly prohibited. |
| Deleting original assets | Explicitly prohibited. |
| Deleting unused files without approval | Explicitly prohibited. |
| Replacing site with generic template | Violates “enhance, not replace”. |
| Light theme / theme switcher / system theme detection | Explicitly prohibited by theme restriction. |
| Unnecessary dependencies | Maintainability and performance requirement. |
| Optimizing by removing protected functionality | Performance must come from engineering, not removal. |

Historical documents proposing these (e.g., `MASTER_PROJECT_REQUIREMENTS.md:499–556`, `03:864–879`, `04:1058–1088`, `06:316–357`) are **rejected where they conflict** with this specification.

---

## SECTION 43 — Final frontend acceptance criteria

| # | Criterion | Verification method |
|---|---|---|
| 1 | Premium Apple-inspired appearance | design review + screenshots |
| 2 | Dark immersive identity retained | visual diff + token audit |
| 3 | All existing sections retained | section inventory + DOM check |
| 4 | All verified content retained | content diff |
| 5 | All existing functionality retained | functional suite |
| 6 | Every animation A01–A31 preserved | animation suite + traces |
| 7 | All 3D models retained | asset inventory + GLTF load |
| 8 | 13 technology balls present | instance count + Float trace |
| 9 | Earth rotates | autoRotate trace |
| 10 | Stars animated with 5,000 points | point count + rotation + no NaN |
| 11 | Typewriter cycles 7 roles | A01 test |
| 12 | Rotating borders animate | A21 test |
| 13 | Particles/shimmer present | A14/A17/A19 tests |
| 14 | Hover/Tilt effects work | A23/A29/A30 tests |
| 15 | Scroll animations work | A03/A08/A24 tests |
| 16 | Original assets retained | file hash/list comparison |
| 17 | Works across Section 28 matrix | viewport automation |
| 18 | Live resize without refresh | Section 29 script |
| 19 | Portrait/landscape supported | orientation tests |
| 20 | Zoom 80–200% supported | zoom tests |
| 21 | Accessible navigation | keyboard + axe |
| 22 | Accessible forms | mocked form + AT labels |
| 23 | No unintended horizontal overflow | overflow detector |
| 24 | No overlapping/clipped content | screenshots + DOM geometry |
| 25 | No unexplained console errors | console capture |
| 26 | No known critical runtime defect | defect register clean |
| 27 | Measured performance improvement | before/after medians |
| 28 | Required regression tests pass | test report |
| 29 | Maintainable architecture | code review |
| 30 | No light-theme functionality | source grep + UI check |
| 31 | No unauthorized deletions | git diff + inventory |

---

## SECTION 44 — OpenCode implementation rules

For every future frontend implementation phase the agent must:

1. Read `docs/FRONTEND_MASTER_SPECIFICATION.md`.
2. Verify current Git status.
3. Verify the `main` branch.
4. Review the authorized phase only.
5. Identify affected components.
6. Identify affected animations (A01–A31).
7. Identify affected assets.
8. Establish before-change evidence (screenshots, traces, file list, metrics).
9. Implement only authorized work.
10. Preserve existing functionality.
11. Run relevant tests.
12. Compare before/after results.
13. Document actual changes.
14. Report incomplete requirements.
15. Report blockers.
16. Report unexpected behavior.
17. Report remaining owner decisions.
18. Never claim completion without evidence.
19. Never delete files without permission.
20. Never deploy without permission.

Additional: do not create branches, do not add unapproved dependencies, do not modify this spec without change control (Section 45).

---

## SECTION 45 — Document authority and change control

This specification reflects the **latest owner-directed frontend requirements** (OD-01…OD-09; `AGENTS.md` v1.2) and is authoritative for frontend design. It is **not** implementation authorization; phase approval remains separate. Where older documents conflict, the latest explicit owner instruction takes precedence. Historical documents remain preserved and unmodified. Conflicting historical recommendations are explicitly rejected in Section 42.

Any future requirement change must record: reason, impact, affected sections, approval status, date and author. Unapproved engineering recommendations remain **[PROPOSED]**; unverified findings remain **[UNVERIFIED]**. No silent changes to owner-approved requirements.

**Version history**

| Version | Date | Baseline commit | Change | Approved? |
|---|---|---|---|---|
| 1.0 | 2026-12-15 | `a7af6ff` | Initial authoritative frontend specification; 45 sections | Document created per owner task; implementation not authorized |

**Investigation basis and limitations**

- Source inspected: `src/main.jsx`, `src/App.jsx`, `src/index.css`, `src/styles.js`, `src/utils/motion.js`, all 14 `src/components/*.jsx`, all 5 `src/components/canvas/*`, `src/hoc/*`, `src/assets/index.js`, `src/constants/index.js`, `index.html`, `package.json`, `vite.config.js`, `tailwind.config.js`, `postcss.config.js`, `.eslintrc.cjs`, `.gitignore`, `README.md`, `public/*` inventory and GLTF metadata, targeted `node_modules/maath` internals.
- Historical documents: 12 reports are preserved at `docs/Reports/` as an approved byte-identical relocation (OD-01); the PROPOSED historical draft remains `docs/MASTER_PROJECT_REQUIREMENTS.md` with superseded clauses marked. Root `AGENTS.md` is present at v1.2.
- Phase 00 report is conversational (no standalone file). Phase 00B is `BLOCKED` pending a demonstrated execution path; earlier permission failures are historical evidence requiring revalidation.
- Not measured in this specification: production Lighthouse scores, FCP/LCP/CLS/INP/TBT, frame timing, GPU utilization, mobile emulation, deployed headers. Browser/Playwright tools are available; do not assume prior `Permission denied: edit` persists.
- Remaining owner decisions: production deployment approval and any intentional protected-animation change. Canonical domain is closed; mobile computer/ball restoration is conditionally authorized for a later phase; Feedbacks remains hidden; deploy-trigger verification is an outstanding technical action.

**End of specification. No implementation was performed.**
