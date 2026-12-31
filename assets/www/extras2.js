// extras2.js v37: prompts follow the last input device; v36: potions (8 health, 8 mana, no health orbs), PC HUD cleanup, vendor button prompt; v35: controller shop navigation, performance guard
(function(){
// controller / keyboard focus stays inside the open shop or inventory panel
const hd2=hud;hud=function(){hd2();if(scene==='play'&&ui&&ui!=='settings'&&pan&&typeof MENUX!=='undefined'&&MENUX.NAV&&MENUX.NAV.on){const k=btns.filter(b=>{const cx=b.x+b.w/2,cy=b.y+b.h/2;return b.w*b.h>=W*H*.3||(cx>=pan.x&&cx<=pan.x+pan.w&&cy>=pan.y&&cy<=pan.y+pan.h)});btns.length=0;for(const b of k)btns.push(b)}};
// cached text measurement (the text helper measures every string it draws)
const mt0=CanvasRenderingContext2D.prototype.measureText,MC=new Map();
CanvasRenderingContext2D.prototype.measureText=function(s){const k=this.font+'|'+s;let r=MC.get(k);if(r)return r;r=mt0.call(this,s);if(MC.size>4000)MC.clear();MC.set(k,r);return r};
// effect budget: hard cap on particles and floating text, and a lighter mode if the frame time stays high
let avg=16.7,last=performance.now(),low=false,hold=0;
const up2=upd;upd=function(dt){const n=performance.now();const d=n-last;last=n;if(d<250)avg=avg*.95+d*.05;
 if(!low&&avg>30){hold+=d;if(hold>2500){low=true;hold=0;try{note('Performance mode on')}catch(e){}}}else if(!low)hold=0;
 else if(low&&avg<19){hold+=d;if(hold>8000){low=false;hold=0}}else hold=0;
 up2(dt);const cap=low?50:140;if(typeof pt!=='undefined'&&pt.length>cap)pt.splice(0,pt.length-cap);if(typeof ft!=='undefined'&&ft.length>(low?12:30))ft.splice(0,ft.length-(low?12:30));
 if(low&&typeof shake!=='undefined'&&shake>.25)shake=.25};
// ---------- potions: no more health orbs. Basic drops give health or mana potions, 8 of each can be carried
let INP='kb';for(const ev_ of['keydown','keyup','mousemove','mousedown','touchstart'])addEventListener(ev_,()=>{INP='kb'},true);
const PMAX=8;let HIDE=false;const isPC=()=>typeof MENUX!=='undefined'&&MENUX.PC;
const PD=[];globalThis.PD=PD;
const mpots=()=>P.mpots||0;
function useMana(){if(!P||scene!=='play'||ui)return;if(mpots()>0&&P.mp<mmp()){P.mpots--;P.mp=Math.min(mmp(),P.mp+Math.max(60,mmp()*.5));ft.push({x:P.x,y:P.y-14,s:'+MP',c:'#6af',l:.8})}}
globalThis.useMana=useMana;
const up3=upd;upd=function(dt){up3(dt);if(!P||scene!=='play')return;
 for(let i=dr.length-1;i>=0;i--)if(dr[i].t==='hp'){const d=dr[i];dr.splice(i,1);if(mode!=='nexus')PD.push({x:d.x,y:d.y,k:Math.random()<.55?'h':'m',l:35,b:Math.random()*6})}
 if(mode==='nexus'||ui){return}
 for(let i=PD.length-1;i>=0;i--){const d=PD[i];d.l-=dt;if(d.l<=0){PD.splice(i,1);continue}
  if(Math.hypot(d.x-P.x,d.y-P.y)<14){if(d.k==='h'){if(P.pots<PMAX){P.pots++;PD.splice(i,1);ft.push({x:P.x,y:P.y-14,s:'+HP potion',c:'#f66',l:.8})}else if(!d.f){d.f=1;note('Health potions full (8)')}}
   else{if(mpots()<PMAX){P.mpots=mpots()+1;PD.splice(i,1);ft.push({x:P.x,y:P.y-14,s:'+MP potion',c:'#6af',l:.8})}else if(!d.f){d.f=1;note('Mana potions full (8)')}}}}};
const cE=clearAll;clearAll=function(){cE();PD.length=0};
function flask(x,y,k,s){ctx.fillStyle='#000';ctx.fillRect(x-3*s,y-5*s,6*s,9*s);ctx.fillStyle=k==='h'?'#e33':'#38f';ctx.fillRect(x-2*s,y-2*s,4*s,5*s);ctx.fillStyle='#ddd';ctx.fillRect(x-1*s,y-5*s,2*s,3*s);ctx.fillStyle='rgba(255,255,255,.6)';ctx.fillRect(x-2*s,y-2*s,1*s,2*s)}
const dr3=draw;draw=function(){HIDE=isPC()&&scene==='play';try{dr3()}finally{HIDE=false}
 if(!P||scene!=='play'||ui)return;ctx.setTransform(Z,0,0,Z,Math.round(W/2-P.x*Z),Math.round(H/2-P.y*Z));
 for(const d of PD){if(d.l<6&&Math.floor(T*8)%2)continue;flask(d.x,d.y-3+Math.sin(T*4+d.b)*1.5,d.k,1)}
 ctx.setTransform(1,0,0,1,0,0)};
// PC: no touch buttons in the bottom right
const arc0=CanvasRenderingContext2D.prototype.arc;
ctx.arc=function(x,y,r,a,b,c){if(HIDE&&r&&((x===W-60&&y===H-60&&r===38)||(x===W-60&&y===H-125&&r===22)))return;return arc0.call(this,x,y,r,a,b,c)};
const tx2=txt;txt=function(s,x,y,sz,col,al){if(HIDE&&x===W-60&&(y===H-56||y===H-121))return;return tx2(s,x,y,sz,col,al)};
const bt2=button;button=function(x,y,w,h,label,fn,col,tc){if(HIDE&&((label==='BAG'&&x===W-150)||/^TALK: /.test(label)))return;if(INP==='pad'&&/^TALK: /.test(label))return;return bt2(x,y,w,h,label,fn,col,tc)};
const bn2=btn;btn=function(x,y,w,h,fn){if(HIDE&&x===W-82&&y===H-147)return;return bn2(x,y,w,h,fn)};
// potion slots next to the toolbar (PC) / mana button (touch), and the button prompt near vendors
function slotPot(x,y,k,n,key){ctx.fillStyle='#000';ctx.fillRect(x-1,y-1,32,32);ctx.fillStyle='#2a2438';ctx.fillRect(x,y,30,30);flask(x+15,y+13,k,2);txt('x'+n,x+15,y+28,9,'#fff','center');
 ctx.fillStyle='#000';ctx.fillRect(x+7,y-17,16,15);ctx.fillStyle='#ffd23a';ctx.fillRect(x+8,y-16,14,13);txt(String(key).toUpperCase(),x+15,y-6,11,'#000','center')}
const hd3=hud;hud=function(){hd3();if(!P||scene!=='play')return;const gp=INP==='pad'&&typeof MENUX!=='undefined'&&MENUX.GP&&MENUX.GP.pad&&save.set.pad;
 if(mode!=='nexus'&&!ui){
  if(isPC()){globalThis.HUDX&&HUDX.begin();const x=W/2-66+4*34+10,y=H-40;slotPot(x,y,'h',P.pots,gp?'X':(save.set.keys&&save.set.keys.potion)||'h');btn(x,y,30,30,usePot);slotPot(x+34,y,'m',mpots(),gp?'LB':'g');btn(x+34,y,30,30,useMana);globalThis.HUDX&&HUDX.end()}
  else{const cx=W-112,cy=H-125;ctx.beginPath();ctx.arc(cx,cy,18,0,7);ctx.fillStyle='rgba(50,110,240,.6)';ctx.fill();txt('MP x'+mpots(),cx,cy+4,9,'#fff','center');btn(cx-18,cy-18,36,36,useMana)}}
 if(mode==='nexus'&&!ui){const n=NP.find(q=>dist(q,P)<36);if(n&&(gp||isPC())){const lab=gp?'A':'E',w=Math.min(W-20,170+n.n.length*7),x=W/2-w/2,y=H-84-(globalThis.HUDX?HUDX.lift():0);ctx.fillStyle='rgba(0,0,0,.75)';ctx.fillRect(x,y,w,26);btn(x,y,w,26,()=>{ui=n.ui});ctx.strokeStyle='#a6f';ctx.strokeRect(x+.5,y+.5,w-1,25);
  ctx.fillStyle=gp?'#2a8a3a':'#ffd23a';ctx.beginPath();ctx.arc(x+16,y+13,10,0,7);ctx.fill();txt(lab,x+16,y+17,12,gp?'#fff':'#000','center');txt('Talk to '+n.n,x+34,y+17,12,'#fff')}}};
addEventListener('keydown',ev=>{if(scene==='play'&&!ui&&(ev.key==='g'||ev.key==='G')&&document.activeElement===document.body)useMana()});
let gl=false;(function gp2(){requestAnimationFrame(gp2);const L=(navigator.getGamepads&&navigator.getGamepads())||[];let p=null;for(const q of L)if(q&&q.connected){p=q;break}if(!p||!save.set.pad){gl=false;return}if(p.buttons.some(q=>q.pressed)||p.axes.some(v=>Math.abs(v)>.5))INP='pad';const a=!!(p.buttons[4]&&p.buttons[4].pressed);if(a&&!gl)useMana();gl=a})();
globalThis.INPM={get v(){return INP}};globalThis.PERF={get avg(){return avg},get low(){return low}};
})();
