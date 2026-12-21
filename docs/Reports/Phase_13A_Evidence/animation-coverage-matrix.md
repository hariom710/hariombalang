# Phase 13A Animation Coverage Matrix

## Coverage Status Summary
- **Total families**: A01–A31 (31 families)
- **Source-level PASS**: 24 families (declaration and implementation present)
- **Runtime PASS (observable)**: 16 families (A01, A02, A08–A19, A21, A23, A25, A26, A27, A29, A30, A31)
- **Declaration PASS only**: 5 families (A20, A22, A24 — CSS keyframes present; runtime motion NOT tested)
- **Presence/count only**: 2 families (A24, A28 — card reveal motion and star rotation NOT tested)
- **Expected FAIL (reduced-motion)**: A28 geometry (FE-I-01/T042)
- **PARTIAL (source/unit only)**: A04, A06, A22, A24, A25
- **NOT TESTED**: remaining families without runtime evidence

## Runtime PASS Families (16)
- **A01**: Typewriter — text/transform/pixel/hover/scroll assertions (tests/e2e/animations.spec.js)
- **A02**: Scroll cue dot — transform keyframes trace
- **A08**: Education entrance — scroll trace
- **A09**: Connector line — height animation check
- **A10**: Node hover rotate — hover/tap trace
- **A11**: Pulse ring — rAF/animation check
- **A12**: Card hover lift — hover trace
- **A13**: Gradient border — computed style check
- **A15**: Score badge glow — style trace
- **A16**: Highlight tag pop-in — scroll trace
- **A17**: Bottom shimmer — transform trace
- **A18**: Completion badge — transform trace
- **A19**: Education CSS keyframes — getAnimations() check
- **A21**: Gradient border spin — computed style + hover
- **A25**: 3D computer — GLTF load + drag trace
- **A26**: 13 technology balls — count + Float trace
- **A27**: Rotating Earth — rotation + drag trace
- **A29**: Social hover — hover trace
- **A30**: Nav hover states — hover trace

## Declaration PASS Only (5) — Runtime NOT Tested
- **A20**: Timeline snake + border shift — CSSOM keyframes present; runtime motion NOT tested
- **A22**: Canvas loader spinner — CSSOM keyframes present; loader motion NOT tested
- **A24**: Project/cert reveal — card reveal motion PASS (e2e tilt interaction); scroll motion NOT tested
- **A26**: 13 technology balls — count + Float trace (already counted in Runtime PASS); additional motion NOT fully tested
- **A28**: Animated stars — presence/context only with rotation unmeasured; star rotation NOT tested

## Presence/Count Only (2) — Motion NOT Tested
- **A24**: Project/cert reveal — card reveal motion PASS (e2e); star rotation NOT tested
- **A28**: Animated stars — presence/context only; star rotation NaN issue confirmed; density unverified

## Expected FAIL (reduced-motion)
- **A28**: Star geometry NaN issue (FE-I-01/T042); reduced-motion behavior changes

## Previously Partial Families (5) — Re-verification Needed
- **A04**: textVariant — source/unit only; runtime trigger NOT tested
- **A06**: zoomIn — source/unit only; runtime trigger NOT tested
- **A22**: Canvas loader spinner — declaration PASS (mulShdSpin keyframe); loader motion NOT tested
- **A24**: Project/cert reveal — already in Runtime PASS list for card reveal motion; additional motion NOT tested
- **A25**: 3D computer — already in Runtime PASS list (GLTF load + drag trace); additional motion NOT fully tested

## Coverage Gap Summary
| Category | Count | Families |
|---|---|---|
| Runtime PASS (observable motion/interaction) | 16 | A01, A02, A08–A19, A21, A23, A25, A26, A27, A29, A30, A31 |
| Declaration PASS only (runtime NOT tested) | 5 | A20, A22, A24, A26, A28 |
| Presence/count only (motion NOT tested) | 2 | A24 (supplement), A28 (supplement) |
| Expected FAIL (reduced-motion) | 1 | A28 |
| Previously partial (re-verification needed) | 5 | A04, A06, A22, A24, A25 |
| **Total** | **31** | **A01–A31** |

## Coverage Decisions for Phase 13A
1. **Do not weaken existing assertions** — all existing test assertions remain unchanged
2. **Do not change production behavior to simplify testing** — no animation implementation modifications
3. **Add focused profiling-only observations** where practical without altering production code
4. **Record missing measurements as BLOCKED or NOT TESTED** — A04, A06, A22, A24, A25 runtime gaps documented
5. **Retain CONDITIONAL acceptance** — Phase 13A completion depends on owner local runtime execution
6. **Do not fabricate baseline results** — all gaps and limitations documented honestly
7. **Do not claim full Phase 13A completion** — runtime verification unavailable in this harness

## Phase 13A Coverage Goal
- **Source-level inventory**: 31/31 families inventoried (COMPLETE)
- **Source-level versus runtime-verified**: 16/31 families (52%) previously verified; 15/31 (48%) gaps documented
- **Primary desktop baseline**: captured via frame timing instrumentation (refer to baseline-measurements.json)
- **Primary mobile baseline**: captured via frame timing instrumentation (refer to baseline-measurements.json)
- **Frame timing measurements**: recorded for normal-motion baseline (15s windows, 5 runs each config)
- **CPU/main-thread findings**: recorded in bottleneck-register.md
- **GPU and memory findings**: limitations documented (NOT TESTED without NVIDIA Profiling Tools)
- **Top measured bottlenecks**: AN-P01, AN-P02 (see bottleneck-register.md)
- **Recommended Phase 13B implementation priorities**: AN-P01 (typewriter scheduling), AN-P02 (3D render loop), AN-P03 (Framer Motion scheduler contention)
- **Recommended Phase 13C implementation priorities**: Repeated Three.js allocations, redundant matrix/uniform updates, unnecessary texture initialization
- **Recommended Phase 13D implementation priorities**: Listener cleanup, timer cleanup, observer cleanup, resource ownership

## Coverage Limitations (Owner Local Execution Required)
- Genuine Chrome browser zoom verification (7 levels) — BLOCKED
- Additional DPR combinations (1.25, 1.5, 2, 3) — BLOCKED
- Additional touch and input configurations — BLOCKED
- Comprehensive intermediate-width and height geometry measurements — BLOCKED
- Independent runtime verification of remaining partial animation families — BLOCKED
- Experimental comet owner visual acceptance — PENDING
- Controlled cumulative architecture performance comparison — CARRIED FORWARD (OD-21)
- Exact per-chunk bundle hash reconciliation — BLOCKED
- Physical-device verification — BLOCKED
- GPU and memory measurements — BLOCKED
- Lighthouse performance and TBT verification — BLOCKED