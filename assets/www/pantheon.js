// pantheon.js v15: economy (Fame = grind currency, GOLD = premium), cosmetics (skins, dyes, shot colors), Mirror of Forms, Treasury, Mythic Bazaar, Nectar Brewer
const DEV_FREE_GOLD=true;
(function(){const lg=save.gold;delete save.gold;if(!save.econ2){save.fame=(save.fame||0)+Math.floor((+lg||0)/10);save.econ2=1}
 Object.defineProperty(save,'gold',{get(){return save.fame},set(v){save.fame=Math.max(0,Math.round(v))},enumerable:false,configurable:true});
 save.pg=save.pg||0;save.cos=save.cos||{own:{dye:{},skin:{},shot:{}},eq:{}};save.bz=save.bz||{d:'',n:0,sold:{}};
 if(!QS.adj){QS.adj=1;QS.forEach(q=>{q.gold=Math.max(0,Math.round((q.gold||0)/10))})}
 BRD.push([/Gold/g,'Fame'],[new RegExp('([0-9])g(?![A-Za-z])','g'),'$1L']);BRD.push([/Fame/g,'Legend']);BM.clear()})();
const hu16=hurt;
hurt=function(e,d){const was=e.dead,f0=save.fame,n0=ft.length;hu16(e,d);if(!was&&e.dead){const gain=save.fame-f0;if(gain>0){const g2=Math.max(1,Math.round(gain*.35));save.fame=f0+g2;for(let i=n0;i<ft.length;i++)if(/^\+\d+g$/.test(ft[i].s))ft[i].s='+'+g2+'g'}}};
bdrop=function(cx,cy,nm){world.php&&delete world.php[(cy/TS|0)*GW+(cx/TS|0)];const g=1+(Math.random()*3|0);save.gold+=g;ft.push({x:cx,y:cy-6,s:'+'+g+'g',c:'#fd3',l:.8});if(Math.random()<.25)dr.push({x:cx-4,y:cy,t:'hp',l:40});if(Math.random()<.06)dr.push(mkBag(cx,cy,mode=='dungeon'?5:2,1));burst(cx,cy,(COL[nm]||['#aaa'])[0],10,70,2);sfx('hit')};
const it16=invTap;
invTap=function(i){const item=P.inv[i],sell=sellMode&&mode=='nexus'&&item,f0=save.fame;it16(i);if(sell){const v=Math.max(1,Math.round(item.tier*item.tier*1.2));save.fame=f0+v;note('Sold for '+v+'g')}};
panel=function(title){const w=Math.min(W-16,540),h=Math.min(H-16,340),x=(W-w)/2,y=(H-h)/2;ctx.fillStyle='rgba(10,8,18,.95)';ctx.fillRect(x,y,w,h);ctx.strokeStyle='#a6f';ctx.strokeRect(x,y,w,h);txt(title,x+10,y+20,14,'#fd3');txt('Fame '+save.fame,x+w-130,y+20,11,'#fc6','right');txt('GOLD '+save.pg,x+w-40,y+20,11,'#6ef','right');button(x+w-32,y+4,26,20,'X',()=>{ui=null},'#6a2a3a');pan={x,y,w,h};return pan};
const menu16=menu;
menu=function(){menu16();ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle='#120d18';ctx.fillRect(0,0,W,58);txt('REALM OF MYTHS',W/2,28,22,'#fd3','center');txt('Fame '+save.fame+'     GOLD '+save.pg+(typeof maxScroll=='function'&&maxScroll()>0?'     drag to scroll':'     tap a hero'),W/2,48,11,'#ccc','center')};
function h2r(h){const n=parseInt(h.slice(1),16);return[n>>16,n>>8&255,n&255]}
function r2h(r,g,b){const c=v=>Math.max(0,Math.min(255,Math.round(v)));return'#'+((1<<24)+(c(r)<<16)+(c(g)<<8)+c(b)).toString(16).slice(1)}
function hslOf(h){const [r,g,b]=h2r(h).map(v=>v/255),mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2;let hh=0,s=0;if(mx!=mn){const d=mx-mn;s=l>.5?d/(2-mx-mn):d/(mx+mn);hh=mx==r?(g-b)/d+(g<b?6:0):mx==g?(b-r)/d+2:(r-g)/d+4;hh*=60}return[hh,s,l]}
function fromHsl(h,s,l){h=((h%360)+360)%360;const c=(1-Math.abs(2*l-1))*s,x=c*(1-Math.abs((h/60)%2-1)),m=l-c/2;let r,g,b;if(h<60){r=c;g=x;b=0}else if(h<120){r=x;g=c;b=0}else if(h<180){r=0;g=c;b=x}else if(h<240){r=0;g=x;b=c}else if(h<300){r=x;g=0;b=c}else{r=c;g=0;b=x}return r2h((r+m)*255,(g+m)*255,(b+m)*255)}
const DYES=[['Crimson','#c0262a'],['Scarlet','#ff4a2a'],['Amber','#ff9a1a'],['Sunlit','#f2c230'],['Lime','#9adf30'],['Emerald','#1fae5a'],['Teal','#1fb5b0'],['Azure','#2f9bff'],['Cobalt','#2a52c8'],['Violet','#8a3ad8'],['Magenta','#d83ab8'],['Rose','#ff7aa8'],['Obsidian','#26262e'],['Ivory','#f0ead8'],['Slate','#6a7488'],['Bronze','#a8703a']];
const SKINS=[['frost','Frostbound',170,.9,1.08],['ember','Emberforged',-30,1.1,1],['verdant','Verdant',100,1,1],['royal','Royal',240,1,1],['shade','Shade',0,.25,.65],['gilded','Gilded',40,1.1,1.12],['bone','Boneglass',0,.2,1.25],['blood','Bloodmoon',-70,1.2,.85]];
const SHOTS=[['Ember','#ff7a2a'],['Frost','#8fe0ff'],['Void','#b050ff'],['Gilded','#ffd23a'],['Verdant','#6aff6a'],['Crimson','#ff3a4a'],['Starlight','#ffffff']];
const PRICE={skin:200,dye:30,shot:60};
let PREVIEW=null,CURSKIN=null;
function cosOf(id){const e=Object.assign({},save.cos.eq[id]||{});if(PREVIEW&&PREVIEW.id==id)e[PREVIEW.key]=PREVIEW.val;return e}
function cosSig(id){const e=cosOf(id);return(e.sk||e.d1||e.d2)?(e.sk||'')+'|'+(e.d1||'')+'|'+(e.d2||''):''}
const skey0=skey;
skey=function(id,fr,dir,atk){const k=skey0(id,fr,dir,atk),s=HEROW.has(id)?cosSig(id):'';return s?k+'~'+s:k};
const skinXf=sk=>hex=>{if(!/^#[0-9a-f]{6}$/i.test(hex))return hex;const [h,s,l]=hslOf(hex);return fromHsl(h+sk[2],Math.min(1,s*sk[3]),Math.min(.95,l*sk[4]))};
const S16=S;
S=function(id,fr,dir,atk){const sg=HEROW.has(id)?cosSig(id):'';if(!sg)return S16(id,fr,dir,atk);const e=cosOf(id),o=COL[id];let cols=o.slice();
 if(e.sk){const sk=SKINS.find(q=>q[0]==e.sk);if(sk){const xf=skinXf(sk);cols=cols.map(xf);CURSKIN=xf}}
 const d1=DYES.find(q=>q[0]==e.d1),d2=DYES.find(q=>q[0]==e.d2);if(d1){const r=h2r(d1[1]);cols[1]=r2h(r[0]*.6,r[1]*.6,r[2]*.6)}if(d2)cols[2]=d2[1];
 COL[id]=cols;try{return S16(id,fr,dir,atk)}finally{COL[id]=o;CURSKIN=null}};
const wp16=weaponPix;
weaponPix=function(id,dir,atk){const r=wp16(id,dir,atk);return CURSKIN?r.map(p=>[p[0],p[1],CURSKIN(p[2])]):r};
for(const k in SP)delete SP[k];for(const k in FL)delete FL[k];
const fr16=fire;
fire=function(){const n=pb.length;fr16();const sh=cosOf(P.c.id).sh;if(sh){const c=SHOTS.find(s=>s[0]==sh);if(c)for(let i=n;i<pb.length;i++)pb[i].col=c[1]}};
function eqCos(id,key,val){const e=save.cos.eq[id]=save.cos.eq[id]||{};if(val)e[key]=val;else delete e[key];store()}
let MR={hid:null,tab:0,sel:null};
const TABS=[['SKINS','sk','skin'],['DYE 1','d1','dye'],['DYE 2','d2','dye'],['SHOTS','sh','shot']];
function optsFor(t){return t==0?SKINS.map(s=>({id:s[0],n:s[1],kind:'skin',sw:null})):t==3?SHOTS.map(s=>({id:s[0],n:s[0],kind:'shot',sw:s[1]})):DYES.map(s=>({id:s[0],n:s[0],kind:'dye',sw:s[1]}))}
function mirrorUI(){const p=panel('MIRROR OF FORMS'),un=CL.filter(c=>save.un.includes(c.id));if(!MR.hid||!un.some(c=>c.id==MR.hid))MR.hid=P.c.id;const hi=un.findIndex(c=>c.id==MR.hid),hid=MR.hid,tab=TABS[MR.tab],e=save.cos.eq[hid]||{};
 ctx.fillStyle='#0c0814';ctx.fillRect(p.x+10,p.y+34,112,130);ctx.strokeStyle='#a6f';ctx.strokeRect(p.x+10,p.y+34,112,130);
 PREVIEW=MR.sel?{id:hid,key:tab[1],val:MR.sel.id}:null;ctx.imageSmoothingEnabled=false;spr(hid,p.x+66,p.y+100,4,0,Math.sin(Date.now()/300)>0?-1:0);
 button(p.x+10,p.y+168,34,20,'<',()=>{MR.hid=un[(hi+un.length-1)%un.length].id;MR.sel=null},'#3a2a52');button(p.x+88,p.y+168,34,20,'>',()=>{MR.hid=un[(hi+1)%un.length].id;MR.sel=null},'#3a2a52');txt(CN(hid),p.x+66,p.y+182,10,'#fff','center');
 TABS.forEach((t,i)=>button(p.x+132+i*76,p.y+32,72,20,t[0],()=>{MR.tab=i;MR.sel=null},MR.tab==i?'#6a3aa0':'#3a2a52'));
 const ops=optsFor(MR.tab),cw=72,ch=34;ops.forEach((o,i)=>{const x=p.x+132+(i%5)*(cw+4),y=p.y+58+((i/5)|0)*(ch+4),owned=!!save.cos.own[o.kind][o.id],eqd=e[tab[1]]==o.id,sel=MR.sel&&MR.sel.id==o.id;
  ctx.fillStyle=sel?'#3a2a62':'#1c1628';ctx.fillRect(x,y,cw,ch);ctx.strokeStyle=eqd?'#8f8':sel?'#fd3':'#443';ctx.strokeRect(x,y,cw,ch);if(o.sw){ctx.fillStyle=o.sw;ctx.fillRect(x+3,y+3,12,12);ctx.strokeStyle='#000';ctx.strokeRect(x+3,y+3,12,12)}
  txt(o.n.slice(0,9),x+(o.sw?18:4),y+12,9,'#fff');txt(eqd?'EQUIPPED':owned?'OWNED':PRICE[o.kind]+'G',x+4,y+28,9,eqd?'#8f8':owned?'#8cf':save.pg>=PRICE[o.kind]?'#6ef':'#f66');btn(x,y,cw,ch,()=>{MR.sel=o})});
 const s=MR.sel,by=p.y+p.h-34;if(s){const owned=!!save.cos.own[s.kind][s.id],eqd=e[tab[1]]==s.id;
  if(!owned)button(p.x+132,by,150,24,'BUY '+PRICE[s.kind]+' GOLD',()=>{if(save.pg>=PRICE[s.kind]){save.pg-=PRICE[s.kind];save.cos.own[s.kind][s.id]=1;eqCos(hid,tab[1],s.id);MR.sel=null;note('Purchased '+s.n)}else note('Not enough GOLD - visit the Treasurer')},save.pg>=PRICE[s.kind]?'#2a6a3a':'#5a2a2a');
  else button(p.x+132,by,150,24,eqd?'REMOVE':'EQUIP',()=>{eqCos(hid,tab[1],eqd?null:s.id);MR.sel=null},'#2a4a7a')}
 button(p.x+292,by,110,24,'CLEAR '+tab[0],()=>{eqCos(hid,tab[1],null);MR.sel=null},'#4a2a3a');txt('Dyes recolor your outfit, skins restyle it. Items work on every hero.',p.x+132,p.y+p.h-6,8,'#889')}
const PACKS=[['Pouch of Gold',100,'0.99'],['Satchel of Gold',550,'4.99'],['Chest of Gold',1200,'9.99'],['Hoard of Gold',2600,'19.99'],['Dragon Hoard',7000,'49.99']];
function treasuryUI(){const p=panel('TREASURY');txt('GOLD is the premium currency. It buys cosmetics only: skins, dyes and shot colors.',p.x+12,p.y+46,9,'#ccc');
 PACKS.forEach((k,i)=>row(p,i+1,k[0]+'  ('+k[1]+' GOLD)',DEV_FREE_GOLD?'TEST: FREE':'$'+k[2],()=>{if(DEV_FREE_GOLD){save.pg+=k[1];note('+'+k[1]+' GOLD (test build)');store()}else note('Purchases are not connected yet')},true));
 txt(DEV_FREE_GOLD?'TEST BUILD: packs are free. Real purchases need Google Play Billing, to be wired in before release.':'Purchases are handled by the store.',p.x+12,p.y+p.h-12,9,DEV_FREE_GOLD?'#fc6':'#8cf')}
function alchUI(){const p=panel('ALCHEMIST');row(p,0,'HP Potion  (carry '+P.pots+'/6)','30g',()=>{if(save.gold>=30&&P.pots<6){save.gold-=30;P.pots++}},save.gold>=30&&P.pots<6);
 txt('Stat potions no longer sell here. They drop from Descent bosses',p.x+14,p.y+90,10,'#aab');txt('and, rarely, from creatures and champions in the Godlands.',p.x+14,p.y+104,10,'#aab');txt('You can use at most 10 of each stat potion.',p.x+14,p.y+124,10,'#fc6');store()}
let BZ=null,BZS=[];
function bzPrice(it){return it.tier*it.tier*18+(it.bon?Object.keys(it.bon).length*80:0)}
function bzStock(){const d=new Date().toDateString(),b=save.bz;if(b.d!=d){b.d=d;b.n=0;b.sold={}}const key=d+'|'+P.c.id+'|'+b.n;if(BZ&&BZ.key==key)return BZ;
 let s=0;for(const ch of key)s=(s*31+ch.charCodeAt(0))>>>0;const rnd=()=>{s=(s+0x6D2B79F5)>>>0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296},MRd=Math.random;Math.random=rnd;const items=[];
 try{for(let i=0;i<8;i++){const it={slot:SLOT[i%4],tier:Math.min(8,3+Math.floor(rnd()*rnd()*4+rnd()*2))};decorate(it,rnd()<.85?P.c.id:CL[rnd()*CL.length|0].id);items.push(it)}}finally{Math.random=MRd}
 return BZ={key,items}}
function bazaarUI(){const p=panel('MYTHIC BAZAAR'),st=bzStock(),b=save.bz,cw=52,ch=44,lx=p.x+10,rx=p.x+4*(cw+4)+22,rw=p.w-(rx-p.x)-10;
 txt('YOUR PACK  (tap 3 to weave)',lx,p.y+46,9,'#8cf');P.inv.forEach((it,i)=>{const x=lx+(i%4)*(cw+4),y=p.y+52+((i/4)|0)*(ch+4);cell(x,y,cw,ch,it,()=>{if(!it)return;const k=BZS.indexOf(i);if(k>=0)BZS.splice(k,1);else if(BZS.length<3)BZS.push(i)});if(BZS.includes(i)){ctx.strokeStyle='#fd3';ctx.lineWidth=3;ctx.strokeRect(x,y,cw,ch);ctx.lineWidth=1}});
 txt('TODAY\'S WARES',rx,p.y+46,9,'#fc6');st.items.forEach((it,i)=>{const y=p.y+52+i*22,sold=b.sold[st.key+'#'+i],pr=bzPrice(it),ok=!sold&&save.fame>=pr&&P.inv.includes(null);ctx.fillStyle=ok?'#2a2040':'#1a1424';ctx.fillRect(rx,y,rw,20);ctx.strokeStyle=sold?'#333':TC[it.tier];ctx.strokeRect(rx,y,rw,20);
  if(!sold){ctx.imageSmoothingEnabled=false;ctx.drawImage(itemIcon(it),rx+2,y+1,18,18)}txt(sold?'SOLD':'T'+it.tier+' '+itemName(it).slice(0,17)+(it.bon?' '+bonStr(it).slice(0,14):''),rx+24,y+14,9,sold?'#666':canUse(it)?'#fff':'#f88');if(!sold)txt(pr+'g',rx+rw-4,y+14,10,ok?'#fd3':'#778','right');
  btn(rx,y,rw,20,()=>{if(sold||!ok)return;const f=P.inv.indexOf(null);if(f<0){note('Your pack is full');return}if(save.fame<pr)return;save.fame-=pr;P.inv[f]=it;b.sold[st.key+'#'+i]=1;note('Bought '+itemName(it));store()})});
 const wy=p.y+p.h-70;const sel=BZS.map(i=>P.inv[i]).filter(Boolean);txt('FATE LOOM: trade 3 items for 1 better '+P.c.role+' item (50g)',lx,wy,9,'#fc6');
 button(lx,wy+8,150,24,'WEAVE ('+sel.length+'/3)',()=>{if(sel.length<3){note('Pick 3 items first');return}if(save.fame<50){note('Need 50 Fame');return}save.fame-=50;const avg=sel.reduce((a,c)=>a+c.tier,0)/3,tier=Math.min(8,Math.round(avg)+1),slot=sel[Math.random()*3|0].slot,it={slot,tier};decorate(it,P.c.id);if(tier>=2&&!it.bon)it.bon=rollBon(tier);BZS.sort((a,c)=>c-a).forEach(i=>{P.inv[i]=null});BZS=[];P.inv[P.inv.indexOf(null)]=it;note('The loom weaves: '+itemName(it)+(it.bon?' '+bonStr(it):''));store()},sel.length==3&&save.fame>=50?'#6a3aa0':'#3a2a52');
 button(rx,wy+8,rw,24,'REFRESH WARES (120g)',()=>{if(save.fame>=120){save.fame-=120;b.n++;BZ=null;BZS=[];note('The merchants bring new wares')}else note('Need 120 Fame')},save.fame>=120?'#2a4a7a':'#3a2a52');txt('Wares refresh daily. Prices are in Fame.',rx,p.y+p.h-8,8,'#889')}
const sh16=shopUI;
shopUI=function(){if(ui=='bazaar')return bazaarUI();if(ui=='mirror')return mirrorUI();if(ui=='treasury')return treasuryUI();if(ui=='alch')return alchUI();sh16()};
const hud16=hud;
hud=function(){if(ui!='mirror')PREVIEW=null;hud16()};
ART.npc_bazaar=mir(['........','....cccc','...ccccc','..cccccc','..caaaaa','..aaykaa','..aaaaaa','...aaaaa','...aaaaa','....aaaa','..ccbbbb','.abbbbbb','.abccccb','..cccccc','..bbbbbb','..bbbbbb']);COL.npc_bazaar=['#e8c898','#7a3a8a','#e8c040'];
ART.npc_mirror=mir(['....bbbb','...bbbbb','..bbbbbb','..bbbbaa','..bbaaaa','..bayaaa','..bbaaaa','...bbbbb','...bbbbb','....bbbb','.bbaaaaa','bbbabaaa','.bbaaabb','..bbbcbb','..bbbbbb','.bbbbbbb']);COL.npc_mirror=['#d8d0f0','#4a3a8a','#ff9acb'];
ART.npc_treasury=mir(['........','...bbbbb','..bbbbbb','..bcccbb','..baaaaa','..aaykaa','..aaaaaa','...aaaaa','...aaaaa','....aaaa','..ccbbbb','.abbbbbb','.abbbbab','..cccccc','..bbbbbb','..bbbbbb']);COL.npc_treasury=['#e8c898','#1a5a3a','#ffd23a'];
(function(){const wx=t=>t*16+8,K=NX.blk;[[15,14,'#7a3a8a',4,'bazaar'],[32,14,'#8a3a6a',5,'mirror'],[19,33,'#2a8a5a',6,'treasury']].forEach(s=>{for(let k=-1;k<=1;k++)K[s[1]*NX.GW+s[0]+k]=1;NXD.push({dc:'stall',x:wx(s[0]),y:wx(s[1])+8,c:s[2],k:s[3]});NXL.push({x:wx(s[0]),y:wx(s[1])-8,r:60,c:'255,200,120'})})})();
const nx16=enterNexus;
enterNexus=function(){nx16();NP.push({id:'npc_bazaar',n:'Bazaar Broker',x:15*TS+8,y:14*TS+6,ui:'bazaar'},{id:'npc_mirror',n:'Dye Mistress',x:32*TS+8,y:14*TS+6,ui:'mirror'},{id:'npc_treasury',n:'Treasurer',x:19*TS+8,y:33*TS+6,ui:'treasury'})};
