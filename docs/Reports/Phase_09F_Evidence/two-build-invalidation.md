# Phase 09F — Local Two-Build Cache Invalidation Verification

Environment: local only; no production hosting. Two isolated builds generated from Git revisions, served by the Phase 09E `tools/delivery-preview.mjs` policy server.

- Build A: isolated git worktree at `a27b167e3a4b296d02e97b3e6f7bf6d9834a4ce2` (pre-FE-I-42), built with the same Vite 8.4.4 / Node 22.21.1 toolchain and linked node_modules. Entry bundle `index-Cv-_IHuN.js`.
- Build B: current main at `a27b167` source + FE-I-42 encoding corrections (dist after authoritative workflow build), entry bundle `index-W2_rsX1K.js`.

Verification (`tools/phase09f-two-build.cjs`):
- Build A served HTML references `index-Cv-_IHuN.js`; HTML `Cache-Control: no-cache`; fingerprinted JS `Cache-Control: public, max-age=31536000, immutable`, status 200; ETag present.
- Fingerprints differ (`index-Cv-_IHuN.js` vs `index-W2_rsX1K.js`): changed content → changed URL → cache invalidation PASS.
- Both HTML documents carry `no-cache`, so a visitor revalidates HTML and discovers the new fingerprinted bundle without manual cache clearing.

Limitation: this is local delivery-policy verification, not production cache invalidation. No hosting exists; a deployed two-build test is NOT APPLICABLE until a hosting decision is made.

Note: the isolated worktree used a Windows junction to the main `node_modules`; removing it with `git worktree remove --force` deleted part of the main `node_modules` (`@playwright/`, `.bin/`). This was detected when the authoritative workflow began failing with `Cannot find module '@playwright/test'`. `npm ci` (unchanged package-lock.json) restored all 503 packages with 0 vulnerabilities, and the authoritative workflow was re-run. No source, config, lockfile or asset was changed by the damage or repair.
