// Shared realm simulation: the server owns monsters so every player sees and fights the same ones.
// The first player in a realm uploads the map and monster table; after that the server runs everything.
const zlib=require('zlib');
const TS=16,SIM=1/15,VIEW=430,AGGRO=300,ATK_RANGE=280,KEEP=900;
module.exports=function(getClients){
 const realms=new Map();
 const rnd=Math.random,clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
 const players=a=>{const o=[];for(const c of getClients().values())if(c.hi&&c.area===a&&!c.dead)o.push(c);return o};
 function getRealm(a){let R=realms.get(a);if(!R){R={a,ready:false,parts:{},need:0,defs:[],byId:{},bmon:{},en:new Map(),nid:1,last:Date.now(),spawnT:{},blk:null,GW:0,cg:0,bio:null,zone:null};realms.set(a,R)}return R}
 const solid=(R,x,y)=>{const tx=x/TS|0,ty=y/TS|0;if(x<0||y<0||tx>=R.GW||ty>=R.GW)return true;const i=ty*R.GW+tx;return (R.blk[i>>3]>>(i&7)&1)===1};
 const canMove=(R,x,y,r)=>!solid(R,x-r,y-r)&&!solid(R,x+r,y-r)&&!solid(R,x-r,y+r)&&!solid(R,x+r,y+r);
 const coarse=(R,arr,x,y)=>{const cx=clamp(x/TS/8|0,0,R.cg-1),cy=clamp(y/TS/8|0,0,R.cg-1);return arr[cy*R.cg+cx]};
 function finishMap(R,msgs){
  try{const b=Buffer.concat(R.parts.order.map(i=>R.parts.data[i]));const raw=R.parts.gz?zlib.gunzipSync(b):b;
   const gw=R.parts.GW,cg=R.parts.cg,blkLen=Math.ceil(gw*gw/8);
   if(raw.length!==blkLen+2*cg*cg)throw Error('bad map size');
   R.GW=gw;R.cg=cg;R.blk=raw.subarray(0,blkLen);R.bio=raw.subarray(blkLen,blkLen+cg*cg);R.zone=raw.subarray(blkLen+cg*cg);
   R.ready=true;R.parts={};console.log('realm map ready',R.a,gw+'x'+gw);announce(R)}
  catch(e){console.log('realm map rejected:',e.message);R.parts={};R.need=0}}
 function announce(R){for(const c of players(R.a)){c.rrA=R.a;c.send({t:'rready',ids:R.defs.map(d=>d.id)})}}
 function msg(c,m){
  if(m.t==='rdef'){const R=getRealm(c.area);if(!c.area.startsWith('realm:')||R.defs.length)return true;
   const defs=Array.isArray(m.en)?m.en.slice(0,200).filter(d=>d&&typeof d.id==='string'&&d.hp>0&&d.hp<1e6).map(d=>({id:String(d.id).slice(0,24),hp:+d.hp,spd:clamp(+d.spd||0,0,200),dmg:clamp(+d.dmg||0,0,500),xp:+d.xp||0,mvt:String(d.mvt||'still'),atk:String(d.atk||'none'),t:+d.t||0,r:clamp(+d.r||8,2,40),boss:d.boss?1:0,pk:Array.isArray(d.pk)?[+d.pk[0]||1,+d.pk[1]||1]:[1,1]})):[];
   R.defs=defs;R.byId={};defs.forEach((d,i)=>{d.i=i;R.byId[d.id]=d});R.bmon={};if(m.bmon&&typeof m.bmon==='object')for(const k of Object.keys(m.bmon).slice(0,64))if(Array.isArray(m.bmon[k]))R.bmon[k]=m.bmon[k].filter(x=>R.byId[x]).slice(0,12);
   if(R.ready)announce(R);return true}
  if(m.t==='rmap'){const R=getRealm(c.area);if(R.ready||!c.area.startsWith('realm:'))return true;const p=R.parts;
   if(!p.data||m.i===0){R.parts={data:{},order:[],GW:Math.floor(+m.gw),cg:Math.floor(+m.cg),gz:!!m.gz,n:Math.floor(+m.n)};if(!(R.parts.GW>=64&&R.parts.GW<=4096&&R.parts.cg>=8&&R.parts.cg<=1024&&R.parts.n>=1&&R.parts.n<=40)){R.parts={};return true}}
   const P=R.parts;if(!P.data||typeof m.d!=='string'||m.d.length>400000)return true;const buf=Buffer.from(m.d,'base64');P.data[m.i]=buf;if(!P.order.includes(m.i))P.order.push(m.i);P.order.sort((a,b)=>a-b);
   if(P.order.length===P.n)finishMap(R);return true}
  if(m.t==='rhit'){const R=realms.get(c.area);if(!R||!R.ready)return true;
   const b=c.hitB||(c.hitB={n:60,at:Date.now()});const now=Date.now();b.n=Math.min(60,b.n+(now-b.at)/1000*50);b.at=now;if(b.n<1)return true;b.n--;
   const e=R.en.get(+m.i),d=+m.d;if(!e||!(d>0))return true;if(Math.hypot(e.x-c.x,e.y-c.y)>VIEW+150)return true;
   e.hp-=Math.min(d,3000);e.by.add(c.id);if(e.hp<=0)kill(R,e);return true}
  return false}
 function kill(R,e){R.en.delete(e.id);for(const c of players(R.a)){const d=Math.hypot(e.x-c.x,e.y-c.y);if(d<VIEW+250)c.send({t:'rk',i:e.id,x:Math.round(e.x),y:Math.round(e.y),w:e.by.has(c.id)?1:0})}}
 function spawnAt(R,px,py){
  const a=rnd()*6.283,r=200+rnd()*100,x=px+Math.cos(a)*r,y=py+Math.sin(a)*r;if(x<30||y<30||x>R.GW*TS-30||y>R.GW*TS-30)return 0;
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
    default:e.cd=2}}}
 function tick(R,dt){
  const ps=players(R.a);if(!ps.length){if(Date.now()-R.last>600000)realms.delete(R.a);return}R.last=Date.now();
  for(const p of ps){R.spawnT[p.id]=(R.spawnT[p.id]||0)-dt;if(R.spawnT[p.id]<=0){R.spawnT[p.id]=.5;let near=0;for(const e of R.en.values())if(Math.abs(e.x-p.x)<650&&Math.abs(e.y-p.y)<650)near++;if(near<16)spawnAt(R,p.x,p.y)}}
  const bul=[];for(const e of R.en.values()){const [,d]=nearest(ps,e.x,e.y);if(d>KEEP){R.en.delete(e.id);continue}step(R,e,ps,dt,bul)}
  if(bul.length)for(const p of ps){const mine=bul.filter(b=>Math.abs(b[0]-p.x)<VIEW+100&&Math.abs(b[1]-p.y)<VIEW+100);if(mine.length)p.send({t:'rb',b:mine.slice(0,200)})}
  R.bt=(R.bt||0)+dt;if(R.bt>=.1){R.bt=0;for(const p of ps){const l=[];for(const e of R.en.values()){if(Math.abs(e.x-p.x)>VIEW||Math.abs(e.y-p.y)>VIEW)continue;l.push([e.id,e.def.i,Math.round(e.x),Math.round(e.y),Math.max(1,Math.round(e.hp/e.def.hp*100))]);if(l.length>90)break}p.send({t:'rs',e:l})}}}
 setInterval(()=>{const now=Date.now();for(const c of getClients().values())if(c.hi&&typeof c.area==='string'&&c.area.startsWith('realm:'))getRealm(c.area);for(const [a,R] of realms){
   if(!R.ready){const ps=players(a);if(ps.length&&now-R.need>20000){R.need=now;const up=ps[0];up.send({t:'rneed',a});}continue}
   for(const c of players(a))if(c.rrA!==a){c.rrA=a;c.send({t:'rready',ids:R.defs.map(d=>d.id)})}
   try{tick(R,SIM)}catch(e){console.log('realm tick error',e.message)}}},1000*SIM);
 return {msg,realms};
};

