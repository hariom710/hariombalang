# Phase 05F proof-of-concept and integration plan

## 05F-A — isolated proof of concept
- Use a temporary local environment outside the active working tree; do not create Git branches.
- Use actual portfolio components and original assets: `Computers.jsx`, `Ball.jsx`, `Earth.jsx`, `Stars.jsx`, `utils/stars.js`, decal SVGs, GLTF models and textures.
- Candidate stack: supported React 19 + matching React DOM + R3F 9 + drei 10 + compatible Three.js >=0.159; resolve maath, gainmap-js and three-mesh-bvh peers without overrides or forced installs.
- Verify: GLTF loads, decals render, lighting/material/color management and tone mapping, Float motion, OrbitControls, autoRotate, stars density/rotation, Suspense fallbacks, WebGL recovery, reduced-motion hook and live preference transitions.
- Evidence: rendered-frame sequences and screenshots under fixed viewport/DPR/motion conditions.

## 05F-B — active integration (only after 05F-A passes)
- Apply the verified version combination atomically to the active project.
- Re-run the full 113-test suite, enforced CSP checks, animation parity, responsive matrix and clean-install/build hash comparison.
- Require owner visual review for any perceptible change to models, textures, lighting or animation.

## Carried-forward graphics issues
- `@monogrid/gainmap-js@3.7.5` peer requires three >=0.159 while installed three is 0.155.0.
- Rolldown `[IMPORT_IS_UNDEFINED] BatchedMesh` from three-mesh-bvh with three 0.155.
- Both are inputs to 05F-A candidate resolution; neither was suppressed or changed in 05E.

## Visual parity requirements
Compare geometry, proportions, camera framing, lighting, color management, tone mapping, texture color spaces, materials, decals, float amplitude, Earth rotation speed, computer interaction, stars density/movement, transparency, shadows and timing. Time-dependent scenes require frame-sequence comparison, not pixel-identical stills. Perceptible degradation is not acceptable.
