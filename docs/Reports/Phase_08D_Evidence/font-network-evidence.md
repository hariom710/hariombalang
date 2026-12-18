# Phase 08D Evidence — Font Network and Performance Measurements

## Environment
- Preview: Vite production preview at http://localhost:4180/
- Browser: Chrome (OpenCode browser), viewport 1280x720
- Build: vite 8.4.4, dist/index.html 4.44 kB
- Config measured: 9-weight vs 6-weight Google Fonts CSS2 URL

## Baseline font requests (9 weights in URL)
- CSS2 stylesheet: fonts.googleapis.com/css2?family=Poppins:wght@100;200;300;400;500;600;700;800;900&display=swap
- Stylesheet: raw 10,910 bytes, gzip 663 bytes, 27 @font-face rules
- Font files downloaded: 9 (weights 400,500,600,700,800,900 only), total 63,464 bytes:
  - 7816, 7884, 7632, 8000, 7748, 5644, 5484, 5432, 7824 bytes
- Weights 100/200/300 declared but NOT downloaded by browser
- Font content-type: font/woff2; cache-control: public, max-age=31536000
- Stylesheet cache: private, max-age=86400, stale-while-revalidate=604800

## Candidate font requests (6 weights in URL)
- CSS2 stylesheet: fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800;900&display=swap
- Stylesheet: raw 7,272 bytes, gzip 580 bytes, 18 @font-face rules
- Font files downloaded: same 9 URLs, same byte sizes (identity verified)
- Saved: 3,638 raw bytes, 83 gzip bytes, 9 @font-face rules

## Typography parity (candidate build, computed styles)
- body: fontFamily "Poppins, sans-serif", weight 400, 16px, line-height 24px
- h1: fontFamily "Poppins, sans-serif", weight 900, 60px, line-height 90px
- document.fonts.status: loaded
- Loaded faces: Poppins 400,400,500,500,600,700,700,800,900
- Console errors: 0
- Screenshot: hero + navbar + 3D computer + technology balls rendered correctly

## Initial-load network capture (candidate build, fresh tab)
- Total requests: 100
- By type: script 5, stylesheet 1, image 26, font 9, other 2, fetch 57
- Model requests: desktop_pc/scene.gltf, desktop_pc/scene.bin, planet/scene.gltf, planet/scene.bin
- Texture requests (fetch, /textures/): 53
- logo.svg requested 3 times (2x HTTP 304)

## Performance trace (cold, ignoreCache reload)
- recordedEvents 52,332; longTasks 1; longTaskBlocking 174.847 ms
- RunTask 14,224 / 8,701 ms total (max 224.847)
- FireAnimationFrame 1,496 / 2,373 ms; FunctionCall 2,681 / 2,339 ms
- UpdateLayoutTree 748 / 2,217 ms; Paint 5,571 / 586 ms
- IntersectionObserver computeIntersections 1,497 / 147 ms
- NOTE: trace tool does not compute LCP/INP/CLS. Not claimed.

## Largest runtime resources
three-Dr5Q3jIs.js 976.86 KB (263.28 gzip); herobg PNG 930.52 KB; logo SVG 180.06 KB; vendor JS 254.20 KB (80.54 gzip); fonts 63.46 KB total.
