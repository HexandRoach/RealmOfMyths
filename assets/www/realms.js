// realms.js (1.0.39): several realm instances like RotMG. The Nexus gate opens a realm list (name, players, score); a realm fills a score meter as monsters die, then closes and everyone is sent back to the Nexus.
(function(){
'use strict';
if(typeof NET==='undefined'||typeof panel==='undefined'||typeof hud==='undefined'||typeof enterRealm!=='function')return;
globalThis.RINST=globalThis.RINST||1;
const RL=globalThis.RL={list:[],h:'',at:0,closeAt:0,dead:new Set(),sel:0,sock:null,poll:0,forced:0,t0:0};
const online=()=>NET.st==='on'&&NET.ws&&NET.ws.readyState===1;
const send=o=>{if(online())NET.ws.send(JSON.stringify(o))};
function hash(){if(typeof R==='undefined'||!R||!R.bio)return'x';let h=0;for(let i=0;i<R.bio.length;i+=997)h=(h*31+R.bio[i])|0;return(h>>>0).toString(36)}
const fresh=()=>RL.h===hash()&&Date.now()-RL.at<9000;
const mine=()=>fresh()?RL.list.find(r=>r.n===globalThis.RINST):null;
const er0=enterRealm;
enterRealm=function(){if(RL.forced||mode!=='nexus'||!online()){RL.forced=0;return er0.apply(this,arguments)}openPick()};
RL.enter=function(n){globalThis.RINST=online()?(n|0)||1:1;RL.forced=1;ui=null;try{enterRealm()}finally{RL.forced=0}};
function openPick(){if(ui)return;ui='realmpick';RL.sel=0;RL.poll=0;RL.t0=Date.now()}
function onMsg(m){
 if(m.t==='rl'&&Array.isArray(m.l)){RL.list=m.l;RL.h=String(m.h||'');RL.at=Date.now();
  if(mode==='realm'&&RL.h===hash()){const me=m.l.find(r=>r.n===globalThis.RINST);if(!me||me.st==='closed')RL.dead.add(globalThis.RINST);else if(me.st==='closing'&&me.left>0)RL.closeAt=Date.now()+me.left*1000}}
 else if(m.t==='rcl'){RL.closeAt=Date.now()+(+m.left||120)*1000;if(mode==='realm')note('REALM CLOSING: '+(m.name||'this realm')+' - return to the Nexus within '+Math.round(+m.left||120)+'s')}
 else if(m.t==='revac'){if(mode==='realm')RL.dead.add(globalThis.RINST)}}
function attach(){const w=NET.ws;if(RL.sock===w)return;RL.sock=w;RL.list=[];if(!w)return;w.addEventListener('message',ev=>{if(NET.ws!==w)return;try{onMsg(JSON.parse(ev.data))}catch(e){}})}
const rowsOf=()=>fresh()?RL.list:[];
function pickUI(){const p=panel('CHOOSE A REALM'),x=p.x+10,w=p.w-20,L=rowsOf();
 if(!L.length)txt('Asking the server for open realms...',x,p.y+54,10,'#fc6');
 const rh=30,y0=p.y+40,per=Math.max(1,Math.floor((p.h-80)/rh));
 L.slice(0,per).forEach((r,i)=>{const y=y0+i*rh,full=r.p>=r.cap,closing=r.st!=='open',ok=!full&&!closing;
  ctx.fillStyle=i===RL.sel?'#3a2a58':'#201a2e';ctx.fillRect(x,y,w,rh-4);ctx.strokeStyle=ok?'#6a4aa0':'#444';ctx.strokeRect(x+.5,y+.5,w-1,rh-5);
  txt((i+1)+'. '+r.name,x+8,y+13,11,ok?'#fff':'#888');
  txt(r.p+'/'+r.cap+' players  -  '+(closing?'CLOSING':full?'FULL':'realm score '+r.sc+'%'),x+8,y+24,8,closing?'#f88':full?'#fc6':'#9c9');
  ctx.globalAlpha=ok?1:.4;button(x+w-70,y+4,62,20,'ENTER',()=>{if(ok)RL.enter(r.n)},'#2a6a3a');ctx.globalAlpha=1});
 button(x,p.y+p.h-30,70,22,'BACK',()=>{ui=null},'#3a2a52');
 txt('Keys 1-9 pick a realm, Esc closes. Controller: D-pad, A enter, B back.',x+80,p.y+p.h-15,8,'#889')}
function meter(){if(mode!=='realm'||!online())return;const me=mine();if(!me)return;
 const w=Math.min(200,W-20),x=Math.round((W-w)/2),y=4,closing=me.st==='closing'||RL.closeAt>Date.now();
 ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle='rgba(10,8,18,.7)';ctx.fillRect(x,y,w,12);ctx.fillStyle=closing?'#e0503a':'#7a5ad0';ctx.fillRect(x+1,y+1,(w-2)*Math.min(1,(closing?100:me.sc)/100),10);
 const left=Math.max(0,Math.ceil((RL.closeAt-Date.now())/1000));
 txt(closing?'REALM CLOSING '+Math.floor(left/60)+':'+String(left%60).padStart(2,'0'):me.name+'  '+me.sc+'%',x+w/2,y+9,8,'#fff','center')}
const sh0=shopUI;shopUI=function(){if(ui==='realmpick')return;return sh0.apply(this,arguments)};
const h0=hud;hud=function(){h0.apply(this,arguments);if(scene!=='play'||!P)return;if(ui==='realmpick'){try{pickUI()}catch(e){}}else{try{meter()}catch(e){}}};
addEventListener('keydown',e=>{if(ui!=='realmpick')return;e.stopImmediatePropagation();e.preventDefault();const L=rowsOf(),k=e.key;
 if(k==='Escape')ui=null;else if(k==='ArrowDown')RL.sel=Math.min(L.length-1,RL.sel+1);else if(k==='ArrowUp')RL.sel=Math.max(0,RL.sel-1);
 else if(k==='Enter'||/^[1-9]$/.test(k)){const r=L[/^[1-9]$/.test(k)?+k-1:RL.sel];if(r&&r.st==='open'&&r.p<r.cap)RL.enter(r.n)}},true);
let prev=[];function pad(){const gp=(navigator.getGamepads?navigator.getGamepads():[])||[];let p=null;for(const g of gp)if(g&&g.connected){p=g;break}if(!p)return;
 const b=i=>!!(p.buttons[i]&&(p.buttons[i].pressed||p.buttons[i].value>.5)),d=i=>b(i)&&!prev[i],L=rowsOf();
 if(d(1))ui=null;else if(d(13))RL.sel=Math.min(L.length-1,RL.sel+1);else if(d(12))RL.sel=Math.max(0,RL.sel-1);else if(d(0)){const r=L[RL.sel];if(r&&r.st==='open'&&r.p<r.cap)RL.enter(r.n)}
 prev=p.buttons.map((_,i)=>b(i))}
const u0=upd;upd=function(dt){u0(dt);if(NET.ws&&NET.ws!==RL.sock)attach();
 if(ui==='realmpick'){if(scene!=='play'||mode!=='nexus'||!online()){ui=null}else{
   if(Date.now()-RL.poll>2000){RL.poll=Date.now();send({t:'rlq',h:hash()})}
   if(!fresh()&&Date.now()-RL.t0>3500){note('Realm list unavailable - entering the default realm');RL.enter(1)}else pad()}}
 else{if(mode==='realm'&&online()&&Date.now()-RL.poll>5000){RL.poll=Date.now();send({t:'rlq',h:hash()})}prev=[]}
 if(mode==='realm'&&scene==='play'&&RL.dead.has(globalThis.RINST)){RL.dead.delete(globalThis.RINST);RL.closeAt=0;note('This realm has been sealed. Returning to the Nexus.');enterNexus()}};
})();
