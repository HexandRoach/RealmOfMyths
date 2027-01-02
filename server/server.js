// Realm of Myths multiplayer server. No dependencies: needs only Node.js 16+ (Linux, Windows, macOS, Termux).
// Run:  node server.js        (optional: PORT=9000 node server.js)
const http=require('http'),crypto=require('crypto');
const PROTO=1;
const KEYS_FILE=process.env.KEYS_FILE||'';
function keyLabel(k){if(!KEYS_FILE)return'';k=String(k||'');if(k.length<8)return null;try{for(const ln of require('fs').readFileSync(KEYS_FILE,'utf8').split('\n')){const p=ln.trim().split(/\s+/);if(p[0]&&p[0][0]!=='#'&&p[0]===k)return p.slice(1).join(' ').slice(0,24)||'tester'}}catch(e){}return null}
const PORT=+process.env.PORT||8787,GUID='258EAFA5-E914-47DA-95CA-C5AB0DC85B11';
let nid=1;const C=new Map(),pty=new Map();let pid=1;
const frame=(s,op=1)=>{const b=Buffer.from(s),n=b.length;let h;if(n<126)h=Buffer.from([0x80|op,n]);else if(n<65536){h=Buffer.alloc(4);h[0]=0x80|op;h[1]=126;h.writeUInt16BE(n,2)}else{h=Buffer.alloc(10);h[0]=0x80|op;h[1]=127;h.writeBigUInt64BE(BigInt(n),2)}return Buffer.concat([h,b])};
const clean=s=>String(s||'').replace(/[^A-Za-z0-9 _\-]/g,'').trim().slice(0,16);
const num=v=>Number.isFinite(+v)?+v:0;
class Cl{constructor(sock){this.s=sock;this.buf=Buffer.alloc(0);this.id=nid++;this.name='';this.hero='';this.eq={};this.L=1;this.hp=1;this.x=0;this.y=0;this.f=1;this.area='';this.blk=new Set();this.out={};this.party=0;this.tr=null;this.hi=false;this.msgs=0;this.frag=''}
 send(o){if(this.s.destroyed)return;if(['rready','rs','rb','rk','rch','rbt','rz','rnote'].includes(o.t)&&String(this.area).startsWith('realm:')){const R=REALM.realms.get(this.area);if(R)o=Object.assign({},o,{a:this.area,ep:R.ep})}try{this.s.write(frame(JSON.stringify(o)))}catch(e){}}}
const blocked=(a,b)=>a.blk.has(b.name.toLowerCase())||b.blk.has(a.name.toLowerCase());
try{require('./refresh.js')(()=>C)}catch(e){console.log('refresh scheduler not started:',e.message)}
try{require('./stats.js')(()=>C)}catch(e){console.log('stats not started:',e.message)}
let PLUS=null;try{PLUS=require('./plus.js')(()=>C)}catch(e){console.log('plus not started:',e.message)}
function partyUpdate(p){const m=[...p.m].map(i=>C.get(i)).filter(Boolean);for(const c of m)c.send({t:'party',leader:p.leader,members:m.map(x=>({id:x.id,n:x.name}))})}
function leaveParty(c){const p=pty.get(c.party);c.party=0;if(c.s&&!c.s.destroyed)c.send({t:'party',leader:0,members:[]});if(!p)return;p.m.delete(c.id);if(p.m.size<2){for(const i of p.m){const o=C.get(i);if(o){o.party=0;o.send({t:'party',leader:0,members:[]})}}pty.delete(c.party||p.id)}else{if(p.leader==c.id)p.leader=[...p.m][0];partyUpdate(p)}}
function endTrade(c,msg){const s=c.tr;if(!s)return;for(const id of [s.a,s.b]){const o=C.get(id);if(o){o.tr=null;if(msg&&o!==c)o.send({t:'tabort',m:msg})}}c.tr=null}
const DUNV2=require('./dungeons-v2.js')(()=>C,{damageOK:dmgOK});
setInterval(()=>DUNV2.tick(),250);
function onMsg(c,m){if(++c.msgs>200)return;if(m.t=='hi'){const lab=keyLabel(m.key);if(lab===null){c.send({t:'deny',m:'Tester key needed'});setTimeout(()=>{try{c.s.destroy()}catch(e){}},300);return}for(const o of C.values())if(o!==c&&o.key&&o.key===String(m.key)){o.hi=false;o.key='';try{o.s.destroy()}catch(e){}}c.key=String(m.key||'');if(lab)console.log('tester key:',lab);let n=clean(m.name)||'Hero';let k=n,i=1;const used=new Set([...C.values()].filter(x=>x!==c&&x.hi).map(x=>x.name.toLowerCase()));while(used.has(k.toLowerCase()))k=n.slice(0,12)+'#'+(++i);c.name=k;c.hero=String(m.hero||'').slice(0,24);c.hi=true;c.send({t:'hi',id:c.id,name:c.name});c.send({t:'rsrv',v:1,realmProtocol:2});console.log('+',c.name,'('+C.size+' online)');return}
 if(!c.hi)return;
 if(m.t==='ver'){c.ver=String(m.v||'').slice(0,16);c.send({t:'ver',ok:+m.p===PROTO,proto:PROTO});return}
 if(DUNV2.msg(c,m))return;
 if(m.t==='pos'&&!c.d2&&String(m.a||'').startsWith('dun:v2_'))m.a='';
 if(m.t==='pos'&&c.d2){const I=DUNV2.instances.get(c.d2);if(I&&I.ready.has(c.id))m.a='dun:'+I.id;}
 if(REALM.msg(c,m))return;
 if(PLUS&&PLUS.msg(c,m))return;
 if(socialMsg(c,m))return;
 if(liveMsg(c,m))return;
 switch(m.t){
 case'pd':{const k=m.k==='mp'?'mp':m.k==='hp'?'hp':null;const now=Date.now();if(!k||!c.area||typeof m.id!=='string'||m.id.length>40||now-(c.pdT||0)<120)break;c.pdT=now;const out={t:'pd',id:m.id,k,x:num(m.x),y:num(m.y),from:c.id};for(const o of C.values()){if(o===c||!o.hi||o.area!==c.area||blocked(c,o))continue;if(c.party&&o.party!==c.party)continue;o.send(out)}break}
 case'pt':{if(typeof m.id!=='string'||m.id.length>40||!c.area)break;const out={t:'pt',id:m.id};for(const o of C.values()){if(o===c||!o.hi||o.area!==c.area)continue;o.send(out)}break}
 case'gone':c.dead=1;break;
 case'pos':c.dead=0;c.posAt=Date.now();c.x=num(m.x);c.y=num(m.y);c.f=m.f<0?-1:1;{const a=String(m.a||'').slice(0,40);if(c.area!==a){c.rrA='';c.rAck='';c.rAckAt=0}c.area=a}c.d=['up','down','side'].includes(m.d)?m.d:'down';c.k=m.k?1:0;c.st=Array.isArray(m.st)?m.st.slice(0,8).filter(q=>Array.isArray(q)&&typeof q[0]==='string'&&q[0].length<12).map(q=>[q[0],Math.max(0,Math.min(99,num(q[1])))]):[];c.hero=String(m.h||c.hero).slice(0,24);c.L=num(m.L)|0;c.hp=Math.max(0,Math.min(1,num(m.hp)));if(m.eq&&JSON.stringify(m.eq).length<400)c.eq=m.eq;break;
 case'blk':{const n=clean(m.n).toLowerCase();if(!n)break;if(m.on)c.blk.add(n);else c.blk.delete(n);break}
 case'ol':{const names=Array.isArray(m.names)?m.names.slice(0,60).map(x=>clean(x).toLowerCase()):[],on=[];for(const o of C.values())if(o.hi&&o!==c&&names.includes(o.name.toLowerCase())&&!blocked(c,o))on.push({n:o.name,a:o.area,i:o.id,h:o.hero,L:o.L,q:(c.party&&o.party===c.party)?1:0});c.send({t:'ol',on});break}
 case'req':{const o=C.get(+m.to);if(!o||o===c||!o.hi||blocked(c,o))break;const k=m.k;if(!['fr','pi','tr'].includes(k))break;
  if(k=='tr'&&(c.tr||o.tr||o.area!==c.area)){c.send({t:'dec',k,n:o.name,m:'busy'});break}
  if(k=='pi'&&o.party&&o.party==c.party)break;
  c.out[k+':'+o.id]=Date.now();o.send({t:'req',k,from:{id:c.id,n:c.name}});break}
 case'ans':{const r=C.get(+m.to);if(!r)break;const key=m.k+':'+c.id,t0=r.out[key];if(!t0||Date.now()-t0>35000)break;delete r.out[key];
  if(!m.ok){r.send({t:'dec',k:m.k,n:c.name});break}
  if(m.k=='fr'){r.send({t:'frok',n:c.name});c.send({t:'frok',n:r.name})}
  else if(m.k=='pi'){if(c.party){r.send({t:'dec',k:'pi',n:c.name,m:'already in a party'});break}let p=pty.get(r.party);if(!p){p={id:pid++,leader:r.id,m:new Set([r.id])};pty.set(p.id,p);r.party=p.id}if(p.m.size>=6){c.send({t:'dec',k:'pi',n:'party',m:'full'});break}p.m.add(c.id);c.party=p.id;partyUpdate(p)}
  else if(m.k=='tr'){if(c.tr||r.tr||c.area!==r.area)break;const s={a:r.id,b:c.id,o:{[r.id]:[],[c.id]:[]},l:{[r.id]:false,[c.id]:false},cf:{[r.id]:false,[c.id]:false},sent:{}};r.tr=s;c.tr=s;r.send({t:'tstart',w:{id:c.id,n:c.name}});c.send({t:'tstart',w:{id:r.id,n:r.name}})}
  break}
 case'tp':{const o=C.get(+m.to);if(!o||o===c||!o.hi||blocked(c,o))break;if(!c.party||c.party!==o.party){c.send({t:'tpno',m:'You can only teleport to party members'});break}if(!socialBudget(c,'tpBudget',2,.1)){c.send({t:'tpno',m:'Teleport is recharging'});break}const a=String(o.area||'');if(!(a==='nexus'||a.startsWith('realm:'))){c.send({t:'tpno',m:o.name+' is in a dungeon'});break}c.send({t:'tp',a,x:Math.round(o.x),y:Math.round(o.y),n:o.name});break}
 case'pl':if(c.party)leaveParty(c);break;
 case'pk':{const p=pty.get(c.party);if(p&&p.leader==c.id){const o=C.get(+m.to);if(o&&o.party==p.id)leaveParty(o)}break}
 case'to':{const s=c.tr;if(!s||s.go)break;const it=Array.isArray(m.items)?m.items.slice(0,4).filter(x=>x&&!x.ub&&!x.set&&JSON.stringify(x).length<600):[];s.o[c.id]=it;const oid=c.id==s.a?s.b:s.a;s.l[s.a]=s.l[s.b]=false;s.cf[s.a]=s.cf[s.b]=false;const o=C.get(oid);c.send({t:'tl',v:false,self:1});if(o){o.send({t:'to',items:it});o.send({t:'tl',v:false})}break}
 case'tl':{const s=c.tr;if(!s||s.go)break;s.l[c.id]=!!m.v;s.cf[s.a]=s.cf[s.b]=false;const o=C.get(c.id==s.a?s.b:s.a);if(o)o.send({t:'tl',v:!!m.v});break}
 case'tc':{const s=c.tr;if(!s||s.go||!s.l[s.a]||!s.l[s.b])break;s.cf[c.id]=true;if(s.cf[s.a]&&s.cf[s.b]){s.go=1;for(const id of[s.a,s.b]){const o=C.get(id);if(o)o.send({t:'tgo'})}}else{const o=C.get(c.id==s.a?s.b:s.a);if(o)o.send({t:'tcf'})}break}
 case'tsent':{const s=c.tr;if(!s||!s.go)break;s.sent[c.id]=true;if(s.sent[s.a]&&s.sent[s.b]){const A=C.get(s.a),B=C.get(s.b);if(A)A.send({t:'tdone',items:s.o[s.b]});if(B)B.send({t:'tdone',items:s.o[s.a]});if(A)A.tr=null;if(B)B.tr=null}break}
 case'tx':endTrade(c,c.name+' cancelled the trade');break;
 case'tfail':endTrade(c,'trade failed');c.send({t:'tabort',m:'trade failed'});break;
 }}
function onData(c,d){c.buf=Buffer.concat([c.buf,d]);for(;;){const b=c.buf;if(b.length<2)return;const op=b[0]&15,mk=b[1]&128;let len=b[1]&127,p=2;if(len==126){if(b.length<4)return;len=b.readUInt16BE(2);p=4}else if(len==127){if(b.length<10)return;len=Number(b.readBigUInt64BE(2));p=10}if(len>1e6){c.s.destroy();return}let mask=null;if(mk){if(b.length<p+4)return;mask=b.slice(p,p+4);p+=4}if(b.length<p+len)return;let pl=Buffer.from(b.slice(p,p+len));if(mask)for(let i=0;i<pl.length;i++)pl[i]^=mask[i&3];c.buf=b.slice(p+len);
  if(op==8){c.s.end(frame('',8));return}if(op==9){c.s.write(frame(pl.toString(),10));continue}if(op==10)continue;
  if(op==1||op==0){c.frag=(op==1?'':c.frag)+pl.toString();if(b[0]&128){const s=c.frag;c.frag='';try{onMsg(c,JSON.parse(s))}catch(e){}}}}}
const REALM=(function(){const module={exports:null};
// Shared realm simulation: the server owns monsters so every player sees and fights the same ones.
// The first player in a realm uploads the map and monster table; after that the server runs everything.
const zlib=require('zlib');
const TS=16,SIM=1/15,VIEW=1200,AGGRO=300,ATK_RANGE=280,KEEP=2000;
module.exports=function(getClients){
 const realms=new Map();let realmEpoch=0;
 const rnd=Math.random,clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
 const players=a=>{const o=[];for(const c of getClients().values())if(c.hi&&c.area===a&&!c.dead)o.push(c);return o};
 const fsx=require('fs'),pth=require('path'),MAPDIR=process.env.MAPS_DIR||pth.join(__dirname,'maps'),DEFF=pth.join(MAPDIR,'defs.json');
 let DC=null;
 function loadDefsCache(){if(DC!==null)return DC;DC=false;try{const j=JSON.parse(fsx.readFileSync(DEFF,'utf8'));if(Array.isArray(j.defs)&&j.defs.length&&j.sum){DC={defs:j.defs,sum:String(j.sum),bmon:j.bmon&&typeof j.bmon==='object'?j.bmon:{}}}}catch(e){}return DC}
 function saveDefs(R){try{if(!R.sum||!R.defs.length)return;fsx.mkdirSync(MAPDIR,{recursive:true});fsx.writeFileSync(DEFF,JSON.stringify({sum:R.sum,defs:R.defs.map(d=>{const o=Object.assign({},d);delete o.i;return o}),bmon:R.bmon}));DC=null;console.log('monster table saved ('+R.defs.length+' types)')}catch(e){console.log('could not save monster table:',e.message)}}
 function saveMap(R,raw){try{const h=/^realm:([a-z0-9]+)/.exec(R.a);if(!h)return;fsx.mkdirSync(MAPDIR,{recursive:true});const hd=Buffer.alloc(4);hd.writeUInt16LE(R.GW,0);hd.writeUInt16LE(R.cg,2);fsx.writeFileSync(pth.join(MAPDIR,h[1]+'.bin'),Buffer.concat([hd,raw]));const fl=fsx.readdirSync(MAPDIR).filter(f=>f.endsWith('.bin')).map(f=>[f,fsx.statSync(pth.join(MAPDIR,f)).mtimeMs]).sort((a,b)=>b[1]-a[1]);for(const x of fl.slice(20))fsx.unlinkSync(pth.join(MAPDIR,x[0]))}catch(e){console.log('could not save map:',e.message)}}
 function preload(R){try{const h=/^realm:([a-z0-9]+)/.exec(R.a),dc=loadDefsCache();if(!h||!dc)return;const f=pth.join(MAPDIR,h[1]+'.bin');if(!fsx.existsSync(f))return;const b=fsx.readFileSync(f),gw=b.readUInt16LE(0),cg=b.readUInt16LE(2),raw=b.subarray(4),bl=Math.ceil(gw*gw/8);
  if(!(gw>=64&&gw<=4096&&cg>=8&&cg<=1024)||raw.length!==bl+2*cg*cg)return;
  R.defs=dc.defs.map(d=>Object.assign({},d));R.byId={};R.defs.forEach((d,i)=>{d.i=i;R.byId[d.id]=d});R.bmon=dc.bmon;R.sum=dc.sum;R.fromDisk=true;
  R.GW=gw;R.cg=cg;R.blk=raw.subarray(0,bl);R.bio=raw.subarray(bl,bl+cg*cg);R.zone=raw.subarray(bl+cg*cg);try{const sp=fsx.readFileSync(pth.join(MAPDIR,h[1]+'.sp'),'utf8').split(',');if(isFinite(+sp[0])&&isFinite(+sp[1])){R.SX=+sp[0];R.SY=+sp[1]}}catch(e){}try{const cp=JSON.parse(fsx.readFileSync(pth.join(MAPDIR,h[1]+'.camps'),'utf8'));if(Array.isArray(cp))R.camps=cp.map(q=>({x:+q[0],y:+q[1],done:0}))}catch(e){}R.ready=true;console.log('realm loaded from disk',R.a)}catch(e){console.log('preload failed:',e.message)}}
 const CHERO=[
 {lv:[8,20],z0:3,m:'draugr',nm:6,b:{id:'lich',n:'Lich of the Barrow',hp:1700,spd:36,dmg:24,xp:420,mvt:'orbit',atk:'ring2'}},
 {lv:[8,20],z0:2,m:'spider',nm:6,b:{id:'treant',n:'Ent Ancient',hp:2300,spd:0,dmg:22,xp:430,mvt:'still',atk:'spiral'}},
 {lv:[11,20],z0:3,m:'golem',nm:4,b:{id:'golem',n:'Stone Giant',hp:2700,spd:26,dmg:28,xp:520,mvt:'keep',atk:'big'}},
 {lv:[12,20],z0:3,m:'ember',nm:6,b:{id:'griffin',n:'Phoenix Lord',hp:2500,spd:48,dmg:26,xp:540,mvt:'orbit',atk:'burst'}},
 {lv:[13,20],z0:3,m:'wraith',nm:5,b:{id:'wraith',n:'Ghost King',hp:2700,spd:38,dmg:26,xp:560,mvt:'orbit',atk:'ring'}},
 {lv:[13,20],z0:3,m:'cyclops',nm:4,b:{id:'cyclops',n:'Cyclops God',hp:3300,spd:30,dmg:32,xp:620,mvt:'keep',atk:'big'}},
 {lv:[15,20],z0:4,m:'imp',nm:8,b:{id:'demon',n:'Red Demon',hp:4300,spd:40,dmg:34,xp:720,mvt:'chase',atk:'ring2'}}];
const GHOSTY=/wraith|ghost|phantom|spectre|specter|spirit|banshee|wisp|shade|haunt|poltergeist|revenant|apparition/i;
 function wstep(R,e,ps,dt,bul){const d=e.def,ox=e.x,oy=e.y;step(R,e,ps,dt,bul);if(e.x===ox&&e.y===oy)return;if(d.ghost||GHOSTY.test((d.id||'')+' '+(d.n||'')))return;
  const r=(d.r||6)*.6;if(!canMove(R,e.x,e.y,r)){if(!canMove(R,ox,oy,r))return;if(canMove(R,e.x,oy,r))e.y=oy;else if(canMove(R,ox,e.y,r))e.x=ox;else{e.x=ox;e.y=oy}}}
 function wakeG(R,e){const g=e.ldr||e.id;for(const o of R.en.values())if(o.id===g||o.ldr===g)o.ag=1}
 function clearTiles(R,tx,ty){for(let dy=-3;dy<=3;dy++)for(let dx=-3;dx<=3;dx++){const ux=tx+dx,uy=ty+dy;if(ux<0||uy<0||ux>=R.GW||uy>=R.GW)continue;const bb=coarse(R,R.bio,ux*TS,uy*TS);if(bb>=2&&bb!==5){const i=uy*R.GW+ux;R.blk[i>>3]&=~(1<<(i&7))}}}
 function mkEnt(R,def,x,y){return{id:R.nid++,def,x,y,hp:def.hp,cd:rnd()*2,ph:rnd()*6.28,wa:rnd()*6.28,wt:rnd()*2,by:new Set(),ang:rnd()*6.28,home:{x,y},ag:0}}
 function champs(R){if(R.chFor===R.defs||!R.ready||R.SX===undefined||!R.defs.length)return;R.chFor=R.defs;R.tdefs=null;R.edefs=null;R.tit=null;R.evBoss=null;R.evS=0;R.evs=0;bossDefs(R);
  const defs=CHERO.map((h,i)=>{const b=h.b,d={id:'H:'+i,n:b.n,hp:Math.round(b.hp*1.7),spd:b.spd,dmg:Math.round(b.dmg*1.25),xp:b.xp,mvt:b.mvt,atk:b.atk,t:3,r:12,boss:1,hero:1,pk:[1,1]};d.i=R.defs.length;R.defs.push(d);return d});
  const picks=CHERO.map((h,i)=>i).sort(()=>rnd()-.5);while(picks.length<12)picks.push(rnd()*CHERO.length|0);
  const used=[];let made=0;R.hd=0;R.sealed=0;
  for(const hi of picks){const H=CHERO[hi];
   for(let t=0;t<6000;t++){const tx=20+(rnd()*(R.GW-40)|0),ty=20+(rnd()*(R.GW-40)|0),x=tx*TS+8,y=ty*TS+8,b=coarse(R,R.bio,x,y);if(b<3||b===5)continue;
    const zn=coarse(R,R.zone,x,y),z5=b<=2?0:zn===0?1:zn===1?2:zn===2?3:4;if(z5<H.z0)continue;
    if(Math.hypot(x-R.SX,y-R.SY)<1400)continue;if(used.some(u=>Math.hypot(u.x-x,u.y-y)<900))continue;
    clearTiles(R,tx,ty);used.push({x,y});
    const L=mkEnt(R,defs[hi],x,y);L.ch=1;L.hi=hi;R.en.set(L.id,L);
    const md=R.byId[H.m];if(md)for(let i=0;i<H.nm;i++){const a=i/H.nm*6.283,mx=x+Math.cos(a)*44,my=y+Math.sin(a)*44;if(!canMove(R,mx,my,md.r*.6))continue;const m=mkEnt(R,md,mx,my);m.ldr=L.id;R.en.set(m.id,m)}
    made++;break}}
  R.hn=made;console.log('champions placed',made,R.a);
  for(const c of players(R.a))c.send({t:'rready',ids:R.defs.map(d=>d.id)})}
 function homeStep(R,e,ps,dt,bul,d){const sight=e.ch?224:176,L=e.ldr?R.en.get(e.ldr):null;
  if(!e.ag){if(d<sight||(L&&L.ag)){e.ag=1;e.az=0;wakeG(R,e)}}
  else if(d>sight*1.9){e.az=(e.az||0)+dt;if(e.az>3){e.ag=0;e.az=0}}else e.az=0;
  if(e.ag){wstep(R,e,ps,dt,bul);return}
  e.wt-=dt;if(e.wt<=0){e.wt=1.5+rnd()*2;const a=rnd()*6.283,r=e.ch?0:rnd()*56;e.tx=e.home.x+Math.cos(a)*r;e.ty=e.home.y+Math.sin(a)*r}
  if(e.tx===undefined)return;const dx=e.tx-e.x,dy=e.ty-e.y,l=Math.hypot(dx,dy);if(l<3)return;const s=e.def.spd*.35*dt,nx=e.x+dx/l*s,ny=e.y+dy/l*s;if(canMove(R,nx,ny,e.def.r*.6)){e.x=nx;e.y=ny}}
 function beacon(R,ps){if(!ps.length||R.chFor!==R.defs)return;const l=[];for(const e of R.en.values())if(e.ch)l.push([e.id,e.hi,Math.round(e.x),Math.round(e.y),Math.max(1,Math.round(e.hp/e.def.hp*100))]);const m={t:'rch',n:R.hn|0,d:R.hd|0,s:R.sealed?1:0,l};for(const p of ps)p.send(m)}
 function champDone(R){R.hd=(R.hd||0)+1;if(R.hn>0&&R.hd>=R.hn&&!R.sealed){R.sealed=1;console.log('realm sealed',R.a)}beacon(R,players(R.a))}
 function saveSpawn(R){try{const h=/^realm:([a-z0-9]+)/.exec(R.a);if(!h||R.SX===undefined)return;fsx.mkdirSync(MAPDIR,{recursive:true});fsx.writeFileSync(pth.join(MAPDIR,h[1]+'.sp'),Math.round(R.SX)+','+Math.round(R.SY));if(R.camps)fsx.writeFileSync(pth.join(MAPDIR,h[1]+'.camps'),JSON.stringify(R.camps.map(c=>[c.x,c.y])))}catch(e){}}
 function campTick(R,ps){if(!R.camps||!R.ready||R.sealed)return;const n=Date.now();if(n-(R.cpn||0)<250)return;R.cpn=n;const o=R.byId.orc,ch=R.byId.banditchief;if(!o||!ch)return;
  for(const cp of R.camps){if(cp.done)continue;let hit=false;for(const p of ps)if(Math.abs(cp.x-p.x)<420&&Math.abs(cp.y-p.y)<420&&Math.hypot(cp.x-p.x,cp.y-p.y)<420){hit=true;break}
   if(!hit)continue;cp.done=1;const mk=(d,x,y)=>{if(!canMove(R,x,y,d.r*.6))return;const e={id:R.nid++,def:d,x,y,hp:d.hp,cd:rnd()*2,ph:rnd()*6.28,wa:rnd()*6.28,wt:rnd()*2,by:new Set(),ang:rnd()*6.28};R.en.set(e.id,e)};
   for(let i=0;i<6;i++)mk(o,cp.x+Math.cos(i)*34,cp.y+Math.sin(i)*34);mk(ch,cp.x,cp.y+8);console.log('bandit camp sprung',R.a)}}
 const TITD=[
 {id:'ymir',n:'Ymir the Frostborn',hp:100000,dmg:34,z0:1,bio:[14],mn:['frostwolf','yeti']},
 {id:'surtr',n:'Surtr, Flamebringer',hp:115000,dmg:36,z0:2,bio:[15],mn:['ashhound','magmagolem']},
 {id:'apophis',n:'Apophis, Devourer of Dawn',hp:110000,dmg:36,z0:1,bio:[16],mn:['mirelurker','bogwitch']},
 {id:'cronus',n:'Cronus, Lord of Hours',hp:130000,dmg:38,z0:3,bio:[],mn:['wraith','lich']},
 {id:'tiamat',n:'Tiamat, Mother of Chaos',hp:125000,dmg:38,z0:2,bio:[],mn:['harpy','demon']}];
 function resendReady(R){for(const c of players(R.a))c.send({t:'rready',ids:R.defs.map(d=>d.id)})}
 function bossDefs(R){let add=false;
  if(!R.tdefs){R.tdefs=TITD.map((D,i)=>{const d={id:'T:'+i,n:D.n,hp:D.hp,spd:0,dmg:Math.round(D.dmg*1.25),xp:3000,mvt:'still',atk:'none',t:3,r:18,boss:1,pk:[1,1]};d.i=R.defs.length;R.defs.push(d);return d});add=true}
  if(R.evb&&!R.edefs){R.edefs=R.evb.map((b,i)=>{const d={id:'E:'+i,n:b.n,hp:b.hp*3.4,spd:b.spd,dmg:Math.round(b.dmg*1.25),xp:b.xp,mvt:b.mvt,atk:b.atk,t:3,r:b.r,boss:1,pk:[1,1],fin:b.fin};d.i=R.defs.length;R.defs.push(d);return d});add=true}
  return add}
 function notify(ps,s){for(const p of ps)p.send({t:'rnote',s})}
 function plainEnt(R,def,x,y){return{id:R.nid++,def,x,y,hp:def.hp,cd:rnd()*2,ph:rnd()*6.28,wa:rnd()*6.28,wt:rnd()*2,by:new Set(),ang:rnd()*6.28}}
 function spawnTitan(R,ps){const p=ps[rnd()*ps.length|0],di=rnd()*TITD.length|0,D=TITD[di];let pos=null;
  for(let t=0;t<900&&!pos;t++){const an=rnd()*6.283,r=900+rnd()*(t<500?900:2400),x=p.x+Math.cos(an)*r,y=p.y+Math.sin(an)*r;if(x<400||y<400||x>R.GW*TS-400||y>R.GW*TS-400)continue;
   const b=coarse(R,R.bio,x,y);if(!(b>=2&&b<=4||b>=14))continue;if(z5of(R,x,y)<D.z0)continue;if(t<500&&D.bio.length&&!D.bio.includes(b))continue;pos={x,y}}
  if(!pos)return false;const tx=pos.x/TS|0,ty=pos.y/TS|0;
  for(let dy=-14;dy<=14;dy++)for(let dx=-14;dx<=14;dx++){if(dx*dx+dy*dy>200)continue;const ux=tx+dx,uy=ty+dy;if(ux<0||uy<0||ux>=R.GW||uy>=R.GW)continue;const bb=coarse(R,R.bio,ux*TS,uy*TS);if(bb>=2&&bb!==5){const i=uy*R.GW+ux;R.blk[i>>3]&=~(1<<(i&7))}}
  R.tdefs[di].hp=Math.round(D.hp*1.5*(1+.6*Math.min(ps.length-1,9)));const e=plainEnt(R,R.tdefs[di],pos.x,pos.y);e.bt='t';e.ti=di;e.cx=pos.x;e.cy=pos.y;e.inv=0;e.ph0=1;e.tm={};R.en.set(e.id,e);R.tit=e;
  const dir=['EAST','SOUTH-EAST','SOUTH','SOUTH-WEST','WEST','NORTH-WEST','NORTH','NORTH-EAST'][((Math.atan2(pos.y-p.y,pos.x-p.x)/6.2832*8+8.5)|0)%8];
  notify(ps,'A TITAN STIRS: '+D.n+' - '+dir);console.log('titan spawned',D.id,R.a);return true}
 function titanAct(R,e,ps,dt,bul){
  const now=Date.now()/1000,D=TITD[e.ti],def=e.def,m=def.dmg;
  let nearN=0;for(const q of ps)if(Math.hypot(q.x-e.x,q.y-e.y)<900)nearN++;e.solo=nearN<2;if(e.solo&&nearN>=1&&now>=(e.sn||0)){e.sn=now+25;notify(ps,def.n.toUpperCase()+' SHRUGS OFF A LONE HERO - BRING ALLIES!')}
  if(e.hp<def.hp&&!(e.inv>0))e.hp=Math.min(def.hp,e.hp+def.hp*(e.solo?.08:.004)*dt);
  const f=e.hp/def.hp,ph=f>.66?1:f>.33?2:3,[p,d]=nearest(ps,e.x,e.y);
  if(!p||d>560){e.pull=0;return}
  if(ph>e.ph0){e.ph0=ph;e.inv=3;e.tm={};e.pull=0;notify(ps,def.n.toUpperCase()+' - PHASE '+ph);
   const mk=(id,n)=>{const t=R.byId[id];if(t)for(let i=0;i<n;i++){const x=e.x+Math.cos(i*1.7)*70,y=e.y+Math.sin(i*1.7)*70;if(canMove(R,x,y,t.r*.6)){const q=plainEnt(R,t,x,y);R.en.set(q.id,q)}}};
   if(ph===2){mk(D.mn[0],4);mk(D.mn[1],1)}else mk(D.mn[1],3)}
  if(e.inv>0){e.inv-=dt;return}
  if(bul.length>1200)return;
  const a=Math.atan2(p.y-e.y,p.x-e.x),tm=e.tm||(e.tm={}),ev=(k,s)=>{if(now>=(tm[k]||0)){tm[k]=now+s;return true}return false};
  const B=(ang,v,sz)=>bul.push([Math.round(e.x),Math.round(e.y),+ang.toFixed(3),v,Math.round(m),420,sz||4]);
  const fan=(n,sp,v)=>{for(let i=0;i<n;i++)B(a+(i-(n-1)/2)*sp,v)},ring=(n,v,off)=>{for(let i=0;i<n;i++)B(i/n*6.2832+(off||0),v)};
  const wall=(v,gw)=>{const gap=(rnd()*15|0)-7;for(let i=-9;i<=9;i++){if(Math.abs(i-gap)<=gw)continue;const o=i*13;bul.push([Math.round(e.x+Math.cos(a+1.5708)*o),Math.round(e.y+Math.sin(a+1.5708)*o),+a.toFixed(3),v,Math.round(m),460,3])}};
  const zone=z=>{for(const q of ps)if(Math.hypot(q.x-z.x,q.y-z.y)<1000)q.send({t:'rz',z})};
  const tel=(x,y,r,t,dd,n,pool)=>zone({k:'tel',x:Math.round(x),y:Math.round(y),r,t,t0:t,d:Math.round(dd),n:n||0,pool:pool||0});
  const around=(n,rr,fn)=>{for(let i=0;i<n;i++)fn(p.x+(rnd()*2-1)*rr,p.y+(rnd()*2-1)*rr)};
  const slow=()=>zone({k:'slow',x:Math.round(p.x),y:Math.round(p.y),r:58,t:6});
  if(ph>=2)extraPat(R,e,ps,bul,p,a,ph,ev,m,zone);switch(D.id){
   case'ymir':
    if(ph===1){if(ev('a',1.5))fan(9,.1,130);if(ev('b',3.4))around(5,60,(x,y)=>tel(x,y,26,1.1,m*1.2,8))}
    else if(ph===2){if(ev('a',.12)){e.sa=(e.sa||0)+.21;for(let i=0;i<3;i++)B(e.sa+i*2.094,105)}if(ev('b',2.2))fan(7,.14,140);if(ev('c',4))ring(20,90,now)}
    else{if(now>=(e.szT||0)){e.szT=now+14;zone({k:'safe',x:Math.round(e.cx),y:Math.round(e.cy),r0:300,rmin:85,dur:12,t:12,d:Math.round(m),r:300,tk:0})}if(ev('a',1.2))fan(11,.12,140);if(ev('c',3))ring(18,110,0);if(ev('b',2.4))around(6,70,(x,y)=>tel(x,y,28,1.0,m*1.3,8))}break;
   case'surtr':
    if(ph===1){if(ev('a',1.3))around(3,70,(x,y)=>tel(x,y,34,1.2,m*1.3,8));if(ev('b',4.2))wall(90,1)}
    else if(ph===2){if(ev('a',1.3))around(3,70,(x,y)=>tel(x,y,34,1.2,m*1.3,8,1));if(ev('c',4))e.dr=-(e.dr||1);if(ev('b',.08)){e.sa=(e.sa||0)+.13*(e.dr||1);for(let i=0;i<2;i++)B(e.sa+i*3.1416,120)}if(ev('d',4.5))wall(90,1)}
    else{if(ev('a',1.1))around(5,80,(x,y)=>tel(x,y,34,1.1,m*1.4,8,1));if(ev('c',4))e.dr=-(e.dr||1);if(ev('b',.08)){e.sa=(e.sa||0)+.12*(e.dr||1);for(let i=0;i<4;i++)B(e.sa+i*1.5708,120)}if(ev('d',3))wall(100,1)}break;
   case'apophis':
    if(ph===1){if(ev('a',1.2))fan(3,.12,120);if(ev('b',3))tel(p.x,p.y,36,.8,0,0,1)}
    else if(ph===2){if(ev('a',.1)){e.wh=(e.wh||0)+.1;for(let i=0;i<6;i++)B(e.wh+i*.09,100)}if(ev('b',2.5))tel(p.x,p.y,36,.8,0,0,1);if(ev('c',1.6))fan(3,.14,125)}
    else{e.pull=1;if(ev('a',.9)){e.ro=(e.ro||0)+.2;ring(14,85,e.ro)}if(ev('b',1.4))fan(3,.12,130);if(ev('c',2.2))tel(p.x,p.y,36,.8,0,0,1)}break;
   case'cronus':
    if(ph===1){if(ev('a',2.2))ring(16,110,0);if(ev('b',2))fan(3,.16,140)}
    else if(ph===2){if(ev('a',2.4))ring(20,110,0);if(ev('b',3.5))slow();if(ev('c',1.8))fan(5,.14,140)}
    else{if(ev('a',.25)){e.sa=(e.sa||0)+.35;for(let i=0;i<4;i++)B(e.sa+i*1.5708,120)}if(ev('b',3))slow();if(ev('c',4))ring(22,90,now)}break;
   case'tiamat':{const hs=ph===1?[0,1]:ph===2?[0,1,2,3]:[0,1,2,3,4],h=hs[(((now-(e.hT||(e.hT=now)))/4.5)|0)%hs.length],h2=ph===3?(h+2)%5:-1;
    for(const k of(h2>=0?[h,h2]:[h])){
     if(k===0&&ev('h0',.13))B(a+(rnd()-.5)*.08,150,3);
     else if(k===1&&ev('h1',.1)){e.sa=(e.sa||0)+.2;for(let i=0;i<2;i++)B(e.sa+i*3.1416,115)}
     else if(k===2&&ev('h2',2.2))wall(95,1);
     else if(k===3&&ev('h3',1.1))for(let i=-1;i<=1;i++)B(a+i*.5,70,5);
     else if(k===4&&ev('h4',1.8)){ring(18,100,now);around(3,70,(x,y)=>tel(x,y,28,1.0,m*1.2,6))}}break}
  }}
 function extraPat(R,e,ps,bul,p,a,ph,ev,m,zone){
  if(!ev('x',ph===2?7:5.5))return;
  const B=(x,y,ang,v,sz)=>{if(bul.length<1300)bul.push([Math.round(x),Math.round(y),+ang.toFixed(3),v,Math.round(m),420,sz||4])};
  const tel=(x,y,r,t,d,n)=>zone({k:'tel',x:Math.round(x),y:Math.round(y),r,t,t0:t,d:Math.round(d),n:n||0,pool:0});
  const k=rnd()*7|0;
  if(k===0){for(let i=0;i<6;i++)tel(e.x+Math.cos(a)*(90+i*70),e.y+Math.sin(a)*(90+i*70),30,1+i*.2,m*1.3,6)}
  else if(k===1){const px=Math.cos(a+1.5708),py=Math.sin(a+1.5708),gap=(rnd()*7|0)-3;for(const sg of[-1,1]){const bx=p.x+px*sg*280,by=p.y+py*sg*280,ang=Math.atan2(p.y-by,p.x-bx);for(let i=-5;i<=5;i++){if(Math.abs(i-gap)<=1)continue;B(bx+Math.cos(a)*i*26,by+Math.sin(a)*i*26,ang,70,3)}}}
  else if(k===2){for(let r=0;r<3;r++)for(let i=0;i<16;i++)B(e.x,e.y,i/16*6.2832+r*.2,80+r*20)}
  else if(k===3){const rot=rnd()*6.28;for(let i=0;i<8;i++)for(const s of[70,95,120])B(e.x,e.y,i*.7854+rot,s)}
  else if(k===4){for(let i=0;i<8;i++)tel(p.x+Math.cos(i*.7854)*95,p.y+Math.sin(i*.7854)*95,34,1.3,m*1.2,4)}
  else if(k===5){for(let i=0;i<5;i++)B(e.x,e.y,a+(i-2)*.05,210,3)}
  else{const g=rnd()*6.2832;for(let i=0;i<36;i++){const ang=i/36*6.2832;if(Math.abs(Math.atan2(Math.sin(ang-g),Math.cos(ang-g)))<.36)continue;B(e.x,e.y,ang,95)}}}
 function bossStep(R,e,ps,dt,bul){if(e.bt==='t')titanAct(R,e,ps,dt,bul);else wstep(R,e,ps,dt,bul)}
 function bossTick(R,ps,dt){if(!R.ready||R.chFor!==R.defs||!R.tdefs||R.sealed)return;
  if(R.tit&&!R.en.has(R.tit.id)){R.tit=null;R.ttT=300+rnd()*240}
  if(!R.tit){if(R.ttT===undefined)R.ttT=150+rnd()*100;R.ttT-=dt;if(R.ttT<=0){if(!spawnTitan(R,ps))R.ttT=30}}
  if(R.evBoss&&!R.en.has(R.evBoss.id)){if(R.evBoss.def.fin){R.evS=0;R.evs=0}R.evBoss=null}
  const st=R.evS||0;
  if(R.edefs&&!R.evBoss&&st<R.edefs.length&&st<3&&(R.evs||0)>=1800*(st+1)){const p=ps[rnd()*ps.length|0];
   for(let k=0;k<20;k++){const bx=p.x+Math.cos(k)*200,by=p.y+Math.sin(k)*200;if(canMove(R,bx,by,12)){const e=plainEnt(R,R.edefs[st],bx,by);e.bt='e';e.ev=1;R.en.set(e.id,e);R.evBoss=e;R.evS=st+1;notify(ps,R.edefs[st].n.toUpperCase()+' HAS AWAKENED!');console.log('event boss',R.edefs[st].n,R.a);break}}}}
 function bossBeacon(R,ps){if(!ps.length||!R.tit||R.chFor!==R.defs)return;const e=R.tit,m={t:'rbt',l:[['t',e.id,e.ti,Math.round(e.x),Math.round(e.y),Math.max(1,Math.round(e.hp/e.def.hp*100)),e.inv>0?1:0,Math.round(e.cx),Math.round(e.cy),e.pull?1:0]]};for(const p of ps)p.send(m)}
 function z5of(R,x,y){const b=coarse(R,R.bio,x,y),zn=coarse(R,R.zone,x,y);return b<=2?0:zn===0?1:zn===1?2:zn===2?3:4}
 function getRealm(a){let R=realms.get(a);if(!R){R={a,ep:Date.now().toString(36)+'_'+(++realmEpoch),ready:false,parts:{},need:0,defs:[],byId:{},bmon:{},en:new Map(),nid:1,last:Date.now(),spawnT:{},blk:null,GW:0,cg:0,bio:null,zone:null};realms.set(a,R);preload(R)}return R}
 const solid=(R,x,y)=>{const tx=x/TS|0,ty=y/TS|0;if(x<0||y<0||tx>=R.GW||ty>=R.GW)return true;const i=ty*R.GW+tx;return (R.blk[i>>3]>>(i&7)&1)===1};
 const canMove=(R,x,y,r)=>!solid(R,x-r,y-r)&&!solid(R,x+r,y-r)&&!solid(R,x-r,y+r)&&!solid(R,x+r,y+r);
 const coarse=(R,arr,x,y)=>{const cx=clamp(x/TS/8|0,0,R.cg-1),cy=clamp(y/TS/8|0,0,R.cg-1);return arr[cy*R.cg+cx]};
 function finishMap(R,msgs){
  try{const b=Buffer.concat(R.parts.order.map(i=>R.parts.data[i]));const raw=R.parts.gz?zlib.gunzipSync(b):b;
   const gw=R.parts.GW,cg=R.parts.cg,blkLen=Math.ceil(gw*gw/8);
   if(raw.length!==blkLen+2*cg*cg)throw Error('bad map size');
   R.GW=gw;R.cg=cg;R.blk=raw.subarray(0,blkLen);R.bio=raw.subarray(blkLen,blkLen+cg*cg);R.zone=raw.subarray(blkLen+cg*cg);
   R.ready=true;saveMap(R,raw);R.parts={};console.log('realm map ready',R.a,gw+'x'+gw);announce(R)}
  catch(e){console.log('realm map rejected:',e.message);R.parts={};R.need=0}}
 function announce(R){champs(R);for(const c of players(R.a)){c.rrA=R.a;c.send({t:'rready',ids:R.defs.map(d=>d.id)})}}
 function msg(c,m){
  if(['rrefresh','rack','rpos','rsum','rdef','rmap','rhit'].includes(m.t)&&(!/^realm:[a-z0-9]+(?:\.\d+)?$/.test(c.area||'')||(m.a!==undefined&&m.a!==c.area)))return true;
  if(m.t==='rrefresh'){const R=realms.get(c.area);if(R&&R.ready&&Date.now()-(c.refreshAt||0)>1000){c.refreshAt=Date.now();c.rrA=c.area;c.send({t:'rready',ids:R.defs.map(d=>d.id)})}return true}
  if(m.t==='rack'){const R=realms.get(c.area);if(R&&R.ready&&m.a===c.area&&m.ep===R.ep&&!c.dead){c.rAck=R.ep;c.rAckAt=Date.now()}return true}
  if(m.t==='rpos'){const R=(typeof c.area==='string'&&c.area.startsWith('realm:'))?getRealm(c.area):null;
   if(R&&isFinite(+m.sx)&&isFinite(+m.sy)&&+m.sx>=0&&+m.sy>=0){R.SX=+m.sx;R.SY=+m.sy;if(Array.isArray(m.cp)&&!R.camps)R.camps=m.cp.slice(0,400).filter(q=>Array.isArray(q)&&isFinite(+q[0])&&isFinite(+q[1])).map(q=>({x:+q[0],y:+q[1],done:0}));if(Array.isArray(m.ev)&&!R.evb){const ev=m.ev.slice(0,4).filter(b=>b&&+b.hp>0&&+b.hp<1e6).map(b=>({id:String(b.id).slice(0,24),n:String(b.n||'Boss').slice(0,40),hp:+b.hp,spd:clamp(+b.spd||0,0,200),dmg:clamp(+b.dmg||0,0,500),xp:+b.xp||0,mvt:String(b.mvt||'chase').slice(0,12),atk:String(b.atk||'aim').slice(0,12),r:clamp(+b.r||12,4,40),fin:b.fin?1:0}));if(ev.length)R.evb=ev}
   saveSpawn(R);champs(R);if(R.chFor===R.defs&&bossDefs(R))resendReady(R)}
   return true}
  if(m.t==='rsum'){const R=(typeof c.area==='string'&&c.area.startsWith('realm:'))?getRealm(c.area):null,s=String(m.s||'').slice(0,40);
   if(R&&s){if(R.fromDisk&&R.sum&&s!==R.sum){console.log('monster table changed, asking for a new upload',R.a);R.ep=Date.now().toString(36)+'_'+(++realmEpoch);R.ready=false;R.fromDisk=false;R.defs=[];R.byId={};R.en.clear();R.blk=null;R.need=0;R.sum=s}else if(!R.sum)R.sum=s}
   return true}
  if(m.t==='rdef'){const R=getRealm(c.area);if(!c.area.startsWith('realm:')||R.defs.length)return true;
   const defs=Array.isArray(m.en)?m.en.slice(0,200).filter(d=>d&&typeof d.id==='string'&&d.hp>0&&d.hp<1e6).map(d=>({id:String(d.id).slice(0,24),hp:+d.hp,spd:clamp(+d.spd||0,0,200),dmg:clamp(+d.dmg||0,0,500),xp:+d.xp||0,mvt:String(d.mvt||'still'),atk:String(d.atk||'none'),t:+d.t||0,r:clamp(+d.r||8,2,40),boss:d.boss?1:0,pk:Array.isArray(d.pk)?[+d.pk[0]||1,+d.pk[1]||1]:[1,1]})):[];
   R.defs=defs;R.byId={};defs.forEach((d,i)=>{d.i=i;R.byId[d.id]=d});R.bmon={};if(m.bmon&&typeof m.bmon==='object')for(const k of Object.keys(m.bmon).slice(0,64))if(Array.isArray(m.bmon[k]))R.bmon[k]=m.bmon[k].filter(x=>R.byId[x]).slice(0,12);
   saveDefs(R);if(R.ready)announce(R);return true}
  if(m.t==='rmap'){const R=getRealm(c.area);if(R.ready||!c.area.startsWith('realm:'))return true;const p=R.parts;
   if(!p.data||m.i===0){R.parts={data:{},order:[],GW:Math.floor(+m.gw),cg:Math.floor(+m.cg),gz:!!m.gz,n:Math.floor(+m.n)};if(!(R.parts.GW>=64&&R.parts.GW<=4096&&R.parts.cg>=8&&R.parts.cg<=1024&&R.parts.n>=1&&R.parts.n<=40)){R.parts={};return true}}
   const P=R.parts;if(!P.data||typeof m.d!=='string'||m.d.length>400000)return true;const buf=Buffer.from(m.d,'base64');P.data[m.i]=buf;if(!P.order.includes(m.i))P.order.push(m.i);P.order.sort((a,b)=>a-b);
   if(P.order.length===P.n)finishMap(R);return true}
  if(m.t==='rhit'){const R=realms.get(c.area);if(!R||!R.ready||c.dead||m.a!==c.area||m.ep!==R.ep||c.rAck!==R.ep||Date.now()-(c.rAckAt||0)>2000||Date.now()-(c.posAt||0)>2000)return true;
   const b=c.hitB||(c.hitB={n:60,at:Date.now()});const now=Date.now();b.n=Math.min(60,b.n+(now-b.at)/1000*50);b.at=now;if(b.n<1)return true;b.n--;
   const e=R.en.get(+m.i),d=+m.d;if(!e||!(d>0))return true;if(e.inv>0)return true;if(Math.hypot(e.x-c.x,e.y-c.y)>1000||!dmgOK(c,Math.min(d,3000)))return true;
   e.hp-=Math.min(d,3000);e.by.add(c.id);e.last=c.id;if(e.home)wakeG(R,e);if(e.hp<=0)kill(R,e);return true}
  return false}
 function kill(R,e){if(e.def.fin)DUNV2.spawnPortal(R.a,e.x,e.y,z5of(R,e.x,e.y)+1,'final');else if(e.ch||e.bt||Math.random()<.003*((e.def.t||0)+1))DUNV2.spawnPortal(R.a,e.x,e.y,z5of(R,e.x,e.y)+1);R.score=(R.score||0)+(e.def.xp||0);R.evs=(R.evs||0)+(e.def.xp||0);R.en.delete(e.id);if(e.ch)champDone(R);const kid=e.last&&e.by.has(e.last)?e.last:[...e.by][0],kc=getClients().get(kid);for(const c of players(R.a)){const d=Math.hypot(e.x-c.x,e.y-c.y),w=c.id===kid?1:(e.by.has(c.id)?(e.ch||e.bt?1:3):(kc&&kc.party&&c.party===kc.party&&d<=600?3:0));if(d<VIEW+250||w>0)c.send({t:'rk',i:e.id,x:Math.round(e.x),y:Math.round(e.y),w,xp:e.def.xp,ch:e.ch?1:0})}}
 function spawnAt(R,px,py){
  const a=rnd()*6.283,r=650+rnd()*300,x=px+Math.cos(a)*r,y=py+Math.sin(a)*r;if(x<30||y<30||x>R.GW*TS-30||y>R.GW*TS-30)return 0;
  const bio=coarse(R,R.bio,x,y),zn=coarse(R,R.zone,x,y);let def=null;const L=R.bmon[bio];
  if(L&&L.length&&rnd()<.55)def=R.byId[L[rnd()*L.length|0]];
  if(!def){const o=R.defs.filter(d=>!d.boss&&d.t<=zn&&d.t>=zn-1&&d.hp>0);if(!o.length)return 0;def=o[rnd()*o.length|0]}
  const n=def.pk[0]+(rnd()*(def.pk[1]-def.pk[0]+1)|0);let made=0;
  for(let i=0;i<n;i++){const ex=x+rnd()*36-18,ey=y+rnd()*36-18;if(!canMove(R,ex,ey,def.r*.6))continue;
   const e={id:R.nid++,def,x:ex,y:ey,hp:def.hp,cd:rnd()*2,ph:rnd()*6.28,wa:rnd()*6.28,wt:rnd()*2,by:new Set(),ang:rnd()*6.28};R.en.set(e.id,e);made++}
  return made}
 const nearest=(ps,x,y)=>{let b=null,bd=1e12;for(const p of ps){const d=(p.x-x)**2+(p.y-y)**2;if(d<bd){bd=d;b=p}}return b?[b,Math.sqrt(bd)]:[null,1e9]};
 function step(R,e,ps,dt,bul){
  const d=e.def,[p,dist]=nearest(ps,e.x,e.y);let vx=0,vy=0,sp=d.spd;
  const toward=p?Math.atan2(p.y-e.y,p.x-e.x):0;
  switch(d.mvt){
   case'chase':if(p&&dist<AGGRO+60){vx=Math.cos(toward);vy=Math.sin(toward)}else{wander()}break;
   case'charge':if(p&&dist<AGGRO){vx=Math.cos(toward);vy=Math.sin(toward);sp*=1.5}else{wander()}break;
   case'orbit':if(p&&dist<AGGRO+40){const a=toward+(dist>100?.9:1.4),k=dist>100?1:-.6;vx=Math.cos(a)*k+Math.cos(toward)*(dist>100?.3:-.4);vy=Math.sin(a)*k+Math.sin(toward)*(dist>100?.3:-.4);e.ph+=dt}else wander();break;
   case'keep':if(p&&dist<AGGRO){if(dist>130){vx=Math.cos(toward);vy=Math.sin(toward)}else if(dist<85){vx=-Math.cos(toward);vy=-Math.sin(toward)}else{vx=Math.cos(toward+1.57)*.4;vy=Math.sin(toward+1.57)*.4}}else wander();break;
   case'wander':wander();break;
   default:break}
  function wander(){e.wt-=dt;if(e.wt<=0){e.wa=rnd()*6.283;e.wt=1+rnd()*2;e.mv=rnd()<.6}if(e.mv){vx=Math.cos(e.wa)*.5;vy=Math.sin(e.wa)*.5}}
  const nx=e.x+vx*sp*dt,ny=e.y+vy*sp*dt,r=d.r*.6;if(canMove(R,nx,ny,r)){e.x=nx;e.y=ny}else if(canMove(R,nx,e.y,r))e.x=nx;else if(canMove(R,e.x,ny,r))e.y=ny;else e.wt=0;
  e.cd-=dt;
  if(p&&dist<ATK_RANGE&&d.atk!=='none'&&e.cd<=0){
   const a=Math.atan2(p.y-e.y,p.x-e.x),dm=d.dmg,add=(ang,v,dd,sz)=>bul.push([Math.round(e.x),Math.round(e.y),+ang.toFixed(3),v,Math.max(1,Math.round(dd)),200,sz||0]);
   switch(d.atk){
    case'aim':add(a,80,dm);e.cd=1.4;break;
    case'shoot3':for(let i=-1;i<=1;i++)add(a+i*.24,85,dm);e.cd=1.8;break;
    case'ring':for(let i=0;i<10;i++)add(i/10*6.283+e.ph,60,dm);e.cd=2.6;break;
    case'ring2':for(let i=0;i<14;i++){add(i/14*6.283,60,dm);add(i/14*6.283+.22,45,dm)}e.cd=3.2;break;
    case'burst':for(let i=0;i<5;i++)add(a+(rnd()-.5)*.3,105,dm);e.cd=2.2;break;
    case'spiral':e.ang+=.5;add(e.ang,70,dm);add(e.ang+3.14,70,dm);e.cd=.2;break;
    case'cross':for(let i=0;i<4;i++)add(i*1.5708+e.ph,70,dm);e.ph+=.3;e.cd=2;break;
    case'big':add(a,55,dm*1.5,6);e.cd=2.4;break;
    case'boss':for(let i=0;i<24;i++)add(i*.2618+e.ph,60,dm,4);for(let i=-2;i<3;i++)add(a+i*.15,90,dm);e.ph+=.3;e.cd=1.2;break;
    case'boss2':e.ang+=.3;for(let i=0;i<4;i++)add(e.ang+i*1.5708,70,dm,4);e.cd=.18;e.sp2=(e.sp2||0)+.18;if(e.sp2>=6){e.sp2=0;const sd=R.byId.spider;if(sd)for(let i=0;i<3;i++){const sx=e.x+i*10-10,sy=e.y+14;if(canMove(R,sx,sy,sd.r*.6)){const q={id:R.nid++,def:sd,x:sx,y:sy,hp:sd.hp,cd:rnd()*2,ph:rnd()*6.28,wa:rnd()*6.28,wt:rnd()*2,by:new Set(),ang:rnd()*6.28};R.en.set(q.id,q)}}}break;
    case'boss3':for(let i=0;i<6;i++){e.ang+=.22;add(e.ang+i*1.0472,70,dm,4)}e.cd=.2;e.c3=(e.c3||0)+.2;if(e.c3>=3){e.c3=0;for(let i=0;i<20;i++)add(i*.314,75,dm,4)}break;
    default:e.cd=2}}}
 function tick(R,dt){
  const ps=players(R.a);if(!ps.length){if(Date.now()-R.last>600000)realms.delete(R.a);return}R.last=Date.now();
  const active=ps.filter(p=>p.rAck===R.ep&&Date.now()-(p.rAckAt||0)<2000&&Date.now()-(p.posAt||0)<2000);
  for(const p of active){R.spawnT[p.id]=(R.spawnT[p.id]||0)-dt;if(R.spawnT[p.id]<=0){R.spawnT[p.id]=.5;let near=0;for(const e of R.en.values())if(Math.abs(e.x-p.x)<1000&&Math.abs(e.y-p.y)<1000)near++;if(near<28&&!R.sealed)spawnAt(R,p.x,p.y)}}
  const bul=[];for(const e of R.en.values()){if(!active.length)break;const [,d]=nearest(active,e.x,e.y);if(d>KEEP&&!e.home&&!e.bt){R.en.delete(e.id);continue}if(e.home){homeStep(R,e,active,dt,bul,d);continue}if(e.bt){bossStep(R,e,active,dt,bul);continue}step(R,e,active,dt,bul)}
  if(bul.length)for(const p of active){const mine=bul.filter(b=>Math.abs(b[0]-p.x)<VIEW+100&&Math.abs(b[1]-p.y)<VIEW+100);if(mine.length)p.send({t:'rb',b:mine.slice(0,200)})}
  if(active.length){campTick(R,active);bossTick(R,active,dt)}R.ct=(R.ct||0)+dt;if(R.ct>=1){R.ct=0;beacon(R,ps);bossBeacon(R,ps)}R.bt=(R.bt||0)+dt;if(R.bt>=.1){R.bt=0;for(const p of ps){const l=[];for(const e of R.en.values()){if(Math.abs(e.x-p.x)>VIEW||Math.abs(e.y-p.y)>VIEW)continue;l.push([e.id,e.def.i,Math.round(e.x),Math.round(e.y),Math.max(1,Math.round(e.hp/e.def.hp*100))]);}p.send({t:'rs',e:l})}}}
 setInterval(()=>{const now=Date.now();for(const c of getClients().values())if(c.hi&&typeof c.area==='string'&&c.area.startsWith('realm:'))getRealm(c.area);for(const [a,R] of realms){
   if(!R.ready){const ps=players(a);if(R.parts&&R.parts.data&&now-R.need>15000)R.parts={};if(ps.length&&now-R.need>5000&&!(R.parts&&R.parts.data)){R.need=now;R.tries=(R.tries||0)+1;const up=ps[R.tries%ps.length];console.log('realm asks for map:',a,'from',up.name,'try',R.tries);up.send({t:'rneed',a});}continue}
   champs(R);for(const c of players(a))if(c.rrA!==a){c.rrA=a;c.send({t:'rready',ids:R.defs.map(d=>d.id)})}
   try{tick(R,SIM)}catch(e){console.log('realm tick error',e.message)}}},1000*SIM);
 return {msg,realms};
};


return module.exports})()(()=>C);
const srv=http.createServer((q,r)=>{r.writeHead(200,{'Content-Type':'text/plain'});r.end('Realm of Myths server online: '+[...C.values()].filter(x=>x.hi).length+' players\n')});
srv.on('upgrade',(req,sock)=>{const key=req.headers['sec-websocket-key'];if(!key){sock.destroy();return}
 sock.write('HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Accept: '+crypto.createHash('sha1').update(key+GUID).digest('base64')+'\r\n\r\n');
 const c=new Cl(sock);C.set(c.id,c);sock.on('data',d=>onData(c,d));sock.on('error',()=>{});
 sock.on('close',()=>{DUNV2.leave(c);C.delete(c.id);if(c.hi)console.log('-',c.name,'('+[...C.values()].filter(x=>x.hi).length+' online)');if(c.party)leaveParty(c);if(c.tr)endTrade(c,c.name+' disconnected');dunLeave(c)})});
setInterval(()=>{for(const c of C.values())c.msgs=0},1000);
setInterval(()=>{const by=new Map();for(const c of C.values())if(c.hi&&c.area){if(!by.has(c.area))by.set(c.area,[]);by.get(c.area).push(c)}
 for(const g of by.values())for(const c of g){const l=[];for(const o of g){if(o===c||blocked(c,o)||o.dead||(o.posAt&&Date.now()-o.posAt>5000))continue;l.push({i:o.id,n:o.name,h:o.hero,s:o.eq,L:o.L,hp:+o.hp.toFixed(2),x:Math.round(o.x),y:Math.round(o.y),f:o.f,p:o.party,d:o.d||'down',k:o.k||0,st:(o.party&&o.party===c.party)?(o.st||[]):[]})}
  l.sort((a,b)=>Math.hypot(a.x-c.x,a.y-c.y)-Math.hypot(b.x-c.x,b.y-c.y));c.send({t:'ps',l:l.slice(0,40)})}
 for(const c of C.values())if(c.hi&&!c.area)c.send({t:'ps',l:[]})},50);
srv.listen(PORT,()=>console.log('Realm of Myths server listening on port '+PORT+'\nPlayers connect with  ws://<this-computer-ip>:'+PORT));

const GRAVES=new Map(),GFILE=process.env.GRAVES_FILE||require('path').join(__dirname,'graves.json');let gT=0;
try{const j=JSON.parse(require('fs').readFileSync(GFILE,'utf8')),now=Date.now();for(const a in j){const l=(Array.isArray(j[a])?j[a]:[]).filter(g=>g&&now-g.t<36*36e5);if(l.length)GRAVES.set(a,l)}}catch(e){}
function gSave(){clearTimeout(gT);gT=setTimeout(()=>{try{const o={};for(const [a,l] of GRAVES)o[a]=l;require('fs').writeFileSync(GFILE,JSON.stringify(o))}catch(e){}},2000)}
function graveMsg(c,m){
 if(m.t==='grave'){const a=String(m.a||'').slice(0,40);if(!/^realm:[a-z0-9]+(\.\d+)?$/.test(a)||!socialBudget(c,'grBudget',2,.02))return true;
  const g={i:Date.now()+'-'+c.id,n:c.name,h:String(m.h||'').replace(/[^A-Za-z0-9_\-]/g,'').slice(0,24),L:Math.max(1,Math.min(99,m.L|0)),x:Math.round(num(m.x)),y:Math.round(num(m.y)),t:Date.now()};
  let l=GRAVES.get(a);if(!l){l=[];GRAVES.set(a,l)}l.push(g);while(l.length>40)l.shift();gSave();
  for(const o of C.values())if(o.hi&&o.area===a)o.send({t:'grave',g});return true}
 if(m.t==='graves'){const a=String(m.a||'').slice(0,40),now=Date.now();c.send({t:'graves',a,l:(GRAVES.get(a)||[]).filter(g=>now-g.t<36*36e5)});return true}
 return false}
const DUNI=new Map();
function dunLeave(c){const i=c.dun;if(!i)return;c.dun=null;if(c.area==='dun:'+i)c.area='';const I=DUNI.get(i);if(!I)return;I.members.delete(c.id);if(!I.members.size){DUNI.delete(i);return}if(I.host===c.id){I.host=[...I.members][0];for(const id of I.members){const o=C.get(id);if(o)o.send({t:'dhost',inst:i,host:I.host})}}}
function dunMsg(c,m){
 const t=m.t;if(t!=='denter'&&t!=='dexit'&&t!=='ds'&&t!=='db'&&t!=='dh'&&t!=='dk'&&t!=='dz')return false;
 const sid=s=>String(s||'').replace(/[^A-Za-z0-9_\-]/g,'').slice(0,40);
 if(t==='denter'){const inst=sid(m.inst);if(!inst||!socialBudget(c,'denBudget',4,.5))return true;const cs=String(m.cs||'').slice(0,24);dunLeave(c);let I=DUNI.get(inst);if(!I){I={host:c.id,members:new Set(),cs};DUNI.set(inst,I)}else if(I.cs&&cs&&I.cs!==cs){c.send({t:'dbad',inst});return true}if(I.members.size>=8)return true;I.members.add(c.id);c.dun=inst;c.area='dun:'+inst;for(const id of I.members){const o=C.get(id);if(o)o.send({t:'dhost',inst,host:I.host})}return true}
 if(t==='dexit'){dunLeave(c);return true}
 const I=c.dun&&DUNI.get(c.dun);if(!I)return true;
 const members=f=>{for(const id of I.members){const o=C.get(id);if(o&&o.hi)f(o)}};
 if(t==='ds'){if(I.host!==c.id||!Array.isArray(m.e)||!socialBudget(c,'dsBudget',20,12))return true;const e=m.e.slice(0,130).map(q=>Array.isArray(q)?[q[0]|0,Math.round(num(q[1])),Math.round(num(q[2])),Math.max(1,Math.min(100,q[3]|0)),String(q[4]||'').slice(0,24)]:null).filter(Boolean);members(o=>{if(o!==c)o.send({t:'ds',e})});return true}
 if(t==='db'){if(I.host!==c.id||!Array.isArray(m.b)||!socialBudget(c,'dbBudget',40,30))return true;const b=m.b.slice(0,200).map(q=>Array.isArray(q)?[Math.round(num(q[0])),Math.round(num(q[1])),+num(q[2]).toFixed(3),Math.round(num(q[3])),Math.round(num(q[4])),Math.round(num(q[5])),Math.max(1,Math.min(10,num(q[6])||3)),String(q[7]||'#f77').slice(0,9)]:null).filter(Boolean);members(o=>{if(o!==c)o.send({t:'db',b})});return true}
 if(t==='dz'){if(I.host!==c.id||!socialBudget(c,'dzBudget',30,20))return true;const z=Array.isArray(m.z)?m.z.slice(0,9).map(v=>typeof v==='string'?v.slice(0,16):num(v)):null;if(!z)return true;members(o=>{if(o!==c)o.send({t:'dz',k:m.k==='t'?'t':'h',z})});return true}
 if(t==='dh'){if(I.host===c.id||!socialBudget(c,'dhBudget',80,60)||!dmgOK(c,Math.max(0,Math.min(3000,num(m.d)))))return true;const h=C.get(I.host);if(h)h.send({t:'dh',i:m.i|0,d:Math.max(0,Math.min(3000,num(m.d))),f:c.id});return true}
 if(t==='dk'){if(I.host!==c.id)return true;const x=num(m.x),y=num(m.y),k=m.k|0,by=Array.isArray(m.by)?m.by.slice(0,12).map(v=>v|0):[],xp=Math.max(0,Math.min(1e6,num(m.xp))),kc=C.get(k);
  members(o=>{const d=Math.hypot(o.x-x,o.y-y),w=o.id===k?1:(by.includes(o.id)?3:(kc&&kc.party&&o.party===kc.party&&d<=600?3:0));o.send({t:'dk',i:m.i|0,x:Math.round(x),y:Math.round(y),w,xp})});return true}
 return true}
function liveMsg(c,m){if(dunMsg(c,m)||graveMsg(c,m))return true;
 const same=f=>{for(const o of C.values())if(o!==c&&o.hi&&o.area===c.area&&!blocked(c,o))f(o)},inRealm=typeof c.area==='string'&&/^(realm|dun):/.test(c.area),sid=s=>String(s||'').replace(/[^A-Za-z0-9_\-]/g,'').slice(0,24);
 if(m.t==='sh'){if(!socialBudget(c,'shBudget',40,30))return true;const s={t:'sh',i:c.id,x:Math.round(num(m.x)),y:Math.round(num(m.y)),a:+num(m.a).toFixed(3),v:Math.max(10,Math.min(500,num(m.v))),rg:Math.max(10,Math.min(900,num(m.rg)||300)),col:String(m.col||'#fff').slice(0,9),sz:Math.max(1,Math.min(10,num(m.sz)||3)),pi:m.pi?1:0};same(o=>{if(Math.hypot(o.x-c.x,o.y-c.y)<700)o.send(s)});return true}
 if(m.t==='bg'){if(!inRealm||!socialBudget(c,'bgBudget',10,1))return true;const id=sid(m.id),items=Array.isArray(m.items)?m.items.slice(0,8):[];if(!id||!items.length||JSON.stringify(items).length>3000)return true;const s={t:'bg',id,x:Math.round(num(m.x)),y:Math.round(num(m.y)),col:String(m.col||'brown').slice(0,10),items,l:Math.max(5,Math.min(300,num(m.l)||60))};same(o=>o.send(s));return true}
 if(m.t==='bs'){if(!inRealm||!socialBudget(c,'bsBudget',20,5))return true;const id=sid(m.id),items=Array.isArray(m.items)?m.items.slice(0,8):[];if(!id||JSON.stringify(items).length>3000)return true;same(o=>o.send({t:'bs',id,items}));return true}
 if(m.t==='dp'){if(!inRealm||!socialBudget(c,'dpBudget',5,.5))return true;const id=sid(m.id);if(!id)return true;same(o=>o.send({t:'dp',id,x:Math.round(num(m.x)),y:Math.round(num(m.y)),k:Math.max(0,Math.min(60,m.k|0)),g:Math.max(0,Math.min(5,m.g|0)),f:m.f?1:0,l:Math.max(5,Math.min(600,num(m.l)||120))}));return true}
 return false}
// World chat is server-relayed; player identity never comes from chat packets.
const SOCIAL_DUNGEONS=["Redcap Warren", "Duat Catacombs", "Muspel Forge", "Drowned Atlantis", "Yomi Hollow", "Tartarus Pits", "Frostgrave", "Xibalba Depths", "Knossos Labyrinth", "Hecate's Crossroads", "Sphinx Sanctum", "Kraken's Maw", "Fenrir's Den", "Baba Yaga's Grove", "Anansi's Loom", "Quetzal Spire", "Talos Foundry", "Castle of the Unmade King", "Spiral Sanctum", "Skybridge Archipelago", "Colosseum of Echoes", "Conclave of Gates", "Wyrm's Run", "Pit of Trials", "Cinder Crossroads", "The Blind Deep", "Gearwright Gantry"];
let socialId=1;
function socialText(s){return typeof s==='string'?Array.from(s.replace(/[\x00-\x1f\x7f-\x9f\u202a-\u202e\u2066-\u2069]/g,' ').replace(/\s+/g,' ').trim()).slice(0,160).join(''):''}
function socialBudget(c,key,capacity,refill){const now=Date.now(),b=c[key]||(c[key]={n:capacity,at:now});b.n=Math.min(capacity,b.n+(now-b.at)/1000*refill);b.at=now;if(b.n<1)return false;b.n--;return true}
const DMG_CAP=+process.env.DMG_CAP||8000,DMG_RATE=+process.env.DMG_RATE||4000;
function dmgOK(c,d){const now=Date.now(),b=c.dmgB||(c.dmgB={n:DMG_CAP,at:now,warn:0});b.n=Math.min(DMG_CAP,b.n+(now-b.at)/1000*DMG_RATE);b.at=now;if(d>b.n){if(now-b.warn>10000){b.warn=now;console.log('damage limit hit:',c.name,Math.round(d))}return false}b.n-=d;return true}
const BAD_WORDS=/\b(f+u+c+k\w*|sh[i1]+t+\w*|b[i1]tch\w*|c[u]nt\w*|n[i1]gg\w*|f[a4]gg?[o0]t\w*|r[e3]tard\w*|wh[o0]re\w*|sl[u]t\w*|d[i1]ck\w*|p[u]ssy|a[s$]{2}hole\w*)\b/gi;
const chatFilter=t=>t.replace(BAD_WORDS,w=>'*'.repeat(w.length));
function chatReport(c,text){
 const rest=text.slice(8).trim();let t=null;
 for(const o of C.values())if(o.hi&&o!==c&&rest.toLowerCase().startsWith(o.name.toLowerCase())&&(!t||o.name.length>t.name.length))t=o;
 if(!t){c.send({t:'chaterror',text:'Player not found. Use /report NAME reason'});return true}
 if(!socialBudget(c,'repBudget',3,.01)){c.send({t:'chaterror',text:'Too many reports. Try again later.'});return true}
 const now=Date.now(),who=c.key||('n:'+c.name),reps=t.reps||(t.reps=new Map());
 for(const [k,v] of reps)if(now-v>600000)reps.delete(k);reps.set(who,now);
 const reason=rest.slice(t.name.length).trim().slice(0,80);
 try{require('fs').appendFileSync(require('path').join(__dirname,'reports.log'),JSON.stringify({at:new Date(now).toISOString(),reporter:c.name,reported:t.name,reason,last:t.lastChat||[],reports10min:reps.size})+'\n')}catch(e){}
 console.log('report:',c.name,'->',t.name,reason);
 c.blk.add(t.name.toLowerCase());
 c.send({t:'chaterror',text:'Report sent for '+t.name+'. You will no longer see their messages.'});
 if(reps.size>=3&&!(t.muteUntil>now)){t.muteUntil=now+600000;t.send({t:'chaterror',text:'You are muted for 10 minutes after player reports.'});console.log('auto-muted',t.name)}
 return true}
function chatOut(c,text){
 if(text[0]==='/'){if(text.toLowerCase().startsWith('/report '))return chatReport(c,text);c.send({t:'chaterror',text:'Commands: /report NAME reason (or click a chat line)'});return true}
 const now=Date.now();if(c.muteUntil>now){c.send({t:'chaterror',text:'You are muted for '+Math.ceil((c.muteUntil-now)/60000)+' more min after reports.'});return true}
 const f=chatFilter(text);(c.lastChat||(c.lastChat=[])).push(f);if(c.lastChat.length>3)c.lastChat.shift();
 socialBroadcast(c,{t:'chat',id:c.id,n:c.name,text:f,at:now,a:c.area});return true}
const RL_CAP=+process.env.REALM_CAP||40,RL_GOAL=+process.env.REALM_GOAL||12000;
const RL_NAMES=['Anansi','Fenrir','Medusa','Baba Yaga','Kitsune','Anubis','Quetzal','Susanoo','Loki','Hecate','Ra','Odin','Shiva','Morrigan','Tiamat','Baldur','Cernunnos','Pele','Tezcatlipoca','Sobek'];
const RL=new Map();
function rlParse(a){const m=/^realm:([a-z0-9]+)(?:\.(\d+))?$/.exec(String(a||''));return m?{h:m[1],n:+(m[2]||1)}:null}
function rlOpen(g){const n=g.next++;g.list.push({n,name:RL_NAMES[(n-1)%RL_NAMES.length]+(n>RL_NAMES.length?' '+Math.ceil(n/RL_NAMES.length):''),st:'open',closeAt:0,doneAt:0});return n}
function rlGet(h){let g=RL.get(h);if(!g){g={next:1,list:[]};RL.set(h,g);rlOpen(g);rlOpen(g)}return g}
function rlTell(h,n,msg){const a='realm:'+h+'.'+n;for(const o of C.values())if(o.hi&&o.area===a)o.send(msg)}
function rlPops(){const pops={};for(const o of C.values()){const r=o.hi&&rlParse(o.area);if(r){const k=r.h+'.'+r.n;pops[k]=(pops[k]||0)+1;rlGet(r.h)}}return pops}
function rlStep(){const now=Date.now(),pops=rlPops();
 for(const [h,g] of RL){
  for(const it of g.list){const key='realm:'+h+'.'+it.n,R=REALM.realms.get(key);
   if(it.st==='open'&&R&&R.ready&&(R.score||0)>=RL_GOAL){it.st='closing';it.closeAt=now+120000;rlTell(h,it.n,{t:'rcl',left:120,name:it.name});console.log('realm closing:',it.name)}
   else if(it.st==='closing'&&now>=it.closeAt){it.st='closed';it.doneAt=now;rlTell(h,it.n,{t:'revac'});if(R){R.en.clear();R.score=0}REALM.realms.delete(key);console.log('realm closed:',it.name)}
   else if(it.st==='closing'&&Math.ceil((it.closeAt-now)/1000)%30===0)rlTell(h,it.n,{t:'rcl',left:Math.ceil((it.closeAt-now)/1000),name:it.name})}
  g.list=g.list.filter(it=>!(it.st==='closed'&&now-it.doneAt>20000));
  const open=g.list.filter(it=>it.st==='open');
  if(open.length<2||(open.length<6&&open.every(it=>(pops[h+'.'+it.n]||0)>=RL_CAP*.7)))rlOpen(g)}}
setInterval(()=>{try{rlStep()}catch(e){console.log('realm list error',e.message)}},1000);
function rlQuery(c,m){const h=String(m.h||'').replace(/[^a-z0-9]/g,'').slice(0,12);if(!h||!socialBudget(c,'rlBudget',6,1))return true;
 const g=rlGet(h),now=Date.now(),pops=rlPops();
 c.send({t:'rl',h,l:g.list.map(it=>{const R=REALM.realms.get('realm:'+h+'.'+it.n);return{n:it.n,name:it.name,p:pops[h+'.'+it.n]||0,cap:RL_CAP,st:it.st,sc:Math.min(100,Math.floor(100*((R&&R.score)||0)/RL_GOAL)),left:it.st==='closing'?Math.max(0,Math.ceil((it.closeAt-now)/1000)):0}})});return true}
function socialBroadcast(c,m){for(const o of C.values())if(o.hi&&!blocked(c,o))o.send(m)}
function socialMsg(c,m){
 if(m.t==='rlq')return rlQuery(c,m);
 if(m.t==='socialHello'){c.send({t:'socialReady',v:1});return true}
 if(m.t==='chat'){
  const text=socialText(m.text);if(!text)return true;
  if(!socialBudget(c,'chatBudget',3,1)){c.send({t:'chaterror',text:'Please wait before sending another message.'});return true}
  return chatOut(c,text);
 }
 if(m.t==='dungeon'){
  if(!c.area.startsWith('realm:')||!Number.isInteger(m.k)||m.k<0||m.k>=SOCIAL_DUNGEONS.length||!Number.isInteger(m.g)||m.g<1||m.g>5)return true;
  if(!socialBudget(c,'dungeonBudget',2,.1))return true;
  socialBroadcast(c,{t:'dungeon',id:'d'+socialId++,k:m.k,g:m.g,name:SOCIAL_DUNGEONS[m.k],n:c.name,at:Date.now(),a:c.area});return true;
 }
 if(m.t==='buff'){
  const OK=['haste','might','ward','regen','focus','swift'];
  if(!OK.includes(m.id)||!c.party||!Array.isArray(m.to)||!socialBudget(c,'buffBudget',3,.5))return true;
  const dur=Math.max(3,Math.min(20,+m.dur||8));
  for(const id of m.to.slice(0,5)){const o=C.get(+id);if(!o||o===c||!o.hi||o.party!==c.party||o.area!==c.area||blocked(c,o))continue;if(Math.hypot(o.x-c.x,o.y-c.y)>300)continue;o.send({t:'buff',id:m.id,dur,from:c.name})}
  return true;
 }
 return false;
}
