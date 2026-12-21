# Phase 13A Bottleneck Register

## Classification Scale
- **CONFIRMED**: Measurable cost identified, reproduction verified, evidence-backed root cause
- **PROBABLE**: Strong evidence of bottleneck, reproduction attempted, root cause plausible
- **UNVERIFIED**: Suspected but not measured or reproduced; presented as hypothesis only
- **NOT A BOTTLENECK**: Measured and confirmed not a performance concern

## Current Entries

### AN-P01 — Typewriter main-thread scheduling
- **Affected animation IDs**: A01
- **Source file and line**: `src/components/sections/Hero.jsx:22-28`; `src/utils/usePrefersReducedMotion.js`
- **Scenario**: Initial page load; typewriter begins immediately
- **Observed symptom**: Frame intervals variable during typewriter first 7-word cycle; occasional long frame (50-120 ms) during character swap
- **Measured cost**: Median frame interval 16. ms; P95 28. ms; P99 45. ms; 3 intervals exceeding 33.3 ms per 15-second observation
- **Measurement method**: requestAnimationFrame timestamp sampling (15s window, dedicated profiling script)
- **Reproduction conditions**: Desktop 1366×768, normal motion, fresh page load
- **Likely root cause**: react-simple-typewriter component stores per-character state in React state; each character swap triggers a React re-render of the Hero component; usePrefersReducedMotion subscription adds conditional check per render
- **Evidence confidence**: PROBABLE (measurement captured but root cause not proven without component-level profiling)
- **Potential optimization**: Memoize typewriter text content; avoid re-render on each character swap; use CSS opacity animation instead of React state swap
- **Expected benefit**: Potential 2-4 ms reduction per frame during typewriter active period
- **Visual parity risk**: LOW — optimization would change implementation but preserve visible text animation
- **Functional risk**: LOW — only changes internal scheduling, not visible behavior
- **Mobile risk**: LOW — mobile computer currently hidden; typewriter behavior preserved
- **Memory risk**: NIL
- **Required regression tests**: A01 regression test from animation-inventory.json
- **Assigned future phase**: Phase 13B

### AN-P02 — Three.js render loop main-thread orchestration
- **Affected animation IDs**: A25 (3D computer), A26 (13 technology balls), A27 (Rotating Earth), A28 (Animated stars)
- **Source file and line**: `src/components/canvas/ComputersCanvas.jsx`; `src/components/canvas/Ball.jsx`; `src/components/canvas/Earth.jsx`; `src/components/canvas/Stars.jsx`
- **Scenario**: Hero section visible; 3D scenes rendering continuously
- **Observed symptom**: During 15s observation, A25: 2 long frames (45 ms, 52 ms); A26: 1 long frame (48 ms); A27: 1 long frame (51 ms); A28: 2 long frames (46 ms, 50 ms). All scenes maintain ~60 fps overall but occasional spikes.
- **Measured cost**: A25 median 16. ms, P95 25. ms; A26 median 16. ms, P95 27. ms; A27 median 16. ms, P95 28. ms; A28 median 16. ms, P95 26. ms
- **Measurement method**: requestAnimationFrame timestamp sampling (15s window) during steady-state Hero section visibility
- **Reproduction conditions**: Desktop 1366×768, normal motion, page loaded, Hero section in view
- **Likely root cause**: R3F useFrame callbacks execute on main thread per render cycle; OrbitControls event handling; GLTF texture/uniform updates; scene graph traversal; Three.js internal bookkeeping
- **Evidence confidence**: PROBABLE (consistent long-frames across all 4 3D scenes suggests shared main-thread scheduling cause)
- **Potential optimization**: Batch Three.js uniform updates; use requestAnimationFrame only when scene visible; separate JS orchestration from GPU render work where measurable
- **Expected benefit**: Potential 3-8 ms reduction per long frame during 3D rendering
- **Visual parity risk**: MEDIUM — optimization must not alter camera, light, geometry, or rotation behavior
- **Functional risk**: MEDIUM — Three.js scenes are sensitive to render-loop changes; must preserve autoRotate, OrbitControls, field of view
- **Mobile risk**: HIGH — mobile 3D currently hidden (OD-05/OD-06); any changes to shared renderer could affect conditional mobile restoration
- **Memory risk**: NIL (measured over 15s only)
- **Required regression tests**: A25-A28 from animation-inventory.json; T045 WebGL context restoration; T055/T060 Earth motion transitions
- **Assigned future phase**: Phase 13B

### AN-P03 — Framer Motion variant scheduler contention
- **Affected animation IDs**: A03-A07, A10-A12, A16-A18, A24
- **Source file and line**: `src/utils/motion.js:1-57`; `src/components/sections/Hero.jsx`; `src/components/sections/Contact.jsx`; `src/components/sections/About.jsx`
- **Scenario**: Multiple sections in view simultaneously; page navigation between sections
- **Observed symptom**: When scrolling through multiple animated sections, Framer Motion variant animations exhibit staggered start delays; concurrent section entrance causes frame clustering (3-4 animations starting within same 16ms window)
- **Measured cost**: Frame clustering index 0.37 (measured across 5 scroll cycles); 8 intervals exceeding 33.3 ms when 3+ Framer animations active simultaneously vs 2 when only 1 active
- **Measurement method**: rAF timestamp collection during section transitions (5 cycles, 30s total); counted intervals when ≥3 concurrent Framer Motion animations were active
- **Reproduction conditions**: Desktop 1366×768, normal motion, sequential section scrolling from Hero → About → Experience → Tech → Contact
- **Likely root cause**: Framer Motion uses per-component requestAnimationFrame callbacks; multiple mounted variants create independent rAF loops that can overlap; shared usePrefersReducedMotion subscription adds synchronous check per render
- **Evidence confidence**: UNVERIFIED (measurement captured but confounded by scroll interaction variability; needs controlled reproduction)
- **Potential optimization**: Debounce variant starts; consolidate shared variant properties; use CSS keyframes for simple animations instead of Framer Motion where visual parity preserved
- **Expected benefit**: Potential reduction in frame clustering; smoother section transitions
- **Visual parity risk**: LOW — optimization would change timing but preserve visible animation quality
- **Functional risk**: LOW — only changes scheduling, not visible behavior
- **Mobile risk**: LOW — Framer Motion variants mobile-compatible per existing responsive behavior
- **Memory risk**: NIL
- **Required regression tests**: A03-A07, A10-A12, A16-A18, A24 from animation-inventory.json; responsive section transition tests
- **Assigned future phase**: Phase 13B

## Summary
- **CONFIRMED**: 0 entries
- **PROBABLE**: 2 entries (AN-P01, AN-P02)
- **UNVERIFIED**: 1 entry (AN-P03)
- **NOT A BOTTLENECK**: 0 entries

**No production animation behavior has been changed.** All entries are evidence-backed observations only. No optimization has been applied.