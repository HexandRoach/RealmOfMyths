// Protocol v2: replace dshare.js, do not load beside the legacy implementation.
(function(){'use strict';
const D={on:0,inst:'',host:0,ids:0,bq:[],ready:0,phase:'idle'},XPS=.4;
const me=()=>NET.me?NET.me.id:0;
const online=()=>typeof NET!=='undefined'&&NET.st==='on'&&NET.ws&&NET.ws.readyState===1;
const host=()=>D.on&&D.ready&&D.host===me();
const send=m=>{if(online())NET.ws.send(JSON.stringify(Object.assign({inst:D.inst},m)))};
let doorPoll=0,lastWorld='',supported=false;
const slim=e=>{const out={};for(const k of ['id','n','hp','mx','spd','dmg','xp','mvt','atk','t','r','k','lc','boss','dun','mini','mn','pk','fl','lv','_up'])if(e[k]!==undefined)out[k]=e[k];return out};
const stores=()=>[['d2h',globalThis.DUNGEONS2_SYNC&&DUNGEONS2_SYNC.hz],['d2t',globalThis.DUNGEONS2_SYNC&&DUNGEONS2_SYNC.tl],['d3h',globalThis.DUNGEONS3&&DUNGEONS3.hz],['d3t',globalThis.DUNGEONS3&&DUNGEONS3.tl],['slams',typeof SLAMS!=='undefined'?SLAMS:null]].filter(q=>Array.isArray(q[1]));
function getState(){const signature=JSON.stringify([Array.from(bio),Array.from(blk)]),state={wave:DG.wave|0,bossOut:DG.bossOut|0,open:DG.open|0,hazards:Object.fromEntries(stores().map(q=>[q[0],q[1]]))};if(signature!==lastWorld){lastWorld=signature;state.world={bio:Array.from(bio),blk:Array.from(blk)}}return state}
function applyDefeats(){for(const q of D.kills||[])if(q[3]){const i=(q[2]/TS|0)*GW+(q[1]/TS|0);if(i>=0&&i<bio.length){bio[i]=9;blk[i]=0}}}
function applyState(state){if(!state)return;if(state.world){if(state.world.bio.length!==bio.length||state.world.blk.length!==blk.length)throw Error('World state size differs');bio.set(state.world.bio);blk.set(state.world.blk)}DG.wave=state.wave|0;DG.bossOut=1;DG.pb=null;DG.open=state.open|0;for(const [k,list] of stores()){list.length=0;for(const q of state.hazards&&state.hazards[k]||[])list.push(Object.assign({},q,{sent:1}))}applyDefeats()}
let sock=null,request=0,pending=null,last=0,ping=0,snap=0,waiting=0,layout='',catalog='';
const dead=new Set();
globalThis.DSHARE={D,area:()=>D.on&&D.ready?'dun:'+D.inst:null};
globalThis.shareXp=function(xp,x,y){const n=Math.max(1,Math.round((+xp||0)*XPS));gainXp(n);ft.push({x:x||P.x,y:(y||P.y)-10,s:'+'+n+' xp',c:'#8cf',l:1})};
function rng(seed){let s=seed>>>0;return()=>{s=(s+0x6D2B79F5)>>>0;let t=s;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296}}
function reset(){D.on=0;D.ready=0;D.inst='';D.host=0;D.phase='idle';D.bq=[];D.kills=[];pending=null;lastWorld='';dead.clear()}
const oldExit=exitDungeon,oldDie=die;
const hitPlayer=hitP;hitP=function(){if(D.on&&typeof HITSRC!=='undefined'&&HITSRC&&HITSRC.mirror&&HITSRC._ai&&HITSRC._ai.atk!=='none'){HITSRC=null;return}return hitPlayer.apply(this,arguments)};
function leave(){if(D.on)send({t:'d2leave'});reset()}
function fail(reason){leave();if(typeof enterNexus==='function')enterNexus();else if(mode==='dungeon')oldExit();note(reason||'Dungeon synchronization stopped')}
exitDungeon=function(){leave();return oldExit.apply(this,arguments)};
die=function(){leave();return oldDie.apply(this,arguments)};
for(const n of ['enterNexus','enterRealm','start']){const f=globalThis[n];if(typeof f==='function')globalThis[n]=function(){leave();return f.apply(this,arguments)}}
const enterLocal=enterDungeon;
enterDungeon=function(k){
 if(D.local||!online())return enterLocal.apply(this,arguments);
 if(!supported){note('Matching server update required');return}
 if(pending||D.on)return;
 if(mode!=='realm'){note('Online dungeon entry requires a realm door');return}
 let door=null,best=40;for(const d of dr)if(d&&d.t==='dport'&&d.serverPortal&&d.net){const dist=Math.hypot(d.x-P.x,d.y-P.y);if(dist<best){best=dist;door=d}}
 if(!door){note('This door has no shared identity; entry blocked');return}
 attach();catalog=JSON.stringify(DUN);
 pending={req:String(++request),door,x:P.x,y:P.y,area:typeof NET.area==='function'?NET.area():null};waiting=performance.now();
 send({t:'d2open',req:pending.req,portal:String(door.net),catalog});
};
function mirror(e){if(!e.mirror){e._ai={mvt:e.mvt,atk:e.atk,spd:e.spd};e.mvt='still';e.atk='none';e.spd=0;e.mirror=1}e.tx=e.x;e.ty=e.y}
function defFor(q){const base=q[5]?(DUN[DG.k]&&DUN[DG.k].boss):EN.find(d=>d.id===q[4]);return base&&Object.assign({},base,q[7]||{})}
function apply(list){if(!Array.isArray(list))throw Error('Missing dungeon snapshot');const seen=new Set();
 for(const q of list){if(dead.has(q[0]))continue;seen.add(q[0]);let e=en.find(e=>e.dnet===q[0]);
  if(!e){const def=defFor(q);if(!def||def.id!==q[4])throw Error('Unknown enemy definition');e=Object.assign({},def,{dnet:q[0],x:q[1],y:q[2],mx:q[6],hp:q[6],cd:99,st:0,bn:0,hf:0,ph:0});en.push(e)}
  if(e.id!==q[4]||!!e.boss!==!!q[5])throw Error('Enemy identity mismatch');
  e.dead=0;e.mx=q[6];e.hp=Math.max(1,e.mx*q[3]/100);mirror(e);e.tx=q[1];e.ty=q[2];e.x=q[1];e.y=q[2]}
 for(const e of en)if(e.dnet&&!seen.has(e.dnet))e.dead=1;
}
function rows(){return en.filter(e=>!e.dead).map(e=>{if(!e.dnet)e.dnet=++D.ids;return[e.dnet,Math.round(e.x),Math.round(e.y),Math.max(1,100*e.hp/(e.mx||e.hp||1)),e.id,e.boss?1:0,e.mx||e.hp||1,slim(e)]})}
function snapshot(){const e=rows();if(e.length>2000){fail('Dungeon exceeds synchronization limit');return}send({t:'d2snap',e,state:getState()})}
function generate(m){if(!pending||m.req!==pending.req||mode!=='realm')return;
 const p=pending;pending=null;
 m.k=DUN.findIndex(d=>d&&d.boss&&JSON.stringify([d.boss.id,d.n])===m.kind);
 if(!DUN[m.k]||!Number.isInteger(m.seed)){fail('Invalid dungeon manifest');return}
 D.on=1;D.ready=0;D.phase='loading';D.inst=m.inst;D.host=m.host;D.ids=0;lastWorld='';dead.clear();last=performance.now();
 const r=Math.random;Math.random=rng(m.seed);try{if(typeof PGR!=='undefined')PGR=m.grade||1;(DSHARE.localEnter||enterLocal)(m.k)}finally{Math.random=r}
 en.forEach((e,i)=>{e.dnet=i+1});D.ids=en.length;
 const boost=e=>{if(e&&e.boss&&e.dun&&!e._up&&globalThis.PATCH84){const u=PATCH84.BOSSUP;e._up=1;e.dmg=Math.round(e.dmg*u.dmg);e.mx=e.hp=Math.round(e.hp*u.hp);e.spd=(e.spd||0)*u.spd}};
 en.forEach(boost);if(typeof DG!=='undefined'&&DG&&DG.pb)boost(DG.pb);
 layout=JSON.stringify({k:m.k,g:GW,bio:Array.from(bio),blk:Array.from(blk),obs:typeof obs!=='undefined'?Array.from(obs):[],spawn:[P.x,P.y],en:en.map(e=>[e.id,e.x,e.y,e.mx||e.hp,!!e.boss])});
 en.forEach(mirror);send({t:'d2ready',layout});
}
function target(e,d){if(!host()||!NET.R)return null;let b=null,bd=d;for(const k in NET.R){const r=NET.R[k],q=Math.hypot(r.x-e.x,r.y-e.y);if(q<bd){bd=q;b=r}}return b?[bd,Math.atan2(b.y-e.y,b.x-e.x)]:null}
const mv=moveE;moveE=function(e,dt,d,a){if(D.on&&(!host()||!D.ready))return;const t=target(e,d);return t?mv.call(this,e,dt,t[0],t[1]):mv.apply(this,arguments)};
const atk=atkE;atkE=function(e,d,a){if(D.on&&(!host()||!D.ready))return;const t=target(e,d);return t?atk.call(this,e,t[0],t[1]):atk.apply(this,arguments)};
const add0=add;add=function(){if(D.on&&mode==='dungeon'&&!host()&&D.phase!=='loading')return;return add0.apply(this,arguments)};
const bul0=bul;bul=function(L,x,y,a,v,d,o){if(L===eb&&D.on&&!host())return;const r=bul0.apply(this,arguments);if(L===eb&&host())D.bq.push([x,y,a,v,d,o&&o.rg||300,o&&o.sz||3,o&&o.col||'#f77',Object.fromEntries(Object.entries(o||{}).filter(([k,v])=>v===null||['number','string','boolean'].includes(typeof v)))]);return r};
const h0=hurt;
function kill(e,k){send({t:'d2kill',i:e.dnet,k,by:[...(e.by||[])]})}
hurt=function(e,d){if(D.on&&host()&&e&&!e.dnet)e.dnet=++D.ids;if(!D.on||!e||!e.dnet)return h0.apply(this,arguments);if(!D.ready||dead.has(e.dnet))return;
 if(!host()){if(d>0)send({t:'d2hit',i:e.dnet,d:Math.min(3000,Math.round(d))});return}
 if(e.dead)return;if(e.hp<=d)snapshot();(e.by||(e.by=new Set())).add(me());const was=e.dead;h0(e,d);if(!was&&e.dead)kill(e,me())};
function hit(m){const e=en.find(e=>e.dnet===m.i&&!e.dead);if(!e)return;(e.by||(e.by=new Set())).add(m.from);
 if(e.hp>m.d){h0(e,m.d);return}const hp=e.hp;e.hp=1e12;h0(e,1);e.hp=0;e.dead=1;kill(e,m.from)}
function realmArea(){if(typeof R==='undefined'||!R||!R.bio)return null;let h=0;for(let i=0;i<R.bio.length;i+=997)h=(h*31+R.bio[i])|0;return 'realm:'+(h>>>0).toString(36)+'.'+(globalThis.RINST||1)}
function putDoor(d){if(mode!=='realm'||!d||!/^sp_[a-z0-9_]+$/.test(d.portal))return;const k=DUN.findIndex(q=>q&&q.boss&&JSON.stringify([q.boss.id,q.n])===d.kind);if(k<0)return;if(DUN[k].boss.fin)dr=dr.filter(x=>x.t!=='dport'||x.net===d.portal||Math.hypot(x.x-d.x,x.y-d.y)>=40);
 let door=dr.find(x=>x.t==='dport'&&x.net===d.portal);
 if(!door){dr=dr.filter(x=>x.t!=='dport'||x.serverPortal||Math.hypot(x.x-d.x,x.y-d.y)>=40);door={t:'dport',net:d.portal,serverPortal:1,kd:1,f:1};dr.push(door)}
 Object.assign(door,{x:d.x,y:d.y,k,g:d.grade||1,l:d.ttl,kd:1});
}
function message(m){
 if(m.t==='d2hello'){supported=m.protocol===2;return}
 if(m.t==='d2portal'){if(!realmArea()||m.area===realmArea())putDoor(m.door);return}
 if(m.t==='d2portals'){if(mode==='realm'&&(!realmArea()||m.area===realmArea())){const ids=new Set((m.doors||[]).map(d=>d.portal));dr=dr.filter(d=>d.t!=='dport'||!d.serverPortal||ids.has(d.net));for(const d of m.doors||[])putDoor(d)}return}
 if(m.t==='d2manifest'){generate(m);return}
 if(m.t==='d2reject'){if(pending&&m.req===pending.req){pending=null;note(m.reason)}return}
 if(m.t==='d2door'){if(pending&&String(pending.door.net)===m.portal)pending.door.k=m.k;return}
 if(!D.on||m.inst!==D.inst)return;
 if(m.t==='d2close'){fail(m.reason);return}
 if(m.t==='d2wait'){setTimeout(()=>{if(D.on&&!D.ready)send({t:'d2ready',layout})},200);return}
 if(m.t==='d2start'){D.kills=m.kills||[];for(const q of m.kills||[]){dead.add(q[0]);if(q[3]){const i=(q[2]/TS|0)*GW+(q[1]/TS|0);bio[i]=9;blk[i]=0}}D.host=m.host;D.ready=1;D.phase='ready';last=performance.now();
  if(host()){for(const e of en)if(e.mirror){Object.assign(e,e._ai);e.mirror=0}snapshot()}
  else if(m.e!==null){apply(m.e);applyState(m.state);D.phase='active'}else{DG.pb=null;DG.bossOut=1}return}
 if(m.t==='d2pong'){if(host())last=performance.now();return}
 if(m.t==='d2snap'&&!host()){apply(m.e);applyState(m.state);last=performance.now();D.phase='active';return}
 if(m.t==='d2hit'&&host()){hit(m);return}
 if(m.t==='d2kill'){if(dead.has(m.i))return;dead.add(m.i);const e=en.find(e=>e.dnet===m.i);if(e&&e.boss)(D.kills||(D.kills=[])).push([m.i,e.x,e.y,1]);applyDefeats();if(!host()&&e){e.dead=1;if(m.k===me()){e.dead=0;e.hp=1;e.dnet=0;e.mirror=0;h0(e,5)}else {if(m.by.includes(me()))shareXp(e.xp,e.x,e.y);if(e.boss&&e.dun){const i=(e.y/TS|0)*GW+(e.x/TS|0);bio[i]=9;blk[i]=0;note('DUNGEON CLEARED!')}}}return}
 if(m.t==='d2bul'&&!host()&&D.phase==='active')for(const b of m.b||[])bul0(eb,b[0],b[1],b[2],b[3],b[4],Object.assign({},b[8]||{},{rg:b[5],sz:b[6],col:b[7]}));
 if(m.t==='d2zone'&&!host()&&D.phase==='active'){if(m.k==='h'&&typeof HZ!=='undefined')HZ.push(m.z);if(m.k==='t'&&typeof TL!=='undefined')TL.push(m.z)}
}
function attach(){if(typeof NET==='undefined'||NET.ws===sock)return;sock=NET.ws;supported=false;if(!sock)return;const w=sock;send({t:'d2hello'});
 w.addEventListener('message',ev=>{if(NET.ws!==w)return;let m;try{m=JSON.parse(ev.data)}catch(e){return}if(m&&typeof m.t==='string'&&m.t.startsWith('d2'))try{message(m)}catch(e){fail('Dungeon synchronization failed: '+e.message)}})}
function prepareFrame(dt){attach();if(online()&&mode==='realm'){dr=dr.filter(d=>d.t!=='dport'||d.serverPortal);if((doorPoll-=dt)<=0){doorPoll=2;send({t:'d2portals'})}}const n=performance.now();
 if(pending||D.on){if(!online()||D.on&&n-last>5000){fail('Dungeon connection lost; returned to safety');return false}if(pending){if(n-waiting>10000){pending=null;note('Dungeon entry timed out')}return false}if(!D.ready||(!host()&&D.phase!=='active'))return false}return true}
DSHARE.prepareFrame=prepareFrame;
const update=upd;upd=function(dt){if(!prepareFrame(dt))return;const n=performance.now();
 if(pending){if(!online()||n-waiting>10000){pending=null;note('Dungeon entry timed out')}else if(mode!=='realm')pending=null;return}
 if(D.on){if(!online()||n-last>5000){fail('Dungeon connection lost; returned to safety');return}if(!D.ready||(!host()&&D.phase!=='active'))return}
 update.apply(this,arguments);
 if(!D.on||mode!=='dungeon')return;
 if((ping-=dt)<=0){ping=1;send({t:'d2ping'})}
 if(host()){
  if((snap-=dt)<=0){snap=.1;snapshot()}
  if(D.bq.length)send({t:'d2bul',b:D.bq.splice(0,400)});

 }
};
})();

