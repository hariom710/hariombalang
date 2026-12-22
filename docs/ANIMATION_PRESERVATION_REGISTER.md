# Animation Preservation Register

Version 1.0 | 2026-12-15 | Planning baseline `a7af6ffc2f3fb9d994074609d1bad42278a11597`

## Authority and evidence

Repository: `hariom710/hariombalang`, branch `main`; owner-confirmed production URL: https://hariombalang.netlify.app/. Read root `AGENTS.md` v1.2 and `FRONTEND_MASTER_SPECIFICATION.md`. Latest explicit owner instructions prevail over historical recommendations. Source: supplied frontend specification v1.0 and Phase 00 discovery report; their VERIFIED labels mean reported verification by OpenCode, not independent execution here. Revalidate against current checkout. All new methods and targets are proposals unless explicitly approved.

Preserve every existing animation, feature, original asset and file; no deletion, static 3D substitution, new mobile restrictions, quality reduction or light/theme switching. Reduced motion only on explicit visitor preference. No production deployment or deployment-triggering push without approval. Record before/after evidence, failures and rollback.

## SECTION 22 — Complete animation preservation register

**Inventory status:** Phase 00 / frontend specification report 31 **source-confirmed** animation families (A01–A31). This is a source inventory, not runtime-tested behavior; every runtime result in the evidence ledger remains `NOT TESTED`. Each row is a separate preservation unit. Regression method: automated trigger check + timing trace + visual snapshot comparison + manual interaction check.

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
| A23 | Tilt effects | `cards/ServiceCard.jsx` (extracted 12E-B), `Experience:57-66`, `Works:19-25`, `Certificates:16-22`, local `Tilt.jsx` | 4 sections | local Tilt | pointer | max45, scale1, speed450 | rotateX/Y | pointer | pointer/touch | none | low | preserve | FE-I-43 corrected 12E-B: ServiceCard now uses `usePrefersReducedMotion()` + `options` prop; `max:0` on explicit preference disables pointer tilt; normal motion unchanged; 5 component tests PASS | pointer trace + reduced-motion test |
| A24 | Project/cert reveal | `Works.jsx:14–18`, `Certificates.jsx:10–14` | cards | Framer | in view | spring, delay (i%3)·.5, .75 s | y up, opacity | once | same | images | low | preserve | none | scroll trace |
| A25 | 3D computer | `Computers.jsx:25–88` | Hero | R3F/Drei | mount/drag | demand frameloop | camera/lights/OrbitControls | drag | desktop only (mobile hidden currently) | GLTF + 51 textures | high | preserve desktop; conditional mobile restoration authorized for a later phase (OD-05) after feasibility/parity verification | shared resources, lazy load without blanking | GLTF load + drag trace |
| A26 | 13 technology balls | `Ball.jsx:12–33`, `Tech.jsx:19–33` | Tech | R3F/Drei | mount/pointer | Float 1.75/1/2 | float/rotate/decal | continuous | desktop 13; mobile 6 currently | 13 icons | high | preserve count/timing; conditional restoration of all 13 on mobile authorized for a later phase (OD-06) after feasibility/parity verification | shared renderer/instancing after PoC | count + Float trace |
| A27 | Rotating Earth | `Earth.jsx:24–57` | Contact | R3F/Drei | mount | demand frameloop + autoRotate | continuous rotation | continuous | same | GLTF + 2 textures | high | preserve autoRotate + interaction | texture/geometry optimization with A/B | rotation + drag trace |
| A28 | Animated stars | `Stars.jsx:8–37` | App background | R3F/maath | mount | δ/10, δ/15, 5,000 points | rotation x/y | continuous | same | none | high | preserve 5,000-point density + rotation | conditional repair only after verifying intended star density and original visual behavior; do not prescribe an unverified point count | point count + rotation + no NaN |
| A29 | Social hover | `Footer.jsx:17,27,37,47,57` | Footer | CSS | hover | 300 ms | scale 1.25, color | hover | hover/touch | icons | low | preserve | none | hover trace |
| A30 | Nav hover states | `Navbar.jsx:38,51,92` | Navbar | CSS | hover | transition | color/background | hover | same | none | low | preserve | none | hover trace |
| A31 | Global smooth scroll | `index.css:10` | global | CSS | anchor click | native | scroll behavior | per click | same | none | low | preserve | none | anchor timing check |

**Preservation verification method:** every implementation phase must run the A01–A31 suite before and after; any difference in timing, count, loop, easing or interaction is a blocking regression unless explicitly approved in change control (Section 45).

---

## Evidence ledger

All 31 families are source-inventory entries. Phase 00B assertion-level results: **PASS** — A01 typewriter text changed, A02 scroll-dot transform changed, A19 CSS keyframes (56 running), A21 rotating border transform changed; **PASS (presence/count only)** — A25 computer canvas mounted 1 desktop / 0 mobile, A26 ball canvases 13 desktop / 6 mobile, A27 Earth canvas + WebGL2 context present, A28 star canvas + WebGL2 context present; **NOT TESTED** — motion/rotation/density for A25–A28 and all other families. No unobserved animation is marked PASS. A28: source allocates 5000 floats with stride 3 (~1666 valid points); NaN console error confirmed, intended density unverified — no repair to an assumed target. Reduced-motion emulation changed no sampled animation (FE-I-08). Conditional mobile restoration remains authorized only for a later phase per OD-05/OD-06.

**Phase 02C assertion-level verification (AGENTS.md vocabulary):**

| Coverage | Families | Evidence |
|---|---|---|
| Runtime PASS (observable motion/interaction) | A01, A02, A08–A19, A21, A23, A25, A26, A27, A29, A30, A31 | `tests/e2e/animations.spec.js`: text/transform/pixel/hover/scroll assertions |
| Source-level PASS | A03–A07 | `tests/unit/motion.test.js` verifies variant factories; runtime trigger NOT TESTED |
| Declaration PASS only | A20, A22 | CSSOM keyframes present; runtime pseudo-element/loader motion NOT TESTED |
| Presence/count only | A24, A28 | `tests/e2e/animations.spec.js` tilt interaction PASS; card reveal motion and star rotation NOT TESTED |
| Expected FAIL | reduced-motion (FE-I-08), A28 geometry (FE-I-01/T042) | `tests/e2e/animations.spec.js`, `tests/unit/starsGeometry.test.js` |

No family is marked PASS solely because its source declaration or canvas exists. A01–A31 definitions are unchanged.

Phase 02D gap follow-up (`docs/Reports/Phase_02D_Evidence/animation-gaps.json`): A03 runtime PASS (section reveal opacity/transform), A05 runtime PASS (paragraph opacity 0→1), A07 runtime PASS (contact wrapper translateX -100%→0%), A20 runtime PASS (`snake-travel` and `timeline-border-shift` animations running). A04, A06, A24 remained source/final-state only; A22 declaration PASS (`mulShdSpin` keyframe); A28 presence/context only with rotation unmeasured. No animation was disabled to obtain these observations.

Phase 03A preservation note: the responsive/navigation fixes changed breakpoint selection, flex shrink behavior and added an Escape listener only. A01–A31 definitions, timings, easings, density and assets were not modified. The slideIn entrance transform remains intact; FE-I-28 verification now measures the settled reveal state rather than the transient hidden transform.

Phase 03B update: A28 gained runtime motion evidence (`TA28` matrix instrumentation, 6 unique matrices in 900 ms) while preserving the existing 1666-vertex density and rotation behavior. A26 decal animation remains intact after in-memory rasterization; original SVG assets unchanged. No protected animation was removed, lowered or retimed.

Phase 03C update: context-loss listeners and one-shot invalidation were added without changing any A01–A31 definition, timing, density or quality. A25–A28 remain active in normal operation. Actual rendering recovery after controlled context loss remains unverified (FE-I-18); no animation was disabled or replaced to mask that limitation.

Phase 03D update: explicit visitor reduced-motion preference now pauses CSS keyframes, smooth scrolling, typewriter cycling, continuous 3D rotation and Tilt motion while keeping all content visible and 3D scenes available. Default no-preference mode preserves all 31 families unchanged, verified by the existing animation suite and A28 runtime test. Reduced-motion opacity transitions may remain and are not treated as continuous motion.

**Phase 05E parity note: after React 18.3.1, runtime samples showed Earth 4 distinct frames, sampled balls 3 distinct frames each, timeline 4 distinct positions, typewriter 3 distinct samples and reduced-motion 0 → 35 CSS keyframes on live restoration. No animation source changed. A04, A06, A22, A24 and A25 remain PARTIAL.

Phase 05B+05C parity note: after the Vite/Vitest toolchain migration, runtime evidence showed 13 technology balls with changing frames, Earth rotating without input, timeline light changing position, typewriter progression and 35 running CSS keyframes under normal motion. All 113 tests pass, including reduced-motion and live-preference regressions. A04, A06, A22, A24 and A25 remain PARTIAL.

**Phase 03E correction — earlier preservation claims were too broad.** Source declarations, canvas counts and passing test counts did not prove visible motion. Runtime pixel sampling found A26 and A27 static at rest because their demand loops never self-invalidated, and found that the seven historical static mobile logos were still present. A20 was verified as running and is not a regression. A01/A02/A19/A21 and the WebGL loops now have frame-level evidence. Live preference changes are now handled by a dedicated matchMedia hook. Full matrix: `docs/Reports/Phase_03E_Evidence/animation-audit-matrix.json`. A04, A06, A22, A24 and A25 remain PARTIAL where only source/unit or loading-phase evidence exists; no animation was removed or degraded to obtain these results.

| ID | Before trace | After trace | Result | Reviewer |
|---|---|---|---|---|
| A01 | Pending | Pending | NOT TESTED | — |
| A02 | Pending | Pending | NOT TESTED | — |
| A03 | Pending | Pending | NOT TESTED | — |
| A04 | Pending | Pending | NOT TESTED | — |
| A05 | Pending | Pending | NOT TESTED | — |
| A06 | Pending | Pending | NOT TESTED | — |
| A07 | Pending | Pending | NOT TESTED | — |
| A08 | Pending | Pending | NOT TESTED | — |
| A09 | Pending | Pending | NOT TESTED | — |
| A10 | Pending | Pending | NOT TESTED | — |
| A11 | Pending | Pending | NOT TESTED | — |
| A12 | Pending | Pending | NOT TESTED | — |
| A13 | Pending | Pending | NOT TESTED | — |
| A14 | Pending | Pending | NOT TESTED | — |
| A15 | Pending | Pending | NOT TESTED | — |
| A16 | Pending | Pending | NOT TESTED | — |
| A17 | Pending | Pending | NOT TESTED | — |
| A18 | Pending | Pending | NOT TESTED | — |
| A19 | Pending | Pending | NOT TESTED | — |
| A20 | Pending | Pending | NOT TESTED | — |
| A21 | Pending | Pending | NOT TESTED | — |
| A22 | Pending | Pending | NOT TESTED | — |
| A23 | Pending | Pending | NOT TESTED | — |
| A24 | Pending | Pending | NOT TESTED | — |
| A25 | Pending | Pending | NOT TESTED | — |
| A26 | Pending | Pending | NOT TESTED | — |
| A27 | Pending | Pending | NOT TESTED | — |
| A28 | Pending | Pending | NOT TESTED | — |
| A29 | Pending | Pending | NOT TESTED | — |
| A30 | Pending | Pending | NOT TESTED | — |
| A31 | Pending | Pending | NOT TESTED | — |

## Phase 05F-B integration note (2026-12-17)

The React 19 / modern graphics migration was integrated into active `main` from the verified Phase 05F-A-R2
candidate. All 31 registered families remain implemented; no animation was removed, replaced with a static
alternative, slowed or restricted on mobile. Active-build runtime evidence: Earth automatic rotation and live
motion transitions (T055/T060), all 13 desktop and mobile balls (T056/T059/C01/C02), Stars motion (TA28),
timeline travelling light (T057), typewriter (T058), Tilt (A23/C03/C04), WebGL recovery (T045), and console
classification with zero unexpected entries (T041). Previously PARTIAL families A04/A06/A22/A24/A25 remain
PARTIAL; passing the regression suite is not treated as full runtime proof for those families.

## Phase 13A reconciliation (2026-12-22)

Current machine-readable inventory (`docs/Reports/Phase_13A_Evidence/animation-inventory.json`)
assigns exactly one primary verification class to each of 31 unique families A01–A31:
Runtime PASS 22 (A01, A02, A08–A19, A21, A23, A25–A31), Declaration PASS only 5
(A03–A07), NOT TESTED runtime 3 (A14, A20, A22), PRESENCE/COUNT ONLY 1 (A24),
EXPECTED FAIL 0. Totals computed programmatically and sum to 31; nine families are outside
Runtime PASS. A28 is Runtime PASS: T042 (no NaN geometry) and TA28 (stars changing matrices)
both PASS in the 157/157 suite; earlier "expected failure" wording was stale. Experimental
comet is recorded separately as PENDING OWNER VISUAL ACCEPTANCE; it is not a production
animation family change. Profiling introduced no animation restriction; 13 balls verified on
both desktop and mobile in the measured baseline.
