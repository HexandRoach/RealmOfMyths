// nexus4.js (1.0.79): a complete rebuild of the Nexus plaza. The old walled yard is replaced by a grand 46x46 courtyard with a fountain rosette, a portal approach, four wide gates, a market street layout with gardens between the stalls, a colonnade of lanterns, and the hero statues lining the north. Every vendor gets its own space. If anything goes wrong while building, the old Nexus is put back exactly as it was.
(function(){'use strict';
if(typeof enterNexus!=='function'||typeof NX==='undefined'||NX.GW!==96||typeof NXD==='undefined'||typeof NXL==='undefined'||typeof NP==='undefined'||typeof OBN==='undefined'||typeof hash2!=='function')return;
const g=96,N=g*g,wx=t=>t*16+8,B=NX.bio,O=NX.obs,K=NX.blk;
const X0=23,X1=72,Y0=23,Y1=72,IX0=25,IX1=70,IY0=25,IY1=70,C=47.5;
const bak={b:B.slice(),o:O.slice(),k:K.slice(),d:NXD.slice(),l:NXL.slice()};
const FIX=new Uint8Array(N),LAMPS=[];let ok=false,err='';
const isGate=(x,y)=>(x>=45&&x<=50&&(y<IY0||y>IY1))||(y>=45&&y<=50&&(x<IX0||x>IX1));
const inside=(x,y)=>x>=X0&&x<=X1&&y>=Y0&&y<=Y1;
function tile(x,y,b,k,o){if(x<0||y<0||x>=g||y>=g)return;const i=y*g+x;B[i]=b;K[i]=k?1:0;O[i]=o||0}
function prop(x,y,name,blocks){const id=OBN[name];if(id===undefined||x<0||y<0||x>=g||y>=g)return;const i=y*g+x;O[i]=id;if(blocks!==false&&!(typeof NOBLOCK!=='undefined'&&NOBLOCK.has(id)))K[i]=1}
const SL={A:[38,35],B:[31,35],C:[31,42],D:[38,42],E:[31,53],F:[38,53],G:[31,60],H:[38,60],I:[41,66],J:[29,66],
 A2:[57,35],B2:[64,35],C2:[64,42],D2:[57,42],E2:[64,53],F2:[57,53],G2:[64,60],H2:[57,60],I2:[54,66],J2:[66,66]};
const PREF=[[/board ?keep/i,'A'],[/quest|oracle/i,'B'],[/armor|smith|forge/i,'C'],[/alch|nectar/i,'D'],[/pack|satch/i,'E'],[/ench/i,'F'],[/pet ?keep|npc_pet/i,'G'],
 [/bazaar/i,'A2'],[/dye|mirror/i,'B2'],[/hall ?warden/i,'C2'],[/scribe/i,'D2'],[/mail/i,'E2'],[/treasur/i,'I'],[/relic|reliq/i,'I2']];
const FILL=['H','F2','G2','H2','J','J2','A','B','C','D','E','F','G','A2','B2','C2','D2','E2','I','I2'];
const EXTRA={npc_duel:[76,43],npc_train:[76,52]};
function build(){
 for(let y=Y0;y<=Y1;y++)for(let x=X0;x<=X1;x++){
  if(x<IX0||x>IX1||y<IY0||y>IY1){if(isGate(x,y))tile(x,y,13,0);else tile(x,y,8,1);continue}
  let b=7;if(x===IX0||x===IX1||y===IY0||y===IY1)b=13;if((x>=46&&x<=49)||(y>=46&&y<=49))b=13;tile(x,y,b,0)}
 for(let y=IY0;y<=IY1;y++)for(let x=IX0;x<=IX1;x++){const d=Math.hypot(x-C,y-C);if(d<=3.6)tile(x,y,11,1);else if(d<=5.3)tile(x,y,10,0);else if(d<=7.6)tile(x,y,13,0)}
 for(let y=IY0;y<=IY1;y++)for(let x=IX0;x<=IX1;x++){if(Math.hypot(x-C,y-33.5)<=4.6&&B[y*g+x]!==11)tile(x,y,10,0)}
 for(let y=32;y<=33;y++)for(let x=46;x<=49;x++)tile(x,y,9,0);
 // approaches outside the gates: four tiles wide like the north and south roads
 for(let y=46;y<=49;y++){for(let x=9;x<X0;x++)tile(x,y,13,0);for(let x=X1+1;x<=87;x++)tile(x,y,13,0)}
 // gardens between the stall groups
 [[34.5,38.5],[60.5,38.5],[34.5,56.5],[60.5,56.5]].forEach(c=>{for(let y=Math.floor(c[1]-3);y<=Math.ceil(c[1]+3);y++)for(let x=Math.floor(c[0]-4);x<=Math.ceil(c[0]+4);x++){const e=Math.pow((x-c[0])/3.4,2)+Math.pow((y-c[1])/1.9,2);if(e>1)continue;const h=hash2(x,y,73);tile(x,y,3,0,h<.3?OBN.flowers:h<.45?OBN.bush:0)}
  prop(Math.floor(c[0]),Math.floor(c[1]),'oak',true)});
 // corner monuments
 [[28,28],[67,28],[28,67],[67,67]].forEach(p=>{for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++)tile(p[0]+dx,p[1]+dy,10,0);prop(p[0],p[1],'obelisk',true);
  [[-2,-2],[2,-2],[-2,2],[2,2]].forEach(q=>{const x=p[0]+q[0],y=p[1]+q[1];if(x>IX0&&x<IX1&&y>IY0&&y<IY1){const h=hash2(x,y,9);prop(x,y,h<.5?'bush':'flowers',false)}})});
 // decor: keep every stall, rebuild everything else
 const stalls=NXD.filter(d=>d.dc==='stall');NXD.length=0;stalls.forEach(d=>NXD.push(d));
 NXD.push({dc:'fountain',x:768,y:774},{dc:'portal',x:768,y:33*16+6});
 [[43,34],[52,34],[44,24],[51,24],[44,71],[51,71],[24,44],[24,51],[71,44],[71,51]].forEach(p=>{K[p[1]*g+p[0]]=1;NXD.push({dc:'pillar',x:wx(p[0]),y:wx(p[1])+4})});
 const sx=[30,33,36,39,42,53,56,59,62,65];sx.forEach((x,i)=>{K[29*g+x]=1;NXD.push({dc:'statue',x:wx(x),y:wx(29)+4,ci:i})});
 const lamp=(x,y)=>{const i=y*g+x;if(K[i]||B[i]===11)return;K[i]=1;LAMPS.push([x,y]);NXD.push({dc:'brazier',x:wx(x),y:wx(y)+4})};
 [37,58,63,68].forEach(y=>{lamp(45,y);lamp(50,y)});
 [28,34,40].forEach(x=>{[x,95-x].forEach(xx=>{lamp(xx,45);lamp(xx,50)})});
 [[41,41],[54,41],[41,54],[54,54],[28,33],[67,33],[28,62],[67,62],[36,27],[59,27],[36,68],[59,68]].forEach(p=>lamp(p[0],p[1]));
 // banners on the inner face of the wall
 for(let x=29;x<=66;x+=6)if(!(x>=43&&x<=52)){prop(x,24,'banner',false);prop(x,71,'banner',false)}
 for(let y=29;y<=66;y+=6)if(!(y>=43&&y<=52)){prop(24,y,'banner',false);prop(71,y,'banner',false)}
 FIX.set(K)}
try{build();ok=true}catch(e){err=String(e&&e.message||e);B.set(bak.b);O.set(bak.o);K.set(bak.k);NXD.length=0;bak.d.forEach(d=>NXD.push(d));NXL.length=0;bak.l.forEach(l=>NXL.push(l));try{globalThis.SAFE&&SAFE.rec('nexus4 build',e)}catch(x){}}
function lights(){NXL.length=0;NXL.push({x:768,y:768,r:95,c:'90,190,255'},{x:768,y:33*16,r:115,c:'170,100,255'});
 for(const l of LAMPS)NXL.push({x:wx(l[0]),y:wx(l[1])-4,r:70,c:'255,150,60'});
 for(const d of NXD)if(d.dc==='stall')NXL.push({x:d.x,y:d.y-16,r:64,c:'255,200,120'})}
const blk3=(tx,ty)=>{for(let k=-1;k<=1;k++){const x=tx+k;if(x<0||ty<0||x>=g||ty>=g)continue;K[ty*g+x]=1}};
function nearest(x,y){let best=null,bd=1e9;for(const d of NXD){if(d.dc!=='stall'||d._n4)continue;if(Math.abs(d.x-x)>2||Math.abs(d.y-y)>2)continue;const dd=Math.hypot(d.x-x,d.y-y);if(dd<bd){bd=dd;best=d}}return best}
const REC=new Map();let done=false;const info={names:[],assign:{}};
function first(){
 for(let y=Y0;y<=Y1;y++)for(let x=X0;x<=X1;x++){const i=y*g+x;K[i]=FIX[i]}
 const keyOf=n=>(n.id||'')+'|'+(n.n||''),txt=n=>(n.n||'')+' '+(n.id||''),tx=n=>Math.round((n.x-8)/TS),ty=n=>Math.round((n.y-6)/TS);
 const used=new Set(),pend=[],asg=[];
 for(const n of NP){info.names.push(keyOf(n)+':'+n.n);if(!n||n.hid||!n.n)continue;if(n.id==='bag_blue')continue;
  if(EXTRA[n.id]){asg.push([n,EXTRA[n.id],'x']);continue}
  if(!inside(tx(n),ty(n)))continue;
  let s=null;for(const p of PREF)if(p[0].test(txt(n))&&!used.has(p[1])){s=p[1];break}
  if(s){used.add(s);asg.push([n,SL[s],s])}else pend.push(n)}
 for(const n of pend){const s=FILL.find(q=>!used.has(q));if(!s)break;used.add(s);asg.push([n,SL[s],s])}
 for(const a of asg){const n=a[0],p=a[1],st=nearest(n.x,n.y+10);
  if(st){st._n4=1;st.x=wx(p[0]);st.y=wx(p[1])+8;blk3(p[0],p[1])}
  REC.set(keyOf(n),{tx:p[0],ty:p[1]});info.assign[n.n]=a[2]}
 REC.set('bag_blue|Vault',{tx:52,ty:62,dy:2});
 for(const d of NXD)if(d.dc==='stall')delete d._n4;
 lights()}
const en0=enterNexus;
enterNexus=function(){en0.apply(this,arguments);if(!ok)return;
 try{if(!done){done=true;first()}
  for(const n of NP){const r=REC.get((n.id||'')+'|'+(n.n||''));if(r){n.x=r.tx*TS+8;n.y=r.ty*TS+(r.dy||6)}}}
 catch(e){try{globalThis.SAFE&&SAFE.rec('nexus4 vendors',e)}catch(x){}}};
globalThis.NEXUS4={ok:()=>ok,err:()=>err,info,REC,SL};
})();
