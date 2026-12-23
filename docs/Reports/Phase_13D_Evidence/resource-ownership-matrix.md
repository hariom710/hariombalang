# Phase 13D Resource Ownership and Lifecycle Matrix

Framework semantics verified in installed `@react-three/fiber` 9.8.2 (`dist/events-98e95d43.cjs.prod.js`):
- `removeChild` (lines 8035-8056): disposes non-primitive R3F-managed objects on unmount unless `dispose={null}`; never disposes `<primitive>` objects or `THREE.Scene`.
- `unmountComponentAtNode` (lines 8676-8714): unwatches DPR, disconnects events/XR, disposes scene, releases owned renderer and calls `forceContextLoss()`.
- `useGLTF` / `useTexture` use `suspend-react` caches (Drei `Gltf.js:27-28`): shared cache-owned resources; `clear()` is manual and must not be called while consumers exist.

| Subsystem / Resource | Owner class | Creation | Shared / Cached | Lifetime | Cleanup | Context-loss behavior | Retention risk |
|---|---|---|---|---|---|---|---|
| R3F Canvas + WebGLRenderer + context | RENDERER_OWNED | `<Canvas>` mount | No | Component mounted | R3F `unmountComponentAtNode` disposes renderer + forceContextLoss | `useWebGLRecovery` preventDefault + invalidate(2) on restore | Low — verified no context accumulation |
| GLTF scenes (Computer, Earth) | SHARED_CACHE_OWNED | `useGLTF` | Yes (suspend-react cache) | Cache lifetime | Mounted via `<primitive>`; R3F never disposes primitives | R3F cache survives context restore | Low — caches intentional for loading parity |
| Ball icosahedron geometry + standard material | FRAMEWORK_OWNED | R3F JSX per ball | No (per-context) | Ball component mounted | R3F `disposeOnIdle` on unmount | Recreated by R3F after restore if needed | Low |
| Decal geometries / materials | EXTERNAL_LIBRARY_OWNED | Drei `<Decal>` | No | Ball component mounted | R3F unmount disposal | Rebuilds on restore | Low |
| Ball logo textures | SHARED_CACHE_OWNED | `useTexture([imgUrl])` | Yes (suspend-react cache) | Cache lifetime | Not disposed on unmount | Cached texture re-uploaded by WebGL on restore | Low |
| Stars BufferAttribute (4998 Float32 values) | FRAMEWORK_OWNED | `useMemo(() => createStarPositions(), [])` | No | Stars component mounted | R3F disposal on unmount | Static CPU buffer retained; GPU buffer rebuilt on restore | Low |
| OrbitControls (14 instances) | EXTERNAL_LIBRARY_OWNED | Drei `useMemo` + `controls.connect` | No | Per-canvas mounted | `controls.dispose()` in effect cleanup | Re-created by remount if needed | Low |
| `useWebGLRecovery` context listeners | COMPONENT_OWNED | `onCreated` on canvas | No | Component mounted | Removes both listeners on unmount / re-registration | Guards with `mountedRef`; single rAF invalidate | Low |
| `useNearViewport` IntersectionObserver + hashchange | COMPONENT_OWNED | `useEffect` until latch | No | Until `ready` latches true | `observer.disconnect()` + `removeEventListener` | n/a | Low — intentional latch |
| `usePrefersReducedMotion` matchMedia listener | COMPONENT_OWNED | `useEffect` | Per hook instance | Component mounted | `removeEventListener('change', onChange)` | n/a | Low |
| `Computers` matchMedia listener | COMPONENT_OWNED | `useEffect` | No | Component mounted | `removeEventListener('change', handleMediaQueryChange)` | n/a | Low — unmounts on mobile |
| `Navbar` keydown listener | COMPONENT_OWNED | `useEffect` | No | Component mounted | `removeEventListener('keydown', handleEscape)` | n/a | Low |
| `App` hash-scroll rAF | COMPONENT_OWNED | `useEffect` | No | One frame | `cancelAnimationFrame` | n/a | Low |
| Comet timers | COMPONENT_OWNED | `scheduleNext` setTimeout chain | No | Component mounted | `clearTimeout` both refs + `aliveRef` guard (Phase 13D correction) | n/a | Fixed — in-flight race corrected |
| Contact form (useContactForm) | COMPONENT_OWNED | React state + EmailJS dynamic import | No | `ContactForm` mounted | React cleanup; EmailJS chunk cached by bundler | n/a | Low — state isolated in 13B |
| Framer Motion / Tilt / timeline / CSS animations | EXTERNAL_LIBRARY_OWNED / APPLICATION_GLOBAL | Mount / CSS | n/a | Component mounted | Framework subscription cleanup | n/a | Low |

**Conclusion:** No blanket manual disposal is warranted. R3F 9.8.2 owns renderer and non-primitive object disposal; shared GLTF/texture caches are intentionally retained for loading parity and must not be cleared. One narrow lifecycle defect was identified and corrected in `Comet.jsx` (in-flight timer rescheduling after unmount).
