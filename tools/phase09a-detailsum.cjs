const fs=require('fs'),path=require('path');
const d=JSON.parse(fs.readFileSync(path.join('docs','Reports','Phase_09A_Evidence','detail-data.json'),'utf8'));
for(const [k,v] of Object.entries(d)){
  console.log('\n===',k,'===');
  console.log('nav:',JSON.stringify(v.nav),'marks:',JSON.stringify(v.marks));
  console.log('canvases:',v.canvases,'heapKB:',Math.round((v.heaps||0)/1024),'offscreen reqs:',v.offscreenRequests,'offscreen KB:',v.offscreenTransferKB);
  console.table(Object.entries(v.byCat).map(([c,x])=>({category:c,count:x.count,transferKB:x.transferKB,encodedKB:x.encodedKB})));
  const top=[...v.resources].sort((a,b)=>b.transfer-a.transfer).slice(0,10).map(r=>({name:r.name.slice(0,50),type:r.type,startMs:r.start,KB:Math.round(r.transfer/1024)}));
  console.table(top);
}
