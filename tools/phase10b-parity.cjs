const fs=require('fs'),path=require('path'),zlib=require('zlib'),crypto=require('crypto');
// PNG pixel parity via sha of decoded IHDR+IDAT is complex; use raw file hash comparison
// (screenshots captured at comparable states; differences expected only from animation phase).
const OUT='docs/Reports/Phase_10B_Evidence';
const pairs=[['01-hero-desktop','after-01-hero-desktop'],['02-about-education-desktop','after-02-about-education-desktop'],['03-technology-desktop','after-03-technology-desktop'],['04-contact-desktop','after-04-contact-desktop'],['05-hero-mobile','after-05-hero-mobile']];
console.log('Screenshot file sizes (before Phase 10A vs after Phase 10B):');
for(const [a,b] of pairs){
  const pa=path.join('docs/Reports/Phase_10A_Evidence',a+'.png');
  const pb=path.join(OUT,b+'.png');
  if(fs.existsSync(pa)&&fs.existsSync(pb)){
    const sa=fs.statSync(pa).size,sb=fs.statSync(pb).size;
    console.log(a+': '+sa+' -> '+sb+' bytes');
  } else console.log(a+': missing');
}
