// nexus3.js (1.0.78): the Nexus gets a grand courtyard. The old walls are taken down and the plaza is rebuilt about twice as large, with new walls, four wide gates, lanterns and banners. Vendors are spread out in two market rows with a generous gap between each one, and the middle is left open around the fountain and portal with gardens, oaks and wells. Runs once when the game loads; if anything unexpected happens, the Nexus stays as it was.
(function(){'use strict';
if(typeof enterNexus!=='function'||typeof NX==='undefined'||NX.GW!==96||typeof NXD==='undefined'||typeof NXL==='undefined'||typeof NP==='undefined'||typeof OBN==='undefined')return;
const g=96,wx=t=>t*16+8,B=NX.bio,O=NX.obs,K=NX.blk;
const X0=27,X1=68,Y0=25,Y1=70,IX0=30,IX1=65,IY0=28,IY1=67;
const gate=(x,y)=>(y>=46&&y<=49&&(x===X0||x===X1))||(x>=46&&x<=49&&(y===Y0||y===Y1));
let FLOOR=7;
try{
 // the old floor type is whatever the old plaza is mostly made of
 const cnt={};for(let y=IY0+2;y<IY1-1;y++)for(let x=IX0+2;x<IX1-1;x++){const b=B[y*g+x];if(b===0||b===1||b===2||b===5||b===13||b===3||b===4)continue;cnt[b]=(cnt[b]||0)+1}
 let best=0;for(const k in cnt)if(cnt[k]>best){best=cnt[k];FLOOR=+k}
 // 1. take down the old walls inside the new court
 for(let y=Y0;y<=Y1;y++)for(let x=X0;x<=X1;x++){const i=y*g+x;if(B[i]===5){B[i]=FLOOR;K[i]=0;O[i]=0}}
 // 2. pave the new ground around the old plaza
 for(let y=Y0+1;y<Y1;y++)for(let x=X0+1;x<X1;x++){const inOld=x>=IX0&&x<=IX1&&y>=IY0&&y<=IY1;const i=y*g+x;if(!inOld&&(B[i]===3||B[i]===4)){B[i]=FLOOR;K[i]=0;O[i]=0}}
 // 3. new outer wall with four wide gates
 for(let y=Y0;y<=Y1;y++)for(let x=X0;x<=X1;x++){if(!(x===X0||x===X1||y===Y0||y===Y1))continue;const i=y*g+x;
  if(gate(x,y)){B[i]=FLOOR;K[i]=0;O[i]=0}else{B[i]=5;K[i]=1;O[i]=hash2(x,y,61)<.5?3:0}}
 const put=(x,y,name,blocks)=>{const i=y*g+x;if(x<=X0||x>=X1||y<=Y0||y>=Y1)return;if(B[i]===0||B[i]===1||B[i]===2||B[i]===5||B[i]===8||B[i]===13)return;const id=OBN[name];if(id===undefined)return;O[i]=id;K[i]=blocks?1:0};
 const lamp=(x,y)=>{const i=y*g+x;if(K[i]||B[i]===5)return;K[i]=1;O[i]=0;NXD.push({dc:'brazier',x:wx(x),y:wx(y)+4});NXL.push({x:wx(x),y:wx(y)-4,r:70,c:'255,190,110'})};
 // 4. lanterns and banners along the inside of the wall
 const skipX=x=>x>=44&&x<=51,skipY=y=>y>=44&&y<=51;
 for(let x=X0+4;x<X1-2;x+=6)if(!skipX(x)){lamp(x,Y0+1);lamp(x,Y1-1)}
 for(let x=X0+7;x<X1-2;x+=6)if(!skipX(x)){put(x,Y0+1,'banner',1);put(x,Y1-1,'banner',1)}
 for(let y=Y0+5;y<Y1-2;y+=6)if(!skipY(y)){lamp(X0+1,y);lamp(X1-1,y)}
 for(let y=Y0+8;y<Y1-2;y+=6)if(!skipY(y)){put(X0+1,y,'banner',1);put(X1-1,y,'banner',1)}
 // 5. gardens, oaks and wells: open the middle up instead of filling it
 const bed=(cx,cy)=>{for(let dy=-2;dy<=2;dy++)for(let dx=-3;dx<=3;dx++){const x=cx+dx,y=cy+dy,i=y*g+x;if(B[i]===0||B[i]===1||B[i]===2||B[i]===5||B[i]===8||B[i]===13)continue;if(Math.abs(dx)===3&&Math.abs(dy)===2)continue;B[i]=3;K[i]=0;const h=hash2(x,y,17);O[i]=h<.4?OBN.flowers:h<.6?OBN.bush:0}};
 [[39,40],[57,40],[39,56],[57,56]].forEach(p=>bed(p[0],p[1]));
 [[39,37],[57,37],[39,59],[57,59],[36,48],[60,48]].forEach(p=>put(p[0],p[1],'oak',1));
 [[42,52],[54,52]].forEach(p=>put(p[0],p[1],'well',1));
}catch(e){try{globalThis.SAFE&&SAFE.rec('nexus3 map',e)}catch(x){}return}
// ---------- vendors: two market rows with space between every stall
const LAYOUT=[[/nectar/i,32,38],[/forge/i,32,43],[/satch/i,32,54],[/bazaar/i,32,59],[/enchant/i,32,64],
 [/dye/i,64,38],[/pet ?keep/i,64,43],[/scribe/i,64,54],[/hall ?warden/i,64,59],[/mailbox/i,64,64],
 [/treasur/i,40,67],[/relic|reliq/i,56,67]];
const REC=new Map();
const blk3=(tx,ty,v)=>{for(let k=-1;k<=1;k++){const x=tx+k;if(x<0||ty<0||x>=g||ty>=g)continue;K[ty*g+x]=v}};
function clearAround(tx,ty){for(let dy=-2;dy<=1;dy++)for(let dx=-2;dx<=2;dx++){const x=tx+dx,y=ty+dy;if(x<0||y<0||x>=g||y>=g)continue;const i=y*g+x;if(B[i]===0||B[i]===1||B[i]===5||B[i]===8||B[i]===13)continue;O[i]=0}}
function nearest(list,x,y,dxmax,f){let best=null,bd=1e9;for(const d of list){if(f&&!f(d))continue;const dd=Math.hypot(d.x-x,d.y-y);if(Math.abs(d.x-x)<=dxmax&&dd<bd){bd=dd;best=d}}return best}
function move(n,tx,ty){let r=REC.get(n.n);
 if(!r){r={};const ox=n.x,oy=n.y,otx=Math.round((ox-8)/TS),oty=Math.round((oy-6)/TS);
  r.st=nearest(NXD,ox,oy+10,2,d=>d.dc==='stall'&&Math.abs(d.y-(oy+10))<=2);
  r.lt=nearest(NXL,ox,oy-6,2,l=>Math.abs(l.y-(oy-6))<=2&&l.c!=='255,190,110'&&l.c!=='255,170,80');
  clearAround(tx,ty);
  if(r.st){blk3(otx,oty,0);r.st.x=wx(tx);r.st.y=wx(ty)+8;blk3(tx,ty,1)}
  if(r.lt){r.lt.x=wx(tx);r.lt.y=wx(ty)-8}
  REC.set(n.n,r)}
 n.x=tx*TS+8;n.y=ty*TS+6}
const en0=enterNexus;
enterNexus=function(){en0.apply(this,arguments);try{for(const n of NP){if(!n||!n.n)continue;const p=LAYOUT.find(q=>q[0].test(n.n));if(p)move(n,p[1],p[2])}}catch(e){try{globalThis.SAFE&&SAFE.rec('nexus3 vendors',e)}catch(x){}}};
globalThis.NEXUS3={FLOOR,LAYOUT,REC};
})();
