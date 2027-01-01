// inputmode.js (1.0.64): knows whether you are on touch, keyboard and mouse, or a controller. Touch buttons only show on touch, button hints follow the controller, and the controller gets a Mana Potion button plus tab and scroll controls in the inventory.
(function(){'use strict';
if(typeof hud!=='function'||typeof upd!=='function')return;
const PC=()=>!!(globalThis.MENUX&&MENUX.PC);
let X=globalThis.INPM;const dsc=X&&Object.getOwnPropertyDescriptor(X,'v'),canWrite=!X||(!!dsc&&'value' in dsc&&dsc.writable!==false&&!Object.isFrozen(X));
if(!X){try{X=globalThis.INPM={v:PC()?'kb':'touch'}}catch(e){X=null}}
const M={v:PC()?'kb':'touch'};
const set=v=>{if(M.v===v)return;M.v=v;if(X&&canWrite){try{X.v=v}catch(e){}}};
addEventListener('touchstart',()=>set('touch'),{capture:true,passive:true});
addEventListener('keydown',()=>set('kb'),true);
const fromTouch=e=>!!(e.sourceCapabilities&&e.sourceCapabilities.firesTouchEvents);
let lx=null,ly=null;addEventListener('mousemove',e=>{if(!fromTouch(e)&&lx!==null&&Math.hypot(e.clientX-lx,e.clientY-ly)>3)set('kb');lx=e.clientX;ly=e.clientY},true);
addEventListener('mousedown',e=>{if(!fromTouch(e))set('kb')},true);
globalThis.TOUCHUI=()=>!PC()&&M.v==='touch';
// ---------- controller polling
const Pd={prev:[],lastT:0};
const padOf=()=>{const L=(navigator.getGamepads&&navigator.getGamepads())||[];for(const q of L)if(q&&q.connected)return q;return null};
function poll(now){requestAnimationFrame(poll);const p=padOf(),dt=Math.min(.05,(now-(Pd.lastT||now))/1000);Pd.lastT=now;if(!p||!(save.set&&save.set.pad)){Pd.prev=[];return}
 const b=i=>!!(p.buttons[i]&&(p.buttons[i].pressed||p.buttons[i].value>.5)),dn=i=>b(i)&&!Pd.prev[i];
 if(p.buttons.some(x=>x.pressed)||p.axes.some(a=>Math.abs(a)>.5))set('pad');
 if(M.v==='pad'&&!(p.buttons.some(x=>x.pressed)||p.axes.some(a=>Math.abs(a)>.3))){}
 if(scene==='play'){
  if(!ui){if(dn(1)&&globalThis.POTSLOTS)POTSLOTS.useMana()}
  else if(ui==='inv'&&globalThis.INVLAYOUT){if(dn(6))INVLAYOUT.nextTab(-1);if(dn(7))INVLAYOUT.nextTab(1);const ry=p.axes[3]||0,dz=((save.set&&save.set.dz)||20)/100;if(!globalThis.PADCURSOR&&Math.abs(ry)>Math.max(.3,dz))INVLAYOUT.scrollBy(ry*dt*320)}}
 Pd.prev=p.buttons.map((_,i)=>b(i))}
requestAnimationFrame(poll);
// ---------- on-screen hints for keyboard and controller (replace the touch buttons)
const hd0=hud;
hud=function(){hd0.apply(this,arguments);if(!P||scene!=='play'||ui||TOUCHUI())return;
 const pad=M.v==='pad',ab=P.c&&P.c.ab,cost=ab?Math.round(ab.mp*(1-.025*P.b.w)):0,ready=!!ab&&P.mp>=cost,mp=globalThis.POTSLOTS?POTSLOTS.mpn():0;
 const rows=[[(pad?'A':'SPACE')+'  '+(ab?ab.n:'Ability'),()=>{if(mode!=='nexus')ability()},ready?'#2a4a9a':'#3a3a4a'],[(pad?'X':'H')+'  Health x'+P.pots,()=>usePot(),'#7a2a2a'],[(pad?'B':'J')+'  Mana x'+mp,()=>{if(globalThis.POTSLOTS)POTSLOTS.useMana()},'#2a4a8a'],[(pad?'Y':'I')+'  Inventory',()=>{ui='inv'},'#3a2a52']];
 const w=Math.min(132,Math.floor(W/3)),hh=16,gap=3,x=W-8-w;let y=H-8-rows.length*(hh+gap)+gap-(globalThis.HUDX?Math.min(30,HUDX.lift()):0);
 for(const r of rows){ctx.save();ctx.globalAlpha=.9;button(x,y,w,hh,r[0].length*6>w-6?r[0].slice(0,Math.floor((w-6)/6)):r[0],r[1],r[2]);ctx.restore();y+=hh+gap}};
globalThis.INPUTMODE={M,poll};
})();
