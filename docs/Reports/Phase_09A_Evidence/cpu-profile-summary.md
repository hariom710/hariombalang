# Phase 09A CPU Profile Summary

Captured via OpenCode browser `cpu.start`/`cpu.stop`/`cpu.analyze` on `http://localhost:4180/`, Chrome 159, desktop 1280x720, 5.287s sample window. Raw profile: `profile.cpuprofile` (487,736 bytes, browser export).

Top self-time functions (sampled, not exact):

| Function | Self ms | Source | Interpretation |
|---|---|---|---|
| (program) | 1591.24 — | native | Browser/native work outside JS |
| getProgramInfoLog | 1482.75 | WebGL | Synchronous shader program validation/log query — dominant main-thread cost |
| texSubImage2D | 450.05 | WebGL | Texture upload to GPU |
| getContext | 121.11 | WebGL | WebGL context creation across many canvases |
| (idle) | 116.24 | native | Idle |
| getExtension | 67.44 + 49.11 + others | WebGL | WebGL extension queries |
| (garbage collector) | 52.30 | native | GC |
| setSize | 49.96 + 47.55 + 6.7 + 3.4 + 3.3 | three.js (line 3832) | Renderer sizing across contexts |
| ug / g / lg / notify / tick | 39 / 14.3 / 11.6 / 6.4 / 4.65 | motion--*.js (Framer Motion) | Animation frame work |
| render | 14.34 | three.js | Three.js render calls |
| parse / loadAccessor / setup / upload | 7.2 / 3.3 / 4.9 / 3.2 | three.js (gltf loader) | Model parsing and GPU setup |

Conclusion: The largest controllable main-thread cost is WebGL initialization — shader compilation/program log queries, texture uploads, context creation, and extension queries — triggered by 16 desktop canvas contexts (15 mobile). Animation runtime (Framer Motion, rAF) is comparatively small. This supports prioritizing graphics initialization scheduling (without removing any scene or animation) in later phases.

Caveat: sampled self-time is not exact GPU execution time; native WebGL call timing includes driver synchronization. Do not report as VRAM usage or exact GPU time.
