// Shared realm mirrors with epoch-scoped recovery. No online solo fallback.
(function(){'use strict';
const C={sock:null,srv:false,protocol:0,ready:false,failed:false,area:'',ep:'',ids:[],defs:{},enterT:0,last:0,mir:new Map(),uploading:false,notified:false,connected:false};
const online=()=>typeof NET!=='undefined'&&NET.st==='on'&&NET.ws&&NET.ws.readyState===1;
const send=o=>{if(online())NET.ws.send(JSON.stringify(o))};
function area(){if(mode!=='realm'||typeof R==='undefined'||!R||!R.bio)return '';let h=0;for(let i=0;i<R.bio.length;i+=997)h=(h*31+R.bio[i])|0;return 'realm:'+(h>>>0).toString(36)+'.'+(globalThis.RINST||1)}
const block=()=>mode==='realm'&&typeof NET!=='undefined'&&(NET.st==='on'||NET.st==='connecting');
const pending=()=>block()&&!fresh();
const fresh=()=>online()&&mode==='realm'&&C.ready&&C.area===area()&&C.ep&&C.last>0&&performance.now()-C.last<1800;
let refreshAt=-Infinity,ackAt=-Infinity,serial=0;
function resetRealm(){C.ready=false;C.failed=false;C.area=area();C.ep='';C.ids=[];C.defs={};C.mir.clear();C.last=0;C.enterT=performance.now();C.notified=false;serial++;C.uploading=false;refreshAt=-Infinity;ackAt=-Infinity;if(Array.isArray(eb))eb.length=0;if(Array.isArray(en))en=en.filter(e=>!e.net)}
function fail(text){resetRealm();if(typeof enterNexus==='function')enterNexus();note(text)}
for(const n of ['spawn','spawnEv','spawnQuest','spawnTitan','spawnEvent']){const f=globalThis[n];if(typeof f==='function')globalThis[n]=function(){if(block())return;return f.apply(this,arguments)}}
for(const n of ['enterRealm','enterNexus','enterDungeon','exitDungeon']){const f=globalThis[n];if(typeof f==='function')globalThis[n]=function(){const r=f.apply(this,arguments);resetRealm();return r}}
async function gz(bytes){if(typeof CompressionStream==='undefined')return null;const cs=new CompressionStream('gzip'),w=cs.writable.getWriter();w.write(bytes);w.close();return new Uint8Array(await new Response(cs.readable).arrayBuffer())}
function b64(u8){let s='';for(let i=0;i<u8.length;i+=8192)s+=String.fromCharCode.apply(null,u8.subarray(i,i+8192));return btoa(s)}
async function upload(){if(C.uploading||!online()||mode!=='realm'||C.protocol!==2)return;const w=NET.ws,a=area(),token=++serial;C.uploading=true;
 const valid=()=>serial===token&&online()&&NET.ws===w&&area()===a;
 const emit=m=>{if(valid())w.send(JSON.stringify(Object.assign({a},m)))};
 try{const defs=EN.filter(e=>!e.boss&&!/^dm\d/.test(e.id)).map(e=>({id:e.id,hp:e.hp,spd:e.spd,dmg:e.dmg,xp:e.xp,mvt:e.mvt,atk:e.atk,t:e.t,r:e.r,pk:e.pk}));emit({t:'rdef',en:defs,bmon:typeof BMON!=='undefined'?BMON:{}});
  const gw=GW,cg=Math.floor(gw/8),bl=Math.ceil(gw*gw/8),raw=new Uint8Array(bl+2*cg*cg);
  for(let i=0;i<gw*gw;i++)if(blk[i])raw[i>>3]|=1<<(i&7);
  for(let y=0;y<cg;y++)for(let x=0;x<cg;x++){raw[bl+y*cg+x]=bio[y*8*gw+x*8];raw[bl+cg*cg+y*cg+x]=zone[y*8*gw+x*8]}
  let data=await gz(raw),isGz=true;if(!valid())return;if(!data){data=raw;isGz=false}
  const part=140000,n=Math.ceil(data.length/part);for(let i=0;i<n&&valid();i++){emit({t:'rmap',i,n,gw,cg,gz:isGz,d:b64(data.subarray(i*part,(i+1)*part))});await new Promise(r=>setTimeout(r,15))}
 }catch(e){if(valid())C.uploadError=String(e.message||e).slice(0,120)}finally{if(serial===token)C.uploading=false}}
function defOf(id){if(!C.defs[id])C.defs[id]=(/^[HTE]:/.test(String(id))?(globalThis.CHAMPDEF||{})[id]:EN.find(e=>e.id===id&&!e.stub))||null;return C.defs[id]}
function snapshot(list){if(!Array.isArray(list)||list.length>2000||list.some(q=>!Array.isArray(q)||q.length<5||!Number.isInteger(q[0])||q[0]<=0||!Number.isInteger(q[1])||!defOf(C.ids[q[1]])||!q.slice(2,5).every(Number.isFinite)))return false;
 const seen=new Set();if(list.some(q=>seen.has(q[0])||!seen.add(q[0])))return false;
 C.mir.clear();for(const e of en)if(e.net)C.mir.set(e.net,e);
 for(const q of list){const id=q[0],d=defOf(C.ids[q[1]]);let e=C.mir.get(id);
  if(!e){e=Object.assign({},d,{x:q[2],y:q[3],mx:d.hp,hp:d.hp*q[4]/100,cd:99,st:0,bn:0,hf:0,ph:Math.random()*6,mvt:'still',atk:'none',spd:0,net:id,tx:q[2],ty:q[3]});en.push(e);C.mir.set(id,e)}else{e.tx=q[2];e.ty=q[3];e.miss=0;e.hp=Math.max(1,e.mx*q[4]/100)}}
 for(const [id,e] of C.mir)if(!seen.has(id)){e.miss=(e.miss||0)+1;const far=P&&Math.hypot(e.x-P.x,e.y-P.y)>1300;if(e.miss<3&&!far)continue;const i=en.indexOf(e);if(i>=0)en.splice(i,1);C.mir.delete(id)}return true}
function same(m){return mode==='realm'&&m.a===area()&&m.a===C.area&&m.ep===C.ep&&!!C.ep}
function attach(){const w=NET.ws;if(C.sock===w)return;C.sock=w;C.srv=false;C.protocol=0;resetRealm();if(!w)return;
 w.addEventListener('message',ev=>{if(NET.ws!==w)return;let m;try{m=JSON.parse(ev.data)}catch(e){return}
  if(m.t==='rsrv'){C.srv=true;C.protocol=m.realmProtocol===2?2:0;return}
  if(m.t==='rneed'){if(m.a===area())upload();return}
  if(m.t==='rready'){if(mode!=='realm'||m.a!==area()||typeof m.ep!=='string'||!m.ep||!Array.isArray(m.ids)||m.ids.some(id=>typeof id!=='string'))return;
   if(C.area!==m.a||C.ep!==m.ep){resetRealm();C.area=m.a;C.ep=m.ep}C.ids=m.ids;C.defs={};C.ready=true;return}
  if(!same(m)||!C.ready)return;
  if(m.t==='rs'){if(!snapshot(m.e))return;C.last=performance.now();if(C.last-ackAt>=500){ackAt=C.last;send({t:'rack',a:C.area,ep:C.ep})}if(!C.notified){C.notified=true;note('SHARED REALM: synchronized')}return}
  if(!fresh())return;
  if(m.t==='rk'){for(const e of en)if(e.net===m.i){e.net=0;if(m.w===1||m.w===true){e.hp=1;h0(e,5)}else e.dead=1;break}C.mir.delete(m.i);if(m.w===3&&globalThis.shareXp)shareXp(m.xp,m.x,m.y)}
  if(m.t==='rb'&&Array.isArray(m.b))for(const b of m.b)bul(eb,b[0],b[1],b[2],b[3],b[4],{rg:b[5],col:b[6]>=5?'#fb6':'#f77',sz:b[6]||3})
 })}
const h0=hurt;hurt=function(e,d){if(block()&&!fresh())return;if(e&&e.net&&!e.dead&&C.ready){const hp=e.hp;e.hp=1e12;try{h0(e,d)}finally{e.hp=Math.max(1,hp-d)}if(d>=1)send({t:'rhit',a:C.area,ep:C.ep,i:e.net,d:Math.round(d)});return}return h0.apply(this,arguments)};
const hp0=hitP;hitP=function(){if(block()&&!fresh())return;return hp0.apply(this,arguments)};
const u0=upd;upd=function(dt){const on=online();if(C.connected&&!on&&mode==='realm'){C.connected=false;fail('Connection lost. Returned to Nexus safely.');return}if(typeof NET!=='undefined'&&NET.ws!==C.sock)attach();C.connected=on;
 const a=area();if(a!==C.area)resetRealm();if(on&&a){if(C.srv&&C.protocol!==2){fail('Matching realm-recovery server update required.');return}if(!fresh()&&performance.now()-refreshAt>2000){refreshAt=performance.now();send({t:'rrefresh',a})}en=en.filter(e=>e.net||e.pet||e.ally);if(!fresh())eb.length=0;if((!C.last&&performance.now()-C.enterT>12000)||(C.last&&performance.now()-C.last>5000)){fail('Realm synchronization stopped. Returned to Nexus safely.');return}}
 const r=u0.apply(this,arguments);if(on&&a)en=en.filter(e=>e.net||e.pet||e.ally);if(C.ready&&mode!=='realm')resetRealm();if(fresh()){const k=Math.min(1,dt*14);for(const e of en)if(e.net){e.x+=(e.tx-e.x)*k;e.y+=(e.ty-e.y)*k}}return r};
globalThis.COOP={C,online,pending,block,fresh,area};
})();
