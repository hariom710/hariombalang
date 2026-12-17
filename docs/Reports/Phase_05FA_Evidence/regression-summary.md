# Regression summary — Phase 05F-A-R2

## Candidate suite (isolated environment)

| Suite | Count | Result |
|---|---|---|
| Unit / component (`npm run test:unit`, Vitest) | 19 | 19 passed |
| Browser (`npx playwright test`) | 98 | 98 passed (94 original + 4 new candidate-compat) |
| Total | 117 | 117 passed |
| Expected failures | 0 | — |
| Unexpected failures | 0 | — |
| Skipped | 0 | — |

## Test changes (no assertions weakened)

- `tests/e2e/animation-restoration.spec.js` — T055 and T060 resolved the Earth canvas index inside the
  `expect.poll` instead of once before the canvas was sized. The assertions (`ink > 100`, distinct frame hashes)
  are unchanged. Root cause: R3F canvases start at the browser default 300x150; `earthIndex` filtered for
  `500 < width < 900` and returned -1 before sizing completed.
- `tests/e2e/animations.spec.js` — A25 waits 1.5 s after scrolling to the computer canvas so the GLTF scene
  has replaced the loader before the drag baseline is captured. The `before != after` assertion is unchanged.
- `tests/e2e/candidate-compat.spec.js` — 4 new tests:
  - C01: all 13 desktop technology balls individually visible and changing frames.
  - C02: all 13 mobile technology balls render.
  - C03: local Tilt tracks pointer, applies `rotateX`/`scale3d`, and resets on leave.
  - C04: Tilt applies no rotation under reduced motion.

## Animation families

All 31 registered families remain present in source and were exercised by the browser suite. Runtime evidence
includes: Earth rotation and autoroate toggling, 13-ball frame changes (desktop and mobile), Stars matrix changes,
typewriter progression, travelling timeline light, hover/Tilt transforms, and live reduced-motion transitions.
Previously PARTIAL families A04/A06/A22/A24/A25 were not relabelled; they remain PARTIAL in the active register.

## Functional / security areas covered

Sections and navigation, hash navigation, mobile menu, contact-form validation and mocked EmailJS delivery,
in-flight guard, CSP report-only and enforced modes, external-link isolation, WebGL context recovery,
live resize, reduced-motion and live preference changes, and 19 responsive widths (R01–R19).
