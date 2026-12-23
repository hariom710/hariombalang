# Phase 13C Animation and Rendering Parity Matrix

**Production rendering changes: none.** All 31 animation families remain at their Phase 13B state.

| System / Family | Original appearance & timing | Phase 13C state | Runtime evidence | Visual parity | Risk |
|---|---|---|---|---|---|
| A01 Typewriter (7 roles, green) | unchanged | unchanged | A01 e2e PASS | identical | none |
| A02–A31 (31 families total) | unchanged | unchanged | 133/133 e2e PASS (declaration/presence/runtime per Phase 13A inventory) | identical | none |
| A25 3D computer | interactive demand renderer, desktop only | unchanged | A25 drag e2e PASS; 0 draws during static hero | identical | none |
| A26 13 technology balls | 13 Float-animated icosahedron+Decal canvases | unchanged | T056 desktop, T059 mobile, C01/C02 PASS; 2 draws/frame/ball | identical | none |
| A27 Rotating Earth | `frameloop=always`, OrbitControls autoRotate | unchanged | T055, T060, T062, A27 PASS; 1 draw/frame | identical | none |
| A28 Animated stars | 1666 points, delta-based rotation | unchanged | TA28, T042, A28 PASS; 1 draw/frame | identical | none |
| A29/A30 hover, borders, gradients | unchanged | unchanged | A19, A21, A29, A30, DT04 PASS | identical | none |
| A31 smooth scrolling | unchanged | unchanged | A31, live-responsive PASS | identical | none |
| Experimental comet | CSS overlay, 8–15 s interval | unchanged | Phase 13A/13B coverage matrix | identical | **owner visual acceptance PENDING** |

**Distinction:** Full e2e suite PASS establishes runtime verification for the tests listed; it does not constitute independent runtime verification of every one of the 31 families individually. Phase 13A inventory classification (22 Runtime PASS, 5 Declaration PASS only, 3 NOT TESTED runtime, 1 PRESENCE/COUNT ONLY) remains authoritative.
