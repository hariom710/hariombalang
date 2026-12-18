/*
 * Phase 09A detailed single-run profiler: relative resource timing, byte
 * breakdown by category, readiness milestones, LCP element, WebGL contexts.
 * Evidence -> docs/Reports/Phase_09A_Evidence/detail-data.json
 */
const { chromium } = require('@playwright/test');
const fs = require('fs');
const path = require('path');
const URL = process.env.PROFILE_URL || 'http://localhost:4180/';
const OUT = path.join('docs','Reports','Phase_09A_Evidence');

const CONFIGS = [
  { id:'desktop_cold', viewport:{width:1440,height:900}, dpr:1, cold:true, throttle:null },
  { id:'mobile_cold', viewport:{width:390,height:844}, dpr:2, cold:true, throttle:null },
  { id:'throttled_mobile_cold', viewport:{width:390,height:844}, dpr:2, cold:true, throttle:{download:200000,upload:93750,latency:150,cpu:4} },
];

function cat(name){
  if (name.includes('fonts.googleapis')||name.includes('fonts.gstatic')) return 'font';
  if (/\.js(\?|$)/.test(name)) return 'js';
  if (/\.css(\?|$)/.test(name)) return 'css';
  if (/\.gltf|\.bin/.test(name)) return 'model';
  if (/textures\//.test(name)) return 'texture';
  if (/\.png|\.webp|\.jpeg|\.jpg|\.svg/.test(name)) return 'image';
  return 'other';
}

(async()=>{
  fs.mkdirSync(OUT,{recursive:true});
  const b = await chromium.launch({channel:'chrome', headless:true});
  const out = {};
  for (const cfg of CONFIGS){
    const ctx = await b.newContext({ viewport:cfg.viewport, deviceScaleFactor:cfg.dpr, reducedMotion:'no-preference' });
    const page = await ctx.newPage();
    await page.route('**/api.emailjs.com/**', r=>r.abort());
    await page.addInitScript(()=>{
      window.__p9={lcp:0,lcpEl:'',cls:0,long:0,webgl:[],firstH1:0,firstCanvas:0};
      try{
        new PerformanceObserver(l=>{for(const e of l.getEntries()){window.__p9.lcp=e.startTime; window.__p9.lcpEl=e.element?(e.element.tagName+'.'+(e.element.className||'').toString().slice(0,40)):'unknown';}}).observe({type:'largest-contentful-paint',buffered:true});
        new PerformanceObserver(l=>{for(const e of l.getEntries()) if(!e.hadRecentInput) window.__p9.cls+=e.value;}).observe({type:'layout-shift',buffered:true});
        new PerformanceObserver(l=>{for(const e of l.getEntries()) window.__p9.long+=e.duration;}).observe({type:'longtask',buffered:true});
        const og=HTMLCanvasElement.prototype.getContext;
        HTMLCanvasElement.prototype.getContext=function(t){if((t==='webgl'||t==='webgl2')&&!this.__c){this.__c=1;window.__p9.webgl.push(performance.now());}return og.apply(this,arguments);};
        const mo=new MutationObserver(()=>{const h=document.querySelector('h1');if(h&&h.textContent.trim()&&!window.__p9.firstH1){window.__p9.firstH1=performance.now();}const c=document.querySelector('canvas');if(c&&!window.__p9.firstCanvas){window.__p9.firstCanvas=performance.now();}});
        mo.observe(document,{childList:true,subtree:true,characterData:true});
      }catch(e){}
    });
    const cdp=await ctx.newCDPSession(page);
    await cdp.send('Network.enable');
    if(cfg.cold){await cdp.send('Network.clearBrowserCache');await cdp.send('Network.setCacheDisabled',{cacheDisabled:true});}
    if(cfg.throttle){await cdp.send('Network.emulateNetworkConditions',{offline:false,latency:cfg.throttle.latency,downloadThroughput:cfg.throttle.download,uploadThroughput:cfg.throttle.upload});await cdp.send('Emulation.setCPUThrottlingRate',{rate:cfg.throttle.cpu});}
    await page.goto(URL,{waitUntil:'load',timeout:120000});
    await page.waitForTimeout(cfg.throttle?6000:3500);
    const data=await page.evaluate(()=>{
      const nav=performance.getEntriesByType('navigation')[0]||{};
      const res=performance.getEntriesByType('resource').map(r=>({name:r.name.replace(location.origin,'/'),type:r.initiatorType,start:+(r.startTime).toFixed(1),dur:+(r.duration).toFixed(1),transfer:r.transferSize||0,encoded:r.encodedBodySize||0,decoded:r.decodedBodySize||0}));
      return {nav:{ttfb:nav.responseStart,dcl:nav.domContentLoadedEventEnd,load:nav.loadEventEnd},res,marks:window.__p9,heaps:performance.memory?performance.memory.usedJSHeapSize:null,canvases:document.querySelectorAll('canvas').length};
    });
    const byCat={};
    for(const r of data.res){const c=cat(r.name);byCat[c]=byCat[c]||{count:0,transfer:0,encoded:0};byCat[c].count++;byCat[c].transfer+=r.transfer;byCat[c].encoded+=r.encoded;}
    for(const k in byCat){byCat[k].transferKB=+(byCat[k].transfer/1024).toFixed(1);byCat[k].encodedKB=+(byCat[k].encoded/1024).toFixed(1);}
    const offscreen=data.res.filter(r=>/textures\/|\.gltf|\.bin|projects\/|certificates\//.test(r.name));
    out[cfg.id]={viewport:cfg.viewport,dpr:cfg.dpr,throttle:cfg.throttle,nav:data.nav,marks:{lcp:data.marks.lcp,lcpEl:data.marks.lcpEl,cls:data.marks.cls,longMs:data.marks.long,webglContexts:data.marks.webgl.length,firstWebglMs:data.marks.webgl.length?Math.min(...data.marks.webgl):0,firstH1Ms:data.marks.firstH1,firstCanvasMs:data.marks.firstCanvas},heaps:data.heaps,canvases:data.canvases,byCat,offscreenRequests:offscreen.length,offscreenTransferKB:+(offscreen.reduce((s,r)=>s+r.transfer,0)/1024).toFixed(1),resources:data.res.sort((a,b)=>a.start-b.start)};
    console.log(cfg.id,'LCP',Math.round(data.marks.lcp),'LCPel',data.marks.lcpEl,'H1',Math.round(data.marks.firstH1),'webgl',data.marks.webgl.length,'offscreen',offscreen.length);
    await ctx.close();
  }
  await b.close();
  fs.writeFileSync(path.join(OUT,'detail-data.json'),JSON.stringify(out,null,2));
  console.log('WROTE detail-data.json');
})();
