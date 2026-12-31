// renderguard.js (1.0.36): one bad sprite or prop can no longer corrupt the canvas and make the player, props and monsters vanish.
// Root cause it guards against: a draw call that throws part-way leaves the canvas translated, semi-transparent or in additive mode,
// so everything drawn after it disappears until you walk away. Each sprite/prop draw now restores the canvas state if it fails.
(function(){
'use strict';
let depth=0;
try{const P0=CanvasRenderingContext2D.prototype,sv=P0.save,rs=P0.restore;
 ctx.save=function(){depth++;return sv.call(this)};
 ctx.restore=function(){if(depth>0)depth--;return rs.call(this)}}catch(e){}
function unwind(to){let n=0;while(depth>to&&n++<64)ctx.restore()}
const seen=new Set(),failT=new Map(),dummy=new Map();let fails=0;
function fail(src,id,e){fails++;const k=src+':'+id;if(seen.has(k))return;seen.add(k);try{if(globalThis.SAFE)SAFE.rec('render '+src+' '+id,e)}catch(x){}}
function fallback(id){let c=dummy.get(id);if(c)return c;c=document.createElement('canvas');c.width=14;c.height=18;const q=c.getContext('2d');let col='#888';try{const a=COL[id];if(a&&a[0])col=a[0]}catch(e){}
 q.globalAlpha=.6;q.fillStyle=col;q.fillRect(3,2,8,14);q.fillStyle='#000';q.fillRect(5,5,1,2);q.fillRect(8,5,1,2);c.pt=0;dummy.set(id,c);return c}
if(typeof S==='function'){const S0=S;S=function(id){const t=failT.get(id);if(t&&performance.now()-t<3000)return fallback(id);
 try{const c=S0.apply(this,arguments);if(c)return c}catch(e){fail('S',id,e)}failT.set(id,performance.now());return fallback(id)}}
function guarded(f,name,idIdx){return function(){const d0=depth,m=ctx.getTransform(),al=ctx.globalAlpha,op=ctx.globalCompositeOperation;
 try{return f.apply(this,arguments)}catch(e){fail(name,arguments[idIdx],e);unwind(d0);try{ctx.setTransform(m);ctx.globalAlpha=al;ctx.globalCompositeOperation=op}catch(x){}
  if(name==='spr'&&arguments[6]){try{const a=Array.prototype.slice.call(arguments);a[6]=0;return f.apply(this,a)}catch(e2){unwind(d0);try{ctx.setTransform(m);ctx.globalAlpha=al;ctx.globalCompositeOperation=op}catch(x){}}}}}}
if(typeof drawProp==='function')drawProp=guarded(drawProp,'drawProp',0);
if(typeof spr==='function')spr=guarded(spr,'spr',0);
if(typeof drawWeapon==='function')drawWeapon=guarded(drawWeapon,'drawWeapon',0);
if(typeof draw==='function'){const d1=draw;draw=function(){const d0=depth;try{ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over'}catch(e){}
 try{return d1.apply(this,arguments)}finally{unwind(d0);try{ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over'}catch(e){}}}}
globalThis.RG={fails:()=>fails,unwind};
})();
