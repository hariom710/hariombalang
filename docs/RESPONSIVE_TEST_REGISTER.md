# Responsive Test Register

Version 1.0 | 2026-12-15 | Planning baseline `a7af6ffc2f3fb9d994074609d1bad42278a11597`

## Authority and evidence

Repository: `hariom710/hariombalang`, branch `main`; owner-confirmed production URL: https://hariombalang.netlify.app/. Read root `AGENTS.md` v1.2 and `FRONTEND_MASTER_SPECIFICATION.md`. Latest explicit owner instructions prevail over historical recommendations. Source: supplied frontend specification v1.0 and Phase 00 discovery report; their VERIFIED labels mean reported verification by OpenCode, not independent execution here. Revalidate against current checkout. All new methods and targets are proposals unless explicitly approved.

Preserve every existing animation, feature, original asset and file; no deletion, static 3D substitution, new mobile restrictions, quality reduction or light/theme switching. Reduced motion only on explicit visitor preference. No production deployment or deployment-triggering push without approval. Record before/after evidence, failures and rollback.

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

## Execution matrix (proposed heights)

| Case | Width × height (CSS px) | Result | Evidence |
|---|---|---|---|
| R01 | 320 × 568 | NOT TESTED | Pending |
| R02 | 360 × 800 | NOT TESTED | Pending |
| R03 | 375 × 667 | NOT TESTED | Pending |
| R04 | 390 × 844 | NOT TESTED | Pending |
| R05 | 414 × 896 | NOT TESTED | Pending |
| R06 | 430 × 932 | NOT TESTED | Pending |
| R07 | 480 × 800 | NOT TESTED | Pending |
| R08 | 600 × 960 | NOT TESTED | Pending |
| R09 | 768 × 1024 | NOT TESTED | Pending |
| R10 | 820 × 1180 | NOT TESTED | Pending |
| R11 | 912 × 1368 | NOT TESTED | Pending |
| R12 | 1024 × 768 | NOT TESTED | Pending |
| R13 | 1280 × 720 | NOT TESTED | Pending |
| R14 | 1366 × 768 | NOT TESTED | Pending |
| R15 | 1440 × 900 | NOT TESTED | Pending |
| R16 | 1536 × 864 | NOT TESTED | Pending |
| R17 | 1920 × 1080 | NOT TESTED | Pending |
| R18 | 2560 × 1440 | NOT TESTED | Pending |
| R19 | 3840 × 2160 | PASS (page overflow 0) | Phase 00B production preview |

### Phase 00B execution summary (2026-12-15)

- R01–R08 (320–600 px): **FAIL** — 21 px page-level horizontal overflow at every checkpoint; 8 canvases.
- R09–R19 (768–3840 px): **PASS** for page overflow (0 px). Canvas count is 8 at 768 px and 16 from 820 px upward.
- Ultrawide note (FE-I-28, RESOLVED Phase 03A): the earlier ~2931 px measurement captured the hidden slideIn transform before the section was revealed. After scroll-triggered reveal at 2560 px, canvas right = parent right = 1848 px with 0 clipping. Layout acceptance PASS after reveal.
- Boundary widths 449/451/767/769 px were exercised during live transitions without reload.
- Zoom cases remain **BLOCKED** (no native browser zoom tool); viewport resizing was not reported as zoom.
- **Owner-reported navbar overlap (FE-I-30, RESOLVED Phase 03A):** desktop menu now appears at 820 px using the measured intrinsic-width breakpoint; brand is shrink-protected. Overlap 0 at every tested width 639–1024 px, navbar height 48 px. Evidence: `docs/Reports/Phase_03A_Evidence/geometry.json`; Phase 12 re-verification remains.
- **Phase 02B automation → Phase 03A resolution:** R01–R19 layout-basics tests PASS. FE-I-27/28/29/30 expected-failure annotations were removed after verified fixes; T039/T040 and all four defect tests now PASS normally. Settled page overflow is -15 px (no overflow) at 320/390/600 px.
- **Phase 03C transient resolution:** education timeline container uses `overflow-x-clip`; measured overflow is -15 px both initially and after reveal at 320/390/600 px while entrance transforms remain intact. Earth hidden `slideIn` position remains intentional; FE-I-28 stays resolved.
- **Phase 03D accessibility verification:** reduced-motion, single main landmark, accessible link names and resume contrast verified under normal motion with the full R01–R19 responsive suite still passing (0 unexpected, 0 new overflow); accessibility changes did not reset scene animations or add graphics restrictions.
- **Phase 03E animation/responsive verification:** all 13 technology balls now animate at 320–3840 px with 15 mobile / 16 desktop canvases; no static logos, lost contexts or new overflow. T061 checks `snake-travel` and `edu-float` at 10 representative widths. Baseline canvas expectations in R01–R19 and smoke tests were updated from 8 to 15 mobile canvases to match the owner-authorized OD-06 restoration, not weakened.
- **Phase 02D visual baselines:** screenshots captured at 320, 390, 640, 768, 820, 1024, 1440, 1920, 2560 and 3840 px plus full-page 1440 (`docs/Reports/Phase_02D_Evidence/visual/`). Full-page 390 capture was BLOCKED by a Playwright screenshot protocol error; the 390 px viewport screenshot exists. Native browser zoom and DPR emulation remain unverified; viewport resizing is not equivalent.

## Additional cases

Test each breakpoint ±1px, intermediate widths, short heights, portrait/landscape, DPR 1/2/3 where available, touch/mouse/keyboard, real Chrome zoom 80/90/100/110/125/150/200%, DevTools switching and repeated desktop/mobile transitions. Verify scroll/form/menu state, canvas aspect, animation continuity and context lifecycle. Inspect actual overflow and intentional decorative clipping separately. Capture screenshot and runtime trace per failure. R01–R19 were executed in Phase 00B (see execution summary above); zoom and some additional cases remain `NOT TESTED`/`BLOCKED`. Earlier screenshot/Lighthouse permission failures were revalidated as PASS and are no longer blockers.

Phase 05F-B integration: R01–R19 were re-executed against the active React 19 production build (port 4186) with
zero new horizontal overflow, navbar overlap, clipped graphics, missing balls or blank sections. Live desktop/mobile
resizing (T044), navbar-overlap width sweep (T039) and mobile 13-ball rendering (C02/T059) also pass. Native browser
zoom and physical-device verification remain NOT TESTED.
