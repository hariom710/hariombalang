# Phase 13A Animation Coverage Matrix

## Coverage Status Summary (Phase 13A-R3 reconciled)
- **Total families**: A01–A31 (31 families), one primary classification each
- **Runtime PASS (observable or verified motion)**: 22 families
- **Declaration PASS only**: 5 families (A03–A07 — variant keyframes present; runtime motion NOT tested in harness)
- **NOT TESTED (runtime)**: 3 families (A14, A20, A22)
- **PRESENCE/COUNT ONLY**: 1 family (A24)
- **Expected FAIL (animation family)**: NONE — T042 and TA28 both PASS within the 157/157 regression suite
- **Outside Runtime PASS**: 9 families (not 15)
- Primary classifications sum to 31; computed programmatically from `animation-inventory.json` (`verificationStatus` field).

## Runtime PASS Families (22)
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
- **A28**: Animated stars — TA28 changing-matrix test PASS (`tests/e2e/graphics.spec.js:36-60`); T042 no-NaN PASS; star canvas observed active in profiling smoke run
- **A29**: Social hover — hover trace
- **A30**: Nav hover states — hover trace
- **A31**: Global smooth scroll — anchor timing check

## Declaration PASS Only (5) — Runtime NOT Tested
- **A03**: Section reveal — variant keyframes present; runtime motion NOT tested
- **A04**: textVariant — variant keyframes present; runtime trigger NOT tested
- **A05**: fadeIn — variant keyframes present; runtime trigger NOT tested
- **A06**: zoomIn — variant keyframes present; runtime trigger NOT tested
- **A07**: slideIn — variant keyframes present; runtime trigger NOT tested

## NOT TESTED (runtime) (3)
- **A14**: Floating particles — particle count known; animation behavior NOT measured
- **A20**: Experience travelling light — CSS keyframes present; runtime motion NOT tested
- **A22**: Canvas loader spinner — `mulShdSpin` keyframe present; loader motion NOT tested

## PRESENCE/COUNT ONLY (1) — Motion NOT Fully Tested
- **A24**: Project/cert reveal — card reveal motion PASS (e2e); scroll-triggered motion NOT tested

## Expected FAIL — NONE
- No animation family is an expected failure. T042 (`tests/e2e/graphics.spec.js:27-34`) and TA28 (`tests/e2e/graphics.spec.js:36-60`) both PASS within the 157/157 suite.
- The only graphics expected-failure annotation is FE-I-18/T045 (WebGL context restoration), a test-infrastructure condition, not an animation-family failure.

## Coverage Gap Summary
| Category | Count | Families |
|---|---|---|
| Runtime PASS (observable or verified motion) | 22 | A01, A02, A08–A19, A21, A23, A25–A31 |
| Declaration PASS only (runtime NOT tested) | 5 | A03, A04, A05, A06, A07 |
| NOT TESTED (runtime) | 3 | A14, A20, A22 |
| PRESENCE/COUNT ONLY (motion NOT fully tested) | 1 | A24 |
| Expected FAIL (animation family) | 0 | none — T042/TA28 PASS |
| **Total** | **31** | **A01–A31** |

Note: earlier "PARTIAL" designations for A04, A06, A22, A24, A25 were a pre-Phase-13A methodology. Under the primary single-classification scheme, A04/A06 are Declaration PASS only, A22 is NOT TESTED runtime, A24 is PRESENCE/COUNT ONLY, and A25 is Runtime PASS (GLTF load + drag trace).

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
- **Source-level versus runtime-verified**: 22/31 families (71%) with observable or verified motion evidence; 9/31 (29%) outside Runtime PASS (5 Declaration PASS only, 3 NOT TESTED runtime, 1 PRESENCE/COUNT ONLY)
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
- Experimental comet — `src/components/canvas/Comet.jsx`, rendered in `Contact.jsx:119`; separate from A01–A31; preserved and not modified; owner visual acceptance PENDING (no Phase 13B changes authorized)
- Controlled cumulative architecture performance comparison — CARRIED FORWARD (OD-21)
- Exact per-chunk bundle hash reconciliation — BLOCKED
- Physical-device verification — BLOCKED
- GPU and memory measurements — BLOCKED
- Lighthouse performance and TBT verification — BLOCKED