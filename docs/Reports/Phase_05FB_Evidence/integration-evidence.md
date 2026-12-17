# Phase 05F-B integration evidence

## Handoff verification

- Source baseline for the verified candidate: `2fbdb25603ca61b770ae4deb54935ab292123952`.
- Subsequent active commits (`a475999`, `f829b7d`) contained documentation and evidence only.
- Candidate directory `C:\Users\Hp\AppData\Local\Temp\opencode\phase05fa` was available and its
  `package.json` / `package-lock.json` hashes matched the saved Phase 05F-A-R2 artifacts exactly.
- The saved patch was used as a review reference; because absolute paths made it non-applicable, the 11 exact
  verified files were copied byte-for-byte and each post-copy hash was confirmed equal to the candidate.

## Owner-change preservation

| Item | Value |
|---|---|
| Pre-existing change | `README.md` — source-code badge link `hariom710/harry-portfolio` → `hariom710/hariombalng` |
| Hash before integration | `FCDF4FD3D704390AA3339A4299565DC0DCB4F9713064E321C28A894595BBAFEA` |
| Hash after integration | unchanged (file never copied, staged or committed) |
| Status at closure | intentionally left unstaged |

## Applied files (all byte-identical to verified candidate)

- `package.json`, `package-lock.json`
- `src/components/Tilt.jsx` (new), `About.jsx`, `Certificates.jsx`, `Experience.jsx`, `Works.jsx`, `Loader.jsx`
- `tests/e2e/animation-restoration.spec.js`, `tests/e2e/animations.spec.js`, `tests/e2e/candidate-compat.spec.js` (new)

No configuration files, deployment files, assets or other source files were changed.

## Active dependency tree (`npm ci`, exit 0)

| Package | Version |
|---|---|
| react / react-dom | 19.3.1 / 19.3.1 |
| three | 0.180.0 |
| @react-three/fiber | 9.8.2 |
| @react-three/drei | 10.7.9 |
| maath | 0.10.8 |
| framer-motion | 12.43.0 |
| react-vertical-timeline-component | 4.0.0 |
| react-intersection-observer | 9.16.0 |
| prop-types | 15.8.1 |
| @monogrid/gainmap-js | 3.7.5 |
| three-mesh-bvh | 0.8.3 |
| vite / vitest | 8.4.4 / 5.1.2 |
| react-router-dom | 7.18.8 (declared `^7.18.7`) |

`npm ls` exit 0; 0 nested React 18 entries; `react-tilt` absent from tree and lockfile;
timeline `postinstall` absent; gainmap peer `three >= 0.159.0` satisfied.

## Active issue closure evidence

| Issue | Evidence in active app |
|---|---|
| gainmap/three peer | npm ls valid; three 0.180.0 >= 0.159; build PASS |
| BatchedMesh warning | No `IMPORT_IS_UNDEFINED` in active build output |
| React #525 (legacy element / nested React 18) | 0 nested React 18; smoke + T041 pass |
| Loader `removeChild` page error | Stable portal in `Loader.jsx`; T041 reports 0 unexpected entries |
| react-tilt peer conflict | Package absent; local `Tilt.jsx` with PropTypes; C03/C04 pass |
| Timeline risky postinstall | `react-vertical-timeline-component@4.0.0` has no `postinstall` script |
| SBOM dependency-tree failure | `npm sbom --sbom-format=cyclonedx` exit 0, 474 components |

## Security (active)

- `npm audit --json`: 7 moderate, 0 high, 0 critical.
- `npm audit --omit=dev --json`: 0 vulnerabilities.
- Compared with Phase 05E baseline (13 moderate, 1 production moderate): improvement without suppressions.
- Remaining development advisories are carried to Phase 05H/05I; no claim of complete security.

## Asset preservation

112 files under `public/` and `src/assets/`: **112 identical, 0 different, 0 missing** versus the verified candidate baseline.

## Build

- `npm run build` exit 0; bundle `index-BK7Gb2Q1.js`; build time 4.24 s under concurrent browser-suite load
  (historical candidate reference 1.35–1.61 s; timing is not an acceptance threshold).
- Only advisory: chunks larger than 500 kB (unchanged class; threshold not raised).
- No BatchedMesh, Clock, PCFSoftShadowMap, missing-import or unresolved-dependency warnings.
- Lint: 136 problems (109 errors, 27 warnings), unchanged from baseline.
