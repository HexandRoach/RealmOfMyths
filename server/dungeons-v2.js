// Coordinated dungeon protocol v2. Monster AI remains client-hosted.
'use strict';
module.exports=function(getClients,options={}){
 const now=options.now||Date.now,instances=new Map(),doors=new Map();let sequence=0;
 const STALE=5000,IDLE=30000;
 const clients=()=>getClients();
 const send=(c,m)=>{if(c&&c.hi)c.send(m)};
 const key=(a,p)=>JSON.stringify([a,p]);
 function close(I,reason){if(!instances.has(I.id))return;instances.delete(I.id);doors.delete(I.door);for(const id of I.members){const c=clients().get(id);if(c&&c.d2===I.id){c.d2=null;c.area='';send(c,{t:'d2close',inst:I.id,reason})}}}
 function leave(c){const I=instances.get(c.d2);c.d2=null;if(!I)return;I.members.delete(c.id);I.ready.delete(c.id);if(I.host===c.id)close(I,'Dungeon host left. Return to the realm and re-enter.');else if(!I.members.size)close(I,'Dungeon empty');}
 const trusted=options.catalog||require('./dungeon-catalog.json');
 const catalog=Array.isArray(trusted)?trusted:trusted.entries,content=Array.isArray(trusted)?null:trusted.clientCatalog;
 if(!Array.isArray(catalog)||!catalog.length)throw Error('Missing generated dungeon catalog');
 const random=options.random||Math.random;
 const runtime=Array.isArray(trusted)?[]:JSON.parse(trusted.clientCatalog||'[]');
 function listDoors(c){if(!/^realm:[a-z0-9]+(?:\.\d+)?$/.test(c.area||''))return;
  if(now()-(c.d2listAt||0)<1000)return;c.d2listAt=now();
  send(c,{t:'d2portals',area:c.area,doors:[...doors.values()].filter(d=>d.area===c.area&&d.expires>now()).map(publicDoor)});
 }
 function publicDoor(d){return{portal:d.portal,k:d.k,kind:d.kind,name:d.name,grade:d.grade,x:d.x,y:d.y,ttl:Math.max(0,d.expires-now())/1000}}
 function spawnPortal(area,x,y,zone,reason){
  if(!/^realm:[a-z0-9]+(?:\.\d+)?$/.test(area)||!Number.isFinite(x)||!Number.isFinite(y))return null;
  const nearby=[...doors.values()].find(d=>d.area===area&&d.expires>now()&&Math.hypot(d.x-x,d.y-y)<40);if(nearby){if(reason!=='final'||nearby.special)return publicDoor(nearby);doors.delete(key(area,nearby.portal))}
  const choices=reason==='final'?catalog.filter(d=>runtime[d.k]&&runtime[d.k].boss&&runtime[d.k].boss.fin):catalog.filter(d=>d.z<=Math.max(1,Math.min(4,zone|0)));if(!choices.length)return null;
  const pick=choices[Math.min(choices.length-1,Math.floor(random()*choices.length))];
  const weights=[[70,25,5,0,0],[45,35,15,5,0],[20,35,30,12,3],[8,22,35,25,10],[0,10,30,35,25]][Math.max(0,Math.min(4,zone|0))];let roll=random()*100,grade=1;for(let i=0;i<weights.length;i++){roll-=weights[i];if(roll<0){grade=i+1;break}}
  const portal='sp_'+now().toString(36)+'_'+(++sequence).toString(36),d={area,portal,special:reason==='final',k:pick.k,kind:JSON.stringify([pick.boss,pick.name]),grade,name:pick.name,boss:pick.boss,x,y,seed:Math.floor(random()*4294967296)>>>0,expires:now()+120000};
  doors.set(key(area,portal),d);for(const c of clients().values())if(c.hi&&c.area===area)send(c,{t:'d2portal',area,door:publicDoor(d)});return publicDoor(d);
 }
 function relay(I,c,m){for(const id of I.ready)if(id!==c.id)send(clients().get(id),m)}
 function msg(c,m){
  if(typeof m.t!=='string')return false;
  if(c.d2&&['ds','db','dh','dk','dz','xb','xk','xq','denter'].includes(m.t))return true;
  if(!m.t.startsWith('d2'))return false;
  if(m.t==='d2register')return true;
  if(m.t==='d2portals'){listDoors(c);return true}
  if(m.t==='d2hello'){send(c,{t:'d2hello',protocol:2});return true}
  if(m.t==='d2open'){
   if(typeof m.req!=='string'||m.req.length>48)return true;
   const reject=reason=>send(c,{t:'d2reject',req:m.req,reason});
   if(c.d2){reject('Already in a dungeon');return true}
   const d=doors.get(key(c.area,m.portal));
   if(!d||d.expires<now()||Math.hypot(c.x-d.x,c.y-d.y)>64){reject('Door expired or not registered');return true}
   if(typeof m.catalog!=='string'||m.catalog.length>120000||(content&&m.catalog!==content)){reject('Invalid content catalog');return true}
   let cat;try{cat=JSON.parse(m.catalog)}catch(e){reject('Invalid content catalog');return true}
   if(!Array.isArray(cat)||!cat.some(q=>q&&q.n===d.name&&q.boss&&q.boss.id===d.boss)){reject('Dungeon content missing');return true}
   let I=[...instances.values()].find(x=>x.door===key(d.area,d.portal));
   if(I&&I.catalog!==m.catalog){reject('Dungeon content differs; all players need matching builds');return true}
   if(!I){const id='v2_'+now().toString(36)+'_'+(++sequence).toString(36);I={id,door:key(d.area,d.portal),k:d.k,kind:d.kind,grade:d.grade,seed:d.seed,catalog:m.catalog,host:c.id,members:new Set(),ready:new Set(),created:now(),last:now(),layout:null,snapshot:null,state:null,dead:new Set(),kills:[]};instances.set(id,I)}
   if(I.members.size>=8){reject('Dungeon is full');return true}
   I.members.add(c.id);c.d2=I.id;
   send(c,{t:'d2manifest',req:m.req,inst:I.id,k:I.k,kind:I.kind,grade:I.grade,seed:I.seed,host:I.host});return true;
  }
  const I=instances.get(c.d2);if(!I||m.inst!==I.id||!I.members.has(c.id))return true;
  if(m.t==='d2leave'){leave(c);return true}
  if(m.t==='d2ready'){
   if(typeof m.layout!=='string'||m.layout.length>800000){close(I,'Invalid dungeon layout');return true}
   if(I.layout===null&&c.id!==I.host){send(c,{t:'d2wait',inst:I.id});return true}
   if(I.layout===null)I.layout=m.layout;
   if(I.layout!==m.layout){send(c,{t:'d2close',inst:I.id,reason:'Dungeon layout mismatch; update all clients'});I.members.delete(c.id);c.d2=null;if(c.id===I.host)close(I,'Host layout failed');return true}
   I.ready.add(c.id);c.area='dun:'+I.id;
   send(c,{t:'d2start',inst:I.id,host:I.host,e:I.snapshot,state:I.state,kills:I.kills});return true;
  }
  if(!I.ready.has(c.id))return true;
  if(m.t==='d2ping'){send(c,{t:'d2pong',inst:I.id});return true}
  if(m.t==='d2snap'){
   if(c.id!==I.host||!Array.isArray(m.e)||m.e.length>2000)return true;
   if(!m.e.every(q=>Array.isArray(q)&&q.length>=8&&Number.isInteger(q[0])&&q[0]>0&&q.slice(1,4).every(Number.isFinite)&&typeof q[4]==='string'&&q[4].length<40&&Number.isFinite(q[6])))return true;
   const seen=new Set();if(m.e.some(q=>seen.has(q[0])||!seen.add(q[0])))return true;
   if(!m.state||typeof m.state!=='object'||JSON.stringify(m.state).length>600000)return true;
   const state=Object.assign({},m.state);if(!state.world&&I.state)state.world=I.state.world;I.state=state;I.snapshot=m.e.filter(q=>!I.dead.has(q[0]));I.last=now();relay(I,c,{t:'d2snap',inst:I.id,e:I.snapshot,state:m.state});return true;
  }
  if(m.t==='d2hit'){
   if(c.id===I.host||!Number.isInteger(m.i)||!Number.isFinite(m.d)||m.d<=0||m.d>3000||I.dead.has(m.i)||(options.damageOK&&!options.damageOK(c,m.d)))return true;
   const e=I.snapshot&&I.snapshot.find(q=>q[0]===m.i);if(!e||Math.hypot(c.x-e[1],c.y-e[2])>1000)return true;
   send(clients().get(I.host),{t:'d2hit',inst:I.id,i:m.i,d:m.d,from:c.id});return true;
  }
  if(m.t==='d2kill'){
   if(c.id!==I.host||!Number.isInteger(m.i)||I.dead.has(m.i)||!I.snapshot||!I.snapshot.some(q=>q[0]===m.i))return true;
   const fallen=I.snapshot.find(q=>q[0]===m.i);I.kills.push([fallen[0],fallen[1],fallen[2],fallen[5]]);I.dead.add(m.i);I.snapshot=I.snapshot.filter(q=>q[0]!==m.i);
   const by=Array.isArray(m.by)?m.by.filter(id=>I.ready.has(id)):[],killer=I.ready.has(m.k)?m.k:0;
   for(const id of I.ready)send(clients().get(id),{t:'d2kill',inst:I.id,i:m.i,k:killer,by});return true;
  }
  if(m.t==='d2bul'||m.t==='d2zone'){
   if(c.id!==I.host||JSON.stringify(m).length>60000)return true;
   if(m.t==='d2bul'&&(!Array.isArray(m.b)||m.b.length>400))return true;
   relay(I,c,m);return true;
  }
  return true;
 }
 function tick(){for(const [k,d] of doors)if(d.expires<now())doors.delete(k);for(const I of instances.values()){const h=clients().get(I.host);if(!h||!h.hi||!I.members.has(I.host))close(I,'Dungeon host disconnected');else if(I.ready.has(I.host)&&now()-I.last>STALE)close(I,'Dungeon host stopped synchronizing');else if(!I.ready.has(I.host)&&now()-I.created>IDLE)close(I,'Dungeon entry timed out')}}
 return {msg,tick,leave,spawnPortal,instances,doors};
};
