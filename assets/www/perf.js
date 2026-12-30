// Performance: sprite pre-warm, frame cap, quality levels and extra options.
(function(){
'use strict';
const SET=()=>save.set;
const DEF={cap:0,fxq:2,dmgnum:1,calmflash:0,chatfade:9,menuanim:1};
for(const k in DEF)if(SET()[k]===undefined)SET()[k]=DEF[k];
// ---- frame cap (0 = display rate)
const raf0=window.requestAnimationFrame.bind(window);let lastT=0;
window.requestAnimationFrame=function(cb){return raf0(function step(t){const cap=SET().cap||0;
 if(cb===globalThis.loop){if(cap&&t-lastT<1000/cap-3){raf0(step);return}lastT=t}cb(t)})};
const cache=new Map();let frame=0,hits=0;
// ---- quality levels
for(const n of['nexusFx','dunFx','realmFx','ambDraw']){if(typeof globalThis[n]==='function'){const f=globalThis[n];globalThis[n]=function(){const q=SET().fxq;if(q===0||(q===1&&n==='ambDraw'))return;return f.apply(this,arguments)}}}
if(typeof burst==='function'){const b0=burst;burst=function(x,y,c,n){const q=SET().fxq;const a=[...arguments];a[3]=Math.max(1,Math.ceil((n||1)*[.25,.6,1][q===undefined?2:q]));return b0.apply(this,a)}}
// ---- extra settings that act every frame
const draw0=draw;draw=function(){frame++;const s=SET();
 if(s.dmgnum===0&&typeof ft!=='undefined')for(let i=ft.length-1;i>=0;i--)if(typeof ft[i].s==='number')ft.splice(i,1);
 if(s.calmflash&&typeof hitFl!=='undefined')try{hitFl=0}catch(e){}
 warmStep(scene==='play'?1.2:3.5);return draw0.apply(this,arguments)};
// ---- sprite pre-warm in small slices so first sight of a monster never hitches
let queue=null,qi=0;
function mkQueue(){const q=[],ids=new Set();EN.forEach(e=>ids.add(e.id));DUN.forEach(d=>{if(d.boss)ids.add(d.boss.id)});CL.forEach(c=>ids.add(c.id));
 ids.forEach(id=>{if(typeof ART!=='undefined'&&ART[id]===undefined&&!(typeof HEROW!=='undefined'&&HEROW.has(id)))return;
  if(typeof HEROW!=='undefined'&&HEROW.has(id)){for(const fr of[0,-1])for(const dir of['up','down','side'])for(const atk of[0,1])q.push([id,fr,dir,atk])}else{q.push([id]);q.push([id,0]);q.push([id,-1])}});return q}
function warmStep(ms){if(typeof S!=='function')return;if(!queue){try{queue=mkQueue()}catch(e){queue=[]}}
 const t0=performance.now();while(qi<queue.length&&performance.now()-t0<ms){try{S.apply(null,queue[qi])}catch(e){}qi++}}
const menu0p=menu;menu=function(){warmStep(3.5);return menu0p.apply(this,arguments)};
globalThis.PERF={warm:()=>({done:queue?qi>=queue.length:false,total:queue?queue.length:0,at:qi}),cache,hits:()=>hits,off:()=>{}};
// ---- options rows
const onoff=v=>v?'On':'Off';
globalThis.OPTX={rows(R){const s=SET();const set=(k,v)=>{s[k]=v;store()};
 const CAP=[0,60,30],CF=[0,5,9,20],QN=['Low','Medium','High'];
 R.push(['Frame rate',s.cap?s.cap+' fps':'Display',()=>set('cap',CAP[(CAP.indexOf(s.cap||0)+2)%3]),()=>set('cap',CAP[(CAP.indexOf(s.cap||0)+1)%3])]);
 R.push(['Effects quality',QN[s.fxq===undefined?2:s.fxq],()=>set('fxq',Math.max(0,(s.fxq===undefined?2:s.fxq)-1)),()=>set('fxq',Math.min(2,(s.fxq===undefined?2:s.fxq)+1))]);
 R.push(['Damage numbers',onoff(s.dmgnum!==0),()=>set('dmgnum',s.dmgnum===0?1:0),()=>set('dmgnum',s.dmgnum===0?1:0)]);
 R.push(['Reduce flashing',onoff(s.calmflash),()=>set('calmflash',s.calmflash?0:1),()=>set('calmflash',s.calmflash?0:1)]);
 R.push(['Chat fade',s.chatfade?s.chatfade+'s':'Never',()=>set('chatfade',CF[(CF.indexOf(s.chatfade)+CF.length-1)%CF.length]),()=>set('chatfade',CF[(CF.indexOf(s.chatfade)+1)%CF.length])]);
 R.push(['Menu animation',onoff(s.menuanim!==0),()=>set('menuanim',s.menuanim===0?1:0),()=>set('menuanim',s.menuanim===0?1:0)])}};
})();
