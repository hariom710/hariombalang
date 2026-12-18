const { chromium } = require('@playwright/test');
(async()=>{
  const b=await chromium.launch({channel:'chrome',headless:true});
  const p=await b.newPage();
  await p.goto('http://localhost:4190/',{waitUntil:'load',timeout:120000});
  const r=await p.evaluate(()=>{const s=[...document.styleSheets].flatMap(x=>{try{return [...x.cssRules]}catch{return[]}});return s.filter(x=>x.type===CSSRule.KEYFRAMES_RULE).map(x=>x.name)});
  console.log(JSON.stringify(r));
  await b.close();
})();
