# Phase 09C Resource Ownership and Request-Trigger Map

## Phase 09A claim verification
Phase 09A reported "57 requests / ~18.4 MB premature offscreen". Verified against `detail-data.json` (desktop cold). Reclassified by owner, not accepted wholesale:

| Group | Reqs | Bytes | First start | Ownership | Classification |
|---|---|---|---|---|---|
| `desktop_pc/*` | 53 | 15,456 KB | 996 ms | Hero computer model + textures | Immediately visible hero — NOT deferrable (owner: preserve visible hero graphics) |
| `planet/*` | 4 | 2,947 KB | 1,571 ms | Earth model + 2 textures | Below-the-fold contact section — deferrable |
| technology icons | 3 (data URLs) | 66 KB | 570 ms | 13 ball decals | Data URLs — no network cost; cost is WebGL/shader/texture-decode init |
| other (images/css/js/font) | 16 | 1,853 KB | 136 ms | section images, fonts, JS, CSS | mixed |

Honest conclusion: only the 4 Earth requests (~2.9 MB) are genuinely deferrable network bytes. The 53 computer requests serve the visible hero computer and must remain. The 13 balls' ~15.4 MB attribution error is corrected — their decals are inline data URLs with no network transfer.

## Request-trigger map
- `App.jsx` statically mounts Navbar, Hero, About, Experience, Tech, Works, Certificates, CodingProfiles, Contact (with EarthCanvas), StarsCanvas, Footer.
- `Computers.jsx` → `useGLTF('./desktop_pc/scene.gltf')` at mount (Hero, visible). Keep.
- `Ball.jsx` (13 instances) → `useTexture` + SVG-to-canvas rasterization + geometry/shader at mount (Tech, below fold). Gated on near-viewport; Canvas stays mounted.
- `Earth.jsx` → `useGLTF('./planet/scene.gltf')` at mount (Contact, below fold). Gated on near-viewport; Canvas stays mounted.
- `Stars.jsx` → procedural points, no network; visible background. Keep.

## Why canvas mounting was not gated
Four pre-existing tests require all 16 canvases (13 balls) mounted at initial load with NO scrolling: `smoke.spec.js:15`, `graphics.spec.js:168`, `animations.spec.js:104`, `browser-security.spec.js:65`. The owner forbids weakening tests. Gating the `<Canvas>` element would break them. Gating only the inner scene (model/texture/shader work) preserves canvas + WebGL context counts while deferring the expensive resource work.

## Preparation mechanism
`src/utils/useNearViewport.js` — IntersectionObserver with 700px advance margin, latches true once near (never unmounts an initialized scene), handles direct hash navigation via `hashId` and `hashchange`, cleans up observer/listener. Applied to Earth (`hashId:'contact'`) and each Ball (`hashId:'tech'`). No artificial time delays.
