# Phase 05F-B integration handoff — Phase 05F-A-R2 candidate

## Scope

Phase 05F-A-R2 produced a reproducible, isolated candidate. **No active application source, manifest, lockfile,
configuration, dependency installation or asset was changed.** Do not begin Phase 05F-B without the owner's
visual review of the two preview URLs in the completion report.

## Reproducible artifacts

All under `docs/Reports/Phase_05FA_Evidence/`:

- `candidate-package.json` — exact candidate manifest.
- `candidate-package-lock.json` — exact regenerated lockfile.
- `candidate-source.patch` — unified diff of the six candidate source files and two test files.
- `candidate-compatibility-matrix.json` — versions, peers and resolution evidence.
- `dependency-migration-matrix.md` — before/after dependency matrix.
- `graphics-warning-comparison.md` — warning resolution and version rationale.
- `security-and-build-comparison.md` — audit, build and performance observations.
- `regression-summary.md` — test counts and test-change rationale.
- `screenshots/` — 15 baseline/candidate screenshots including mobile.

## Integration steps (Phase 05F-B only)

1. Start from active `main` at `2fbdb25603ca61b770ae4deb54935ab292123952`.
2. Replace `package.json` and `package-lock.json` with the candidate artifacts.
3. Delete the `react-tilt` dependency declaration (already absent in the candidate manifest).
4. Apply `candidate-source.patch`.
5. Run `npm ci` (normal resolution; no `--force`, no `--legacy-peer-deps`).
6. Run `npm run build`, `npm run test:unit`, `npx playwright test`, `npm run lint`, `npm audit --json`,
   `npm audit --omit=dev --json`.
7. Re-run the owner visual comparison and animation checks after integration.
8. Commit only after the full suite passes in the active repository.

## Required source changes (summary)

| File | Change |
|---|---|
| `src/components/Tilt.jsx` (new) | Local behavior-preserving Tilt (45deg, scale 1, 450 ms, perspective 1000px, reset on leave, reduced-motion max=0), with PropTypes. |
| `src/components/About.jsx` | Tilt import `react-tilt` → `./Tilt`. |
| `src/components/Certificates.jsx` | Tilt import `react-tilt` → `./Tilt`. |
| `src/components/Experience.jsx` | Tilt import `react-tilt` → `./Tilt`. |
| `src/components/Works.jsx` | Tilt import `react-tilt` → `./Tilt`. |
| `src/components/Loader.jsx` | Stable `portal` for drei `Html`; preserves loader appearance and avoids duplicate DOM removal. |
| `tests/e2e/animation-restoration.spec.js` | Poll Earth canvas index inside the assertion (race fix; assertions unchanged). |
| `tests/e2e/animations.spec.js` | A25 waits for the computer GLTF scene before sampling the drag baseline (assertion unchanged). |
| `tests/e2e/candidate-compat.spec.js` (new) | 4 candidate regression tests. |

## Rollback

Restore the original manifests/lockfile and the eight source/test files from `main`; run `npm ci`.
No asset, configuration or deployment change is involved.

## Known limitations for Phase 05F-B

- Owner visual approval is not yet recorded.
- A04/A06/A22/A24/A25 remain PARTIAL in the active animation register.
- Physical mobile devices, Firefox/WebKit, HTTPS/HSTS/COOP/COEP/CORP and real production hosting are NOT TESTED.
- three@0.180.0 was chosen over 0.187.0 to avoid new console warnings; revisiting 0.187+ would require
  handling Clock/Timer and shadow-map changes with visual parity evidence.
- Bundles are larger than baseline; no optimization was attempted in this phase.
