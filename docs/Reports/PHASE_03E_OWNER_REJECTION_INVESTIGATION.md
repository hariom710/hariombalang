# Phase 03E Reopened — Owner Rejection Investigation

**Date:** 2026-12-16
**Commit investigated:** `a078d126b1ad75304a65a600831af3295283829f`
**Result:** **ROOT CAUSE IDENTIFIED.** Two independent environmental causes were confirmed in the owner's actual Chrome tab. No application-code regression was found; no accessibility behavior was changed. Manual owner verification is required.

---

## 1. Owner observations and response

The owner reported that after Phase 03E the Earth still does not rotate, the Experience travelling light is still not visible, and other animations may remain missing. The owner's observations were treated as accurate. Automated claims were not used to dismiss them.

## 2. Repository and server verification

Repository `D:/projets/hariombalang`, branch `main`, local and remote HEAD both `a078d12`, clean working tree, AGENTS.md v1.4.

Servers found: 4174 (current project production preview, owner's tab), 4173 (stale Phase 00B build), 5173 (two Vite dev servers, one from a different worktree), 5174 (current project dev server). No server was terminated and no unrelated process was touched. The owner's tab was on 4174, so no wrong-directory project was served.

## 3. Owner's actual browser diagnostics

Chrome 152 on Windows 11, viewport 736×670, DPR 1.25, document visible, WebGL 2 through AMD Radeon/D3D11 with no context loss, zero console errors and zero failed requests. `matchMedia('(prefers-reduced-motion: reduce)').matches` was **true**; `no-preference` was **false**. Windows `HKCU\Control Panel\Desktop\WindowMetrics\MinAnimate = 0`, confirming OS animation effects are disabled. No DevTools emulation was performed on the owner's tab by the agent.

## 4. Stale application version — confirmed and repaired

The owner's tab had loaded `index-d0d4954a.js` and `index-f7106b94.css`, an older pre-Phase-03E bundle with **8 canvases and 6 mobile balls**. The same server's current `index.html` referenced `index-51815977.js` and `index-f582af5b.css`. A cache-bypass reload of the owner's tab loaded the current bundle: **15 canvases and 13 animated balls**. Exact local URL: `http://localhost:4174/` (use Ctrl+Shift+R / hard reload).

## 5. Reduced-motion — confirmed, not changed

In the owner's browser, `getComputedStyle` reported `scroll-behavior: auto`, the timeline pseudo-element animation name `none`, 0 running CSS keyframes, and screenshots at 0 s, 5 s and 10 s showed byte-identical Earth frames. This is the intended Phase 03D accessibility behavior for an explicit visitor preference. The OS setting, not application code, causes it. Per instructions, Windows/Chrome preferences were not changed without owner permission.

## 6. Earth

The 13-ball screenshot confirms the current bundle renders correctly. Earth is visible and WebGL is healthy, but under `reduce` its rotation is intentionally paused; the three owner-browser screenshots are identical. Under explicit `no-preference` in the automated browser, 5 distinct rendered frames were previously recorded over 2 s. Owner-browser `no-preference` verification is **BLOCKED** until the owner enables animation effects or authorizes temporary DevTools emulation.

## 7. Experience timeline light

In the owner's browser the pseudo-element has `animation-name: none`; a stationary bright bar appears at the first timeline node rather than a travelling light. The screenshot `timeline-owner-reduce.jpeg` records this. Source comparison against `a7af6ff` shows no change to `snake-travel`; the pause is solely the reduced-motion rule. No visibility/clipping defect was found.

## 8. Technology stack

After the hard reload the owner's browser shows 13 spherical balls with decals at 736 px width (`tech-owner-13-balls.jpeg`), not six balls plus static logos. No black canvas, context loss or failed WebGL initialization was observed. The earlier 8-canvas state was the stale bundle, not resource exhaustion.

## 9. Full animation verification

The Phase 03E A01–A31 matrix remains valid for `no-preference`; in the owner's browser under `reduce`, decorative motion is intentionally paused across all families while content remains visible. Remaining PARTIAL families (A04, A06, A22, A24, A25) were not re-measured in the owner's browser; this is **BLOCKED** by the explicit reduced-motion preference.

## 10. Original website comparison

A live original-reference run was not performed. Source comparison against `a7af6ff` showed no timeline CSS change; the owner-observed differences are explained by stale bundle and reduced motion. Full original-versus-current visual parity is therefore **NOT CLAIMED**.

## 11. Repairs

No application code was changed. The stale-bundle condition was repaired by a cache-bypass reload of the owner's tab. T062 was added to codify the owner's actual reduced-motion condition: 0 CSS animations, timeline `none`, static typewriter/balls, visible main landmark and content, 13 ball canvases.

## 12. Verification methodology correction

The earlier 91 passing tests used fresh Playwright contexts with explicit `no-preference` and cache-free loads, so they could not detect (a) an owner tab holding a cached older bundle or (b) an OS-level reduced-motion preference. T062 now covers the reduced-motion branch in a normal pass. Tests still do not replicate arbitrary visitor cache state; that remains a limitation.

## 13. Visual evidence

`docs/Reports/Phase_03E_Owner_Rejection_Evidence/` contains owner-browser screenshots: `timeline-owner-reduce.jpeg`, `earth-owner-t0.jpeg`, `earth-owner-t5.jpeg`, `earth-owner-t10.jpeg` (identical), `tech-owner-13-balls.jpeg`, plus `owner-browser-diagnostics.json`. All were captured at `http://localhost:4174/`, 736×670, reduced motion, current bundle after cache-bypass reload.

## 14. Final verification

Complete suite: **92 unique tests (11 unit + 81 browser) — 92 normal PASS, 0 expected, 0 unexpected, 0 skipped**. Production build PASS (~16.5 s, unchanged chunk warning). Lint unchanged at baseline: 136 problems (109 errors, 27 warnings). T062 was made load-aware after one full-suite timing flake; its assertion strength is unchanged. No dependency or original asset was modified.

## 15. Acceptance gate

**Phase 03E is NOT accepted.** The owner must hard-reload `http://localhost:4174/` and either enable Windows animation effects (Settings → Accessibility → Visual effects → Animation effects) or explicitly authorize temporary DevTools `prefers-reduced-motion: no-preference` emulation, then visually confirm Earth rotation and the travelling light. Phase 04B remains on hold.

**Commit:** `cc9333c294d8acd678b73e33753ccb4df59bc3d9` — `test: diagnose owner browser animation environment and add reduced-motion coverage`. A follow-up documentation commit records final verification. Remote `main` before push was `a078d126b1ad75304a65a600831af3295283829f`.
