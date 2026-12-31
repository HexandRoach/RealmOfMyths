// mpsync.js: other players' facing, shots, shared loot bags (brown, purple, blue) and shared dungeon portals.
(function(){
'use strict';
const online=()=>typeof NET!=='undefined'&&NET.st==='on'&&NET.ws&&NET.ws.readyState===1;
const send=o=>{if(online())NET.ws.send(JSON.stringify(o))};
const PUB=new Set(['brown','purple','blue']);
let seq=0,sock=null,shotT=0,shotN=30;const rp=[];
const newId=()=>(NET.me?NET.me.id:0)+'-'+(++seq)+'-'+(Date.now()%1e6);
// my shots, shown to nearby players
const bul0=bul;bul=function(L,x,y,a,v,d,o){const r=bul0.apply(this,arguments);
 if(L===pb&&o&&online()&&scene==='play'){const now=performance.now();shotN=Math.min(30,shotN+(now-shotT)/1000*25);shotT=now;if(shotN>=1){shotN--;send({t:'sh',x,y,a,v,rg:o.rg||300,col:o.col||'#fff',sz:o.sz||3,pi:o.pi?1:0})}}
 return r};
// bag changes are shared
const take0=takeItem;takeItem=function(nb,i){const r=take0.apply(this,arguments);if(nb&&nb.net)send({t:'bs',id:nb.net,items:nb.items});return r};
function attach(){const w=NET.ws;if(sock===w)return;sock=w;if(!w)return;
 w.addEventListener('message',ev=>{if(NET.ws!==w)return;let m;try{m=JSON.parse(ev.data)}catch(e){return}
  if(m.t==='sh'){if(pb.length<400){const r=NET.R&&NET.R[m.i];bul0(pb,m.x,m.y,m.a,m.v,0,{rg:m.rg,col:m.col,sz:m.sz,pi:m.pi?1:0,rem:1,hero:r&&r.h||undefined})}}
  else if(m.t==='bg'&&(mode==='realm'||mode==='dungeon')){if(!dr.some(d=>d.net===m.id))dr.push({x:m.x,y:m.y,t:'bag',items:m.items,col:m.col,l:m.l,net:m.id,rem:1})}
  else if(m.t==='bs'){const d=dr.find(q=>q.net===m.id&&q.t==='bag');if(d){if(m.items.length){d.items=m.items;d.col=bagCol(m.items)}else d.l=0}}
  else if(m.t==='dp'&&mode==='realm'){if(!dr.some(d=>d.net===m.id))dr.push({x:m.x,y:m.y,t:'dport',k:m.k,g:m.g||undefined,f:m.f?1:undefined,l:m.l,net:m.id,rem:1})}})}
const u0=upd;upd=function(dt){u0(dt);if(typeof NET==='undefined')return;if(NET.ws!==sock)attach();
 for(let i=rp.length-1;i>=0;i--){const b=rp[i];b.x+=b.vx*dt;b.y+=b.vy*dt;b.life-=dt;if(b.life<=0||(typeof wallAt==='function'&&wallAt(b.x,b.y)))rp.splice(i,1)}
 if(!online()||scene!=='play'||(mode!=='realm'&&!(mode==='dungeon'&&globalThis.DSHARE&&DSHARE.D.on&&DSHARE.D.host)))return;
 for(const d of dr){if(d.net||d.sh)continue;
  if(d.t==='dport'){d.net=newId();send({t:'dp',id:d.net,x:d.x,y:d.y,k:d.k,g:d.g,f:d.f,l:d.l})}
  else if(d.t==='bag'){if(PUB.has(d.col)&&!d.drp){d.net=newId();send({t:'bg',id:d.net,x:d.x,y:d.y,col:d.col,items:d.items,l:d.l})}else d.sh=1}}};
globalThis.MPSYNC={rp};
const dw0=drawWeapon;drawWeapon=function(){dw0.apply(this,arguments);if(!rp.length||scene!=='play')return;
 for(const b of rp){const z=b.sz||3;ctx.save();ctx.translate(b.x,b.y);ctx.rotate(b.a);ctx.fillStyle='#000';ctx.fillRect(-z*1.8-1,-z*.8-1,z*3.6+2,z*1.6+2);ctx.fillStyle=b.col;ctx.fillRect(-z*1.8,-z*.8,z*3.6,z*1.6);ctx.restore()}};
})();
