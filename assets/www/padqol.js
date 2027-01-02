// padqol.js (1.0.83): controller quality of life and a small performance helper. Vibration on hits, abilities, boss phases and low health; gentle aim assist for the right stick; abilities aim at the nearest enemy when the stick is idle; and an automatic effects-quality drop when the frame rate stays low. All of it has an on/off row in Options.
(function(){'use strict';
if(typeof upd!=='function'||typeof hitP!=='function'||typeof ability!=='function'||typeof fire!=='function'||typeof draw!=='function'||typeof save==='undefined')return;
const S=()=>save.set||(save.set={});
const DEF={rumble:1,aimassist:1,autoq:1};for(const k in DEF)if(S()[k]===undefined)S()[k]=DEF[k];
const padOf=()=>{const L=(navigator.getGamepads&&navigator.getGamepads())||[];for(const q of L)if(q&&q.connected)return q;return null};
const padOn=()=>{const p=padOf();return !!(p&&S().pad&&(!globalThis.INPM||INPM.v==='pad'))};
let lastRum=0;
function rumble(ms,strong,weak){try{if(!S().rumble||!S().pad)return;const n=performance.now();if(n-lastRum<70)return;const p=padOf(),a=p&&p.vibrationActuator;if(!a||!a.playEffect)return;lastRum=n;
 a.playEffect('dual-rumble',{startDelay:0,duration:Math.max(30,Math.min(600,ms)),strongMagnitude:Math.max(0,Math.min(1,strong)),weakMagnitude:Math.max(0,Math.min(1,weak))}).catch(()=>{})}catch(e){}}
// ---------- vibration
const hp0=hitP;
hitP=function(d){const a=P?P.hp:0,r=hp0.apply(this,arguments);try{if(P&&P.hp<a-.5){const lost=a-P.hp,fr=lost/Math.max(1,mhp());rumble(90+fr*900,.25+fr*3,.35+fr*1.5)}}catch(e){}return r};
const ab0=ability;
ability=function(){const m=P?P.mp:0,r=ab0.apply(this,arguments);try{if(P&&P.mp<m-.5)rumble(130,.3,.75)}catch(e){}return r};
try{if(typeof note==='function'){const n0=note;note=function(s){try{const t=String(s);if(/PHASE|TITAN|LEGENDARY|SET PIECE/.test(t))rumble(380,.9,.6);else if(/^LEVEL /.test(t))rumble(260,.4,.9)}catch(e){}return n0.apply(this,arguments)}}}catch(e){}
let beat=0;
// ---------- aim assist and smart ability aim
const GPs=()=>globalThis.MENUX&&MENUX.GP;
function nearest(maxD,cone,ax,ay){let best=null,bd=1e9,ba=0;const a0=Math.atan2(ay,ax);
 for(const e of en){if(e.dead||e.hidden)continue;const dx=e.x-P.x,dy=e.y-P.y,d=Math.hypot(dx,dy);if(d>maxD+(e.r||6)||d<2)continue;const an=Math.atan2(dy,dx),df=Math.atan2(Math.sin(an-a0),Math.cos(an-a0));if(cone&&Math.abs(df)>cone)continue;const sc=d+Math.abs(df)*120;if(sc<bd){bd=sc;best=e;ba=an}}
 return best?{e:best,a:ba,d:bd}:null}
const f0=fire;
fire=function(){const lv=S().aimassist|0;let sx=0,sy=0,adj=false;
 try{const G=GPs();if(lv&&padOn()&&P&&scene==='play'&&G&&G.rmag>.25&&mode!=='nexus'){const cone=lv==1?.17:.3,k=lv==1?.55:.8,t=nearest(300,cone,P.ax,P.ay);if(t){const a0=Math.atan2(P.ay,P.ax),df=Math.atan2(Math.sin(t.a-a0),Math.cos(t.a-a0)),a=a0+df*k;sx=P.ax;sy=P.ay;P.ax=Math.cos(a);P.ay=Math.sin(a);adj=true}}}catch(e){}
 try{return f0.apply(this,arguments)}finally{if(adj){P.ax=sx;P.ay=sy}}};
const ab1=ability;
ability=function(){try{const G=GPs();if(P&&scene==='play'&&padOn()&&mode!=='nexus'&&G&&G.rmag<=.25&&S().aimassist!==0){const t=nearest(320,0,P.ax||1,P.ay||0);if(t){P.ax=Math.cos(t.a);P.ay=Math.sin(t.a)}else if(Math.hypot(G.lx,G.ly)>.3){const l=Math.hypot(G.lx,G.ly);P.ax=G.lx/l;P.ay=G.ly/l}}}catch(e){}return ab1.apply(this,arguments)};
// ---------- heartbeat at low health, and automatic effects quality
const u0=upd;
upd=function(dt){try{if(P&&scene==='play'&&!ui&&mode!=='nexus'&&P.hp<mhp()*.25){beat-=dt;if(beat<=0){beat=1.15;rumble(70,.3,0)}}}catch(e){}return u0.apply(this,arguments)};
const Q={n:0,t:0,bad:0,good:0,lowered:false,t0:0};
const d0=draw;
draw=function(){const r=d0.apply(this,arguments);
 try{if(scene==='play'&&!ui){
  if(typeof ft!=='undefined'&&ft.length>70)ft.splice(0,ft.length-70);
  const now=performance.now();if(!Q.t0)Q.t0=now;Q.n++;
  if(now-Q.t0>=2000){const fps=Q.n*1000/(now-Q.t0),cap=S().cap||0,thr=cap?cap*.72:40;Q.n=0;Q.t0=now;
   if(S().autoq){if(fps<thr){Q.bad++;Q.good=0;if(Q.bad>=2&&S().fxq>1){if(!Q.lowered){S().fxq0=S().fxq;Q.lowered=true}S().fxq--;Q.bad=0;try{note('Effects quality lowered to keep the game smooth')}catch(e){}}}
   else{Q.bad=0;if(Q.lowered&&fps>thr*1.45){Q.good++;if(Q.good>=5&&S().fxq<(S().fxq0===undefined?2:S().fxq0)){S().fxq++;Q.good=0;if(S().fxq>=(S().fxq0===undefined?2:S().fxq0))Q.lowered=false}}}}}
 }else Q.t0=0}catch(e){}
 return r};
// ---------- options rows
if(globalThis.OPTX&&typeof OPTX.rows==='function'){const r0=OPTX.rows;
 OPTX.rows=function(R){r0.apply(this,arguments);const s=S(),set=(k,v)=>{s[k]=v;store()},AN=['Off','Low','High'];
  R.push(['Vibration',s.rumble?'On':'Off',()=>set('rumble',s.rumble?0:1),()=>set('rumble',s.rumble?0:1)]);
  R.push(['Aim assist',AN[s.aimassist|0],()=>set('aimassist',((s.aimassist|0)+2)%3),()=>set('aimassist',((s.aimassist|0)+1)%3)]);
  R.push(['Auto quality',s.autoq?'On':'Off',()=>set('autoq',s.autoq?0:1),()=>set('autoq',s.autoq?0:1)])}}
globalThis.PADQOL={rumble,nearest,Q};
})();
