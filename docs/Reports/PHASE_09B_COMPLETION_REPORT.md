# PHASE 09B — Critical Resource Optimization, JavaScript Code Splitting and Hero Loading Prioritization

## 1. Phase completion status

PHASE 09B COMPLETE. One safe, evidence-supported change accepted (EmailJS deferred to submit-time). Two candidates rejected on measured evidence / CSP grounds. Full regression passing. No production deployment. Stop for owner review before Phase 09C.

## 2. Actual starting repository state

Working dir `D:\projets\hariombalang`, branch main, HEAD `286cf36d5ca517d38cdabf131cdaaa5c16b4a42d`, synchronized with origin/main. Unstaged `playwright.config.js` owner modification (SHA256 `01BCD2209CD4E15362D2CA38D927771287C7F0C4A9D39C5271A0667999238554`) protected, hash recorded, not staged. Three pre-existing untracked paths preserved. README.md (`f0432fe`) unchanged and protected.

## 3. Owner modification preservation

README animated template/content preserved from `f0432fe` (SHA256 `9E71563135356752576137D08E0C55AFB48CE5DF28FE886A8DF6555F31EFFCD2`). `playwright.config.js` modification recorded and untouched; no test configuration altered to obtain passes.

## 4. Benchmark methodology corrections (§8)

`tools/phase09b-measure.cjs` corrects the Phase 09A methodology:
- Warm cache: first load primes the SAME context, then measured reload runs with cache enabled (09A "warm" used a fresh context and was not truly warm).
- transferSize / encodedBodySize / decodedBodySize captured separately; HTTP 304 responses tracked and excluded from network transfer.
- Throttled capture window extended to 10 s; incomplete requests recorded separately.
- TBT computed as Σ max(0, longTaskDuration−50) within FCP..load window — NOT total long-task duration (09A reported total long-task duration).
- First WebGL context creation distinguished from first canvas/graphics LCP paint.
- External contact endpoint blocked; no real EmailJS calls.

Corrected baseline is `measure-baseline.json` (3 runs × 6 configs). Historical 09A numbers preserved, not overwritten.

## 5. Actual critical dependency graph

`main.jsx` → `App.jsx` statically imports Navbar, Hero, About, Experience, Tech, Works, Certificates, CodingProfiles, Contact, StarsCanvas, Footer; `MotionConfig`/`usePrefersReducedMotion` from framer-motion; BrowserRouter from react-router-dom. Hero → ComputersCanvas (R3F + drei + useGLTF `desktop_pc/scene.gltf`). Contact → EarthCanvas (R3F + useGLTF `planet/scene.gltf`) and EmailJS (static). StarsCanvas mounted directly in App. Result: all 5 chunks (`vendor`, `three`, `motion`, `index`, `rolldown-runtime`) are modulepreloaded in the built HTML and downloaded/evaluated immediately.

Classification:
- A/B/C (mount + Navbar + hero text + hero animation): React, vendor, motion, index, three (hero computer + Stars need graphics).
- D (initial visible graphics): three, R3F, drei, model loader.
- E (later sections): section components — but they share the same `index` chunk and Three.js, so splitting them cannot defer the heavy chunk.
- F (specific interaction only): EmailJS — used only on valid contact submit. **Deferred.**
- G (shared, cannot defer): React, three, framer-motion.

## 6–8. Candidates, decisions, implementation changes

See `Phase_09B_Evidence/candidate-decisions.md`. Accepted: Contact.jsx dynamic import of EmailJS. Rejected: hero preload (measured regression), font non-blocking onload (CSP), section code splitting (no benefit, waterfall/navigation risk).

Exact source change — `src/components/Contact.jsx`: removed `import emailjs from '@emailjs/browser'`; added inside `handleSubmit` after validation:
```
const { default: emailjs } = await import('@emailjs/browser')
```
No other application source, config, asset, dependency or CSS changed. `index.html`, `App.jsx`, `vite.config.js`, Tailwind, fonts, models, textures unchanged.

## 9–13. Bundle and transfer comparison

| Metric | Baseline | Accepted candidate |
|---|---|---|
| JS chunks (initial) | index 95.7 KB, three 954 KB, motion 117.7 KB, vendor 248.2 KB, runtime 1 KB | same + `es-DoHG4M1B.js` 1.4 KB (deferred, not modulepreloaded, not requested initially) |
| Initial JS transfer | ~406 KB | ~406 KB (unchanged; deferred module is 1.4 KB) |
| Initial total transfer | desktop ~20.3 MB / mobile ~4.8 MB | unchanged |
| Initial request count | desktop 76 / mobile 21 | unchanged |
| Deferred dependency | none | EmailJS (1.4 KB) — verified not in initial network requests |
| Duplicate dependency | none | none |

No claimed transfer or FCP improvement from this change; benefit is structural deferral of a contact-only module.

## 14–19. Performance comparison (corrected methodology, medians of 3)

| Config | Baseline FCP / LCP / TBT | Candidate FCP / LCP / TBT |
|---|---|---|
| desktop cold | 664 / 664 / 1150 ms | 1096 / 1096 / 889 ms (FCP within noise; baseline runs 544–1332 ms) |
| desktop warm | 392 / 392 / 944 ms | 580 / 580 / 1447 ms (noise) |
| mobile cold | 588 / 588 / 549 ms | 536 / 536 / 390 ms |
| mobile warm | 296 / 296 / 696 ms | 248 / 248 / 387 ms |
| throttled desktop cold | 4864 / 4864 / 1770 ms | 4588 / 4588 / 1557 ms |
| throttled mobile cold | 4644 / 4644 / 1150 ms | 4208 / 4208 / 1101 ms |

CLS baseline 0.002 desktop / 0.005 mobile (from 09A, unchanged source). Long-task totals and TBT are reported separately; TBT uses the corrected blocking-portion method. FCP/LCP targets (1.8/2.5 s) met unthrottled, missed under 1.6 Mbps + 4× CPU — no improvement claimed in this phase. Full raw data: `Phase_09B_Evidence/measure-*.json`.

## 20–27. Readiness, animations, requests, duplicates

Navbar/H1/typewriter/Stars/computer readiness unchanged (no rendering or scheduling source changes). All 31 animation families A01–A31 remain implemented; A04/A06/A22/A24/A25 remain honest PARTIAL. 13 desktop + 13 mobile technology balls, computer, Earth, Stars verified animated by e2e. Typewriter sequence/timing/cursor untouched. Network request changes: EmailJS chunk no longer requested at initial load (verified), requested only on valid submit. No duplicate dependencies introduced.

## 28. Acceptance criteria

Functionality intact (117 tests), visual quality intact, hero readiness no unexplained regression (within noise), navigation intact, no blank sections, no duplicate deps, no new console errors, no security regression, genuine resource-delivery benefit (deferred contact-only module). Accepted.

## 29–34. Preservation verification

- Animations: e2e animation-restoration + animations + candidate-compat specs all pass (Earth rotation, 13 balls desktop/mobile, timeline light, typewriter, Tilt, computer drag, stars, reduced-motion live changes).
- Graphics: independent renderers preserved; 16 desktop / 15 mobile WebGL contexts (e2e graphics lifecycle spec passes); models/textures/materials/lighting/cameras/shadows/DPR/frame-loop unchanged.
- Reduced motion + WebGL recovery: e2e T060/T062/FE-I-08 and T045/FE-I-18 pass.
- Responsive: R01–R19 pass; navbar overlap widths 639–821 pass; live resize continuity (T044) passes.
- Functional: navigation, direct hash, projects, certificates, profiles, resume, contact (mocked EmailJS) all pass.
- Original assets: 112 protected assets unchanged (no asset files touched).
- Dark theme unchanged.

## 35–38. Verification results

- 19/19 unit tests pass; 98/98 e2e tests pass (117 total).
- `npm run lint`: 0 errors, 0 warnings.
- `npm audit` (full and production): 0 vulnerabilities.
- `npm run build`: EXIT=0; Vite 8.4.4; chunks listed above.
- CSP report-only and enforced specs pass; no inline script added (the rejected onload approach would have failed this).
- No broken asset/chunk requests; no unexpected browser errors.

## 39–44. Changed files, evidence, Git, preview

Changed files: `src/components/Contact.jsx` (one import removed, one dynamic import added); `docs/Reports/PHASE_09B_COMPLETION_REPORT.md`; `docs/Reports/Phase_09B_Evidence/` (candidate-decisions.md, candidate-hero-preload-rejected.md, measure-baseline.json, measure-candidate_emailjs_defer.json, measure-candidate_preload.json); `tools/phase09b-*.cjs` (measure, compare, verify-defer). No other files.

Git commit/push and preview URL reported in final summary. Preview: Vite production preview at `http://localhost:4180/` (existing owner process, HTTP 200), serving `index--_8vQ5QP.js` (with deferred EmailJS chunk). Browser: Chrome 159.0.8154.59.

## 45. Remaining bottlenecks (Phase 09C handoff)

- 57 premature offscreen requests / ~18.4 MB desktop (models, textures, section images) loaded before viewport approach.
- 16 desktop / 15 mobile WebGL contexts initialized at startup; dominant main-thread cost is WebGL shader/program init (getProgramInfoLog ~1483 ms, texSubImage2D ~450 ms) — belongs to Phase 09C/09D scheduling.
- Earth model/textures (~2.9 MB) load at startup before contact approach.
- Technology-ball preparation costs; `logo.svg` requested 3× (2× HTTP 304).
- Loading boundaries: existing Suspense/canvas loaders; any 09C mounting change must preserve all animations on fast scroll/direct hash.
- 09C must not unmount initialized scenes or introduce static substitutes; must handle direct `#tech`/`#contact` and rapid scroll.

## 46. Phase 09C readiness

Ready on owner approval. Phase 09C not started.
