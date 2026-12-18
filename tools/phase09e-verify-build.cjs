/*
 * Phase 09E reliable build-identity verification guard.
 * Verifies that a running preview server serves the CURRENT dist bundles.
 * Usage: node tools/phase09e-verify-build.cjs http://localhost:4190
 * Exits non-zero (fail) if the served HTML does not reference the exact
 * fingerprinted bundles present in dist/assets. Prevents stale-build tests.
 * Uses http.get (not fetch) for consistent localhost/IPv4 resolution on Node 22.
 */
const fs = require('fs');
const path = require('path');
const http = require('http');

const base = (process.argv[2] || 'http://localhost:4190').replace(/\/$/, '');

function httpGet(url) {
  return new Promise((resolve, reject) => {
    http.get(url, r => {
      let body = '';
      r.setEncoding('utf8');
      r.on('data', c => { body += c; });
      r.on('end', () => resolve({ status: r.statusCode, body }));
    }).on('error', reject);
  });
}

function distBundles() {
  const dir = path.join('dist', 'assets');
  return fs.readdirSync(dir).filter(f => /^(index|three|vendor|motion|rolldown-runtime|es)-.*\.(js|css)$/.test(f)).sort();
}

(async () => {
  const expected = distBundles();
  if (!expected.length) { console.error('FAIL: no bundles in dist/assets'); process.exit(2); }
  let res;
  try { res = await httpGet(base + '/'); }
  catch (e) { console.error('FAIL: preview unreachable: ' + e.message); process.exit(4); }
  if (res.status !== 200) { console.error('FAIL: preview HTTP ' + res.status); process.exit(3); }
  const html = res.body;

  const referenced = expected.filter(f => html.includes(f));
  const entryJs = expected.find(f => /^index-.*\.js$/.test(f));
  const entryCss = expected.find(f => /^index-.*\.css$/.test(f));
  let ok = true;
  if (!entryJs || !html.includes(entryJs)) { console.error('FAIL: served HTML missing current entry JS ' + entryJs); ok = false; }
  if (!entryCss || !html.includes(entryCss)) { console.error('FAIL: served HTML missing current entry CSS ' + entryCss); ok = false; }

  const served = [...html.matchAll(/(?:src|href)="\.?\/?(?:assets\/)?([A-Za-z0-9_-]+\.(?:js|css))"/g)].map(m => m[1]);
  const stale = served.filter(f => /^(index|three|vendor|motion|rolldown-runtime|es)-/.test(f) && !expected.includes(f));
  if (stale.length) { console.error('FAIL: served HTML references STALE bundles not in dist: ' + stale.join(', ')); ok = false; }

  console.log('dist bundles: ' + expected.join(', '));
  console.log('served & matched: ' + referenced.length + '/' + expected.length);
  if (!ok) { console.error('BUILD IDENTITY CHECK FAILED — refusing to validate against stale server'); process.exit(5); }
  console.log('PASS: preview serves current build identity (' + entryJs + ', ' + entryCss + ')');
})();
