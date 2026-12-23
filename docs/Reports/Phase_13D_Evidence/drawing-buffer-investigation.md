# preserveDrawingBuffer Investigation (Phase 13D-13)

## Production dependency scan
- Enabled in `src/components/canvas/Ball.jsx:92`, `Computers.jsx:70`, `Earth.jsx:38`.
- `toDataURL` / `toBlob` / `readPixels` / `captureStream` do **not** appear in any production source.
- Sole direct consumer: `tests/e2e/helpers.js:68` `canvas.toDataURL()` used for animation motion-hash verification across T055–T062, A01–A31, C01/C02, and graphics recovery specs.

## Isolated diagnostic candidate (not committed)
Temporarily removed `preserveDrawingBuffer: true` from the three canvas files, built to a temporary outDir (`index-mnsam1fj.js`), served on port 4200, and compared on hardware Chrome 159 (AMD Radeon D3D11) against the production build on port 4199 (Contact section, 10 s):

| Build | TaskDuration (s / 10 s) | ScriptDuration (s / 10 s) | rAF ticks / 10 s | `canvas.toDataURL()` non-empty |
|---|---|---|---|---|
| Production baseline | 8.522 | 1.343 | 1398 | true |
| Diagnostic without preserveDrawingBuffer | 9.114 | 1.519 | 1074 | true |

**Result:** No demonstrated improvement (TaskDuration and rAF ticks slightly worse within run variability on hardware). All temporary source edits and the temporary build were fully restored/removed.

## Disposition
**REJECTED / NO CHANGE REQUIRED.** No production dependency exists, but the setting is required by the existing deterministic verification suite, and removing it provides no measurable benefit even on a hardware-accelerated backend. Retaining it preserves verification strength and demand-rendered canvas capture reliability.
