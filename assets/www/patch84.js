// patch84.js (1.0.84): Amazon has her own ability (Javelin Volley instead of the Archer's Bone Nova); the Mystic ability now hurts enemies and scales with ability power; stacked dungeon doors are merged into one; bags that players drop are shown to everyone nearby (needs the updated server); dungeon bosses hit harder and add a periodic extra attack.
(function(){'use strict';
if(typeof upd!=='function'||typeof ability!=='function'||typeof hurt!=='function'||typeof dr==='undefined'||typeof atkE!=='function'||typeof enterDungeon!=='function')return;
const online=()=>typeof NET!=='undefined'&&NET.st==='on'&&NET.ws&&NET.ws.readyState===1;
const meId=()=>(typeof NET!=='undefined'&&NET.me)?NET.me.id:0;
// ---------- Mystic: stasis hurts, stops enemy attacks, roots and slows bosses, and costs much more mana
const ST={R:160,mob:2.2,root:3,slow:5,f:.5,lock:3.5,mp:70};
try{const my=CL.find(c=>c.role==='Mystic'&&c.ab);if(my&&my.ab.mp<ST.mp)my.ab=Object.assign({},my.ab,{mp:ST.mp})}catch(e){}
let lastNote=0;
const ab0=ability;
ability=function(){const m=P?P.mp:0,role=P&&P.c&&P.c.role;
 if(role==='Mystic'&&mode!=='nexus'&&P._stl>T){if(T-lastNote>1){lastNote=T;try{note('Stasis is recharging')}catch(e){}}return}
 const r=ab0.apply(this,arguments);
 try{if(role==='Mystic'&&P.mp<m-.5&&mode!=='nexus'){
  P._stl=T+ST.lock;
  const L=[];for(const e of en)if(!e.dead&&Math.hypot(e.x-P.x,e.y-P.y)<ST.R+(e.r||6)){L.push(e);
   if(e.boss){e.root=T+ST.root;e.aslow=T+ST.slow;e.dash=0;e.tl=0}else{e.stas=T+ST.mob;e.dash=0}}
  if(typeof dmgP==='function'&&typeof apP==='function'){const D=dmgP()*apP()*1.5;
   L.sort((a,b)=>Math.hypot(a.x-P.x,a.y-P.y)-Math.hypot(b.x-P.x,b.y-P.y));L.slice(0,14).forEach(e=>hurt(e,D))}
  fxr.push({x:P.x,y:P.y,r:ST.R,l:.5});burst(P.x,P.y,'#bfe6ff',26,110,2)}}catch(e){}
 return r};
if(typeof moveE==='function'){const mv0=moveE;moveE=function(e){if(e&&(e.stas>T||e.root>T))return;return mv0.apply(this,arguments)}}
const akS=atkE;
atkE=function(e){if(e&&e.stas>T)return;return akS.apply(this,arguments)};
function slowTimers(e,dt){const add=dt*ST.f;for(const k of Object.keys(e)){const v=e[k];if(typeof v!=='number'||!isFinite(v))continue;
 if(k==='cd'){if(v>0&&v<30)e[k]=v+add}else if(/^(n\d|nr|_xt|xt|tl|sz|[a-d]|h\d|sm)$/.test(k)&&v>T-.001&&v<T+60)e[k]=v+add}}
// ---------- doors: no two dungeon doors on top of each other
function dedupeDoors(){const L=[];for(let i=0;i<dr.length;i++)if(dr[i]&&dr[i].t==='dport')L.push(i);if(L.length<2)return;const kill=new Set();
 for(let a=0;a<L.length;a++){if(kill.has(L[a]))continue;for(let b=a+1;b<L.length;b++){if(kill.has(L[b]))continue;const A=dr[L[a]],B=dr[L[b]];
  if(Math.hypot(A.x-B.x,A.y-B.y)<=30){const keepA=!(B.net&&!A.net);kill.add(keepA?L[b]:L[a]);if(!keepA)break}}}
 if(kill.size)for(const i of [...kill].sort((x,y)=>y-x))dr.splice(i,1)}
// ---------- bags dropped by players are shared
const TB=new Map();let seq=0,sock=null;
const send=o=>{if(online())try{NET.ws.send(JSON.stringify(o))}catch(e){}};
const okItem=it=>!!it&&typeof it==='object'&&!it.set&&!it.ub;
function syncBags(){if(!online()||!P||scene!=='play')return;
 for(const b of dr){if(!b||b.t!=='bag'||!b.drp||b.sid||b.rbag)continue;
  if(!b.items||!b.items.length||!b.items.every(okItem)){b.sid='x';continue}
  b.sid=meId()+'-'+(++seq)+'-'+((Math.random()*1e6)|0);b.n0=b.items.length;TB.set(b.sid,b);
  send({t:'bd',id:b.sid,x:Math.round(b.x),y:Math.round(b.y),items:b.items,col:b.col||'white'})}
 for(const [id,b] of TB){if(dr.indexOf(b)<0){send({t:'bu',id,items:[]});TB.delete(id)}
  else if(b.items.length!==b.n0){b.n0=b.items.length;send({t:'bu',id,items:b.items})}}}
function onMsg(m){
 if(m.t==='bd'){if(m.from===meId()||!Array.isArray(m.items)||typeof m.id!=='string'||TB.has(m.id)||dr.length>400)return;
  const items=m.items.filter(okItem).slice(0,6);if(!items.length)return;
  const b={x:+m.x||0,y:+m.y||0,t:'bag',items,col:(typeof bagCol==='function'?bagCol(items):'white'),l:120,drp:1,rbag:1,sid:m.id,n0:items.length};dr.push(b);TB.set(m.id,b)}
 else if(m.t==='bu'){const b=TB.get(m.id);if(!b)return;const items=Array.isArray(m.items)?m.items.filter(okItem).slice(0,6):[];
  if(!items.length){const i=dr.indexOf(b);if(i>=0)dr.splice(i,1);TB.delete(m.id)}else{b.items=items;b.n0=items.length;if(typeof bagCol==='function')b.col=bagCol(items)}}}
function attach(){if(typeof NET==='undefined')return;const w=NET.ws;if(sock===w)return;sock=w;if(!w)return;
 w.addEventListener('message',ev=>{if(NET.ws!==w)return;let m;try{m=JSON.parse(ev.data)}catch(e){return}if(m&&(m.t==='bd'||m.t==='bu'))onMsg(m)})}
// ---------- dungeon bosses: stronger and with an extra attack
const BOSSUP={dmg:1.2,hp:1.12,spd:1.06,e1:5.2,e2:3.6};
function boost(e){if(e&&e.boss&&e.dun&&!e._up){e._up=1;e.dmg=Math.round(e.dmg*BOSSUP.dmg);e.mx=e.hp=Math.round(e.hp*BOSSUP.hp);e.spd=(e.spd||0)*BOSSUP.spd}}
const ed0=enterDungeon;
enterDungeon=function(){const r=ed0.apply(this,arguments);try{if(mode==='dungeon'){for(const e of en)boost(e);if(typeof DG!=='undefined'&&DG&&DG.pb)boost(DG.pb)}}catch(x){}return r};
const ak0=atkE;
atkE=function(e,d,a){const r=ak0.apply(this,arguments);
 try{if(!e||!e.boss||!e.dun||e.mirror||e.dead||mode!=='dungeon'||d>430||T<(e._xt||0))return r;
  const f=e.hp/(e.mx||e.hp||1);e._xt=T+(f<.5?BOSSUP.e2:BOSSUP.e1)*(.85+Math.random()*.3);
  const m=Math.round(e.dmg*.85),k=e._xk=((e._xk|0)+1+(Math.random()*2|0))%3;
  if(k===0){for(let i=0;i<5;i++)bul(eb,e.x,e.y,a+(i-2)*.06,185+i*6,m,{rg:420,col:'#ff5a5a',sz:4})}
  else if(k===1){const g=a+(Math.random()-.5)*.6;for(let i=0;i<28;i++){const an=i/28*6.2832;if(Math.abs(Math.atan2(Math.sin(an-g),Math.cos(an-g)))<.22)continue;bul(eb,e.x,e.y,an,105,m,{rg:420,col:'#ffb040',sz:4})}}
  else{e._xr=(e._xr||0)+.4;for(let i=0;i<12;i++)bul(eb,e.x,e.y,e._xr+i/12*6.2832,130,m,{rg:420,col:'#ff7ad8',sz:3})}}catch(x){}
 return r};
// ---------- Amazon: her ability is no longer the Archer's ring burst
try{const arch=CL.find(c=>c.role==='Archer'&&c.ab)||CL.find(c=>c.id==='skeleton'),am=CL.find(c=>/amazon/i.test((c.n||'')+' '+c.id+' '+(c.role||'')))||CL.find(c=>c.id==='huntress');
 if(arch&&am&&am!==arch&&am.ab&&am.ab.k===arch.ab.k&&typeof NEWAB!=='undefined'){
  am.ab={n:'Javelin Volley',mp:am.ab.mp||35,k:'amazon'};
  NEWAB.amazon=function(){const a=Math.atan2(P.ay,P.ax),D=dmgP()*apP()*1.3;let d=0;
   for(let s=8;s<=64;s+=8){if(!canMove(P.x-Math.cos(a)*s,P.y-Math.sin(a)*s,4))break;d=s}
   fxr.push({x:P.x,y:P.y,r:24,l:.3});if(d>0){P.x-=Math.cos(a)*d;P.y-=Math.sin(a)*d}P.hs=1.5;
   for(let i=-3;i<=3;i++)bul(pb,P.x,P.y,a+i*.09,300,D,{rg:210,col:'#e8b070',sz:4,pi:1});
   burst(P.x,P.y,'#e8b070',14,80,2)}}}catch(e){}
// ---------- frame hook
let tq=0;const u0=upd;
upd=function(dt){u0.apply(this,arguments);try{if(scene==='play')for(const e of en)if(e.aslow>T&&!e.dead)slowTimers(e,dt);attach();tq-=dt;if(tq<=0){tq=.25;if(scene==='play'){dedupeDoors();syncBags()}}}catch(e){}};
const dwS=typeof drawWeapon==='function'?drawWeapon:null;
if(dwS)drawWeapon=function(){dwS.apply(this,arguments);try{if(scene!=='play'||!P)return;ctx.save();for(const e of en){if(e.dead||!(e.stas>T||e.root>T))continue;const r=(e.r||6)+5;ctx.strokeStyle='rgba(190,230,255,'+(.6+.3*Math.sin(T*9))+')';ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(e.x,e.y,r,0,7);ctx.stroke();ctx.fillStyle='rgba(190,230,255,.18)';ctx.fill();if(e.root>T){ctx.strokeStyle='rgba(120,180,255,.8)';ctx.beginPath();ctx.moveTo(e.x-r,e.y+r*.6);ctx.lineTo(e.x+r,e.y+r*.6);ctx.stroke()}}ctx.restore()}catch(x){}};
globalThis.PATCH84={BOSSUP,dedupeDoors,TB};
})();
