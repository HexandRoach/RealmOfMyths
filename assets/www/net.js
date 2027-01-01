// net.js v28: online play - see other players, tap them for Block / Lock-on / Add friend / Trade / Party, party frames, friend list, player-to-player trading
(function(){
save.net=Object.assign({addr:'ws://192.168.1.10:8787',name:'',friends:[],blocked:[]},save.net||{});
if(!save.net.custom&&typeof location!='undefined'&&location&&/^https?:$/.test(location.protocol)&&location.hostname)save.net.addr='ws://'+location.hostname+':8787';
const N=globalThis.NET={ws:null,st:'off',me:null,R:{},party:null,reqs:[],on:{},trade:null,lock:0,menu:0,msg:''};
const SN=()=>save.net,send=o=>{if(N.ws&&N.ws.readyState==1)N.ws.send(JSON.stringify(o))};
const lc=s=>String(s).toLowerCase(),isFr=n=>SN().friends.some(f=>lc(f)==lc(n)),isBl=n=>SN().blocked.some(f=>lc(f)==lc(n));
function ask(label,init,cb){const old=document.getElementById('nq');if(old)old.remove();const i=document.createElement('input');i.id='nq';i.value=init||'';i.placeholder=label;i.maxLength=60;i.style.cssText='position:fixed;left:50%;top:18%;transform:translateX(-50%);width:70%;max-width:420px;font:16px monospace;padding:8px;z-index:9;background:#120d18;color:#fd3;border:2px solid #a6f';
 const desk=!!(window.matchMedia&&matchMedia('(pointer:fine)').matches)&&!('ontouchstart' in window);let ov=null;const done=ok=>{if(!i.parentNode)return;const v=i.value;i.remove();if(ov)ov.remove();if(ok&&v.trim())cb(v.trim())};i.addEventListener('keydown',e=>{e.stopPropagation();if(e.key=='Enter')done(true);if(e.key=='Escape')done(false)});i.addEventListener('keyup',e=>e.stopPropagation());i.addEventListener('blur',()=>setTimeout(()=>{if(!i.parentNode)return;if(desk)i.focus();else done(true)},150));if(desk){ov=document.createElement('div');ov.style.cssText='position:fixed;inset:0;z-index:8;background:rgba(0,0,0,.35)';ov.addEventListener('mousedown',e=>{e.preventDefault();e.stopPropagation();i.focus()});ov.addEventListener('click',e=>{e.stopPropagation()});document.body.appendChild(ov)}document.body.appendChild(i);i.focus()}
function worldHash(){if(!R||!R.bio)return 'x';let h=0;for(let i=0;i<R.bio.length;i+=997)h=(h*31+R.bio[i])|0;return (h>>>0).toString(36)}
const area=()=>mode=='nexus'?'nexus':mode=='realm'?'realm:'+worldHash()+'.'+(globalThis.RINST||1):(globalThis.DSHARE&&DSHARE.area())||'solo:'+(N.me?N.me.id:0);
function connect(){if(N.ws)disconnect();const a=SN().addr;let w;try{w=new WebSocket(a)}catch(e){N.msg='Bad address';return}N.ws=w;N.st='connecting';N.msg='Connecting...';
 w.onopen=()=>{send({t:'hi',name:SN().name||('Hero'+(Math.random()*900+100|0)),hero:P?P.c.id:'',key:SN().key||''});for(const n of SN().blocked)send({t:'blk',n,on:1})};
 w.onmessage=ev=>{let m;try{m=JSON.parse(ev.data)}catch(e){return}onMsg(m)};
 w.onclose=()=>{if(N.ws===w){N.ws=null;N.st='off';N.R={};N.party=null;N.me=null;if(N.trade)closeTrade('Connection lost',true);N.msg='Disconnected'}};w.onerror=()=>{N.msg='Could not reach server'}}
globalThis.NETX={connect:()=>connect(),disconnect:()=>disconnect(),gate:q=>gate(q)};
function disconnect(){if(N.ws){const w=N.ws;N.ws=null;try{w.close()}catch(e){}}N.st='off';N.R={};N.party=null;N.me=null;N.reqs.length=0}
function onMsg(m){switch(m.t){
 case'deny':SN().ok=0;N.gate=0;N.msg=m.m||'Denied';note('Your tester key was not accepted. Tap ONLINE to enter it again.');if(globalThis.ONLINE)ONLINE.stop();break;
 case'hi':SN().ok=1;if(N.gate){N.gate=0;ui='online'}N.me={id:m.id,name:m.name};N.st='on';N.msg='Online as '+m.name;SN().name=m.name;store();askOnline();break;
 case'ps':{const seen={};for(const p of m.l){seen[p.i]=1;let r=N.R[p.i];if(!r){r=N.R[p.i]={x:p.x,y:p.y}}Object.assign(r,{id:p.i,n:p.n,h:p.h,s:p.s,L:p.L,hp:p.hp,f:p.f,p:p.p,d:p.d,k:p.k,st:p.st,tx:p.x,ty:p.y})}for(const k in N.R)if(!seen[k]){delete N.R[k];if(N.menu==k)N.menu=0;if(N.lock==k)N.lock=0}break}
 case'req':if(isBl(m.from.n))break;N.reqs.push({k:m.k,from:m.from,t:Date.now()});break;
 case'frok':if(!isFr(m.n))SN().friends.push(m.n);store();note(m.n+' is now your friend');askOnline();break;
 case'party':N.party=m.members.length?m:null;if(N.party)note('Party: '+m.members.map(x=>x.n).join(', '));break;
 case'dec':note(m.n+' declined'+(m.m?' ('+m.m+')':''));break;
 case'ol':N.on={};for(const o of m.on)N.on[lc(o.n)]=o.a;break;
 case'tstart':N.trade={w:m.w,mine:[],theirs:[],lk:false,tlk:false,cf:false,tcf:false,ph:'edit',removed:[]};ui='trade';N.menu=0;break;
 case'to':if(N.trade){N.trade.theirs=m.items;N.trade.tlk=false;N.trade.tcf=false}break;
 case'tl':if(N.trade){if(m.self){N.trade.lk=false}else N.trade.tlk=m.v;N.trade.cf=false;N.trade.tcf=false}break;
 case'tcf':if(N.trade)N.trade.tcf=true;break;
 case'tgo':doGo();break;
 case'tdone':finishTrade(m.items);break;
 case'tabort':closeTrade(m.m||'Trade cancelled',true);break}}
function fixAddr(v){v=String(v).trim().replace(/[<>\s]/g,'');if(/^https:/i.test(v))v=v.replace(/^https:/i,'wss:');else if(/^http:/i.test(v))v=v.replace(/^http:/i,'ws:');else if(!/^wss?:/i.test(v))v='ws://'+v;if(/^ws:\/\/[^\/:]+$/i.test(v))v+=':8787';return v}
function gate(q){const go=()=>{N.gate=1;connect()};ask('Tester key',SN().key||'',k=>{SN().key=k.replace(/[^A-Za-z0-9_-]/g,'').slice(0,40);store();if(globalThis.ONLINE&&ONLINE.OFFICIAL.addr){N.gate=q?0:1;ONLINE.join()}else ask('Server address (ws://ip:8787)',SN().addr,v=>{SN().addr=fixAddr(v);SN().custom=1;store();go()})})}
function askOnline(){send({t:'ol',names:SN().friends})}
function closeTrade(msg,fromServer){const t=N.trade;if(!t)return;if(t.ph=='sent')for(const r of t.removed)if(!P.inv[r.i])P.inv[r.i]=r.it;N.trade=null;if(ui=='trade')ui=null;if(!fromServer)send({t:'tx'});if(msg)note(msg);store()}
function doGo(){const t=N.trade;if(!t)return;t.removed=[];let ok=true;for(const o of t.mine){if(JSON.stringify(P.inv[o.i])!==JSON.stringify(o.it)){ok=false;break}}
 if(ok){for(const o of t.mine){P.inv[o.i]=null;t.removed.push(o)}const free=P.inv.filter(x=>!x).length;if(free<t.theirs.length)ok=false}
 if(!ok){for(const r of t.removed)P.inv[r.i]=r.it;t.removed=[];send({t:'tfail'});closeTrade('Trade failed (inventory changed or full)',true);return}
 t.ph='sent';send({t:'tsent'})}
function finishTrade(items){const t=N.trade;if(!t)return;for(const it of items){const f=P.inv.indexOf(null);if(f>=0)P.inv[f]=it}N.trade=null;if(ui=='trade')ui=null;note('Trade complete: received '+items.length+' item'+(items.length==1?'':'s'));sfx&&sfx('rare');store()}
// ---- map the world: shared realm seed per UTC day so everyone sees the same Mythlands
const gb0=genBig;
genBig=function(n){const it=gb0(n);let s=(Math.floor(Date.now()/864e5)*2654435761)>>>0;const rng=()=>{s=(s+0x6D2B79F5)>>>0;let t=s;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296};
 return{next(){const old=Math.random;Math.random=rng;try{return it.next()}finally{Math.random=old}},[Symbol.iterator](){return this}}};
// ---- per-frame
let tS=0;
const up60=upd;
upd=function(dt){up60(dt);if(N.st=='on'&&P&&scene=='play'){tS-=dt;if(tS<=0){tS=.05;send({t:'pos',a:area(),x:P.x,y:P.y,f:P.face<0?-1:1,d:(typeof pdir==='function'?pdir():'down'),st:(globalThis.STATUS?STATUS.list.map(e=>[e.id,Math.round(e.t*10)/10]).slice(0,8):[]),k:(P.shoot&&P.cd>.55/rateP()?1:0),h:P.c.id,L:P.L,hp:P.hp/mhp(),eq:save.cos&&save.cos.eq?save.cos.eq[P.c.id]||{}:{}})}
  if(!N.friT||Date.now()-N.friT>15000){N.friT=Date.now();askOnline()}}
 for(const k in N.R){const r=N.R[k],q=Math.min(1,dt*12);r.x+=(r.tx-r.x)*q;r.y+=(r.ty-r.y)*q}
 N.reqs=N.reqs.filter(r=>Date.now()-r.t<25000);
 if(N.trade&&ui!='trade'&&N.trade.ph=='edit')closeTrade('Trade cancelled');
 if(N.lock&&N.R[N.lock]&&P){const r=N.R[N.lock];N.lockOn=r}else N.lockOn=null};
// ---- tapping players
const tap60=tap;
tap=function(x,y){if(scene=='play'&&!ui&&N.st=='on'&&!N.menu&&!N.reqs.length){for(const k in N.R){const r=N.R[k],sx=W/2+(r.x-P.x)*Z,sy=H/2+(r.y-P.y-4)*Z;if(Math.hypot(x-sx,y-sy)<16*Z+4){N.menu=r.id;return true}}}
 const used=tap60(x,y);if(!used&&N.menu){N.menu=0;return true}return used};
// ---- drawing remote players
const dw60=drawWeapon;
drawWeapon=function(){dw60();if(N.st!='on'||!P||scene!='play')return;const list=Object.values(N.R).sort((a,b)=>a.y-b.y);
 for(const r of list){if(!ART[r.h])continue;const bob=Math.hypot(r.tx-r.x,r.ty-r.y)>1.5&&Math.sin(T*16)>0?-1:0,oq=save.cos&&save.cos.eq?save.cos.eq[r.h]:undefined;
  if(save.cos&&save.cos.eq)save.cos.eq[r.h]=r.s||{};try{shadow(r.x,r.y+3,18);spr(r.h,r.x,r.y-2,1,r.f<0,bob,0,0,r.d||'down',r.k?1:0)}finally{if(save.cos&&save.cos.eq){if(oq===undefined)delete save.cos.eq[r.h];else save.cos.eq[r.h]=oq}}
  const inP=N.party&&N.party.members.some(m=>m.id==r.id),fr=isFr(r.n),col=inP?'#6f6':fr?'#fd3':'#fff';ctx.save();ctx.font='bold 7px monospace';ctx.textAlign='center';ctx.fillStyle='#000';ctx.fillText(r.n,r.x+.5,r.y-22.5);ctx.fillStyle=col;ctx.fillText(r.n,r.x,r.y-23);
  ctx.fillStyle='#000';ctx.fillRect(r.x-9,r.y+9,18,3);ctx.fillStyle='#3d3';ctx.fillRect(r.x-8,r.y+10,16*Math.max(0,r.hp),1);
  if(N.lock==r.id){ctx.strokeStyle='#f55';ctx.lineWidth=1.2;ctx.globalAlpha=.8;ctx.beginPath();ctx.arc(r.x,r.y-2,13+Math.sin(T*6)*1.5,0,7);ctx.stroke()}ctx.restore()}};
// ---- UI
const req_t={fr:'be friends',pi:'party up',tr:'trade'};
const hud60=hud;
hud=function(){hud60();if(!P||scene!='play')return;
 if(!ui||ui=='online')button(10,86,76,16,N.st=='on'?'ONLINE ('+(Object.keys(N.R).length+1)+')':'ONLINE',()=>{if(!SN().ok&&N.st!='on'&&ui!='online'){gate();return}ui=ui=='online'?null:'online';if(N.st=='on')askOnline()},N.st=='on'?'#2a6a3a':'#3a2a52');
 if(0&&N.st=='on'&&N.party){let y=116;txt('PARTY',10,y,9,'#6f6');for(const m of N.party.members){y+=12;const r=N.R[m.id],me=N.me&&m.id==N.me.id,hp=me?P.hp/mhp():r?r.hp:0;txt((N.party.leader==m.id?'* ':'')+m.n,10,y,9,me?'#fff':r?'#cfc':'#888');ctx.fillStyle='#000';ctx.fillRect(86,y-8,40,6);ctx.fillStyle='#3d3';ctx.fillRect(87,y-7,38*Math.max(0,Math.min(1,hp)),4)}}
 if(N.lockOn){const r=N.lockOn,dx=r.x-P.x,dy=r.y-P.y,sx=W/2+dx*Z,sy=H/2+dy*Z;if(sx<10||sx>W-10||sy<10||sy>H-10){const a=Math.atan2(dy,dx),ex=W/2+Math.cos(a)*Math.min(W/2-20,H/2-20),ey=H/2+Math.sin(a)*(H/2-20);ctx.save();ctx.translate(ex,ey);ctx.rotate(a);ctx.fillStyle='#f55';ctx.beginPath();ctx.moveTo(8,0);ctx.lineTo(-6,-6);ctx.lineTo(-6,6);ctx.closePath();ctx.fill();ctx.restore();txt(r.n+' '+Math.round(Math.hypot(dx,dy)/16)+'t',ex,ey+16,8,'#f88','center')}}
 const rq=0;if(rq&&ui!='trade'){const w=Math.min(W-20,340),x=(W-w)/2,y=6;ctx.fillStyle='rgba(10,8,18,.95)';ctx.fillRect(x,y,w,34);ctx.strokeStyle='#fd3';ctx.strokeRect(x,y,w,34);txt(rq.from.n+' wants to '+req_t[rq.k],x+8,y+14,10,'#fd3');txt('('+Math.max(0,25-Math.floor((Date.now()-rq.t)/1000))+'s)',x+8,y+27,8,'#999');
  button(x+w-132,y+6,60,22,'ACCEPT',()=>{send({t:'ans',k:rq.k,to:rq.from.id,ok:1});N.reqs.shift()},'#2a6a3a');button(x+w-68,y+6,60,22,'DECLINE',()=>{send({t:'ans',k:rq.k,to:rq.from.id,ok:0});N.reqs.shift()},'#6a2a3a')}
 if(0&&N.menu&&N.R[N.menu])menuCard(N.R[N.menu]);
 if(ui=='online')onlinePanel();else if(ui=='trade'&&N.trade)tradePanel()};
function menuCard(r){const w=Math.min(W-20,230),h=196,x=(W-w)/2,y=(H-h)/2;ctx.fillStyle='rgba(10,8,18,.96)';ctx.fillRect(x,y,w,h);ctx.strokeStyle='#a6f';ctx.strokeRect(x,y,w,h);
 const f=isFr(r.n),inP=N.party&&N.party.members.some(m=>m.id==r.id),lead=N.party&&N.me&&N.party.leader==N.me.id,b=isBl(r.n),lk=N.lock==r.id;
 txt(r.n,x+w/2,y+18,13,f?'#fd3':'#fff','center');txt((CN?CN(r.h):r.h)+'  Lv '+r.L,x+w/2,y+32,9,'#ccc','center');
 const bx=x+10,bw=w-20;let by=y+42;const B=(l,fn,c)=>{button(bx,by,bw,20,l,()=>{fn()},c);by+=23};
 B(f?'FRIEND - REMOVE':'ADD FRIEND',()=>{if(f){SN().friends=SN().friends.filter(n=>lc(n)!=lc(r.n));store()}else{send({t:'req',k:'fr',to:r.id});note('Friend request sent')}N.menu=0},f?'#4a3a52':'#2a4a7a');
 B('TRADE',()=>{send({t:'req',k:'tr',to:r.id});note('Trade request sent');N.menu=0},'#6a4a1a');
 B(inP?(lead?'KICK FROM PARTY':'IN YOUR PARTY'):'PARTY UP',()=>{if(inP){if(lead){send({t:'pk',to:r.id})}}else{send({t:'req',k:'pi',to:r.id});note('Party invite sent')}N.menu=0},inP?'#4a3a52':'#2a6a3a');
 B(lk?'UNLOCK':'LOCK ON',()=>{N.lock=lk?0:r.id;N.menu=0},lk?'#6a2a3a':'#3a2a52');
 B(b?'UNBLOCK':'BLOCK',()=>{if(b){SN().blocked=SN().blocked.filter(n=>lc(n)!=lc(r.n));send({t:'blk',n:r.n,on:0})}else{SN().blocked.push(r.n);send({t:'blk',n:r.n,on:1});delete N.R[r.id];if(N.lock==r.id)N.lock=0}store();N.menu=0},'#6a2a3a');
 B('CLOSE',()=>{N.menu=0},'#2a2438')}
function onlinePanel(){const p=panel('ONLINE'),x=p.x+12;let y=p.y+44;const S=SN();
 txt('Server',x,y,10,'#aaa');txt(S.addr,x+54,y,10,'#fff');button(p.x+p.w-84,y-12,72,18,'EDIT',()=>ask('ws://ip:8787',S.addr,v=>{S.addr=fixAddr(v);S.custom=1;store()}),'#2a4a7a');y+=24;
 txt('Name',x,y,10,'#aaa');txt(S.name||'(random)',x+54,y,10,'#fff');button(p.x+p.w-84,y-12,72,18,'EDIT',()=>ask('Your name',S.name,v=>{S.name=v.replace(/[^A-Za-z0-9 _\-]/g,'').slice(0,16);store()}),'#2a4a7a');y+=24;
 button(x,y-10,120,20,N.st=='on'?'DISCONNECT':N.st=='connecting'?'CONNECTING...':'CONNECT',()=>{N.st=='on'?disconnect():connect()},N.st=='on'?'#6a2a3a':'#2a6a3a');txt(N.msg,x+130,y+4,9,'#fc6');y+=26;
 txt('FRIENDS ('+S.friends.length+')',x,y,10,'#fd3');y+=4;const colw=(p.w-24)/2;
 S.friends.slice(0,8).forEach((n,i)=>{const cx=x+(i%2)*colw,cy=y+12+(i/2|0)*16,on=N.on[lc(n)];txt((on?'* ':'  ')+n+(on?' ('+(on.startsWith('solo')?'dungeon':on.split(':')[0])+')':''),cx,cy,9,on?'#6f6':'#888')});
 y+=12+Math.ceil(Math.min(8,S.friends.length)/2)*16+12;
 txt('BLOCKED ('+S.blocked.length+')',x,y,10,'#f88');S.blocked.slice(0,6).forEach((n,i)=>{const cx=x+(i%3)*(colw*2/3),cy=y+12+(i/3|0)*16;button(cx,cy-9,colw*2/3-4,14,n.slice(0,12)+' x',()=>{S.blocked=S.blocked.filter(q=>q!=n);send({t:'blk',n,on:0});store()},'#3a2a3a')});
 txt('Tap another player in the world for Trade, Party, Friend, Lock and Block.',x,p.y+p.h-10,8,'#889')}
function tradePanel(){const t=N.trade,p=panel('TRADE with '+t.w.n),x=p.x+12,mid=p.x+p.w/2;
 txt('YOU OFFER ('+t.mine.length+'/4)',x,p.y+42,10,'#fd3');txt(t.w.n+' OFFERS ('+t.theirs.length+'/4)',mid+6,p.y+42,10,'#fd3');
 t.mine.forEach((o,i)=>button(x,p.y+48+i*18,mid-x-10,16,itemName(o.it)+' x',()=>{if(t.ph!='edit'||t.lk)return;t.mine.splice(i,1);send({t:'to',items:t.mine.map(q=>q.it)})},'#4a3a1a'));
 t.theirs.forEach((it,i)=>{ctx.fillStyle='#1c1628';ctx.fillRect(mid+6,p.y+48+i*18,p.w/2-20,16);txt(itemName(it),mid+10,p.y+60+i*18,9,TC[it.tier]||'#fff')});
 const iy=p.y+126;txt('YOUR PACK (tap to offer; bound set gear cannot be traded)',x,iy-4,8,'#aaa');
 P.inv.forEach((it,i)=>{if(!it)return;const c=i%2,r=i/2|0,bx=x+c*((p.w-24)/2),by=iy+r*16,used=t.mine.some(o=>o.i==i),bound=!!(it.set||it.ub);ctx.globalAlpha=used||bound?.4:1;button(bx,by,(p.w-24)/2-4,14,itemName(it)+(bound?' (bound)':''),()=>{if(bound||used||t.mine.length>=4||t.lk||t.ph!='edit')return;t.mine.push({i,it:JSON.parse(JSON.stringify(it))});send({t:'to',items:t.mine.map(q=>q.it)})},'#2a2438');ctx.globalAlpha=1});
 const by=p.y+p.h-28;
 button(x,by,110,22,t.lk?'UNLOCK OFFER':'LOCK OFFER',()=>{if(t.ph!='edit')return;t.lk=!t.lk;send({t:'tl',v:t.lk})},t.lk?'#6a4a1a':'#2a4a7a');
 const can=t.lk&&t.tlk&&t.ph=='edit';ctx.globalAlpha=can?1:.45;button(x+118,by,110,22,t.cf?'WAITING...':'CONFIRM',()=>{if(can&&!t.cf){t.cf=true;send({t:'tc'})}},'#2a6a3a');ctx.globalAlpha=1;
 button(p.x+p.w-100,by,88,22,'CANCEL',()=>{closeTrade('Trade cancelled')},'#6a2a3a');
 txt(t.ph=='sent'?'Completing...':(t.tlk?'They locked their offer.':'Waiting for them to lock...')+(t.tcf?' They confirmed.':''),x+240,by+14,9,'#fc6')}
globalThis.NETconnect=connect;
})();
