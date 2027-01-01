// fixes.js (1.0.45): missing-sprite guard, loot bags pop away from portals, boss names are not drawn over bosses in dungeons.
(function(){'use strict';
// ---- sprites: never let one missing or half-deleted sprite break the frame
if(typeof S==='function'&&typeof SP!=='undefined'&&typeof FL!=='undefined'&&typeof ART!=='undefined'){
 const blank=document.createElement('canvas');blank.width=blank.height=16;blank.pt=0;
 const SNAP={};
 const mkFlash=k=>{const c=SP[k];if(!c||!c.width)return null;const f=document.createElement('canvas');f.width=c.width;f.height=c.height;const q=f.getContext('2d');q.drawImage(c,0,0);q.globalCompositeOperation='source-atop';q.fillStyle='#fff';q.fillRect(0,0,f.width,f.height);return FL[k]=f};
 const keyOf=(id,fr,dir,atk)=>{try{return typeof skey==='function'?skey(id,fr,dir,atk):id}catch(e){return id}};
 const S0=S;S=function(id,fr,dir,atk){
  try{const r=S0.apply(this,arguments);const k=keyOf(id,fr,dir,atk);if(r&&ART[id]===undefined&&!SNAP[k])SNAP[k]=r;return r}
  catch(e){const k=keyOf(id,fr,dir,atk);
   if(SNAP[k]){SP[k]=SNAP[k];if(!FL[k])mkFlash(k);return SP[k]}
   try{if(typeof repinBig==='function')repinBig()}catch(x){}
   if(SP[k]){if(!FL[k])mkFlash(k);return SP[k]}
   return blank}};
 if(typeof spr==='function'){const spr0=spr;spr=function(id,x,y,k,flip,bob,flash){
  if(flash){try{const key=keyOf(id,arguments[7],arguments[8],arguments[9]);if(!SP[key])S(id,arguments[7],arguments[8],arguments[9]);if(SP[key]&&!FL[key])mkFlash(key)}catch(e){}}
  return spr0.apply(this,arguments)}}
 globalThis.SPRGUARD={SNAP,mkFlash};
}
// ---- loot bags pop a little away from portals
if(typeof upd==='function'){const u1=upd;upd=function(dt){u1(dt);if(typeof P==='undefined'||!P||scene!=='play'||!Array.isArray(dr))return;
 for(const b of dr){if(!b||b.t!=='bag'||b.nd)continue;b.ck=(b.ck||0)+(dt||0);
  let p=null,pd=34;for(const q of dr){if(!q||q===b||!/port/.test(String(q.t)))continue;const d=Math.hypot(q.x-b.x,q.y-b.y);if(d<pd){pd=d;p=q}}
  if(!p){if(b.ck>1.5)b.nd=1;continue}
  b.nd=1;const base=Math.atan2(b.y-p.y,b.x-p.x)+(Math.hypot(b.x-p.x,b.y-p.y)<1?Math.random()*6.283:0);let done=false;
  for(const r of[44,52,60,38]){for(const da of[0,.6,-.6,1.2,-1.2,1.8,-1.8,2.6]){const x=p.x+Math.cos(base+da)*r,y=p.y+Math.sin(base+da)*r;if(typeof canMove!=='function'||canMove(x,y,5)){b.x=x;b.y=y;done=true;break}}if(done)break}}}}
// ---- dungeon boss names are announced on entry, so no label over the boss
{const ft=CanvasRenderingContext2D.prototype.fillText,st=CanvasRenderingContext2D.prototype.strokeText;
 const hide=(c,s)=>{try{if(typeof mode==='undefined'||mode!=='dungeon'||scene!=='play'||typeof s!=='string'||s.length<3||typeof en==='undefined')return false;if(c.getTransform().a<=1.01)return false;for(const e of en)if(e.boss&&!e.dead&&e.n===s)return true}catch(x){}return false};
 CanvasRenderingContext2D.prototype.fillText=function(s){if(hide(this,s))return;return ft.apply(this,arguments)};
 CanvasRenderingContext2D.prototype.strokeText=function(s){if(hide(this,s))return;return st.apply(this,arguments)}}
})();
