// extras.js v34: inventory drag and drop, nexus services directory, controller talk;  v33: animated pets with 16 forms and a pet index, pet eggs as rare inventory loot from gods, Titans and high tier dungeon bosses, affix gear, unique relics
(function(){
// ---------- pet forms (cosmetic species per role), animated sprites, pet index
const PKDx=typeof PKD!='undefined'?PKD:[];
const FORMS=[
 ['lumen','lumen','Lumen Sprite','#9affb0','#e8fff0',0],['dusk','lumen','Dusk Moth','#b48aff','#efe0ff',1],['cinder','lumen','Cinder Wisp','#ff9a4a','#ffe0b0',2],['aurora','lumen','Aurora Fairy','#6affff','#e8ffff',3],
 ['fang','fang','Ember Fang','#ff8a4a','#ffd0a0',0],['frost','fang','Frost Wolfling','#8ad0ff','#e0f4ff',1],['venom','fang','Venom Cub','#7aff7a','#d8ffd8',2],['void','fang','Void Hound','#9a5aff','#e8d0ff',3],
 ['magpie','magpie','Hoard Magpie','#8ab0ff','#e0ecff',0],['jade','magpie','Jade Jay','#4aff9a','#d0ffe8',1],['rose','magpie','Rose Finch','#ff8ab8','#ffe0ee',2],['sun','magpie','Sun Raven','#ffd23a','#fff4c0',3],
 ['aegis','aegis','Aegis Scarab','#ffd23a','#fff4c0',0],['obsidian','aegis','Obsidian Beetle','#6a6a8a','#c0c0e0',1],['ruby','aegis','Ruby Scarab','#ff4a5a','#ffc0c8',2],['opal','aegis','Opal Guardian','#e0e0ff','#ffffff',3]].map(q=>({id:q[0],base:q[1],n:q[2],c:q[3],c2:q[4],lv:q[5]}));
const FM=id=>FORMS.find(f=>f.id==id);
const defForm=t=>FORMS.find(f=>f.base==t&&f.lv==0);
function rollForm(t,r){const L=FORMS.filter(f=>f.base==t),w=L.map(f=>f.lv==r?55:f.lv==r-1?25:f.lv==r+1?15:5);let x=Math.random()*w.reduce((a,b)=>a+b,0),i=0;for(;i<L.length-1;i++){x-=w[i];if(x<0)break}return L[i].id}
const formOf=p=>FM(p.form)||defForm(p.t);
const dex=()=>(save.pets.dex=save.pets.dex||{});
function markDex(p){dex()[formOf(p).id]=1}
const np0=newPet;newPet=function(t,r){const p=np0(t,r);p.form=rollForm(t,r);markDex(p);return p};
const ht0=hatch;hatch=function(i,rush){const p=ht0(i,rush);if(p)note('HATCHED: '+formOf(p).n);return p};
function petFrame(id,f,g,c,c2){const R=(x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(x,y,w,h)};g.clearRect(0,0,14,14);
 if(id=='lumen'){const b=[0,-1,0,1][f];g.fillStyle=c;g.beginPath();g.arc(7,7+b,4,0,7);g.fill();g.fillStyle=c2;g.beginPath();g.arc(7,7+b,2,0,7);g.fill();const w=[5,4,5,6][f];R(1,w+b,3,2,c2);R(10,w+b,3,2,c2);R(7+(f%2),11+b,1,1,c2)}
 else if(id=='fang'){const l=f%2;R(2,6,9,5,c);R(9,4,4,4,c);R(12,5,1,1,'#fff');R(3+l,10,2,3,c);R(8-l,10,2,3,c);R(0,[5,4,5,6][f],3,2,c2);R(10,3,1,1,c2)}
 else if(id=='magpie'){const w=f%2?3:8,b=f==1||f==3?0:1;R(3,5+b,8,6,c);R(10,3+b,3,3,c);R(13,4+b,1,1,'#ffd23a');R(0,7+b,4,2,c2);R(5,w,5,2,c2);R(5,10+b,1,3-b,'#333');R(8,10+b,1,3-b,'#333')}
 else{const l=f%2;R(3,4,8,7,c);R(5,2,4,3,c2);R(1,6+l,2,4,c2);R(11,6+(1-l),2,4,c2);R(6,6,2,2,'#fff');R(4+f*2,5,1,1,'#fff')}}
let pf=-1,pk0='';
function animPets(){if(typeof PSP=='undefined')return;const f=Math.floor(T*7)%4,a=(scene=='play'&&ui!=='pets'&&ui!=='pindex')?actPet():null,key=f+':'+(a?formOf(a).id:'');if(key===pk0)return;pk0=key;
 for(const k of PKDx){const cv_=PSP[k.id];if(!cv_||!cv_.getContext)continue;const fm=a&&a.t==k.id?formOf(a):null;petFrame(k.id,f,cv_.getContext('2d'),fm?fm.c:k.c,fm?fm.c2:k.c2)}}
const dr0=draw;draw=function(){animPets();dr0()};
// index screen
const IC={};FORMS.forEach(f=>{const c=document.createElement('canvas');c.width=c.height=14;IC[f.id]=c});
function indexUI(){const p=panel('PET INDEX'),got=FORMS.filter(f=>dex()[f.id]).length,own={};save.pets.list.forEach(q=>{const k=formOf(q).id;own[k]=(own[k]||0)+1});
 txt('Captured '+got+' / '+FORMS.length+'    Hatch eggs to discover more',p.x+14,p.y+42,10,'#ccc');
 const cols=4,cw=(p.w-24)/cols,ch=Math.min(58,(p.h-110)/4),f7=Math.floor(T*7)%4;
 FORMS.forEach((f,i)=>{const x=p.x+12+(i%cols)*cw,y=p.y+54+((i/cols)|0)*(ch+4),has=dex()[f.id],c=IC[f.id];
  ctx.fillStyle=has?'#1c1628':'#100c18';ctx.fillRect(x,y,cw-4,ch);ctx.strokeStyle=has?['#cfcfcf','#6f6','#6af','#fa4'][f.lv]:'#2a2236';ctx.strokeRect(x+.5,y+.5,cw-5,ch-1);
  petFrame(f.base,f7,c.getContext('2d'),has?f.c:'#000',has?f.c2:'#000');ctx.imageSmoothingEnabled=false;ctx.drawImage(c,x+4,y+(ch-42)/2,42,42);
  txt(has?f.n:'???',x+50,y+16,9,has?'#fff':'#665');txt(has?(pk(f.base)||{}).role||'':'Not captured',x+50,y+28,8,has?'#fc6':'#554');
  if(has)txt(own[f.id]?'Owned x'+own[f.id]:'Seen',x+50,y+40,8,own[f.id]?'#8f8':'#889')});
 button(p.x+12,p.y+p.h-30,80,20,'BACK',()=>{ui='pets'},'#3a2a52')}
const su0=shopUI;shopUI=function(){if(ui=='pindex')return;su0()};
const hd0=hud;hud=function(){hd0();if(!P||scene!=='play')return;if(ui==='pindex')indexUI();else if(ui==='pets'&&pan)button(pan.x+150,pan.y+28,66,20,'INDEX',()=>{ui='pindex'},'#3a2a52')};
addEventListener('keydown',ev=>{if(scene==='play'&&!ui&&(ev.key==='p'||ev.key==='P')&&!ev.ctrlKey&&!ev.metaKey&&document.activeElement===document.body)ui='pindex'});
// ---------- pet eggs: rare loot from gods, Titans and high tier dungeon bosses; they take an inventory slot
function eggItem(r){return{slot:'egg',egg:r,tier:[4,5,6,8][r]||4,nm:PR[r].n+' Pet Egg'}}
function dropEggBag(x,y,r){const it=eggItem(r);dr.push({x:x+10,y:y+8,t:'bag',items:[it],col:bagCol([it]),l:150});note('A PET EGG DROPPED!');sfx('rare')}
const ae0=addEgg;addEgg=function(r,why){
 if(why&&/FOUND|BOSS DROP|TITAN DROP/.test(why)&&P&&scene==='play'){let ok=false;
  if(/FOUND/.test(why))ok=z5(P.x,P.y)>=4&&Math.random()<.3;
  else if(/BOSS DROP/.test(why))ok=mode=='dungeon'&&((DG&&DG.d&&DG.d.z)>=3||(DG&&DG.g)>=3)&&Math.random()<.35;
  else ok=Math.random()<.5;
  if(ok)dropEggBag(P.x,P.y,r);return}
 ae0(r,why)};
const tk0=takeItem;takeItem=function(nb,i){const it=nb.items[i];if(it&&it.egg!==undefined){const f=P.inv.indexOf(null);if(f<0){note('Pack full - an egg needs a free slot');return}P.inv[f]=it;nb.items.splice(i,1);if(!nb.items.length){const k=dr.indexOf(nb);if(k>=0)dr.splice(k,1)}else nb.col=bagCol(nb.items);note('Took '+it.nm);return}tk0(nb,i)};
const iv0=invTap;invTap=function(i){const it=P.inv[i];if(it&&it.egg!==undefined){if(sellMode){note('Eggs cannot be sold');return}
 if(mode=='nexus'){if(save.pets.eggs.length>=12){note('Pet Yard is full');return}P.inv[i]=null;ae0(it.egg,'INCUBATING:');store()}else note('Bring the egg to the Nexus to incubate it');return}iv0(i)};
const EI={};const ic0=typeof itemIcon=='function'?itemIcon:null;
if(ic0)try{itemIcon=function(it){if(!it||it.egg===undefined)return ic0(it);const k=it.egg;if(EI[k])return EI[k];const c=document.createElement('canvas');c.width=c.height=18;const g=c.getContext('2d');g.fillStyle='#000';g.beginPath();g.ellipse(9,10,6,7.5,0,0,7);g.fill();g.fillStyle=PR[k].c;g.beginPath();g.ellipse(9,10,5,6.5,0,0,7);g.fill();g.fillStyle='rgba(255,255,255,.4)';g.fillRect(6,5,2,3);g.fillStyle='rgba(0,0,0,.25)';g.fillRect(8,11,3,2);g.fillRect(11,8,1,1);return EI[k]=c}}catch(x){}
// ---------- inventory: drag and drop with the mouse (hover tooltips come from pc.js)
const CELLS=[];const cl0=cell;cell=function(x,y,w,h,it,fn,lab){cl0(x,y,w,h,it,fn,lab);CELLS.push({x,y,w,h,it,lab})};
const DRG={on:null,moved:false,x0:0,y0:0};
const cellAt=(x,y)=>{for(let i=CELLS.length-1;i>=0;i--){const c=CELLS[i];if(x>=c.x&&x<=c.x+c.w&&y>=c.y&&y<=c.y+c.h)return i}return -1};
const cellRef=k=>k<SLOT.length?{t:'eq',s:SLOT[k]}:{t:'inv',i:k-SLOT.length};
cv.addEventListener('mousedown',ev=>{if(ev.button!==0||ui!=='inv'||scene!=='play')return;const k=cellAt(ev.clientX,ev.clientY);if(k<0||!CELLS[k].it)return;
 DRG.on={k,ref:cellRef(k),it:CELLS[k].it};DRG.moved=false;DRG.x0=ev.clientX;DRG.y0=ev.clientY;ev.stopImmediatePropagation();ev.preventDefault()},true);
addEventListener('mousemove',ev=>{if(DRG.on&&!DRG.moved&&Math.hypot(ev.clientX/(save.set.ui||1)-DRG.x0,ev.clientY/(save.set.ui||1)-DRG.y0)>6)DRG.moved=true});
addEventListener('mouseup',ev=>{const d=DRG.on;if(!d)return;DRG.on=null;if(ui!=='inv'||!P)return;const mx=mouse.x,my=mouse.y;
 if(!DRG.moved){tap(mx,my);return}
 const k=cellAt(mx,my),r=d.ref,it=d.it;
 if(k<0){if(!(pan&&mx>=pan.x&&mx<=pan.x+pan.w&&my>=pan.y&&my<=pan.y+pan.h)){if(r.t=='inv')PCX.dropInv(r.i);else PCX.dropEq(r.s)}return}
 const t=cellRef(k);if(t.t==r.t&&(t.i===r.i&&t.s===r.s))return;
 if(r.t=='inv'&&t.t=='inv'){const a=P.inv[r.i];P.inv[r.i]=P.inv[t.i];P.inv[t.i]=a;return}
 if(r.t=='inv'&&t.t=='eq'){if(it.egg!==undefined)return;if(it.slot!==t.s){note('That does not fit the '+t.s+' slot');return}invTap(r.i);return}
 if(r.t=='eq'&&t.t=='inv'){const f=P.inv.indexOf(null);if(P.inv[t.i]===null){unequip(r.s);const n=P.inv.findIndex(q=>q===it);if(n>=0&&n!==t.i){P.inv[n]=null;P.inv[t.i]=it}}else unequip(r.s)}});
const dr2=draw;draw=function(){CELLS.length=0;dr2();if(DRG.on&&DRG.moved&&ui==='inv'){ctx.setTransform(1,0,0,1,0,0);const k=cellAt(mouse.x,mouse.y);if(k>=0){const c=CELLS[k];ctx.strokeStyle='#ff4';ctx.lineWidth=2;ctx.strokeRect(c.x-1,c.y-1,c.w+2,c.h+2);ctx.lineWidth=1}
 try{const ic=itemIcon(DRG.on.it);ctx.globalAlpha=.9;ctx.imageSmoothingEnabled=false;ctx.drawImage(ic,mouse.x-18,mouse.y-18,36,36);ctx.globalAlpha=1}catch(x){}}};
// ---------- nexus services directory (grouped shops, quick travel, controller friendly) and talking with the controller / E key
const DIST=[['MARKET',[['Alchemist','Potions'],['Armorer','Gear'],['Packmaster','Backpack'],['Bazaar Broker','Daily wares']]],
 ['COLLECTIONS',[['Vault','Storage'],['Treasurer','Gold'],['Dye Mistress','Outfits'],['Pet Keeper','Pets']]],
 ['HALL OF GLORY',[['Quest Giver','Quests'],['Board Keeper','Daily board'],['Hall Warden','Valor'],['Exalted Scribe','Exalt']]]];
function goNPC(n){const q=NP.find(a=>a.n==n);if(!q)return;P.x=q.x;P.y=q.y+26;P.dash=0;ui=null;note(n)}
function dirUI(){const p=panel('NEXUS SERVICES'),cw=(p.w-24)/3;
 DIST.forEach((d,i)=>{const x=p.x+12+i*cw;txt(d[0],x+(cw-8)/2,p.y+50,10,'#fd3','center');d[1].forEach((s,j)=>button(x,p.y+60+j*(Math.min(46,(p.h-120)/4)+6),cw-8,Math.min(46,(p.h-120)/4),s[0]+'  -  '+s[1],()=>goNPC(s[0]),'#3a2a52'))});
 txt('Pick a service to travel straight to it.',p.x+14,p.y+p.h-14,10,'#889')}
const su1=shopUI;shopUI=function(){if(ui=='dir')return;su1()};
const hd1=hud;hud=function(){hd1();if(!P||scene!=='play'||mode!=='nexus')return;if(ui==='dir')dirUI();else if(!ui)button(W-94,34,84,18,'SERVICES',()=>{ui='dir'},'#3a2a52')};
function talkNear(){if(scene!=='play'||ui||mode!=='nexus')return false;const n=NP.find(q=>dist(q,P)<36);if(!n)return false;ui=n.ui;return true}
addEventListener('keydown',ev=>{if((ev.key==='e'||ev.key==='E'||ev.key==='Enter')&&document.activeElement===document.body)talkNear()});
let gA=false;(function gp(){requestAnimationFrame(gp);const L=(navigator.getGamepads&&navigator.getGamepads())||[];let p=null;for(const q of L)if(q&&q.connected){p=q;break}if(!p||!save.set.pad){gA=false;return}const a=!!(p.buttons[0]&&p.buttons[0].pressed);if(a&&!gA)talkNear();gA=a})();
// ---------- gear with different stat profiles (affix gear)
const AF=[['Berserker',t=>({a:t+1,x:t})],['Bulwark',t=>({d:t+1,l:t*5})],['Gale',t=>({s:t+1,x:t})],['Mender',t=>({h:t+1,w:t})],['Arcane',t=>({w:t+1,m:t*5})],['Titan\'s',t=>({l:t*7,a:t})],
 ['Warden\'s',t=>({d:t,h:t})],['Hunter\'s',t=>({x:t+1,s:t})],['Sage\'s',t=>({w:t,h:t,m:t*3})],['Vampiric',t=>({a:Math.max(1,t-1),zl:2+(t>=6?2:0)})],['Thorned',t=>({d:t,zt:20+t*3})],['Fortune\'s',t=>({x:t,zg:1+(t>=6?1:0)})]];
const ringNm=['','','Band','Band','Loop','Signet','Seal','Coil','Crest'];
function affix(it){const t=Math.max(1,Math.round(it.tier*.55)),f=AF[Math.random()*AF.length|0];const base=it.nm||(it.slot=='ring'?(ringNm[it.tier]||'Ring'):it.slot);it.nm=f[0]+' '+base;it.bon=f[1](t);it.fxi=1;return it}
const mb0=mkBag;mkBag=function(x,y,base,n){const b=mb0(x,y,base,n);for(const it of b.items)if(it.tier>=3&&!it.ut&&!it.sb&&it.slot!='egg'&&Math.random()<.35)affix(it);return b};
// ---------- unique relics
const RB={zl:'% Lifesteal',zm:' MP on hit',zc:'% Crit chance',zh:'% Chain bolt',zr:'% HP on kill',zg:' Gold on kill',zw:'% Ward',zt:'% Thorns'};
if(typeof BT!='undefined')Object.assign(BT,RB);
const RL=[
 ['Redcap Bloodfang','weapon',1,{a:3,zl:4}],['Duat Scarab Signet','ring',1,{x:3,zm:1}],['Spiral Sanctum Coil','ability',1,{w:3,zr:4}],
 ['Muspel Forge-Heart','armor',2,{d:4,zt:40}],['Atlantean Pearl','ring',2,{l:12,zw:10}],['Yomi Lantern','ability',2,{h:3,zr:5}],
 ['Frostgrave Splinter','weapon',2,{a:4,zc:10}],['Hecate\'s Silver Key','ability',2,{w:4,zh:30}],['Sphinx Riddle-Band','ring',2,{x:3,zg:2}],
 ['Colosseum Victor Blade','weapon',2,{a:4,x:2,zc:12}],['Skybridge Gale-Charm','ability',2,{s:4,zm:1}],['Wyrm\'s Run Scale','armor',2,{d:5,zw:12}],
 ['Xibalba Jade Mask','armor',3,{d:5,l:15,zw:12}],['Minotaur King\'s Horn','weapon',3,{a:6,zc:14}],['Kraken Ink-Cloak','armor',3,{d:4,zt:50}],
 ['Fenrir\'s Last Chain','weapon',3,{a:5,zl:6}],['Baba Yaga\'s Pestle','ability',3,{w:5,zm:2}],['Anansi\'s Silk Thread','ring',3,{x:4,zh:40}],
 ['Quetzal Spire-Plume','armor',3,{s:5,d:3,zw:10}],['Talos Foundry Cog','ring',3,{x:5,a:3,zc:10}],['Tartarus Chain-Eye','weapon',3,{a:6,zl:6,zc:8}],
 ['Gate Conclave Sigil','ring',3,{w:4,zr:6,zg:3}],['Trial-Pit Laurel','ring',3,{h:4,l:20,zw:8}],['Cinder Crossroads Ember','ability',3,{a:4,zh:35,zm:2}],
 ['Blind Deep Eye','weapon',3,{a:6,x:3,zl:5}],['Gearwright Mainspring','armor',3,{d:6,zt:60,zw:8}]];
const fxs=()=>{const o={};if(!P)return o;for(const s of SLOT){const it=P.eq[s];if(it&&(it.ut||it.fxi)&&it.bon)for(const k in RB)if(it.bon[k])o[k]=(o[k]||0)+it.bon[k]}return o};
function mkRelic(z){const pool=RL.filter(r=>r[2]<=z);const r=pool[Math.random()*pool.length|0],g=(typeof DG!='undefined'&&DG&&DG.g)||1,tier=Math.min(8,5+r[2]+(g>=3?1:0)),it={slot:r[1],tier};
 if(it.slot!='ring')decorate(it,P.c.id);it.nm=r[0]+' *';it.bon=Object.assign({},r[3]);it.ut=1;return it}
function dropRelic(x,y,z){const it=mkRelic(z);dr.push({x:x+14,y:y+10,t:'bag',items:[it],col:'white',l:140});note('A RELIC DROPPED!');sfx('rare')}
let RF=0;
const hu0=hurt;hurt=function(e,d){const was=e.dead;hu0(e,d);if(was||RF||!P||scene!=='play')return;const F=fxs();
 RF=1;try{
  if(F.zc&&Math.random()<F.zc/100){hu0(e,d);ft.push({x:e.x,y:e.y-e.r-6,s:'CRIT',c:'#ff0',l:.6})}
  if(F.zh&&Math.random()<F.zh/100){let o=null,bd=70;for(const q of en)if(q!==e&&!q.dead){const k=dist(q,e);if(k<bd){bd=k;o=q}}if(o){hu0(o,d*.6);burst(o.x,o.y,'#8cf',6,50,2)}}
 }finally{RF=0}
 if(F.zl)P.hp=Math.min(mhp(),P.hp+Math.max(.4,d*F.zl/100));
 if(F.zm)P.mp=Math.min(mmp(),P.mp+F.zm);
 if(e.dead){if(F.zr)P.hp=Math.min(mhp(),P.hp+mhp()*F.zr/100);if(F.zg)save.gold+=F.zg;
  if(mode=='dungeon'&&e.dun&&e.boss){const z=Math.min(3,Math.max(1,(DG&&DG.d&&DG.d.z)||1)),g=(DG&&DG.g)||1;if(Math.random()<.12+.05*g)dropRelic(e.x,e.y,z)}
  else if(e.tt){if(Math.random()<.3)dropRelic(e.x,e.y,3)}
  else if(mode=='realm'&&e.boss&&z5(e.x,e.y)>=3&&Math.random()<.06)dropRelic(e.x,e.y,2)}};
const hp0=hitP;hitP=function(d){const F=fxs();if(F.zw)d*=1-F.zw/100;hp0(d);if(F.zt&&!RF&&P){let o=null,bd=48;for(const q of en)if(!q.dead){const k=dist(q,P);if(k<bd){bd=k;o=q}}if(o){RF=1;try{hu0(o,d*F.zt/100)}finally{RF=0}}}};
globalThis.EXTRAS={DRG,CELLS,cellAt,DIST,goNPC,talkNear,RL,mkRelic,dropRelic,fxs,dropEggBag,affix,AF,petFrame,FORMS,rollForm,formOf,dex,eggItem};
})();
