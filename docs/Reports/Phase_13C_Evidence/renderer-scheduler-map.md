# Phase 13C Renderer and Scheduler Map

## R3F scheduling (verified in @react-three/fiber 9.8.2 dist/events-98e95d43.cjs.prod.js:8794-8856)
React Three Fiber uses **one global browser requestAnimationFrame loop** (`loop(timestamp)`) that iterates over all registered roots (`_roots.values()`). Multiple `<Canvas>` components therefore do **not** create independent browser rAF loops. Each root is rendered only when `state.frameloop === 'always'` or `state.internal.frames > 0`, with `state.gl.render(state.scene, state.camera)` called once per active root per tick.

Observed rAF wrapper callbacks: 1200 callbacks per 10 s = 2 global rAF callbacks per frame (R3F global loop plus another non-R3F animation loop such as Framer Motion).

## Per-system scheduling

| System | Canvas | frameloop | Continuous? | useFrame | Independent rAF | Render trigger | Stays mounted |
|---|---|---|---|---|---|---|---|
| Stars | 1 | always (default) | YES | `Stars` rotation (zero allocations) | no | every global R3F tick | yes |
| Earth | 1 | always | YES | Drei OrbitControls `update()` (autoRotate) | no | every global R3F tick | yes (Canvas); scene latched via `useNearViewport` |
| 13 balls | 13 | demand + Float `autoInvalidate` | YES (normal motion) | Drei Float + OrbitControls `update()` | no | Float `invalidate` every frame; `DemandLoopKick` on preference resume | yes (Canvas); texture/scene latched via `useNearViewport` |
| Computer | 1 (desktop) | demand | NO (static after load) | Drei OrbitControls `update()` | no | mount / OrbitControls change | desktop only (existing policy) |
| Comet | 0 (CSS) | n/a | CSS animation | none | no | `setTimeout` chain + CSS keyframes | yes |

## Duplicate work analysis

- **Global rAF duplication:** NONE from R3F (single global loop verified in dependency source).
- **Duplicate render calls per root:** NONE (`state.gl.render` called once per active root per tick).
- **Per-frame allocations in project source:** NONE. The only project `useFrame` callback is `Stars.jsx:14-18` which mutates `ref.current.rotation` using scalar subtraction and creates no objects. No `new THREE.Vector*`, `Quaternion`, `Matrix4`, `Euler`, `Color`, array, or object allocation occurs in project `useFrame` callbacks.
- **Unnecessary invalidate calls:** `DemandLoopKick` calls `invalidate(2)` once on mount / preference change (necessary so demand loops resume after reduced motion is turned off). No per-frame redundant invalidation.
- **Redundant controls updates:** Drei `OrbitControls` calls `controls.update()` every frame for all 14 controls instances; required for Earth autoRotate and interaction responsiveness. Replacing Drei controls carries parity risk and was not attempted.
- **CPU per-frame cost (CDP 10 s samples):** Hero ScriptDuration 0.42 s desktop / 0.319 s mobile; Tech 0.803 s / 0.797 s; Contact 0.334 s / 0.596 s. TaskDuration is 9-10 s per 10 s at Tech/Contact while ScriptDuration stays < 1 s — the dominant work is WebGL rasterization/compositing in the software SwiftShader backend, not JavaScript scheduling.

## Resource sharing / renderer architecture decision
Reviewed Phase 07CD conclusion: independent renderers (Strategy A) were retained because shared-renderer alternatives had unresolved parity risks. No broad renderer replacement was integrated. Separate WebGL contexts maintain separate GPU resources even if JS geometry/material objects are shared; no cross-context sharing was introduced.
