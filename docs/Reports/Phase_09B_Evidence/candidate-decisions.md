# Phase 09B Candidate Decisions

## Candidate A — Baseline (verified)
Current production build on HEAD 286cf36. All 5 JS chunks modulepreloaded and requested at initial load. Measured with corrected methodology (`tools/phase09b-measure.cjs`): see `measure-baseline.json`.

## Candidate B — Hero background preload (fetchpriority=high) — REJECTED
Added `<link rel="preload" as="image" href="/src/assets/herobg.png" fetchpriority="high">` to index.html. Vite rewrote it to the exact rendered hashed asset `herobg-CSqWnoE3.png`; JS chunk identity unchanged (clean A/B). Result: FCP regression in 5/6 configs (desktop cold 664→744 ms; throttled desktop 4864→5632 ms; throttled mobile 4644→5496 ms). The 909 KB image competed with critical JS. Reverted. Evidence: `candidate-hero-preload-rejected.md`, `measure-candidate_preload.json`.

## Candidate B2 — Font stylesheet non-blocking via inline onload — REJECTED (design/CSP)
`media="print" onload="this.media='all'"` on the Google Fonts link would violate the enforced CSP `script-src-elem 'self'` (no unsafe-inline for scripts), risking font failure and a typography regression. Not built or measured. Reverted immediately.

## Candidate C — Defer EmailJS to submit-time dynamic import — ACCEPTED
Changed `src/components/Contact.jsx`: removed static `import emailjs from '@emailjs/browser'`; added `const { default: emailjs } = await import('@emailjs/browser')` inside `handleSubmit` after validation and configuration check. EmailJS is a contact-only dependency used solely on a valid submit. Result: new `es-DoHG4M1B.js` chunk (1.4 KB) created, NOT modulepreloaded and NOT requested on initial load (verified via `tools/phase09b-verify-defer.cjs`). Initial JS transfer unchanged (~406 KB measured) because the deferred module is tiny; FCP differences within measurement noise (baseline cold runs 544–1332 ms). Benefit is a genuine resource-delivery improvement (contact-only module no longer evaluated/downloaded at startup) with zero visual/animation/functional risk. Component tests with `vi.mock('@emailjs/browser')` pass; all 98 e2e tests pass. Evidence: `measure-candidate_emailjs_defer.json`, `measure-candidate_emailjs_defer.json` comparison in `phase09b-compare.cjs` output.

## Candidate D — Combined — not applicable
Only one candidate accepted; no combined build needed. Rejected candidates fully reverted.

## Code splitting of sections — REJECTED (no benefit / risk)
Three.js chunk (255 KB gzip) is genuinely required at initial mount by both the desktop computer (Hero) and Stars (App) and Earth (Contact) canvases. Splitting below-the-fold sections would not defer Three.js (it is imported by always-mounted components), would add request waterfalls, and risks blank sections on direct hash navigation and rapid scroll. Not implemented.

## Note on measurement noise
FCP medians across 3 runs show high variability on this headless/software-WebGL host (e.g., baseline desktop-cold runs 544/664/1332 ms). Only the hero-preload regression was large and consistent enough to act on. EmailJS deferral's timing differences are within noise; its acceptance rests on the verified structural deferral, not a claimed FCP gain.
