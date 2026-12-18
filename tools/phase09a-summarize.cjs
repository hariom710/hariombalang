const fs = require('fs');
const path = require('path');
const d = JSON.parse(fs.readFileSync(path.join('docs','Reports','Phase_09A_Evidence','benchmark-data.json'),'utf8'));
function med(a){const s=[...a].sort((x,y)=>x-y);return s.length?s[Math.floor(s.length/2)]:0;}
const rows = Object.entries(d).map(([k,v])=>{
  const m=v.medians;
  return {config:k, fcp:Math.round(m.fcp), lcp:Math.round(m.lcp), cls:+m.cls.toFixed(3), ttfb:Math.round(m.ttfb), dcl:Math.round(m.dcl), load:Math.round(m.load), reqs:m.resourceCount, transferKB:Math.round(m.resourceTransfer/1024), longTasks:m.longTaskCount, longTaskMs:Math.round(m.longTaskTotal), webgl:m.webglContexts, firstWebglMs:Math.round(m.firstWebglMs)};
});
console.table(rows);
// Resource breakdown from first cold desktop run
const cold = d['A_desktop_cold'].runs[0].waterfall;
const byType = {};
for (const r of cold) byType[r.type] = (byType[r.type]||0)+1;
console.log('\nCold desktop request types:', JSON.stringify(byType));
const big = [...cold].sort((a,b)=>b.encodedBytes-a.encodedBytes).slice(0,12).map(r=>({url:r.url.slice(0,60), type:r.type, KB:Math.round(r.encodedBytes/1024), startMs:r.startMs, durMs:r.durationMs}));
console.table(big);
// The throttled cold desktop waterfall timing of key resources
const thr = d['E_throttled_desktop_cold'].runs[0].waterfall;
const key = thr.filter(r=>/index-.*\.js|three-.*\.js|herobg|\.gltf|scene\.bin|fonts\.googleapis|\.woff2/.test(r.url)).map(r=>({url:r.url.slice(0,55), startMs:r.startMs, durMs:r.durationMs, KB:Math.round(r.encodedBytes/1024)}));
console.table(key);
