const fs=require('fs'),path=require('path');
const d=JSON.parse(fs.readFileSync(path.join('docs','Reports','Phase_09C_Evidence','measure-candidate.json'),'utf8'));
const c=d.configs.desktop_cold.runs[0];
console.log('=== Hero computer resource inventory (desktop cold, candidate) ===');
console.log('Note: full per-resource timing is in Phase_09A detail-data.json resources array');
const detail=JSON.parse(fs.readFileSync(path.join('docs','Reports','Phase_09A_Evidence','detail-data.json'),'utf8')).desktop_cold.resources;
const dc=detail.filter(r=>r.name.includes('desktop_pc/')).sort((a,b)=>a.start-b.start);
console.log('count:',dc.length,'total transfer KB:',Math.round(dc.reduce((s,r)=>s+r.transfer,0)/1024));
dc.slice(0,10).forEach(r=>console.log(Math.round(r.start)+'ms',r.type,Math.round(r.transfer/1024)+'KB','enc='+Math.round(r.eb/1024)+'KB','dec='+Math.round(r.db/1024)+'KB',r.n));
// GLTF structure
const gltf=JSON.parse(fs.readFileSync('public/desktop_pc/scene.gltf','utf8'));
console.log('\nGLTF: images',gltf.images.length,'textures',gltf.textures.length,'materials',gltf.materials.length,'meshes',gltf.meshes.length,'buffers',gltf.buffers.length);
const imgUris=new Set(gltf.images.map(i=>i.uri).filter(Boolean));
console.log('unique image URIs:',imgUris.size,'all referenced:',[...imgUris].length===dc.filter(r=>r.name.includes('textures/')).length);
