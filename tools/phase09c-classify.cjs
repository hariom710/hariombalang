const fs=require('fs'),path=require('path');
const d=JSON.parse(fs.readFileSync(path.join('docs','Reports','Phase_09A_Evidence','detail-data.json'),'utf8'));
const c=d.desktop_cold;
const groups={hero_computer:[],earth:[],technology:[],other:[]};
for(const r of c.resources){
  if(r.name.includes('desktop_pc')) groups.hero_computer.push(r);
  else if(r.name.includes('planet')) groups.earth.push(r);
  else if(/tech|\.svg/.test(r.name)) groups.technology.push(r);
  else groups.other.push(r);
}
for(const [k,v] of Object.entries(groups)){
  const bytes=v.reduce((s,r)=>s+r.transfer,0);
  const first=v.length?Math.min(...v.map(r=>r.start)):0;
  console.log(k+': '+v.length+' reqs, '+(bytes/1024).toFixed(0)+'KB, first start '+Math.round(first)+'ms');
}
console.log('\nHero computer first 6:');
groups.hero_computer.sort((a,b)=>a.start-b.start).slice(0,6).forEach(r=>console.log('  '+r.start.toFixed(0)+'ms '+r.name));
console.log('\nEarth all:');
groups.earth.sort((a,b)=>a.start-b.start).forEach(r=>console.log('  '+r.start.toFixed(0)+'ms '+(r.transfer/1024).toFixed(0)+'KB '+r.name));
console.log('\nTechnology (data URLs, no network):', groups.technology.length);
