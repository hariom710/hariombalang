/*
 * Phase 09E compression measurement: raw vs gzip vs brotli for representative
 * production assets by content type. Uses Node zlib (no new dependencies).
 * Reports decoded-to-original identity via hash of decompressed output.
 */
const fs = require('fs');
const zlib = require('zlib');
const path = require('path');
const crypto = require('crypto');

const files = [
  'dist/index.html',
  'dist/assets/index-DTNYftOO.js',
  'dist/assets/three-Dr5Q3jIs.js',
  'dist/assets/index-i5w60DBr.css',
  'dist/assets/herobg-CSqWnoE3.png',
  'dist/assets/logo-CcJg_X-x.svg',
  'public/desktop_pc/scene.gltf',
];
function gzipSync(b){return zlib.gzipSync(b,{level:9});}
function brotliSync(b){return zlib.brotliCompressSync(b,{params:{[zlib.constants.BROTLI_PARAM_QUALITY]:11}});}
function sha(b){return crypto.createHash('sha256').update(b).digest('hex').slice(0,12);}

console.log('file | raw | gzip | brotli | gzip% | brotli% | roundtrip-identity');
for(const f of files){
  if(!fs.existsSync(f)){console.log(f+' MISSING');continue;}
  const raw=fs.readFileSync(f);
  const gz=gzipSync(raw), br=brotliSync(raw);
  const rtG=crypto.createHash('sha256').update(zlib.gunzipSync(gz)).digest('hex')===crypto.createHash('sha256').update(raw).digest('hex');
  const rtB=crypto.createHash('sha256').update(zlib.brotliDecompressSync(br)).digest('hex')===crypto.createHash('sha256').update(raw).digest('hex');
  console.log(path.basename(f)+' | '+(raw.length/1024).toFixed(1)+'KB | '+(gz.length/1024).toFixed(1)+'KB | '+(br.length/1024).toFixed(1)+'KB | '+(100*(1-gz.length/raw.length)).toFixed(1)+'% | '+(100*(1-br.length/raw.length)).toFixed(1)+'% | gzip:'+rtG+' brotli:'+rtB);
}
