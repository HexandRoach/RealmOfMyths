// bosses.js (1.0.57): Titans and the realm event bosses are run by the server, so every player in a realm sees, fights and is hurt by the same ones.
(function(){'use strict';
if(typeof COOP==='undefined'||typeof upd!=='function'||typeof hurt!=='function'||typeof TT==='undefined'||typeof TD==='undefined'||typeof TZ==='undefined'||typeof EVB==='undefined'||!globalThis.CHAMPDEF)return;
const C=COOP.C,active=()=>COOP.online()&&C.srv;
TD.forEach((D,i)=>{CHAMPDEF['T:'+i]={id:D.id,tid:D.id,n:D.n,hp:D.hp,spd:0,dmg:D.dmg,xp:3000,mvt:'still',atk:'none',t:3,r:18,k:2.3,boss:1,tt2:1,lc:0,lv:20}});
EVB.forEach((b,i)=>{CHAMPDEF['E:'+i]=Object.assign({},b)});
const B={sock:null,cleared:new Set(),in:false,t0:0,sent:0,proxy:null};
function clearArena(cx,cy){const tx=cx/TS|0,ty=cy/TS|0;for(let dy=-14;dy<=14;dy++)for(let dx=-14;dx<=14;dx++){if(dx*dx+dy*dy>200)continue;const X=tx+dx,Y=ty+dy;if(X<1||Y<1||X>=GW-1||Y>=GW-1)continue;const i=Y*GW+X;if(bio[i]>=2&&bio[i]!==5){obs[i]=0;blk[i]=0}}}
function onMsg(m){if(mode!=='realm')return;
 if(m.t==='rz'&&m.z&&typeof m.z.k==='string'){if(TZ.length<80)TZ.push(Object.assign({},m.z));return}
 if(m.t==='rnote'){note(String(m.s||'').slice(0,80));shake=Math.max(shake,.5);return}
 if(m.t==='rbt'){const q=(m.l||[]).find(x=>x[0]==='t');if(!q){B.proxy=null;TT.cur=null;return}
  const D=TD[q[2]];if(!D)return;if(!B.cleared.has(q[1])){B.cleared.add(q[1]);clearArena(q[7],q[8])}
  let p=B.proxy;if(!p||p.sid!==q[1])p=B.proxy={sid:q[1],tid:D.id,n:D.n,mx:D.hp,dead:0,boss:1,tt2:1,proxy:1};
  p.x=q[3];p.y=q[4];p.hp=D.hp*q[5]/100;p.inv=q[6]?3:0;p.cx=q[7];p.cy=q[8];p.pull=q[9];TT.cur=p}}
function attach(){const w=NET.ws;if(B.sock===w)return;B.sock=w;if(!w)return;
 w.addEventListener('message',ev=>{if(NET.ws!==w)return;let m;try{m=JSON.parse(ev.data)}catch(e){return}if(m.t==='rz'||m.t==='rnote'||m.t==='rbt')onMsg(m)})}
const h1=hurt;hurt=function(e,d){const was=!!(e&&e.dead);const r=h1.apply(this,arguments);if(e&&e.tt2&&!was&&e.dead&&!e.lootd){e.lootd=1;try{titanLoot(e)}catch(x){}}return r};
const u0=upd;upd=function(dt){const sh=mode==='realm'&&active();if(sh){TT.t=999;if(B.proxy&&!TT.cur)TT.cur=B.proxy}else if(B.proxy){B.proxy=null;B.cleared.clear()}
 u0(dt);if(typeof NET!=='undefined'&&NET.ws!==B.sock)attach();
 if(sh&&NET.ws&&NET.ws.readyState===1&&typeof R!=='undefined'&&R.SX!==undefined){const n=performance.now();if(!B.in){B.in=true;B.t0=n;B.sent=0}
  const due=[2800,7000,15000,32000];if(B.sent<due.length&&n-B.t0>due[B.sent]){B.sent++;NET.ws.send(JSON.stringify({t:'rpos',sx:Math.round(R.SX),sy:Math.round(R.SY),ev:EVB.map(b=>({id:b.id,n:b.n,hp:b.hp,spd:b.spd,dmg:b.dmg,xp:b.xp,mvt:b.mvt,atk:b.atk,r:b.r,fin:b.fin?1:0}))}))}}
 else B.in=false};
globalThis.BOSSES2={B,onMsg};
})();
