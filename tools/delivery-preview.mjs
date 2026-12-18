/*
 * Phase 09E hosting-independent local delivery verification server.
 * Serves dist/ with a representative production delivery policy:
 *  - fingerprinted assets (assets/* with hash): public, max-age=31536000, immutable
 *  - HTML entry: no-cache (revalidate)
 *  - public/ models & textures: no-cache (mutable, unversioned URLs)
 *  - brotli/gzip content-encoding with Vary: Accept-Encoding when a precomputed
 *    or on-the-fly compressed variant is available
 * This is LOCAL VERIFICATION ONLY — not deployed hosting. No Netlify/DNS changes.
 * Usage: node tools/delivery-preview.mjs [--port 4192] [--no-compress]
 */
import http from 'http';
import fs from 'fs';
import path from 'path';
import zlib from 'zlib';

const args = process.argv.slice(2);
const port = args.includes('--port') ? Number(args[args.indexOf('--port') + 1]) : 4192;
const compress = !args.includes('--no-compress');
const DIST = path.resolve('dist');

const MIME = {
  '.html':'text/html; charset=utf-8', '.js':'text/javascript', '.css':'text/css',
  '.json':'application/json', '.gltf':'model/gltf+json', '.bin':'application/octet-stream',
  '.png':'image/png', '.webp':'image/webp', '.jpeg':'image/jpeg', '.jpg':'image/jpeg',
  '.svg':'image/svg+xml', '.woff2':'font/woff2', '.txt':'text/plain',
};
const COMPRESSIBLE = /\.(html|js|css|json|gltf|svg|txt)$/i;

function headersFor(relPath, stat) {
  const h = { 'Content-Type': MIME[path.extname(relPath).toLowerCase()] || 'application/octet-stream' };
  const base = path.posix.basename(relPath);
  const fingerprinted = relPath.startsWith('assets/') && /-[A-Za-z0-9_-]{8,}\./.test(base);
  if (fingerprinted) h['Cache-Control'] = 'public, max-age=31536000, immutable';
  else if (relPath.endsWith('.html') || relPath === '') h['Cache-Control'] = 'no-cache';
  else h['Cache-Control'] = 'no-cache'; // public/ models/textures: mutable, revalidate
  h['ETag'] = `W/"${stat.size}-${Math.floor(stat.mtimeMs)}"`;
  h['X-Content-Type-Options'] = 'nosniff';
  h['Referrer-Policy'] = 'strict-origin-when-cross-origin';
  return h;
}

const server = http.createServer((req, res) => {
  const urlPath = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  let rel = urlPath.replace(/^\/+/, '') || 'index.html';
  let full = path.join(DIST, rel);
  if (!full.startsWith(DIST)) { res.writeHead(403); return res.end(); }
  if (!fs.existsSync(full) || fs.statSync(full).isDirectory()) full = path.join(DIST, 'index.html');
  const stat = fs.statSync(full);
  const h = headersFor(rel, stat);

  // Conditional GET (revalidation) — for no-cache resources.
  if (req.headers['if-none-match'] === h.ETag) { res.writeHead(304, { 'ETag': h.ETag, 'Cache-Control': h['Cache-Control'] }); return res.end(); }

  let body = fs.readFileSync(full);
  if (compress && COMPRESSIBLE.test(full) && req.headers['accept-encoding']) {
    const ae = req.headers['accept-encoding'];
    if (ae.includes('br')) { body = zlib.brotliCompressSync(body); h['Content-Encoding'] = 'br'; h['Vary'] = 'Accept-Encoding'; }
    else if (ae.includes('gzip')) { body = zlib.gzipSync(body); h['Content-Encoding'] = 'gzip'; h['Vary'] = 'Accept-Encoding'; }
  }
  res.writeHead(200, h);
  res.end(body);
});
server.listen(port, '127.0.0.1', () => console.log(`delivery-preview (local verification only) on http://localhost:${port}`));
