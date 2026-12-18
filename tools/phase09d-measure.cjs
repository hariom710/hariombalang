/*
 * Phase 09D corrected benchmark. Usage: node phase09d-measure.cjs <label>
 * Methodology corrections vs 09A:
 *  - warm cache: prime the SAME context with a first load, then measure reload (real cache)
 *  - transferSize / encodedBodySize / decodedBodySize captured separately
 *  - HTTP 304 responses tracked and excluded from network transfer
 *  - throttled capture window 10s and incomplete requests recorded
 *  - TBT computed as sum(max(0, duration-50)) for long tasks within FCP..load window (not total long-task duration)
 *  - first WebGL context time distinguished from first hero graphics paint (LCP of canvas)
 *  - no external contact calls (blocked)
 */
const { chromium } = require('@playwright/test');
const fs = require('fs');
const path = require('path');
const LABEL = process.argv[2] || 'run';
const URL = process.env.PROFILE_URL || 'http://localhost:4180/';
const OUT = path.join('docs','Reports','Phase_09D_Evidence');
const RUNS = 3;
const CONFIGS = [
  { id:'desktop_cold', viewport:{width:1440,height:900}, dpr:1, warm:false, throttle:null },
  { id:'desktop_warm', viewport:{width:1440,height:900}, dpr:1, warm:true, throttle:null },
  { id:'mobile_cold', viewport:{width:390,height:844}, dpr:2, warm:false, throttle:null },
  { id:'mobile_warm', viewport:{width:390,height:844}, dpr:2, warm:true, throttle:null },
  { id:'throttled_desktop_cold', viewport:{width:1440,height:900}, dpr:1, warm:false, throttle:{download:200000,upload:93750,latency:150,cpu:4} },
  { id:'throttled_mobile_cold', viewport:{width:390,height:844}, dpr:2, warm:false, throttle:{download:200000,upload:93750,latency:150,cpu:4} },
];

async function applyThrottle(cdp, t){
  if(!t) return;
  await cdp.send('Network.emulateNetworkConditions',{offline:false,latency:t.latency,downloadThroughput:t.download,uploadThroughput:t.upload});
  await cdp.send('Emulation.setCPUThrottlingRate',{rate:t.cpu});
}
async function measureOnce(browser, cfg){
  const ctx = await browser.newContext({viewport:cfg.viewport,deviceScaleFactor:cfg.dpr,reducedMotion:'no-preference'});
  const page = await ctx.newPage();
  await page.route('**/api.emailjs.com/**', r=>r.abort());
  await page.addInitScript(()=>{
    window.__p={lcp:0,lcpCanvas:0,cls:0,long:[],fcp:0,webgl:[],h1:0};
    try{
      new PerformanceObserver(l=>{for(const e of l.getEntries()){window.__p.lcp=e.startTime;const tag=e.element?(e.element.tagName||''):'';if(tag==='CANVAS')window.__p.lcpCanvas=e.startTime;}}).observe({type:'largest-contentful-paint',buffered:true});
      new PerformanceObserver(l=>{for(const e of l.getEntries())if(!e.hadRecentInput)window.__p.cls+=e.value;}).observe({type:'layout-shift',buffered:true});
      new PerformanceObserver(l=>{for(const e of l.getEntries())window.__p.long.push({s:e.startTime,d:e.duration});}).observe({type:'longtask',buffered:true});
      new PerformanceObserver(l=>{for(const e of l.getEntries())if(e.name==='first-contentful-paint')window.__p.fcp=e.startTime;}).observe({type:'paint',buffered:true});
      const og=HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext=function(t){if((t==='webgl'||t==='webgl2')&&!this.__c){this.__c=1;window.__p.webgl.push(performance.now());}return og.apply(this,arguments);};
      const mo=new MutationObserver(()=>{const h=document.querySelector('h1');if(h&&h.textContent.trim()&&!window.__p.h1)window.__p.h1=performance.now();});
      mo.observe(document,{childList:true,subtree:true,characterData:true});
    }catch(e){}
  });
  const cdp=await ctx.newCDPSession(page);
  await cdp.send('Network.enable');
  await cdp.send('Network.clearBrowserCache');
  if(cfg.warm){
    // CORRECTED: prime with cache ENABLED so the reload is genuinely warm.
    await cdp.send('Network.setCacheDisabled',{cacheDisabled:false});
    await applyThrottle(cdp,null);
    await page.goto(URL,{waitUntil:'load',timeout:120000});
    await page.waitForTimeout(1500);
  } else {
    await cdp.send('Network.setCacheDisabled',{cacheDisabled:true});
  }
  await applyThrottle(cdp,cfg.throttle);
  await page.goto(URL,{waitUntil:'load',timeout:120000});
  const cap = cfg.throttle ? 10000 : 4000;
  await page.waitForTimeout(cap);
  const d = await page.evaluate(()=>{
    const nav=performance.getEntriesByType('navigation')[0]||{};
    const res=performance.getEntriesByType('resource').map(r=>({n:r.name.replace(location.origin,'/'),t:r.initiatorType,s:r.startTime,d:r.duration,ts:r.transferSize||0,eb:r.encodedBodySize||0,db:r.decodedBodySize||0}));
    return {ttfb:nav.responseStart,dcl:nav.domContentLoadedEventEnd,load:nav.loadEventEnd,fcp:window.__p.fcp||0,lcp:window.__p.lcp,lcpCanvas:window.__p.lcpCanvas,cls:window.__p.cls,long:window.__p.long,webgl:window.__p.webgl,h1:window.__p.h1,res,not304:performance.getEntriesByType('resource').filter(r=>r.transferSize>0).length};
  });
  // TBT: sum of blocking portion of long tasks within FCP..load+2s window
  const winEnd = Math.max(d.load||0, d.fcp||0)+2000;
  const tbt = d.long.filter(t=>t.s>=(d.fcp||0)&&t.s<=winEnd).reduce((s,t)=>s+Math.max(0,t.d-50),0);
  const totalLong = d.long.reduce((s,t)=>s+t.d,0);
  const js = d.res.filter(r=>/\.js(\?|$)/.test(r.n));
  const catBytes=(re)=>d.res.filter(r=>re.test(r.n)).reduce((s,r)=>s+r.ts,0);
  const incomplete = d.res.filter(r=>r.d===0).length;
  await ctx.close();
  const planetRes = d.res.filter(r=>/planet\//.test(r.n));
const desktopRes = d.res.filter(r=>/desktop_pc\//.test(r.n));
return {ttfb:d.ttfb,dcl:d.dcl,load:d.load,fcp:d.fcp||d.lcp,lcp:d.lcp,cls:d.cls,tbt,totalLong,longCount:d.long.length,webgl:d.webgl.length,firstWebgl:d.webgl.length?Math.min(...d.webgl):0,lcpCanvas:d.lcpCanvas,h1:d.h1,jsTransfer:js.reduce((s,r)=>s+r.ts,0),totalTransfer:d.res.reduce((s,r)=>s+r.ts,0),heroTransfer:catBytes(/herobg/),modelTransfer:catBytes(/\.gltf|\.bin/),textureTransfer:catBytes(/textures\//),requests:d.res.length,not304:d.not304,incomplete,planetReqs:planetRes.length,planetBytes:planetRes.reduce((s,r)=>s+r.ts,0),desktopReqs:desktopRes.length,desktopBytes:desktopRes.reduce((s,r)=>s+r.ts,0)};
}
function med(a){const s=[...a].filter(x=>x!=null).sort((x,y)=>x-y);return s.length?s[Math.floor(s.length/2)]:0;}
(async()=>{
  fs.mkdirSync(OUT,{recursive:true});
  const b=await chromium.launch({channel:'chrome',headless:true});
  const all={label:LABEL,configs:{}};
  for(const cfg of CONFIGS){
    const runs=[];
    for(let i=0;i<RUNS;i++){ try{ runs.push(await measureOnce(b,cfg)); }catch(e){ console.log(cfg.id,i,'ERR',e.message.split('\n')[0]); } }
    all.configs[cfg.id]={viewport:cfg.viewport,dpr:cfg.dpr,warm:cfg.warm,throttle:cfg.throttle,runs,median:{
      fcp:med(runs.map(r=>r.fcp)),lcp:med(runs.map(r=>r.lcp)),cls:med(runs.map(r=>r.cls)),ttfb:med(runs.map(r=>r.ttfb)),load:med(runs.map(r=>r.load)),tbt:med(runs.map(r=>r.tbt)),totalLong:med(runs.map(r=>r.totalLong)),longCount:med(runs.map(r=>r.longCount)),webgl:med(runs.map(r=>r.webgl)),firstWebgl:med(runs.map(r=>r.firstWebgl)),h1:med(runs.map(r=>r.h1)),jsTransfer:med(runs.map(r=>r.jsTransfer)),totalTransfer:med(runs.map(r=>r.totalTransfer)),requests:med(runs.map(r=>r.requests))}};
    console.log(cfg.id,'FCP',Math.round(all.configs[cfg.id].median.fcp),'LCP',Math.round(all.configs[cfg.id].median.lcp),'TBT',Math.round(all.configs[cfg.id].median.tbt));
  }
  await b.close();
  fs.writeFileSync(path.join(OUT,`measure-${LABEL}.json`),JSON.stringify(all,null,2));
  console.log('WROTE',`measure-${LABEL}.json`);
})();
