# Phase 09F — Phase 09A–09E Reconciliation

Cumulative resource accounting (cold desktop 1440×900 DPR1 / mobile 390×844 DPR2, Chrome 159, 3-run medians, same profiling script lineage, cold cache):

| Stage | Desktop KB | Desktop reqs | Desktop FCP | Mobile KB | Mobile reqs | Mobile FCP |
|---|---|---|---|---|---|---|
| 09A/09B baseline | 20,323 | 76 | 664 ms | 4,816 | 21 | 588 ms |
| 09B EmailJS defer | 20,323 | 76 | 1096* | 4,816 | 21 | 536 ms |
| 09C viewport prep | 17,371 | 71 | 492 ms | 1,865 | 16 | 468 ms |
| 09D image loading | 16,972 | 67 | 616 ms | 1,465 | 12 | 680 ms |

*09B FCP variance; EmailJS defer had no transfer benefit — correctly not counted.

Confirmed: 20.323→17.371→16.972 MB desktop and 4.816→1.865→1.465 MB mobile progressions. Comparable viewports/DPR/browser/cache/capture windows across stages. Transfer figures are Resource Timing `transferSize` (network bytes), distinct from encoded/decoded body sizes. Deferred resources (Earth ~2.95 MB, 4 images ~399 KB) are NOT eliminated — still downloaded when needed. Cached resources counted separately (warm 21 KB Vite / 16 KB proposed policy).

Per-phase classification:

**09A — COMPLETE.** Accepted: profiling infrastructure + evidence. Rejected: none (research phase). Verified benefit: quantified baseline (20.3 MB desktop). Limitation: throttled capture window incomplete requests; headless software WebGL. Outstanding: none.

**09B — COMPLETE.** Accepted: EmailJS submit-time dynamic import (es-DoHG4M1B.js, not modulepreloaded, not requested at startup). Rejected: hero-background preload (measured FCP regression), font onload trick (CSP), section code splitting (no benefit / navigation risk). Verified benefit: structural deferral only (no transfer gain). Limitation: timing benefit within host noise.

**09C — COMPLETE.** Accepted: useNearViewport Earth + 13-ball scene gating (Canvas stays mounted). Verified benefit: 5 fewer initial requests, ~2.95 MB deferred, large TBT/long-task reductions. Rejected: canvas mounting gating (breaks 16-canvas invariant), WebGL staggering (no independent benefit). Limitation: deferred bytes still downloaded full-visit; emulated mobile.

**09D — COMPLETE.** Accepted: lazy loading + async decoding for below-fold images. Verified benefit: 4 fewer initial requests, ~399 KB less transfer. Rejected: critical model prep, texture coordination, shader, duplicate logo (all evidence-based rejections). Limitation: deferred images still downloaded on traversal.

**09E — COMPLETE WITH DOCUMENTED LIMITATIONS.** Accepted: fresh-build verification workflow + identity guard, local delivery-preview policy server, immutable caching/HTML revalidation/model no-cache policies, gzip/brotli verified, FE-I-42 encoding correction + UTF-8 safeguard. Rejected: service worker, production hosting config (none exists), blanket error suppression. Verified benefit: reliable stale-build detection; local repeat-visit 16 KB; correct Unicode. Limitation: production delivery policies are local-verification only; no hosting; two-build invalidation local only; T041 first full run failed once on external Google Fonts `ERR_INTERNET_DISCONNECTED`, isolated retries 4/4 pass — reported separately, no suppression.

Cumulative accepted improvements are structural/timing; no visual or animation feature was removed. All 31 families A01–A31 preserved; A04/A06/A22/A24/A25 remain PARTIAL. No claim of field INP, GPU time, or production deployment.
