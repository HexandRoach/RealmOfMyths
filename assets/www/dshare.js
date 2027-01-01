// dshare.js: shared dungeons (one player runs the monsters, everyone sees and damages the same ones) and party XP sharing.
(function(){
'use strict';
const online=()=>typeof NET!=='undefined'&&NET.st==='on'&&NET.ws&&NET.ws.readyState===1;
const send=o=>{if(online())NET.ws.send(JSON.stringify(o))};
const SHARE=new Set(['rooms','cave','maze','spiral','islands','pillars','serpent','cross','belts','hub','arena']),XPS=.4;
const D={on:0,inst:'',host:0,ids:0,sock:null,t:0,bq:[]};
const me=()=>NET.me?NET.me.id:0,isHost=()=>!!D.on&&D.host===me();
function rng(seed){let s=seed>>>0;return()=>{s=(s+0x6D2B79F5)>>>0;let t=s;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296}}
function hashStr(str){let h=2166136261;for(let i=0;i<str.length;i++){h^=str.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
globalThis.DSHARE={D,area:()=>D.on&&D.host?'dun:'+D.inst:null};
globalThis.shareXp=function(xp,x,y){const g=Math.max(1,Math.round((+xp||0)*XPS));gainXp(g);ft.push({x:x||P.x,y:(y||P.y)-10,s:'+'+g+' xp',c:'#8cf',l:1})};
const ed0=enterDungeon;
enterDungeon=function(k){
 D.on=0;D.inst='';D.host=0;D.bq.length=0;
 D.mir=0;D.pbs=null;D.wv=0;let pid=null;
 if(online()&&mode==='realm'&&DUN[k]&&SHARE.has(DUN[k].lay)){let best=40;for(const d of dr)if(d.t==='dport'&&d.net){const q=Math.hypot(d.x-P.x,d.y-P.y);if(q<best){best=q;pid=d.net}}}
 if(!pid)return ed0.apply(this,arguments);
 const m0=Math.random;Math.random=rng(hashStr(String(pid)));
 try{ed0.apply(this,arguments)}finally{Math.random=m0}
 en.forEach((e,i)=>{e.dnet=i+1});D.ids=en.length;D.on=1;D.inst=String(pid);D.host=0;
 let h=0;try{for(let i=0;i<bio.length;i++)h=(h*31+bio[i])|0}catch(e){}
 send({t:'denter',inst:D.inst,cs:(h>>>0).toString(36)+'.'+en.length})};
const die0=die;die=function(){if(D.on){send({t:'dexit'});D.on=0;D.inst='';D.host=0}return die0.apply(this,arguments)};
const ex0=exitDungeon;
exitDungeon=function(){if(D.on)send({t:'dexit'});D.on=0;D.inst='';D.host=0;D.bq.length=0;return ex0.apply(this,arguments)};
for(const n of['enterNexus','enterRealm','start']){const f=globalThis[n];if(typeof f==='function')globalThis[n]=function(){if(D.on){send({t:'dexit'});D.on=0;D.inst='';D.host=0}return f.apply(this,arguments)}}
function bossDef(id){for(const d of DUN)if(d&&d.boss&&d.boss.id===id)return d.boss;return null}
function arenaSync(){
 if(mode!=='dungeon'||typeof DG==='undefined'||!DG||!DG.d||DG.d.lay!=='arena')return;
 const mine=!D.on||(D.host&&isHost());
 if(mine){if(D.mir){D.mir=0;if(D.pbs)DG.pb=D.pbs;DG.wave=Math.max(DG.wave|0,D.wv|0);if(en.some(e=>e.boss&&!e.dead)){DG.bossOut=1;DG.pb=null}else DG.bossOut=0}}
 else{if(!D.mir){D.mir=1;D.pbs=DG.pb}DG.bossOut=1;DG.pb=null}}
function asMirror(){for(const e of en){if(!e.mirror){e._ai={mvt:e.mvt,atk:e.atk,spd:e.spd};e.mvt='still';e.atk='none';e.spd=0;e.mirror=1;e.tx=e.x;e.ty=e.y}}}
function asHost(){for(const e of en)if(e.mirror){const a=e._ai||{};e.mvt=a.mvt;e.atk=a.atk;e.spd=a.spd;e.mirror=0}}
// the player running the monsters picks the nearest player as the target
function tgt(e,d){if(!D.on||!D.host||!isHost()||!NET.R)return null;let best=null,bd=d;for(const k in NET.R){const r=NET.R[k];if(r&&typeof r.x==='number'){const q=Math.hypot(r.x-e.x,r.y-e.y);if(q<bd){bd=q;best=r}}}return best?{d:bd,a:Math.atan2(best.y-e.y,best.x-e.x)}:null}
const mv0=moveE;moveE=function(e,dt,d,a){const t=tgt(e,d);if(t){d=t.d;a=t.a}return mv0.call(this,e,dt,d,a)};
const at0=atkE;atkE=function(e,d,a){const t=tgt(e,d);if(t){d=t.d;a=t.a}return at0.call(this,e,d,a)};
// players who are not running the monsters never spawn their own
const add0=add;add=function(){if(D.on&&D.host&&!isHost())return;return add0.apply(this,arguments)};
// my enemy shots are shown to everyone in the dungeon
const bul0=bul;bul=function(L,x,y,a,v,d,o){const r=bul0.apply(this,arguments);
 if(L===eb&&isHost()&&D.bq.length<400)D.bq.push([Math.round(x),Math.round(y),+a.toFixed(3),Math.round(v),Math.round(d),Math.round(o&&o.rg||300),o&&o.sz||3,(o&&o.col)||'#f77']);return r};
// hits on shared monsters
const h0=hurt;
hurt=function(e,d){
 if(e&&e.mirror&&e.dnet&&D.on&&!isHost()&&!e.dead){const hp=e.hp;e.hp=1e12;try{h0(e,d)}finally{e.hp=Math.max(1,hp-d)}if(d>=1)send({t:'dh',i:e.dnet,d:Math.round(d)});return}
 if(e&&e.dnet&&D.on&&isHost()&&!e.dead){const was=e.dead;(e.by||(e.by=new Set())).add(me());e.last=me();h0(e,d);if(!was&&e.dead)killed(e,me());return}
 return h0(e,d)};
function killed(e,who){send({t:'dk',i:e.dnet,x:Math.round(e.x),y:Math.round(e.y),k:who,by:[...(e.by||[])],xp:e.xp||0})}
function remoteHit(m){const e=en.find(q=>q.dnet===m.i&&!q.dead);if(!e)return;(e.by||(e.by=new Set())).add(m.f);e.last=m.f;const d=Math.min(+m.d||0,3000);
 if(e.hp-d>0){h0(e,d);return}
 const x=e.x,y=e.y;e.hp=1e12;h0(e,1);e.hp=0;e.dead=1;for(let i=0;i<10;i++)pt.push({x,y,vx:Math.random()*120-60,vy:Math.random()*120-60,l:.5,c:(COL[e.id]||['#fff','#fff'])[i%2]});killed(e,m.f)}
function onKill(m){const e=en.find(q=>q.dnet===m.i);
 if(e&&!isHost()){e.mirror=0;e.dnet=0;if(m.w===1){e.hp=1;h0(e,5)}else e.dead=1}
 if(m.w===3)shareXp(m.xp,m.x,m.y)}
function onSnap(list){if(isHost()||!D.on||!D.host)return;const seen=new Set(),by=new Map();for(const e of en)if(e.dnet)by.set(e.dnet,e);
 for(const q of list){const id=q[0];if(id===-1){D.wv=q[1]|0;continue}seen.add(id);let e=by.get(id);
  if(!e){const def=EN.find(t=>t.id===q[4])||bossDef(q[4])||{id:q[4],n:String(q[4]),hp:1000,spd:0,dmg:0,xp:0,mvt:'still',atk:'none',t:3,r:14,k:2,boss:1,lc:0,pk:[1,1]};e=Object.assign({},def,{x:q[1],y:q[2],mx:def.hp,hp:def.hp,cd:99,st:0,bn:0,hf:0,ph:Math.random()*6,dnet:id,tx:q[1],ty:q[2]});en.push(e);e._ai={mvt:def.mvt,atk:def.atk,spd:def.spd};e.mvt='still';e.atk='none';e.spd=0;e.mirror=1}
  e.tx=q[1];e.ty=q[2];e.hp=Math.max(1,(e.mx||1)*q[3]/100)}
 if(list.length<120)for(const [id,e] of by)if(!seen.has(id)&&e.mirror)e.dead=1}
function onZone(m){if(isHost()||!Array.isArray(m.z))return;const z=m.z;
 if(m.k==='h'&&typeof HZ!=='undefined')HZ.push({x:z[0],y:z[1],r:z[2],t:z[3],tele:z[4],dmg:z[5],col:z[6],bm:z[7]||undefined,sent:1});
 else if(m.k==='t'&&typeof TL!=='undefined')TL.push({x:z[0],y:z[1],a:z[2],t:z[3],sent:1})}
function attach(){const w=NET.ws;if(D.sock===w)return;D.sock=w;if(!w)return;
 w.addEventListener('message',ev=>{if(NET.ws!==w)return;let m;try{m=JSON.parse(ev.data)}catch(e){return}
  if(!D.on&&m.t!=='dk')return;
  switch(m.t){
   case'dhost':if(m.inst===D.inst){D.host=m.host;if(isHost())asHost();else asMirror();note(isHost()?'SHARED DUNGEON: you run the monsters':'SHARED DUNGEON: joined a party dungeon')}break;
   case'dbad':if(m.inst===D.inst){D.on=0;D.host=0;D.inst='';note('Shared dungeon unavailable - playing this one solo')}break;
   case'ds':onSnap(m.e||[]);break;
   case'db':if(!isHost())for(const b of m.b||[])bul0(eb,b[0],b[1],b[2],b[3],b[4],{rg:b[5],sz:b[6],col:b[7]});break;
   case'dz':onZone(m);break;
   case'dh':if(isHost())remoteHit(m);break;
   case'dk':onKill(m);break}})}
const u0=upd;upd=function(dt){
 if(typeof NET!=='undefined'&&NET.ws!==D.sock)attach();
 arenaSync();
 u0(dt);
 if(!D.on||mode!=='dungeon')return;
 if(!online()){D.on=0;return}
 if(isHost()){D.t-=dt;
  if(D.bq.length){send({t:'db',b:D.bq.splice(0,200)})}
  if(typeof HZ!=='undefined')for(const h of HZ){if(h.sent||h.t>1e8)continue;h.sent=1;send({t:'dz',k:'h',z:[Math.round(h.x),Math.round(h.y),h.r,h.t,h.tele||0,h.dmg||0,h.col||'255,90,20',h.bm||0]})}
  if(typeof TL!=='undefined')for(const q of TL){if(q.sent)continue;q.sent=1;send({t:'dz',k:'t',z:[Math.round(q.x),Math.round(q.y),+(+q.a).toFixed(3),q.t]})}
  if(D.t<=0){D.t=.1;const l=[];if(typeof DG!=='undefined'&&DG&&DG.d&&DG.d.lay==='arena')l.push([-1,DG.wave|0,0,1,'#wave']);for(const e of en.slice().sort((a,b)=>(b.boss?1:0)-(a.boss?1:0))){if(e.dead)continue;if(!e.dnet)e.dnet=++D.ids;if(l.length<120)l.push([e.dnet,Math.round(e.x),Math.round(e.y),Math.max(1,Math.round(e.hp/(e.mx||e.hp||1)*100)),e.id])}send({t:'ds',e:l})}}
 else if(D.host){const k=Math.min(1,dt*14);for(const e of en)if(e.mirror&&e.tx!==undefined){e.x+=(e.tx-e.x)*k;e.y+=(e.ty-e.y)*k}}};
})();
