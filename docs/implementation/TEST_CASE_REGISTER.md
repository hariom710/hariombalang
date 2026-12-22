# Phase 02B — Test Case Register (Verified Behavioral Coverage)

**Branch:** `portfolio-modernization`  
**Phase:** 02B — Critical Reliability Repair and Authoritative Test Execution  
**Total Executed Tests:** 39 (15 Vitest unit/component + 24 Playwright E2E)

---

## 1. Vitest Unit Tests (`tests/unit/` — 9 tests)

| File | Test | Requirement / Defect | Verifies |
|---|---|---|---|
| `tests/unit/geometry-test.test.ts` | 4998 finite coordinates divisible by stride 3 | REL-02 | Real `generateStarPositions()` output length, stride, and finiteness |
| `tests/unit/geometry-test.test.ts` | Finite bounding sphere in `THREE.BufferGeometry` | REL-02 | `computeBoundingSphere()` yields finite radius (no NaN) |
| `tests/unit/geometry-test.test.ts` | Rejects non-divisible-by-3 lengths (5000, 0) | REL-02 | Throws `RangeError` for defective buffer length |
| `tests/unit/texture-and-webgl.test.ts` | SVG detection & `THREE.DataTexture` fallback | REL-03 | Valid Three.js texture without `GPUTextureUsage` |
| `tests/unit/texture-and-webgl.test.ts` | SVG load failure fallback & unmount disposal | REL-03 | Single attempt, `DataTexture` fallback, `dispose()` called on unmount |
| `tests/unit/texture-and-webgl.test.ts` | Raster texture loading & error fallback | REL-03 | `THREE.TextureLoader` success & error containment |
| `tests/unit/texture-and-webgl.test.ts` | Null `getContext` handling | FR-014 | Safe `canRenderWebGL: false`, `fallBackAvailable: true` |
| `tests/unit/texture-and-webgl.test.ts` | Probe caching & `WEBGL_lose_context` cleanup | NFR-013 | Single probe across mounts, temporary context released |
| `tests/unit/texture-and-webgl.test.ts` | Context loss & bounded restoration (max 2) | FR-014 | `preventDefault()`, fallback state, bounded restore attempts |

---

## 2. Vitest Component Tests (`tests/component/` — 6 tests)

| File | Test | Requirement / Defect | Verifies |
|---|---|---|---|
| `tests/component/graphics-error-boundary-test.test.ts` | Renders healthy children | REL-01 | Real `GraphicsErrorBoundary` renders `this.props.children` |
| `tests/component/graphics-error-boundary-test.test.ts` | Catches child throw, logs `fallbackId`, keeps siblings | REL-01 | `FallbackComponent`, `onError`, `console.error`, sibling DOM preserved |
| `tests/component/graphics-error-boundary-test.test.ts` | Recovery via `resetErrorBoundary` | REL-01 | Recovers cleanly when child stops throwing |
| `tests/component/graphics-error-boundary-test.test.ts` | `CanvasErrorBridge` inside R3F | REL-01 | Renders `null` (no HTML in R3F), notifies DOM parent |
| `tests/component/external-links.test.tsx` | `Works` `window.open` security | SEC-06 | `noopener,noreferrer` passed on all project link clicks |
| `tests/component/external-links.test.tsx` | `Certificates` `window.open` & anchor `rel` | SEC-06 | `noopener,noreferrer` on all 8 certificate buttons and anchors |

---

## 3. Playwright E2E Tests (`tests/e2e/` — 24 tests)

| File | Count | Coverage |
|---|---|---|
| `tests/e2e/accessibility.spec.ts` | 2 | `@axe-core/playwright` scans (desktop, contact form, mobile menu open, WebGL fallback) + `prefers-reduced-motion: reduce` runtime behavior |
| `tests/e2e/contact.spec.ts` | 2 | Whitespace/invalid-email validation, EmailJS request blocking/mocking, loading state (`sending...`), error preservation & retry recovery, success reset |
| `tests/e2e/graphics-failure.spec.ts` | 5 | `page.route` aborts for `**/desktop_pc/**`, `**/planet/**`, `**/assets/*.svg*`; Stars NaN console check; live `window.open` + `a[target="_blank"]` `noopener,noreferrer` check |
| `tests/e2e/responsive.spec.ts` | 12 | Layout/nav/form/footer/`clientWidth`/`scrollWidth` across 9 widths (`320`–`2560`) + 2 landscape viewports (`844x390`, `568x320`) + in-page/direct-hash/reload/back-forward navigation |
| `tests/e2e/smoke-test.spec.ts` | 1 | Semantic/section-scoped smoke verification of `#root`, `h1`, `nav`, Overview, Education, Experience, `[data-testid="tech-section"]`, Projects, Certificates, Contact form, `footer`, and zero fatal errors |
| `tests/e2e/webgl.spec.ts` | 2 | WebGL `getContext` returning `null` (all 4 fallbacks visible) + `WEBGL_lose_context.loseContext()` across all 16 live WebGL contexts |

---

## 4. Current Coverage Addendum (2026-12-15, HEAD `5798a49`)

Total executed this session: **29 Vitest** (22 unit + 7 component) and **32 Playwright E2E** (all PASS).

Additional E2E specs beyond the Phase 02B register above:
| File | Count | Coverage |
|---|---|---|
| `tests/e2e/motion-preservation.spec.ts` | 1 | Typewriter text change, hero bounce transform, Framer entrance opacity, 13 ball views in 1 Canvas + pointer drag, CSS spin, 4 canvases/≤5 WebGL contexts, zero `pageerror` |
| `tests/e2e/static-prerender.spec.ts` | 4 | Raw SSR HTML content, JS-disabled visibility, client-chunk-failure visibility, hydration without mismatch/content removal |
| `tests/e2e/earth-animation.spec.ts` | **2 (new)** | (1) Three distinct WebGL frames over ~5 s = continuous rotation; identical while offscreen (`frameloop='never'`) = pause; changes again after return = automatic resumption. (2) Under `prefers-reduced-motion: reduce`: static baseline, then **mouse drag** and **CDP touch drag** each change the buffer = manual interaction preserved while autoRotate disabled. |

The Earth tests read `canvas.toDataURL()` so they measure the actual globe render buffer, not the animated star background (separate canvas) or the drei HTML loader (DOM overlay) — avoiding false positives. A non-blank guard (`dataUrl.length > 2000`) prevents a cleared buffer from satisfying static assertions; the interaction point is clamped into the visible viewport and asserted to land on `CANVAS`; damping is allowed to settle before manual-interaction baselines. `preserveDrawingBuffer: true` was verified to be a pre-existing production setting (first commit `c60712c`), not test-only, so no production renderer change was made. Verified 6/6 passes under `--repeat-each=3`. These enforce OD-005/PR-17: offscreen pausing must not degrade motion and must resume automatically.
