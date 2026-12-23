# Phase 13C Bottleneck Register

Classification: CONFIRMED (measured root cause), PROBABLE (strong evidence), UNVERIFIED (hypothesis), REJECTED (not a bottleneck / unsafe), NOT A BOTTLENECK.

| ID | System | Observed evidence | Classification | Root cause | Disposition |
|---|---|---|---|---|---|
| P13C-B01 | WebGL rendering workload (15-16 contexts) | Contact 10 s: TaskDuration 10.049 s desktop / 9.939 s mobile, ScriptDuration 0.334 s / 0.596 s; rAF ticks 438/10 s desktop (~22 fps effective with 2 global rAF callbacks), 946/10 s mobile (~47 fps); 29 draws/frame across 15-16 contexts | CONFIRMED | Software SwiftShader rasterization/compositing of 15-16 required continuous WebGL canvases; all 13 balls, Earth, and Stars must remain animated | NO CHANGE REQUIRED under Phase 13C restrictions (cannot reduce context count, DPR, antialias, star/ball count, or animation; shared renderer rejected for parity risk — carry to Phase 13D/architecture investigation) |
| P13C-B02 | 13 technology ball rendering | Tech 10 s: TaskDuration 9.23 s / 8.746 s, ScriptDuration 0.803 s / 0.797 s; 2 draws/frame/ball (26 draws/frame total); 112×112 contexts; zero per-frame JS allocations in project code | CONFIRMED | Required per-ball Float animation in 13 independent contexts under software rasterizer | NO CHANGE REQUIRED — no redundant JS work; isolated shared-Canvas PoC deferred due to Phase 07 parity findings |
| P13C-B03 | Contact Earth rendering | Contact Earth 1 draw/frame (222/222 desktop, 458/458 mobile); no custom `useFrame`; `useGLTF` cached; OrbitControls autoRotate required; ContactForm isolation already prevents form-typing re-renders (Phase 13B) | NOT A BOTTLENECK (JS) | Earth-specific JS is minimal; cost is context compositing under SwiftShader | NO CHANGE REQUIRED |
| P13C-B04 | Computer rendering | 0 draw calls during 5 s hero steady state (demand frameloop static); model loaded via cached `useGLTF` | NOT A BOTTLENECK | Demand rendering already avoids continuous computer work | NO CHANGE REQUIRED |
| P13C-B05 | Stars rendering | 1 draw/frame; `createStarPositions()` memoized once (1666 points / 4998 Float32Array values); `useFrame` mutates rotation with scalar delta subtraction, zero allocations | NOT A BOTTLENECK | Already static buffer + object rotation | NO CHANGE REQUIRED |
| P13C-B06 | Per-frame object allocation in `useFrame` | Source scan of all `src/**/*.jsx` and `src/**/*.js`: only one project `useFrame` (`Stars.jsx`), zero `new THREE.Vector*/Quaternion/Matrix4/Euler/Color` allocations | REJECTED (not present) | No allocation hotspot exists | NO CHANGE REQUIRED |
| P13C-B07 | `preserveDrawingBuffer: true` overhead | Set on Ball, Earth, Computer canvases; required by `tests/e2e/helpers.js:68` `canvas.toDataURL()` motion sampling | REJECTED (unsafe) | Removing would break animation-motion regression tests and canvas capture | REJECTED — required for verification and preservation |
| P13C-B08 | GPU timing availability | `EXT_disjoint_timer_query_webgl2` = false on SwiftShader WebGL2 contexts | BLOCKED | Software backend does not expose GPU timer queries | Report NOT TESTED / BLOCKED; CPU timing not substituted for GPU timing |

## Summary
- CONFIRMED: 2 (software WebGL compositing workload, ball rendering cost — both inherent to required visuals)
- NOT A BOTTLENECK: 3 (Earth JS, Computer, Stars)
- REJECTED: 2 (per-frame allocation not present; preserveDrawingBuffer removal unsafe)
- BLOCKED: 1 (GPU timer query unavailable)
- Accepted production-source rendering changes: 0
