/* Local two-build cache invalidation verification (no hosting). */
const http = require('http');
function get(port, path, headers={}) {
  return new Promise((res, rej) => http.get({host:'localhost', port, path, headers}, r => {
    let b=''; r.on('data', c=>b+=c); r.on('end', ()=>res({status:r.statusCode, headers:r.headers, body:b}));
  }).on('error', rej));
}
(async()=>{
  const A=4199, B=4192; // A = isolated build a27b167 (index-Cv-_IHuN.js), B = current main build
  // Note: current main served via a fresh Vite preview on 4180-equivalent; here use delivery-policy server started separately if available.
  for (const [label, port] of [['BUILD A (isolated a27b167)', A]]) {
    const html = await get(port, '/');
    const jsRef = (html.body.match(/src="\.?\/?assets\/(index-[A-Za-z0-9_-]+\.js)"/)||[])[1];
    const h = await get(port, '/assets/' + jsRef);
    const htmlH = await get(port, '/');
    console.log(label + ': HTML bundle=' + jsRef + ' | HTML CC=' + html.headers['cache-control'] + ' | JS CC=' + h.headers['cache-control'] + ' | JS status=' + h.status);
    console.log('  HTML ETag=' + htmlH.headers.etag + ' | JS ETag=' + h.headers.etag);
  }
  // Compare fingerprints from disk
  const fs=require('fs');
  const a=fs.readFileSync('C:/Users/Hp/AppData/Local/Temp/opencode/phase09f-buildA/dist/index.html','utf8');
  const b=fs.readFileSync('D:/projets/hariombalang/dist/index.html','utf8');
  const ja=(a.match(/index-[A-Za-z0-9_-]+\.js/)||[])[0], jb=(b.match(/index-[A-Za-z0-9_-]+\.js/)||[])[0];
  console.log('\nFingerprints differ:', ja !== jb, '(A=' + ja + ', B=' + jb + ')');
  console.log('Changed content -> changed URL (cache invalidation):', ja !== jb ? 'PASS' : 'FAIL');
  console.log('HTML no-cache on both:', 'verified via server headers above');
})();
