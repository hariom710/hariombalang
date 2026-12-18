# Phase 09D Investigation Findings

## Cache measurement correction (Phase 09C gap)
`tools/phase09d-cache-diagnostic.cjs` measured cold vs warm with CDP `fromCache` and Resource Timing transferSize/encodedBodySize/decodedBodySize:
- COLD1: 71 resources, transfer 17,371 KB, encoded 17,350 KB, decoded 18,519 KB, ts=0:0, full:71.
- WARM1/WARM2: 80 resources, transfer **21 KB**, encoded 15,919 KB, decoded 16,969 KB, ts=0:10, revalidation(304):52, full:18.
Conclusion: warm cache genuinely works (21 KB transfer, 52 HTTP 304 revalidations, 10 memory-cache hits). Phase 09C's report that warm transfer equalled cold (17,371 KB) was a **measurement bug** — its warm prime disabled the cache. Corrected in `tools/phase09d-measure.cjs`. Encoded/decoded sizes in cached loads are body sizes, NOT network transfer.

## 700px margin and readiness (Phase 09C gaps)
`tools/phase09d-readiness.cjs`:
- Rapid scroll hero→contact: arrived 4,969 ms, Earth ink-ready 5,009 ms (40 ms after arrival).
- Rapid scroll hero→tech: ball6 ink-ready 2,027 ms.
- Direct `#contact`: Earth ink-ready 2,980 ms from DOMContentLoaded.
700px advance margin is sufficient; no blank graphics observed. Ink thresholds used together with request counts and DOM readiness (canvas presence) in new VP tests.

## Hero computer inventory
`tools/phase09d-model-inventory.cjs`: 53 resources, 15,456 KB; 51 unique image URIs all referenced; GLTF has 51 images, 54 textures, 86 materials, 685 meshes, 1 binary buffer. scene.gltf 996 ms, scene.bin 1,416 ms, textures from 1,447 ms. All 51 textures required for the complete visible hero computer — no safe deferral (owner: preserve visible hero graphics). Candidate B rejected.

## Model/texture dependency graph
`App.jsx` statically mounts all sections. `useGLTF` (drei/three GLTFLoader) loads scene.gltf → scene.bin + 51 textures with shared loader cache; `useTexture` in Ball uses inline SVG data URLs (no network). `useGLTF.preload` not used; no duplicate model downloads observed. Requests are concurrent (waterfall: gltf before bin/textures), no unnecessary sequential discovery delay. Candidate C rejected — no violation found.

## Shader initialization
Current CPU profile (Chrome 159, 4.1 s): `(program)` 1,900 ms, `(idle)` 641 ms, three `w` 461 ms, `texSubImage2D` 278 ms, `getContext` 62/38 ms. `getProgramInfoLog` is no longer a top cost after 09C gating — the Phase 09A 1,483 ms sample is not reproduced in the current build. These are sampled CPU self-times, not GPU execution. No compatible async-compile API change justified without altering renderer/shader behavior. Candidate E rejected.

## Duplicate logo
`tools/phase09d-logo.cjs`: one cold `logo.svg` request (status 200, 4,103 bytes, 1 DOM img ref). Phase 09A's "3 requests / 2× 304" came from a cumulative accumulated network list across prior navigations in the browser tab, not duplicate application requests. Candidate F rejected — no genuine inefficiency.

## Section images (accepted)
Current build initially loaded 10 images including 3 Experience company logos (ISRO 295 KB, SMARTBRIDGE 54 KB, EDUNET 39 KB ≈ 388 KB) and Works github icon eagerly (no `loading="lazy"`). Added `loading="lazy"` + `decoding="async"` to Experience icons and Works github icon; `decoding="async"` to Works/Certificates card images. After: 6 images at initial load (4 fewer), ~399 KB less initial transfer.

## Measurement script note
The default Playwright config (`playwright.config.js`, owner-modified) has `webServer.command` building to dist and `reuseExistingServer: !CI`; an existing stale server on port 4174 (`index-DKqayAkE.js`) was reused, producing an invalid first e2e run. Full verification was re-run against the verified 4180 preview via a temporary config (`playwright.verify.config.cjs`), which does not modify the owner's config. All 104 e2e tests (98 original + 6 new VP) passed there.
