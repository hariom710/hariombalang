const fs=require('fs'),path=require('path');
const detail=JSON.parse(fs.readFileSync(path.join('docs','Reports','Phase_09A_Evidence','detail-data.json'),'utf8')).desktop_cold.resources;
const imgs=detail.filter(r=>/projects\/|certificates\/|\.webp|\.png/.test(r.name)&&!r.name.includes('desktop_pc')&&!r.name.includes('planet')&&!r.name.includes('herobg'));
console.log('Below-fold/other images at initial load:',imgs.length,'total KB:',Math.round(imgs.reduce((s,r)=>s+r.transfer,0)/1024));
imgs.sort((a,b)=>a.start-b.start).forEach(r=>console.log(Math.round(r.start)+'ms',Math.round(r.transfer/1024)+'KB',r.name));
