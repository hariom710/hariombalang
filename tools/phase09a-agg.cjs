const fs=require('fs'),path=require('path');
const d=JSON.parse(fs.readFileSync(path.join('docs','Reports','Phase_09A_Evidence','benchmark-data.json'),'utf8'));
function cat(name){
  if(name.includes('fonts.googleapis')||name.includes('fonts.gstatic'))return 'font';
  if(/\.js(\?|$)/.test(name))return 'js';
  if(/\.css(\?|$)/.test(name))return 'css';
  if(/\.gltf|\.bin/.test(name))return 'model';
  if(/textures\//.test(name))return 'texture';
  if(/\.png|\.webp|\.jpeg|\.jpg|\.svg/.test(name))return 'image';
  return 'other';
}
for(const cfg of ['A_desktop_cold','C_mobile_cold','E_throttled_desktop_cold']){
  const r=d[cfg].runs[0];
  const by={};
  for(const x of r.waterfall){const c=cat(x.url);by[c]=by[c]||{n:0,bytes:0};by[c].n++;by[c].bytes+=x.encodedBytes;}
  console.log('\n===',cfg,'(CDP waterfall) total reqs',r.waterfall.length,'===');
  console.table(Object.entries(by).map(([c,v])=>({category:c,count:v.n,bytesKB:Math.round(v.bytes/1024)})));
  console.log('font reqs:',r.waterfall.filter(x=>cat(x.url)==='font').map(x=>x.url.slice(0,75)+' '+x.encodedBytes+'B').join('\n'));
}
