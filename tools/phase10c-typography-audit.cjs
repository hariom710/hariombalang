const { chromium } = require('@playwright/test');
const fs=require('fs'),path=require('path');
const OUT='docs/Reports/Phase_10C_Evidence';
fs.mkdirSync(OUT,{recursive:true});
(async()=>{
  const b=await chromium.launch({channel:'chrome',headless:true});
  const widths=[320,390,600,768,820,1024,1280,1440,1920,2560,3840];
  const result={};
  for(const w of widths){
    const p=await b.newPage({viewport:{width:w,height:900}});
    await p.goto('http://localhost:4191/',{waitUntil:'load',timeout:120000});
    await p.waitForTimeout(800);
    result[w]=await p.evaluate(()=>{
      const g=(sel)=>{const e=document.querySelector(sel);if(!e)return null;const s=getComputedStyle(e);return{size:s.fontSize,weight:s.fontWeight,line:s.lineHeight,tracking:s.letterSpacing,family:s.fontFamily.split(',')[0]};};
      return {
        h1:g('h1'),
        sectionHead:g('.green-text-gradient'),
        eyebrow:g('.hash-span#about ~ section p') || g('.green-text-gradient'),
        aboutPara:g('.hash-span#about ~ section p.max-w-3xl'),
        heroSub:g('h1 + p'),
        navLink:g('nav a'),
      };
    });
    await p.close();
  }
  fs.writeFileSync(path.join(OUT,'typography-baseline.json'),JSON.stringify(result,null,2));
  for(const w of widths){const r=result[w];console.log(w+': h1='+(r.h1?r.h1.size:'?')+'/'+ (r.h1?r.h1.line:'?')+' sectionHead='+(r.sectionHead?r.sectionHead.size:'?')+' nav='+(r.navLink?r.navLink.size:'?'));}
  await b.close();
})();
