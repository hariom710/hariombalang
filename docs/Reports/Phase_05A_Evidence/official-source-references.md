# Official source references (research date 2026-12-16)

Version numbers, engines and peer ranges were read from the official npm registry (`https://registry.npmjs.org/<package>`) using read-only `npm view` commands. Raw responses are stored in `version-metadata.json`, `version-details.json` and `technology-inventory.json`.

| Topic | Source | Verified fact |
|---|---|---|
| Node.js LTS status | https://nodejs.org/en/about/previous-releases | v20 EOL March 2026; v22, v24 and v26 are LTS on 2026-12-16 |
| Vitest 5.1.2 | https://registry.npmjs.org/vitest | engines ^22.12||^24||>=26; peer vite ^6.4||^7||^8 |
| Vite 8.4.4 | https://registry.npmjs.org/vite | engines ^20.19||>=22.12; esbuild ^0.27/0.28 peer |
| Vite React plugin 6.3.1 | https://registry.npmjs.org/@vitejs/plugin-react | peer vite ^8; engines ^20.19||>=22.12 |
| React Router 7.18.7 | https://registry.npmjs.org/react-router-dom | engines node >=20; peers react/react-dom >=18 |
| React 18.3.1 | https://registry.npmjs.org/react | latest supported v18 release |
| R3F 8.18.0 | https://registry.npmjs.org/@react-three/fiber | peers react >=18 <19, three >=0.133 |
| R3F 9.8.2 | https://registry.npmjs.org/@react-three/fiber | peers react >=19 <19.4, three >=0.156 |
| drei 9.122.0 | https://registry.npmjs.org/@react-three/drei | peers react ^18, three >=0.137, fiber ^8; depends on gainmap-js ^3.0.6 |
| drei 9.100.0 / 9.80.0 | https://registry.npmjs.org/@react-three/drei | no gainmap-js dependency; peers three >=0.137 |
| gainmap-js 3.0.5-3.7.5 | https://registry.npmjs.org/@monogrid/gainmap-js | peer three >=0.159 |
| timeline component 4.0.0 | https://registry.npmjs.org/react-vertical-timeline-component | supports React 16.8-19; no postinstall script |
| jsdom 28.1.0 | https://registry.npmjs.org/jsdom | engines node >=20.19, compatible with current 22.21.1 |
| jsdom 31.3.0 | https://registry.npmjs.org/jsdom | engines node >=22.22.2 (above current runtime) |
| ESLint 9.39.5 | https://registry.npmjs.org/eslint | common compatible target for plugin-react 7.37.5 and plugin-refresh 0.5.8 |

No prerelease, alpha, beta or release-candidate version is recommended. Compatibility here means metadata/documentation compatibility; runtime compatibility must be verified in 05B-05I.
