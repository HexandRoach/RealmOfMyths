// bossai.js (1.0.45): bosses aim with a real intercept, sidestep shots that are about to hit, speed up when low, and spread fire across nearby players.
(function(){'use strict';
if(typeof moveE!=='function'||typeof atkE!=='function'||typeof upd!=='function'||typeof pb==='undefined')return;
const isB=e=>!!e&&!!e.boss&&!e.dead;
const BV={aim:80,shoot3:85,burst:105,big:55,ring:60,ring2:60,cross:70,spiral:70,gapring:60,boss3:80};
let PVx=0,PVy=0,lpx=null,lpy=null,tgtT=0,tgtId=null;
const u0=upd;upd=function(dt){
 if(typeof P!=='undefined'&&P&&scene==='play'){
  if(lpx!==null&&dt>0&&Math.hypot(P.x-lpx,P.y-lpy)<40){PVx=(P.x-lpx)/dt*.4+PVx*.6;PVy=(P.y-lpy)/dt*.4+PVy*.6}else{PVx=PVy=0}
  lpx=P.x;lpy=P.y;
  for(const e of en){if(!isB(e)||!e.ag)continue;if(e.mx&&e.hp<e.mx*.35&&e.cd>0)e.cd-=(dt||0)*.3}}
 u0(dt)};
function dodge(e,dt){const s=e.spd*1.1*dt;if(e.fl){e.x+=e.dgx*s;e.y+=e.dgy*s}else if(typeof mv==='function')mv(e,e.dgx*s,e.dgy*s,Math.max(4,(e.r||8)*.6))}
const m0=moveE;moveE=function(e,dt,d,a){m0(e,dt,d,a);
 if(!isB(e)||!e.ag||e.mvt==='still'||!e.spd||typeof P==='undefined'||!P)return;
 if((e.dg||0)>0){e.dg-=dt;dodge(e,dt);return}
 e.dc=(e.dc||0)-dt;if(e.dc>0)return;e.dc=.3;
 let best=null,bt=1e9;
 for(const b of pb){const rx=e.x-b.x,ry=e.y-b.y,dd=Math.hypot(rx,ry);if(dd>150||dd<2)continue;const sp=Math.hypot(b.vx,b.vy);if(sp<1)continue;
  if((rx*b.vx+ry*b.vy)/(dd*sp)<.85)continue;const cross=rx*b.vy-ry*b.vx;if(Math.abs(cross)/sp>(e.r||8)+6)continue;const tt=dd/sp;if(tt<bt){bt=tt;best={b,sp,cross}}}
 if(best&&bt<.9&&Math.random()<(e.mx&&e.hp<e.mx*.5?.75:.5)){
  const px=-best.b.vy/best.sp,py=best.b.vx/best.sp,off=-best.cross/best.sp,sg=Math.abs(off)<.5?(Math.random()<.5?1:-1):(off>0?1:-1);
  e.dgx=px*sg;e.dgy=py*sg;e.dg=.28}};
function intercept(e,tx,ty,vx,vy,v){const rx=tx-e.x,ry=ty-e.y,a=vx*vx+vy*vy-v*v,b=2*(rx*vx+ry*vy),c=rx*rx+ry*ry;let t=-1;
 if(Math.abs(a)<1e-6){if(Math.abs(b)>1e-6)t=-c/b}else{const D=b*b-4*a*c;if(D>=0){const s=Math.sqrt(D),t1=(-b-s)/(2*a),t2=(-b+s)/(2*a);t=Math.min(t1>0?t1:1e9,t2>0?t2:1e9);if(t>=1e9)t=-1}}
 if(!(t>0))t=Math.hypot(rx,ry)/v;t=Math.min(1.2,t);return Math.atan2(ry+vy*t,rx+vx*t)}
function pickRemote(e){if(typeof NET==='undefined'||NET.st!=='on'||!NET.R)return null;
 if(T<tgtT&&tgtId!==null){if(tgtId==='me')return null;const r=NET.R[tgtId];if(r&&Math.hypot(r.x-e.x,r.y-e.y)<520)return r;}
 if(T<tgtT)return null;tgtT=T+2;const c=[{id:'me',w:1/Math.max(40,Math.hypot(P.x-e.x,P.y-e.y))}];
 for(const id in NET.R){const r=NET.R[id];if(!r||typeof r.x!=='number')continue;const d=Math.hypot(r.x-e.x,r.y-e.y);if(d<520)c.push({id,w:1/Math.max(40,d)})}
 let s=0;for(const q of c)s+=q.w;let x=Math.random()*s,ch=c[0];for(const q of c){if((x-=q.w)<0){ch=q;break}}tgtId=ch.id;return ch.id==='me'?null:NET.R[ch.id]}
const a0=atkE;atkE=function(e,d,a){
 if(!isB(e)||!e.ag||typeof P==='undefined'||!P)return a0(e,d,a);
 const L=e.lead;e.lead=0;let ang=a;
 try{const r=pickRemote(e);if(r)ang=Math.atan2(r.y-e.y,r.x-e.x);else if(d>24)ang=intercept(e,P.x,P.y,PVx,PVy,BV[e.atk]||80)}catch(x){ang=a}
 try{return a0(e,d,ang)}finally{e.lead=L}};
globalThis.BOSSAI={intercept};
})();
