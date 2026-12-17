# Graphics warning comparison — Phase 05F-A-R2

| Item | Baseline (active main, React 18.3.1) | Candidate (isolated, React 19.3.1) | Status |
|---|---|---|---|
| `ERESOLVE` peer conflict | n/a | None after `npm pkg delete dependencies.react-tilt` + clean install | RESOLVED |
| gainmap-js / three peer (`three >= 0.159`) | MISMATCH (gainmap 3.7.5 with three 0.155.0) | three 0.180.0 satisfies >= 0.159 | RESOLVED |
| Rolldown `IMPORT_IS_UNDEFINED` BatchedMesh warning | Present with three 0.155 / three-mesh-bvh 0.7.8 | Absent with three 0.8.3 / three 0.180.0 | RESOLVED |
| `THREE.Clock` deprecation warning | Absent | Absent (three 0.180.0 predates r183 deprecation) | AVOIDED |
| `PCFSoftShadowMap has been removed` warning | Absent | Absent (three 0.180.0 predates r186 warning) | AVOIDED |
| `Objects are not valid as a React child` / React #525 (legacy element) | Absent | Occurred with timeline v3 + nested React 18; fixed by timeline v4.0.0 which supports React 19 | RESOLVED |
| `removeChild` page error from drei `Html` loader | Absent | Occurred with drei 10.7.9 after `onCreated` changed the Html target; fixed by stable `portal` in `Loader.jsx` | RESOLVED |
| Unexpected console entries (T041) | 0 | 0 after fixes | PASS |

## Decision on three.js version

The originally proposed `three@0.187.0` was installed and built successfully, but it emitted two new console warnings
(`THREE.Clock` deprecated since r183, `PCFSoftShadowMap has been removed` since r186). Because the repository's
T041 console-classification test treats any new warning as unexpected, and because three@0.180.0 is the newest
release that avoids both warnings while satisfying the gainmap-js (>=0.159), drei (>=0.159) and R3F (>=0.156) peer
requirements, the candidate uses **three@0.180.0**. This is a deliberate, evidence-based choice to preserve visual
behavior (shadow rendering) and a clean console, not an arbitrary downgrade.

## Official references consulted

- React 19 error #525 / invalid legacy element: local React 19 development build source (`react-dom-client.development.js`, `throwOnInvalidObjectTypeImpl`).
- React Three Fiber 9.8.2 published peer ranges and Canvas source (`react-three-fiber.esm.js`, insertion-effect cleanup).
- drei 10.7.9 `Html.js` target/root lifecycle and npm peer metadata.
- three.js r155/r159/r170/r180/r183/r185/r186/r187 source (`WebGLShadowMap.js`, `Clock.js`) via unpkg.
- npm registry metadata for `react-vertical-timeline-component@4.0.0` and `react-intersection-observer@9.x`.
