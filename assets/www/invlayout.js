// invlayout.js (1.0.63): the inventory redesigned. Clear zones that never overlap (gear and backpack on the left; DETAILS, STATS and EFFECTS tabs plus a potion tray on the right), scrolling where text is long, and a title bar you can drag to move the whole menu.
(function(){'use strict';
if(typeof invUI!=='function'||!globalThis.PACKUI||typeof PACKUI.setBox!=='function'||typeof cell!=='function'||typeof txt!=='function'||typeof button!=='function'||typeof STATUS==='undefined')return;
const SLN=['WEAPON','ABILITY','ARMOR','RING'],TABS=['DETAILS','STATS','EFFECTS'];
const V={tab:0,sc:[0,0,0],drag:null,content:null,title:null};
save.set=save.set||{};const OFF=save.set.invoff=save.set.invoff||{x:0,y:0};
const inside=(p,r)=>!!r&&p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h;
function geo(){const w=Math.min(W-8,660),h=Math.min(H-8,440),mx=Math.max(0,(W-w)/2),my=Math.max(0,(H-h)/2);OFF.x=Math.max(-mx,Math.min(mx,+OFF.x||0));OFF.y=Math.max(-my,Math.min(my,+OFF.y||0));return{x:Math.round((W-w)/2+OFF.x),y:Math.round((H-h)/2+OFF.y),w,h}}
function mw(s,sz){ctx.font='bold '+sz+'px monospace';return ctx.measureText(s).width}
function fit(s,maxw,sz){s=String(s);if(mw(s,sz)<=maxw)return s;while(s.length>1&&mw(s+'...',sz)>maxw)s=s.slice(0,-1);return s+'...'}
function wrap(s,maxw,sz){const out=[];let cur='';for(const w of String(s).split(' ')){const t=cur?cur+' '+w:w;if(!cur||mw(t,sz)<=maxw)cur=t;else{out.push(cur);cur=w}}if(cur)out.push(cur);return out}
function flask(g,x,y,k){const c=k==='hp'?['#e83a3a','#ff9a9a']:['#3a7aff','#9ac8ff'];x=Math.round(x);y=Math.round(y);g.fillStyle='#000';g.fillRect(x-4,y-7,8,12);g.fillStyle='#cfd8e8';g.fillRect(x-1,y-7,2,2);g.fillStyle=c[0];g.fillRect(x-3,y-3,6,7);g.fillStyle=c[1];g.fillRect(x-2,y-2,2,2);g.fillStyle='#fff';g.fillRect(x-2,y-1,1,1)}
function typeName(it){return it.wt?(WN[it.wt]||it.wt):it.at?(AN[it.at]||it.at):it.ak?(BN[it.ak]||it.ak):it.slot==='ring'?'Ring':''}
// ---------- content
function detailLines(maxw){const L=[],it=SELI,have=it&&(SLOT.some(s=>P.eq[s]===it)||P.inv.includes(it));
 const T=(s,sz,col,ind)=>{for(const ln of wrap(s,maxw-(ind||0),sz))L.push({s:ln,sz,col,ind:ind||0,h:sz+4})},G=n=>L.push({h:n});
 if(!have){T('Select an item to inspect it.',10,'#ccc');G(4);T('Tap or click an item to equip it. Drag it onto another slot to move it, or drag it off the panel to drop it.',9,'#889');G(4);T('SELECT lets you pick several items and drop them together.',9,'#889');G(4);T('Drag the title bar to move this menu.',9,'#889');return L}
 T(itemName(it),12,TC[it.tier]||'#fff');T('Tier '+it.tier+' '+it.slot+(typeName(it)?' ('+typeName(it)+')':''),9,'#aaa');G(2);
 if(typeof itemStat==='function'&&itemStat(it))T(itemStat(it),10,'#9f9');
 if(it.bon&&typeof bonStr==='function')T(bonStr(it),10,'#6f6');
 if(it.slot!=='ring'){const u=typeof usersOf==='function'?usersOf(it):'';T('For: '+(u||'any'),9,canUse(it)?'#8cf':'#f66');if(!canUse(it))T('Your '+P.c.role+' cannot use this.',9,'#f66')}
 G(3);
 if(it.rt&&STATUS.RING[it.rt]){T('Ring: '+STATUS.RING[it.rt][0],10,'#fc6');T(STATUS.RING[it.rt][1],9,'#cba',8)}
 if(it.perk&&STATUS.PERKS[it.slot]&&STATUS.PERKS[it.slot][it.perk]){const p=STATUS.PERKS[it.slot][it.perk];T('Perk: '+p[0],10,'#fc6');T(p[1],9,'#cba',8)}
 if(globalThis.LOOT&&LOOT.lines){for(const l of LOOT.lines(it)||[])T(l[0],9,l[1]||'#ccc')}
 const cur=P.eq[it.slot];G(3);if(cur&&cur!==it)T('Equipped: '+itemName(cur)+' (T'+cur.tier+')',9,'#889');
 T(SLOT.some(s=>P.eq[s]===it)?'Tap to unequip.':'Tap to equip.',9,'#889');return L}
function statLines(maxw){const L=[],bo=typeof bonusOf==='function'?bonusOf():{a:0,d:0,s:0,x:0,h:0,w:0,l:0,m:0},r=Math.round;
 const T=(s,sz,col)=>{for(const ln of wrap(s,maxw,sz))L.push({s:ln,sz,col,h:sz+4})},G=n=>L.push({h:n}),C2=(a,b,sz)=>L.push({cols:[a,b],sz:sz||10,h:(sz||10)+4});
 T(P.c.n+'  '+P.c.role,12,'#fd3');T('Level '+P.L+'   XP '+P.xp+'/'+P.L*40+'   '+count8()+'/8 stats maxed',9,'#aaa');G(4);
 const A=[['ATT',eff(2,'a'),bo.a],['DEF',eff(3,'d'),bo.d],['SPD',eff(4,'s'),bo.s],['DEX',eff(5,'x'),bo.x],['VIT',eff(6,'h'),bo.h],['WIS',eff(7,'w'),bo.w]];
 for(let i=0;i<A.length;i+=2){const f=q=>[q[0]+' '+r(q[1])+(q[2]?' (+'+q[2]+')':''),q[2]?'#8f8':'#ddd'];C2(f(A[i]),f(A[i+1]))}
 C2(['HP '+r(mhp())+(bo.l?' (+'+bo.l+')':''),bo.l?'#8f8':'#ddd'],['MP '+r(mmp())+(bo.m?' (+'+bo.m+')':''),bo.m?'#8f8':'#ddd']);G(4);
 C2(['Damage x'+(dmgP()/P.c.dmg).toFixed(2),'#fc6'],['Defense '+defP().toFixed(1),'#fc6']);
 C2(['Range '+(P.c.sh.rg/16).toFixed(1)+' tiles','#fc6'],['Fire '+rateP().toFixed(1)+'/s','#fc6']);
 C2(['Speed '+(spdP()/16).toFixed(1)+' t/s','#fc6'],['HP regen '+regenP().toFixed(1)+'/s','#fc6']);
 C2(['MP regen '+mregP().toFixed(1)+'/s','#fc6'],['Potions '+P.pots+'/6','#f88']);G(4);
 T('Stat potions used',9,'#8cf');C2([STATS.slice(0,4).map(q=>q[0].toUpperCase()+P.b[q[0]]).join(' '),'#8cf'],[STATS.slice(4).map(q=>q[0].toUpperCase()+P.b[q[0]]).join(' '),'#8cf'],9);
 if(globalThis.T13&&T13.legendPct){const lp=T13.legendPct();if(lp>0){G(4);T('Legend bonus at death: +'+lp.toFixed(1)+'%',9,'#ffd27f')}}return L}
function effectLines(maxw){const L=[],T=(s,sz,col,ind)=>{for(const ln of wrap(s,maxw-(ind||0),sz))L.push({s:ln,sz,col,ind:ind||0,h:sz+4})},G=n=>L.push({h:n});
 const list=STATUS.list.slice(),D=STATUS.DEF;
 if(list.length){T('ACTIVE',9,'#889');for(const e of list){const d=D[e.id];if(!d)continue;L.push({icon:e.id,s:d.n+'  '+e.t.toFixed(1)+'s',sz:10,col:d.good?'#8f8':'#f88',h:15});T(d.d,9,'#bbb',17)}}
 else T('No buffs or debuffs right now.',10,'#889');
 G(4);const g=[];const ring=P.eq.ring;if(ring&&ring.rt&&STATUS.RING[ring.rt])g.push(['Ring: '+STATUS.RING[ring.rt][0],STATUS.RING[ring.rt][1]]);
 for(const s of['weapon','armor','ability']){const it=P.eq[s];if(it&&it.perk&&STATUS.PERKS[s]&&STATUS.PERKS[s][it.perk])g.push([STATUS.PERKS[s][it.perk][0]+' ('+s+')',STATUS.PERKS[s][it.perk][1]])}
 if(g.length){T('FROM YOUR GEAR',9,'#889');for(const q of g){T(q[0],10,'#fc6');T(q[1],9,'#cba',8)}G(4)}
 if(globalThis.SETS2){const w=SETS2.worn();if(w.id&&w.n>=1){T('SET: '+SETS2.nameOf(w.id)+' ('+w.n+'/4)',10,'#ffd27f');const b=['+8% damage','12% less damage taken','Ability releases an elemental nova'];b.forEach((t,i)=>T((i+2)+' pieces: '+t,9,w.n>=i+2?'#8f8':'#889',8));G(4)}}
 const S2=globalThis.STATUS2&&STATUS2.SUP[P.c.id];if(S2){T('SUPPORT: '+P.c.n,10,'#7fd8ff');T(S2.d,9,'#bcd',8)}
 return L}
function drawLines(L,bx,by,bw,bh,key){let tot=0;for(const l of L)tot+=l.h;const max=Math.max(0,tot-bh);V.sc[key]=Math.max(0,Math.min(max,V.sc[key]));
 ctx.save();ctx.beginPath();ctx.rect(bx,by,bw,bh);ctx.clip();let yy=by-V.sc[key];
 for(const l of L){if(yy+l.h>=by&&yy<=by+bh){if(l.icon){ctx.imageSmoothingEnabled=false;ctx.drawImage(STATUS.iconCanvas(l.icon),bx+2,yy+2,11,11);txt(l.s,bx+17,yy+l.sz+2,l.sz,l.col)}else if(l.cols){l.cols.forEach((c,i)=>txt(c[0],bx+(i?Math.floor(bw/2):0),yy+l.sz,l.sz,c[1]))}else if(l.s!==undefined)txt(l.s,bx+(l.ind||0),yy+l.sz,l.sz,l.col)}yy+=l.h}
 ctx.restore();return max}
// ---------- main panel
invUI=function(){if(!P)return;
 const g=geo(),x=g.x,y=g.y,w=g.w,h=g.h,pad=10,gp=4;pan={x,y,w,h};PACKUI.setBox({x,y,w,h});
 for(const it of[...PACKUI.picked])if(!P.inv.includes(it))PACKUI.picked.delete(it);
 const cells=PACKUI.cells;cells.length=0;const sel=PACKUI.selecting;
 ctx.save();ctx.fillStyle='rgba(10,8,18,.97)';ctx.fillRect(x,y,w,h);ctx.strokeStyle='#a6f';ctx.lineWidth=1;ctx.strokeRect(x+.5,y+.5,w-1,h-1);ctx.fillStyle='#1c1530';ctx.fillRect(x+1,y+1,w-2,29);ctx.fillStyle='#a6f';ctx.fillRect(x+1,y+30,w-2,1);ctx.restore();
 txt('INVENTORY',x+10,y+21,14,'#fd3');
 V.title={x:x,y:y,w:w-94,h:30};
 const cur='Fame '+save.fame+'   GOLD '+(save.pg||0),room=w-94-(10+mw('INVENTORY',14)+14);
 if(mw('drag to move',8)+16<room)txt('drag to move',x+10+mw('INVENTORY',14)+14,y+20,8,'#6a6080');
 const curTxt=mw(cur,10)<room-(mw('drag to move',8)+24)?cur:('Fame '+save.fame);
 txt(curTxt,x+w-96,y+20,10,'#fc6','right');
 button(x+w-90,y+6,52,18,'CENTER',()=>{OFF.x=0;OFF.y=0;try{store()}catch(e){}},'#3a2a52');button(x+w-32,y+4,26,22,'X',()=>{ui=null},'#6a2a3a');
 // left column
 const leftW=Math.max(176,Math.min(248,Math.round(w*.40))),lx=x+pad,cw=Math.floor((leftW-3*gp)/4),ey=y+46;
 txt('EQUIPPED',lx,y+42,9,'#889');
 SLOT.forEach((s,i)=>{const ex=lx+i*(cw+gp),fn=()=>{SELI=P.eq[s];unequip(s)};cell(ex,ey,cw,cw,P.eq[s],fn,SLN[i]);cells.push({x:ex,y:ey,w:cw,h:cw,it:P.eq[s],fn,lab:SLN[i],ref:{kind:'eq',slot:s}})});
 const ry=ey+cw+6,used=P.inv.filter(Boolean).length;
 let bxr=lx+leftW;const B=(wd,lab,fn,col)=>{bxr-=wd;button(bxr,ry,wd,15,lab,fn,col);bxr-=3};
 if(mode==='nexus')B(36,sellMode?'SELL*':'SELL',()=>{sellMode=!sellMode},sellMode?'#7a2a2a':'#3a2a52');
 if(PACKUI.picked.size)B(48,'DROP '+PACKUI.picked.size,()=>{PACKUI.dropPicked()},'#7a3a1a');
 if(sel)B(26,'ALL',()=>PACKUI.selectAll(),'#3a2a52');
 B(50,sel?'SELECT*':'SELECT',()=>PACKUI.setMode(!sel),sel?'#2a7a4a':'#3a2a52');
 const lab='PACK '+used+'/'+P.inv.length;if(mw(lab,9)+6<bxr-lx)txt(lab,lx,ry+11,9,'#889');
 const gt=ry+19,avail=y+h-pad-gt,n=P.inv.length;let cols=4,rows,chh;for(;;){rows=Math.ceil(n/cols);chh=Math.floor((avail-(rows-1)*gp)/rows);if(chh>=34||cols>=6)break;cols++}
 const gw=Math.floor((leftW-(cols-1)*gp)/cols);chh=Math.max(24,Math.min(chh,gw+6));
 P.inv.forEach((it,i)=>{const gx=lx+(i%cols)*(gw+gp),gy=gt+Math.floor(i/cols)*(chh+gp);
  const fn=sel&&it?()=>{if(PACKUI.picked.has(it))PACKUI.picked.delete(it);else PACKUI.picked.add(it)}:()=>{SELI=it;invTap(i)};
  cell(gx,gy,gw,chh,it,fn);cells.push({x:gx,y:gy,w:gw,h:chh,it,fn,lab:undefined,ref:{kind:'inv',index:i}});
  if(sel&&it){const on=PACKUI.picked.has(it);ctx.save();if(on){ctx.fillStyle='rgba(70,200,110,.28)';ctx.fillRect(gx,gy,gw,chh)}ctx.fillStyle='#0b0812';ctx.fillRect(gx+gw-12,gy+2,10,10);ctx.strokeStyle=on?'#7dff9a':'#a9a0b8';ctx.strokeRect(gx+gw-11.5,gy+2.5,9,9);if(on){ctx.fillStyle='#7dff9a';ctx.fillRect(gx+gw-9,gy+6,2,2);ctx.fillRect(gx+gw-7,gy+7,2,2);ctx.fillRect(gx+gw-5,gy+4,2,3)}ctx.restore()}});
 // right column
 const rx=lx+leftW+14,rw=x+w-pad-rx,ty=y+38,tw=Math.floor((rw-2*gp)/3),nEff=STATUS.list.length;
 const tl=rw>=200?TABS:['ITEM','STAT','FX'];tl.forEach((t,i)=>button(rx+i*(tw+gp),ty,tw,18,t+(i===2&&nEff?(rw>=240?' ('+nEff+')':' '+nEff):''),()=>{V.tab=i},V.tab===i?'#6a3aa0':'#3a2a52'));
 const tray=!!globalThis.POTSLOTS,trayH=tray?58:0,trayY=y+h-pad-trayH,cy=ty+22,bh=(tray?trayY-6:y+h-pad)-cy,bx=rx,bw=rw;
 ctx.save();ctx.fillStyle='#120e1c';ctx.fillRect(bx,cy,bw,bh);ctx.strokeStyle='#443a58';ctx.strokeRect(bx+.5,cy+.5,bw-1,bh-1);ctx.restore();
 const inW=bw-8-16,L=V.tab===0?detailLines(inW):V.tab===1?statLines(inW):effectLines(inW);
 const max=drawLines(L,bx+4,cy+4,bw-8-16,bh-8,V.tab);V.content={x:bx,y:cy,w:bw,h:bh};
 if(max>0){const gx=bx+bw-16;button(gx,cy+3,13,13,'^',()=>{V.sc[V.tab]=Math.max(0,V.sc[V.tab]-36)},'#3a2a52');button(gx,cy+bh-16,13,13,'v',()=>{V.sc[V.tab]=Math.min(max,V.sc[V.tab]+36)},'#3a2a52');
  const th=cy+20,tb=cy+bh-22,len=tb-th,tl=Math.max(12,len*(bh-8)/(bh-8+max)),tt=th+(len-tl)*(V.sc[V.tab]/max);ctx.fillStyle='#241c34';ctx.fillRect(gx+4,th,5,len);ctx.fillStyle='#8a6ac0';ctx.fillRect(gx+4,tt,5,tl)}
 if(tray){const P2=globalThis.POTSLOTS;ctx.save();ctx.fillStyle='#120e1c';ctx.fillRect(rx,trayY,rw,trayH);ctx.strokeStyle='#554';ctx.strokeRect(rx+.5,trayY+.5,rw-1,trayH-1);ctx.restore();
  txt(fit(rw>=260?'POTIONS  (DROP leaves one for a teammate)':'POTIONS',rw-12,8),rx+6,trayY+10,8,'#fc6');
  for(let i=0;i<2;i++){const k=i?'mp':'hp',cnt=k==='hp'?P.pots:P2.mpn(),yy=trayY+14+i*22;
   ctx.save();ctx.fillStyle='#1c1628';ctx.fillRect(rx+4,yy,rw-8,20);ctx.strokeStyle=k==='hp'?'#a33':'#36a';ctx.strokeRect(rx+4.5,yy+.5,rw-9,19);ctx.imageSmoothingEnabled=false;flask(ctx,rx+16,yy+13,k);ctx.restore();
   const lab2=fit((k==='hp'?'Health':'Mana')+'  '+cnt+'/6',rw-8-26-84,10);txt(lab2,rx+28,yy+14,10,cnt>0?'#fff':'#889');
   button(rx+rw-4-78,yy+2,36,16,'USE',()=>P2.usePotion(k),cnt>0?'#2a6a3a':'#2a2438');button(rx+rw-4-38,yy+2,36,16,'DROP',()=>P2.dropPotion(k),cnt>0?'#6a4a1a':'#2a2438')}}
};
// ---------- moving the menu, scrolling
const stop=e=>{if(e.cancelable)e.preventDefault();e.stopImmediatePropagation()};
if(typeof PointerEvent!=='undefined'){
 cv.addEventListener('pointerdown',e=>{if(e.isPrimary===false||e.button>0||scene!=='play'||ui!=='inv'||!V.title)return;const p=PACKUI.point(e);if(inside(p,V.title)){V.drag={id:e.pointerId,px:p.x,py:p.y,ox:OFF.x,oy:OFF.y};try{cv.setPointerCapture(e.pointerId)}catch(x){}stop(e)}},true);
 addEventListener('pointermove',e=>{const d=V.drag;if(!d||d.id!==e.pointerId)return;const p=PACKUI.point(e);OFF.x=d.ox+(p.x-d.px);OFF.y=d.oy+(p.y-d.py);stop(e)},{capture:true,passive:false});
 const end=e=>{const d=V.drag;if(!d||d.id!==e.pointerId)return;V.drag=null;try{store()}catch(x){}stop(e)};
 addEventListener('pointerup',end,true);addEventListener('pointercancel',end,true);
 for(const name of['mousedown','mouseup','click','touchstart','touchmove','touchend','touchcancel'])addEventListener(name,e=>{if(e.target===cv&&V.drag)stop(e)},{capture:true,passive:false});
}
addEventListener('wheel',e=>{if(scene!=='play'||ui!=='inv'||!V.content)return;const p=PACKUI.point(e);if(inside(p,V.content)){V.sc[V.tab]+=Math.sign(e.deltaY)*30;stop(e)}},{capture:true,passive:false});
globalThis.INVLAYOUT={V,OFF,geo,wrap,fit,detailLines,statLines,effectLines};
})();
