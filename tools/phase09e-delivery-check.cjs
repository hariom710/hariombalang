const http=require('http');
function get(url,headers={}){return new Promise((res,rej)=>http.get(url,{headers},r=>{let n=0;r.on('data',c=>n+=c.length);r.on('end',()=>res({status:r.statusCode,headers:r.headers,bytes:n}));}).on('error',rej));}
(async()=>{
  const B='http://localhost:4192';
  const cases=[
    ['fingerprinted JS','/assets/index-DTNYftOO.js',{'accept-encoding':'br'}],
    ['fingerprinted CSS','/assets/index-i5w60DBr.css',{'accept-encoding':'gzip'}],
    ['HTML','/',{}],
    ['model gltf','/desktop_pc/scene.gltf',{'accept-encoding':'br'}],
    ['hero PNG','/assets/herobg-CSqWnoE3.png',{'accept-encoding':'br'}],
    ['fingerprinted JS no-encoding','/assets/index-DTNYftOO.js',{}],
  ];
  for(const [n,p,h] of cases){
    try{const r=await get(B+p,h);console.log(n+': '+r.status+' | CC='+r.headers['cache-control']+' | CE='+(r.headers['content-encoding']||'none')+' | Vary='+(r.headers.vary||'none')+' | bytes='+r.bytes+' | ETag='+r.headers.etag);}
    catch(e){console.log(n,'FAIL',e.message);}
  }
  // Revalidation: send If-None-Match from first JS fetch
  const first=await get(B+'/assets/index-DTNYftOO.js',{});
  const r=await get(B+'/assets/index-DTNYftOO.js',{'if-none-match':first.headers.etag});
  console.log('revalidation (If-None-Match): '+r.status+' | bytes='+r.bytes);
})();
