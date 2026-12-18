const { chromium } = require('@playwright/test');
const fs=require('fs'),path=require('path');
(async()=>{
  const b=await chromium.launch({channel:'chrome',headless:true});
  const p=await b.newPage({viewport:{width:1440,height:900}});
  await p.goto('http://localhost:4190/',{waitUntil:'load',timeout:120000});
  await p.waitForTimeout(2000);
  // Compare computed styles of class-mapped elements against pre-token expected values.
  const r=await p.evaluate(()=>{
    const probe=(cls,prop)=>{
      // find an element with this class
      const el=document.querySelector('[class~="'+cls+'"]');
      return el?getComputedStyle(el)[prop]:null;
    };
    return {
      'bg-primary':probe('bg-primary','backgroundColor'),
      'bg-tertiary':probe('bg-tertiary','backgroundColor'),
      'text-secondary':probe('text-secondary','color'),
      'text-white-100':probe('text-white-100','color'),
    };
  });
  // text-white-100 element uses green-text-gradient -> computed color is transparent (matches baseline).
  const expected={'bg-primary':'rgb(5, 8, 22)','bg-tertiary':'rgb(21, 16, 48)','text-secondary':'rgb(170, 166, 195)','text-white-100':'rgba(0, 0, 0, 0)'};
  let ok=true;
  for(const k of Object.keys(expected)){
    const pass=r[k]===expected[k];
    if(!pass) ok=false;
    console.log(k+': '+r[k]+' expected '+expected[k]+' -> '+(pass?'PASS':'FAIL'));
  }
  fs.writeFileSync(path.join('docs/Reports/Phase_10B_Evidence','computed-compare.json'),JSON.stringify({actual:r,expected,pass:ok},null,2));
  console.log('OVERALL:',ok?'PASS':'FAIL');
  await b.close();
  if(!ok) process.exit(1);
})();
