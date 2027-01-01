// champs.js (1.0.53): Champions are run by the server, so every player in a realm sees, fights and counts the same ones. Each player gets a different champion as their quest target.
(function(){'use strict';
if(typeof COOP==='undefined'||typeof upd!=='function'||typeof genHeroes!=='function'||typeof questTick!=='function'||typeof HERO==='undefined'||typeof bossDeath!=='function')return;
const C=COOP.C;
globalThis.CHAMPDEF={};HERO.forEach((h,i)=>{CHAMPDEF['H:'+i]=Object.assign({hero:1,boss:1,lc:1,t:3,r:12,lv:h.lv,pk:[1,1]},h.b)});
const CH={list:[],cleared:new Set(),sock:null,in:false,t0:0,sent:0};
const active=()=>COOP.online()&&C.srv;
const gh0=genHeroes;genHeroes=function(){if(active()){RM.hn=0;RM.hd=0;CH.list=[];CH.cleared.clear();return}return gh0.apply(this,arguments)};
function clearAround(x,y){const tx=x/TS|0,ty=y/TS|0;for(let dy=-3;dy<=3;dy++)for(let dx=-3;dx<=3;dx++){const X=tx+dx,Y=ty+dy;if(X<1||Y<1||X>=GW-1||Y>=GW-1)continue;const i=Y*GW+X;if(bio[i]>=2&&bio[i]!==5){obs[i]=0;blk[i]=0}}}
function onCh(m){if(mode!=='realm')return;RM.hn=m.n|0;RM.hd=m.d|0;const L=[];
 for(const q of m.l||[]){const h=HERO[q[1]];if(!h)continue;if(!CH.cleared.has(q[0])){CH.cleared.add(q[0]);clearAround(q[2],q[3])}
  L.push({sid:q[0],x:q[2],y:q[3],n:h.b.n,dead:0,hero:1,boss:1,lv:h.lv,proxy:1,hpp:q[4]})}
 CH.list=L}
function attach(){const w=NET.ws;if(CH.sock===w)return;CH.sock=w;if(!w)return;
 w.addEventListener('message',ev=>{if(NET.ws!==w)return;let m;try{m=JSON.parse(ev.data)}catch(e){return}if(m.t==='rch')onCh(m)})}
const qt0=questTick;questTick=function(){
 if(!(mode==='realm'&&active()))return qt0.apply(this,arguments);
 const real=en.filter(e=>e.hero&&!e.dead&&e.net),have=new Set(real.map(e=>e.net)),cand=[];
 for(const e of real)cand.push({o:e,sid:e.net});for(const p of CH.list)if(!have.has(p.sid))cand.push({o:p,sid:p.sid});
 if(!cand.length){P.qt=null;P.qtSid=0;return}
 let pick=cand.find(c=>c.sid===P.qtSid);
 if(!pick){const el=cand.filter(c=>P.L>=c.o.lv[0]),pool=(el.length?el:cand).slice().sort((a,b)=>dist(a.o,P)-dist(b.o,P)),me=(typeof NET!=='undefined'&&NET.me&&(NET.me.id!==undefined?NET.me.id:NET.me))|0;
  pick=pool[Math.abs(me)%Math.min(3,pool.length)]}
 P.qtSid=pick.sid;P.qt=pick.o};
const bd0=bossDeath;bossDeath=function(e){const hd=RM.hd,hn=RM.hn,on=mode==='realm'&&active()&&e&&e.hero;const r=bd0.apply(this,arguments);if(on){RM.hd=hd;RM.hn=hn}return r};
const u0=upd;upd=function(dt){u0(dt);if(typeof NET!=='undefined'&&NET.ws!==CH.sock)attach();
 if(mode==='realm'&&active()&&NET.ws&&NET.ws.readyState===1&&typeof R!=='undefined'&&R.SX!==undefined){const n=performance.now();if(!CH.in){CH.in=true;CH.t0=n;CH.sent=0}
  const due=[2000,6000,14000,30000];if(CH.sent<due.length&&n-CH.t0>due[CH.sent]){CH.sent++;NET.ws.send(JSON.stringify({t:'rpos',sx:Math.round(R.SX),sy:Math.round(R.SY)}))}}
 else CH.in=false};
globalThis.CHAMPS={CH,onCh,active};
})();
