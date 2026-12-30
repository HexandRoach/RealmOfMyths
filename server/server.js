// Realm of Myths multiplayer server. No dependencies: needs only Node.js 16+ (Linux, Windows, macOS, Termux).
// Run:  node server.js        (optional: PORT=9000 node server.js)
const http=require('http'),crypto=require('crypto');
const PORT=+process.env.PORT||8787,GUID='258EAFA5-E914-47DA-95CA-C5AB0DC85B11';
let nid=1;const C=new Map(),pty=new Map();let pid=1;
const frame=(s,op=1)=>{const b=Buffer.from(s),n=b.length;let h;if(n<126)h=Buffer.from([0x80|op,n]);else if(n<65536){h=Buffer.alloc(4);h[0]=0x80|op;h[1]=126;h.writeUInt16BE(n,2)}else{h=Buffer.alloc(10);h[0]=0x80|op;h[1]=127;h.writeBigUInt64BE(BigInt(n),2)}return Buffer.concat([h,b])};
const clean=s=>String(s||'').replace(/[^A-Za-z0-9 _\-]/g,'').trim().slice(0,16);
const num=v=>Number.isFinite(+v)?+v:0;
class Cl{constructor(sock){this.s=sock;this.buf=Buffer.alloc(0);this.id=nid++;this.name='';this.hero='';this.eq={};this.L=1;this.hp=1;this.x=0;this.y=0;this.f=1;this.area='';this.blk=new Set();this.out={};this.party=0;this.tr=null;this.hi=false;this.msgs=0;this.frag=''}
 send(o){if(this.s.destroyed)return;try{this.s.write(frame(JSON.stringify(o)))}catch(e){}}}
const blocked=(a,b)=>a.blk.has(b.name.toLowerCase())||b.blk.has(a.name.toLowerCase());
function partyUpdate(p){const m=[...p.m].map(i=>C.get(i)).filter(Boolean);for(const c of m)c.send({t:'party',leader:p.leader,members:m.map(x=>({id:x.id,n:x.name}))})}
function leaveParty(c){const p=pty.get(c.party);c.party=0;if(c.s&&!c.s.destroyed)c.send({t:'party',leader:0,members:[]});if(!p)return;p.m.delete(c.id);if(p.m.size<2){for(const i of p.m){const o=C.get(i);if(o){o.party=0;o.send({t:'party',leader:0,members:[]})}}pty.delete(c.party||p.id)}else{if(p.leader==c.id)p.leader=[...p.m][0];partyUpdate(p)}}
function endTrade(c,msg){const s=c.tr;if(!s)return;for(const id of [s.a,s.b]){const o=C.get(id);if(o){o.tr=null;if(msg&&o!==c)o.send({t:'tabort',m:msg})}}c.tr=null}
function onMsg(c,m){if(++c.msgs>200)return;if(m.t=='hi'){let n=clean(m.name)||'Hero';let k=n,i=1;const used=new Set([...C.values()].filter(x=>x!==c&&x.hi).map(x=>x.name.toLowerCase()));while(used.has(k.toLowerCase()))k=n.slice(0,12)+'#'+(++i);c.name=k;c.hero=String(m.hero||'').slice(0,24);c.hi=true;c.send({t:'hi',id:c.id,name:c.name});console.log('+',c.name,'('+C.size+' online)');return}
 if(!c.hi)return;
 if(socialMsg(c,m))return;
 switch(m.t){
 case'pos':c.x=num(m.x);c.y=num(m.y);c.f=m.f<0?-1:1;c.area=String(m.a||'').slice(0,40);c.hero=String(m.h||c.hero).slice(0,24);c.L=num(m.L)|0;c.hp=Math.max(0,Math.min(1,num(m.hp)));if(m.eq&&JSON.stringify(m.eq).length<400)c.eq=m.eq;break;
 case'blk':{const n=clean(m.n).toLowerCase();if(!n)break;if(m.on)c.blk.add(n);else c.blk.delete(n);break}
 case'ol':{const names=Array.isArray(m.names)?m.names.slice(0,60).map(x=>clean(x).toLowerCase()):[],on=[];for(const o of C.values())if(o.hi&&o!==c&&names.includes(o.name.toLowerCase())&&!blocked(c,o))on.push({n:o.name,a:o.area});c.send({t:'ol',on});break}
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
 case'pl':if(c.party)leaveParty(c);break;
 case'pk':{const p=pty.get(c.party);if(p&&p.leader==c.id){const o=C.get(+m.to);if(o&&o.party==p.id)leaveParty(o)}break}
 case'to':{const s=c.tr;if(!s||s.go)break;const it=Array.isArray(m.items)?m.items.slice(0,4).filter(x=>x&&JSON.stringify(x).length<600):[];s.o[c.id]=it;const oid=c.id==s.a?s.b:s.a;s.l[s.a]=s.l[s.b]=false;s.cf[s.a]=s.cf[s.b]=false;const o=C.get(oid);c.send({t:'tl',v:false,self:1});if(o){o.send({t:'to',items:it});o.send({t:'tl',v:false})}break}
 case'tl':{const s=c.tr;if(!s||s.go)break;s.l[c.id]=!!m.v;s.cf[s.a]=s.cf[s.b]=false;const o=C.get(c.id==s.a?s.b:s.a);if(o)o.send({t:'tl',v:!!m.v});break}
 case'tc':{const s=c.tr;if(!s||s.go||!s.l[s.a]||!s.l[s.b])break;s.cf[c.id]=true;if(s.cf[s.a]&&s.cf[s.b]){s.go=1;for(const id of[s.a,s.b]){const o=C.get(id);if(o)o.send({t:'tgo'})}}else{const o=C.get(c.id==s.a?s.b:s.a);if(o)o.send({t:'tcf'})}break}
 case'tsent':{const s=c.tr;if(!s||!s.go)break;s.sent[c.id]=true;if(s.sent[s.a]&&s.sent[s.b]){const A=C.get(s.a),B=C.get(s.b);if(A)A.send({t:'tdone',items:s.o[s.b]});if(B)B.send({t:'tdone',items:s.o[s.a]});if(A)A.tr=null;if(B)B.tr=null}break}
 case'tx':endTrade(c,c.name+' cancelled the trade');break;
 case'tfail':endTrade(c,'trade failed');c.send({t:'tabort',m:'trade failed'});break;
 }}
function onData(c,d){c.buf=Buffer.concat([c.buf,d]);for(;;){const b=c.buf;if(b.length<2)return;const op=b[0]&15,mk=b[1]&128;let len=b[1]&127,p=2;if(len==126){if(b.length<4)return;len=b.readUInt16BE(2);p=4}else if(len==127){if(b.length<10)return;len=Number(b.readBigUInt64BE(2));p=10}if(len>1e6){c.s.destroy();return}let mask=null;if(mk){if(b.length<p+4)return;mask=b.slice(p,p+4);p+=4}if(b.length<p+len)return;let pl=Buffer.from(b.slice(p,p+len));if(mask)for(let i=0;i<pl.length;i++)pl[i]^=mask[i&3];c.buf=b.slice(p+len);
  if(op==8){c.s.end(frame('',8));return}if(op==9){c.s.write(frame(pl.toString(),10));continue}if(op==10)continue;
  if(op==1||op==0){c.frag=(op==1?'':c.frag)+pl.toString();if(b[0]&128){const s=c.frag;c.frag='';try{onMsg(c,JSON.parse(s))}catch(e){}}}}}
const srv=http.createServer((q,r)=>{r.writeHead(200,{'Content-Type':'text/plain'});r.end('Realm of Myths server online: '+[...C.values()].filter(x=>x.hi).length+' players\n')});
srv.on('upgrade',(req,sock)=>{const key=req.headers['sec-websocket-key'];if(!key){sock.destroy();return}
 sock.write('HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Accept: '+crypto.createHash('sha1').update(key+GUID).digest('base64')+'\r\n\r\n');
 const c=new Cl(sock);C.set(c.id,c);sock.on('data',d=>onData(c,d));sock.on('error',()=>{});
 sock.on('close',()=>{C.delete(c.id);if(c.hi)console.log('-',c.name,'('+[...C.values()].filter(x=>x.hi).length+' online)');if(c.party)leaveParty(c);if(c.tr)endTrade(c,c.name+' disconnected')})});
setInterval(()=>{for(const c of C.values())c.msgs=0},1000);
setInterval(()=>{const by=new Map();for(const c of C.values())if(c.hi&&c.area){if(!by.has(c.area))by.set(c.area,[]);by.get(c.area).push(c)}
 for(const g of by.values())for(const c of g){const l=[];for(const o of g){if(o===c||blocked(c,o))continue;l.push({i:o.id,n:o.name,h:o.hero,s:o.eq,L:o.L,hp:+o.hp.toFixed(2),x:Math.round(o.x),y:Math.round(o.y),f:o.f,p:o.party})}
  l.sort((a,b)=>Math.hypot(a.x-c.x,a.y-c.y)-Math.hypot(b.x-c.x,b.y-c.y));c.send({t:'ps',l:l.slice(0,40)})}
 for(const c of C.values())if(c.hi&&!c.area)c.send({t:'ps',l:[]})},100);
srv.listen(PORT,()=>console.log('Realm of Myths server listening on port '+PORT+'\nPlayers connect with  ws://<this-computer-ip>:'+PORT));

// World chat is server-relayed; player identity never comes from chat packets.
const SOCIAL_DUNGEONS=["Redcap Warren", "Duat Catacombs", "Muspel Forge", "Drowned Atlantis", "Yomi Hollow", "Tartarus Pits", "Frostgrave", "Xibalba Depths", "Knossos Labyrinth", "Hecate's Crossroads", "Sphinx Sanctum", "Kraken's Maw", "Fenrir's Den", "Baba Yaga's Grove", "Anansi's Loom", "Quetzal Spire", "Talos Foundry", "Castle of the Unmade King", "Spiral Sanctum", "Skybridge Archipelago", "Colosseum of Echoes", "Conclave of Gates", "Wyrm's Run", "Pit of Trials", "Cinder Crossroads", "The Blind Deep", "Gearwright Gantry"];
let socialId=1;
function socialText(s){return typeof s==='string'?Array.from(s.replace(/[\x00-\x1f\x7f-\x9f\u202a-\u202e\u2066-\u2069]/g,' ').replace(/\s+/g,' ').trim()).slice(0,160).join(''):''}
function socialBudget(c,key,capacity,refill){const now=Date.now(),b=c[key]||(c[key]={n:capacity,at:now});b.n=Math.min(capacity,b.n+(now-b.at)/1000*refill);b.at=now;if(b.n<1)return false;b.n--;return true}
function socialBroadcast(c,m){for(const o of C.values())if(o.hi&&!blocked(c,o))o.send(m)}
function socialMsg(c,m){
 if(m.t==='socialHello'){c.send({t:'socialReady',v:1});return true}
 if(m.t==='chat'){
  const text=socialText(m.text);if(!text)return true;
  if(!socialBudget(c,'chatBudget',3,1)){c.send({t:'chaterror',text:'Please wait before sending another message.'});return true}
  socialBroadcast(c,{t:'chat',id:c.id,n:c.name,text,at:Date.now(),a:c.area});return true;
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
