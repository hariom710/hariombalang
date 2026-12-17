# Dependency migration matrix — Phase 05F-A-R2

| Package | Baseline (active `main`) | Candidate (isolated) | Change |
|---|---|---|---|
| react | 18.3.1 | 19.3.1 | major upgrade |
| react-dom | 18.3.1 | 19.3.1 | major upgrade |
| three | 0.155.0 | 0.180.0 | upgrade (peer-driven; avoids r183/r186 warnings) |
| @react-three/fiber | 8.13.6 | 9.8.2 | major upgrade |
| @react-three/drei | 9.122.0 | 10.7.9 | major upgrade |
| maath | 0.7.0 | 0.10.8 | upgrade |
| framer-motion | 10.15.0 | 12.43.0 | major upgrade |
| react-router-dom | 7.18.7 | 7.18.7 (resolved 7.18.8) | patch resolution |
| react-vertical-timeline-component | 3.6.0 | 4.0.0 | major upgrade (React 19 peer; removes risky postinstall) |
| react-intersection-observer (transitive) | 8.34.0 (nested React 18) | 9.16.0 (React 19 peer) | major upgrade, removes nested React 18 |
| three-mesh-bvh (transitive) | 0.7.8 | 0.8.3 | upgrade |
| @monogrid/gainmap-js (transitive) | 3.7.5 | 3.7.5 | unchanged; peer now satisfied |
| react-tilt | 1.0.2 | REMOVED | replaced by local `src/components/Tilt.jsx` |
| prop-types | transitive only | 15.8.1 (declared) | added as direct dependency for local Tilt |
| vite / vitest / plugin-react | 8.4.4 / 5.1.2 / 6.3.1 | unchanged | none |
| Testing Library / jsdom | 16.3.3 / 10.4.2 / 8.0.0 / 28.1.0 | unchanged | none |

## Significant transitive changes

- `react-intersection-observer` 8.34.0 → 9.16.0: removes the nested `react@18.3.1` that caused React error #525
  ("A React Element from an older version of React was rendered").
- `three-mesh-bvh` 0.7.8 → 0.8.3: part of resolving the BatchedMesh build warning.
- `react-vertical-timeline-component@4.0.0` no longer runs the `postinstall` script
  (`node lib/post_install.js`) that Phase 04D flagged as risky.

## Forbidden techniques — confirmation

No `--force`, `--legacy-peer-deps`, `npm audit fix --force`, dependency overrides, manual lockfile edits,
or third-party source modifications were used in the final candidate. (A temporary diagnostic edit to a
Vite pre-bundle during investigation was reverted before the final build.)
