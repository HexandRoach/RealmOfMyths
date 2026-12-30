// Item-icon hotbar and transactional mouse/touch inventory dragging.
(function(){
'use strict';
const cells=EXTRAS.CELLS,drag=EXTRAS.DRG;
let collecting=false,owner=null,panelBox=null,suppressUntil=0;
const inside=(p,r)=>!!r&&p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h;
const same=(a,b)=>a&&b&&a.kind===b.kind&&(a.kind==='eq'?a.slot===b.slot:a.index===b.index);
const get=r=>r.kind==='eq'?P.eq[r.slot]:P.inv[r.index];
const set=(r,it)=>{if(r.kind==='eq')P.eq[r.slot]=it;else P.inv[r.index]=it};
function point(e){const r=cv.getBoundingClientRect();return {x:(e.pageX-window.scrollX-r.left)*cv.width/r.width,y:(e.pageY-window.scrollY-r.top)*cv.height/r.height}}
function at(p){for(let i=cells.length-1;i>=0;i--)if(inside(p,cells[i]))return cells[i];return null}
function fits(it,ref){return !it||ref.kind==='inv'||(it.egg===undefined&&it.slot===ref.slot&&canUse(it))}
function changed(it){applyBonus();P.hp=Math.min(P.hp,mhp());P.mp=Math.min(P.mp,mmp());SELI=it||null;try{store()}catch(e){note('Storage unavailable; gear changed for this session')}}
function cancel(){const d=drag.on;drag.on=null;drag.moved=false;if(d){suppressUntil=performance.now()+350;try{if(cv.hasPointerCapture&&cv.hasPointerCapture(d.pointer))cv.releasePointerCapture(d.pointer)}catch(e){}}mouse.d=0;if(P)P.shoot=0}
function valid(d){return d&&P===d.owner&&scene==='play'&&ui==='inv'&&(!globalThis.NET||!NET.trade)&&get(d.ref)===d.it}
function canTransfer(d,target){return valid(d)&&target&&fits(d.it,target.ref)&&fits(get(target.ref),d.ref)}
function transfer(d,target){if(!canTransfer(d,target)){note('That item cannot go in that equipment slot');return false}if(same(d.ref,target.ref))return true;
 const other=get(target.ref)||null;set(target.ref,d.it);set(d.ref,other);changed(d.it);return true}
function start(e,id){if(scene!=='play'||ui!=='inv'||!P||!Array.isArray(P.inv)||e.button>0)return false;
 const p=point(e),c=at(p);if(!c||!get(c.ref))return false;
 if(globalThis.NET&&NET.trade){note('Finish your trade before moving gear');return false}
 if(drag.on)cancel();drag.on={owner:P,ref:{...c.ref},it:get(c.ref),fn:c.fn,pointer:id,x:p.x,y:p.y,pageX:e.pageX,pageY:e.pageY};drag.moved=false;drag.x0=p.x;drag.y0=p.y;owner=P;
 mouse.x=p.x;mouse.y=p.y;mouse.d=0;P.shoot=0;joy.m=joy.a=null;
 return true}
function move(e,id){const d=drag.on;if(!d||d.pointer!==id)return false;const p=point(e);d.x=p.x;d.y=p.y;mouse.x=p.x;mouse.y=p.y;
 if(Math.hypot(e.pageX-d.pageX,e.pageY-d.pageY)>6)drag.moved=true;
 if(!valid(d))cancel();return true}
function finish(e,id){const d=drag.on;if(!d||d.pointer!==id)return false;move(e,id);if(!drag.on)return true;
 const p={x:d.x,y:d.y},target=at(p),moved=drag.moved,ok=valid(d);cancel();if(!ok)return true;
 if(!moved){if(target&&same(target.ref,d.ref)&&typeof d.fn==='function')d.fn();return true}
 if(target){transfer(d,target);return true}
 if(!inside(p,panelBox)){
  const dropped=d.ref.kind==='inv'?PCX.dropInv(d.ref.index):PCX.dropEq(d.ref.slot);
  if(dropped)changed(null);
 }
 return true}
const stop=e=>{if(e.cancelable)e.preventDefault();e.stopImmediatePropagation()};
if(typeof PointerEvent!=='undefined'){
 cv.addEventListener('pointerdown',e=>{if(e.isPrimary===false)return;if(start(e,e.pointerId)){try{cv.setPointerCapture(e.pointerId)}catch(x){}stop(e)}},true);
 addEventListener('pointermove',e=>{if(move(e,e.pointerId))stop(e)},{capture:true,passive:false});
 addEventListener('pointerup',e=>{if(finish(e,e.pointerId))stop(e)},true);
 addEventListener('pointercancel',e=>{if(drag.on&&drag.on.pointer===e.pointerId){cancel();stop(e)}},true);
 cv.addEventListener('lostpointercapture',e=>{if(drag.on&&drag.on.pointer===e.pointerId)cancel()});
 for(const name of ['mousedown','mouseup','click','touchstart','touchmove','touchend','touchcancel'])addEventListener(name,e=>{
  if(e.target===cv&&(drag.on||performance.now()<suppressUntil))stop(e)
 },{capture:true,passive:false});
}else{
 cv.addEventListener('mousedown',e=>{if(start(e,'mouse'))stop(e)},true);
 addEventListener('mousemove',e=>{if(move(e,'mouse'))stop(e)},true);
 addEventListener('mouseup',e=>{if(finish(e,'mouse'))stop(e)},true);
 cv.addEventListener('touchstart',e=>{if(drag.on){stop(e);return}const t=e.changedTouches[0];if(t&&start(t,t.identifier))stop(e)},{capture:true,passive:false});
 addEventListener('touchmove',e=>{for(const t of e.changedTouches)if(move(t,t.identifier)){stop(e);break}},{capture:true,passive:false});
 addEventListener('touchend',e=>{for(const t of e.changedTouches)if(finish(t,t.identifier)){stop(e);break}},{capture:true,passive:false});
 addEventListener('touchcancel',()=>cancel(),true);
}
addEventListener('blur',cancel);addEventListener('resize',cancel);document.addEventListener('visibilitychange',()=>{if(document.hidden)cancel()});
addEventListener('keydown',e=>{if(e.key==='Escape')cancel()},true);
const previousCell=cell;cell=function(x,y,w,h,it,fn,lab){
 let ref=null;if(collecting){const i=cells.length;ref=i<SLOT.length?{kind:'eq',slot:SLOT[i]}:{kind:'inv',index:i-SLOT.length};
  if(ref.kind==='inv'&&pan){const rows=Math.ceil(P.inv.length/4),height=Math.min(46,(pan.h-112-(rows-1)*4)/rows);h=Math.max(16,Math.floor(height));y=pan.y+100+Math.floor(ref.index/4)*(h+4)}
 }
 previousCell(x,y,w,h,it,fn,lab);
 if(ref&&((ref.kind==='eq'&&SLOT.includes(ref.slot))||(ref.kind==='inv'&&ref.index<P.inv.length)))cells.push({x,y,w,h,it,fn,lab,ref});
};
const previousInv=invUI;invUI=function(){cells.length=0;collecting=true;try{return previousInv.apply(this,arguments)}finally{collecting=false;panelBox=pan?{...pan}:null}};
function hotbarSlot(it,x,y,slot){ctx.save();ctx.imageSmoothingEnabled=false;
 if(it){const icon=itemIcon(it);ctx.drawImage(icon,x+3,y+1,24,24);ctx.fillStyle='#100c19';ctx.fillRect(x+14,y+22,16,8);ctx.font='bold 8px monospace';ctx.textAlign='right';ctx.fillStyle=TC[it.tier]||'#ddd';ctx.fillText('T'+it.tier,x+28,y+29)}
 else{ctx.fillStyle='#766985';ctx.font='bold 11px monospace';ctx.textAlign='center';ctx.fillText(({weapon:'W',ability:'A',armor:'P',ring:'R'})[slot]||'-',x+15,y+19)}ctx.restore()}
const previousDraw=draw;draw=function(){previousDraw.apply(this,arguments);if(!drag.on)return;
 const d=drag.on;if(!valid(d)){cancel();return}if(!drag.moved)return;
 ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.imageSmoothingEnabled=false;
 const target=at(d),outside=!inside(d,panelBox);let color=outside?'#ff837a':target&&canTransfer(d,target)?'#95ed9a':'#d5a656';
 if(target){ctx.strokeStyle=color;ctx.lineWidth=2;ctx.strokeRect(target.x-1,target.y-1,target.w+2,target.h+2)}
 ctx.globalAlpha=.92;ctx.drawImage(itemIcon(d.it),Math.round(d.x)-18,Math.round(d.y)-18,36,36);ctx.globalAlpha=1;
 ctx.font='bold 10px monospace';ctx.textAlign='center';const label=outside?'Release to DROP':target&&canTransfer(d,target)?'Release to move':'Release to cancel';
 const px=Math.max(70,Math.min(W-70,d.x)),py=Math.max(14,Math.min(H-6,d.y+32));ctx.lineWidth=3;ctx.strokeStyle='#100b18';ctx.strokeText(label,px,py);ctx.fillStyle=color;ctx.fillText(label,px,py);ctx.restore();
};
globalThis.PACKUI={hotbarSlot,cells,state:drag,cancel,point,get dragging(){return !!drag.on}};
})();
