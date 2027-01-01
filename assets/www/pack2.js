// pack2.js (1.0.43): backpack rework with drag and drop, satchel view for ground bags, controller cursor hiding. Grid layout, select + details card with compare, sort, filters, item locks, a bigger Large Backpack, controller/keyboard friendly buttons, and a better loot-bag window and ground glow.
(function(){
'use strict';
if(typeof invUI!=='function'||typeof nearBag!=='function'||typeof takeItem!=='function'||typeof itemIcon!=='function'||typeof itemName!=='function'||typeof itemStat!=='function'||typeof invTap!=='function'||typeof unequip!=='function'||typeof panel!=='function')return;
const S={sel:null,f:0,cells:[],bag:null,rt:1,near:null};
const FIL=['ALL','WPN','ABL','ARM','RNG','ETC'],FS=[null,'weapon','ability','armor','ring','etc'];
const isEgg=it=>!!it&&it.egg!==undefined;
const cat=it=>isEgg(it)||!it.slot||!SLOT.includes(it.slot)?'etc':it.slot;
const match=it=>!FS[S.f]||cat(it)===FS[S.f];
const get=r=>!r?null:r.kind==='eq'?P.eq[r.slot]:P.inv[r.index];
const same=(a,b)=>!!a&&!!b&&a.kind===b.kind&&(a.kind==='eq'?a.slot===b.slot:a.index===b.index);
const nav=()=>globalThis.MENUX&&MENUX.NAV;
const done=()=>{try{applyBonus();P.hp=Math.min(P.hp,mhp());P.mp=Math.min(P.mp,mmp())}catch(e){}try{store()}catch(e){}};
function validate(){const s=S.sel;if(!s)return;const it=get(s);if(it===s.it)return;if(s.kind==='inv'&&s.it){const i=P.inv.indexOf(s.it);if(i>=0){S.sel={kind:'inv',index:i,it:s.it};return}}S.sel=null}
function pick(ref){const it=get(ref);if(!it){S.sel=null;return}if(same(S.sel,ref)&&ref.kind==='inv'){equipSel();return}S.sel={...ref,it}}
function withSell(v,f){let had=false,old;try{old=sellMode;had=true}catch(e){}try{if(had)sellMode=v}catch(e){}try{return f()}finally{try{if(had)sellMode=old}catch(e){}}}
function equipSel(){const r=S.sel;if(!r||r.kind!=='inv'||!P.inv[r.index])return;const i=r.index;withSell(false,()=>invTap(i));validate();const it=P.inv[i];S.sel=it?{kind:'inv',index:i,it}:null}
function sellSel(){const r=S.sel;if(!r||r.kind!=='inv'||!P.inv[r.index]||mode!=='nexus')return;if(P.inv[r.index].lk){note('Unlock the item first');return}const i=r.index;withSell(true,()=>invTap(i));validate()}
function lockRef(r){const it=get(r);if(!it)return;it.lk=it.lk?0:1;note(it.lk?'Item locked':'Item unlocked');try{store()}catch(e){}}
function dropRef(r){const it=get(r);if(!it)return;if(it.lk){note('Unlock the item first');return}
 let ok=false;try{ok=r.kind==='inv'?PCX.dropInv(r.index):PCX.dropEq(r.slot)}catch(e){}if(ok){done();note('Dropped '+itemName(it))}validate()}
function unequipSel(){const r=S.sel;if(!r||r.kind!=='eq')return;unequip(r.slot);validate()}
const ORD={weapon:0,ability:1,armor:2,ring:3};
function sortPack(){const L=P.inv.slice();L.sort((a,b)=>{if(!a)return b?1:0;if(!b)return -1;return (isEgg(a)-isEgg(b))||((ORD[a.slot]??9)-(ORD[b.slot]??9))||((b.tier||0)-(a.tier||0))||String(itemName(a)).localeCompare(String(itemName(b)))});
 for(let i=0;i<L.length;i++)P.inv[i]=L[i];validate();try{store()}catch(e){}note('Pack sorted')}
const cycleF=()=>{S.f=(S.f+1)%FIL.length};
function focusCell(){const n=nav();if(!n||!n.on||!n.init)return null;for(const c of S.cells)if(n.fx>=c.x&&n.fx<=c.x+c.w&&n.fy>=c.y&&n.fy<=c.y+c.h)return c;return null}
function hoverCell(){if(typeof mouse==='undefined'||(nav()&&nav().on))return null;for(const c of S.cells)if(mouse.x>=c.x&&mouse.x<=c.x+c.w&&mouse.y>=c.y&&mouse.y<=c.y+c.h)return c;return null}
const meas=(s,sz)=>{ctx.font='bold '+sz+'px monospace';return ctx.measureText(s).width};
function fit(s,w,sz){s=String(s);if(meas(s,sz)<=w)return s;while(s.length>1&&meas(s+'..',sz)>w)s=s.slice(0,-1);return s+'..'}
function wrap(s,w,sz,max){const out=[];let cur='';for(const word of String(s).split(' ')){const q=cur?cur+' '+word:word;if(!cur||meas(q,sz)<=w)cur=q;else{out.push(cur);cur=word}}if(cur)out.push(cur);return out.slice(0,max)}
function better(it){if(!it||!it.slot||isEgg(it)||!SLOT.includes(it.slot))return false;const cur=P.eq[it.slot];try{if(typeof canUse==='function'&&!canUse(it))return false}catch(e){}return !cur||it.tier>cur.tier}
function lockMark(x,y){ctx.fillStyle='#ffd23a';ctx.fillRect(x,y+3,7,5);ctx.fillStyle='#000';ctx.fillRect(x+3,y+5,1,2);ctx.strokeStyle='#ffd23a';ctx.lineWidth=1;ctx.strokeRect(x+1.5,y+.5,4,3)}
function drawCell(x,y,w,h,it,ref,label,dim){
 ctx.fillStyle='#1c1628';ctx.fillRect(x,y,w,h);ctx.strokeStyle=it?(TC[it.tier]||'#888'):'#3a3248';ctx.strokeRect(x+.5,y+.5,w-1,h-1);
 if(it){ctx.save();ctx.globalAlpha=dim?.28:1;ctx.imageSmoothingEnabled=false;const ico=Math.max(14,Math.min(w,h)-12);try{ctx.drawImage(itemIcon(it),Math.round(x+(w-ico)/2),Math.round(y+(h-ico)/2-1),ico,ico)}catch(e){}
  ctx.restore();txt('T'+(it.tier||0),x+w-3,y+h-3,Math.max(7,Math.min(9,h/4)),TC[it.tier]||'#ddd','right');if(it.lk)lockMark(x+2,y+2);
  if(ref.kind==='inv'&&better(it)){ctx.fillStyle='#7dff9a';ctx.beginPath();ctx.moveTo(x+w-3,y+8);ctx.lineTo(x+w-9,y+8);ctx.lineTo(x+w-6,y+3);ctx.closePath();ctx.fill()}}
 else if(label)txt(label,x+w/2,y+h/2+3,Math.max(8,Math.min(11,h/3)),'#556','center');
 if(same(S.sel,ref)){ctx.strokeStyle='#ffe066';ctx.lineWidth=2;ctx.strokeRect(x+1,y+1,w-2,h-2);ctx.lineWidth=1}
 btn(x,y,w,h,()=>pick(ref));S.cells.push({x,y,w,h,ref,it})}
function details(x,y,w,h,r){ctx.fillStyle='#14101e';ctx.fillRect(x,y,w,h);ctx.strokeStyle='#4a3a66';ctx.strokeRect(x+.5,y+.5,w-1,h-1);
 const it=r&&get(r);if(!it){txt('Select an item',x+w/2,y+22,10,'#889','center');txt(P.c.n+' Lv'+P.L,x+8,y+44,10,'#ddd');txt('DMG x'+(dmgP()/P.c.dmg).toFixed(2)+'  DEF '+defP().toFixed(1),x+8,y+58,9,'#ddd');txt('HP '+Math.round(mhp())+'  MP '+mmp(),x+8,y+70,9,'#ddd');txt('HP potions '+P.pots+'/6',x+8,y+82,9,'#f88');return}
 const col=TC[it.tier]||'#fff';ctx.save();ctx.imageSmoothingEnabled=false;try{ctx.drawImage(itemIcon(it),x+6,y+6,30,30)}catch(e){}ctx.restore();
 const nm=wrap(itemName(it),w-48,10,2);nm.forEach((l,i)=>txt(l,x+42,y+16+i*11,10,'#fff'));
 txt('T'+(it.tier||0)+' '+(isEgg(it)?'EGG':String(it.slot||'item').toUpperCase())+(it.lk?'  LOCKED':''),x+42,y+16+nm.length*11,8,col);
 let ly=y+46;txt(fit(itemStat(it),w-12,9),x+6,ly,9,'#9f9');ly+=12;
 if(globalThis.LOOT&&LOOT.lines)for(const l of LOOT.lines(it).slice(0,3)){wrap(l[0],w-12,8,2).forEach(s=>{txt(s,x+6,ly,8,l[1]);ly+=10})}
 const cur=r.kind==='inv'&&it.slot&&P.eq[it.slot];
 if(cur&&!isEgg(it)){ly+=2;txt('Equipped:',x+6,ly,8,'#889');ly+=10;txt(fit('T'+cur.tier+' '+itemName(cur),w-12,8),x+6,ly,8,TC[cur.tier]||'#ccc');ly+=10;txt(fit(itemStat(cur),w-12,8),x+6,ly,8,'#7a7');ly+=11;
  const d=(it.tier||0)-(cur.tier||0);txt(d>0?'Tier +'+d+' better':d<0?'Tier '+d+' lower':'Same tier',x+6,ly,9,d>0?'#7dff9a':d<0?'#f88':'#cc9')}
 const bh=20,gap=4,bw=Math.floor((w-12-gap)/2);let by=y+h-2*(bh+gap)-gap,bx=x+6;
 const B=(lab,fn,c,on)=>{ctx.globalAlpha=on===false?.4:1;button(bx,by,bw,bh,lab,()=>{if(on!==false)fn()},c);ctx.globalAlpha=1};
 if(r.kind==='inv'){const egg=isEgg(it);B(egg?'USE':'EQUIP',equipSel,'#2a6a3a');bx+=bw+gap;B(it.lk?'UNLOCK':'LOCK',()=>lockRef(r),it.lk?'#6a4a1a':'#3a2a52');bx=x+6;by+=bh+gap;B('DROP',()=>dropRef(r),'#6a2a3a',!it.lk);bx+=bw+gap;B(mode==='nexus'?'SELL':'-',sellSel,'#7a5a1a',mode==='nexus'&&!it.lk)}
 else{B('UNEQUIP',unequipSel,'#2a4a7a');bx+=bw+gap;B(it.lk?'UNLOCK':'LOCK',()=>lockRef(r),it.lk?'#6a4a1a':'#3a2a52');bx=x+6;by+=bh+gap;B('DROP',()=>dropRef(r),'#6a2a3a',!it.lk)}}
// ---- drag and drop: move items between cells, equip by dropping on a slot, drop by releasing outside the panel
const D={on:null,sup:0};
const fits=(it,ref)=>!it||ref.kind==='inv'||(it.egg===undefined&&it.slot===ref.slot&&(typeof canUse!=='function'||canUse(it)));
const setRef=(r,it)=>{if(r.kind==='eq')P.eq[r.slot]=it;else P.inv[r.index]=it};
const stopE=e=>{if(e.cancelable)e.preventDefault();e.stopImmediatePropagation()};
const dragValid=d=>!!d&&scene==='play'&&ui==='inv'&&!!P&&get(d.ref)===d.it&&!(globalThis.NET&&NET.trade);
const inBox=(p,b)=>!!b&&p.x>=b.x&&p.x<=b.x+b.w&&p.y>=b.y&&p.y<=b.y+b.h;
function pt(e){const r=cv.getBoundingClientRect();return{x:(e.pageX-scrollX-r.left)*cv.width/r.width,y:(e.pageY-scrollY-r.top)*cv.height/r.height}}
function cellAt(p){for(let i=S.cells.length-1;i>=0;i--){const c=S.cells[i];if(inBox(p,c))return c}return null}
function cancelDrag(){const d=D.on;D.on=null;if(d){D.sup=performance.now()+350;try{if(cv.hasPointerCapture&&cv.hasPointerCapture(d.id))cv.releasePointerCapture(d.id)}catch(e){}}if(d){try{mouse.d=0;if(P)P.shoot=0}catch(e){}}}
function startDrag(e){if(scene!=='play'||ui!=='inv'||!P||e.button>0||D.on)return false;const p=pt(e),c=cellAt(p);if(!c||!c.it)return false;
 if(globalThis.NET&&NET.trade){note('Finish your trade before moving gear');return false}
 D.on={ref:{...c.ref},it:c.it,id:e.pointerId,x:p.x,y:p.y,sx:e.pageX,sy:e.pageY,moved:false};return true}
function moveDrag(e){const d=D.on;if(!d||d.id!==e.pointerId)return false;const p=pt(e);d.x=p.x;d.y=p.y;if(Math.hypot(e.pageX-d.sx,e.pageY-d.sy)>6)d.moved=true;if(!dragValid(d))cancelDrag();return true}
function dropOn(d,t){if(same(d.ref,t.ref))return;const other=get(t.ref)||null;if(!fits(d.it,t.ref)||!fits(other,d.ref)){note('That item cannot go there');return}setRef(t.ref,d.it);setRef(d.ref,other);done();validate()}
function endDrag(e){const d=D.on;if(!d||d.id!==e.pointerId)return false;moveDrag(e);if(!D.on)return true;const ok=dragValid(d),moved=d.moved,p={x:d.x,y:d.y};cancelDrag();if(!ok)return true;
 if(!moved){pick(d.ref);return true}
 const t=cellAt(p);if(t){dropOn(d,t);return true}
 if(inBox(p,S.panel))return true;
 dropRef({...d.ref});return true}
if(typeof PointerEvent!=='undefined'){
 cv.addEventListener('pointerdown',e=>{if(e.isPrimary===false)return;if(startDrag(e)){try{cv.setPointerCapture(e.pointerId)}catch(x){}stopE(e)}},true);
 addEventListener('pointermove',e=>{if(moveDrag(e))stopE(e)},{capture:true,passive:false});
 addEventListener('pointerup',e=>{if(endDrag(e))stopE(e)},true);
 addEventListener('pointercancel',e=>{if(D.on&&D.on.id===e.pointerId){cancelDrag();stopE(e)}},true);
 for(const n of['mousedown','mouseup','click','touchstart','touchmove','touchend','touchcancel'])addEventListener(n,e=>{if(e.target===cv&&(D.on||performance.now()<D.sup))stopE(e)},{capture:true,passive:false});
}
addEventListener('blur',cancelDrag);addEventListener('keydown',e=>{if(e.key==='Escape')cancelDrag()},true);
function ghost(){const d=D.on;if(!d||!d.moved||!dragValid(d))return;const t=cellAt(d),out=!!S.panel&&!inBox(d,S.panel),self=!!t&&same(t.ref,d.ref),ok=!!t&&!self&&fits(d.it,t.ref)&&fits(get(t.ref)||null,d.ref);
 const col=out?'#ff837a':ok?'#95ed9a':'#d5a656',label=out?(d.it.lk?'Locked - cannot drop':'Release to DROP'):ok?'Release to move':'Release to cancel';
 ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.imageSmoothingEnabled=false;
 if(t){ctx.strokeStyle=col;ctx.lineWidth=2;ctx.strokeRect(t.x-1,t.y-1,t.w+2,t.h+2)}
 ctx.globalAlpha=.92;try{ctx.drawImage(itemIcon(d.it),Math.round(d.x)-18,Math.round(d.y)-18,36,36)}catch(e){}ctx.globalAlpha=1;
 ctx.font='bold 10px monospace';ctx.textAlign='center';const px=Math.max(70,Math.min(W-70,d.x)),py=Math.max(14,Math.min(H-6,d.y+32));ctx.lineWidth=3;ctx.strokeStyle='#100b18';ctx.strokeText(label,px,py);ctx.fillStyle=col;ctx.fillText(label,px,py);ctx.restore()}
const dr1=draw;draw=function(){dr1.apply(this,arguments);if(D.on&&!dragValid(D.on))cancelDrag();ghost()};
invUI=function(){
 const p=panel('INVENTORY');S.cells.length=0;S.panel={x:p.x,y:p.y,w:p.w,h:p.h};validate();
 const top=p.y+30,slots=P.inv.length,cols=slots>16?6:4,rows=Math.ceil(slots/cols);
 const e=Math.max(30,Math.min(46,Math.floor((p.h-46)/4)-4)),x0=p.x+8,detW=Math.min(200,Math.max(140,Math.floor(p.w*.36))),gx=x0+e+10,gridW=p.w-16-(e+10)-detW-8,gy=top+24,gridH=p.y+p.h-8-14-gy;
 const s=Math.max(22,Math.min(44,Math.floor(gridW/cols)-4,Math.floor(gridH/rows)-4));
 SLOT.forEach((sl,i)=>drawCell(x0,top+i*(e+4),e,e,P.eq[sl],{kind:'eq',slot:sl},SL[i],false));
 button(gx,top,46,18,'SORT',sortPack,'#3a2a52');const cw=Math.floor((gridW-50)/FIL.length);
 FIL.forEach((f,i)=>button(gx+50+i*cw,top,cw-2,18,f,()=>{S.f=i},S.f===i?'#2a7a4a':'#3a2a52'));
 P.inv.forEach((it,i)=>drawCell(gx+(i%cols)*(s+4),gy+Math.floor(i/cols)*(s+4),s,s,it,{kind:'inv',index:i},'',!!it&&!match(it)));
 const fc=focusCell()||hoverCell(),r=fc?{kind:fc.ref.kind,index:fc.ref.index,slot:fc.ref.slot,it:fc.it}:S.sel;
 const dx=p.x+p.w-detW-8,dh=p.y+p.h-8-top,sb=S.bag&&Array.isArray(dr)&&dr.includes(S.bag)&&S.bag.items&&S.bag.items.length?S.bag:null;if(!sb)S.bag=null;
 if(sb){button(dx,top,Math.floor(detW/2)-2,18,'DETAILS',()=>{S.rt=0},S.rt?'#3a2a52':'#2a7a4a');button(dx+Math.floor(detW/2)+2,top,Math.floor(detW/2)-2,18,'SATCHEL',()=>{S.rt=1},S.rt?'#2a7a4a':'#3a2a52')}
 if(sb&&S.rt)satchel(dx,top+22,detW,dh-22,sb);else if(sb)details(dx,top+22,detW,dh-22,r&&get(r)?r:S.sel);else details(dx,top,detW,dh,r&&get(r)?r:S.sel);
 const used=P.inv.filter(Boolean).length,n=nav(),pad=n&&n.on;
 txt('Pack '+used+'/'+slots+(S.f?'   Filter: '+FIL[S.f]:''),gx,p.y+p.h-10,9,used>=slots?'#f88':'#889');
 txt(pad?'A select/equip  X drop  Y lock  LB sort  RB filter':'Drag to move or drop  R sort  F filter  L lock',p.x+p.w-detW-14,p.y+p.h-10,8,'#889','right');
};
if(globalThis.PACKUI){PACKUI.pad=function(b,down){if(scene!=='play'||ui!=='inv'||!P)return;const c=focusCell(),t=c?{kind:c.ref.kind,index:c.ref.index,slot:c.ref.slot,it:c.it}:S.sel;
 if(down(4))sortPack();else if(down(5))cycleF();else if(down(3)&&t&&get(t))lockRef(t);else if(down(2)&&t&&get(t))dropRef(t)}}
addEventListener('keydown',e=>{if(scene!=='play'||ui!=='inv'||document.activeElement!==document.body||e.ctrlKey||e.metaKey||e.altKey)return;const k=e.key,t=S.sel;
 if(k==='r'||k==='R'){e.preventDefault();e.stopImmediatePropagation();sortPack()}else if(k==='f'||k==='F'){e.preventDefault();e.stopImmediatePropagation();cycleF()}
 else if((k==='l'||k==='L')&&t&&get(t)){e.preventDefault();e.stopImmediatePropagation();lockRef(t)}else if(k==='Delete'&&t&&get(t)){e.preventDefault();e.stopImmediatePropagation();dropRef(t)}},true);
// ---- loot bags on the ground
function takeAll(nb){let g=0;for(let i=nb.items.length-1;i>=0&&dr.includes(nb);i--){if(!P.inv.includes(null)){if(!g)note('Pack is full');break}try{takeItem(nb,i);g++}catch(e){break}}}
function satchel(x,y,w,h,nb){ctx.fillStyle='#14101e';ctx.fillRect(x,y,w,h);ctx.strokeStyle='#4a3a66';ctx.strokeRect(x+.5,y+.5,w-1,h-1);
 const items=nb.items,free=P.inv.filter(q=>!q).length;txt('SATCHEL  pack '+(P.inv.length-free)+'/'+P.inv.length,x+6,y+12,9,free?'#fd3':'#f88');
 const rh=Math.max(20,Math.min(30,Math.floor((h-46)/Math.max(1,items.length))));
 items.forEach((it,i)=>{const ry=y+18+i*rh,bt=better(it),col=TC[it.tier]||'#fff';ctx.fillStyle=bt?'#1d2c22':'#1c1628';ctx.fillRect(x+4,ry,w-8,rh-2);ctx.strokeStyle=col;ctx.strokeRect(x+4.5,ry+.5,w-9,rh-3);
  ctx.save();ctx.imageSmoothingEnabled=false;try{ctx.drawImage(itemIcon(it),x+7,ry+Math.round((rh-2-18)/2),18,18)}catch(e){}ctx.restore();
  txt('T'+(it.tier||0)+' '+fit(itemName(it),w-76,8),x+28,ry+10,8,col);txt(bt?'BETTER':'',x+w-8,ry+10,7,'#7dff9a','right');
  if(rh>=24)txt(fit(itemStat(it),w-40,7),x+28,ry+20,7,bt?'#8f8':'#999');
  btn(x+4,ry,w-8,rh-2,()=>{if(dr.includes(nb))takeItem(nb,i)})});
 button(x+6,y+h-24,w-12,20,'TAKE ALL',()=>takeAll(nb),'#2a6a3a')}
function openBag(nb){if(!nb||ui)return;S.bag=nb;S.rt=1;ui='inv'}
const real=nearBag;
function bagCol(b){return({white:'#ffffff',purple:'#b46cff',blue:'#5ab0ff',brown:'#c08a50'})[b.col]||'#ffd23a'}
function bagUI(){S.near=null;if(scene!=='play'||!P||ui)return;const nb=real();if(!nb||!nb.items||!nb.items.length)return;S.near=nb;const n=nb.items.length,pad=globalThis.INPM&&INPM.v==='pad',w=260,h=26,x=Math.round((W-w)/2),y=H-(globalThis.HUDX?HUDX.lift():0)-114;
 ctx.setTransform(1,0,0,1,0,0);button(x,y,w,h,'LOOT BAG ('+n+')  -  '+(pad?'A':'E or tap')+' to open',()=>openBag(nb),nb.items.some(better)?'#2a6a3a':'#3a2a52')}
const h0=hud;hud=function(){let sw=false;try{nearBag=()=>null;sw=true}catch(e){}
 try{h0.apply(this,arguments)}finally{if(sw){try{nearBag=real}catch(e){}}}
 if(ui!=='inv')S.bag=null;try{bagUI()}catch(e){}};
const dw0=drawWeapon;drawWeapon=function(){dw0.apply(this,arguments);if(!P||scene!=='play'||!Array.isArray(dr))return;
 try{for(const d of dr){if(!d||d.t!=='bag')continue;if(Math.abs(d.x-P.x)>W/Z/2+24||Math.abs(d.y-P.y)>H/Z/2+40)continue;
  const c=bagCol(d),rare=d.col==='white'||d.col==='purple'||d.col==='blue',blink=d.l!==undefined&&d.l<8&&Math.sin(T*18)<0,pul=.5+.5*Math.sin(T*4+d.x);
  ctx.save();ctx.globalCompositeOperation='lighter';ctx.globalAlpha=(blink?.25:1)*(.28+.18*pul);ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(d.x,d.y+3,11+pul*2,5,0,0,7);ctx.fill();
  if(rare){const g=ctx.createLinearGradient(0,d.y-46,0,d.y);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(1,c);ctx.globalAlpha=(blink?.2:.5)*(.6+.4*pul);ctx.fillStyle=g;ctx.fillRect(d.x-1.5,d.y-46,3,46);
   ctx.globalAlpha=.9;ctx.fillStyle='#fff';const a=T*3+d.x;ctx.fillRect(Math.round(d.x+Math.cos(a)*8),Math.round(d.y-10+Math.sin(a*1.3)*8),1,1);ctx.fillRect(Math.round(d.x+Math.cos(a+3)*7),Math.round(d.y-16+Math.sin(a*1.1+2)*9),1,1)}
  ctx.restore()}}catch(e){}};
// ---- E key opens the nearby ground bag; controller A does the same; the mouse cursor hides while a controller is in use
addEventListener('keydown',e=>{if(scene==='play'&&!ui&&S.near&&(e.key==='e'||e.key==='E')&&document.activeElement===document.body&&!e.ctrlKey&&!e.metaKey&&!e.altKey)openBag(S.near)});
let padOn=false,lastMX=null,lastMY=null,aDown=false;
const setCur=v=>{try{document.documentElement.style.cursor=v?'none':'';cv.style.cursor=v?'none':''}catch(e){}};
addEventListener('mousemove',e=>{if(lastMX!==null&&padOn&&Math.hypot(e.clientX-lastMX,e.clientY-lastMY)>3){padOn=false;setCur(false)}lastMX=e.clientX;lastMY=e.clientY},true);
addEventListener('mousedown',()=>{if(padOn){padOn=false;setCur(false)}},true);
if(typeof requestAnimationFrame==='function')(function poll(){requestAnimationFrame(poll);const L=(navigator.getGamepads&&navigator.getGamepads())||[];let p=null;for(const q of L)if(q&&q.connected){p=q;break}if(!p){aDown=false;return}
 if(p.buttons.some(b=>b.pressed)||p.axes.some(a=>Math.abs(a)>.5)){if(!padOn){padOn=true;setCur(true)}}
 const a=!!(p.buttons[0]&&p.buttons[0].pressed);if(a&&!aDown&&scene==='play'&&!ui&&S.near)openBag(S.near);aDown=a})();
// ---- Large Backpack and keeping the size on a new run
let lastP=null;const u0=upd;upd=function(dt){if(P&&P!==lastP&&Array.isArray(P.inv)){lastP=P;const want=8+(save.pack?8:0)+(save.pack2?8:0);while(P.inv.length<want)P.inv.push(null)}u0(dt)};
const sh0=shopUI;shopUI=function(){const r=sh0.apply(this,arguments);
 if(ui==='pack'&&typeof pan!=='undefined'&&pan&&typeof row==='function'){const ok=!!save.pack&&!save.pack2&&save.gold>=1500;
  row(pan,1,save.pack2?'Large Backpack (owned: +8 more slots)':save.pack?'Buy Large Backpack (+8 more slots)':'Large Backpack needs the Backpack first',save.pack2?'OWNED':'1500g',()=>{if(ok&&!save.pack2&&save.gold>=1500){save.gold-=1500;save.pack2=1;P.inv.push(...new Array(8).fill(null));try{store()}catch(e){}}},ok)}
 return r};
globalThis.PACK2={S,D,sortPack,lockRef,dropRef,equipSel,openBag,takeAll};
})();
