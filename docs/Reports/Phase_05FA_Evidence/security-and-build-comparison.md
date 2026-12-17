# Security, build and performance comparison — Phase 05F-A-R2

## Dependency security (`npm audit --json`)

| Severity | Baseline (Phase 05E) | Candidate |
|---|---|---|
| Critical | 0 | 0 |
| High | 0 | 0 |
| Moderate | 13 | 7 |
| Low / Info | 0 | 0 |
| Production-only moderate | 1 | 0 |

`npm audit --omit=dev --json` on the candidate reports **0 vulnerabilities**. No new critical/high findings were introduced.
Advisories were not suppressed; the reduction follows from the coordinated upgrades.

## Build

| Metric | Baseline | Candidate |
|---|---|---|
| `npm run build` result | PASS | PASS |
| Build time (observed) | ~1.9 s | 1.35–1.61 s (3 runs) |
| three chunk | 872,121 B | 976,868 B |
| vendor chunk | 175,799 B | 254,204 B |
| index chunk | 103,063 B | ~97,485 B |
| motion chunk | 99,577 B | 120,512 B |
| CSS | 31,330 B | 31,897 B |
| BatchedMesh warning | present in earlier stack | absent |
| Chunk-size advisory (>500 kB) | present | present (unchanged class of advisory) |

The candidate three/vendor bundles are larger; this is reported without optimization because asset/rendering
optimization is Phase 08/07 scope and no visual quality was traded for size.

## Focused loading performance (Chrome headless, 1280x720, DPR 1, median of 3 runs)

| Metric | Baseline (`localhost:4173`) | Candidate (`localhost:4174`) |
|---|---|---|
| FCP | 724 ms | 584 ms |
| LCP | not exposed by Chrome entry types in this harness | not exposed |
| CLS | 0 | 0 |
| Long-task duration / TBT | 0 / 0 | 0 / 0 |
| Requests | 83 | 86 |
| Resource entries | 76 | 76 |
| Transferred bytes (navigation + responses) | 20,345,342 | 20,361,902 |
| JS heap (sampled) | 36 MB | 32 MB |
| Canvas count | 16 | 16 |
| Initialized WebGL contexts (DOM canvases) | 16 | 16 |

Conditions: loopback, production previews, no network throttling, normal motion, 2.5 s settle after `networkidle`.
LCP is marked NOT AVAILABLE in this harness rather than inferred. These are laboratory observations, not field Core Web Vitals.

## Lint

Both baseline and candidate report **136 problems (109 errors, 27 warnings)** — unchanged. The four candidate-specific
prop-types errors introduced by the local Tilt component were resolved by declaring PropTypes.

## Asset preservation

112 files under `public/` and `src/assets/` were hashed in both trees: **112 identical, 0 different, 0 missing**.
