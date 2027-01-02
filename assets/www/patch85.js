// patch85.js (1.0.85): player-dropped bags look like a chest; the player running a shared dungeon sends a boss beacon through the server so everyone in the dungeon always has the boss on screen (players who miss it ask for it again); late arrivals also see bags that are already on the ground.
(function(){'use strict';
if(typeof upd!=='function'||typeof drawWeapon!=='function'||typeof dr==='undefined')return;
const online=()=>typeof NET!=='undefined'&&NET.st==='on'&&NET.ws&&NET.ws.readyState===1;
const meId=()=>(typeof NET!=='undefined'&&NET.me)?NET.me.id:0;
const send=o=>{if(online())try{NET.ws.send(JSON.stringify(o))}catch(e){}};
const DS=()=>globalThis.DSHARE&&DSHARE.D;
const isHost=()=>{const D=DS();return !!(D&&D.on&&D.host&&D.host===meId())};
const isGuest=()=>{const D=DS();return !!(D&&D.on&&D.host&&D.host!==meId())};
function bossDef(id){if(typeof DUN==='undefined')return null;for(const d of DUN)if(d&&d.boss&&d.boss.id===id)return d.boss;return null}
// ---------- chest look for bags that players dropped
function chest(x,y,col,t){const g=ctx;g.save();const p=.5+.5*Math.sin(t*4+x);
 g.globalAlpha=.22+.18*p;g.fillStyle=col||'#fff';g.beginPath();g.ellipse(x,y+1,11,7,0,0,7);g.fill();g.globalAlpha=1;
 g.fillStyle='#000';g.fillRect(x-7,y-5,14,11);
 g.fillStyle='#7a4a1e';g.fillRect(x-6,y-1,12,6);
 g.fillStyle='#a86e30';g.fillRect(x-6,y-4,12,4);
 g.fillStyle='#c8904a';g.fillRect(x-6,y-4,12,1);
 g.fillStyle='#e8c040';g.fillRect(x-6,y-1,12,1);g.fillRect(x-4,y-4,1,9);g.fillRect(x+3,y-4,1,9);
 g.fillStyle='#fff6b0';g.fillRect(x-1,y-2,2,3);g.fillStyle='#000';g.fillRect(x,y-1,1,1);
 g.restore()}
const dw0=drawWeapon;
drawWeapon=function(){dw0.apply(this,arguments);try{if(scene!=='play'||!P)return;for(const b of dr){if(!b||b.t!=='bag'||!b.drp)continue;if(Math.abs(b.x-P.x)>320||Math.abs(b.y-P.y)>240)continue;chest(Math.round(b.x),Math.round(b.y),b.col,T)}}catch(e){}};
// ---------- boss beacon for shared dungeons
const killed=new Set();let sock=null,bt=0,qt=0,sentAlive=new Set(),wasOn=false;
function ensure(q){if(mode!=='dungeon')return;const i=q[0];if(killed.has(i))return;const def=bossDef(q[1]);if(!def)return;
 let e=en.find(z=>z.dnet===i);
 if(e){if(!e.boss){e.boss=1;e.dun=1;e.r=def.r;e.k=def.k;e.n=def.n;e.t=def.t}
  if(e.mirror&&!e.dead){e.tx=q[2];e.ty=q[3];e.hp=Math.max(1,(e.mx||def.hp)*q[4]/100)}return}
 if(en.some(z=>z.boss&&z.id===q[1]&&!z.dead))return;
 const up=(globalThis.PATCH84&&PATCH84.BOSSUP)||{hp:1},mx=Math.round(def.hp*(up.hp||1));
 e=Object.assign({},def,{x:q[2],y:q[3],mx,hp:Math.max(1,mx*q[4]/100),cd:99,st:0,bn:0,hf:0,ph:Math.random()*6,dnet:i,tx:q[2],ty:q[3],_up:1});
 e._ai={mvt:def.mvt,atk:def.atk,spd:def.spd};e.mvt='still';e.atk='none';e.spd=0;e.mirror=1;en.push(e)}
function onMsg(m){
 if(m.t==='xb'&&isGuest()&&Array.isArray(m.b)){for(const q of m.b)if(Array.isArray(q)&&q.length>=5)ensure(q)}
 else if(m.t==='xk'&&isGuest()){const i=m.i|0;killed.add(i);setTimeout(()=>{try{const e=en.find(z=>z.dnet===i);if(e&&e.mirror&&!e.dead&&killed.has(i))e.dead=1}catch(x){}},2500)}}
function attach(){if(typeof NET==='undefined')return;const w=NET.ws;if(sock===w)return;sock=w;if(!w)return;
 w.addEventListener('message',ev=>{if(NET.ws!==w)return;let m;try{m=JSON.parse(ev.data)}catch(e){return}if(m&&(m.t==='xb'||m.t==='xk'))onMsg(m)})}
function beacon(dt){const on=online()&&mode==='dungeon'&&scene==='play';
 if(!on){killed.clear();sentAlive.clear();wasOn=false;return}
 const D=DS();if(!D||!D.on||!D.host)return;
 if(isHost()){bt-=dt;if(bt>0)return;bt=1;const b=[],alive=new Set();
  for(const e of en)if(e.boss&&e.dun&&!e.dead&&!e.mirror){if(!e.dnet)e.dnet=++D.ids;alive.add(e.dnet);b.push([e.dnet,e.id,Math.round(e.x),Math.round(e.y),Math.max(1,Math.round(e.hp/(e.mx||e.hp||1)*100))])}
  for(const i of sentAlive)if(!alive.has(i))send({t:'xk',i});
  sentAlive=alive;if(b.length)send({t:'xb',b})}
 else{if(!wasOn){wasOn=true;qt=1.5}qt-=dt;if(qt<=0){qt=5;if(!en.some(z=>z.boss&&!z.dead))send({t:'xq'})}}}
const u0=upd;
upd=function(dt){u0.apply(this,arguments);try{attach();beacon(dt)}catch(e){}};
globalThis.PATCH85={chest,killed};
})();
