// plus.js (1.0.75): server side of the new Nexus places: the Party Board (find a group), the Mailbox (preset messages to other players), the Herald (leaderboard) and the Duel Arena (friendly duels). Everything is stored in small files next to the server (server/data) and every message is size-limited and rate-limited.
module.exports=function(getClients,opt){
 opt=opt||{};const fs=require('fs'),path=require('path');
 const DIR=opt.dir||process.env.PLUS_DIR||path.join(__dirname,'data'),now=opt.now||Date.now;
 const clean=s=>String(s==null?'':s).replace(/[^A-Za-z0-9 _\-.,!?']/g,'').trim().slice(0,60);
 const num=v=>Number.isFinite(+v)?+v:0,int=(v,a,b)=>Math.max(a,Math.min(b,Math.round(num(v))));
 function load(f,d){try{return JSON.parse(fs.readFileSync(path.join(DIR,f),'utf8'))}catch(e){return d}}
 let dirty={};function save(f,o){dirty[f]=o}
 function flush(){try{for(const f in dirty){fs.mkdirSync(DIR,{recursive:true});fs.writeFileSync(path.join(DIR,f),JSON.stringify(dirty[f]))}}catch(e){console.log('plus: could not save',e.message)}dirty={}}
 const mail=load('mail.json',{}),lb=load('leaderboard.json',[]),lfg=new Map(),duels=new Set();
 const WEEK=7*86400e3;
 const byId=id=>getClients().get(+id);
 const AB=new Map(),XB=new Map();
 function inArea(a,skip,fn){for(const o of getClients().values()){if(o===skip||!o.hi||o.area!==a)continue;fn(o)}}
 function cacheBag(a,out){if(!a)return;let M=AB.get(a);if(!M){M=new Map();AB.set(a,M)}
  if(out.t==='bd')M.set(out.id,{x:out.x,y:out.y,col:out.col,items:out.items,at:now()});
  else if(!out.items.length)M.delete(out.id);else{const b=M.get(out.id);if(b){b.items=out.items;b.at=now()}}}
 function areaSync(c,m){
  if(m.t==='pos'){const a=String(m.a||'').slice(0,40);if(a!==c._xa){c._xa=a;const M=AB.get(a);if(M)for(const [id,b] of M)c.send({t:'bd',id,from:0,x:b.x,y:b.y,col:b.col,items:b.items});const x=XB.get(a);if(x&&x.alive&&x.by!==c.id)c.send(x.msg)}return false}
  if(m.t==='ab'){if(!c.area||!okRate(c,'_ab',120))return true;const k=String(m.k||'').replace(/[^a-z]/g,'').slice(0,12);if(!k)return true;const col=/^#[0-9a-fA-F]{3,8}$/.test(String(m.c))?String(m.c):'#ffffff';const out={t:'ab',from:c.id,k,h:String(m.h||'').replace(/[^A-Za-z0-9_]/g,'').slice(0,24),x:int(m.x,-1e5,1e5),y:int(m.y,-1e5,1e5),a:Math.round(num(m.a)*100)/100,c:col};inArea(c.area,c,o=>o.send(out));return true}
  if(m.t==='xq'){const x=c.area&&XB.get(c.area);if(x&&x.alive&&x.by!==c.id)c.send(x.msg);return true}
  if(m.t==='xb'||m.t==='xk'){if(!c.area||!okRate(c,'_xb',200))return true;const a=c.area,t=now();let x=XB.get(a);
   if(m.t==='xb'){const bs=(Array.isArray(m.b)?m.b:[]).slice(0,6).filter(q=>Array.isArray(q)&&q.length>=5).map(q=>[int(q[0],0,99999),String(q[1]).replace(/[^A-Za-z0-9_]/g,'').slice(0,24),int(q[2],-1e5,1e5),int(q[3],-1e5,1e5),int(q[4],0,100)]);
    if(x&&x.by!==c.id&&t-x.at<6000)return true;
    const msg={t:'xb',b:bs};XB.set(a,{by:c.id,at:t,alive:bs.length>0,msg});inArea(a,c,o=>o.send(msg))}
   else{const i=int(m.i,0,99999);if(x){x.msg={t:'xb',b:x.msg.b.filter(q=>q[0]!==i)};x.alive=x.msg.b.length>0}inArea(a,c,o=>o.send({t:'xk',i}))}
   return true}
  return false}
 const tS=opt.manual?null:setInterval(()=>{try{const t=now();
  for(const [a,x] of XB){if(t-x.at>20000){XB.delete(a);continue}if(x.alive&&t-x.at<8000)inArea(a,null,o=>{if(o.id!==x.by)o.send(x.msg)})}
  for(const [a,M] of AB){for(const [id,b] of M)if(t-b.at>130000)M.delete(id);if(!M.size)AB.delete(a)}}catch(e){}},3000);
 function bagMsg(c,m){if(m.t!=='bd'&&m.t!=='bu')return false;const t=now();if(t-(c._bt||0)>1000){c._bt=t;c._bn=0}if(++c._bn>30)return true;
  if(!c.area||typeof m.id!=='string'||m.id.length>40)return true;
  const items=(Array.isArray(m.items)?m.items:[]).slice(0,6).filter(x=>x&&typeof x==='object'&&!x.set&&!x.ub&&JSON.stringify(x).length<600);
  if(m.t==='bd'&&!items.length)return true;
  const out={t:m.t,id:m.id,from:c.id,items};if(m.t==='bd'){out.x=num(m.x);out.y=num(m.y);out.col=String(m.col||'white').slice(0,12);if(m.boss)out.boss=1}
  cacheBag(c.area,out);for(const o of getClients().values()){if(o===c||!o.hi||o.area!==c.area)continue;o.send(out)}return true}
 const okRate=(c,k,ms)=>{const t=now();if(t-(c[k]||0)<ms)return false;c[k]=t;return true};
 const PRESET=['Want to party up?','Thanks for the help!','Meet me at the Nexus.','Good game!','Trade later?','Need help with a Titan.','Check the Party Board!','Happy hunting!'];
 function expire(){const t=now();for(const [id,p] of lfg){const c=byId(id);if(!c||!c.hi||t-p.at>30*60e3)lfg.delete(id)}
  for(const k in mail){mail[k]=mail[k].filter(x=>t-x.at<2*WEEK);if(!mail[k].length)delete mail[k]}
  for(const d of [...duels]){const a=byId(d.a),b=byId(d.b);if(!a||!b||!a.hi||!b.hi||a.area!==b.area)endDuel(d,0,'The duel was cancelled.')}}
 function endDuel(d,win,msg){duels.delete(d);for(const id of[d.a,d.b]){const c=byId(id);if(c){c.duel=null;c.send({t:'dend',w:win||0,m:msg||''})}}}
 function dstate(d){for(const id of[d.a,d.b]){const c=byId(id);if(c)c.send({t:'dst',me:id===d.a?d.ha:d.hb,op:id===d.a?d.hb:d.ha})}}
 function lfgList(){expire();return[...lfg.entries()].sort((a,b)=>b[1].at-a[1].at).slice(0,20).map(([i,p])=>({i,n:p.n,h:p.h,L:p.L,g:p.g,a:Math.round((now()-p.at)/60000)}))}
 function msg(c,m){
  if(areaSync(c,m)||bagMsg(c,m))return true;
  switch(m.t){
   case'lfg':{if(!okRate(c,'_lfg',300))return true;
    if(m.act==='post'){lfg.set(c.id,{n:c.name,h:String(c.hero||'').slice(0,24),L:c.L|0,g:int(m.g,0,3),at:now()});c.send({t:'lfgl',l:lfgList()})}
    else if(m.act==='del'){lfg.delete(c.id);c.send({t:'lfgl',l:lfgList()})}
    else c.send({t:'lfgl',l:lfgList()});return true}
   case'mail':{if(!okRate(c,'_mail',400))return true;const key=clean(c.name).toLowerCase();
    if(m.act==='send'){if(!okRate(c,'_mailS',3000)){c.send({t:'mailr',ok:0,m:'Slow down'});return true}
     const to=clean(m.to).toLowerCase(),p=int(m.p,0,PRESET.length-1);if(!to||to===key){c.send({t:'mailr',ok:0,m:'Pick someone else'});return true}
     const box=mail[to]=mail[to]||[];box.push({f:c.name,b:PRESET[p],at:now()});while(box.length>20)box.shift();save('mail.json',mail);
     for(const o of getClients().values())if(o.hi&&clean(o.name).toLowerCase()===to)o.send({t:'mailn',n:box.length});
     c.send({t:'mailr',ok:1,m:'Sent'})}
    else if(m.act==='clear'){delete mail[key];save('mail.json',mail);c.send({t:'maill',l:[]})}
    else c.send({t:'maill',l:(mail[key]||[]).slice(-20).reverse().map(x=>({f:x.f,b:x.b,a:Math.round((now()-x.at)/3600e3)}))});return true}
   case'lb':{if(!okRate(c,'_lb',500))return true;
    if(m.act==='sub'){const L=int(m.L,1,999),k=int(m.k,0,9999999),b=int(m.b,0,99999),h=String(m.h||'').slice(0,24),sc=L*1e7+k;
     const nm=c.name,i=lb.findIndex(x=>x.n===nm&&x.h===h);if(i>=0){if(sc>lb[i].sc)lb[i]={n:nm,h,L,k,b,sc,at:now()}}else lb.push({n:nm,h,L,k,b,sc,at:now()});
     lb.sort((a,b)=>b.sc-a.sc);lb.length=Math.min(lb.length,30);save('leaderboard.json',lb);c.send({t:'lbr',ok:1})}
    else c.send({t:'lbl',l:lb.slice(0,10).map(x=>({n:x.n,h:x.h,L:x.L,k:x.k,b:x.b}))});return true}
   case'duel':{if(!okRate(c,'_duel',250))return true;
    if(m.act==='ch'){const o=byId(m.to);if(!o||o===c||!o.hi||c.area!=='nexus'||o.area!=='nexus'||c.duel||o.duel){c.send({t:'dend',w:0,m:'They are not available.'});return true}
     o.duq={from:c.id,at:now()};o.send({t:'duelq',from:c.id,n:c.name});c.send({t:'duelw',n:o.name})}
    else if(m.act==='ok'){const q=c.duq;c.duq=null;const o=q&&byId(q.from);if(!o||!o.hi||now()-q.at>20000||o.duel||c.duel||o.area!=='nexus'||c.area!=='nexus')return true;
     const d={a:o.id,b:c.id,ha:100,hb:100};duels.add(d);o.duel=d;c.duel=d;o.send({t:'duels',o:{id:c.id,n:c.name}});c.send({t:'duels',o:{id:o.id,n:o.name}});dstate(d)}
    else if(m.act==='no'){const q=c.duq;c.duq=null;const o=q&&byId(q.from);if(o)o.send({t:'dend',w:0,m:c.name+' declined.'})}
    else if(m.act==='quit'){if(c.duel)endDuel(c.duel,c.duel.a===c.id?c.duel.b:c.duel.a,c.name+' left the duel.')}
    return true}
   case'dh':{const d=c.duel;if(!d)return false;if(!okRate(c,'_dh',120))return true;const oid=d.a===c.id?d.b:d.a,o=byId(oid);if(!o)return true;
    if(Math.hypot((c.x||0)-(o.x||0),(c.y||0)-(o.y||0))>700)return true;
    if(oid===d.a)d.ha=Math.max(0,d.ha-10);else d.hb=Math.max(0,d.hb-10);dstate(d);
    if(d.ha<=0||d.hb<=0){const w=d.ha<=0?d.b:d.a;endDuel(d,w,(byId(w)?byId(w).name:'Someone')+' wins the duel!')}return true}
  }return false}
 const t=opt.manual?null:setInterval(()=>{try{expire();flush()}catch(e){}},5000);
 return{msg,expire,flush,PRESET,mail,lb,lfg,duels};
};
