# Performance and optimization handoff — Phase 05F-B

## Loading measurements

Measurements below are headless Chrome, loopback production preview, 1280x720, DPR 1, median of 3 runs,
2.5 s settle after `networkidle`. Build duration is reported separately and is not website loading time.

| Metric | Phase 05E baseline (React 18) | Phase 05F-A-R2 candidate | Integrated active (4186) |
|---|---|---|---|
| FCP | 724 ms | 584 ms | 596 ms (clean re-measure) |
| LCP | not available in harness | not available in harness | not available in harness |
| CLS | 0 | 0 | 0 |
| Long tasks / TBT | 0 / 0 | 0 / 0 | 0 / 0 |
| Requests | 83 | 86 | 86 |
| Transferred bytes | ~20,345,342 | ~20,361,902 | ~20,361,902 |
| Canvases / WebGL contexts | 16 / 16 | 16 / 16 | 16 / 16 |
| Sampled JS heap | 36 MB | 32 MB | 37 MB |
| three chunk | 872,121 B | 976,868 B | 976,868 B |
| vendor chunk | 175,799 B | 254,204 B | 254,204 B |

An early integrated FCP sample (median 796 ms) was collected while the full browser suite was running
concurrently and is not a comparable measurement. A clean re-measurement is recorded in the completion report.
No performance improvement is claimed from the dependency migration alone.

## Optimization priorities for Phases 06–09 (identified, not implemented)

1. **Largest transferred resources** — `herobg` PNG (~930 kB), largest certificate WebP assets (~300–350 kB each),
   and the three.js chunk (~977 kB). These dominate initial transfer.
2. **Largest JS chunks** — three (~977 kB), vendor (~254 kB), motion (~120 kB), index (~97 kB).
3. **WebGL contexts** — 16 canvases / 16 contexts (13 balls, Earth, computer, Stars). Shared-renderer feasibility
   remains Phase 07; no context consolidation attempted here.
4. **Loading order** — GLTF models (`desktop_pc/scene.gltf`, `planet/scene.gltf`) and SVG-derived ball textures
   load through Suspense; loaders remain visible until ready.
5. **Potential future techniques** — WebP/AVIF variants with originals preserved, mesh/texture compression with
   visual A/B, font optimization, code splitting, browser caching, resource prioritization, GPU resource reuse.
6. **Constraints** — all 31 animation families and visual quality must be preserved; no frame-rate caps,
   no static replacements, no new mobile restrictions.

No specific loading-speed reduction is promised; future changes require measurement under comparable conditions.
