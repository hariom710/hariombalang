# Testing Master Specification

Version 1.0 | 2026-12-15 | Planning baseline `a7af6ffc2f3fb9d994074609d1bad42278a11597`

## Authority and evidence

Repository: `hariom710/hariombalang`, branch `main`; owner-confirmed production URL: https://hariombalang.netlify.app/. Read root `AGENTS.md` v1.2 and `FRONTEND_MASTER_SPECIFICATION.md`. Latest explicit owner instructions prevail over historical recommendations. Source: supplied frontend specification v1.0 and Phase 00 discovery report; their VERIFIED labels mean reported verification by OpenCode, not independent execution here. Revalidate against current checkout. All new methods and targets are proposals unless explicitly approved.

Preserve every existing animation, feature, original asset and file; no deletion, static 3D substitution, new mobile restrictions, quality reduction or light/theme switching. Reduced motion only on explicit visitor preference. No production deployment or deployment-triggering push without approval. Record before/after evidence, failures and rollback.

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

## SECTION 38 — Performance measurement methodology

Governing project-level targets are defined in `AGENTS.md` §16 (v1.2). Detailed measurement conditions, additional engineering metrics and acceptance procedures are defined in `PERFORMANCE_MASTER_SPECIFICATION.md` §38. This file does **not** re-declare target values; cross-reference the authoritative sources instead. Targets are proposals, not achievements; no target may be represented as measured without evidence. Laboratory metrics are distinct from real-user Core Web Vitals. **Animations are never sacrificed to hit targets.**

---

## Harness design

Evaluate Vitest and React Testing Library for pure utilities and components; Playwright for real browser navigation, canvas interactions and responsive tests; axe for automated accessibility; Lighthouse and browser traces for performance. Mock EmailJS and avoid real submissions. Use production preview for performance and separate deterministic visual fixtures from live motion tests. Record browser versions, seeds, timestamps and artifacts.

## Phase 02 subphases (established in Phase 02A)

- **02A — Infrastructure and representative smoke tests (COMPLETE):** Vitest 0.34.6 + React Testing Library 14.3.1 + jsdom 24.1.3 for unit/component tests; Playwright 1.49.1 using installed Chrome (`channel: chrome`) for browser smoke tests. Test stack is dev-only; no application dependency was upgraded.
- **02B — Functional, responsive and interaction coverage (PENDING):** implement the remaining functional and responsive cases from the 88-case register, including FE-I-27/28/29 regression cases.
- **02C — Animation and WebGL regression coverage (PENDING):** assertion-level A01–A31 checks, WebGL context/loss instrumentation, reduced-motion scenario.
- **02D — Visual, accessibility and performance baseline coverage (PENDING):** visual regression, axe/Lighthouse, cold/warm performance medians.

### Test structure

```
tests/setup.js                 test-only browser API mocks + jest-dom
tests/unit/                    deterministic pure-utility tests
tests/component/               React component rendering/interaction tests
tests/e2e/                     Playwright real-browser smoke/regression tests
```

Generated artifacts are ignored via `.gitignore`: `coverage/`, `playwright-report/`, `test-results/`, `.playwright-mcp/`.

### Verified commands

| Command | Purpose |
|---|---|
| `npm run test:unit` | Vitest unit + component tests (jsdom) |
| `npm run test:watch` | Vitest watch mode |
| `npm run test:e2e` | Playwright smoke tests against local production preview |
| `npm test` | Combined unit then e2e run |

`playwright.config.js` builds and previews locally on `http://localhost:4174` using installed Chrome; it does not depend on production services. EmailJS requests are intercepted in browser tests. All 88 planned cases remain pending except the smoke subset covered in Phase 02A.

## Phase 02B execution (COMPLETE)

Implemented test files: `tests/e2e/helpers.js` (reusable geometry/readiness helpers), `functional.spec.js` (rendering, links, navigation, contact safety), `responsive.spec.js` (R01–R19 parameterized layout basics), `known-defects.spec.js` (FE-I-27/28/29/30 expected-failure regressions, T039/T040), `tests/component/Contact.test.jsx` (mocked EmailJS success/failure/validation).

Results: 7 unit/component PASS; 49 browser tests executed — 37 PASS and 12 issue-linked expected failures (FE-I-27 ×1, FE-I-28 ×1, FE-I-29 ×1, FE-I-30 ×9). No unexpected passes or infrastructure failures after two targeted test corrections (RTL cleanup registration; defect assertions aligned to measured viewport/section bounds). Contact delivery remains NOT TESTED; all external EmailJS calls are intercepted or mocked.

Expected-failure policy: each known-defect test asserts intended behavior, references its FE-I ID and removal condition, and is distinguishable from real passes. An unexpected pass is reported as a failure until the test model is corrected, as occurred during Phase 02B diagnosis. No animation or rendering was disabled for test speed.

Deferred to 02C/02D: A01–A31 timing/visual behavior, WebGL lifecycle and context recovery, visual baselines, accessibility certification and performance budgets.

Owner-reported console errors (F12) were recorded in Phase 02B and mapped to FE-I-01/FE-I-02/FE-I-18; targeted geometry, console, texture and context-lifecycle regressions T041–T045 were implemented in Phase 02C. Root-cause fixes belong to Phase 03, renderer architecture evaluation to Phase 07 and final graphics parity verification to Phase 19. Automated viewport resize is an analogous trigger, not a claim of F12 docking equivalence.

Phase 02C added `tests/unit/starsGeometry.test.js`, `tests/e2e/animations.spec.js` and `tests/e2e/graphics.spec.js`, plus CDP-backed console collection and deterministic pixel/transform sampling helpers. Combined suite: 76 unique tests; 58 normal PASS and 18 issue-linked expected failures. Default motion was never disabled; reduced motion is a separate explicit scenario. Detailed evidence: `docs/Reports/Phase_02C_Evidence/tests-summary.json`, `webgl-lifecycle.json`.

Phase 02D established visual, accessibility and performance baselines without new dependencies. Evidence: `docs/Reports/Phase_02D_Evidence/` (visual screenshots, Lighthouse, DOM accessibility checks, four loading conditions ×3 runs, stability sampling and animation-gap observations). Lighthouse: accessibility 0.85, best-practices 1.0, SEO 1.0; performance score unavailable from the tool. Combined suite remained 76 unique tests with 58 normal PASS and 18 issue-linked expected failures. OD-10 governs end-of-phase commits and conditional pushes.

Phase 03D added `tests/e2e/accessibility.spec.js` (landmarks, link names, contrast, keyboard focus) and reduced-motion/live-preference and direct-hash regressions. Evidence: `docs/Reports/Phase_03D_Evidence/` (Lighthouse accessibility 1.0, DOM checks, reduced-motion and functional JSON). Combined suite: 84 unique tests (11 unit + 73 browser) with 83 normal PASS and 1 expected failure (FE-I-18), 0 unexpected, 0 skipped. Default motion was never disabled.

Phase 04A verified compatible dependency remediation with `npm ci --dry-run`, the full 84-test suite, production build and existing lint. Evidence: `docs/Reports/Phase_04A_Evidence/` (audit before/after, advisory diff, remediation matrix, verification summary). TA28 selection was stabilized with an exact stars-canvas selector and sampling; expected-failure semantics unchanged.

Phase 03E replaced presence-only animation assertions with rendered-frame evidence: T055–T061 cover Earth auto-rotation, 13 animated balls on desktop and mobile, travelling timeline light, typewriter progression, live preference transitions and responsive animation coverage. T045 was converted to a normal pass only after 3/3 visible context-recovery trials for both ball and Earth. Evidence: `docs/Reports/Phase_03E_Evidence/`.

Phase 04B added unit validation coverage and mocked EmailJS browser tests for invalid input, exact payload, duplicate clicks, provider rejection and network failure. All external EmailJS calls were intercepted; no real message was sent. Existing component tests were updated to assert accessible inline feedback instead of `alert()` without weakening their checks. Evidence: `docs/Reports/Phase_04B_Evidence/`.

Phase 04C added report-only and enforced CSP verification against a local production-build header server (`tools/security-preview.mjs`), with tests for resource loading, prohibited inline script/external image, opener isolation, framing, permissions, MIME types and mocked contact submission under policy. Evidence: `docs/Reports/Phase_04C_Evidence/`.

Phase 04D performed verification only: fresh audits, signature check, isolated clean install, byte-for-byte build comparison, SPDX fallback generation and a full 113-test regression rerun. No test was added or weakened. Evidence: `docs/Reports/Phase_04D_Evidence/`.

Phase 05E upgraded React/React DOM 18.2.0 → 18.3.1. All 113 tests pass unchanged; a fresh Vite dev server produced no React deprecation warnings. React 19 and graphics compatibility remain planned for Phase 05F with a proof-of-concept gate.

Phase 05D upgraded react-router-dom to 7.18.7. All 113 tests pass unchanged; navigation baseline and post-migration evidence (direct hash, refresh, back/forward, mobile menu, animation continuity) is in `docs/Reports/Phase_05D_Evidence/`. No test was added or weakened.

Phase 05B+05C migrated Vitest 0.34.6 to 5.1.2, jsdom 24.1.3 to 28.1.0 and Testing Library to React 16.3.3 / DOM 10.4.2 / jest-dom 8.0.0. All 19 unit/component and 94 browser tests pass unchanged; no assertion was weakened. Evidence: `docs/Reports/Phase_05BC_Evidence/`.

Phase 05A is research only. It defines migration testing gates for 05B–05I: peer resolution, clean install, targeted tests, full 113-test suite, build, lint, security reassessment, enforced CSP and animation/responsive parity. No test was changed. Evidence: `docs/Reports/Phase_05A_Evidence/`.

## Gate policy

Use TEST_CASE_REGISTER, RESPONSIVE_TEST_REGISTER and ANIMATION_PRESERVATION_REGISTER. PASS requires executed evidence; FAIL is observed mismatch; BLOCKED is an identified obstacle; NOT TESTED is unexecuted; NOT APPLICABLE needs justification. Known baseline defects remain visible, not suppressed. Do not update snapshots simply to conceal regression. CI must not deploy production. Require all mandatory cases before release.

Phase 05F-B: 117 tests (19 unit + 98 browser) executed against the active production build on port 4186 via a
temporary config; permanent Playwright config unchanged. Three timing-only test corrections were integrated from
the verified candidate (Earth index polling in T055/T060, A25 GLTF readiness) with assertions unchanged, plus
four new regression tests C01–C04. No test was deleted or skipped.
