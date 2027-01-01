// nexusplus.js (1.0.74): a reorganised Pantheon (Nexus) with new places to shop and do things.
// - Vendors are regrouped by use: adventure prep beside the portal, supplies on the west, collection and style on the east, banking near the south gate.
// - New: Enchanter (re-roll gear bonuses), Loremaster (Bestiary), Hall of Legends (your fallen heroes), Fisher (a timing mini-game at the Harbor).
// Everything here is game-side only and every piece is isolated: if one part fails the rest keep working.
(function(){'use strict';
if(typeof enterNexus!=='function'||typeof NP==='undefined'||typeof NXD==='undefined'||typeof NXL==='undefined'||typeof NX==='undefined'||typeof shopUI!=='function'||typeof panel!=='function')return;
const wx=t=>t*16+8;
// ---------- 1. vendor layout (tile coordinates in the 96x96 Pantheon)
const PLAN=[[/bazaar/i,37,56],[/dye/i,59,39],[/nectar/i,37,39],[/forge/i,37,43],[/pet ?keep/i,59,43],[/scribe/i,59,52],[/satch/i,37,52],[/oracle/i,53,36],[/treasur/i,43,58],[/hall ?warden/i,59,56],[/board ?keep/i,43,36],[/relic|reliq/i,53,58]];
const REC=new Map();
const setBlk=(tx,ty,v)=>{for(let k=-1;k<=1;k++){const x=tx+k;if(x<0||ty<0||x>=NX.GW||ty>=NX.GW)continue;NX.blk[ty*NX.GW+x]=v}};
const clearObs=(tx,ty)=>{for(let dy=-2;dy<=1;dy++)for(let dx=-2;dx<=2;dx++){const x=tx+dx,y=ty+dy;if(x<0||y<0||x>=NX.GW||y>=NX.GW)continue;if(NX.obs)NX.obs[y*NX.GW+x]=0}};
function place(n,tx,ty){const ox=n.x,oy=n.y,key=n.n;let r=REC.get(key);
 if(!r){r={tx,ty};const otx=Math.round((ox-8)/TS),oty=Math.round((oy-6)/TS);
  r.st=NXD.find(d=>d.dc==='stall'&&!d._mv&&Math.abs(d.x-ox)<4&&d.y-oy>2&&d.y-oy<24);
  r.lt=NXL.find(l=>!l._mv&&Math.abs(l.x-ox)<4&&Math.abs(l.y-(oy-6))<10);
  clearObs(tx,ty);
  if(r.st){setBlk(otx,oty,0);r.st.x=wx(tx);r.st.y=wx(ty)+8;r.st._mv=1;setBlk(tx,ty,1)}
  if(r.lt){r.lt.x=wx(tx);r.lt.y=wx(ty)-8;r.lt._mv=1}
  REC.set(key,r)}
 n.x=tx*TS+8;n.y=ty*TS+6}
function relayout(){for(const n of NP){if(!n||!n.n)continue;const p=PLAN.find(q=>q[0].test(n.n));if(p)place(n,p[1],p[2])}}
// ---------- 2. new stalls and vendors
const NEW=[
 {id:'npc_ench',n:'Enchanter',tx:41,ty:44,ui:'enchant',art:'npc_mirror',col:['#d8d0f0','#2a6a8a','#7affd0'],st:['#2a6a8a',5],lt:'120,255,220'},
 {id:'npc_lore',n:'Loremaster',tx:45,ty:15,ui:'lore',art:'npc_bazaar',col:['#e8d8b8','#5a3a1a','#ffd27a'],st:['#6a4a2a',4],lt:'255,210,140'},
 {id:'npc_hall',n:'Hall of Legends',tx:51,ty:15,ui:'hall',art:'npc_treasury',col:['#e8c898','#7a1a1a','#ffd23a'],st:['#7a2a2a',6],lt:'255,170,120'},
 {id:'npc_fish',n:'Fisher',tx:52,ty:82,ui:'fish',art:'npc_treasury',col:['#e8c898','#1a4a8a','#9ad8ff'],st:['#1a4a8a',5],lt:'140,200,255'}];
let built=false;
function build(){if(built)return;built=true;for(const v of NEW){try{if(ART[v.art]){ART[v.id]=ART[v.art];COL[v.id]=v.col}
 clearObs(v.tx,v.ty);setBlk(v.tx,v.ty,1);NXD.push({dc:'stall',x:wx(v.tx),y:wx(v.ty)+8,c:v.st[0],k:v.st[1]});NXL.push({x:wx(v.tx),y:wx(v.ty)-8,r:70,c:v.lt})}catch(e){}}}
const en0=enterNexus;
enterNexus=function(){en0.apply(this,arguments);try{build();relayout();for(const v of NEW)NP.push({id:v.id,n:v.n,x:v.tx*TS+8,y:v.ty*TS+6,ui:v.ui})}catch(e){try{globalThis.SAFE&&SAFE.rec('nexusplus layout',e)}catch(x){}}};
// ---------- 3. Enchanter
let ES=null,EU=null;
const okItem=it=>!!it&&it.tier>=2&&!it.uq&&!it.set&&!it.ub&&!it.egg&&typeof rollBon==='function';
const ecost=it=>it.tier*it.tier*25;
function mine(){const a=[];for(const s of SLOT){const it=P.eq[s];if(okItem(it))a.push({it,w:'Worn'})}P.inv.forEach(it=>{if(okItem(it))a.push({it,w:'Pack'})});return a}
function enchantUI(){const p=panel('ENCHANTER'),list=mine();
 txt('Re-roll the bonus on a piece of gear for Fame. You can undo the last roll once, free.',p.x+12,p.y+44,9,'#cfe');
 if(!list.length){txt('You have no gear with a bonus to re-roll.',p.x+12,p.y+80,11,'#fc6');return}
 if(ES&&!list.some(o=>o.it===ES))ES=null;
 list.slice(0,30).forEach((o,i)=>{const x=p.x+10+(i%5)*56,y=p.y+56+((i/5)|0)*46;cell(x,y,52,42,o.it,()=>{ES=o.it;EU=null});if(ES===o.it){ctx.strokeStyle='#fd3';ctx.lineWidth=3;ctx.strokeRect(x,y,52,42);ctx.lineWidth=1}});
 const rx=p.x+300,rw=p.w-310;ctx.fillStyle='#120d1c';ctx.fillRect(rx,p.y+56,rw,p.h-100);ctx.strokeStyle='#4a3a6a';ctx.strokeRect(rx+.5,p.y+56.5,rw-1,p.h-101);
 if(!ES){txt('Tap a piece of gear',rx+rw/2,p.y+110,11,'#99a','center');return}
 const it=ES,c=ecost(it),ok=save.fame>=c;
 txt(itemName(it).slice(0,26),rx+8,p.y+76,11,TC[it.tier]||'#fff');txt('Tier '+it.tier,rx+8,p.y+92,9,'#aab');
 txt('Bonus now',rx+8,p.y+116,9,'#889');txt(it.bon?bonStr(it).slice(0,30):'none',rx+8,p.y+130,11,'#6f6');
 if(EU){txt('Before',rx+8,p.y+152,9,'#889');txt(EU.bon?bonStr(Object.assign({},it,{bon:EU.bon})).slice(0,30):'none',rx+8,p.y+166,10,'#ccd')}
 button(rx+8,p.y+p.h-92,rw-16,26,'RE-ROLL  '+c+'g',()=>{if(save.fame<c){note('Not enough Fame');return}const nb=rollBon(it.tier);if(!nb){note('Nothing to roll');return}EU={bon:it.bon?Object.assign({},it.bon):null};it.bon=nb;save.fame-=c;try{applyBonus()}catch(e){}store();note('New bonus: '+bonStr(it))},ok?'#6a3aa0':'#3a2a52');
 button(rx+8,p.y+p.h-60,rw-16,22,'UNDO LAST ROLL',()=>{if(!EU)return;it.bon=EU.bon;EU=null;try{applyBonus()}catch(e){}store();note('Bonus restored')},EU?'#2a4a7a':'#2a2a3a')}
// ---------- 4. Bestiary (kills per monster type)
save.lore=save.lore&&typeof save.lore==='object'?save.lore:{};
let LAST=null,prevK=null,counted=0,LP=0;
const pretty=id=>String(id).replace(/^npc_/,'').replace(/_/g,' ').replace(/([a-z])([A-Z])/g,'$1 $2').replace(/^./,c=>c.toUpperCase());
const nameOf=d=>d.n||d.name||pretty(d.id);
function addKill(id,n){if(!id||/^[HTE]:/.test(id))return;const l=save.lore,o=l[id]||0,v=o+(n||1);l[id]=v;for(const [th,fame,tag] of [[25,15,'Studied'],[100,60,'Mastered']])if(o<th&&v>=th){save.fame+=fame;note(nameOf(EN.find(d=>d.id===id)||{id})+' '+tag+'!  +'+fame+'g')}}
if(typeof hurt==='function'){const h0=hurt;hurt=function(e,d){const was=e&&e.dead;if(e&&e.id&&!e.pet&&!e.ally)LAST=e.id;const r=h0.apply(this,arguments);try{if(e&&!was&&e.dead&&!e.pet&&!e.ally){addKill(e.id);counted++}}catch(x){}return r}}
if(typeof upd==='function'){const u0=upd;upd=function(dt){u0.apply(this,arguments);try{if(P&&typeof P.k==='number'){if(prevK!==null&&P.k>prevK&&counted<P.k-prevK&&LAST)addKill(LAST,P.k-prevK-counted);counted=0;prevK=P.k}}catch(e){}}}
function loreUI(){const p=panel('LOREMASTER\'S BESTIARY'),defs=(typeof EN!=='undefined'?EN:[]).filter(d=>d&&d.id&&!/^[HTE]:/.test(d.id)),per=12,pages=Math.max(1,Math.ceil(defs.length/per));LP=Math.min(LP,pages-1);
 const seen=defs.filter(d=>save.lore[d.id]>0).length;txt('Discovered '+seen+' / '+defs.length+'   -   25 kills: Studied (+15g),  100 kills: Mastered (+60g)',p.x+12,p.y+44,9,'#ffd27a');
 defs.slice(LP*per,LP*per+per).forEach((d,i)=>{const x=p.x+10+(i%2)*((p.w-28)/2+8),y=p.y+56+((i/2)|0)*34,w=(p.w-28)/2,k=save.lore[d.id]||0;
  ctx.fillStyle=k>=100?'#3a2a12':k>=25?'#1c2a3a':'#1a1424';ctx.fillRect(x,y,w,30);ctx.strokeStyle=k>=100?'#fd3':k>=25?'#6af':'#443';ctx.strokeRect(x+.5,y+.5,w-1,29);
  if(k>0){try{ctx.imageSmoothingEnabled=false;spr(d.id,x+16,y+24,1.6,0,0)}catch(e){}txt(nameOf(d).slice(0,20),x+34,y+13,10,'#fff');txt(k+' kills'+(k>=100?'  MASTERED':k>=25?'  STUDIED':''),x+34,y+25,8,k>=100?'#fd3':'#8cf');
   if(k>=25)txt('HP '+Math.round(d.hp||0)+'  DMG '+Math.round(d.dmg||0),x+w-6,y+13,8,'#9ec','right')}
  else{txt('???',x+34,y+18,11,'#667')}});
 button(p.x+10,p.y+p.h-32,60,22,'< PREV',()=>{LP=Math.max(0,LP-1)},'#3a2a52');button(p.x+78,p.y+p.h-32,60,22,'NEXT >',()=>{LP=Math.min(pages-1,LP+1)},'#3a2a52');txt('Page '+(LP+1)+' / '+pages,p.x+p.w/2,p.y+p.h-16,10,'#aab','center')}
// ---------- 5. Hall of Legends (fallen heroes)
save.hall=Array.isArray(save.hall)?save.hall:[];
if(typeof die==='function'){const d0=die;die=function(){try{if(P&&P.c&&P.L){save.hall.push({h:P.c.id,L:P.L|0,k:P.k|0,b:P.boss|0,at:Date.now()});save.hall.sort((a,b)=>b.L*1e5+b.k-(a.L*1e5+a.k));save.hall.length=Math.min(save.hall.length,10);try{store()}catch(e){}}}catch(e){}return d0.apply(this,arguments)}}
const ago=t=>{const m=Math.max(0,Math.round((Date.now()-t)/60000));return m<60?m+' min ago':m<1440?Math.round(m/60)+' h ago':Math.round(m/1440)+' d ago'};
function hallUI(){const p=panel('HALL OF LEGENDS');let y=p.y+46;txt('LIVING HEROES',p.x+12,y,10,'#8cf');y+=6;
 for(let i=0;i<3;i++){const s=save.slots&&save.slots[i];y+=18;if(s){txt((i+1)+'.  '+(typeof CN==='function'?CN(s.hero):s.hero),p.x+16,y,11,'#fff');txt('Lv '+s.L+'    '+(s.k||0)+' kills    '+(s.boss||0)+' bosses',p.x+200,y,10,'#cde')}else txt((i+1)+'.  Empty slot',p.x+16,y,10,'#667')}
 y+=26;txt('FALLEN LEGENDS  (your ten best)',p.x+12,y,10,'#ffd27a');
 if(!save.hall.length){txt('No hero has fallen yet.',p.x+16,y+22,10,'#99a')}
 save.hall.slice(0,8).forEach((h,i)=>{const yy=y+20+i*17;txt((i+1)+'.',p.x+16,yy,10,i<3?'#fd3':'#aab');txt(typeof CN==='function'?CN(h.h):h.h,p.x+36,yy,10,'#fff');txt('Lv '+h.L,p.x+190,yy,10,'#cde');txt(h.k+' kills',p.x+250,yy,10,'#cde');txt(ago(h.at),p.x+p.w-14,yy,9,'#889','right')})}
// ---------- 6. Fishing (timing mini-game)
const F={st:0,t:0,zone:.5,pos:0,msg:'Cast your line and wait for a bite.'};
function fishCap(){const d=new Date().toDateString();save.fish=save.fish&&save.fish.d===d?save.fish:{d,n:0};return save.fish}
function reward(){const r=Math.random();
 if(r<.6){const g=3+(Math.random()*10|0);save.fame+=g;return 'A fat fish! +'+g+'g'}
 if(r<.82&&P.pots<8){P.pots++;return 'Pulled up a Health Potion in a bottle!'}
 if(r<.92){if(globalThis.POTSLOTS&&POTSLOTS.mpn()<POTSLOTS.MAXP){POTSLOTS.setMp(POTSLOTS.mpn()+1);return 'Pulled up a Spirit Potion in a bottle!'}const g=6;save.fame+=g;return 'A shiny shell! +'+g+'g'}
 const g=30;save.fame+=g;return 'A golden carp! +'+g+'g'}
function fishUI(){const p=panel('FISHING DOCK'),c=fishCap(),now=Date.now(),left=40-c.n;
 txt('Catches today: '+c.n+' / 40',p.x+12,p.y+44,9,'#9cf');
 const bx=p.x+30,by=p.y+120,bw=p.w-60,bh=26;ctx.fillStyle='#10202e';ctx.fillRect(bx,by,bw,bh);ctx.strokeStyle='#4a7a9a';ctx.strokeRect(bx+.5,by+.5,bw-1,bh-1);
 if(F.st===2){F.pos=(Math.sin((now-F.t)/260)+1)/2;ctx.fillStyle='rgba(80,220,120,.6)';ctx.fillRect(bx+F.zone*bw-bw*.08,by+2,bw*.16,bh-4);ctx.fillStyle='#fff';ctx.fillRect(bx+F.pos*bw-2,by-4,4,bh+8);if(now-F.t>6000){F.st=0;F.msg='It got away...'}}
 if(F.st===1){txt('...',p.x+p.w/2,by+18,14,'#9cf','center');if(now>F.t){F.st=2;F.t=now;F.zone=.2+Math.random()*.6;F.msg='A BITE! Tap REEL when the marker is in the green.'}}
 txt(F.msg,p.x+p.w/2,p.y+90,11,F.st===2?'#fd3':'#cde','center');
 if(F.st===0)button(p.x+p.w/2-70,p.y+180,140,30,left>0?'CAST LINE':'COME BACK TOMORROW',()=>{if(left<=0)return;F.st=1;F.t=Date.now()+1200+Math.random()*2800;F.msg='Waiting for a bite...'},left>0?'#2a6a9a':'#3a2a52');
 if(F.st===2)button(p.x+p.w/2-70,p.y+180,140,30,'REEL!',()=>{const d=Math.abs(F.pos-F.zone);F.st=0;c.n++;if(d<.08){F.msg=reward();store()}else{F.msg='Too '+(F.pos<F.zone?'early':'late')+'. It got away.'}},'#2a8a4a');
 txt('Rewards: Fame, and sometimes a potion. Limited to 40 catches a day.',p.x+12,p.y+p.h-12,8,'#889')}
// ---------- dispatch
const sh0=shopUI;
shopUI=function(){try{if(ui==='enchant')return enchantUI();if(ui==='lore')return loreUI();if(ui==='hall')return hallUI();if(ui==='fish')return fishUI()}catch(e){try{globalThis.SAFE&&SAFE.rec('nexusplus ui',e)}catch(x){}ui=null;return}return sh0.apply(this,arguments)};
globalThis.NEXUSPLUS={PLAN,NEW,REC,relayout,addKill};
})();
