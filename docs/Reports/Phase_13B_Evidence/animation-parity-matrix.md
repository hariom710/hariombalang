# Phase 13B Animation Parity Matrix

Scope: families touched or adjacent to Phase 13B changes. Full A01–A31 classification remains in
`docs/Reports/Phase_13A_Evidence/animation-inventory.json` (22 Runtime PASS, 5 Declaration PASS
only, 3 NOT TESTED runtime, 1 PRESENCE/COUNT ONLY, 0 expected failure).

| Family | Name | Change proximity | Source | Runtime evidence in Phase 13B | Appearance/timing |
|---|---|---|---|---|---|
| A01 | Typewriter roles | Investigated, unchanged | `Hero.jsx` | Hero scenario median 16.7 ms; component isolation confirmed by source | 7 roles, order/speeds/loop/colour unchanged |
| A03–A07 | Section reveal / variants | Contact variants hoisted (values unchanged) | `utils/motion.js`, `Contact.jsx` | To be confirmed by final e2e run | Same direction/type/delay/duration/ease |
| A20 | Timeline snake + border shift | Unchanged | `index.css` | To be confirmed by final e2e run | No CSS keyframe changes |
| A22 | Canvas loader spinner | Unchanged | `index.css` | To be confirmed by final e2e run | No keyframe changes |
| A23 | Tilt | Unchanged | `ui/Tilt.jsx` | To be confirmed by final e2e run | No options changes |
| A24 | Project/cert reveal | Card CSS investigated, unchanged | `cards/*.jsx`, `index.css` | To be confirmed by final e2e run | No changes |
| A25 | 3D computer | Unchanged (Phase 13C boundary) | `canvas/Computers.jsx` | TechStack scenario; canvas count unchanged | No model/controls/render changes |
| A26 | 13 technology balls | Unchanged | `canvas/Ball.jsx` | 13 balls verified before/after | Count/timing unchanged |
| A27 | Rotating Earth | Re-render source removed; canvas untouched | `canvas/Earth.jsx` | Contact scenario; canvas identity preserved | autoRotate/controls unchanged |
| A28 | Animated stars | Unchanged (Phase 13C boundary) | `canvas/Stars.jsx` | No geometry/render changes | Density/rotation unchanged |
| A31 | Global smooth scroll | Unchanged | `index.css` | Navigation e2e | No anchor changes |

Experimental comet (`canvas/Comet.jsx`) is preserved and not modified; owner visual acceptance remains PENDING.
No new device-specific restrictions, no light theme, no animation libraries removed.
