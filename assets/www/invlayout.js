// invlayout.js (1.0.64): the inventory redesigned on top of the existing pack system (sort, filters, locks, loot-bag satchel, drag and drop, controller). Clear zones that never overlap, scrolling where text is long, and a title bar you can drag to move the whole menu.
(function(){'use strict';
const K=globalThis.PACK2;
if(!K||!K.S||typeof invUI!=='function'||typeof txt!=='function'||typeof button!=='function'||typeof btn!=='function'||typeof STATUS==='undefined'||typeof itemIcon!=='function')return;
const S=K.S;
const TABN=['DETAILS','STATS','EFFECTS','SATCHEL'],TABS=['INFO','STAT','FX','BAG'],FIL=['ALL','WPN','ABL','ARM','RNG','ETC'],FS=[null,'weapon','ability','armor','ring','etc'],SLN=['WEAPON','ABILITY','ARMOR','RING'];
const V={tab:0,sc:[0,0,0,0],drag:null,content:null,title:null,bagSeen:null};
save.set=save.set||{};const OFF=save.set.invoff=save.set.invoff||{x:0,y:0};
const inside=(p,r)=>!!r&&p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h;
const get=r=>!r?null:r.kind==='eq'?P.eq[r.slot]:P.inv[r.index];
const same=(a,b)=>!!a&&!!b&&a.kind===b.kind&&(a.kind==='eq'?a.slot===b.slot:a.index===b.index);
const isEgg=it=>!!it&&it.egg!==undefined,cat=it=>isEgg(it)||!it.slot||!SLOT.includes(it.slot)?'etc':it.slot,match=it=>!FS[S.f]||cat(it)===FS[S.f];
const nav=()=>globalThis.MENUX&&MENUX.NAV;
function geo(){const w=Math.min(W-8,660),h=Math.min(H-8,440),mx=Math.max(0,(W-w)/2),my=Math.max(0,(H-h)/2);OFF.x=Math.max(-mx,Math.min(mx,+OFF.x||0));OFF.y=Math.max(-my,Math.min(my,+OFF.y||0));return{x:Math.round((W-w)/2+OFF.x),y:Math.round((H-h)/2+OFF.y),w,h}}
function mw(s,sz){ctx.font='bold '+sz+'px monospace';return ctx.measureText(s).width}
function fit(s,maxw,sz){s=String(s);if(mw(s,sz)<=maxw)return s;while(s.length>1&&mw(s+'...',sz)>maxw)s=s.slice(0,-1);return s+'...'}
function wrap(s,maxw,sz){const out=[];let cur='';for(const w of String(s).split(' ')){const t=cur?cur+' '+w:w;if(!cur||mw(t,sz)<=maxw)cur=t;else{out.push(cur);cur=w}}if(cur)out.push(cur);return out}
function flask(g,x,y,k){const c=k==='hp'?['#e83a3a','#ff9a9a']:['#3a7aff','#9ac8ff'];x=Math.round(x);y=Math.round(y);g.fillStyle='#000';g.fillRect(x-4,y-7,8,12);g.fillStyle='#cfd8e8';g.fillRect(x-1,y-7,2,2);g.fillStyle=c[0];g.fillRect(x-3,y-3,6,7);g.fillStyle=c[1];g.fillRect(x-2,y-2,2,2);g.fillStyle='#fff';g.fillRect(x-2,y-1,1,1)}
function typeName(it){return it.wt?(WN[it.wt]||it.wt):it.at?(AN[it.at]||it.at):it.ak?(BN[it.ak]||it.ak):it.slot==='ring'?'Ring':''}
function better(it){if(!it||!it.slot||isEgg(it)||!SLOT.includes(it.slot))return false;const cur=P.eq[it.slot];try{if(typeof canUse==='function'&&!canUse(it))return false}catch(e){}return !cur||it.tier>cur.tier}
function pick(ref){const it=get(ref);if(!it){S.sel=null;return}if(same(S.sel,ref)&&ref.kind==='inv'){K.equipSel();return}S.sel={...ref,it}}
function focusCell(){const n=nav();if(!n||!n.on||!n.init)return null;for(const c of S.cells)if(n.fx>=c.x&&n.fx<=c.x+c.w&&n.fy>=c.y&&n.fy<=c.y+c.h)return c;return null}
function hoverCell(){if(typeof mouse==='undefined'||(nav()&&nav().on))return null;for(const c of S.cells)if(mouse.x>=c.x&&mouse.x<=c.x+c.w&&mouse.y>=c.y&&mouse.y<=c.y+c.h)return c;return null}
function lockMark(x,y){ctx.fillStyle='#ffd23a';ctx.fillRect(x,y+3,7,5);ctx.fillStyle='#000';ctx.fillRect(x+3,y+5,1,2);ctx.strokeStyle='#ffd23a';ctx.lineWidth=1;ctx.strokeRect(x+1.5,y+.5,4,3)}
function drawCell(x,y,w,h,it,ref,label,dim){
 ctx.fillStyle='#1c1628';ctx.fillRect(x,y,w,h);ctx.strokeStyle=it?(TC[it.tier]||'#888'):'#3a3248';ctx.strokeRect(x+.5,y+.5,w-1,h-1);
 if(it){ctx.save();ctx.globalAlpha=dim?.28:1;ctx.imageSmoothingEnabled=false;const ico=Math.max(14,Math.min(w,h)-12);try{ctx.drawImage(itemIcon(it),Math.round(x+(w-ico)/2),Math.round(y+(h-ico)/2-1),ico,ico)}catch(e){}ctx.restore();
  txt('T'+(it.tier||0),x+w-3,y+h-3,Math.max(7,Math.min(9,h/4)),TC[it.tier]||'#ddd','right');if(it.lk)lockMark(x+2,y+2);
  if(ref.kind==='inv'&&better(it)){ctx.fillStyle='#7dff9a';ctx.beginPath();ctx.moveTo(x+w-3,y+8);ctx.lineTo(x+w-9,y+8);ctx.lineTo(x+w-6,y+3);ctx.closePath();ctx.fill()}}
 else if(label)txt(label,x+w/2,y+h/2+3,Math.max(8,Math.min(10,h/3)),'#556','center');
 if(same(S.sel,ref)){ctx.strokeStyle='#ffe066';ctx.lineWidth=2;ctx.strokeRect(x+1,y+1,w-2,h-2);ctx.lineWidth=1}
 btn(x,y,w,h,()=>pick(ref));S.cells.push({x,y,w,h,ref,it})}
// ---------- content
function detailLines(maxw,r){const L=[],it=r&&get(r);
 const T=(s,sz,col,ind)=>{for(const ln of wrap(s,maxw-(ind||0),sz))L.push({s:ln,sz,col,ind:ind||0,h:sz+4})},G=n=>L.push({h:n});
 if(!it){T('Select an item to inspect it.',10,'#ccc');G(4);T('Tap or click an item to select it. Click a selected pack item again to equip it. Drag items onto another slot to move them, or off the panel to drop them.',9,'#889');G(4);T('Locked items cannot be dropped or sold.',9,'#889');G(4);T('Drag the title bar to move this menu.',9,'#889');return L}
 T(itemName(it),12,TC[it.tier]||'#fff');T('Tier '+it.tier+' '+(isEgg(it)?'egg':it.slot)+(typeName(it)?' ('+typeName(it)+')':'')+(it.lk?'  LOCKED':''),9,'#aaa');G(2);
 if(typeof itemStat==='function'&&itemStat(it))T(itemStat(it),10,'#9f9');
 if(it.bon&&typeof bonStr==='function')T(bonStr(it),10,'#6f6');
 if(it.slot&&it.slot!=='ring'&&!isEgg(it)){const u=typeof usersOf==='function'?usersOf(it):'';T('For: '+(u||'any'),9,canUse(it)?'#8cf':'#f66');if(!canUse(it))T('Your '+P.c.role+' cannot use this.',9,'#f66')}
 G(3);
 if(it.rt&&STATUS.RING[it.rt]){T('Ring: '+STATUS.RING[it.rt][0],10,'#fc6');T(STATUS.RING[it.rt][1],9,'#cba',8)}
 if(it.perk&&STATUS.PERKS[it.slot]&&STATUS.PERKS[it.slot][it.perk]){const p=STATUS.PERKS[it.slot][it.perk];T('Perk: '+p[0],10,'#fc6');T(p[1],9,'#cba',8)}
 if(globalThis.LOOT&&LOOT.lines){for(const l of LOOT.lines(it)||[])T(l[0],9,l[1]||'#ccc')}
 const cur=r.kind==='inv'&&it.slot&&P.eq[it.slot];G(3);
 if(cur&&!isEgg(it)){T('Equipped: '+itemName(cur)+' (T'+cur.tier+')',9,'#889');T(itemStat(cur),9,'#7a7',8);const d=(it.tier||0)-(cur.tier||0);T(d>0?'Tier +'+d+' better':d<0?'Tier '+d+' lower':'Same tier',9,d>0?'#7dff9a':d<0?'#f88':'#cc9')}
 return L}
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
function sellRef(r){const it=get(r);if(!it||r.kind!=='inv'||mode!=='nexus')return;if(it.lk){note('Unlock the item first');return}let old,had=false;try{old=sellMode;had=true}catch(e){}try{if(had)sellMode=true}catch(e){}try{invTap(r.index)}finally{try{if(had)sellMode=old}catch(e){}}S.sel=null}
function actionButtons(x,y,w,r){const it=get(r);if(!it)return;const bh=20,gap=4,bw=Math.floor((w-gap)/2);let bx=x,by=y;
 const B=(lab,fn,c,on)=>{ctx.save();ctx.globalAlpha=on===false?.4:1;button(bx,by,bw,bh,lab,()=>{if(on!==false)fn()},c);ctx.restore()};
 const ref={kind:r.kind,index:r.index,slot:r.slot};
 if(r.kind==='inv'){B(isEgg(it)?'USE':'EQUIP',()=>{S.sel={...ref,it};K.equipSel()},'#2a6a3a');bx+=bw+gap;B(it.lk?'UNLOCK':'LOCK',()=>K.lockRef(ref),it.lk?'#6a4a1a':'#3a2a52');bx=x;by+=bh+gap;B('DROP',()=>K.dropRef(ref),'#6a2a3a',!it.lk);bx+=bw+gap;B(mode==='nexus'?'SELL':'-',()=>sellRef(ref),'#7a5a1a',mode==='nexus'&&!it.lk)}
 else{B('UNEQUIP',()=>{unequip(ref.slot);S.sel=null},'#2a4a7a');bx+=bw+gap;B(it.lk?'UNLOCK':'LOCK',()=>K.lockRef(ref),it.lk?'#6a4a1a':'#3a2a52');bx=x;by+=bh+gap;B('DROP',()=>K.dropRef(ref),'#6a2a3a',!it.lk)}}
function satchel(x,y,w,h,nb){const items=nb.items,free=P.inv.filter(q=>!q).length;
 txt(fit('SATCHEL  pack '+(P.inv.length-free)+'/'+P.inv.length,w-8,9),x+4,y+10,9,free?'#fd3':'#f88');
 const rh=Math.max(22,Math.min(32,Math.floor((h-48)/Math.max(1,items.length))));
 ctx.save();ctx.beginPath();ctx.rect(x,y+14,w,h-14-26);ctx.clip();
 items.forEach((it,i)=>{const ry=y+16+i*rh,bt=better(it),col=TC[it.tier]||'#fff';ctx.fillStyle=bt?'#1d2c22':'#1c1628';ctx.fillRect(x+2,ry,w-4,rh-2);ctx.strokeStyle=col;ctx.strokeRect(x+2.5,ry+.5,w-5,rh-3);
  ctx.save();ctx.imageSmoothingEnabled=false;try{ctx.drawImage(itemIcon(it),x+5,ry+Math.round((rh-2-18)/2),18,18)}catch(e){}ctx.restore();
  txt('T'+(it.tier||0)+' '+fit(itemName(it),w-84,8),x+26,ry+10,8,col);if(bt)txt('BETTER',x+w-6,ry+10,7,'#7dff9a','right');
  if(rh>=26)txt(fit(itemStat(it),w-36,7),x+26,ry+20,7,bt?'#8f8':'#999');
  btn(x+2,ry,w-4,rh-2,()=>{if(dr.includes(nb))takeItem(nb,i)})});
 ctx.restore();button(x+2,y+h-22,w-4,20,'TAKE ALL',()=>K.takeAll(nb),'#2a6a3a')}
// ---------- main panel
invUI=function(){if(!P)return;
 const g=geo(),x=g.x,y=g.y,w=g.w,h=g.h,pad=10,gp=4;pan={x,y,w,h};S.panel={x,y,w,h};S.cells.length=0;
 const sb=S.bag&&Array.isArray(dr)&&dr.includes(S.bag)&&S.bag.items&&S.bag.items.length?S.bag:null;if(!sb)S.bag=null;
 if(sb!==V.bagSeen){if(sb)V.tab=3;else if(V.tab===3)V.tab=0;V.bagSeen=sb}
 if(S.sel){const s=S.sel,it=get(s);if(it!==s.it){if(s.kind==='inv'&&s.it){const i=P.inv.indexOf(s.it);S.sel=i>=0?{kind:'inv',index:i,it:s.it}:null}else S.sel=null}}
 ctx.save();ctx.fillStyle='rgba(10,8,18,.97)';ctx.fillRect(x,y,w,h);ctx.strokeStyle='#a6f';ctx.lineWidth=1;ctx.strokeRect(x+.5,y+.5,w-1,h-1);ctx.fillStyle='#1c1530';ctx.fillRect(x+1,y+1,w-2,29);ctx.fillStyle='#a6f';ctx.fillRect(x+1,y+30,w-2,1);ctx.restore();
 txt('INVENTORY',x+10,y+21,14,'#fd3');
 V.title={x:x,y:y,w:w-94,h:30};
 const padOn=nav()&&nav().on,cur='Fame '+save.fame+'   GOLD '+(save.pg||0),tx=x+10+mw('INVENTORY',14)+12,room=w-96-(tx-x);
 const hint=padOn?'A select  X drop  Y lock  LB sort  RB filter  LT/RT tab':'drag to move';
 const curW=mw(cur,10),showCur=curW+16<room,curTxt=showCur?cur:'Fame '+save.fame,cw2=mw(curTxt,10);
 const hroom=room-cw2-14;if(hroom>30)txt(fit(hint,hroom,8),tx,y+20,8,'#6a6080');
 txt(curTxt,x+w-96,y+20,10,'#fc6','right');
 button(x+w-90,y+6,52,18,'CENTER',()=>{OFF.x=0;OFF.y=0;try{store()}catch(e){}},'#3a2a52');button(x+w-32,y+4,26,22,'X',()=>{ui=null},'#6a2a3a');
 // left column
 const leftW=Math.max(176,Math.min(248,Math.round(w*.40))),lx=x+pad,cw=Math.floor((leftW-3*gp)/4),ey=y+46;
 txt('EQUIPPED',lx,y+42,9,'#889');
 SLOT.forEach((s,i)=>drawCell(lx+i*(cw+gp),ey,cw,cw,P.eq[s],{kind:'eq',slot:s},SLN[i],false));
 const ry=ey+cw+6,used=P.inv.filter(Boolean).length,slots=P.inv.length;
 const pk='Pack '+used+'/'+slots;txt(pk,lx+leftW,y+42,9,used>=slots?'#f88':'#889','right');
 button(lx,ry,44,15,'SORT',()=>K.sortPack(),'#3a2a52');
 const fw=Math.floor((leftW-48)/6);
 if(fw>=27){FIL.forEach((f,i)=>button(lx+48+i*fw,ry,fw-2,15,f,()=>{S.f=i},S.f===i?'#2a7a4a':'#3a2a52'))}
 else button(lx+48,ry,leftW-48,15,'FILTER: '+FIL[S.f],()=>{S.f=(S.f+1)%FIL.length},S.f?'#2a7a4a':'#3a2a52');
 const gt=ry+19,avail=y+h-pad-gt,n=slots;let cols=4,rows,chh;for(;;){rows=Math.ceil(n/cols);chh=Math.floor((avail-(rows-1)*gp)/rows);if(chh>=34||cols>=6)break;cols++}
 const gw=Math.floor((leftW-(cols-1)*gp)/cols);chh=Math.max(24,Math.min(chh,gw+6));
 P.inv.forEach((it,i)=>drawCell(lx+(i%cols)*(gw+gp),gt+Math.floor(i/cols)*(chh+gp),gw,chh,it,{kind:'inv',index:i},'',!!it&&!match(it)));
 // right column
 const rx=lx+leftW+14,rw=x+w-pad-rx,ty=y+38,nt=sb?4:3,tw=Math.floor((rw-(nt-1)*gp)/nt);
 const tl=rw>=(sb?250:200)?TABN:TABS,tabIds=sb?[0,1,2,3]:[0,1,2];if(!tabIds.includes(V.tab))V.tab=0;
 tabIds.forEach((id,i)=>{const nEff=id===2&&STATUS.list.length?(rw>=240?' ('+STATUS.list.length+')':' '+STATUS.list.length):'';button(rx+i*(tw+gp),ty,tw,18,tl[id]+nEff,()=>{V.tab=id},V.tab===id?'#6a3aa0':'#3a2a52')});
 const tray=!!globalThis.POTSLOTS,trayH=tray?58:0,trayY=y+h-pad-trayH,cy=ty+22,bh=(tray?trayY-6:y+h-pad)-cy,bx=rx,bw=rw;
 ctx.save();ctx.fillStyle='#120e1c';ctx.fillRect(bx,cy,bw,bh);ctx.strokeStyle='#443a58';ctx.strokeRect(bx+.5,cy+.5,bw-1,bh-1);ctx.restore();
 const inW=bw-8-16;let max=0;V.content={x:bx,y:cy,w:bw,h:bh};
 if(V.tab===3&&sb){satchel(bx+2,cy+2,bw-4,bh-4,sb)}
 else{let vh=bh-8,r=null;
  if(V.tab===0){const fc=focusCell()||hoverCell();r=fc?{kind:fc.ref.kind,index:fc.ref.index,slot:fc.ref.slot,it:fc.it}:S.sel;if(r&&!get(r))r=null;
   if(r&&vh>130)vh-=52}
  const L=V.tab===0?detailLines(inW,r):V.tab===1?statLines(inW):effectLines(inW);
  max=drawLines(L,bx+4,cy+4,bw-8-16,vh,V.tab);
  if(V.tab===0&&r&&bh-8>130)actionButtons(bx+4,cy+bh-4-48,bw-8,r);
  if(max>0){const gx=bx+bw-16;button(gx,cy+3,13,13,'^',()=>{V.sc[V.tab]=Math.max(0,V.sc[V.tab]-36)},'#3a2a52');button(gx,cy+4+vh-16,13,13,'v',()=>{V.sc[V.tab]=Math.min(max,V.sc[V.tab]+36)},'#3a2a52');
   const th=cy+20,tb=cy+4+vh-22,len=tb-th,tl2=Math.max(12,len*vh/(vh+max)),tt=th+(len-tl2)*(V.sc[V.tab]/max);ctx.fillStyle='#241c34';ctx.fillRect(gx+4,th,5,len);ctx.fillStyle='#8a6ac0';ctx.fillRect(gx+4,tt,5,tl2)}}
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
 cv.addEventListener('pointerdown',e=>{if(e.isPrimary===false||e.button>0||scene!=='play'||ui!=='inv'||!V.title)return;const r=cv.getBoundingClientRect(),p={x:(e.pageX-scrollX-r.left)*cv.width/r.width,y:(e.pageY-scrollY-r.top)*cv.height/r.height};if(inside(p,V.title)){V.drag={id:e.pointerId,px:p.x,py:p.y,ox:OFF.x,oy:OFF.y};try{cv.setPointerCapture(e.pointerId)}catch(x){}stop(e)}},true);
 addEventListener('pointermove',e=>{const d=V.drag;if(!d||d.id!==e.pointerId)return;const r=cv.getBoundingClientRect(),p={x:(e.pageX-scrollX-r.left)*cv.width/r.width,y:(e.pageY-scrollY-r.top)*cv.height/r.height};OFF.x=d.ox+(p.x-d.px);OFF.y=d.oy+(p.y-d.py);stop(e)},{capture:true,passive:false});
 const end=e=>{const d=V.drag;if(!d||d.id!==e.pointerId)return;V.drag=null;try{store()}catch(x){}stop(e)};
 addEventListener('pointerup',end,true);addEventListener('pointercancel',end,true);
 for(const name of['mousedown','mouseup','click','touchstart','touchmove','touchend','touchcancel'])addEventListener(name,e=>{if(e.target===cv&&V.drag)stop(e)},{capture:true,passive:false});
}
addEventListener('wheel',e=>{if(scene!=='play'||ui!=='inv'||!V.content)return;const r=cv.getBoundingClientRect(),p={x:(e.pageX-scrollX-r.left)*cv.width/r.width,y:(e.pageY-scrollY-r.top)*cv.height/r.height};if(inside(p,V.content)){V.sc[V.tab]+=Math.sign(e.deltaY)*30;stop(e)}},{capture:true,passive:false});
function nextTab(d){const ids=(S.bag&&V.bagSeen)?[0,1,2,3]:[0,1,2];let i=ids.indexOf(V.tab);if(i<0)i=0;V.tab=ids[(i+d+ids.length)%ids.length]}
function scrollBy(px){V.sc[V.tab]=Math.max(0,V.sc[V.tab]+px)}
globalThis.INVLAYOUT={V,OFF,geo,wrap,fit,detailLines,statLines,effectLines,nextTab,scrollBy};
})();
