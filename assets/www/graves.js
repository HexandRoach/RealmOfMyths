// graves.js: tombstones where players died, with their name and when they died.
(function(){
'use strict';
const online=()=>typeof NET!=='undefined'&&NET.st==='on'&&NET.ws&&NET.ws.readyState===1;
const send=o=>{if(online())NET.ws.send(JSON.stringify(o))};
const G={srv:[],area:'',asked:'',sock:null},LIFE=36*36e5;
function hash(){if(typeof R==='undefined'||!R||!R.bio)return'x';let h=0;for(let i=0;i<R.bio.length;i+=997)h=(h*31+R.bio[i])|0;return(h>>>0).toString(36)}
const area=()=>'realm:'+hash()+'.'+(globalThis.RINST||1);
const local=()=>{const a=area();return(save.graves||[]).filter(g=>g.a===a&&Date.now()-g.t<LIFE)};
function record(){if(!P||!P.c||(mode!=='realm'&&mode!=='dungeon'))return;const pos=mode==='dungeon'?RET:P,g={x:Math.round(pos.x),y:Math.round(pos.y),h:P.c.id,L:P.L,t:Date.now()};
 if(online())send({t:'grave',a:area(),x:g.x,y:g.y,h:g.h,L:g.L});
 else{g.a=area();g.n=(save.net&&save.net.name)||'Hero';save.graves=(save.graves||[]).concat([g]).filter(q=>Date.now()-q.t<LIFE).slice(-20);store()}}
const die0=die;die=function(){try{record()}catch(e){}return die0.apply(this,arguments)};
function attach(){const w=NET.ws;if(G.sock===w)return;G.sock=w;G.asked='';G.srv=[];if(!w)return;
 w.addEventListener('message',ev=>{if(NET.ws!==w)return;let m;try{m=JSON.parse(ev.data)}catch(e){return}
  if(m.t==='graves'&&Array.isArray(m.l)){G.area=m.a;G.srv=m.l}
  else if(m.t==='grave'&&m.g){if(!G.srv.some(g=>g.i===m.g.i))G.srv.push(m.g)}})}
const u0=upd;upd=function(dt){u0(dt);if(typeof NET==='undefined')return;if(NET.ws!==G.sock)attach();
 if(mode==='realm'&&online()&&NET.me){const k=hash()+':'+NET.me.id;if(G.asked!==k){G.asked=k;send({t:'graves',a:area()})}}};
const when=t=>new Date(t).toLocaleString([],{month:'short',day:'numeric',hour:'numeric',minute:'2-digit'});
const ago=t=>{const m=Math.max(0,Math.round((Date.now()-t)/6e4));return m<1?'just now':m<60?m+' min ago':Math.floor(m/60)+' h '+(m%60)+' min ago'};
function stone(g){const x=Math.round(g.x),y=Math.round(g.y);ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse(x,y+3,7,2.5,0,0,7);ctx.fill();
 ctx.fillStyle='#4a4f5c';ctx.fillRect(x-5,y-9,10,12);ctx.fillRect(x-4,y-11,8,2);ctx.fillRect(x-3,y-12,6,1);
 ctx.fillStyle='#8d93a3';ctx.fillRect(x-4,y-10,8,12);ctx.fillRect(x-3,y-11,6,1);
 ctx.fillStyle='#4a4f5c';ctx.fillRect(x-1,y-8,2,6);ctx.fillRect(x-3,y-6,6,2);
 ctx.font='bold 6px monospace';ctx.textAlign='center';ctx.lineWidth=2;ctx.strokeStyle='#090610';ctx.fillStyle='#ddd';ctx.strokeText(g.n,x,y+10);ctx.fillText(g.n,x,y+10)}
function card(g){const x=Math.round(g.x),y=Math.round(g.y)-18,hn=typeof CN==='function'?CN(g.h):g.h,L=[g.n,'Lv '+g.L+' '+hn,'Died '+when(g.t),ago(g.t)],w=110,h=L.length*9+6;
 ctx.fillStyle='rgba(14,10,24,.92)';ctx.fillRect(x-w/2,y-h,w,h);ctx.strokeStyle='#8d93a3';ctx.lineWidth=1;ctx.strokeRect(x-w/2+.5,y-h+.5,w-1,h-1);
 ctx.font='bold 7px monospace';ctx.textAlign='center';L.forEach((s,i)=>{ctx.fillStyle=i===0?'#fd3':i===3?'#999':'#ddd';ctx.fillText(s,x,y-h+9+i*9)})}
const dw0=drawWeapon;drawWeapon=function(){dw0.apply(this,arguments);if(!P||scene!=='play'||mode!=='realm')return;
 const a=area(),list=(online()&&G.area===a?G.srv:[]).concat(local()).filter(g=>Date.now()-g.t<LIFE);if(!list.length)return;
 ctx.save();let near=null,nd=60;for(const g of list){if(Math.abs(g.x-P.x)>W/Z/2+20||Math.abs(g.y-P.y)>H/Z/2+30)continue;stone(g);const d=Math.hypot(g.x-P.x,g.y-P.y);if(d<nd){nd=d;near=g}}
 if(near)card(near);ctx.restore()};
globalThis.GRAVES={G,record,area};
})();
