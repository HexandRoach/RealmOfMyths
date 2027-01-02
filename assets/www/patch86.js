// patch86.js (1.0.86): every player who uses the same dungeon door now gets the same dungeon (the type comes from the door, not from a random pick on each player's own game) and shares one copy of it; players now see the abilities other players use. When you cast, a small message goes through the server to the players in the same area, and they see a matching effect at your position (looks only, no damage).
(function(){'use strict';
if(typeof upd!=='function'||typeof ability!=='function'||typeof drawWeapon!=='function')return;
const online=()=>typeof NET!=='undefined'&&NET.st==='on'&&NET.ws&&NET.ws.readyState===1;
const meId=()=>(typeof NET!=='undefined'&&NET.me)?NET.me.id:0;
const send=o=>{if(online())try{NET.ws.send(JSON.stringify(o))}catch(e){}};
const LINE=new Set(['dash','cloud','charge','tp','amazon','haste']),CONE=new Set(['cleave','breath','tide','spears','bolt','vortex','web','trap','coil']),BIG=new Set(['stomp','stun','stasis','harvest','brand','rebirth','nova','bloodsun','ward','poison','drain','gale','counter','inspire','rage','heal','spirits']);
const RAD={nova:110,stomp:80,stun:130,stasis:130,harvest:130,brand:170,rebirth:110,bloodsun:120,ward:70,poison:120,drain:150,gale:110,counter:34,inspire:60,rage:30,heal:70,spirits:40};
const FX=[];let sock=null,tk=0;
function add(m){if(FX.length>40)FX.shift();FX.push({k:m.k,x:+m.x||0,y:+m.y||0,a:+m.a||0,c:/^#[0-9a-fA-F]{3,8}$/.test(String(m.c))?m.c:'#ffffff',t0:T,d:k2d(m.k)});try{if(typeof burst==='function')burst(+m.x||0,+m.y||0,FX[FX.length-1].c,10,70,2)}catch(e){}}
function k2d(k){return LINE.has(k)?.35:CONE.has(k)?.55:.5}
// ---------- every player gets the same dungeon from the same door
function hash(s){let h=2166136261;s=String(s);for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
const rank=d=>d.net?(d.snet?1:2):0;
function doors(){if(typeof dr==='undefined'||typeof DUN==='undefined'||typeof zoneAt!=='function')return;
 const L=[];for(let i=0;i<dr.length;i++)if(dr[i]&&dr[i].t==='dport')L.push(i);
 if(L.length>1){const kill=new Set();for(let a=0;a<L.length;a++){if(kill.has(L[a]))continue;for(let b=a+1;b<L.length;b++){if(kill.has(L[b]))continue;const A=dr[L[a]],B=dr[L[b]];
   if(Math.hypot(A.x-B.x,A.y-B.y)<=30){const keepA=rank(A)>=rank(B);kill.add(keepA?L[b]:L[a]);if(!keepA)break}}}
  if(kill.size)for(const i of [...kill].sort((x,y)=>y-x))dr.splice(i,1)}
 for(const d of dr){if(!d||d.t!=='dport'||d.kd)continue;const z=zoneAt(d.x,d.y),ok=[];DUN.forEach((D,j)=>{if(D.z<=z+1)ok.push(j)});if(!ok.length)continue;
  const key=d.net?'N'+d.net:'P'+Math.round(d.x/64)+','+Math.round(d.y/64);d.k=ok[hash(key)%ok.length];d.kd=1;
  if(!d.net){d.net='L'+hash(key).toString(36);d.snet=1}}}
const ed0=enterDungeon;
if(typeof enterDungeon==='function')enterDungeon=function(k){if(typeof DUN!=='undefined'&&!(DUN[k]))k=0;return ed0.call(this,k)};
// ---------- send my casts
const ab0=ability;
ability=function(){const m=P?P.mp:0;const r=ab0.apply(this,arguments);
 try{if(P&&P.c&&P.c.ab&&P.mp<m-.5&&mode!=='nexus'&&online()){const k=String(P.c.ab.k||'').replace(/[^a-z]/g,'').slice(0,12);
  if(k)send({t:'ab',k,h:String(P.c.id||'').slice(0,24),x:Math.round(P.x),y:Math.round(P.y),a:+Math.atan2(P.ay||0,P.ax||1).toFixed(2),c:(P.c.sh&&P.c.sh.col&&/^#[0-9a-fA-F]{3,8}$/.test(P.c.sh.col))?P.c.sh.col:'#ffffff'})}}catch(e){}
 return r};
// ---------- receive other players' casts
function attach(){if(typeof NET==='undefined')return;const w=NET.ws;if(sock===w)return;sock=w;if(!w)return;
 w.addEventListener('message',ev=>{if(NET.ws!==w)return;let m;try{m=JSON.parse(ev.data)}catch(e){return}if(m&&m.t==='ab'&&m.from!==meId()&&typeof m.k==='string')add(m)})}
const u0=upd;upd=function(dt){u0.apply(this,arguments);try{attach();if(scene==='play'&&(tk-=dt)<=0){tk=.25;doors()}for(let i=FX.length-1;i>=0;i--)if(T-FX[i].t0>FX[i].d+.05)FX.splice(i,1)}catch(e){}};
// ---------- draw
const dw0=drawWeapon;
drawWeapon=function(){dw0.apply(this,arguments);try{if(scene!=='play'||!P||!FX.length)return;ctx.save();
 for(const f of FX){if(Math.abs(f.x-P.x)>420||Math.abs(f.y-P.y)>320)continue;const p=Math.min(1,(T-f.t0)/f.d),al=1-p,ca=Math.cos(f.a),sa=Math.sin(f.a);
  ctx.strokeStyle=f.c;ctx.fillStyle=f.c;
  if(LINE.has(f.k)){ctx.lineCap='round';for(let j=0;j<3;j++){ctx.globalAlpha=al*(.6-j*.15);ctx.lineWidth=5-j*1.4;ctx.beginPath();ctx.moveTo(f.x-ca*(10+j*8),f.y-sa*(10+j*8));ctx.lineTo(f.x-ca*(10+j*8+70*(1-p)),f.y-sa*(10+j*8+70*(1-p)));ctx.stroke()}
   ctx.globalAlpha=al*.5;ctx.beginPath();ctx.arc(f.x,f.y,8+14*p,0,7);ctx.stroke()}
  else if(CONE.has(f.k)){const r=30+110*p;ctx.globalAlpha=al*.35;ctx.beginPath();ctx.moveTo(f.x,f.y);ctx.arc(f.x,f.y,r,f.a-.55,f.a+.55);ctx.closePath();ctx.fill();ctx.globalAlpha=al*.9;ctx.lineWidth=2;ctx.beginPath();ctx.arc(f.x,f.y,r,f.a-.55,f.a+.55);ctx.stroke()}
  else{const R=RAD[f.k]||90,r=R*(.25+.75*p);ctx.globalAlpha=al*.22;ctx.beginPath();ctx.arc(f.x,f.y,r,0,7);ctx.fill();ctx.globalAlpha=al*.9;ctx.lineWidth=2.5;ctx.beginPath();ctx.arc(f.x,f.y,r,0,7);ctx.stroke()}}
 ctx.restore()}catch(e){}};
globalThis.PATCH86={FX,add};
})();
