# Phase 13A-R4 Baseline Validation (2026-12-22)

Source: `baseline-measurements.json` (753,110 bytes), produced by
`node scripts/profile-animations.mjs --url http://localhost:4199 --profile all --runs 5 --duration 15000`.

## Validation summary

| Check | Result |
|---|---|
| Valid JSON / schemaVersion 1.0 | PASS |
| Source commit | `7fc9951c6cc21a015b2038e7d117a082915e0138` |
| Browser | Chrome 160.0.8195.19; Node v22.21.1 |
| Desktop runs / mobile runs | 5 / 5 |
| Scenarios | 5 required × 5 runs × 2 profiles = 50 entries |
| Frame samples | 25,484; all finite and positive; 0 duplicate signatures |
| Summary sample total | 25,484 (matches pooled samples) |
| Errors / page errors / console errors | 0 / 0 / 0 |
| Warm-up | 1 run, 3,000 ms, excluded from measured statistics |
| Observed steady-state durations | 15,002–15,055 ms (requested 15,000 ms) |

## Build identity

Served HTML at `http://localhost:4199` contains name and role; matches local `dist/index.html`.

| Asset | Raw bytes | Gzip (level 9) | SHA-256 (first 16) |
|---|---|---|---|
| index-CC8u8abk.js | 101,621 | 35,075 | 61a1b57979c17a5e |
| vendor-Ysn8LwUg.js | 254,204 | 79,552 | ad2b7236e79dcec1 |
| motion--4TosrR-.js | 120,512 | 38,609 | 2209fde0cf25f89e |
| three-Dr5Q3jIs.js | 976,868 | 260,268 | 52b85f284a264cef |
| rolldown-runtime-Dd404Og2.js | 1,053 | 578 | 461fa4e26ef2f4d9 |
| index-COG43H3r.css | 36,445 | 8,350 | 73f2355be9f09cf7 |

Initial JS bundle (index + rolldown runtime): 102,674 raw / 35,653 gzip.
Deferred chunks (vendor + motion + three): 1,351,584 raw / 378,429 gzip.
Gzip uses `zlib.gzipSync` level 9; Vite build output uses a different default and is not byte-comparable.

## Startup (per run; run 1 cold cache, runs 2–5 warm context)

| Metric | Desktop values | Mobile values |
|---|---|---|
| FCP ms | 1496, 320, 300, 304, 300 | 1696, 236, 216, 228, 232 |
| LCP ms | 1504, 320, 300, 304, 300 | 1712, 236, 216, 228, 232 |
| CLS | 0.00273, ~0.000005 ×4 | 0.000288, 0, 0, 0, 0 |
| DOMContentLoaded ms | 1168.4, 205.9, 191.9, 195.6, 187.8 | 1376.2, 136.8, 119.8, 125.7, 139.4 |
| Load event ms | 1170.8, 206.3, 192.0, 195.8, 187.9 | 1379.1, 137.1, 120.2, 126.0, 139.6 |
| Requests | 66, 79, 79, 79, 79 | 13, 23, 23, 23, 23 |
| Transferred bytes | 17,376,454 then 23,400 ×4 | 1,549,355 then 6,600 ×4 |

Warm-request transferred bytes count only buffered resource entries observed
by the init script; the cold value includes full asset transfer. Do not
interpret the warm value as total page weight.

## Scenario frame timing (median of per-run medians; pooled percentiles)

| Profile / scenario | Runs | Samples | Median interval | P95 (pooled) | P99 (pooled) | Max | Approx rAF Hz | >16.67 | >33.3 | >50 | Long tasks/run | Long-task ms/run |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| desktop heroSteadyState | 5 | 4,431 | 16.7 ms | 16.8 | 33.2 | 99.9 | 59.06 | 62.0% | 0.6% | 0.2% | 4–11 | 2,199–2,899 |
| desktop techStack | 5 | 3,472 | 16.7 ms | 50.0 | 66.7 | 850.0 | 46.28 | 67.2% | 11.1% | 3.2% | 25–52 | 4,116–5,702 |
| desktop contact | 5 | 1,478 | 50.0 ms | 66.7 | 66.8 | 233.4 | 19.67 | 100% | 96.5% | 23.7% | 68–222 | 6,592–15,200 |
| desktop fullPageScroll | 5 | 1,734 | 33.4 ms | 66.7 | 99.9 | 183.4 | 23.08 | 100% | 85.1% | 15.2% | 125–293 | 9,803–19,781 |
| mobile heroSteadyState | 5 | 4,444 | 16.7 ms | 16.8 | 16.8 | 66.7 | 59.24 | 62.4% | 0.7% | 0.2% | 1–9 | 117–734 |
| mobile techStack | 5 | 3,971 | 16.7 ms | 33.3 | 33.4 | 749.9 | 52.95 | 64.9% | 4.5% | 0.4% | 3–13 | 684–1,312 |
| mobile contact | 5 | 2,976 | 16.7 ms | 50.0 | 50.1 | 233.3 | 39.63 | 77.4% | 30.7% | 1.7% | 8–35 | 1,119–2,610 |
| mobile fullPageScroll | 5 | 2,978 | 16.7 ms | 50.0 | 50.1 | 100.0 | 39.65 | 77.8% | 32.2% | 2.1% | 8–86 | 1,119–5,276 |

`initialLoad` records startup metrics only and has no frame-interval array.
rAF callback frequency is not rendered FPS; intervals >33.3 ms are frame
observations, not Long Tasks API long tasks.

## Runtime observations

| Profile | Canvas count | WebGL2 contexts observed | Technology balls |
|---|---|---|---|
| Desktop | 16 | 16 | 13 |
| Mobile | 15 | 15 | 13 |

Zero page errors, zero unexpected console errors. No animation restrictions
were introduced by profiling. Earth, stars and computer canvases remain present.

## Not collected by this utility

JS heap used/total, DOM nodes, documents, JSEventListeners, GPU renderer
string, hardware/software rendering classification, physical-device metrics,
Lighthouse/TBT, Chrome zoom at seven levels, DPR variants, input combinations.
Unsupported values are absent/null, never zero.
