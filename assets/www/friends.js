// friends.js: Friends tab in the pause menu (online status, hero, level, invite to party), teleport to party members, and friendly dots on the minimap.
(function(){
'use strict';
if(typeof NET==='undefined'||typeof LEAVE==='undefined'||typeof panel==='undefined'||typeof hud==='undefined')return;
const SN=()=>save.net,lc=s=>String(s).toLowerCase(),isFr=n=>SN().friends.some(f=>lc(f)===lc(n));
SN().fi=SN().fi||{};
const F={info:{},page:0,addName:'',addT:0,tp:null,cd:0,poll:0,sock:null,dirty:0,saveT:0,old:0};
const send=o=>{if(NET.ws&&NET.ws.readyState===1)NET.ws.send(JSON.stringify(o))};
const online=()=>NET.st==='on';
function curArea(){if(mode==='nexus')return 'nexus';if(mode!=='realm'||typeof R==='undefined'||!R||!R.bio)return '';let h=0;for(let i=0;i<R.bio.length;i+=997)h=(h*31+R.bio[i])|0;return 'realm:'+(h>>>0).toString(36)+'.'+(globalThis.RINST||1)}
const loc=a=>a==='nexus'?'Nexus':/^realm:/.test(a)?'Realm':/^(dun|solo)/.test(a)?'Dungeon':'';
const inDun=a=>/^(dun|solo)/.test(a||'');
const heroName=h=>h?(typeof CN==='function'?CN(h):h):'';
function names(){const s=new Set(SN().friends.map(lc));if(NET.party)for(const m of NET.party.members)if(!NET.me||m.id!==NET.me.id)s.add(lc(m.n));if(F.addName)s.add(lc(F.addName));return[...s].slice(0,60)}
function poll(){if(online()){F.poll=Date.now();send({t:'ol',names:names()})}}
const live=k=>{const e=F.info[k];return e&&Date.now()-e.at<(ui==='friends'?9000:35000)?e:null};
// ---- messages from the server
function onMsg(m){
 if(m.t==='ol'&&Array.isArray(m.on)){for(const o of m.on){if(o.i===undefined)F.old=1;const k=lc(o.n);F.info[k]={n:o.n,i:o.i,h:o.h,L:o.L|0,a:String(o.a||''),q:o.q?1:0,at:Date.now()};if(o.h&&isFr(o.n)){SN().fi[k]={h:o.h,L:o.L|0};F.dirty=1}}
  if(F.addName){const e=F.info[lc(F.addName)];if(e&&Date.now()-e.at<2500){if(e.i===undefined){note('The server needs an update to add friends by name');F.addName=''}else if(isFr(e.n)){note(e.n+' is already your friend');F.addName=''}else{send({t:'req',k:'fr',to:e.i});note('Friend request sent to '+e.n);F.addName=''}}}}
 else if(m.t==='tp')doTp(m);
 else if(m.t==='tpno')note(String(m.m||'Cannot teleport'))}
// ---- teleport
function doTp(m){if(scene!=='play'||!P)return;if(mode==='dungeon'){note('Leave the dungeon first');return}
 const a=String(m.a||''),toNexus=a==='nexus',toRealm=/^realm:/.test(a);if(!toNexus&&!toRealm){note('You cannot teleport there');return}
 F.tp={a,x:+m.x||0,y:+m.y||0,n:String(m.n||'your party member'),t:Date.now()};
 if(toNexus&&mode!=='nexus')enterNexus();else if(toRealm&&mode==='nexus'){const mm=/\.(\d+)$/.exec(a);if(globalThis.RL&&RL.enter)RL.enter(mm?+mm[1]:1);else enterRealm()}}
function place(t){let ok=false;for(let r=0;r<=40&&!ok;r+=10)for(let k=0;k<(r?8:1)&&!ok;k++){const a=k*.785+.4,px=t.x+Math.cos(a)*r,py=t.y+Math.sin(a)*r;if(canMove(px,py,5)){P.x=px;P.y=py;ok=true}}
 if(!ok){P.x=t.x;P.y=t.y}fxr.push({x:P.x,y:P.y,r:30,l:.4});if(typeof burst==='function')burst(P.x,P.y,'#9ad0ff',16,90,2);note('Teleported to '+t.n)}
function tpTo(r){if(!online()){note('Connect first');return}if(mode==='dungeon'){note('Leave the dungeon first');return}
 if(!r.party){note('You can only teleport to party members');return}if(r.e&&inDun(r.e.a)){note(r.n+' is in a dungeon');return}
 if(Date.now()<F.cd){note('Teleport is recharging');return}const id=r.id||(r.e&&r.e.i);if(id===undefined){note('Not available yet');return}F.cd=Date.now()+4000;send({t:'tp',to:id})}
// ---- list rows
function rows(){const out=[],seen=new Set();
 if(NET.party)for(const m of NET.party.members){if(NET.me&&m.id===NET.me.id)continue;const k=lc(m.n);seen.add(k);out.push({n:m.n,k,party:1,id:m.id})}
 for(const n of SN().friends){const k=lc(n);if(seen.has(k))continue;seen.add(k);out.push({n,k,party:0})}
 for(const r of out){r.e=online()?live(r.k):null;const c=SN().fi[r.k]||{};r.h=r.e&&r.e.h?r.e.h:c.h;r.L=r.e?r.e.L:c.L;r.on=!!r.e||(r.party&&online())}
 out.sort((a,b)=>(b.party-a.party)||(b.on-a.on)||a.n.localeCompare(b.n));return out}
function sprite(h,x,y,s,gray){if(!h||typeof ART==='undefined'||!ART[h]){ctx.fillStyle=gray?'#2a2a30':'#4a3a62';ctx.fillRect(x-9,y-9,18,18);txt('?',x,y+4,12,gray?'#555':'#aaa','center');return}
 const eq=save.cos&&save.cos.eq,old=eq?eq[h]:undefined;if(eq)eq[h]={};ctx.save();if(gray){ctx.globalAlpha=.45;try{ctx.filter='grayscale(1)'}catch(e){}}
 try{spr(h,x,y,s,0,0)}catch(e){}finally{ctx.restore();if(eq){if(old===undefined)delete eq[h];else eq[h]=old}}}
function dim(on,f){if(!on)ctx.globalAlpha=.4;f();ctx.globalAlpha=1}
function invite(r){if(!online()){note('Connect first');return}if(!r.e||r.e.i===undefined){note(F.old?'The server needs an update to invite from here':r.n+' is offline');return}
 if(r.party||r.e.q){note(r.n+' is already in your party');return}send({t:'req',k:'pi',to:r.e.i});note('Party invite sent to '+r.n)}
function prompt2(label,cb){const old=document.getElementById('nq');if(old)old.remove();const i=document.createElement('input');i.id='nq';i.placeholder=label;i.maxLength=16;i.style.cssText='position:fixed;left:50%;top:18%;transform:translateX(-50%);width:70%;max-width:420px;font:16px monospace;padding:8px;z-index:9;background:#120d18;color:#fd3;border:2px solid #a6f';
 const done=ok=>{if(!i.parentNode)return;const v=i.value;i.remove();if(ok&&v.trim())cb(v.trim())};
 i.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Enter')done(true);if(e.key==='Escape')done(false)});i.addEventListener('keyup',e=>e.stopPropagation());i.addEventListener('blur',()=>setTimeout(()=>done(true),150));document.body.appendChild(i);i.focus()}
function addFriend(){if(!online()){note('Connect to add friends by name');return}
 prompt2('Friend name',v=>{v=v.replace(/[^A-Za-z0-9 _\-]/g,'').slice(0,16);if(!v)return;F.addName=v;F.addT=Date.now();poll();note('Looking for '+v+'...')})}
// ---- the panel
function friendsUI(){const p=panel('FRIENDS'),x=p.x+8,w=p.w-16,on=online();
 txt(on?'Online as '+(NET.me?NET.me.name:''):'Not connected: friends show as offline',x+2,p.y+40,9,on?'#6f6':'#fc6');
 button(p.x+p.w-100,p.y+30,88,18,'ADD FRIEND',addFriend,'#2a4a7a');if(!on)button(p.x+p.w-198,p.y+30,92,18,'CONNECT',()=>{try{NETX.connect()}catch(e){}},'#2a6a3a');
 const L=rows(),y0=p.y+56,rh=34,per=Math.max(1,Math.floor((p.h-56-42)/rh)),pages=Math.max(1,Math.ceil(L.length/per));F.page=Math.max(0,Math.min(F.page,pages-1));
 if(!L.length)txt('No friends yet. Tap a player in the world and choose ADD FRIEND, or use ADD FRIEND above.',x+4,y0+16,9,'#aaa');
 L.slice(F.page*per,F.page*per+per).forEach((r,i)=>{const y=y0+i*rh,live_=r.on,col=r.party?'#3f7a3f':live_?'#a6f':'#333';
  ctx.fillStyle=live_?'#2a2040':'#17131d';ctx.fillRect(x,y,w,rh-4);ctx.strokeStyle=col;ctx.strokeRect(x+.5,y+.5,w-1,rh-5);
  sprite(r.h,x+19,y+15,1.3,!live_);
  txt((r.party?'* ':'')+r.n,x+40,y+13,11,live_?(r.party?'#6f6':'#fff'):'#777');
  const where=r.e?loc(r.e.a):(r.party&&live_?'Party':''),hl=heroName(r.h),lv=r.L?'Lv '+r.L:'';
  txt(live_?[hl,lv,where].filter(Boolean).join('  -  ')||'Online':[hl,lv,'Offline'].filter(Boolean).join('  -  '),x+40,y+25,8,live_?'#bbb':'#666');
  let bx=x+w-26;button(bx,y+5,22,20,'X',()=>{SN().friends=SN().friends.filter(f=>lc(f)!==r.k);store()},'#6a2a3a');
  const canTp=r.party&&live_&&!(r.e&&inDun(r.e.a))&&mode!=='dungeon';bx-=46;dim(canTp,()=>button(bx,y+5,42,20,'TP',()=>tpTo(r),'#2a4a7a'));
  const canInv=live_&&!r.party&&r.e&&!r.e.q;bx-=62;dim(canInv,()=>button(bx,y+5,58,20,'INVITE',()=>invite(r),'#2a6a3a'))});
 const by=p.y+p.h-30;button(x,by,70,22,'BACK',()=>{ui='settings'},'#3a2a52');
 button(x+78,by,52,22,'<',()=>{F.page=Math.max(0,F.page-1)},'#3a2a52');txt((F.page+1)+'/'+pages,x+148,by+15,10,'#ccc','center');button(x+166,by,52,22,'>',()=>{F.page=Math.min(pages-1,F.page+1)},'#3a2a52');
 txt('TP = teleport to a party member (not into dungeons)',x+228,by+15,8,'#889')}
// ---- hooks
const li=LEAVE.items;LEAVE.items=function(MN){return[['FRIENDS',()=>{ui='friends';F.page=0;poll()},'#2a4a7a']].concat(li.apply(this,arguments))};
const sh0=shopUI;shopUI=function(){if(ui==='friends')return;return sh0.apply(this,arguments)};
const h0=hud;hud=function(){h0.apply(this,arguments);if(scene==='play'&&P&&ui==='friends'){try{friendsUI()}catch(e){}}};
const u0=upd;upd=function(dt){
 if(scene==='play'&&ui==='friends'&&!online())return;
 u0(dt);
 if(NET.ws&&NET.ws!==F.sock){F.sock=NET.ws;const w=NET.ws;w.addEventListener('message',ev=>{if(NET.ws!==w)return;try{onMsg(JSON.parse(ev.data))}catch(e){}})}
 if(ui==='friends'&&online()&&Date.now()-F.poll>3000)poll();
 if(F.addName&&Date.now()-F.addT>6000){note(F.addName+' is not online');F.addName=''}
 if(F.dirty&&Date.now()-F.saveT>10000){F.dirty=0;F.saveT=Date.now();try{store()}catch(e){}}
 const t=F.tp;if(t){if(Date.now()-t.t>40000){F.tp=null;note('Teleport failed')}
  else if(scene==='play'&&P&&((t.a==='nexus'&&mode==='nexus')||(/^realm:/.test(t.a)&&mode==='realm'))&&Date.now()-t.t>500){F.tp=null;if(mode==='realm'&&curArea()!==t.a)note('They are in a different realm');else place(t)}}};
// ---- friendly dots on the minimap
if(typeof mini==='function'){const m0=mini;mini=function(){const di=ctx.drawImage;let g=null;ctx.drawImage=function(img,a,b,c){if(typeof mmc!=='undefined'&&img===mmc&&arguments.length>=5)g=[a,b,c];return di.apply(this,arguments)};
 try{m0.apply(this,arguments)}finally{ctx.drawImage=di}
 if(!g||!online()||typeof WS==='undefined')return;const x0=g[0],y0=g[1],s=g[2],k=s/WS;
 for(const id in NET.R){const r=NET.R[id],party=NET.party&&NET.party.members.some(m=>m.id===r.id);if(!party&&!isFr(r.n))continue;
  const px=x0+r.x*k,py=y0+r.y*k;if(px<x0||py<y0||px>x0+s||py>y0+s)continue;ctx.fillStyle='#000';ctx.fillRect(px-3,py-3,6,6);ctx.fillStyle=party?'#4dff4d':'#5ad8ff';ctx.fillRect(px-2,py-2,4,4)}}}
globalThis.FRIENDS={F,rows,tpTo,invite,doTp};
})();
