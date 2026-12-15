# Hariom Balang Portfolio — Deep Technical Investigation, Round 1 (Questions 1–50)

**Methodology.** All findings below come from direct inspection of the repository at `C:\Users\Hp\.local\share\opencode\worktree\77bbfd\mighty-rocket` using read-only file reads, read-only Git commands, installed npm tooling, and a real browser against the locally built production preview (`http://localhost:4173/`). No source file, dependency, or configuration was changed. Build output (`dist/`), browser artifacts (`.playwright-mcp/`), and diagnostic logs in `C:\Users\Hp\AppData\Local\Temp\opencode\` were generated. Head-office note: this is a **detached-HEAD git worktree**, so branch names and remote history are reported from the linked repository at `D:/projets/hariombalang/.git`.

**Credential handling.** Secrets and identifiers are redacted: EmailJS service `service_***bm`, template `template_***0vw`, public key `vaMsU_***`, recipient `b***@gmail.com`, Google verification token `E0c***`, Git author e-mail `1219***@users.noreply.github.com`.

---

## Section A — Repository and development environment

### 1. Complete repository structure

**Root.** `.eslintrc.cjs`, `.gitignore`, `README.md`, `index.html`, `logo.png`, `package-lock.json`, `package.json`, `postcss.config.js`, `tailwind.config.js`, `vite.config.js`, plus `src/`, `public/`, `node_modules/`, `dist/`, `.git` (a worktree pointer file), and generated `.playwright-mcp/`.

**`src/` (77 files, 3.24 MB).** Entry: `main.jsx` (9 lines), `App.jsx` (38), `index.css` (~446 lines / 404 non-empty), `styles.js` (17). Folders:
- `assets/` (51 files, 3.15 MB): `index.js` barrel (80 lines) plus `certificates/` (9 `.webp`, 0.64 MB), `projects/` (4 `.webp`, 1.26 MB), `tech/` (22 SVG/PNG, 0.08 MB), `icons/` (4 PNG, 0.13 MB), `company/` (5 files, 0.02 MB), and loose `logo.svg`, `logo2.svg`, `github.png`, `menu.svg`, `close.svg`, `herobg.png`.
- `components/` (14 files): `About.jsx`, `Certificates.jsx`, `CodingProfiles.jsx`, `Contact.jsx`, `Experience.jsx`, `Feedbacks.jsx`, `Footer.jsx`, `Hero.jsx`, `Loader.jsx`, `Navbar.jsx`, `Tech.jsx`, `Works.jsx`, `index.js` barrel; plus `canvas/` (`Ball.jsx`, `Computers.jsx`, `Earth.jsx`, `Stars.jsx`, `index.js`).
- `constants/index.js` (450 lines) — all site content.
- `hoc/` (`SectionWrapper.jsx`, `index.js`).
- `utils/motion.js` (88 lines) — Framer Motion variants.

**`public/` (61 files, 17.97 MB).** `desktop_pc/` (15.08 MB: `scene.gltf` 1,787,071 B, `scene.bin` 4,282,040 B, 51 textures 9.29 MB, `license.txt`); `planet/` (2.88 MB: `scene.gltf` 10,226 B, `scene.bin` 1,649,176 B, 2 textures 1.29 MB, `license.txt`); `logo.svg`; `googlec99cac2a095c58d9.html` (search-console verification body).

**`node_modules/` 252.48 MB, 410 installed packages. `.git` pack 59.63 MiB (331 objects, 1 pack, ~34 loose/pack files referenced by the worktree pointer). `dist/` 22.23 MB / 104 files.**

**Purpose of scripts:** `dev` → `vite`; `build` → `vite build`; `preview` → `vite preview`; `lint` → `eslint . --ext js,jsx --report-unused-disable-directives --max-warnings 0`; `deploy` → `vite build && gh-pages -b main -d dist --repo=https://github.com/hariom710/harry-portfolio.git`.

**Verification status:** Verified. **Problems:** `Feedbacks.jsx` and many assets are unused but tracked (see Q20). **Opportunity:** prune dead files and move large textures to optimized formats/CDN.

---

### 2. Git branch, HEAD, remotes, status, history

Commands: `git status --porcelain=v1 --branch`, `git rev-parse HEAD`, `git remote -v`, `git branch -a`, `git log --oneline -15`, `git count-objects -vH`.

- **State:** `## HEAD (no branch)` — detached HEAD. `git status` → "Not currently on any branch. nothing to commit, working tree clean."
- **HEAD:** `7f3a0c939a7c6fa2ce6ce96c0bd1582f42855e99` — "Update README.md", authored `Hariom Balang <1219***@users.noreply.github.com>`, dated `2026-04-09 16:35:28 +0530`.
- **Remote `origin`:** `https://github.com/hariom710/hariombalang.git` (fetch and push).
- **Branches:** `main` (local) and `remotes/origin/main`; `origin/HEAD -> origin/main`. Current checkout is detached, not on `main`.
- **Tracked files:** 148 (`git ls-files`). No untracked modified files; `dist/`, `node_modules/`, `.playwright-mcp/` are ignored.
- **History (recent):** `717ebcc` Revamp README, `49a790c`/`03efc8a`/`1d1f015`/`6d36251`/`999bbb5` "hardcode emailjs fix" (five successive commits), `f565814` move Google verification file to public, `b30ba01` add Google verification file, then a long series of "Add new files" commits back to `c60712c` first commit (2026-04-06).
- **Object store:** 331 objects in pack, `size-pack: 59.58 MiB`; warning `garbage found: .../worktrees/mighty-rocket/refs` (0 bytes) — harmless worktree ref artifact.

**Problems:** detached HEAD can silently orphan new commits; the `deploy` script targets a *different* repository name (`harry-portfolio.git`) than `origin` (`hariombalang.git`) — Q49. **Verification status:** Verified.

---

### 3. Development environment

- OS: `Microsoft Windows 11 Home Single Language`, NT `10.0.26300.0`, PowerShell `5.1.26100.10248`.
- Node: `v22.21.1` (installed via nvm-for-Windows, prefix `C:\nvm4w\nodejs`).
- npm: `11.11.0`; registry `https://registry.npmjs.org/`.
- Browser automation: Playwright MCP tools (navigate, evaluate, console, network, Resize, CDP via `browser_run_code_unsafe`) and an in-app browser. Used both for measured data (Q32–Q38, Q42). Lighthouse/TBT/Speed Index tooling was **not** available.
- No other CI/CD config, Dev Container, or editor config beyond `.gitignore`'s `.vscode/*` exception.

**Note:** `README.md` says "Node.js 18 or newer"; actual verified environment is Node 22.21.1. **Verification status:** Verified.

---

### 4. npm scripts

| Script | Command | Flow / output | Limitation |
|---|---|---|---|
| `dev` | `vite` | Starts dev server. Measured earlier on port 5173, later 5174 (port collision); HMR, unminified ESM, source maps. | No `--host`; binds localhost only. |
| `build` | `vite build` | 1548 modules transformed, writes `dist/` (22.23 MB). Measured 20.43 s wall-clock (18.73 s reported by Vite). Warns: >500 kB chunk, outdated `caniuse-lite`, `eval()` in `@chevrotain/utils` and `@mediapipe/tasks-vision`. | No `sourcemap`, no `emptyOutDir` override (default true). |
| `preview` | `vite preview` | Serves `dist/` at `http://localhost:4173/` (measured). Gzip enabled, `cache-control: no-cache`, `etag`, `access-control-allow-origin: *`. | Passing `-- --host 127.0.0.1` breaks it: `vite preview` treats the value as a *root* directory and errors "The directory 127.0.0.1 does not exist". |
| `lint` | `eslint . --ext js,jsx --report-unused-disable-directives --max-warnings 0` | 7.54 s; **fails**: 136 problems (109 errors, 27 warnings). | Any CI gate on this script fails today. |
| `deploy` | `vite build && gh-pages -b main -d dist --repo=...harry-portfolio.git` | Build then publish `dist` to `main` of a separate repo URL. | Hardcoded repo URL contradicts `origin`; no `.nojekyll`/CNAME/404 generated; pushes are destructive to the target branch. |

**Verification status:** Verified.

---

### 5. Repository size breakdown

Measured with PowerShell recursive `Length` sums (files, no directory overhead):

| Area | Size | Files / detail |
|---|---:|---|
| Working tree excluding `node_modules`/`.git` | **21.43 MB** | source + public + configs |
| `src/` | 3.24 MB | 77 files |
| `public/` | 17.97 MB | 61 files |
| `public/desktop_pc/` | 15.08 MB | 54 files (textures 9.29 MB / 51; gltf 1.79 MB; bin 4.28 MB) |
| `public/planet/` | 2.88 MB | 5 files (textures 1.29 MB / 2; gltf 10 kB; bin 1.65 MB) |
| `src/assets/` | 3.15 MB | 51 files |
| `node_modules/` | 252.48 MB | 410 packages |
| `.git` pack (linked repo) | 59.63 MiB | 331 packed objects |
| `dist/` (generated) | 22.23 MB | 104 files |
| Total JS/JSX/CSS LOC in `src/` | **2,477** | largest: `constants/index.js` 432, `index.css` 404, `About.jsx` 273 |

**Verification status:** Verified. **Opportunity:** 15 MB of desktop 3D textures dominate the repository; KTX2/Draco/AVIF conversion would cut this materially.

---

### 6. Configuration files

- `vite.config.js` (19 lines): `plugins: [react()]`, `base: ''` (relative paths for GitHub Pages project sites), `build.rollupOptions.output.manualChunks` = `{vendor: [react, react-dom, react-router-dom], three: [three, @react-three/fiber, @react-three/drei], motion: [framer-motion]}` (Q26). No `server`, `preview`, `sourcemap`, `define`, or alias config.
- `tailwind.config.js` (30 lines): `content: ["./src/**/*.{js,jsx}"]`, `mode: "jit"`, custom colors `primary #050816`, `secondary #aaa6c3`, `tertiary #151030`, `black-100 #100d25`, `black-200 #090325`, `white-100 #f3f3f3`; `boxShadow.card`; `screens.xs = 450px`; `backgroundImage['hero-pattern'] = url('/src/assets/herobg.png')` (note: absolute `/src/...` path works in dev, is rewritten by Vite in build); `animation['spin-slow'] = spin 3s linear infinite`.
- `postcss.config.js`: ESM default export with `tailwindcss` and `autoprefixer` plugins.
- `.eslintrc.cjs`: CommonJS, `root: true`, env browser/es2020, extends `eslint:recommended`, `plugin:react/recommended`, `plugin:react/jsx-runtime`, `plugin:react-hooks/recommended`; `ignorePatterns: ['dist', '.eslintrc.cjs']`; `parserOptions.ecmaVersion latest`; `settings.react.version 18.2`; plugin `react-refresh`; rule `react-refresh/only-export-components: warn` with `allowConstantExport: true`. **Problem:** `tailwind.config.js` is linted as ESM-in-CommonJS context → `no-undef: 'module'` error (Q28).
- `.gitignore`: standard Vite template — `node_modules`, `dist`, `dist-ssr`, `*.local`, logs, editor dirs.
- Git/deploy: only the `deploy` npm script; no `.github/workflows`, no `CNAME`, no `.nojekyll`, no `404.html`, no SPA fallback config.
- `index.html`: SEO meta, Open Graph, Twitter card, JSON-LD `Person`, Google verification meta, Google Fonts (Poppins 100–900) via `<link>` with `preconnect` to `fonts.googleapis.com`/`fonts.gstatic.com`, `#root`, `/src/main.jsx`.

**Verification status:** Verified.

---

### 7. Documentation

`README.md` (174 lines) contains: hero image, typing SVG, badges, Overview, feature list, Highlights, Tech Stack, Featured Projects (EVOptima, GloriousSafari, Crypto Manager), Personal Profile, a **Project Structure tree**, Setup (prerequisites Node 18+, `npm install`, `npm run dev`, `build`, `preview`, `lint`, `deploy`), Animation notes, and Contact links.

**Sufficiency:** mostly reproducible — the commands match `package.json` and the structure tree is accurate but **incomplete** (omits `canvas/Ball.jsx`, `Feedbacks.jsx`, `Loader.jsx`, `components/index.js`, `hoc/index.js`, `utils/motion.js`, `styles.js`, all asset subfolders). It does not mention that the EmailJS config is hardcoded, that lint currently fails, that the `deploy` repo differs from `origin`, or that Node 22 was actually used. No environment-variable template (`.env.example`) exists despite commented `VITE_EMAILJS_*` lines.

**Verification status:** Verified. **Opportunity:** add `.env.example`, accurate tree, known-issues section.

---

### 8. Development, preview and production environments

| Aspect | Dev (`npm run dev`) | Preview (`npm run preview`) | Production (GitHub Pages, per config) |
|---|---|---|---|
| Server | Vite 4 dev server, port 5173/5174, HMR, ESM modules | Vite static preview, port 4173 | `gh-pages` publishes `dist/` to `main`; no server-side logic |
| Sources | Raw JSX, unminified, source maps | Minified hashed bundles in `dist/` | Same bytes as `dist/` |
| Asset paths | `/src/assets/...` works via dev transform | Relative (`base: ''`) | Relative; works for `username.github.io/repo/` |
| Response headers (measured on preview) | n/a | `content-encoding: gzip`, `cache-control: no-cache`, `etag: W/"..."`, `access-control-allow-origin: *`, keep-alive 5 s | Unknown — no live production request was made in this investigation |
| Compression | n/a | Confirmed gzip: JS 25.9 kB over wire vs 74.9 kB raw | Unknown (GitHub Pages supplies its own) |
| Third-party | Google Fonts | Google Fonts | Google Fonts + EmailJS on submit |

**Verification status:** Partially Verified (dev/preview measured; production only from local config — Unknown live behavior).

---

## Section B — Application architecture

### 9. From HTML document to final render

1. Browser requests `/` → `index.html` (measured 4.36 kB raw, 1.53 kB gzip in `dist/`). It contains SEO metadata and `<link>` to Google Fonts (blocking stylesheet from `fonts.googleapis.com`), plus `<div id="root">` and `<script type="module" src="/src/main.jsx">`.
2. Vite rewrites that module to the hashed `assets/index-e35aece5.js` in production; it is loaded with the three manual chunks (`vendor`, `three`, `motion`) discovered as static imports — all four start at ≈66 ms in the measured trace, i.e. fetched in parallel immediately (Q32).
3. `main.jsx` calls `ReactDOM.createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>)`. StrictMode double-invokes render/effects in dev; production build keeps StrictMode but React 18 does not double-invoke in production.
4. `App.jsx` mounts `BrowserRouter` → `div.relative.z-0.bg-primary` → hero-pattern wrapper (`Navbar`, `Hero`), then `About`, `Experience`, `Tech`, `Works`, `Certificates`, `CodingProfiles`, then a relative wrapper containing `<StarsCanvas/>` (absolute background) and `z-[1]` wrapper with `Contact` and `Footer`.
5. Each section renders synchronously on mount; Framer Motion `whileInView` variants apply as they scroll into view. 3D canvases mount immediately (not intersection-gated): measured 16 WebGL contexts on desktop at first load.
6. First paint measured at 1216 ms (cold-ish desktop first visit) and LCP 1216 ms (a `DIV`, 70,206 px²). DOM: 647 elements, 25 `<img>`, 16 `<canvas>`.

**Measured navigation timing (production preview, desktop viewport, first visit):** TTFB 49 ms, `responseEnd` 55 ms, DOMContentLoaded 456 ms, `load` 463 ms, FCP 1216 ms. **Verification status:** Verified.

---

### 10. Component hierarchy

```
BrowserRouter (App.jsx)
└─ div.relative.z-0.bg-primary
   ├─ div.bg-hero-pattern
   │  ├─ Navbar                       (fixed; useState active, toggle)
   │  └─ SectionWrapper(Hero,"hero")
   │     └─ Hero → Typewriter, ComputersCanvas → Canvas → Suspense → CanvasLoader, OrbitControls, Computers → <primitive gltf>
   ├─ SectionWrapper(About,"about")
   │  └─ About
   │     ├─ ServiceCard ×4  (Tilt → motion.div → div[options] → img/h3)
   │     └─ EducationCard ×3 (motion.div, timeline node, particles, shimmer)
   ├─ SectionWrapper(Experience,"work")
   │  └─ Experience → Tilt(header) + VerticalTimeline → VerticalTimelineElement ×5
   ├─ SectionWrapper(Tech,"tech")
   │  └─ Tech → BallCanvas ×13 (desktop) / ×6 + <img> ×7 (mobile)
   │     └─ Canvas → Suspense → OrbitControls → Ball → Float → mesh → Decal
   ├─ SectionWrapper(Works,"works")
   │  └─ Works → ProjectCard ×3 (motion.div → Tilt → img + open buttons + tags)
   ├─ SectionWrapper(Certificates,"certificates")
   │  └─ Certificates → CertificateCard ×8 (Tilt → img + credential link + tags)
   ├─ SectionWrapper(CodingProfiles,"profiles")
   │  └─ CodingProfiles → ProfileCard ×4 (motion.a, conic-gradient border, inline SVG)
   └─ div.relative.z-0
      ├─ StarsCanvas (absolute inset-0 z-0, pointer-events none) → Canvas → Stars → Points
      └─ div.relative.z-[1]
         ├─ SectionWrapper(Contact,"contact")
         │  └─ Contact → motion.div(form, rotating gradient border) + motion.div(EarthCanvas)
         │     └─ EarthCanvas → Canvas → Suspense → OrbitControls(autoRotate) → Earth → <primitive gltf>
         └─ SectionWrapper(Footer,"footer")
            └─ Footer → 5 social <a> + copyright
```
`Feedbacks.jsx` exists in the tree but is **not mounted**. **Verification status:** Verified.

---

### 11. Component responsibilities

- **Navbar** (`1–108`): `active` and `toggle` state; desktop `<ul>` vs mobile hamburger; `navLinks.map` (About/Work/Contact); Resume link to Google Drive with `target="_blank" rel="noopener noreferrer"`; logo `<Link to="/">` resets active and `window.scrollTo(0,0)`.
- **Hero** (`1–59`): static headline + `Typewriter` (7 roles, `loop`, `typeSpeed 90`, `deleteSpeed 50`, `delaySpeed 1500`), `ComputersCanvas`, bouncing scroll indicator `motion.div` (`y:[0,24,0]`, 1.5 s infinite).
- **About** (`1–295`): intro copy, `services.map` → `ServiceCard` (Tilt, `fadeIn("right","spring",0.5*index,0.7)`), local `education` array (3 items) → `EducationCard` with `isHovered` state and many infinite animations, completion badge.
- **Experience** (`1–87`): `experiences.map` (5) → `VerticalTimelineElement`; imports `backIn` unused; Tilt header.
- **Tech** (`1–39`): `useState(isMobile)` + `useEffect` `matchMedia("(max-width: 768px)")`; `technologies.map` (13); desktop 13 `BallCanvas`; mobile first 6 3D, rest `<img>`.
- **Works** (`1–109`): `projects.map` (3) → `ProjectCard`, `fadeIn("up","spring",index%3*0.5,0.75)`, GitHub `window.open`, optional globe `window.open(live_demo_link)`, tags.
- **Certificates** (`1–112`): `certificates.map` (8) → `CertificateCard` with credential `<a>` and `window.open` icon.
- **CodingProfiles** (`1–115`): local `profiles` array (4) with inline SVG paths, rotating conic border, `motion.a` link.
- **Contact** (`1–141`): `formRef`, `form` state, `loading` state; `handleChange`, `handleSubmit` with `trim()` validation, `alert()`s, hardcoded EmailJS IDs (redacted), reset form; `EarthCanvas` panel; `slideIn` variants.
- **Footer** (`1–79`): social links; note `FaFacebook` icon links to Instagram (line 13–20).
- **Loader** (`1–31`): drei `useProgress()` → `Html` with `.canvas-loader` spinner and `progress.toFixed(2)%`.
- **SectionWrapper** (`1–26`): HOC described in Q13.
- **Canvas components:** Q41/Q44.

**Verification status:** Verified. **Problems:** oversized `About.jsx`; no prop-types despite heavy prop use; duplicated card patterns across Works/Certificates/CodingProfiles.

---

### 12. Data flow

- **Centralized content:** `src/constants/index.js` exports `navLinks` (3), `services` (4), `technologies` (13), `experiences` (5), `testimonials` (3, unused), `projects` (3), `certificates` (8). Imported via the `../constants` directory index (implicit `index.js` resolution).
- **Local data:** `education` (3) in `About.jsx:9–43`; `profiles` (4) in `CodingProfiles.jsx:6–51`.
- **Props:** spread from data objects into card components (`{...project}`, `{...cert}`, `{...service}`, `{...profile}`); `{experience}` and `{edu,index}` explicit.
- **State:** only UI-local (Navbar active/toggle, About hover, Tech isMobile, Contact form/loading, Computers isMobile).
- **Hardcoded values:** EmailJS IDs and recipient (`Contact.jsx:13–15,44`), Resume Drive URL (`Navbar.jsx:48,89`), social URLs (Footer, CodingProfiles), project links (in `constants`), hero role list (`Hero.jsx:23`), device breakpoint `768px` (Tech, Computers), `MAX_BALLS_MOBILE = 6` (`Tech.jsx:6`), camera/light constants in canvas files, colors in `tailwind.config.js` and `index.css`.
- **No global store**, no context, no server state.

**Verification status:** Verified.

---

### 13. SectionWrapper HOC

`src/hoc/SectionWrapper.jsx:7–23`:

```jsx
const SectionWrapper = (Component, idName) =>
  function HOC() {
    return (
      <motion.section variants={staggerContainer()}
        initial='hidden' whileInView="show"
        viewport={{once:true, amount:0.05}}
        className={`${styles.padding} max-w-7xl mx-auto relative z-0`}>
        <span className='hash-span' id={idName}>&nbsp;</span>
        <Component />
      </motion.section>
    )
  }
```

- `staggerContainer()` (`utils/motion.js:78–88`) returns `{hidden:{}, show:{transition:{staggerChildren, delayChildren:0}}}`. With no args, `staggerChildren` is `undefined` — so the "stagger" is effectively inert for parent-level orchestration; children still use their own `variants` when they are direct `motion` descendants.
- `viewport: { once: true, amount: 0.05 }` triggers when 5 % of the section is visible, once only.
- Anchor: `<span className="hash-span" id={idName}>` with CSS `.hash-span { margin-top:-100px; padding-bottom:100px; display:block }` (`index.css:14–18`) offsets the fixed navbar (~80 px tall).
- **Effect on every wrapped section:** all nine sections get identical padding (`sm:px-16 px-6 sm:py-16 py-10`), max width 7xl, `position: relative; z-index: 0`, and one-time reveal. Anonymous HOC function hurts Fast Refresh (lint warnings at each export site).

**Problems:** `amount: 0.05` on very tall sections (About, Certificates) triggers very early; `staggerContainer()` with no children count does little; anonymous wrapper generates 27 Fast Refresh warnings. **Verification status:** Verified.

---

### 14. React Router usage

`App.jsx:1,16,36` uses only `BrowserRouter`; `Navbar.jsx:2,17–30` uses `<Link to="/">`. There are **no** `<Routes>`, `<Route>`, `useNavigate`, `useLocation`, `useParams`, nested routes, or 404 handling anywhere (grep verified). Navigation is entirely `href="#id"` anchors plus `window.scrollTo`. `BrowserRouter` adds ~history/listener machinery to the `vendor` chunk for a single-page, single-route site.

**Assessment:** React Router is not required. A plain `<a href="/">` would suffice; removing it would shrink `vendor` (152.62 kB raw / 49.50 kB gzip) and eliminate one direct high-severity dependency (`react-router-dom`, Q47). **Verification status:** Verified.

---

### 15. Navigation behavior

- Desktop: `ul.hidden.sm:flex` with `navLinks` (`#about`, `#work`, `#contact`) and active highlighting via `active === nav.title`.
- Mobile: hamburger toggles an absolutely positioned dropdown; selecting a link closes it and sets active.
- Scroll: `.hash-span` negative margin offsets the fixed navbar; global `scroll-behavior: smooth` (`index.css:10`).
- Browser history: anchor clicks create hash entries; logo `Link to="/"` calls `setActive("")` and `window.scrollTo(0,0)`.
- **Defects:** (a) `Experience` is wrapped with id `"work"`, `Works` with `"works"` — the nav "Work" link lands on Experience, not Projects; (b) `Certificate`/`CodingProfiles` sections (`"certificates"`, `"profiles"`) have no nav entries, so they are only reachable by scrolling; (c) active state is not updated on manual scroll, so highlighting desynchronizes; (d) logo click uses Router `Link` plus manual `scrollTo`, which can conflict with router history if a real route is ever added.

**Verification status:** Verified (static analysis); runtime anchor offset not exhaustively exercised.

---

### 16. React hooks inventory

| Hook | Location | Purpose / issue |
|---|---|---|
| `useState` | `Navbar.jsx:8,9` | `active`, `toggle` |
| `useState` | `About.jsx:46` | `isHovered` per education card |
| `useState` + `useEffect` | `Tech.jsx:9,11–17` | `isMobile` via `matchMedia`; listener added/removed correctly |
| `useRef` + `useState`×2 | `Contact.jsx:18,19,24` | form ref, form values, loading flag |
| `useState` + `useEffect` | `canvas/Computers.jsx:36,38–57` | `isMobile`; returns `null` on mobile; listener cleanup correct |
| `useRef`, `useMemo`, `useFrame` | `canvas/Stars.jsx:9,10,11–14` | 5,000-point sphere (memoized), continuous rotation |
| `useProgress` (drei) | `Loader.jsx:4` | Loading percentage |
| `useGLTF`, `useTexture`, `useFrame`, `useProgress` | canvas files | 3D resources/animation |

No `useCallback`, `useReducer`, context, or custom hooks beyond the HOC. **Potential lifecycle problems:** `useFrame` in `Stars` dereferences `ref.current` without a null guard; `useMemo` position array is `Float32Array(5000)` with `stride=3` (16,666 points? actually 5,000 floats / 3 = 1,666 complete points) — the runtime `computeBoundingSphere(): radius is NaN` error (Q36 console) may originate here or in a GLTF primitive; unverified which. `matchMedia.addEventListener` is unsupported in older Safari (<14), no fallback. **Verification status:** Verified for inventory; NaN source Partially Verified.

---

### 17. Asset resolution and serving

- **Barrel** `src/assets/index.js` imports 39 assets (logos, icons, tech SVGs, company SVGs, 4 project WebP, 9 certificate WebP) and re-exports them. It also imports `smartfarm` (line 29) which **no consumer uses**, yet it appears in `dist/assets/SMARTFARM-*.webp` (352,392 B) — proof the asset import is retained by the bundler despite tree-shaking of the JS export.
- **Unused tracked assets not imported at all** are correctly absent from `dist/` (e.g. `logo2.svg`, `tech/cpp.svg`, `csharp.svg`, `django.svg`, `github.svg`, `java.svg`, `mysql.svg`, `python.svg`, `salesforce.svg`, `mongodb.png`, `company/HACKERRANK.png`, `company/ISRO.svg`).
- **Static `public/` files** are copied verbatim to `dist/` (models, textures, `logo.svg`, verification HTML). Runtime paths `./desktop_pc/scene.gltf` and `./planet/scene.gltf` resolve relative to the document; with `base:''` they work at a subpath.
- **External:** Google Fonts CSS + 6 WOFF2 files (measured); EmailJS API only on form submit; Resume/Drive/social/project links open externally.
- **Bundled results:** hashed small assets in `dist/assets/`, large ones (`herobg.png` 930,529 B) emitted unchanged.

**Verification status:** Verified.

---

### 18. Styling organization

Four layers: (1) Tailwind utilities in JSX (dominant); (2) `src/styles.js` shared class strings; (3) `src/index.css` — Tailwind directives + global reset (`font-family: Poppins`, `scroll-behavior: smooth`, `color-scheme: dark`), gradient utilities, `.hash-span`, `.canvas-loader`, and ~330 lines of custom keyframes; (4) inline `style={{...}}` for per-item dynamic values (e.g. `EducationCard` glow colors, rotating conic gradients in Contact/CodingProfiles, `StarsCanvas` transparent background).

`tailwind.config.js` supplies palette, `xs` breakpoint, `hero-pattern`, `spin-slow`. Many animations are always-on CSS (`edu-*`, `snake-travel`, `timeline-border-shift`, `border-spin`, `mulShdSpin`, `animate-spin-slow`) — they run regardless of viewport visibility.

**Verification status:** Verified. **Problem:** no CSS layering/`@layer` discipline; duplicated gradient logic between CSS utilities and inline conic gradients; heavy always-on animation workload (Q45).

---

### 19. Excessive complexity / coupling

- `About.jsx` (273–295 lines) mixes intro, services, education timeline, and 6+ bespoke animation primitives; `EducationCard` alone has ~150 lines with 9 independent `motion` elements.
- `constants/index.js` (432 lines) holds 7 datasets in one file; every dataset change re-renders all import consumers in dev.
- Three card components (`Works`, `Certificates`, `CodingProfiles`) duplicate the "tilt card + image/icon + tags" pattern with small variations.
- `Contact.jsx` couples UI, validation, third-party SDK config, and hardcoded recipient identity.
- Canvas config constants (camera, dpr, gl flags) are repeated in all four canvas files.
- `App.jsx` embeds layout/z-index stacking knowledge (`z-0`, `z-[1]`) that belongs with the stars layer.

**Verification status:** Verified (subjective but evidence-backed).

---

### 20. Unused / obsolete inventory (with evidence)

| Item | Evidence | Classification |
|---|---|---|
| `Feedbacks.jsx` (61 lines) | Exists; grep shows only its own definition; not imported in `App.jsx` or `components/index.js` | Unused component |
| `testimonials` in `constants/index.js:200–225,450` | Only consumer is the unmounted `Feedbacks.jsx:5,60` | Dead data |
| `smartfarm` import `assets/index.js:29,70` | No other reference; still emitted into `dist/assets/SMARTFARM-*.webp` (352 kB) | Unused but bundled |
| `logo2.svg`, 11 unused `tech/*` icons, `company/HACKERRANK.png`, `company/ISRO.svg` | `git ls-files` lists them; grep finds no imports; absent from `dist/` | Unused tracked assets |
| `Services`/`backIn`/`zoomIn`/`slideIn`/`textVariant` imports | Lint: `About.jsx:1 'React' unused`, `:6 zoomIn/slideIn unused`; `Certificates.jsx:6 textVariant unused`; `Experience.jsx:1 backIn unused`; `Stars.jsx:1 useState unused`; `Computers.jsx:4 SectionWrapper unused`; `Footer.jsx:1 React unused`; `Navbar.jsx:1 React unused`; `Ball.jsx:1 React unused` | Verified by ESLint |
| Commented code | `Contact.jsx:9–11` (env-var EmailJS lines), `Computers.jsx:93–99` (old `Com` component) | Obsolete |
| CSS rules | Many `.edu-*`, `.vertical-timeline*`, `.gradient-border-hover` rules are used; `.black-gradient`, gradients used; no obviously dead top-level rule found by static read, but unused variants may exist in the 446-line file | Partially Verified |
| Non-prop `options` on a `<div>` | `About.jsx:203–207`: `options={{...}}` sits on the inner `div`, not the `<Tilt>`; lint flags `react/no-unknown-property` at 203:11. Real bug, not just dead code. | Verified defect |

**Verification status:** Verified / Partially Verified as marked.

---

## Section C — Dependencies and build system

### 21. Dependencies (declared vs installed)

All 24 direct dependencies resolved as follows (`npm ls --depth=0`):

**Production (13):** `@emailjs/browser 3.11.0` (Contact form); `@react-three/drei 9.80.0` (OrbitControls, Float, Decal, Points, useGLTF, useTexture, useProgress, Html, Preload); `@react-three/fiber 8.13.6` (Canvas, useFrame); `framer-motion 10.15.0` (motion variants); `maath 0.7.0` (Stars random sphere); `react 18.2.0`; `react-dom 18.2.0`; `react-icons 4.10.1` (Footer social icons); `react-router-dom 6.14.2` (BrowserRouter/Link); `react-simple-typewriter 5.0.1` (Hero); `react-tilt 1.0.2` (cards); `react-vertical-timeline-component 3.6.0` (Experience); `three 0.155.0` (3D).

**Development (11):** `@types/react 18.2.17`, `@types/react-dom 18.2.7` (unused in a JS project); `@vitejs/plugin-react 4.0.3`; `autoprefixer 10.4.14`; `eslint-plugin-react-hooks 4.6.0`; `eslint-plugin-react-refresh 0.4.3`; `eslint-plugin-react 7.33.0`; `eslint 8.46.0`; `gh-pages 5.0.0`; `postcss 8.4.27`; `tailwindcss 3.3.3`; `vite 4.4.7`. (That is 12 dev entries; `npm ls` output above lists all.) **Note:** `react-tilt` is listed in `dependencies` in `package.json` but `npm ls --depth=0` shows it too — correct.

**Verification status:** Verified.

---

### 22. Dependency tree, duplicates, peers

- `three@0.155.0` is **deduped** across all consumers: drei (including `@react-spring/three`, `camera-controls`, `maath@0.6.0`, `meshline`, `three-mesh-bvh`, `three-stdlib`, `troika-three-text`), fiber, direct `maath@0.7.0`, and app. No conflicting Three versions.
- `react@18.2.0` similarly deduped across fiber (`react-reconciler@0.27.0`, `its-fine`, `react-use-measure`), drei (`@react-spring/*`, `@use-gesture/react`, `zustand@3.7.2`, `suspend-react`), framer-motion, router, icons, typewriter, tilt, vertical-timeline.
- **Duplicate:** `maath`: direct `0.7.0` + nested `node_modules/@react-three/drei/node_modules/maath@0.6.0` — two copies of the same math utility.
- `react-router-dom@6.14.2` pulls `react-router@6.14.2` and `@remix-run/router` (flagged high severity in audit, Q47).
- `react-vertical-timeline-component@3.6.0` pulls `react-intersection-observer@8.34.0`.
- No peer-dependency warnings appeared during `npm install` or `npm ls`; `@types/react`/`@types/react-dom` in a JS-only project are redundant.

**Verification status:** Verified.

---

### 23. Outdated / deprecated / unmaintained

`npm outdated` (read-only, registry reachable) results — Current → Wanted → Latest:

| Package | Current | Wanted | Latest |
|---|---|---|---|
| `@emailjs/browser` | 3.11.0 | 3.12.1 | 5.0.3 |
| `@react-three/drei` | 9.80.0 | 9.122.0 | 10.7.9 |
| `@react-three/fiber` | 8.13.6 | 8.18.0 | 9.8.2 |
| `@types/react` | 18.2.17 | 18.3.32 | 19.3.3 |
| `@types/react-dom` | 18.2.7 | 18.3.7 | 19.3.0 |
| `@vitejs/plugin-react` | 4.0.3 | 4.7.0 | 6.3.1 |
| `autoprefixer` | 10.4.14 | 10.7.1 | 10.7.1 |
| `eslint` | 8.46.0 | 8.57.1 | 10.17.0 |
| `eslint-plugin-react` | 7.33.0 | 7.37.5 | 7.37.5 |
| `eslint-plugin-react-hooks` | 4.6.0 | 4.6.2 | 7.1.1 |
| `eslint-plugin-react-refresh` | 0.4.3 | 0.4.26 | 0.5.8 |
| `framer-motion` | 10.15.0 | 10.18.0 | 15.0.2 |
| `gh-pages` | 5.0.0 | 5.0.0 | 6.3.0 |
| `maath` | 0.7.0 | 0.7.0 | 0.10.8 |
| `postcss` | 8.4.27 | 8.5.35 | 8.5.35 |
| `react` / `react-dom` | 18.2.0 | 18.3.1 | 19.3.1 |
| `react-icons` | 4.10.1 | 4.12.0 | 5.7.0 |
| `react-router-dom` | 6.14.2 | 6.30.6 | 7.18.7 |
| `react-vertical-timeline-component` | 3.6.0 | 3.6.0 | 4.0.0 |
| `tailwindcss` | 3.3.3 | 3.4.19 | 4.3.5 |
| `three` | 0.155.0 | 0.155.0 | 0.187.0 |
| `vite` | 4.4.7 | 4.5.14 | 8.4.2 |

**Locally verified:** every direct dependency except `gh-pages`, `maath`, `react-vertical-timeline-component` and `three` is behind its "Wanted" (semver-compatible) version. **Requires external verification:** maintenance status/deprecation of each package (not queried). **Known from build output:** `caniuse-lite` data is outdated. **Verification status:** Verified for versions; Unknown for maintenance/deprecation.

---

### 24. Essential vs replaceable

**Essential:** React/ReactDOM, Vite + plugin-react, Tailwind + PostCSS, Three/fiber/drei for the 3D scenes, Framer Motion (or CSS/Web Animations alternative), EmailJS (only if no backend), `react-simple-typewriter`, `react-vertical-timeline-component`.

**Replaceable by native/CSS/smaller alternatives:** `react-router-dom` (unnecessary — Q14); `react-tilt` (a few lines of pointer-event CSS transform); `react-icons` here only for 5 brand icons (inline SVG already used in CodingProfiles — could drop the dependency); `@types/*` (unused in JS); `maath` (one `random.inSphere` call — could be seeded inline); `gh-pages` (could use `git push` / GitHub Actions); large parts of Framer Motion (`whileInView` could use `IntersectionObserver` + CSS transitions). **Verification status:** Verified assessment, not benchmarked.

---

### 25. Vite build pipeline

Measured `npm run build`: Vite 4.4.7, 1548 modules transformed, 18.73 s reported (20.43 s measured wall-clock), output `dist/`. Flow: `index.html` as input → module graph from `/src/main.jsx` → `@vitejs/plugin-react` transforms JSX via Babel (atoms: automatic JSX runtime, Fast Refresh in dev) → PostCSS runs Tailwind JIT (`content` scan of `src/**/*.{js,jsx}`) + Autoprefixer → CSS extracted to `assets/index-*.css` → small static assets emitted to `assets/<name>-<hash>` → public/ copied verbatim → Rollup tree-shakes, minifies (esbuild), computes gzip sizes, applies `manualChunks` → hashed files + rewritten `index.html`.

Warnings: (a) chunk >500 kB; (b) `caniuse-lite` outdated; (c) `eval()` in `@chevrotain/utils/lib/src/to-fast-properties.js:24:4` and `@mediapipe/tasks-vision/vision_bundle.mjs:1:25466,26534` (transitive, via drei/three-stdlib) — flags security/minification risk. No sourcemaps produced (default false). **Verification status:** Verified.

---

### 26. manualChunks contents

`vite.config.js:10–16` defines three manual chunks; measured emitted JS:

| Chunk | Declared members | Raw | Gzip | Brotli (computed) |
|---|---|---:|---:|---:|
| `index-e35aece5.js` | app code (implicit entry) | 74,938 B | 25,923 B | 21,773 B |
| `vendor-7b49dea0.js` | react, react-dom, react-router-dom (+ router internals) | 152,624 B | 49,503 B | 43,140 B |
| `three-974bdb8c.js` | three, @react-three/fiber, @react-three/drei (+ drei transitive: three-stdlib, troika, mediapipe, chevrotain, @react-spring, zustand…) | 879,010 B | 240,871 B | 197,121 B |
| `motion-a024de37.js` | framer-motion | 96,465 B | 32,590 B | 29,247 B |

All four are referenced from the entry and therefore loaded in parallel at startup (measured starts ≈66 ms). The Three chunk is the single largest JS asset and exceeds Vite's 500 kB warning threshold. **Verification status:** Verified.

---

### 27. Lockfile consistency

`package-lock.json` is `lockfileVersion: 3`, `name: 3d_portfolio`, version `0.0.0`, `requires: true`, and its root `dependencies`/`devDependencies` mirror `package.json` declarations. `npm install` completed reproducibly ("added 410 packages"), `npm ls --depth=0` reports no missing/invalid entries, and `npm outdated` shows Wanted versions within declared ranges (e.g. `vite ^4.4.5` → installed 4.4.7, wanted 4.5.14) — consistent. Integrity hashes are present in the lockfile (standard npm v3 format). **Risk:** caret ranges mean a fresh `npm install` from scratch can resolve newer compatible versions than the lockfile if the lockfile is deleted; the repository does commit it, so reproducibility is currently good. **Verification status:** Verified (no full clean-install diff performed).

---

### 28. Build and lint checks (unfixed)

- `npm run build` — **success**, 20.43 s wall-clock / 18.73 s reported; 1548 modules; warnings as in Q25/Q26; output `dist/` 22.23 MB / 104 files.
- `npm run lint` — **failure**, 7.54 s; **136 problems: 109 errors, 27 warnings**; exit code non-zero (script uses `--max-warnings 0` anyway). Error classes: `react/prop-types` (majority — every card component), `react/no-unknown-property` (R3F props like `intensity`, `position`, `shadow-mapSize`, `object`, `args`, `flatShading` — ESLint's React DOM rules do not know Three Fiber), `no-unused-vars` (8 sites), `no-undef` (`module` in `tailwind.config.js`), `react/no-unescaped-entities` (Hero `'` line 18, Feedbacks `"` line 15). Warnings: `react-refresh/only-export-components` at every section export and "anonymous components" warnings.

**Note:** a lint gate would fail today; many R3F errors are false positives from using DOM-oriented rules on Three Fiber JSX. **Verification status:** Verified.

---

### 29. Production bundle size breakdown

Measured from `dist/` with Node `zlib` (gzip/Brotli at default quality), plus Vite's own gzip report:

| Resource | Raw | Gzip | Brotli |
|---|---:|---:|---:|
| `index.html` | 4,357 B (reported 4.36 kB) | 1,530 B | — (not computed) |
| `index-*.css` | 33,055 B | 7,138 B | 6,223 B |
| `index-*.js` | 74,938 B | 25,923 B | 21,773 B |
| `motion-*.js` | 96,465 B | 32,590 B | 29,247 B |
| `vendor-*.js` | 152,624 B | 49,503 B | 43,140 B |
| `three-*.js` | 879,010 B | 240,871 B | 197,121 B |
| **JS total** | **1,203,037 B (1.15 MiB)** | **348,887 B (341 kB)** | **291,281 B** |
| `herobg-*.png` | 930,529 B | 919,353 B | 916,394 B |
| `logo-*.svg` | 117,988 B | 49,762 B | 44,649 B |
| `EVOPTIMA.webp` | 335,432 B | 335,534 B | 335,437 B |
| `CRYPTO.webp` | 344,396 B | 344,516 B | 344,401 B |
| `SAFARI.webp` | 289,262 B | 289,370 B | 289,267 B |
| `SMARTFARM.webp` (unused) | 352,392 B | 352,520 B | 352,397 B |
| `ISRO.webp` | 302,216 B | 302,322 B | 300,645 B |
| Other certificate WebP (8) | ~374 kB total | ~370 kB | ~369 kB |
| Tech/service SVG + PNG (≈20) | ≈90 kB | ≈50 kB | ≈45 kB |
| 3D models + textures (copied from `public/`) | **≈17.97 MB** | not compressed by build (served as-is by preview) | — |
| **`dist/` total** | **22.23 MB / 104 files** | — | — |

**Verification status:** Verified (Brotli computed, not served). **Problem:** WebP files grow slightly under gzip/Brotli (already compressed); serving them with compression wastes CPU — should be excluded.

---

### 30. Largest bundle contributors

Determined by `vite build` chunk report + per-file `zlib` measurement (Q29) + `npm ls three` dependency tracing:

1. **Three.js stack** — 879,010 B raw / 240,871 B gzip (73 % of JS bytes); includes `three`, fiber, drei and transitive `three-stdlib`, `@react-spring/three`, `troika-three-text`, `camera-controls`, `meshline`, `three-mesh-bvh`, `zustand`, and the `@mediapipe/tasks-vision` bundle (source of `eval()` warnings).
2. **vendor** — 152,624 B, dominated by React + ReactDOM + React Router (the latter unnecessary, Q14).
3. **framer-motion** — 96,465 B.
4. **App code** — 74,938 B.
5. **Static assets** — 15–18 MB of GLTF/BIN/textures fetched at runtime by the 3D scenes (Q32/Q33) and 930 kB hero PNG + 352 kB unused WebP.

**Method limitations:** gzip/Brotli computed at default Node zlib settings, not the exact CDN settings; no source-map-based module attribution inside the Three chunk; transfer measurements reflect localhost (no WAN/HTTP2/compression variability). **Verification status:** Verified with stated limitations.

---

## Section D — Loading performance and network baseline

### 31. Page-loading sequence

Measured on production preview, desktop 1280-ish viewport, first navigation:

1. `GET /` → TTFB 49 ms, `responseEnd` 55 ms; HTML 4.36 kB gzip 1.53 kB.
2. Parser sees Google Fonts stylesheet link → request starts 65 ms, completes ~421 ms (356 ms duration); six WOFF2 files follow; `preconnect` hints are present.
3. Module scripts start at 66 ms: `index` (25.9 kB wire), `vendor` (49.8 kB), `three` (241 kB), `motion` (32.9 kB), CSS (7.4 kB) — all parallel.
4. JS executes, React mounts (647 DOM nodes), sections render.
5. First paint and FCP at **1216 ms**; LCP at **1216 ms** (a `DIV`, 70,206 px²).
6. CSS background `herobg.png` requested at 539 ms (930,829 B transfer — largest single CSS asset).
7. Images start at ~560 ms: logo SVG (49,762 B), menu, company SVGs, certificate WebP (ISRO 302 kB, SMARTBRIDGE 54 kB, EDUNET 40 kB), GitHub PNG.
8. Service card PNGs at ~831 ms; GLTF scene at 1618 ms (1.79 MB) followed by `scene.bin` 4.28 MB at 1735 ms and 51 textures from ~1787 ms (`Material_baseColor.jpeg` 2.93 MB, `Material.074_25_baseColor.jpeg` 1.73 MB, etc.).
9. `load` event fires at 463 ms (before the 3D resources finish) because GLTF loads are `fetch` calls inside React effects/Suspense, not parser-blocking.
10. Total measured transfer **20,755,137 B (≈19.8 MiB)** across 90 resources; decoded 21,713,485 B. By initiator: `fetch` 18,844,963 B, `css` 930,829 B, `img` 616,752 B, `other` 327,967 B, `script` 26,223 B, `link` 8,403 B.

**Verification status:** Verified (single local measurement; no repeats averaged).

---

### 32. Initial request inventory

Representative entries from `performance.getEntriesByType('resource')` (start ms, duration ms, transfer B):

| Resource | Type | Start | Dur | Transfer |
|---|---|---:|---:|---:|
| fonts.googleapis.com/css2?family=Poppins… | link | 65 | 356 | 965 B (66 B headers) |
| `index-e35aece5.js` | script | 66 | 55 | 26,223 B |
| `vendor-7b49dea0.js` | other | 66 | 72 | 49,803 B |
| `three-974bdb8c.js` | other | 66 | 103 | 241,171 B |
| `index-b14c9c76.css` | link | 66 | 50 | 7,438 B |
| `motion-a024de37.js` | other | 66 | 69 | 32,890 B |
| `herobg-ecbfddc8.png` | css | 539 | 49 | 930,829 B |
| `logo-cc510d31.svg` | img | 560 | 61 | 50,062 B |
| `ISRO-3da122ae.webp` | img | 561 | 96 | 302,516 B |
| `github-3b4e1609.png` | img | 562 | 82 | 11,367 B |
| service card PNG ×4 | img | 831–832 | 19 | 22–59 kB each |
| `logo.svg` (public) | other | 958 | 23 | 4,103 B |
| desktop `scene.gltf` | fetch | 1618 | 53 | 1,787,371 B |
| desktop `scene.bin` | fetch | 1735 | 261 | 4,282,340 B |
| 51 desktop textures | fetch | 1787–≈2300 | 5–511 | 9.29 MB total |
| `googlec…html` | other | — | — | small |

External requests (network log, `all: true`): only `fonts.googleapis.com` CSS and six `fonts.gstatic.com` WOFF2 files, requested once per navigation. No analytics, no CDN, no EmailJS traffic until submit. **Verification status:** Verified.

---

### 33. Initial transferred data / cached repeat

- **First visit (desktop, measured):** 20,755,137 B transferred (~19.8 MiB), 21,713,485 B decoded. Dominated by 18,844,963 B of `fetch` (GLTF/BIN/textures).
- **Repeat visit (mobile viewport, measured after two prior navigations):** only **9,900 B** transferred across 34 resources (`fetch` 1,200 B) — browser served nearly everything from memory/disk cache (Resource Timing reports `transferSize: 0` for cached resources). FCP 392 ms, TTFB 6 ms.
- **Estimated real-world implication:** on a cold cache over a 10 Mbps connection, ~19.8 MiB ≈ 16 s of transfer alone; on 4G with high latency the 51+ sequential-ish texture fetches and 16 WebGL contexts dominate. **This is an estimate, not a measurement.** No cache-control `immutable` headers on hashed assets from the preview server (`cache-control: no-cache`), so even hashed assets revalidate.

**Verification status:** First/repeat measured; WAN estimate clearly labelled.

---

### 34. Render-blocking / user-visible delays

- **Google Fonts CSS** is a render-blocking stylesheet from a third-party origin (start 65 ms, 356 ms duration) — FCP cannot occur before it (or its timeout) resolves; six WOFF2 files follow. `display=swap` avoids invisible text but can cause FOUT/CLS (measured CLS 0.007).
- **`index.css`** (7.4 kB wire) is render-blocking; `hero-pattern` background image (930 kB PNG) is requested only after CSS parses, at 539 ms, and is likely the LCP candidate along with the hero `DIV` (LCP 1216 ms).
- **JavaScript** (4 chunks, 341 kB gzip total) is module/deferred; it delays hydration/interactivity but not first paint as much as CSS/fonts.
- **3D:** GLTF/BIN/textures are **not** render-blocking (fetched via `useGLTF` after mount) but consume ~19 MB of bandwidth and 16 WebGL contexts, delaying full interactivity and risking main-thread/GC stalls; `CanvasLoader` shows progress in-canvas.
- **Images below the fold** (certificate WebP, project WebP) load eagerly with `loading="lazy"` on card images (Works/Certificates/Feedbacks) — but the browser still measured ISRO 302 kB and SMARTBRIDGE 54 kB at 561 ms, i.e. `lazy` did not prevent near-viewport fetches (they are far below fold on a tall page; Chrome's lazy threshold is generous).

**Verification status:** Verified/Partially Verified (exact LCP element attribution is `DIV`, not the image).

---

### 35. Eager vs lazy loading

- **Eager:** all four JS chunks, CSS, fonts, hero PNG, logo/menu/company SVGs, first certificate WebP, all 13 ball canvases (desktop), computer canvas, stars canvas, Earth canvas, GLTF/BIN/51 textures.
- **Lazy:** `loading="lazy"` on card `<img>` in `Works.jsx:31`, `Certificates.jsx:28`, `Feedbacks.jsx:31`, and `About.jsx:208`. `Suspense` defers only the *render* of 3D geometry until textures load — it does not defer the network requests or canvas creation.
- **No** `React.lazy`, dynamic `import()`, `IntersectionObserver`-gated mounting for sections, or `fetchpriority` hints. Below-the-fold 3D (Stars, Earth) and skill balls begin loading at first paint.

**Verification status:** Verified. **Opportunity:** lazy-mount canvases via IntersectionObserver and defer `three` chunk via dynamic import.

---

### 36. Measured performance metrics

Production preview, desktop viewport, **first navigation** (unthrottled, localhost):

| Metric | Value | Status |
|---|---:|---|
| TTFB | 49 ms | Verified |
| `responseEnd` | 55 ms | Verified |
| DOMContentLoaded | 456 ms | Verified |
| `load` | 463 ms | Verified |
| FCP | 1,216 ms | Verified |
| LCP | 1,216 ms (DIV, 70,206 px²) | Verified |
| CLS | 0.00706 (0.007054 + 0.000006, latest at 2857 ms) | Verified (buffered observer; may undercount later shifts) |
| TBT | Not available — Lighthouse/CDP long-task aggregation not run | Unknown |
| Speed Index | Not available — requires Lighthouse/filmstrip | Unknown |
| INP | Not measured — no real user interactions recorded | Unknown |
| WebGL contexts | 16 (desktop) | Verified |

Console on first load: **1 error** — `THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.` (from `three-*.js:5`); **6 warnings** — two `WebGL: INVALID_VALUE: texSubImage2D: bad image data`, two `GL_INVALID_OPERATION: glTexImage2DRobustANGLE: Texture is immutable`, two "Deprecated API for given entry type" (from our PerformanceObserver probes). **Verification status:** as marked.

---

### 37. Desktop vs mobile

| | Desktop (≈1280×?) | Mobile (390×844, DPR 1) |
|---|---|---|
| TTFB | 49 ms | 6 ms (repeat visit/cached) |
| FCP | 1,216 ms | 392 ms |
| LCP | 1,216 ms | 392 ms (DIV, 18,407 px²) |
| CLS | 0.00706 | none recorded |
| Resources | 90 | 34 |
| Transfer | 20.75 MB | 9.9 kB (cached) |
| WebGL canvases | **16** | **8** |
| Canvas sizes | computer 1115×809; 13 balls 140×140; stars 1275×2363; earth 1115×687 | 6 balls 112×112; stars 375×1657; earth 327×350 |
| DOM nodes / images | 647 / 25 | 630 / 32 |

**Methodology:** `browser_resize({width:390,height:844})` + full reload; no device-scale/emulation of CPU or network in this comparison (DPR 1). The mobile improvement in FCP is largely a **cache artifact**, not an apples-to-apples device comparison — explicitly noted. Real structural differences: `ComputersCanvas` returns `null` (15 MB desktop model/textures avoided) and 7 ball canvases replaced by `<img>`; Earth and Stars remain. **Verification status:** Verified measurements, limited comparability.

---

### 38. Throttled network and CPU

Using CDP via Playwright: `Network.emulateNetworkConditions` latency 150 ms, download 160 kB/s, upload 75 kB/s; `Emulation.setCPUThrottlingRate({rate:4})`; full reload; observer registered after navigation; 9 s settle; throttling reset afterward.

**Measured:** TTFB 154 ms, FCP 988 ms, LCP 988 ms, `load` 614 ms, resource transfer 1,258,054 B. Console: 1 error, 1 warning.

**Interpretation/limitations:** (a) resources were warm in cache (only ~1.26 MB transferred vs 20.75 MB cold), so this is a **warm-cache throttled** run, not a cold 3G measurement; (b) observer registered after `load`, so LCP may miss earlier candidates; (c) `load` < FCP is possible under 4× CPU throttling because paint is delayed after DOM load. **Conclusion:** even warm, CPU throttling pushes FCP near 1 s; a cold run would be dominated by ~19 MB of 3D transfers. **Verification status:** Verified measurement with explicit caveats; no cold-throttle benchmark fabricated.

---

### 39. External network requests

Verified from the network log: **Google Fonts only** — `https://fonts.googleapis.com/css2?family=Poppins:wght@100;200;300;400;500;600;700;800;900&display=swap` (200, gzip, `cache-control: private, max-age=86400, stale-while-revalidate=604800`, HSTS, `x-content-type-options: nosniff`, preconnect link to fonts.gstatic.com) and six `https://fonts.gstatic.com/s/poppins/v24/*.woff2` files (200). No analytics, no tag managers, no CDN, no favicon service, no EmailJS calls (form not submitted), no external image hosts at runtime (testimonial `randomuser.me` images are in unused `Feedbacks.jsx`/`testimonials`). **Verification status:** Verified.

---

### 40. Caching / compression / preload strategies

**Present:** `preconnect` to Google Fonts origins; `display=swap`; hashed asset filenames; gzip on the preview server (`content-encoding: gzip`); `etag`; `access-control-allow-origin: *`; `loading="lazy"` on several images; `frameloop="demand"` and `dpr=[1,1.5]` on canvases; `maath` positions memoized with `useMemo`.

**Missing / ineffective:** no `cache-control: immutable, max-age=31536000` for hashed assets (preview sends `no-cache`); no Brotli; no `preload`/`fetchpriority="high"` for hero background or LCP element; no `prefetch` for below-fold sections; no service worker; no font self-hosting (third-party RTT on critical path); no image `srcset`/AVIF; `loading="lazy"` still permits near-viewport downloads of ~300–350 kB WebPs; no SRI on external CSS. **Verification status:** Verified.

---

## Section E — 3D graphics and animation architecture

### 41. Three.js / R3F architecture

- **ComputersCanvas** (`canvas/Computers.jsx`): `useGLTF("./desktop_pc/scene.gltf")`, `<mesh>` with `hemisphereLight(0.35, ground #1a1a2e)`, `ambientLight(0.2)`, `pointLight(1.5,[0,-1,0])`, `spotLight([-20,50,10], angle .12, penumbra 1, intensity 1.5, castShadow, shadow-mapSize 1024)`, `<primitive object={computer.scene} scale={isMobile?0.5:0.7} position={isMobile?[0,-3,-2.2]:[0,-3.25,-1.5]} rotation={[-0.01,-0.2,-0.1]}/>`; `OrbitControls` with zoom disabled and polar angle locked to π/2. Returns `null` on mobile.
- **EarthCanvas** (`canvas/Earth.jsx`): `useGLTF("./planet/scene.gltf")`, primitive scale 2.5, `OrbitControls autoRotate`, zoom off, polar lock.
- **BallCanvas** (`canvas/Ball.jsx`): `useTexture([props.imgUrl])`, `<Float speed=1.75 rotationIntensity=1 floatIntensity=2>` with ambient/directional light, `icosahedronGeometry args={[1,1]}`, `meshStandardMaterial color #fff8eb polygonOffset polygonOffsetFactor -5 flatShading`, `<Decal position={[0,0,1]} rotation={[2π,0,6.25]} flatShading map={decal}/>`.
- **StarsCanvas** (`canvas/Stars.jsx`): 5,000 floats via `random.inSphere(new Float32Array(5000), {radius:1.2})`, group rotated π/4, `<Points stride=3 frustumCulled>` with `PointMaterial color #f271c8 size 0.002 depthWrite=false sizeAttenuation`, `useFrame` rotating `-delta/10` on X and `-delta/15` on Y; absolutely positioned full-width/height behind Contact+Footer with `pointerEvents:'none'`.
- **Loader** uses drei `Html` overlay with `useProgress()`.

**Verification status:** Verified.

---

### 42. WebGL contexts

**Measured:** desktop **16** canvases/contexts — 1 computer (drawing buffer 1115×809, CSS 893×647), 13 skill balls (140×140, CSS 112×112), 1 stars (1275×2363, CSS 1021×1891), 1 Earth (1115×687, CSS 893×550). Mobile **8** — 6 balls (112×112), stars (375×1657), Earth (327×350); computer absent.

All 16 were already present at the 4-second measurement mark. Chrome's per-page WebGL context limit is 16; this is **exactly at the limit**, so one more context would cause the oldest to be lost. The `webglcontextlost` handlers only call `e.preventDefault()` — no restoration/recovery (`webglcontextrestored` not handled), so a lost context leaves a blank canvas. **Verification status:** Verified counts; context-limit implication is well-established browser behavior (external knowledge, not locally stressed).

---

### 43. 3D model / texture inventory

| Model | glTF | BIN | Meshes / primitives | Materials | Texture refs / images | Triangles | Vertices | Nodes | Generator |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|
| `public/desktop_pc` | 1,787,071 B | 4,282,040 B | 685 / 685 | 86 | 54 / 51 | 86,272 | 88,539 | 1,514 | Sketchfab 12.82.3 |
| `public/planet` | 10,226 B | 1,649,176 B | 2 / 2 | 2 | 2 / 2 | 47,352 | 33,091 | 7 | Sketchfab 14.10.0 |

Textures: 51 files / 9.29 MB desktop (largest `Material_baseColor.jpeg` 2,927,179 B at **3840×2160**, `Material.074_25_baseColor.jpeg` 1,732,397 B at 2048×2048, `Material_metallicRoughness.png` 654,920 B at 1024×1024, `Material.074_baseColor.png` 562,994 B at 1024×1024, plus 5 emissive maps); 2 files / 1.29 MB planet (`Clouds_baseColor.png`, `Planet_baseColor.png`). Total `public/` 17.97 MB. All are PNG/JPEG (no KTX2/Basis/Draco compression); licenses present as `license.txt`. **Verification status:** Verified (glTF JSON parsed, PNG/JPEG headers read, triangle counts from indexed accessors).

---

### 44. Canvas rendering configuration

| Canvas | frameloop | dpr | gl options | Camera | Controls | Lighting | Motion |
|---|---|---|---|---|---|---|---|
| Computers | `demand` | [1,1.5] | preserveDrawingBuffer, low-power, antialias:false | pos [20,3,5], fov 25 | OrbitControls, no zoom, polar π/2 | hemisphere+ambient+point+spot (shadow 1024) | static model |
| Earth | `demand` | [1,1.5] | same + alpha? (no alpha set) | fov 45, near .1, far 200, pos [-4,3,6] | autoRotate, no zoom, polar π/2 | none (model materials) | autoRotate (continuous) |
| Ball | `demand` | default | preserveDrawingBuffer only | default | OrbitControls, no zoom | ambient .25 + directional [0,0,.05] | `Float` (continuous) |
| Stars | default (`always`) | [1,1.5] | alpha:true, low-power, antialias:false, transparent style, pointerEvents:none | pos [0,0,1] | none | none | `useFrame` rotation (continuous) |

All four attach a `webglcontextlost` handler with `preventDefault()`. `Suspense` fallbacks: `CanvasLoader` for three canvases, `null` for Stars; `Preload all` in all. **Verification status:** Verified.

---

### 45. Animation interaction / simultaneous workload

- **Framer Motion:** section-level `whileInView` via `SectionWrapper`, `fadeIn`/`textVariant`/`zoomIn`/`slideIn`/`staggerContainer` helpers, project/certificate stagger, EducationCard spring/slide animations, Hero scroll-dot loop.
- **react-tilt:** pointer-driven 3D tilt on 4 service cards, experience header, 3 project cards, 8 certificate cards.
- **Typewriter:** continuous typing/deleting in Hero (90/50 ms, 1.5 s hold).
- **CSS infinite keyframes:** `edu-node-breathe` 3 s, `edu-holographic` 6 s, `edu-border-pulse` 3 s, `edu-badge-shine` 3 s, `edu-float` 3 s, `edu-shimmer` 3 s, `snake-travel` 4 s, `timeline-border-shift` 3 s, `border-spin` 3 s, `mulShdSpin` 1.1 s, `animate-spin-slow` 3 s (Contact + 4 CodingProfile cards) — all run **continuously regardless of visibility**.
- **Three.js:** `Stars.useFrame` (continuous rotation, default frameloop), Earth `autoRotate` (continuous despite `demand` — autoRotate triggers invalidation), 13 `Float` balls (continuous), plus `OrbitControls` damping.
- **Conflicts:** desktop simultaneously sustains 16 WebGL contexts with at least 15 continuously animating scenes/objects plus ~11 CSS infinite animations plus Framer Motion scroll observers. With `dpr=[1,1.5]` the Stars canvas is 1275×2363 px ≈ 3 M pixels redrawn continuously. This is a substantial GPU/compositor load and a plausible source of the observed `computeBoundingSphere` error and WebGL texture warnings. **Verification status:** Verified structurally; performance conflict is an evidence-based assessment, not a profiled claim.

---

### 46. Mobile-specific optimizations

- Detection: `window.matchMedia("(max-width: 768px)")` in `Tech.jsx:11–17` and `canvas/Computers.jsx:38–57`, both with `addEventListener("change")` cleanup.
- `Tech`: first 6 technologies render `BallCanvas`; remaining 7 render plain `<img>` (verified: 6 ball canvases on mobile).
- `Computers`: returns `null` on mobile (verified: no computer canvas, avoids ~15 MB of model/texture fetches).
- **Not optimized:** Earth and Stars still render (Stars canvas 375×1657 px), 6 simultaneous WebGL contexts remain, CSS animations remain active, all 32 images still load, no reduced-motion (`prefers-reduced-motion`) handling, no WebGL-support detection/fallback, no low-end-device heuristic beyond width, context-loss has no recovery. **Verification status:** Verified.

---

## Section F — Security and production baseline

### 47. Dependency vulnerability status

`npm audit --json` (read-only): **42 vulnerabilities** — 2 critical, 22 high, 17 moderate, 1 low, 0 info.

**Direct vulnerable packages:** `@react-three/drei` (high, ≤9.96.2, fix available), `react-router-dom` (high, 6.0.0-alpha–6.30.2, fix available), `postcss` (high, ≤8.5.22, fix available), `vite` (high, ≤6.4.3, fix available), `eslint` (moderate, 5.14–9.0.0-rc, fix is semver-major → 10.17.0), `gh-pages` (moderate, 0.11–6.1.1, fix is semver-major → 6.3.0).

**Critical:** `@babel/traverse` (<7.23.2) and `cross-spawn` (7.0.0–7.1.0) — transitive, dev/build-time only. **High (selected):** `@chevrotain/*`, `browserslist`, `brace-expansion`, `braces`, `flatted`, `glob`, `js-yaml`, `lodash`, `lodash.pick`, `micromatch`, `minimatch`, `nanoid`, `picomatch`, `react-router`, `rollup`, `source-map-js`, `three-stdlib`, `@remix-run/router`. **Moderate (selected):** `@babel/helpers`, `@babel/runtime`, `ajv`, `esbuild`, `fflate`, `file-entry-cache`, `flat-cache`, `lodash.omit`, `postcss-selector-parser`, `rimraf`, `sucrase`, `yaml`.

**Production relevance:** build/dev-only packages (eslint, vite, gh-pages, Babel) do not ship to the browser; `postcss`, `three`, and `react-router` are build-time or shipped code. `three-stdlib` and `@remix-run/router` are in shipped chunks. No fixes applied. **Verification status:** Verified by `npm audit`; production exploitability Unknown (no CVE-specific analysis).

---

### 48. Security / privacy attack surface

- **Contact form:** `Contact.jsx:29–62` validates only `trim()` non-empty; no length limits, no rate limiting, no CAPTCHA, no sanitization. React escapes rendered output, but values are interpolated into an EmailJS template (`from_name`, `message`) — template-injection/header-injection depends on the remote template configuration (not verifiable locally).
- **Hardcoded third-party config:** service/template IDs, public key (line 13–15), and recipient `b***@gmail.com` (line 44) are in source and inbuilt JS. The EmailJS public key is designed to be public; service/template IDs are not secrets per se, but the commented-out `import.meta.env` lines (9–11) show the intended safer pattern was abandoned (commit history: five "hardcode emailjs fix" commits). **Redacted in this report.**
- **External links:** `Navbar` Resume and `CodingProfiles` cards use `rel="noopener noreferrer"` (good). `Works.jsx:35,39` and `Certificates.jsx:33` use `window.open(url, "_blank")` **without** a `noopener` feature string — modern Chrome implies noopener for `_blank` in `window.open`, but this is browser-dependent; `credential_link` values are project-owned.
- **Client-side data:** no `localStorage`, `sessionStorage`, `document.cookie`, `fetch` to first-party APIs, or analytics (grep verified). No personal data beyond the portfolio content itself.
- **Exposed config:** `public/googlec99cac2a095c58d9.html` verification token (redacted), `index.html` Google verification meta and JSON-LD with personal details — intentional public SEO data.
- **Headers:** no CSP, no `X-Frame-Options`, no `Referrer-Policy` in the repository (production headers unknown; Q49). `index.html` loads Google Fonts CSS without SRI. No source maps shipped (default).
- **Third-party code:** `eval()` in `@chevrotain/utils` and `@mediapipe/tasks-vision` bundled into the `three` chunk (build warning) — increases risk surface and defeats strict CSP if one were added.
- **Supply chain:** 42 vulnerable transitive/dev packages (Q47); caret ranges permit drift.

**Verification status:** Verified for source/config; remote EmailJS template security Unknown.

---

### 49. Deployment architecture

- `package.json:7` `deploy` = `vite build && gh-pages -b main -d dist --repo=https://github.com/hariom710/harry-portfolio.git`.
- `vite.config.js:7` `base: ''` → relative asset URLs, appropriate for `https://hariom710.github.io/<repo>/`.
- Git `origin` is `https://github.com/hariom710/hariombalang.git` — **different repository name** from the deploy target; README badges also reference `harry-portfolio`. This is a real inconsistency: a deploy pushes to a different repo than the one cloned.
- `dist/` contains no `CNAME`, no `.nojekyll`, no `404.html`, no `_redirects`. GitHub Pages Jekyll processing is disabled by default for modern Pages but a `.nojekyll` file is conventional; no SPA fallback exists (harmless because only hash anchors are used).
- HTTPS: GitHub Pages supplies it; no local TLS config. Security headers, caching, and HTTP/2 behavior on the live site were **not** verified — no outbound request to a production URL was made in this investigation. Preview server headers measured: `cache-control: no-cache`, gzip, etag, `access-control-allow-origin: *`, keep-alive 5 s.
- Branch strategy: deploy target is `main`; local worktree is detached HEAD at `7f3a0c9`, so a deploy from this checkout would build that commit's code but push the resulting tree to `main` of another repo.

**Verification status:** Partially Verified (local config Verified; live production Unknown).

---

### 50. Comprehensive technical health assessment (prioritized)

**Overall:** A functional, visually rich portfolio that builds successfully but carries heavy performance debt, a failing lint gate, 42 dependency advisories, an at-limit WebGL context topology, and a confirmed runtime Three.js error. No P0 (site-wide outage / data loss) was confirmed locally; the highest issues are P1.

**P1 — High**
1. **16 WebGL contexts on desktop (measured), exactly at Chrome's per-page limit; no context-restore handling** (`canvas/*.jsx` `webglcontextlost` handlers only `preventDefault()`). One additional context or driver pressure can blank scenes. Q42/Q44.
2. **Runtime error:** `THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN` on load, plus WebGL `texSubImage2D`/`Texture is immutable` warnings (Q36). Likely tied to Stars positions (`Float32Array(5000)` with `stride=3`) or GLTF/texture data; source not definitively isolated.
3. **~19.8 MiB first-load transfer, 18.8 MiB of it 3D model/texture fetches**, all eager (Q32/Q33). Dominates real-world latency; no lazy mounting, no compression formats (KTX2/Draco), no priority hints.
4. **42 npm advisories incl. 2 critical / 22 high**, with direct vulnerabilities in `vite`, `postcss`, `react-router-dom`, `@react-three/drei`, `eslint`, `gh-pages` (Q47).
5. **`npm run lint` fails: 109 errors / 27 warnings** — CI gate would break; includes a genuine `react/no-unknown-property` bug in `About.jsx:203` (options on a div) (Q28/Q20).
6. **Hardcoded EmailJS config + recipient and abandoned env-var pattern**, with five "hardcode emailjs fix" commits (Q48; redacted).

**P2 — Medium**
7. `three` chunk 879 kB raw / 241 kB gzip, loaded in parallel at startup (Q26/Q30).
8. Unoptimized 930 kB hero PNG, 118 kB logo SVG, and 352 kB unused `SMARTFARM.webp` shipped (Q29/Q20).
9. Anchor mismatch `"works"` vs nav `"work"`; incomplete nav coverage; active state not scroll-synced (Q15).
10. Duplicated maath versions (0.7.0 + 0.6.0) and unnecessary `react-router-dom`, `react-icons`, `@types/*` (Q22/Q24).
11. `SectionWrapper`'s `staggerContainer()` called with no args → no real parent stagger; anonymous HOC warnings (Q13).
12. No CSP/SRI; `window.open(..., "_blank")` without explicit `noopener` in Works/Certificates (Q48).
13. Deploy repo URL contradicts `origin` (Q49).
14. No `prefers-reduced-motion`, no WebGL capability detection, Stars canvas 1275×2363 px animating continuously (Q45/Q46).

**P3 — Low**
15. Dead files/data: `Feedbacks.jsx`, `testimonials`, `logo2.svg`, 11 unused tech icons, two unused company logos, commented code blocks, 8 unused imports (Q20).
16. Outdated `caniuse-lite`; `eval()` warnings in transitive deps (Q25).
17. `.nojekyll`/404 absent; detached HEAD; worktree `refs` garbage warning (Q2/Q49).

**Unknowns requiring deeper investigation:** live production headers/URL; exact origin of the NaN geometry error; real-user INP/TBT/Speed Index; cold-cache throttled LCP; EmailJS template configuration; exploitability of individual CVEs in this app's usage.

**Verification status:** Verified assessment built from Q1–Q49 evidence.

---

## Required report appendices

### Executive summary

The repository is a Vite 4 / React 18 single-page portfolio with a data-driven content layer (`constants/index.js`), a shared scroll-animation HOC, four React-Three-Fiber scenes, and a serverless EmailJS contact form. It builds in ~19 s to a 22.23 MB `dist/`, serves correctly under `vite preview`, and measures FCP/LCP ≈1.2 s on a warm local first visit with CLS 0.007. The dominant costs are 16 WebGL contexts and ~19.8 MiB of eager 3D downloads; the dominant correctness issues are a Three.js NaN runtime error, a failing 136-problem lint run, and 42 dependency advisories. Git is in a detached-HEAD clean worktree at `7f3a0c9`, with a deploy script that targets a different repository than `origin`. No source code was modified during this investigation.

### Repository architecture diagram

```
index.html ──> main.jsx ──> App.jsx (BrowserRouter)
                             │
   ┌─────────────────────────┼──────────────────────────┐
   │  constants/index.js (data)   styles.js / index.css   │
   └─────────────────────────┬──────────────────────────┘
     Navbar  Hero→ComputersCanvas  About  Experience  Tech→BallCanvas×13
     Works  Certificates  CodingProfiles  [StarsCanvas bg] Contact→EarthCanvas  Footer
                             │
   HOC: SectionWrapper (motion.section, whileInView, hash-span anchor)
   Utils: utils/motion.js variants
   3D: canvas/{Computers,Earth,Ball,Stars,Loader}.jsx  →  public/{desktop_pc,planet}/*.gltf,.bin,textures
   Build: vite.config.js (manualChunks vendor/three/motion) → dist/ (22.23 MB) → gh-pages → main
```

### Dependency inventory

24 direct dependencies (13 production + 12 dev entries; `npm ls --depth=0` shows 24 lines): all listed with exact installed versions in Q21; all behind "Wanted" versions except `gh-pages`, `maath`, `react-vertical-timeline-component`, `three` (Q23). Duplicate `maath` 0.7.0/0.6.0; `three@0.155.0` and `react@18.2.0` deduped everywhere (Q22).

### Production build and asset size tables

Build: 1548 modules, 18.73 s (Vite) / 20.43 s wall, 22.23 MB / 104 files, >500 kB chunk warning. Chunk/asset raw–gzip–Brotli table in Q29; largest contributors in Q30; 3D inventory in Q43.

### Available performance baseline measurements

Cold-ish desktop first visit: TTFB 49 ms, DCL 456 ms, load 463 ms, FCP 1216 ms, LCP 1216 ms (DIV, 70,206 px²), CLS 0.00706, 90 resources, 20,755,137 B transferred / 21,713,485 B decoded, 16 WebGL contexts, 647 DOM nodes. Cached mobile 390×844: TTFB 6 ms, FCP/LCP 392 ms, 34 resources, 9,900 B transferred, 8 contexts. Warm-cache 4× CPU + 150 ms/160 kB/s throttle: TTFB 154 ms, FCP/LCP 988 ms, 1,258,054 B transferred. TBT, Speed Index, INP unavailable.

### Confirmed security findings

- 42 npm advisories (2 critical, 22 high, 17 moderate, 1 low), several direct (Q47).
- Hardcoded EmailJS service/template/public key + recipient; env-var alternative commented out (redacted, Q48).
- `eval()` in bundled transitive `@chevrotain/utils` and `@mediapipe/tasks-vision` (Q25).
- No CSP/SRI; `window.open` without explicit `noopener` in two components (Q48).
- Contact form lacks length limits/rate limiting/sanitization beyond `trim()` (Q48).
- Deploy repo URL mismatch with `origin` (Q49).

### Prioritized technical issues

P1 items 1–6 and P2/P3 items 7–17 in Q50.

### Commands executed and results

`git status`, `git rev-parse`, `git log`, `git remote`, `git branch`, `git ls-file` (148), `git count-objects` (59.58 MiB pack); `node -v` (22.21.1), `npm -v` (11.11.0), PowerShell/Windows version; directory size sums; `npm ls --depth=0`, `npm ls three`, `npm ls react`, `npm outdated`, `npm audit --json` (42), `npm run build` (success, 20.43 s), `npm run lint` (fail, 136 problems); Node zlib gzip/Brotli measurement of all `dist/assets`; Node glTF parsing (triangles/vertices/materials/textures); image header dimension reads; grep for hooks/imports/unused symbols; Playwright navigate/evaluate/network/console/resize/CDP-throttle measurements; response-header inspection (gzip, no-cache, etag).

### Tools or tests that were unavailable

Lighthouse (TBT, Speed Index, performance score), real-device testing, cold-cache WAN throttling, source-map-based module attribution, production-site HTTP header fetch, runtime EmailJS submission test, automated accessibility audit (axe), CVE-specific exploitability analysis, Jest/Vitest unit tests (none configured).

### Remaining questions requiring deeper investigation

Exact source of the `computeBoundingSphere` NaN error; whether the 16-context count causes context loss on target devices; live production URL/headers/cache behavior; real-world cold-cache LCP under 4G; INP from field data; EmailJS template config and abuse potential; impact of upgrading React 18→19 / Vite 4→8 / R3F 8→9; whether `.nojekyll` is needed on the actual Pages setup.

### Initial and final Git working-tree status

**Initial:** `## HEAD (no branch)`, "nothing to commit, working tree clean"; HEAD `7f3a0c939a7c6fa2ce6ce96c0bd1582f42855e99`. **Final:** identical — `git status --porcelain` empty; only ignored paths `dist/`, `node_modules/`, `.playwright-mcp/` exist as generated artifacts.

### Confirmation

**No source code, dependency versions, configuration, or Git history was modified.** All diagnostics were read-only; generated artifacts are limited to `dist/`, `.playwright-mcp/`, and temporary logs under `C:\Users\Hp\AppData\Local\Temp\opencode\`. No commit, push, deploy, or publish was performed. Round 2 has not been started, and no fixes were implemented.