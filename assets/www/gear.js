// gear.js v14: class-specific gear (weapon/armor/ability types), stat-bonus items, zone-based loot, item icons, RotMG-style inventory, level-up stat gains
const ARM={goblin:'leather',skeleton:'leather',kitsune:'leather',nightblade:'leather',huntress:'leather',shinobi:'leather',minotaur:'heavy',anubis:'heavy',dragonkin:'heavy',ronin:'heavy',kensei:'heavy',medusa:'robe',banshee:'robe',shaman:'robe',dryad:'robe',helwitch:'robe',skald:'robe',caller:'robe'};
const ABF={goblin:'cloak',kitsune:'cloak',nightblade:'cloak',shinobi:'cloak',skeleton:'quiver',huntress:'quiver',minotaur:'shield',anubis:'shield',dragonkin:'shield',ronin:'shield',kensei:'shield',medusa:'spell',banshee:'spell',helwitch:'spell',shaman:'tome',dryad:'tome',skald:'totem',caller:'totem'};
const ctypes=id=>[HWT[id]||'sword',ARM[id]||'leather',ABF[id]||'cloak'];
const WN={dagger:'Dagger',kris:'Kris',bow:'Bow',huntbow:'Longbow',sword:'Blade',axe:'Axe',katana:'Katana',katana2:'Tachi',star:'Shuriken',lute:'Lute',skull:'Skull Staff',staff:'Staff',orb:'Orb Staff',wand:'Wand',fan:'War Fan',rattle:'Rattle'},
 WP=['Rusty','Bone','Obsidian','Moonsteel','Dragonbone','Void','Sunforged','Godslayer'],AN={leather:'Leathers',heavy:'Plate',robe:'Robe'},AP=['Tattered','Worn','Sturdy','Fine','Master','Dragonscale','Aegis','Titan'],
 BN={cloak:'Cloak',quiver:'Quiver',shield:'Shield',spell:'Spellbook',tome:'Tome',totem:'Totem'},BP=['Novice','Initiate','Adept','Skilled','Expert','Master','Grand','Mythic'],BT={a:'ATT',d:'DEF',s:'SPD',x:'DEX',h:'VIT',w:'WIS',l:'HP',m:'MP'};
function rollBon(t){if(Math.random()>.12+.07*(t-2))return null;const n=1+(t>=5&&Math.random()<.3?1:0)+(t>=7&&Math.random()<.15?1:0),ks='adsxhwlm'.split(''),b={};
 for(let i=0;i<n;i++){const k=ks.splice(Math.random()*ks.length|0,1)[0],v=1+Math.floor(Math.random()*(1+t*.6));b[k]=k=='l'?v*6:k=='m'?v*5:v}return b}
function decorate(it,cid){const t=ctypes(cid),k=Math.max(0,Math.min(7,it.tier-1));
 if(it.slot=='weapon'){it.wt=t[0];it.nm=WP[k]+' '+(WN[t[0]]||'Blade')}else if(it.slot=='armor'){it.at=t[1];it.nm=AP[k]+' '+AN[t[1]]}else if(it.slot=='ability'){it.ak=t[2];it.nm=BP[k]+' '+BN[t[2]]}
 if(it.tier>=2&&it.bon===undefined)it.bon=rollBon(it.tier);return it}
const bonStr=it=>it&&it.bon?Object.keys(it.bon).map(k=>'+'+it.bon[k]+' '+BT[k]).join(' '):'';
function canUse(it){if(!it||it.slot=='ring')return true;const t=ctypes(P.c.id);if(it.slot=='weapon')return !it.wt||it.wt==t[0];if(it.slot=='armor')return !it.at||it.at==t[1];return !it.ak||it.ak==t[2]}
function usersOf(it){const f=it.slot=='weapon'?(c=>HWT[c.id]==it.wt):it.slot=='armor'?(c=>ARM[c.id]==it.at):(c=>ABF[c.id]==it.ak);return CL.filter(f).map(c=>c.role).join(' / ')}
function bonusOf(){const b={a:0,d:0,s:0,h:0,x:0,w:0,l:0,m:0};for(const s of SLOT){const it=P.eq[s];if(it&&it.bon)for(const k in it.bon)b[k]+=it.bon[k]}return b}
function applyBonus(){const c=P.c;if(!c.st0)c.st0=c.st.slice();const b=bonusOf(),idx={l:0,m:1,a:2,d:3,s:4,x:5,h:6,w:7};
 for(const k in idx){const f=.35+.45*(P.L-1)/19+.2*Math.min(1,P.b[k]/10),raw=k=='l'?b.l/.3:k=='m'?b.m/.4:b[k];c.st[idx[k]]=c.st0[idx[k]]+raw/f}}
let LCTX=null;const ZC=[1.6,2.6,4.1,5.6,6.9],ZLC=[.05,.07,.09,.11,.13];
mkBag=function(x,y,base,n){let b=base;if(LCTX&&mode=='realm')b=Math.max(1,Math.round(ZC[z5(LCTX.x,LCTX.y)]+(Math.random()-.5)*.5));
 const items=[];for(let i=0;i<n;i++){const it={slot:SLOT[Math.random()*4|0],tier:rollTier(b)};items.push(decorate(it,Math.random()<.82?P.c.id:CL[Math.random()*CL.length|0].id))}
 return{x,y,t:'bag',items,col:bagCol(items),l:60}};
const hu14=hurt;
hurt=function(e,d){const was=e.dead;if(!was&&!e.boss&&!e.qe&&mode=='realm'&&e.hp-d<=0)e.lc=Math.min(.6,ZLC[z5(e.x,e.y)]*(.65+Math.min(2.2,e.xp/45)));LCTX=(!was&&!e.boss)?e:null;hu14(e,d);LCTX=null};
const st14=start;
start=function(c){c.st0=c.st0||c.st.slice();c.st=c.st0.slice();st14(c);const t=ctypes(c.id);P.eq.weapon.wt=t[0];P.eq.armor.at=t[1];P.eq.armor.nm=AP[0]+' '+AN[t[1]];P.eq.ability.ak=t[2];applyBonus();P.hp=Math.min(P.hp,mhp())};
const nx14=enterNexus;
enterNexus=function(){nx14();if(P)stock.forEach(it=>decorate(it,P.c.id))};
invTap=function(i){const it=P.inv[i];if(!it)return;if(sellMode&&mode=='nexus'){save.gold+=it.tier*25;P.inv[i]=null;note('Sold for '+it.tier*25+'g');store();return}
 if(!canUse(it)){note('A '+P.c.role+' cannot use this');return}const cur=P.eq[it.slot];P.eq[it.slot]=it;P.inv[i]=cur||null;applyBonus();P.hp=Math.min(P.hp,mhp())};
const ti14=takeItem;
takeItem=function(nb,i){const it=nb.items[i];if(P.inv.indexOf(null)<0&&!canUse(it)){note('Inventory full');return}ti14(nb,i);applyBonus()};
const ue14=unequip;unequip=function(s){ue14(s);applyBonus()};
const gx14=gainXp;
gainXp=function(x){const L=P.L,f=()=>[mhp(),mmp(),eff(2,'a'),eff(3,'d'),eff(4,'s'),eff(5,'x'),eff(6,'h'),eff(7,'w')],a=f();gx14(x);if(P.L>L){applyBonus();const b=f(),nm=['HP','MP','ATT','DEF','SPD','DEX','VIT','WIS'];let s='';for(let i=0;i<8;i++){const d=Math.round(b[i])-Math.round(a[i]);if(d>0)s+=' '+nm[i]+'+'+d}note('LEVEL '+P.L+'!'+s)}};
const up14=upd;
upd=function(dt){if(P&&scene=='play')applyBonus();up14(dt)};
const TI=['#8a8a8a','#b8b8b8','#6fd06f','#5aa8ff','#b480ff','#ffa040','#40e8ff','#ffffff'];
function shd(h,f){const n=parseInt(h.slice(1),16);return'rgb('+Math.min(255,(n>>16)*f|0)+','+Math.min(255,(n>>8&255)*f|0)+','+Math.min(255,(n&255)*f|0)+')'}
const ICN={};
function itemIcon(it){const t=it.slot=='weapon'?(it.wt||'sword'):it.slot=='armor'?(it.at||'leather'):it.slot=='ability'?(it.ak||'cloak'):'ring',k=it.slot+t+it.tier;if(ICN[k])return ICN[k];const tc=TI[Math.max(0,Math.min(7,it.tier-1))];
 return ICN[k]=cv2(16,16,(g)=>{const R=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)},C=(x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
  if(it.slot=='weapon'){const loc=wl(t,tc);for(const q of loc){let c=q[2];const n=parseInt(c.slice(1),16),r=n>>16,gg=n>>8&255,b=n&255;if(Math.min(r,gg,b)>150&&Math.max(r,gg,b)-Math.min(r,gg,b)<45)c=tc;const x=Math.round(2+(q[0]+q[1])*.74),y=Math.round(13-(q[0]-q[1])*.74);R(x,y,1,1,c);if(q[2]==c||c==tc)R(x+1,y,1,1,shd(tc.length==7?tc:'#aaaaaa',.8))}}
  else if(it.slot=='armor'){if(t=='leather'){const c=shd('#9a6a38',.8+.06*it.tier);R(4,3,8,10,c);R(3,3,2,3,c);R(11,3,2,3,c);g.clearRect(7,3,2,1);R(4,10,8,1,'#4a3018');R(6,4,1,6,'#5a3a1a');R(9,4,1,6,'#5a3a1a');R(5,6,1,1,tc);R(10,6,1,1,tc);R(5,12,6,1,shd('#9a6a38',.6))}
   else if(t=='heavy'){const c='#9aa5b5';R(4,4,8,8,c);C(4,5,2.5,c);C(12,5,2.5,c);R(4,4,8,1,'#d8e4f4');R(7,4,2,8,'#c8d4e4');R(4,11,8,1,tc);R(5,12,2,2,'#7a8595');R(9,12,2,2,'#7a8595');R(6,3,4,1,'#7a8595');C(4,5,1,tc);C(12,5,1,tc)}
   else{const c=shd('#6a4a9a',.8+.06*it.tier);C(8,4,3,c);for(let y=6;y<=14;y++){const h=2+(y-6)*.55;R(Math.round(8-h),y,Math.round(h*2),1,c)}R(5,9,6,1,tc);R(4,14,8,1,tc);g.clearRect(7,3,2,2);R(7,4,2,1,'#101018')}}
  else if(it.slot=='ability'){if(t=='cloak'){const c=shd('#6a2a4a',.8+.06*it.tier);for(let y=2;y<=14;y++){const h=2+(y-2)*.45;R(Math.round(8-h),y,Math.round(h*2),1,c)}C(8,3,1.5,tc);R(7,6,2,8,shd('#6a2a4a',.6))}
   else if(t=='quiver'){R(6,5,4,9,'#7a4a22');R(6,8,4,1,'#4a2a12');for(let i=0;i<3;i++){R(6+i*2-(i==2?1:0)+(i==1?0:0),1,1,5,'#c8b080');R(6+i*2-(i==2?1:0),1,1,2,tc)}}
   else if(t=='shield'){const c='#8a8a9a';for(let y=2;y<=14;y++){const h=y<9?5:5-(y-9)*.9;R(Math.round(8-h),y,Math.round(h*2),1,c)}R(7,3,2,10,tc);R(4,6,8,2,tc);R(4,2,8,1,'#c8c8d8')}
   else if(t=='spell'){R(3,3,10,10,'#4a2a7a');R(3,3,10,1,'#6a4a9a');R(4,4,1,8,'#2a1a4a');C(8.5,8.5,2,tc);R(8,8,1,1,'#fff')}
   else if(t=='tome'){R(3,2,10,12,'#7a3a1a');R(12,3,1,10,'#e8dcc0');R(4,3,1,10,'#4a2210');R(6,6,5,1,tc);R(7,8,3,3,tc);R(8,9,1,1,'#fff')}
   else{R(6,1,4,14,'#7a5a2a');R(5,2,6,2,'#9a7a3a');R(7,5,1,1,tc);R(9,5,1,1,tc);R(7,8,3,1,'#2a1a0a');R(6,11,4,1,tc);R(7,0,2,2,tc)}}
  else{g.strokeStyle='#d8b040';g.lineWidth=2;g.beginPath();g.arc(8,9,4.5,0,7);g.stroke();R(6,2,4,4,tc);R(7,3,1,1,'#fff');g.strokeStyle='#8a6a20';g.lineWidth=1}})}
cell=function(x,y,w,h,it,fn,lab){ctx.fillStyle='#1c1628';ctx.fillRect(x,y,w,h);ctx.strokeStyle=it?TC[it.tier]:'#443';ctx.lineWidth=it?2:1;ctx.strokeRect(x+(it?1:.5),y+(it?1:.5),w-(it?2:1),h-(it?2:1));ctx.lineWidth=1;
 if(it){const sz=Math.min(w-10,h-14);ctx.imageSmoothingEnabled=false;ctx.drawImage(itemIcon(it),x+(w-sz)/2,y+4,sz,sz);txt('T'+it.tier,x+4,y+11,9,TC[it.tier]);if(it.bon)txt('+',x+w-10,y+11,11,'#6f6');txt(itemName(it).slice(0,w>50?11:8),x+3,y+h-3,7,'#ddd');
  if(!canUse(it)){ctx.fillStyle='rgba(200,30,30,.35)';ctx.fillRect(x,y,w,h)}}
 else if(lab)txt(lab,x+w/2,y+h/2+3,10,'#556','center');btn(x,y,w,h,fn)};
let SELI=null;const SLN=['WEAPON','ABILITY','ARMOR','RING'];
invUI=function(){const p=panel('INVENTORY'),ecw=56,ech=56,gp=4,r=v=>Math.round(v),bo=bonusOf();
 SLOT.forEach((s,i)=>cell(p.x+10+i*(ecw+gp),p.y+34,ecw,ech,P.eq[s],()=>{SELI=P.eq[s];unequip(s)},SLN[i]));
 const cw=56,ch=46,oy=p.y+34+ech+10;P.inv.forEach((it,i)=>cell(p.x+10+(i%4)*(cw+gp),oy+(i/4|0)*(ch+gp),cw,ch,it,()=>{SELI=it;invTap(i)}));
 const rx=p.x+10+4*(ecw+gp)+10,L=[['ATT',eff(2,'a'),bo.a],['DEF',eff(3,'d'),bo.d],['SPD',eff(4,'s'),bo.s],['DEX',eff(5,'x'),bo.x],['VIT',eff(6,'h'),bo.h],['WIS',eff(7,'w'),bo.w]];
 txt(P.c.n+' '+P.c.role+'  Lv'+P.L+'  '+count8()+'/8',rx,p.y+46,11,'#fd3');
 L.forEach((q,i)=>txt(q[0]+' '+r(q[1])+(q[2]?' (+'+q[2]+')':''),rx+(i%2)*128,p.y+62+(i>>1)*12,10,q[2]?'#8f8':'#ddd'));
 txt('HP '+r(mhp())+(bo.l?' (+'+bo.l+')':'')+'   MP '+r(mmp())+(bo.m?' (+'+bo.m+')':''),rx,p.y+100,10,'#ddd');
 txt('Range '+(P.c.sh.rg/16).toFixed(1)+' tiles   '+rateP().toFixed(1)+' shots/s   DEF '+defP().toFixed(1),rx,p.y+112,9,'#fc6');
 txt('Potions '+P.pots+'/6   Pack '+(save.pack?'yes':'no')+'   Stat pots '+STATS.map(q=>q[0].toUpperCase()+P.b[q[0]]).join(' '),rx,p.y+124,8,'#8cf');
 if(mode=='nexus')button(rx,p.y+132,120,20,sellMode?'SELL MODE: ON':'SELL MODE',()=>{sellMode=!sellMode},sellMode?'#7a2a2a':'#3a2a52');
 const it=SELI;if(it){const y0=p.y+160;txt(itemName(it),rx,y0,11,TC[it.tier]);txt('Tier '+it.tier+' '+it.slot+(it.wt?' ('+WN[it.wt]+')':it.at?' ('+AN[it.at]+')':it.ak?' ('+BN[it.ak]+')':''),rx,y0+12,9,'#aaa');txt(itemStat(it),rx,y0+24,9,'#9f9');if(it.bon)txt(bonStr(it),rx,y0+36,10,'#6f6');
  if(it.slot!='ring')txt('For: '+(usersOf(it)||'any'),rx,y0+48,9,canUse(it)?'#8cf':'#f66');if(!canUse(it))txt('Your '+P.c.role+' cannot use this',rx,y0+60,9,'#f66')}
 else txt('Tap an item to equip it',rx,p.y+170,9,'#889')};
const hud15=hud;
hud=function(){hud15();if(typeof nearBag!='function'||ui)return;const nb=nearBag();if(!nb)return;nb.items.forEach((it,i)=>{const bw=100,bx=W/2-nb.items.length*bw/2+i*bw+2,by=H-96-(globalThis.HUDX?HUDX.lift():0);ctx.imageSmoothingEnabled=false;ctx.drawImage(itemIcon(it),bx+bw-4-26,by+2,24,24);if(it.bon)txt(bonStr(it).slice(0,16),bx+4,by+51,8,'#6f6');if(!canUse(it)){ctx.fillStyle='rgba(220,30,30,.28)';ctx.fillRect(bx,by,bw-4,42)}})};
