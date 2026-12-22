# Phase 07 Execution Report — Graphics & GPU Optimization (Preserve-All-Motion Mode)

**Date:** Mon Dec 14 2026  
**Worktree:** `C:\Users\Hp\.local\share\opencode\worktree\77bbfd\mighty-rocket`  
**Branch:** `portfolio-modernization`  
**Mandate:** `PR-17` / `OD-005` — **Preserve All Motion** (Zero removal, slowdown, or simplification of animations, 3D models, or visual effects under normal browsing conditions)

---

## 1. Objective & Scope

Optimize 3D asset delivery, WebGL context allocation, GPU rendering activity, and buffer/memory disposal while preserving 100% of existing animations, interactivity, visual fidelity, and normal-browsing motion across Hero, Technologies, Earth, and Stars.

---

## 2. Measured Before vs. After Metrics

| Metric | Before Phase 07 | After Phase 07 | Delta / Impact |
|---|---|---|---|
| **3D HTTP Requests** | `57` (`53` desktop_pc + `4` planet) | **`2`** (`1` + `1`) | **-96.5% requests** |
| **3D Network Transfer** | `17.96 MB` (`18.83 MB` on disk) | **`3.81 MB`** (`3.90 MB` on disk) | **-78.8% transfer** |
| **`desktop_pc` Asset** | `15.81 MB` (`53` files, `685` meshes, `3840x2160` textures) | **`3,062.2 KB`** (`1` `.glb`, `55` meshes, `1024px` WebP + quantized geometry) | **-80.6% size, -92% meshes** |
| **`planet` Asset** | `3.02 MB` (`4` files, PNG textures) | **`840.14 KB`** (`1` `.glb`, WebP textures + quantized geometry) | **-72.2% size** |
| **Total `<canvas>` Elements** | `16` (`1` + `13` + `1` + `1`) | **`4`** (`Computers`, `Tech`, `Earth`, `Stars`) | **-75% canvas elements** |
| **Total WebGL Contexts Created** | `17` (`1` probe + `16` scenes — risked Chrome 16-context eviction) | **`5`** (`1` probe + `4` scenes) | **-70.6% WebGL contexts** |
| **External Decoder Dependencies** | `0` (native glTF) | **`0`** (`KHR_mesh_quantization` + `EXT_texture_webp` natively decoded by Three.js) | **Zero external WASM fetches** |
| **Offscreen / Hidden-Tab Rendering** | Continuous Stars `useFrame` loop & demand contexts stayed enabled | Paused via `useSceneActive` (`IntersectionObserver` + `visibilitychange`) | **Zero offscreen GPU loops** |
| **Technology Icon Initial Visibility** | Decals could miss initial `demand` paint frame until user drag | Immediate `invalidate()` + `rAF` sync + `fov={75}` framing | **All 13 icons visible on load** |

---

## 3. Changes Implemented

1. **Compressed Binary GLB Assets (`public/desktop_pc/scene.glb`, `public/planet/scene.glb`)**
   - Packaged & optimized both Sketchfab glTF scenes using deduplication, primitive joining, instance consolidation, unused attribute pruning, native geometry quantization (`KHR_mesh_quantization`), and WebP textures capped at `1024px` (`EXT_texture_webp`).
   - Preserved original Creative Commons attributions (`public/desktop_pc/license.txt`, `public/planet/license.txt`) and animation tracks cleanly.
   - Updated model paths in `Computers.jsx`, `Earth.jsx`, `scripts/verify-build.mjs`, and `tests/unit/ci-gates.test.ts`.

2. **Visibility & Tab-Hidden GPU Suspension (`src/hooks/useSceneActive.js` & `src/components/canvas/DemandFrameSync.jsx`)**
   - `useSceneActive` uses a callback ref + `IntersectionObserver` (`triggerOnce: false`) + `document.visibilitychange` so offscreen or hidden-tab WebGL canvases switch `frameloop` to `'never'`.
   - When visible in active browsing, `Computers`, `Earth`, `Tech`, and `Stars` run at 100% original speed (`Stars` clamps `delta <= 0.05` cleanly after tab switches).
   - `Stars.jsx` explicitly disposes its `Points` geometry and `PointMaterial` on unmount.

3. **Shared Single-Context WebGL Technology Grid (`src/components/Tech.jsx`, `src/components/canvas/Ball.jsx`)**
   - Consolidated 13 independent `<BallCanvas>` WebGL contexts into `TechBallsGrid` using one shared `@react-three/drei` `<Canvas>` with `13` `<View>` scissor-rendered portals (`eventSource` wired to section container ref, `PerspectiveCamera fov={75}`, `dpr={[1, 1.5]}`).
   - Added immediate `invalidate()` + `requestAnimationFrame` scheduling when SVG/raster decals resolve so all 13 icons appear crisply on first paint without requiring user drag, while keeping `Float` + independent per-ball `OrbitControls` drag rotation intact.

4. **Phase 07 Automated Tests**
   - `tests/unit/scene-active-and-assets.test.ts`: Verifies `useSceneActive` viewport/tab toggling, listener cleanup, binary `glTF` headers, size budgets, and license file presence.
   - `tests/e2e/motion-preservation.spec.ts`: Verifies active `Typewriter`, bounce indicator, all `13` `[data-testid="ball-view"]` cells inside `1` shared `<Canvas>`, pointer drag interaction, total `4` canvases, `<= 5` WebGL contexts created, Earth/Stars rendering, and zero `pageerror`s.

---

## 4. Verification Summary

- **Visual Comparison:** Inspected `hero_before.png` vs `hero_after.png`, `tech_before.png` vs `tech_after.png`, and `contact_before.png` vs `contact_after.png`; confirmed visual parity for Computer, Earth, and Stars plus crisp immediate decal visibility across all 13 unclipped Tech spheres.
- **`npm run lint`:** Exit `0` — `0` errors, `0` warnings.
- **`npm run ci:verify`:** Exit `0` — `lint:gate` (`0/0`), Vitest **`8` files / `25` tests passed**, `vite build && node scripts/prerender.mjs` (`94,815 B` SSR HTML injected), `verify:build` (`11` JS bundles, `1` CSS bundle), `audit:summary` (`0` prod / `0` critical-high).
- **`npx playwright test --workers=1 --reporter=list --max-failures=0`:** Exit `0` — **`30/30` tests passed** in `54.9s`.

Ready for **Phase 08 — Premium Design System**.
