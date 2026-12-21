# Test Baseline — Phase 12E-A (fresh, current build)

Build identity: JS `index-CC237fJw.js`, CSS `index-COG43H3r.css`; HTTP 200; served identity matches fresh build.

| Suite | Result |
|---|---|
| Production build (`npm run build`) | PASS — 4,590 ms, 1,068 modules |
| `npm run lint` | PASS — 0 errors, 0 warnings (after removing 5 unused imports/vars in `live-responsive.spec.js`) |
| `npm run test:unit` | PASS — 19/19 (5 files) |
| render-regression | PASS — 1/1 |
| functional | PASS — 4/4 |
| graphics | PASS — 8/8 |
| smoke | PASS — 3/3 |
| live-responsive | PASS — 6/6 |
| animations + animation-restoration | PASS — 20/20 on clean re-run |
| responsive R01–R19 | PASS — 19/19 |
| encoding-regression | 4 PASS / 2 FAIL (EN02, EN04 — stale `2019–2021` assertions; approved content `2020–2021`; no mojibake; 🎯 present) |

**Browser total (fresh):** 61 PASS, 0 FAIL (in final clean re-run of animation suite). One non-reproducible flake: T059 failed once in a combined animations+responsive run, passed in isolation and on re-run — recorded as timing flakiness, not a code regression. **Unit total:** 19 PASS.

**Not tested / blocked:** actual browser zoom (BLOCKED — no genuine browser-zoom control; CDP page-scale is pinch-style, not browser zoom); throttled/CPU/network profiles (not applied in this harness); LCP/TBT/long-task/Lighthouse (NOT MEASURED); physical-device and real GPU/memory-leak measurements (NOT PERFORMED). FCP paint entry unavailable in harness (NOT CAPTURED). Two encoding assertions deferred to Phase 12D.

## Baseline defects recorded (not fixed in 12E-A)

1. **ServiceCard malformed Tilt** — `About.jsx:200`: `<Tilt className="xs:w-[260px] w-full options={{max: reduceMotion ? 0 : 45, scale:1, speed:450}}">`. Options are inside the className string; `reduceMotion` is undefined in that scope. Runtime: options never applied → default max45/scale1/speed450 (normal motion appears correct by default); reduced-motion path does not work (Tilt stays active). Correction planned as separate commit in 12E-B (use `usePrefersReducedMotion()` + options prop).
2. **Encoding assertions stale** — EN02 line 23 and EN04 line 41 expect `2019 – 2021`; approved content is `2020 – 2021` (owner Phase 11B). Deferred to Phase 12D; no content change made here.
3. **T059 flake** — non-reproducible; no change made.
4. **Lint cleanliness** — 5 unused imports/vars in `live-responsive.spec.js` removed during baseline record (test-only, no production change).
