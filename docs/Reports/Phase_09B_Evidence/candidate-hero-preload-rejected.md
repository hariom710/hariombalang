# Candidate: Hero background preload (fetchpriority=high) — REJECTED

Change tested: added `<link rel="preload" as="image" href="/src/assets/herobg.png" fetchpriority="high">` to index.html. Vite correctly rewrote it to the exact rendered hashed asset `./assets/herobg-CSqWnoE3.png` (same URL as CSS `background-image`). JS chunk identity unchanged (`index-H2yu9r8w.js`) — clean A/B.

Corrected methodology (`tools/phase09b-measure.cjs`): real warm cache (prime same context), TBT from long-task blocking portions within FCP..load window, 10s throttled capture, 304s tracked, transferSize/encodedBodySize separated. 3 runs each, medians:

| Config | Baseline FCP | Candidate FCP | Baseline TBT | Candidate TBT |
|---|---|---|---|---|
| desktop cold | 664 | 744 (worse) | 1150 | 1329 (worse) |
| desktop warm | 392 | 492 (worse) | 944 | 964 (worse) |
| mobile cold | 588 | 612 (worse) | 549 | 583 (worse) |
| mobile warm | 296 | 308 (worse) | 696 | 420 (better, noise) |
| throttled desktop cold | 4864 | 5632 (worse) | 1770 | 1178 (different capture) |
| throttled mobile cold | 4644 | 5496 (worse) | 1150 | 1025 (different capture) |

Conclusion: preloading the 909 KB background at high priority makes it compete with the critical JS chunks, delaying FCP/LCP in 5 of 6 configurations (notably throttled: +768 ms desktop, +852 ms mobile). Rejected. index.html reverted to baseline. Raw data: `measure-baseline.json`, `measure-candidate_preload.json`.
