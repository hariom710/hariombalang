# Test Case Register

Version 1.0 | 2026-12-15 | Planning baseline `a7af6ffc2f3fb9d994074609d1bad42278a11597`

## Authority and evidence

Repository: `hariom710/hariombalang`, branch `main`; owner-confirmed production URL: https://hariombalang.netlify.app/. Read root `AGENTS.md` v1.2 and `FRONTEND_MASTER_SPECIFICATION.md`. Latest explicit owner instructions prevail over historical recommendations. Source: supplied frontend specification v1.0 and Phase 00 discovery report; their VERIFIED labels mean reported verification by OpenCode, not independent execution here. Revalidate against current checkout. All new methods and targets are proposals unless explicitly approved.

Preserve every existing animation, feature, original asset and file; no deletion, static 3D substitution, new mobile restrictions, quality reduction or light/theme switching. Reduced motion only on explicit visitor preference. No production deployment or deployment-triggering push without approval. Record before/after evidence, failures and rollback.

## Execution ledger

### Phase 12E-D additions

- **Import integrity** (`import-integrity.json`): 44 source files, 0 unresolved local imports, 0 circular dependencies, 0 stale old paths.
- **Source equivalence** (`source-equivalence.json`): all 14 relocated components have byte-identical implementation bodies after stripping import statements — zero non-import changes.
- **DOM verification** (`dom-verification.json`): at 390/768/1366 — heading order unchanged, 9 anchors, 3 projects, 8 certs, 4 profiles, 4 service cards, 5 experience items, Education inside About, DOM 668/668/671, canvases 15/15/16, overflow 0, 0 runtime errors.
- **Asset verification** (`asset-verification.json`): 113/113 path+SHA-256 identical to 12EA baseline, 0 mismatches/added/removed.
- **Build**: bundle byte-identical to 12EC (`index-CC8u8abk.js`, 1,455,718 B / 415,863 gzip, CSS 36,445 B, 6 chunks, 1078 modules).
- **Fresh totals**: 24 unit PASS, 66 browser PASS, encoding 4 PASS / 2 FAIL (FE-I-44 stale, deferred 12D), 0 lint errors/warnings. T059 passed.

### Phase 12E-C additions

- **Contact hook verification** (`contact-hook-verification.json`): OD-20 ordering (Coding Profiles → What I'm looking for → Contact) confirmed, each heading once, no Currently Seeking/Let's connect, all 3 fields present, 0 EmailJS requests at load or after viewport entry, 0 runtime errors.
- **Card/DOM verification** (`card-extraction-verification.json`): 3 projects, 8 certifications, 4 profiles, 4 service cards, 5 experience items, 9 anchors unchanged, DOM 671 (identical to 12EB), 16 canvases, overflow 0.
- **Data integrity**: `profile-data-verification.json` — extracted profile records byte-identical (4651 chars).
- **Asset reconciliation** (`asset-reconciliation.json`): 113/113 path+SHA-256 identical to 12EA baseline, 0 mismatches, 0 added/removed; historical 112 hashes were not stored (count only), so 112→113 explained by 4 non-media files counted in 12EA.
- **Fresh totals**: 24 unit PASS (6 files), 66 browser PASS (22 + 44 in two clean runs), encoding 4 PASS / 2 FAIL (FE-I-44 stale, deferred 12D), 0 lint errors/warnings. T059 passed.

### Phase 12E-B additions

- **SC-12EB-01–05 (ServiceCard Tilt/FE-I-43)**: `tests/component/ServiceCard.test.jsx` (5 tests) — renders title/icon with no error; className contains no malformed `options=`/`reduceMotion` text and equals `xs:w-[260px] w-full`; normal-motion pointer tilt produces perspective/rotateX; explicit reduced-motion yields no non-zero tilt; live preference changes apply. All 5 PASS. jsdom rect mocked to nonzero size; no production instrumentation.
- **Extraction verification**: `docs/Reports/Phase_12EB_Evidence/extraction-verification.json` — heading order/anchors unchanged, education inside About with 3 records, 4 service cards, completion badge, no overflow/runtime errors. `education-data-verification.json` — extracted records byte-identical to original (1047 chars).
- Fresh totals: 24 unit PASS (6 files), 61 browser PASS across render/functional/graphics/smoke/live-responsive/animations/responsive; encoding 4 PASS / 2 FAIL (stale, deferred 12D).

Baseline status: all cases are planned; Phase 00B executed a subset in the production preview. Record commit, browser/environment, actual result, artifact and issue link on execution. Unexecuted cases remain NOT TESTED.

### Phase 00B execution summary (2026-12-15)

| Case | Result | Evidence / note |
|---|---|---|
| T001 Build | PASS | 1548 modules, 104 files, 23,369,028 bytes |
| T003 Navigation anchors | PASS | `#about` → scrollY 836 |
| T005 Mobile menu | PARTIAL | opens (`flex`); Escape does not close (FE-I-29) |
| T013 Graphics failure injection | NOT TESTED | no fault injection performed |
| T014 Stars geometry | FAIL | NaN console error confirmed; density unverified (FE-I-01) |
| T015 Texture upload | FAIL | WebGL warnings confirmed (FE-I-02) |
| T017 Responsive matrix | FAIL | 21 px overflow at 320–600 px (FE-I-27) |
| T020 Reduced motion | FAIL | 56 animations still ran under `reduce` emulation (FE-I-08) |
| T021 Cold/warm performance | PARTIAL | desktop cold/warm + one throttled mobile run; no medians |
| T022 Asset manifest | PASS | no asset changes during Phase 00B |
| T023 SEO metadata | FAIL | canonical still GitHub repo URL (FE-I-05) |
| T024 Deployment gate | PASS | no deploy/push performed |
| T026 Dark-only policy | PASS | no light theme observed |
| T028 Deploy-trigger verification | BLOCKED | hosting-side state not inspectable |
| T029 No unauthorized deployment | PASS | no deployment occurred |
| T034 Console cleanliness | FAIL | 1 error + 4 warnings at load (FE-I-01/02) |
| T038 Live resize continuity | PARTIAL | no reload; 8 context-loss events at breakpoint (FE-I-18) |
All other cases: NOT TESTED. No case was changed to PASS without executed evidence.

### Phase 02A smoke tests (infrastructure proof, not full register coverage)

- Vitest: 3 motion utility assertions + 1 Navbar rendering assertion = 4 PASS.
- Playwright: page/sections/canvas count, anchor navigation, mobile layout/menu/canvas count = 3 PASS.
- These 7 smoke tests prove the harness works; they do not replace the 88 planned cases, and no known-defect assertion was weakened.

### Scheduled regression coverage (FE-I-30, owner-reported navbar overlap)

| ID | Scenario | Expected result | Status |
|---|---|---|---|
| T039 | Navbar at 640–817 px | Brand text and desktop links stay on one row with no overlap or clipping | PASS — Phase 03A (FE-I-30 resolved) |
| T040 | Live resize 1280→390→820→640→1280 | No refresh; no overlap when menu visible; no height increase; nav state preserved | PASS — Phase 02B/03A |

Fix is scheduled for Phase 03; comprehensive verification in Phase 12. No production source was changed in Phase 02A.

### Phase 02B execution summary (2026-12-15)

- Unit/component: 7 PASS (motion utilities ×3, Navbar rendering ×1, Contact mocked EmailJS ×3).
- Browser: 49 executed — 37 PASS and 12 expected failures tied to FE-I-27 (1), FE-I-28 (1), FE-I-29 (1) and FE-I-30 (9). No unexpected passes or infrastructure failures remain.
- Register mapping: T001 build PASS; T003/T005/T007/T008/T009/T010/T011/T012/T023/T024 covered; R01–R19 automated layout-basics PASS; T039/T040 PASS after Phase 03A.
- Contact delivery: NOT TESTED; all EmailJS requests intercepted or mocked.
- Full A01–A31 timing, WebGL lifecycle, visual regression, accessibility certification and performance budgets remain deferred to 02C/02D.

### Scheduled graphics-console regressions (owner F12 observation, Phase 02C)

| ID | Scenario | Expected result | Status |
|---|---|---|---|
| T041 | No unexplained application console errors during load/scroll/resize | Zero errors from app or Three.js | NOT TESTED — Phase 02C (FE-I-01) |
| T042 | Stars buffer geometry validity | Float32Array length divisible by itemSize 3; integer count; no NaN/Infinity; valid bounding sphere | PASS — Phase 03B (FE-I-01 resolved) |
| T043 | Texture upload warnings | Zero `texSubImage2D: bad image data` / `Texture is immutable` warnings | PASS — Phase 03B (FE-I-02 resolved) |
| T044 | DevTools-equivalent viewport changes | No new console errors during docking-analogous viewport resize; not claimed identical to F12 | NOT TESTED — Phase 02C (FE-I-18) |
| T045 | WebGL context loss/restore lifecycle | Scene rendering and animation resume after genuine restoration | FAIL expected — Phase 03C partial only (FE-I-18) |
| T051 | Per-canvas WebGL listener ownership | Loss/restoration listeners owned per canvas; marker set; no extra canvases | PASS — Phase 03C |

No source fix in Phase 02B. Fix phase: 03; architecture evaluation: 07; final verification: 19.

### Phase 02C execution summary (2026-12-15)

| Case | Result | Evidence |
|---|---|---|
| T041 | PASS | Console classification found no unexpected errors; known messages issue-linked |
| T042 | PASS after Phase 03B fix | Shared helper produces 4998 floats / 1666 vertices, finite bounds; no browser console error |
| T043 | PASS after Phase 03B fix | No texture warnings after load, reveal and transitions |
| T044 | PASS | Live resize continuity; no reload; animations running across all transitions |
| T045 | FAIL (expected, FE-I-18) | Context loss/restore events fired, but ball scene motion did not resume |
| TA01–TA31 | Mixed | Runtime PASS for 22 families; source-level PASS for 5; declaration-only for 2; presence-only for 2; see Animation Preservation Register |

Baseline at end of Phase 02C: 76 unique tests (10 unit + 66 browser); 58 normal PASS, 18 expected failures; 0 unexpected failures. No source fix applied.

### Phase 03A execution summary (2026-12-15)

- FE-I-27/28/29/30 expected-failure annotations removed after verified fixes; four defect tests converted to normal regressions.
- Combined suite: **76 unique tests — 70 normal PASS, 6 expected failures (FE-I-01 ×3, FE-I-08 ×1, FE-I-02 ×1, FE-I-18 ×1), 0 unexpected failures**.
- R01–R19 all PASS; targeted 20-width navbar matrix PASS; mobile menu Escape PASS; Earth reveal geometry PASS.
- Remaining expected failures belong to Phases 03B/03C/03D.

### Phase 03B execution summary (2026-12-15)

- T042, T043 and the three shared stars-geometry unit assertions converted to normal PASS after verified fixes.
- Added `TA28` browser assertion: stars scene matrix changes observed over 900 ms (6 unique matrices).
- Combined suite at end of Phase 03B: **78 unique tests (11 unit + 67 browser) — 76 normal PASS, 2 expected failures (FE-I-08, FE-I-18), 0 unexpected failures**.
- Phase 03A transient-state follow-up recorded in `Phase_03B_Evidence/phase03a-transient.json`.

### Phase 03C execution summary (2026-12-16)

- T051 listener-ownership regression PASS; T045 remains expected failure because actual rendering recovery is not verified.
- Combined suite at end of Phase 03C: **79 unique tests (11 unit + 68 browser) — 77 normal PASS, 2 expected failures (FE-I-08, FE-I-18), 0 unexpected failures**.

### Phase 03D execution summary (2026-12-16)

| ID | Scenario | Result |
|---|---|---|
| T052 | Landmarks, accessible link names and image alt text | PASS — 1 main, 0 unnamed links, 0 missing alt |
| T053 | Resume button contrast >=4.5:1 | PASS |
| T054 | Keyboard Tab reaches interactive controls | PASS |
| FE-I-08 | Reduced-motion preference and live change | PASS — normal pass, no expected failure |
| FE-I-23 | Direct hash reload | PASS — normal pass |

- Combined suite: **84 unique tests (11 unit + 73 browser) — 83 normal PASS, 1 expected failure (FE-I-18), 0 unexpected failures, 0 skipped**.
- T045 retained as expected failure due to nondeterministic rendering recovery; assertion hardened to three recovery trials with matrix evidence.
- Transient overflow fixed by education-section containment; texture filtering unchanged from Phase 03B and no warning regression observed. No test was weakened to obtain a pass.

### Phase 04A execution summary (2026-12-16)

- Dependency-only changes (@react-three/drei, react-router-dom, postcss, vite, same-major overrides) plus a TA28 canvas-selection stabilization; no application behavior changed.
- Combined suite remains **84 unique tests (11 unit + 73 browser) — 83 normal PASS, 1 expected failure (FE-I-18/T045), 0 unexpected failures, 0 skipped**.
- TA28 originally failed once in the full suite while passing in isolation; the stars canvas selector was made exact and sampling extended to 5×400 ms without weakening the >1 unique matrix assertion.
- `npm ci --dry-run` PASS; build PASS; lint unchanged at 136 problems. No test or assertion was removed.

### Phase 03E execution summary (2026-12-16)

| ID | Scenario | Result |
|---|---|---|
| T055 | Earth rotates automatically without input | PASS — 5 distinct rendered frames after load |
| T056 | 13 desktop technology balls visible and animated | PASS — sampled balls show changing frames |
| T057 | Experience travelling light has visible motion | PASS — `snake-travel` top changes in 4 samples |
| T058 | Typewriter role text progresses | PASS — 5 distinct samples |
| T059 | 13 mobile technology balls animate | PASS — 0 static logos, 0 lost contexts |
| T060 | Live preference transitions resume and pause 3D motion | PASS — no reload, Earth/ball/CSS/typewriter resume |
| T061 | Animation inventory across 10 representative widths | PASS — 13 balls, keyframes running, no overflow |
| T045 | Visible rendering after WebGL context restoration | PASS — normal pass after 3/3 ball and Earth recovery trials |

- Combined suite after Phase 03E: **91 unique tests (11 unit + 80 browser) — 91 normal PASS, 0 expected failures, 0 unexpected failures, 0 skipped**.
- FE-I-18 expected-failure annotation removed only after visible recovery was verified; T045 now asserts blank-during-loss and changing frames after restore.
- T060 was made poll-based after one full-suite timing flake; assertion strength unchanged.

### Reopened Phase 03E owner-environment coverage

| ID | Scenario | Result |
|---|---|---|
| T062 | Explicit reduced-motion keeps content visible and pauses decorative motion | PASS — 0 CSS keyframes, timeline `none`, static typewriter/ball, 1 main, 13 balls |

- The earlier 91-test baseline could not detect the owner's cached older bundle or OS-level reduced-motion preference because Playwright contexts were fresh and explicitly `no-preference`. T062 codifies the owner's actual preference branch; no assertion was weakened.
- Combined suite after the reopened investigation: **92 unique tests (11 unit + 81 browser) — 92 normal PASS, 0 expected failures, 0 unexpected failures, 0 skipped**.

### Phase 04B execution summary (2026-12-16)

| ID | Scenario | Result |
|---|---|---|
| T063 | Contact input validation (unit) | PASS — 8 cases covering trim, Unicode, multiline, malformed email, length and control characters |
| T064 | Invalid input produces no EmailJS request | PASS — browser e2e with mocked endpoint |
| T065 | Valid submission payload and form reset | PASS — only intended fields, Unicode and multiline preserved |
| T066 | Rapid duplicate clicks | PASS — 3 clicks produced exactly 1 mocked request |
| T067 | Provider rejection and network failure | PASS — generic accessible notice, input preserved, retry works |
| Existing Contact component tests | Accessible feedback instead of `alert()` | PASS — 3 tests updated without weakening assertions |
| FE-I-18 recovery and all animation/responsive regressions | Unchanged | PASS in complete suite |

- Combined suite after Phase 04B: **105 unique tests (19 unit/component + 86 browser) — 105 normal PASS, 0 expected failures, 0 unexpected failures, 0 skipped**.

### Phase 04C execution summary (2026-12-16)

| ID | Scenario | Result |
|---|---|---|
| T068 | CSP and security headers on local production build | PASS — enforced CSP, nosniff, DENY framing, referrer and permissions headers present |
| T069 | Legitimate resources under enforced CSP | PASS — 0 violations, 16 canvases, 13 balls, fonts and animations loaded |
| T070 | Prohibited inline script and external image | PASS — both blocked with recorded violations |
| T071 | External-link and programmatic opener isolation | PASS — all anchors and window.open calls isolated |
| T072 | Framing denied and sensitive features disabled | PASS — iframe harness blocked, camera/geolocation false |
| T073 | MIME types and nosniff | PASS — JS/CSS/SVG/GLTF correct |
| T074 | Report-only CSP delivery | PASS — no blocking, no violations |
| T075 | Contact form under enforced CSP | PASS — 1 mocked request, success notice |

- Combined suite: **113 unique tests (19 unit/component + 94 browser) — 113 normal PASS, 0 expected failures, 0 unexpected failures, 0 skipped**.

### Phase 04D verification summary (2026-12-16)

- No new test added: no new in-scope application defect was confirmed; existing tests cover contact-form, browser-security, animation and responsive behavior.
- Re-ran the complete suite without changes: **113 unique tests — 113 normal PASS, 0 expected/unexpected/skipped**.
- Supply-chain checks: fresh audits, signature verification, isolated `npm ci`, byte-identical build comparison and lock-derived SPDX artifact stored in `docs/Reports/Phase_04D_Evidence/`.

### Phase 05B+05C execution summary (2026-12-16)

- Coordinated Vitest/Vite migration; no test deleted, skipped or downgraded. All 19 unit/component and 94 browser tests pass under the new toolchain.
- Full suite: **113 unique tests — 113 normal PASS, 0 expected/unexpected/skipped**.
- Runtime parity evidence: typewriter 3 distinct samples, 13 balls with 3 distinct frames at sampled indices, timeline 4 distinct positions, Earth 4 distinct frames, 35 running CSS keyframes, 0 unexpected console errors.
- Enforced CSP and contact-form security tests pass under the migrated production build.

### Phase 05D execution summary (2026-12-16)

- React Router 7.18.7 migration; no test deleted, skipped or weakened. Full suite: **113 unique tests — 113 normal PASS, 0 expected/unexpected/skipped**.
- Navigation evidence: direct hash, refresh with hash, link clicks, browser back/forward and mobile menu all reach the intended sections with 13 balls and 1 main landmark; no console errors.
- Animation continuity after migration: Earth 4 unique frames, sampled balls 3 unique frames each, timeline 4 distinct positions, typewriter 3 distinct samples.

### Phase 05E execution summary (2026-12-16)

- React/React DOM 18.3.1 transition; no test deleted, skipped or weakened. Full suite: **113 unique tests — 113 normal PASS, 0 expected/unexpected/skipped**.
- Fresh Vite dev server at `http://localhost:5185/` produced **0** React console warnings or page errors.
- Runtime parity: Earth 4 unique frames, sampled balls 3 unique frames each, timeline 4 distinct positions, typewriter 3 distinct samples, CSS animations 35 normal / 0 reduced / 35 restored.

### Phase 02D baseline cases

| ID | Scenario | Result |
|---|---|---|
| T046 | Visual baseline capture at 10 widths + full-page 1440 | PASS; full-page 390 BLOCKED (screenshot protocol error) |
| T047 | Accessibility baseline (Lighthouse + DOM checks) | PARTIAL — a11y 0.85, best-practices 1.0, SEO 1.0; contrast/main/link-name failures |
| T048 | Loading performance medians (4 conditions ×3 runs) | PASS measurement; mobile cold FCP/LCP FAIL vs targets |
| T049 | Runtime stability (scroll/resize/6s idle) | PASS observation; no monotonic heap growth in four samples |
| T050 | Remaining animation gaps A03–A07/A20/A22/A24/A28 | PARTIAL; A03/A05/A07/A20 runtime PASS; others limited |

No new automated browser tests were added in Phase 02D; results are stored as baseline evidence.

| ID | Scenario | Expected result | Status |
|---|---|---|---|
| T001 | Production build | Build succeeds without unexplained errors | NOT TESTED |
| T002 | Lint | Zero errors; legitimate R3F rules configured narrowly | NOT TESTED |
| T003 | Navigation anchors | Correct section and fixed-header offset | NOT TESTED |
| T004 | Direct hash reload | Correct section after mount | NOT TESTED |
| T005 | Mobile menu | Keyboard/touch open, close, focus and Escape | NOT TESTED |
| T006 | Resume links | Valid intended document | NOT TESTED |
| T007 | Project links | Correct safe destinations | NOT TESTED |
| T008 | Certificate links | Correct accessible destinations | NOT TESTED |
| T009 | Coding/social links | Correct safe destinations | NOT TESTED |
| T010 | Contact success mock | Feedback and state correct | NOT TESTED |
| T011 | Contact failure mock | Accessible error and retry | NOT TESTED |
| T012 | Duplicate submit | No unintended repeated request | NOT TESTED |
| T013 | Graphics failure injection | Isolated failure and recovery | NOT TESTED |
| T014 | Stars geometry | Valid buffer and confirmed density | NOT TESTED |
| T015 | Texture upload | No unexplained warnings | NOT TESTED |
| T016 | Repeated resizing | No leaks or unexpected resets | NOT TESTED |
| T017 | Responsive matrix | All required cases pass | NOT TESTED |
| T018 | Keyboard navigation | All controls reachable | NOT TESTED |
| T019 | Contrast | WCAG AA where applicable | NOT TESTED |
| T020 | Reduced motion | Only explicit preference changes motion | NOT TESTED |
| T021 | Cold/warm performance | Comparable measurements and no protected regression | NOT TESTED |
| T022 | Asset manifest | Originals preserved | NOT TESTED |
| T023 | SEO metadata | Correct canonical and metadata | NOT TESTED |
| T024 | Deployment gate | No unauthorized publish | NOT TESTED |
| T025 | Long session | No unexplained memory growth | NOT TESTED |
| T026 | Dark-only policy | No light theme or switcher | NOT TESTED |
| T027 | Canonical URL exactness | Canonical equals `https://hariombalang.netlify.app/`; never a GitHub repo URL | NOT TESTED |
| T028 | Netlify deploy-trigger verification | Repo config inspected; hosting-side trigger verified before any push | NOT TESTED |
| T029 | No unauthorized deployment | No production deploy/release/hosting change without approval | NOT TESTED |
| T030 | No new mobile animation restrictions | Existing mobile caps unchanged; no additional device-based disabling | NOT TESTED |
| T031 | Conditional mobile 3D restoration | Any restoration of computer/13 balls meets parity and feasibility gates | NOT TESTED |
| T032 | No unauthorized file/asset deletion | No source, asset, doc or hidden component deleted without approval | NOT TESTED |
| T033 | Original asset integrity | Original models/textures/images remain byte-identical; variants additive | NOT TESTED |
| T034 | Console cleanliness | Zero unexplained application console errors | NOT TESTED |
| T035 | Genuine-failure-only fallback | Static/fallback never replaces functioning animation | NOT TESTED |
| T036 | Professional content integrity | No fabricated achievements/testimonials; Feedbacks stays hidden | NOT TESTED |
| T037 | Main-branch-only / no destructive Git | Branch `main`; no force push/reset/clean without approval | NOT TESTED |
| T038 | Live resize continuity | No refresh or unnecessary animation/context reset across resizes | NOT TESTED |
| TA01 | Animation A01 | Preserve behavior per animation register | NOT TESTED |
| TA02 | Animation A02 | Preserve behavior per animation register | NOT TESTED |
| TA03 | Animation A03 | Preserve behavior per animation register | NOT TESTED |
| TA04 | Animation A04 | Preserve behavior per animation register | NOT TESTED |
| TA05 | Animation A05 | Preserve behavior per animation register | NOT TESTED |
| TA06 | Animation A06 | Preserve behavior per animation register | NOT TESTED |
| TA07 | Animation A07 | Preserve behavior per animation register | NOT TESTED |
| TA08 | Animation A08 | Preserve behavior per animation register | NOT TESTED |
| TA09 | Animation A09 | Preserve behavior per animation register | NOT TESTED |
| TA10 | Animation A10 | Preserve behavior per animation register | NOT TESTED |
| TA11 | Animation A11 | Preserve behavior per animation register | NOT TESTED |
| TA12 | Animation A12 | Preserve behavior per animation register | NOT TESTED |
| TA13 | Animation A13 | Preserve behavior per animation register | NOT TESTED |
| TA14 | Animation A14 | Preserve behavior per animation register | NOT TESTED |
| TA15 | Animation A15 | Preserve behavior per animation register | NOT TESTED |
| TA16 | Animation A16 | Preserve behavior per animation register | NOT TESTED |
| TA17 | Animation A17 | Preserve behavior per animation register | NOT TESTED |
| TA18 | Animation A18 | Preserve behavior per animation register | NOT TESTED |
| TA19 | Animation A19 | Preserve behavior per animation register | NOT TESTED |
| TA20 | Animation A20 | Preserve behavior per animation register | NOT TESTED |
| TA21 | Animation A21 | Preserve behavior per animation register | NOT TESTED |
| TA22 | Animation A22 | Preserve behavior per animation register | NOT TESTED |
| TA23 | Animation A23 | Preserve behavior per animation register | NOT TESTED |
| TA24 | Animation A24 | Preserve behavior per animation register | NOT TESTED |
| TA25 | Animation A25 | Preserve behavior per animation register | NOT TESTED |
| TA26 | Animation A26 | Preserve behavior per animation register | NOT TESTED |
| TA27 | Animation A27 | Preserve behavior per animation register | NOT TESTED |
| TA28 | Animation A28 | Preserve behavior per animation register | NOT TESTED |
| TA29 | Animation A29 | Preserve behavior per animation register | NOT TESTED |
| TA30 | Animation A30 | Preserve behavior per animation register | NOT TESTED |
| TA31 | Animation A31 | Preserve behavior per animation register | NOT TESTED |

### Phase 05F-B execution summary (integrated React 19 build)

Full suite executed against the active repository production build at `http://localhost:4186/`
(bundle `index-BK7Gb2Q1.js`): 19 unit/component tests + 98 browser tests = 117 PASS, 0 expected/unexpected
failures, 0 skipped. T041 console classification PASS with 0 unexpected entries; T045 WebGL recovery PASS;
T055/T060 Earth rotation and live preference PASS; T056/T059 + C01/C02 all 26 individual ball checks PASS;
T057 timeline light PASS; R01–R19 responsive PASS; T068–T075 browser security PASS.

New permanent test IDs introduced in Phase 05F-A-R2 and retained here: C01 (13 desktop balls individually),
C02 (13 mobile balls), C03 (Tilt tracking/reset), C04 (Tilt reduced motion). These remain candidate IDs until
owner-approved renumbering; traceability is recorded in `docs/Reports/Phase_05FB_Evidence/integration-evidence.md`.

Phase 13A profiling utility acceptance (2026-12-22): `scripts/profile-animations.mjs` is an independent
instrumentation utility, not a regression test. Validation evidence: syntax check PASS; smoke run
(1 desktop run, 3 s, 5 scenarios, 401 samples) PASS; full baseline (5 desktop + 5 mobile runs,
15 s scenarios, 25,484 samples) PASS with 0 errors. Output schema and measurements validated in
`docs/Reports/Phase_13A_Evidence/baseline-validation.md`. T042 (no NaN geometry) and TA28 (stars
changing matrices) both PASS in the 157/157 suite; no animation family is an expected failure.
