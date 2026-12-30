// extras.js v32: animated pets, pet eggs as rare loot, affix gear with different stat profiles, unique relics
(function(){
// ---------- animated pets (redraws the shared pet sprites every few frames)
const PKDx=typeof PKD!='undefined'?PKD:[];
function petFrame(id,f,g,c,c2){const R=(x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(x,y,w,h)};g.clearRect(0,0,14,14);
 if(id=='lumen'){const b=[0,-1,0,1][f];g.fillStyle=c;g.beginPath();g.arc(7,7+b,4,0,7);g.fill();g.fillStyle=c2;g.beginPath();g.arc(7,7+b,2,0,7);g.fill();const w=[5,4,5,6][f];R(1,w+b,3,2,c2);R(10,w+b,3,2,c2);R(7+(f%2),11+b,1,1,c2)}
 else if(id=='fang'){const l=f%2;R(2,6,9,5,c);R(9,4,4,4,c);R(12,5,1,1,'#fff');R(3+l,10,2,3,c);R(8-l,10,2,3,c);R(0,[5,4,5,6][f],3,2,c2);R(10,3,1,1,c2)}
 else if(id=='magpie'){const w=f%2?3:8,b=f==1||f==3?0:1;R(3,5+b,8,6,c);R(10,3+b,3,3,c);R(13,4+b,1,1,'#ffd23a');R(0,7+b,4,2,c2);R(5,w,5,2,c2);R(5,10+b,1,3-b,'#333');R(8,10+b,1,3-b,'#333')}
 else{const l=f%2;R(3,4,8,7,c);R(5,2,4,3,c2);R(1,6+l,2,4,c2);R(11,6+(1-l),2,4,c2);R(6,6,2,2,'#fff');R(4+f*2,5,1,1,'#fff')}}
let pf=-1;
function animPets(){if(typeof PSP=='undefined')return;const f=Math.floor(T*7)%4;if(f===pf)return;pf=f;for(const k of PKDx){const cv_=PSP[k.id];if(cv_&&cv_.getContext)petFrame(k.id,f,cv_.getContext('2d'),k.c,k.c2)}}
const dr0=draw;draw=function(){animPets();dr0()};
// ---------- pet eggs are rare loot: drops land in a bag, pick one up to add it to your egg stash
function dropEggBag(x,y,r){const it={slot:'egg',egg:r,tier:[4,5,6,8][r]||4,nm:PR[r].n+' Pet Egg'};dr.push({x:x+10,y:y+8,t:'bag',items:[it],col:bagCol([it]),l:150});note('A PET EGG DROPPED!');sfx('rare')}
const ae0=addEgg;addEgg=function(r,why){if(why&&/FOUND|BOSS DROP|TITAN DROP/.test(why)&&P&&scene==='play'){dropEggBag(P.x,P.y,r);return}ae0(r,why)};
const tk0=takeItem;takeItem=function(nb,i){const it=nb.items[i];if(it&&it.egg!==undefined){if(save.pets.eggs.length>=12){note('Egg stash full - hatch some at the Pet Yard');return}nb.items.splice(i,1);ae0(it.egg,'PET EGG:');if(!nb.items.length){const k=dr.indexOf(nb);if(k>=0)dr.splice(k,1)}else nb.col=bagCol(nb.items);return}tk0(nb,i)};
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
globalThis.EXTRAS={RL,mkRelic,dropRelic,fxs,dropEggBag,affix,AF,petFrame};
})();
