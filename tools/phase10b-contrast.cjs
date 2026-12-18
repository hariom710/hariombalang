/* Phase 10B contrast evaluation — current palette vs candidate (not applied). */
function lum(hex){const c=hex.replace('#','');const r=parseInt(c.slice(0,2),16)/255,g=parseInt(c.slice(2,4),16)/255,b=parseInt(c.slice(4,6),16)/255;const f=v=>v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4);return 0.2126*f(r)+0.7152*f(g)+0.0722*f(b);}
function ratio(a,b){const l1=lum(a),l2=lum(b);return (Math.max(l1,l2)+0.05)/(Math.min(l1,l2)+0.05);}
const current={bg:'#050816',surface:'#151030',text:'#f3f3f3',muted:'#aaa6c3',violet:'#915eff',teal:'#00cea8'};
const candidate={bg:'#070A13',surface:'#111827',text:'#F8FAFC',muted:'#94A3B8',violet:'#8B5CF6',teal:'#22D3EE',emerald:'#34D399'};
for(const [name,p] of [['CURRENT',current],['CANDIDATE',candidate]]){
  console.log('\n'+name);
  console.log('  text/bg:',ratio(p.text,p.bg).toFixed(2)+':1');
  console.log('  muted/bg:',ratio(p.muted,p.bg).toFixed(2)+':1');
  console.log('  text/surface:',ratio(p.text,p.surface).toFixed(2)+':1');
  console.log('  violet/bg:',ratio(p.violet,p.bg).toFixed(2)+':1');
  console.log('  teal/bg:',ratio(p.teal,p.bg).toFixed(2)+':1');
  if(p.emerald) console.log('  emerald/bg:',ratio(p.emerald,p.bg).toFixed(2)+':1');
}
