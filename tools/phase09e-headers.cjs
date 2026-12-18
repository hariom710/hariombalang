const http = require('http');
function get(url){
  return new Promise((res,rej)=>http.get(url,r=>{let b='';r.on('data',c=>b+=c);r.on('end',()=>res({status:r.statusCode,headers:r.headers}));}).on('error',rej));
}
(async()=>{
  const targets=[
    ['vite-preview JS','http://localhost:4180/assets/index-DTNYftOO.js'],
    ['vite-preview HTML','http://localhost:4180/'],
    ['vite-preview hero PNG','http://localhost:4180/assets/herobg-CSqWnoE3.png'],
    ['vite-preview model gltf','http://localhost:4180/desktop_pc/scene.gltf'],
  ];
  for(const [name,url] of targets){
    try{const r=await get(url);const h=r.headers;console.log('\n'+name+' ('+r.status+')');console.log('  Cache-Control:',h['cache-control']||'(none)');console.log('  ETag:',h.etag||'(none)','Last-Modified:',h['last-modified']||'(none)');console.log('  Content-Type:',h['content-type']||'(none)','Content-Encoding:',h['content-encoding']||'(none)');}
    catch(e){console.log(name,'FAIL',e.message);}
  }
})();
