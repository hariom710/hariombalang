# Phase 05B+05C migration notes

## Official references
- Vite 8 migration guide: https://vite.dev/guide/migration (Rolldown migration; removal of object-form `output.manualChunks`; deprecated `build.rollupOptions` → `build.rolldownOptions`)
- Rolldown manual code splitting: https://rolldown.rs/in-depth/manual-code-splitting (`output.codeSplitting.groups`)
- npm registry metadata: https://registry.npmjs.org/vitest, /vite, /@vitejs/plugin-react, /jsdom, /@testing-library/react

## Decisions
1. Upgraded Vitest 0.34.6 → 5.1.2 to resolve the critical UI-server advisory and tinypool advisories.
2. Upgraded Vite 4.5.14 → 8.4.4 to resolve high dev-server advisories and satisfy Vitest 5's peer range; plugin-react 4.0.3 → 6.3.1 to satisfy Vite 8.
3. jsdom 24.1.3 → 28.1.0 because jsdom 31 requires Node >=22.22.2 while the installed runtime is 22.21.1.
4. Added direct `@testing-library/dom@10.4.2` as required by Testing Library 16; jest-dom 8 requires Vitest 5 and DOM 10.
5. Migrated build chunking to `build.rolldownOptions.output.codeSplitting.groups` with vendor/three/motion groups matching the prior intent. No code-splitting redesign.

## Non-blocking warning
Rolldown reports `[IMPORT_IS_UNDEFINED] BatchedMesh` from `three-mesh-bvh` because three@0.155 has no BatchedMesh export. The build, all 113 tests, WebGL and animation checks pass. Recorded for the Phase 05F graphics migration.
