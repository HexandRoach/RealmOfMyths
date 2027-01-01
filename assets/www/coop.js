// Shared realm monsters: the server runs the monsters, this module mirrors them and sends hits.
(function(){
'use strict';
const C={sock:null,srv:false,ready:false,failed:false,area:'',ids:[],defs:{},enterT:0,mir:new Map(),uploading:false,notified:false};
const online=()=>typeof NET!=='undefined'&&NET.st==='on'&&NET.ws&&NET.ws.readyState===1;
const send=o=>{if(online())NET.ws.send(JSON.stringify(o))};
function worldHash(){if(typeof R==='undefined'||!R||!R.bio)return 'x';let h=0;for(let i=0;i<R.bio.length;i+=997)h=(h*31+R.bio[i])|0;return (h>>>0).toString(36)}
const area=()=>mode==='realm'?'realm:'+worldHash()+'.'+(globalThis.RINST||1):'';
const pending=()=>online()&&mode==='realm'&&C.srv&&!C.ready&&!C.failed;
const block=()=>mode==='realm'&&online()&&C.srv&&!C.failed&&(C.ready||performance.now()-C.enterT<15000);
function resetRealm(){C.ready=false;C.failed=false;C.area='';C.mir.clear();C.enterT=performance.now();C.notified=false}
// ---- block local spawning while the server runs the monsters
for(const n of['spawn','spawnEv','spawnQuest','spawnTitan','spawnEvent']){if(typeof globalThis[n]==='function'){const f=globalThis[n];globalThis[n]=function(){if(block())return;return f.apply(this,arguments)}}}
for(const n of['enterRealm','enterNexus','enterDungeon','exitDungeon']){if(typeof globalThis[n]==='function'){const f=globalThis[n];globalThis[n]=function(){const r=f.apply(this,arguments);resetRealm();return r}}}
// ---- upload map and monster table when the server asks
async function gz(bytes){if(typeof CompressionStream==='undefined')return null;const cs=new CompressionStream('gzip'),w=cs.writable.getWriter();w.write(bytes);w.close();return new Uint8Array(await new Response(cs.readable).arrayBuffer())}
function b64(u8){let s='';for(let i=0;i<u8.length;i+=8192)s+=String.fromCharCode.apply(null,u8.subarray(i,i+8192));return btoa(s)}
async function upload(){if(C.uploading||mode!=='realm')return;C.uploading=true;
 try{const defs=EN.filter(e=>!e.boss&&!/^dm\d/.test(e.id)).map(e=>({id:e.id,hp:e.hp,spd:e.spd,dmg:e.dmg,xp:e.xp,mvt:e.mvt,atk:e.atk,t:e.t,r:e.r,pk:e.pk}));
  send({t:'rdef',en:defs,bmon:typeof BMON!=='undefined'?BMON:{}});
  const gw=GW,cg=Math.floor(gw/8),blkLen=Math.ceil(gw*gw/8),raw=new Uint8Array(blkLen+2*cg*cg);
  for(let i=0;i<gw*gw;i++)if(blk[i])raw[i>>3]|=1<<(i&7);
  for(let y=0;y<cg;y++)for(let x=0;x<cg;x++){raw[blkLen+y*cg+x]=bio[y*8*gw+x*8];raw[blkLen+cg*cg+y*cg+x]=zone[y*8*gw+x*8]}
  let data=await gz(raw),isGz=true;if(!data){data=raw;isGz=false}
  const part=140000,n=Math.ceil(data.length/part);
  for(let i=0;i<n;i++){send({t:'rmap',i,n,gw,cg,gz:isGz,d:b64(data.subarray(i*part,(i+1)*part))});await new Promise(r=>setTimeout(r,15))}
 }catch(e){}finally{C.uploading=false}}
// ---- server messages
function defOf(id){if(!C.defs[id])C.defs[id]=(String(id).startsWith('H:')?(globalThis.CHAMPDEF||{})[id]:EN.find(e=>e.id===id))||null;return C.defs[id]}
function onSnapshot(list){if(!C.ready||mode!=='realm')return;
 C.mir.clear();for(const e of en)if(e.net)C.mir.set(e.net,e);
 const seen=new Set();
 for(const q of list){const id=q[0],d=defOf(C.ids[q[1]]);if(!d)continue;seen.add(id);let e=C.mir.get(id);
  if(!e){e=Object.assign({},d,{x:q[2],y:q[3],mx:d.hp,hp:d.hp*q[4]/100,cd:99,st:0,bn:0,hf:0,ph:Math.random()*6,mvt:'still',atk:'none',spd:0,net:id,tx:q[2],ty:q[3]});en.push(e);C.mir.set(id,e)}
  else{e.tx=q[2];e.ty=q[3];e.miss=0;e.hp=Math.max(1,e.mx*q[4]/100)}}
 for(const [id,e] of C.mir)if(!seen.has(id)){e.miss=(e.miss||0)+1;const far=typeof P!=='undefined'&&P&&Math.hypot(e.x-P.x,e.y-P.y)>1300;if(e.miss<3&&!far)continue;const i=en.indexOf(e);if(i>=0)en.splice(i,1);C.mir.delete(id)}}
function onKill(m){for(const e of en)if(e.net===m.i){e.net=0;if(m.w===1||m.w===true){e.hp=1;hurt(e,5)}else{e.dead=1}break}C.mir.delete(m.i);if(m.w===3&&globalThis.shareXp)shareXp(m.xp,m.x,m.y)}
function onBullets(list){if(mode!=='realm')return;for(const b of list)bul(eb,b[0],b[1],b[2],b[3],b[4],{rg:b[5],col:b[6]>=5?'#fb6':'#f77',sz:b[6]||3})}
function attach(){const w=NET.ws;if(C.sock===w)return;C.sock=w;C.srv=false;resetRealm();if(!w)return;
 w.addEventListener('message',ev=>{if(NET.ws!==w)return;let m;try{m=JSON.parse(ev.data)}catch(e){return}
  switch(m.t){
   case'rsrv':C.srv=true;break;
   case'rneed':upload();break;
   case'rready':if(mode==='realm'){C.ids=m.ids||[];C.defs={};if(!C.ready){C.ready=true;C.area=area();en=en.filter(e=>e.net);eb.length=0;if(!C.notified){C.notified=true;note('SHARED REALM: monsters are now shared')}}}break;
   case'rs':onSnapshot(m.e||[]);break;
   case'rk':onKill(m);break;
   case'rb':onBullets(m.b||[]);break}})}
// ---- hits go to the server
const h0=hurt;hurt=function(e,d){
 if(e&&e.net&&!e.dead&&C.ready){const hp=e.hp;e.hp=1e12;try{h0(e,d)}finally{e.hp=Math.max(1,hp-d)}if(d>=1)send({t:'rhit',i:e.net,d:Math.round(d)});return}
 return h0(e,d)};
// ---- per frame
const u0=upd;upd=function(dt){u0(dt);if(typeof NET!=='undefined'&&NET.ws!==C.sock)attach();
 if(C.ready&&mode!=='realm'){resetRealm()}
 if(!C.ready&&!C.failed&&mode==='realm'&&C.srv&&online()&&performance.now()-C.enterT>15000){C.failed=true;note('Shared monsters unavailable - playing solo monsters')}
 if(C.ready){const k=Math.min(1,dt*14);for(const e of en)if(e.net){e.x+=(e.tx-e.x)*k;e.y+=(e.ty-e.y)*k}}};
globalThis.COOP={C,online,pending,block};
})();
