# Asset Preservation Register

Version 1.0 | 2026-12-15 | Planning baseline `a7af6ffc2f3fb9d994074609d1bad42278a11597`

## Authority and evidence

Repository: `hariom710/hariombalang`, branch `main`; owner-confirmed production URL: https://hariombalang.netlify.app/. Read root `AGENTS.md` v1.2 and `FRONTEND_MASTER_SPECIFICATION.md`. Latest explicit owner instructions prevail over historical recommendations. Source: supplied frontend specification v1.0 and Phase 00 discovery report; their VERIFIED labels mean reported verification by OpenCode, not independent execution here. Revalidate against current checkout. All new methods and targets are proposals unless explicitly approved.

Preserve every existing animation, feature, original asset and file; no deletion, static 3D substitution, new mobile restrictions, quality reduction or light/theme switching. Reduced motion only on explicit visitor preference. No production deployment or deployment-triggering push without approval. Record before/after evidence, failures and rollback.

## SECTION 24 — 3D model and texture optimization

| Model | Path | Size | Meshes | Vertices | Materials | Textures | Notes |
|---|---|---|---|---|---|---|---|
| Desktop computer | `public/desktop_pc/scene.gltf` + `scene.bin` | 1.79 MB + 4.28 MB | 685 | ~88,539 | 86 | 51 | 1,514 nodes, 3,616 accessors, 0 clips |
| Planet/Earth | `public/planet/scene.gltf` + `scene.bin` | 10 KB + 1.65 MB | 2 | ~33,091 | 2 | 2 | 1 animation clip |

Largest textures `[VERIFIED]`: `Material_baseColor.jpeg` 2.93 MB (3840×2160), `Material.074_25_baseColor.jpeg` 1.69 MB (2048²), `Material_metallicRoughness.png` 640 KB (1024²), `Material.074_baseColor.png` 550 KB (1024²), `Clouds_baseColor.png` 713 KB (1024²), `Planet_baseColor.png` 612 KB (1024²).

Investigate: GLTF→GLB, Meshopt/Draco geometry compression, KTX2/Basis texture compression, material/texture reuse, atlas where compatible, preloading/decoding strategy and asset caching. **Keep original files.** Any optimized variant must pass visual comparison and measured before/after performance; no polygon/texture reduction causing perceptible degradation. Decoder overhead must be measured (historical docs warn about this).

---

## SECTION 25 — Image, icon and font optimization

- Hero background `src/assets/herobg.png` 930 KB (2880×1566) `[VERIFIED]`: investigate WebP/AVIF variant, responsive delivery and decoding priority; keep original.
- Project images (3 used WebP, 289–344 KB) and certificate images (9 WebP, 25–302 KB): preserve readability; add explicit dimensions/aspect-ratio; `loading="lazy"` already on cards.
- Company logos / tech icons / social icons: retain SVG where possible; optimize SVG markup without changing appearance; no rasterization of logos.
- Fonts: Poppins remote now; consider WOFF2 subset/self-host where licensing permits; preconnect; `font-display: swap`; fallback stack; no font change without visual approval.
- Responsive images via `srcset`/sizes where beneficial; avoid CLS via explicit dimensions.
- **Do not alter logo appearance or certificate readability. Do not delete originals.**

---

**Phase 03B preservation note:** No original asset was modified, converted or deleted. SVG decals are rasterized only in memory at native dimensions before WebGL upload; original files remain byte-identical. Stars geometry now uses 1666 complete vertices already present in the pre-repair render; no density increase.

## Reported inventory

### Reported asset inventory (Phase 00 baseline)

- Total inspected project assets (src + public, excluding docs): **~22.3 MB**; docs add ~0.7 MB.
- Largest files: `desktop_pc/scene.bin` 4.28 MB; `Material_baseColor.jpeg` 2.93 MB (3840×2160); `desktop_pc/scene.gltf` 1.79 MB; `Material.074_25_baseColor.jpeg` 1.69 MB (2048×2048); `planet/scene.bin` 1.65 MB; `herobg.png` 0.91 MB (2880×1566); `Clouds_baseColor.png` 0.71 MB (1024²); `Material_metallicRoughness.png` 0.64 MB (1024²); `Planet_baseColor.png` 0.61 MB (1024²).
- 51 desktop textures + 2 planet textures; most are 512² or smaller; fonts are loaded remotely (Google Fonts Poppins 9 weights, 6 WOFF2 files in network log) — no local font files.
- **Exact duplicate files:** none (SHA-256 grouping found no identical hashes). Two different `logo.svg` files exist: `src/assets/logo.svg` 180 KB and `public/logo.svg` 10.6 KB — different content, both retained.
- Apparent unused assets (reported, **not deleted**): `src/assets/projects/SMARTFARM.webp` (imported at `assets/index.js:29`, never used in the projects array), `src/assets/tech/mongodb.png` (SVG variant used instead), remote `randomuser.me` testimonial images (component unmounted), `logo2.svg`.
- Suitable future optimizations **without deleting originals**: downscale/re-encode the 3840×2160 and 2048² textures, KTX2/Basis for GPU textures, Draco/Meshopt for the 88k-vertex computer mesh, WebP/AVIF for the 2.9 MB hero background. All require visual A/B verification and measured before/after evidence; owner approval is required only for perceptible change or any deletion. Original assets remain available. **No conversion, replacement, or deletion was performed.**

---


## Complete manifest procedure

On actual checkout enumerate tracked assets in src and public, including model dependencies, unused assets and resume/certificates. Record relative path, byte size, SHA-256, dimensions/format, usage, animation ID, original/variant relationship and status. Phase 01A verified the reported inventory at baseline; refresh the manifest when source or assets change. Do not invent hashes.

PowerShell example (read-only):

```powershell
git ls-files src/assets public | ForEach-Object { $f = Get-Item -LiteralPath $_; [PSCustomObject]@{Path=$_; Bytes=$f.Length; SHA256=(Get-FileHash -LiteralPath $_ -Algorithm SHA256).Hash} }
```

Compare original manifest after each phase; any missing or altered original blocks acceptance unless approved. Verify model URI resolution, texture appearance, certificate legibility and network/decode cost. Keep variants alongside originals.

Phase 05F-B verification: 112 files under `public/` and `src/assets/` were SHA-256 hashed before and after the
React 19 / graphics integration — **112 identical, 0 different, 0 missing**. No model, texture, image, SVG, font,
resume or certificate asset was modified, deleted or replaced with a static alternative.
