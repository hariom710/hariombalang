# Issue Register

Version 1.0 | 2026-12-15 | Planning baseline `a7af6ffc2f3fb9d994074609d1bad42278a11597`

## Authority and evidence

Repository: `hariom710/hariombalang`, branch `main`; owner-confirmed production URL: https://hariombalang.netlify.app/. Read root `AGENTS.md` v1.2 and `FRONTEND_MASTER_SPECIFICATION.md`. Latest explicit owner instructions prevail over historical recommendations. Source: supplied frontend specification v1.0 and Phase 00 discovery report; their VERIFIED labels mean reported verification by OpenCode, not independent execution here. Revalidate against current checkout. All new methods and targets are proposals unless explicitly approved.

Preserve every existing animation, feature, original asset and file; no deletion, static 3D substitution, new mobile restrictions, quality reduction or light/theme switching. Reduced motion only on explicit visitor preference. No production deployment or deployment-triggering push without approval. Record before/after evidence, failures and rollback.

## SECTION 40 — Frontend issue register

Status fields: **Provenance** = V (source-confirmed at baseline), H (historical, not re-verified), P (potential/unverified). **Lifecycle** = open / resolved / deferred / blocked (default: open). **Test result** = PASS / FAIL / BLOCKED / NOT TESTED / NOT APPLICABLE (`AGENTS.md` §33). Legacy V/H/P values in the Status column are provenance markers only; no issue row is a passed acceptance test unless separately recorded.

| ID | Cat. | Sev. | Priority | Description | Evidence | Component | Viewport | Impact | Root cause | Solution | Animation | Pres. risk | Phase | Test | Status |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| FE-I-01 | Runtime | High | P0 | Stars geometry NaN | `Stars.jsx:10,23`; Phase 00B console | Stars | all | geometry error, ~1666 pts | fractional count from `Float32Array(5000)` with itemSize 3 | shared `createStarPositions()` helper with 4998 floats / 1666 complete vertices | A28 | low | FE-04 | point count + no error | RESOLVED Phase 03B; finite bounds, no console error |
| FE-I-02 | Runtime | Med | P1 | WebGL texture warnings | Phase 03B CDP correlation: direct SVG `texSubImage2D` on javascript/threejs (150×150) and figma (800×800) decals | balls/decals | desktop | possible decal loss | SVG HTMLImageElement invalid as WebGL source; fractional mip levels also present | in-memory native-size canvas rasterization in `Ball.jsx`; single-level sampling | A26 | medium | FE-04 | console clean | RESOLVED Phase 03B; 0 warnings after load/reveal/resize |
| FE-I-03 | Rendering | High | P1 | 16 WebGL contexts | Phase 00B: 16 DOM canvases + 16 WebGL2 contexts desktop; 8/8 mobile | all 3D | desktop/mobile | context/GPU limit | independent canvases | shared renderer PoC | A25–A28 | high | FE-07 | context trace | FAIL; open; independently measured |
| FE-I-04 | Reliability | High | P0 | No error boundary | no `componentDidCatch` in src | all | all | 3D failure may blank page | missing boundary | failure-only fallback | all | medium | FE-04 | failure injection | V |
| FE-I-05 | SEO | Med | P2 | Canonical → repo URL | `index.html:14` | head | all | misattribution | stale config | update canonical to confirmed `https://hariombalang.netlify.app/` in authorized SEO phase | — | none | FE-17 | meta test | V; open; NOT TESTED |
| FE-I-06 | Deploy | High | P1 | Deploy script targets other repo | `package.json:7` | config | all | wrong deploy | stale config | fix stale deploy target to active repo/hosting decision; never run deploy script | — | none | FE-02/17 | config check | V; open; NOT TESTED |
| FE-I-07 | Config | Med | P2 | Hardcoded/conflicting EmailJS values | `Contact.jsx:9–15` | Contact | all | config drift | env commented out | env vars, same values | — | low | FE-04 | mocked form | V |
| FE-I-08 | A11y | Med | P1 | No reduced-motion handling | Phase 00B emulation; Phase 03D runtime verification | global | all | motion sensitivity | no preference handling | MotionConfig + CSS media query + scene-specific handling | A01–A31 | high | FE-16 | emulation | RESOLVED Phase 03D; default motion preserved |
| FE-I-09 | Feature | Low | P2 | Feedbacks unmounted | `App.jsx`, `components/index.js` | Feedbacks | all | hidden content | not imported | decide expose/keep | A24 | medium | FE-15 | content check | V |
| FE-I-10 | UX | Med | P1 | `#work` vs `#works` | `constants:43`, `Works` HOC | Navbar | all | wrong anchor | ID mismatch | add/rename links | — | low | FE-04 | nav tests | V |
| FE-I-11 | SEO | Low | P2 | No robots/sitemap | `public/` listing | static | all | crawlability | absent | add files | — | none | FE-17 | HTTP check | V |
| FE-I-12 | Quality | Med | P1 | Lint 136 problems | `npm run lint` | many | all | CI blocked | config + code | R3F lint config + fixes | A23 | low | FE-03/04 | lint green | V |
| FE-I-13 | Security | High | P1 | npm audit vulnerabilities | Phase 04A fresh audit (45 total; 4 critical, 22 high) | deps | all | supply chain | transitive + direct dev/build | targeted same-major updates and documented overrides | all | medium | FE-04/05 | audit | PARTIAL Phase 04A: 23 total (2 critical, 2 high), 57 advisories resolved, no production criticals; 4 remaining require Phase 05 majors |
| FE-I-14 | Compat | Med | P1 | Mobile 3D restrictions | `Computers.jsx:59`, `Tech.jsx:23–31` | Tech/Hero | ≤768 | fewer animations | matchMedia cap | owner decision | A25/A26 | high | FE-01/15 | count tests | V |
| FE-I-15 | Perf | Med | P2 | Three chunk 879 KB | build warning | bundle | all | initial JS | chunk size | splitting/lazy | A25–A28 | medium | FE-09 | build compare | V |
| FE-I-16 | Testing | High | P0 | No tests | package/test scan | project | all | no regression safety | absent | FE-03 harness | all | none | FE-03 | harness | V |
| FE-I-17 | Code | Low | P2 | Tilt `options` on div | `About.jsx:203` | About | all | options unused | wrong element | move to `<Tilt>` | A23 | low | FE-04 | hover trace | V |
| FE-I-18 | Reliability | Med | P1 | Context restored but scene does not resume | Phase 02C T045; Phase 03E pixel recovery trials | 3D | all | non-rendering after genuine loss | demand loops had no scheduled frame after restore | continuous loop + Float autoInvalidate + per-canvas recovery listeners | A25-A28 | medium | FE-04/07 | lifecycle | RESOLVED Phase 03E; 3/3 ball and Earth trials resume visible changing frames; T045 normal pass |
| FE-I-33 | Animation | High | P1 | Earth does not rotate automatically | Phase 03E owner report + runtime frames | Contact/Earth | all | no automatic rotation | demand frameloop never self-invalidates | frameloop always; rotation gated by live preference | A27 | high | FE-04 | rendered-frame hashes | RESOLVED Phase 03E; 5 unique frames after load |
| FE-I-34 | Animation | High | P1 | Technology balls static; 7 static mobile logos | Phase 03E owner report + DOM/pixel check | Tech/Ball | desktop/mobile | missing spherical motion and mobile 3D | demand loop + historical mobile static-logo rule | Float autoInvalidate, demand-loop kick, 13 mobile balls | A26 | high | FE-04 | rendered-frame hashes | RESOLVED Phase 03E; 13 animated canvases at all widths |
| FE-I-35 | Animation | Med | P2 | Reported missing Experience travelling light | Phase 03E runtime observation | Experience | all | reported invisible light | no source change; preference-dependent | runtime T057 assertion added | A20 | low | FE-04 | computed pseudo-element motion | NOT REPRODUCED; animates under normal preference |
| FE-I-36 | Animation | Med | P1 | Live motion preference changes do not resume animations | Phase 03E live-preference probe | global | all | permanently paused after preference returns | Framer 10 useReducedMotion read once at mount | matchMedia hook across App and 7 components | A01/A26/A27 | medium | FE-04 | live emulateMedia test | RESOLVED Phase 03E; no reload required |
| FE-I-19 | Assets | Med | P2 | 4K/2K textures large | file inventory | models | all | download/GPU | source resolution | optimized variants | A25/A27 | medium | FE-08 | visual diff | V |
| FE-I-20 | Assets | Low | P3 | Unused assets present | import scan | assets | all | repo weight | legacy | **retain** | — | none | none | file check | V |
| FE-I-21 | Security | Low | P2 | No CSP/headers in repo | config scan | hosting | all | defense in depth | hosting config | add headers config | — | low | FE-17 | header check | V |
| FE-I-22 | UX | Med | P1 | 36px mobile overflow | historical doc | global | 320–430 | horizontal scroll | animation offsets | verify + fix | A01–A31 | medium | FE-01/12 | overflow test | H |
| FE-I-23 | UX | Med | P1 | Direct hash reload fails | Phase 03D browser check | nav | all | deep link broken | mount timing | App mount effect scrolls to hash target | — | low | FE-04 | hash test | RESOLVED Phase 03D |
| FE-I-24 | A11y | Med | P1 | Icon controls unnamed/keyboard | Phase 02D Lighthouse + Phase 03D DOM check | Navbar/Footer | all | AT/keyboard gap | icon-only links without names | aria-label on scroll cue and 5 footer links | A30 | low | FE-16 | a11y test | RESOLVED Phase 03D; 0 unnamed links |
| FE-I-25 | Perf | High | P2 | 20.75 MB cold transfer | historical doc | whole site | desktop | slow load | assets | FE-08/09 | A25–A28 | medium | FE-09 | perf | H |
| FE-I-26 | 3D | Med | P2 | Planet has 1 animation clip | GLTF parse | Earth | all | unused? clip | source asset | verify usage; retain | A27 | medium | FE-07 | trace | P |
| FE-I-27 | Responsive | High | P1 | 21 px page horizontal overflow at 320–600 px | Phase 00B geometry; Phase 03C transient diagnostics | global | 320–600 | horizontal scroll during entrance | transient x-translations escaping section | `min-w-0` on education card + `overflow-x-clip` on education timeline container | all | high | FE-12 | overflow assert | RESOLVED Phase 03C; -15 px both initial and settled at 320/390/600 |
| FE-I-28 | Responsive | Med | P2 | Earth canvas appeared ~371 px beyond viewport at 2560 px | Phase 00B 2560 screenshot/DOM; Phase 03A reveal-state geometry | Contact | 2560 | off-screen canvas during entrance | slideIn hidden transform measured before reveal; final layout aligned | measure after scroll-triggered reveal; constrain flex item | A27 | medium | FE-12 | geometry assert | RESOLVED Phase 03A; after reveal canvas right = parent right = 1848 px, overflow 0 |
| FE-I-29 | A11y | Med | P1 | Escape does not close mobile menu | Phase 00B Playwright keyboard | Navbar | ≤768 | keyboard trap-like state | missing keydown listener | add scoped Escape listener with cleanup in Navbar `useEffect` | A30 | low | FE-16 | keyboard test | RESOLVED Phase 03A; menu display flex→none on Escape |
| FE-I-30 | Responsive/UI | High | P1 | Navbar brand text overlaps desktop links at 640–817 px | Phase 02A Playwright: brand `<p>` right 355 px vs `<ul>` left 211–354 px; overlap 144→0 px; `navbar-640/660/720.png` | Navbar | 640–817 | brand name overlaps About/Work/Contact; owner reports links under brand | `sm:flex` revealed 384 px nav before brand+nav+padding fit; brand link shrank below min-content | custom `nav: 820px` screen from measured intrinsic widths; `shrink-0` brand and `whitespace-nowrap` text; mobile menu until 820 px | A30/A31 | high | Phase 02B regression; Phase 03A fix; Phase 12 verify | navbar geometry assert | RESOLVED Phase 03A; overlap 0 at all 20 matrix widths |
| FE-I-31 | A11y | Med | P1 | Insufficient color contrast | Phase 02D Lighthouse; Phase 03D measured ratio | Navbar resume | all | low-contrast text hard to read | #915eff on white = 4.0:1 | resume button #7a4ad4 / hover #5f38ad | — | low | FE-16 | Lighthouse + contrast check | RESOLVED Phase 03D; >=4.5:1 |
| FE-I-32 | A11y | Med | P2 | No main landmark | Phase 02D Lighthouse; Phase 03D DOM check | document structure | all | screen-reader navigation gap | no `<main>` element | one `<main>` wrapper around primary content in App.jsx | — | low | FE-16 | Lighthouse + DOM check | RESOLVED Phase 03D; a11y score 100 |

**Regression status:** FE-I-27, FE-I-28, FE-I-29 and FE-I-30 were implemented as issue-linked expected-failure tests in Phase 02B. Phase 03A verified fixes, removed their specific expected-failure annotations, and converted them to normal regression tests. They remain tracked here with resolution evidence; Phase 12 will re-verify comprehensively. Unexpected passes are reported, not suppressed.

**Phase 02B graphics-console addendum (no duplicates created):** owner observed Three.js geometry and WebGL texture errors after F12. Evidence in `docs/Reports/Phase_02B_Evidence/graphics-console.json` and `stars-geometry.json`. FE-I-01: `Float32Array(5000)` + `itemSize=3` yields `count=1666.666…`, 1666 complete XYZ groups and 2 trailing floats; zero NaN/Infinity values in the source buffer, but fractional count makes `computeBoundingSphere` read past the final group and set NaN radius. Intended density unverified. FE-I-02: 3 `texSubImage2D: bad image data` warnings during scroll/resize; isolated instrumentation captured 63 texture uploads including 9 SVG decals (800×800 except javascript 150×150) and 54 128×128 ImageBitmaps; affected exact upload not proven. FE-I-18: 8 `Context Lost` events at the 768px unmount boundary plus 3 `Texture is immutable` warnings, suspected re-upload after context lifecycle. No browser/driver defect proven; Phase 02C adds console/texture/geometry regressions, Phase 03 root-cause fixes, Phase 07 architecture evaluation, Phase 19 final parity verification.

**Phase 02C regression status:** T042 confirms FE-I-01 via fractional BufferAttribute count and NaN bounding sphere (expected failure); T043 reproduces FE-I-02 texture warnings in an isolated context (expected failure); T045 confirms FE-I-18 — browser `webglcontextrestored` fires but scene motion does not resume (expected failure); T041 finds no unexpected console errors; T044 confirms transition continuity. No issue closed; no duplicate issue created.

**Phase 03B resolution:** FE-I-01 and FE-I-02 were root-caused and fixed; T042/T043 and the shared geometry unit tests are now normal passes. A28 runtime rotation was verified via matrix instrumentation. FE-I-18 and FE-I-08 remain expected failures for Phases 03C/03D.

**Phase 03C status:** FE-I-27 transient overflow is fully resolved; FE-I-18 listener ownership and one-shot invalidation were added but actual rendering recovery remains unverified, so its expected failure is retained for Phase 07 architecture work. FE-I-03 remains open as an architecture concern. FE-I-08 remains for Phase 03D.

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

## Corrections and lifecycle

Provenance V/H/P labels are retained for historical tracking; Phase 00B added independently measured evidence to FE-I-01/02/03/08/18 and created FE-I-27…29. FE-I-03 records an **observed** 16/8 WebGL2 context count, not a verified hardware limit. FE-I-28 is an overall layout FAIL at 2560 px despite zero page-level overflow. FE-I-18 distinguishes intentional renderer disposal from unexpected context loss. FE-I-01 repair requires density confirmation. FE-I-05 domain decision is closed; implementation remains open. FE-I-10 needs owner verification of intended Work/Projects anchors. Native zoom, DPR, frame-time and physical-device limitations remain preserved. 17 issues remain open or retained by policy (FE-I-20); FE-I-27/28/29/30 were resolved in Phase 03A, FE-I-01/02 in Phase 03B, FE-I-08/23/24/31/32 in Phase 03D, and FE-I-18/33/34/36 in Phase 03E with runtime evidence. FE-I-35 was investigated and not reproduced. No other fix is claimed. FE-I-31/32 were added from Phase 02D Lighthouse evidence (contrast, main landmark) and FE-I-24 was updated with the confirmed link-name failure. Record owner, reproduction, commit, test ID, evidence and closure reason. Add new issues without renumbering existing IDs.
