# Phase 05D official references and decisions

## Sources
- React Router v7 upgrade guide: https://reactrouter.com/en/main/upgrading/v7
- React Router installation/API: https://reactrouter.com/en/main/start/tutorial
- npm registry metadata: https://registry.npmjs.org/react-router-dom and https://registry.npmjs.org/react-router
- Advisory IDs (Phase 04D/05BC residual matrix): GHSA-wrjc-x8rr-h8h6, GHSA-337j-9hxr-rhxg, GHSA-7m2v-44vx-v55w, GHSA-x8j4-g9rr-8j87

## Verified metadata
- react-router-dom 7.18.7: engines node >=20; peers react >=18, react-dom >=18.
- Installed React 18.2.0 satisfies the peer range; no React upgrade was performed.
- `@remix-run/router` is no longer present after v7 (router packages consolidated).

## Decisions
- Upgraded only `react-router-dom` ^6.30.6 → ^7.18.7; npm resolved `react-router` 7.18.7 transitively.
- No application source change was needed: the project uses only `BrowserRouter` and `Link`, with hash anchors handled by the existing App mount effect.
- No framework mode, loaders, actions, SSR, new routes or server-side architecture introduced.

## Carried forward
- three/gainmap-js peer mismatch and Rolldown BatchedMesh warning remain Phase 05F items.
- Production hosting/deep-link behavior remains unverified without a deployed host.
