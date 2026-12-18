# Phase 09F — Final Verification Evidence

## Authoritative fresh-build workflow (clean final run)
Command: `node tools/phase09e-verify-workflow.cjs` — builds fresh dist, runs identity guard on dedicated port 4190, then full Playwright suite with E2E_BASE_URL pointing graphics tests at the verified preview.

- Build: Vite 8.4.4, 1066 modules, EXIT=0, 1.94s. Bundles: `index-W2_rsX1K.js`, `index-i5w60DBr.css`, `three-Dr5Q3jIs.js`, `vendor-Ysn8LwUg.js`, `motion--4TosrR-.js`, `rolldown-runtime-Dd404Og2.js`, `es-DoHG4M1B.js` (deferred EmailJS).
- Identity guard: PASS (`index-W2_rsX1K.js`, `index-i5w60DBr.css`; stale bundles rejected).
- Browser suite: **115 passed in one uninterrupted run (6.4m)**, including T041 (Google Fonts reachable), T045 WebGL recovery, EN01–EN06 encoding, DV01–DV05 delivery, VP01–VP06 viewport prep, R01–R19 responsive, C01–C02 13-ball checks, contact/security.
- Unit suite: `npm run test:unit` 19/19 PASS.
- Total verified: 134 tests. No failures or retries in the final clean run.

## First-run/retry history (reported separately, not erased)
- Phase 09E T041 first full run FAILED on external Google Fonts `ERR_INTERNET_DISCONNECTED`; isolated retry + 3 stability runs PASS (4/4). No suppression or test weakening.
- Phase 09F first authoritative attempt FAILED mid-run on `Cannot find module '@playwright/test'` because removal of a temp worktree junction deleted part of main's node_modules. Repaired via `npm ci` (503 packages, 0 vulnerabilities, unchanged lockfile); final clean re-run PASS. No source/config/lockfile/asset changed by damage or repair.

## Independent checks (post-repair)
- Lint: 0 errors/warnings. `npm audit` full + production: 0 vulnerabilities.
- Encoding: `encoding-scan-all.cjs` 0 mojibake lines; `encoding-verify.cjs` exact codepoint match to a7af6ff for About/Certificates/Works.
- Runtime contexts (`tools/phase09f-runtime.cjs`): desktop 16 canvases/16 WebGL contexts; mobile 15/15 — matches baseline exactly.
- Two-build local invalidation (`tools/phase09f-two-build.cjs`): fingerprints `index-Cv-_IHuN.js` (isolated a27b167) vs `index-W2_rsX1K.js` (current) differ; HTML no-cache; fingerprinted JS immutable; 304/ETag verified. Local only — no hosting.

## Owner/asset preservation
`playwright.config.js` `01BCD220…`, README `9E7156…`, AGENTS.md `CD49197F…` (UTF-8 safeguard), 3 pre-existing untracked paths — unchanged. 112 protected original assets preserved; no model/texture/image conversion; FE-I-42 corrections intact.
