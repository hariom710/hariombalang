# Phase 13D-14 — Isolated Shared-Renderer Proof of Concept

**Disposition: PROMISING — NOT production-ready; separate owner approval required.**
**No production integration performed.** No new dependencies; all artifacts live outside the normal production entry graph under `C:\Users\Hp\AppData\Local\Temp\opencode\p13d-poc\`.

## Scope
13 technology balls only, using Drei `<View>` with `<View.Port />` inside a single `<Canvas eventSource={container}>`, 13 tracked 112×112 DOM slots, identical `Float` (speed 1.75, rotationIntensity 1, floatIntensity 2), `icosahedronGeometry [1,1]`, `meshStandardMaterial` and `Decal` texture/rasterization logic as `src/components/canvas/Ball.jsx`. Computer, Earth, Stars and Comet untouched.

## Hardware comparison (Chrome 159, AMD Radeon D3D11, 1366×768, 8 s Contact/Tech observation)

| Metric | Production (13 independent ball canvases + 3 others) | Isolated PoC (1 shared Canvas, 13 Views) |
|---|---|---|
| Canvases | 16 | 1 |
| WebGL contexts created | 16 | 1 |
| Draw calls / 8 s | 31,212 | 30,004 |
| Draws / rAF tick | 13.5 | 26.0 (13 views × 2 draws each) |
| TaskDuration / 8 s | 4.784 s | 0.615 s |
| ScriptDuration / 8 s | 1.340 s | 0.448 s |
| rAF ticks / 8 s | 2312 | 1154 |
| Page errors | 0 | 0 |

## Visual parity
Screenshot (`C:\Users\Hp\AppData\Local\Temp\opencode\p13d-poc.png`) confirms all 13 distinct logos render on correctly framed icosahedron balls in the expected 5+5+3 layout with unchanged lighting, decal orientation and flat shading. Production animations were not frozen or modified.

## GPU timing context
Hardware `EXT_disjoint_timer_query_webgl2` per-draw median is 0.010–0.030 ms, so per-draw GPU execution is light; the TaskDuration reduction is associated with eliminating 15 WebGL context compositing/update paths rather than individual draw-call GPU cost. Software SwiftShader results from Phase 13C must not be extrapolated to hardware.

## Unresolved parity risks (blocking production integration)
1. **Context-loss blast radius:** one `WEBGL_lose_context` event affects all 13 views simultaneously; existing `useWebGLRecovery` is per-canvas and would need redesign.
2. **Independent OrbitControls routing:** 13 controls sharing one `eventSource` require verified per-view pointer isolation, scroll pass-through and touch behavior.
3. **Scrolling and fixed overlay stacking:** shared fixed Canvas must preserve z-order with navbar, footer, loader, comet and other sections across live resize and R01–R19 widths.
4. **Responsive / DPR / clipping:** scissor rects, camera framing and transparent backgrounds require verification at DPR 1–3 and intermediate geometry.
5. **Startup preparation parity:** `useNearViewport` currently latches 13 individual canvas scene preparations; shared renderer requires equivalent one-time preparation without loading regression (OD-21).
6. **R3F/Drei version behavior:** verified here only in R3F 9.8.2 / Drei 10.7.9 with the PoC's simplified layout, not the full production section.

## Recommendation
**PROMISING** context-count and main-thread reduction; keep isolated. Proceed to a dedicated, owner-approved shared-renderer parity implementation phase only if the residual risks above can be fully verified against the complete production layout.
