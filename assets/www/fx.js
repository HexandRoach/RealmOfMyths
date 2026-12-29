// fx.js v10: Realm-style combat feel + animation: audio, hit sparks, bullet visuals, loot beams, weapons in hand, walk cycles, death ghosts, dash trail
const AU={c:null,t:{}};
function au(){if(AU.c)return AU.c;if(typeof AudioContext=='undefined')return null;try{AU.c=new AudioContext()}catch(e){}return AU.c}
function tone(f0,f1,d,ty,v){const a=AU.c;if(!a)return;const o=a.createOscillator(),g=a.createGain(),t=a.currentTime;o.type=ty;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,f1),t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(a.destination);o.start();o.stop(t+d+.02)}
const SG={shoot:75,hit:45,kill:60,hurt:120,pickup:60,rare:300,level:500,boss:800,portal:400,abil:150};
function sfx(k){const a=au();if(!a)return;const n=performance.now();if(AU.t[k]&&n-AU.t[k]<(SG[k]||50))return;AU.t[k]=n;
 switch(k){case'shoot':tone(720,430,.06,'square',.018);break;case'hit':tone(260,120,.05,'triangle',.05);break;case'kill':tone(340,50,.2,'sawtooth',.05);break;
 case'hurt':tone(170,60,.14,'sawtooth',.07);break;case'pickup':tone(600,1000,.1,'sine',.05);break;case'abil':tone(200,900,.16,'square',.04);break;
 case'rare':tone(520,1040,.12,'sine',.06);setTimeout(()=>tone(780,1560,.16,'sine',.06),90);break;
 case'level':[0,1,2,3].forEach(i=>setTimeout(()=>tone(440*Math.pow(1.26,i),440*Math.pow(1.26,i)*1.02,.14,'triangle',.06),i*80));break;
 case'boss':tone(90,38,.9,'sawtooth',.09);break;case'portal':tone(300,900,.3,'sine',.05);break}}
function wakeAudio(){const a=au();if(a&&a.state=='suspended')a.resume()}
cv.addEventListener('touchstart',wakeAudio,{passive:true});cv.addEventListener('mousedown',wakeAudio);
function burst(x,y,col,n,sp,sz){for(let i=0;i<n;i++){const a=Math.random()*6.283,v=sp*(.3+Math.random());pt.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:.35+Math.random()*.35,c:col,s:sz||2})}}
let hitFl=0;const GH=[],TRL=[];
const fire1=fire;fire=function(){fire1();sfx('shoot')};
const abil1=ability;ability=function(){const m=P.mp;abil1();if(P.mp<m)sfx('abil')};
const hurt4=hurt;
hurt=function(e,d){const was=e.dead;hurt4(e,d);if(was)return;if(e.dead){GH.push({id:e.id,x:e.x,y:e.y,k:e.k,fl:P.x<e.x,t:0});sfx('kill');const c=COL[e.id]||['#fff'];burst(e.x,e.y,c[0],e.boss?36:14,e.boss?150:90,e.boss?3:2);burst(e.x,e.y,'#fff',e.boss?10:4,70,2);fxr.push({x:e.x,y:e.y,r:e.boss?30:12,l:.35});if(e.boss){shake=Math.max(shake,.5);hitFl=.5}}
 else if(d>=1){sfx('hit');burst(e.x,e.y,'#fff',2,60,1.5);burst(e.x,e.y,(COL[e.id]||['#fff'])[0],2,50,2)}};
const hitP1=hitP;hitP=function(d){hitP1(d);sfx('hurt');hitFl=.28;shake=Math.max(shake,.12)};
const gx1=gainXp;gainXp=function(x){const L=P.L;gx1(x);if(P.L>L){sfx('level');fxr.push({x:P.x,y:P.y,r:26,l:.5},{x:P.x,y:P.y,r:14,l:.35});burst(P.x,P.y,'#ffe033',22,110,2)}};
const mb1=mkBag;mkBag=function(x,y,b,n){const r=mb1(x,y,b,n);if(r.col!='brown')sfx('rare');return r};
const nt1=note;note=function(s){nt1(s);if(/AWAKENED|SEALED|AWAITS/.test(s))sfx('boss');else if(/DEFEATED|SLAIN|CONQUERED|FULFILLED|CLEARED/.test(s))sfx('rare')};
const SWAY={tree:.03,pine:.025,bush:.04,palm:.04,flowers:.06,mush:.02,banner:.05};
const WT={goblin:'dagger',skeleton:'bow',minotaur:'axe',medusa:'staff',banshee:'wand',kitsune:'fan',anubis:'sword',shaman:'staff',dryad:'wand',dragonkin:'sword'};
function parts(l){ctx.fillStyle='#000';l.forEach(p=>ctx.fillRect(p[0]-1,p[1]-1,p[2]+2,p[3]+2));l.forEach(p=>{ctx.fillStyle=p[4];ctx.fillRect(p[0],p[1],p[2],p[3])})}
function drawWeapon(){const t=WT[P.c.id]||'sword',a=Math.atan2(P.ay,P.ax),rc=(P.shoot?Math.max(0,P.cd*rateP()):0)*3,gc=P.c.sh.col;
 ctx.save();ctx.translate(P.x+(Math.cos(a)>=0?4:-4),P.y-4+(P.mv&&Math.sin(T*16)>0?-1:0));ctx.rotate(a);ctx.translate(-rc,0);
 if(Math.cos(a)<0){}
 switch(t){
 case'sword':parts([[0,-1,3,2,'#7a5a2a'],[3,-3,2,6,'#d8b040'],[5,-1,10,2,'#e4eef8']]);break;
 case'dagger':parts([[-2,-1,3,2,'#6a4a2a'],[1,-2,1,4,'#caa040'],[2,-1,7,2,'#d8e4f0']]);break;
 case'axe':parts([[0,-1,11,2,'#7a5a2a'],[8,-5,4,10,'#9aa5b5'],[12,-5,2,10,'#e8f0f8']]);break;
 case'staff':parts([[-2,-1,14,2,'#7a5a2a']]);ctx.fillStyle='#000';ctx.beginPath();ctx.arc(13,0,3.4,0,7);ctx.fill();ctx.fillStyle=gc;ctx.beginPath();ctx.arc(13,0,2.4,0,7);ctx.fill();ctx.fillStyle='#fff';ctx.fillRect(12,-1,1,1);break;
 case'wand':parts([[0,-1,8,2,'#d8c8a0']]);ctx.fillStyle='#000';ctx.beginPath();ctx.arc(9.5,0,2.8,0,7);ctx.fill();ctx.fillStyle=gc;ctx.beginPath();ctx.arc(9.5,0,1.9,0,7);ctx.fill();break;
 case'bow':ctx.strokeStyle='#000';ctx.lineWidth=3.2;ctx.beginPath();ctx.arc(2,0,7,-1.25,1.25);ctx.stroke();ctx.strokeStyle='#c08a4a';ctx.lineWidth=1.6;ctx.beginPath();ctx.arc(2,0,7,-1.25,1.25);ctx.stroke();ctx.strokeStyle='#fff';ctx.lineWidth=.7;ctx.beginPath();ctx.moveTo(2+7*Math.cos(-1.25),7*Math.sin(-1.25));ctx.lineTo(2+7*Math.cos(1.25)-rc,7*Math.sin(1.25));ctx.stroke();break;
 case'fan':ctx.fillStyle='#000';ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,10,-.8,.8);ctx.closePath();ctx.fill();ctx.fillStyle='#f5892a';ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,8.8,-.7,.7);ctx.closePath();ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,8.8,-.1,.1);ctx.closePath();ctx.fill();break}
 ctx.restore();
 if(P.shoot&&P.cd>.7/rateP()){ctx.save();ctx.globalCompositeOperation='lighter';ctx.fillStyle=gc;ctx.beginPath();ctx.arc(P.x+Math.cos(a)*15,P.y-4+Math.sin(a)*15,3.5,0,7);ctx.fill();ctx.restore()}}
function bagBeam(d){if(d.t!='bag'||d.col=='brown')return;const c=d.col=='white'?'255,255,255':d.col=='blue'?'80,200,255':'190,100,255',g=ctx.createLinearGradient(0,d.y-70,0,d.y);g.addColorStop(0,'rgba('+c+',0)');g.addColorStop(1,'rgba('+c+','+(.35+.15*Math.sin(T*5))+')');ctx.fillStyle=g;ctx.fillRect(d.x-3,d.y-70,6,70);
 for(let i=0;i<3;i++){const p=(T*.8+i/3)%1;ctx.fillStyle='rgba(255,255,255,'+(1-p)+')';ctx.fillRect(d.x-6+Math.sin(T*3+i*2)*5,d.y-p*40,2,2)}}
draw=function(){btns.length=0;ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle='#0b2a4a';ctx.fillRect(0,0,W,H);
 const sx=(Math.random()-.5)*shake*10,sy=(Math.random()-.5)*shake*10;
 ctx.setTransform(Z,0,0,Z,Math.round(W/2-P.x*Z+sx),Math.round(H/2-P.y*Z+sy));
 const x0=Math.max(0,Math.floor((P.x-W/Z/2)/TS)-1),x1=Math.min(GW-1,Math.ceil((P.x+W/Z/2)/TS)+1),y0=Math.max(0,Math.floor((P.y-H/Z/2)/TS)-1),y1=Math.min(GW-1,Math.ceil((P.y+H/Z/2)/TS)+1),list=[];
 for(let ty=y0;ty<=y1;ty++)for(let tx=x0;tx<=x1;tx++)drawTile(tx,ty,ty*GW+tx,list);
 dr.forEach(d=>{const b=Math.sin(T*6+d.x)>0?-1:0;if(d.t=='hp'){ctx.fillStyle='#000';ctx.fillRect(d.x-4,d.y-4,8,8);ctx.fillStyle='#f33';ctx.fillRect(d.x-3,d.y-3,6,6);ctx.fillStyle='#fff';ctx.fillRect(d.x-1,d.y-2,2,1)}
  else if(d.t=='dport'){drawDPort(d)}else{bagBeam(d);shadow(d.x,d.y,10);spr(d.t=='pot'?'bag_pink':'bag_'+d.col,d.x,d.y,1.2,0,b)}});
 en.forEach(e=>list.push(e));NP.forEach(n=>list.push(n));if(mode=='nexus')NXD.forEach(d=>list.push(d));list.push(P);list.sort((a,b)=>a.y-b.y);
 list.forEach(o=>{if(o.ob){shadow(o.x,o.y+1,12);const sw=SWAY[o.ob];if(sw){ctx.save();ctx.translate(o.x,o.y+4);ctx.rotate(Math.sin(T*1.4+o.x*.1)*sw);ctx.translate(-o.x,-(o.y+4));spr(o.ob,o.x,o.y-3,1);ctx.restore()}else spr(o.ob,o.x,o.y-3,o.ob=='fountain'?2:1)}
  else if(o==P){const bob=P.mv&&Math.sin(T*16)>0?-1:0,fr=P.mv?1+((T*9|0)%2):0,an=Math.atan2(P.ay,P.ax),lr=P.shoot?Math.max(0,P.cd*rateP()):0;shadow(P.x,P.y+3,18);if(P.dash>0)TRL.push({x:P.x,y:P.y,fl:P.face<0,t:0,fr});spr(P.c.id,P.x+Math.cos(an)*lr*.6,P.y-2+Math.sin(an)*lr*.4,1,P.face<0,bob,P.hf>0||P.dash>0,fr);drawWeapon()}
  else if(o.dc)drawDeco(o);
  else if(o.ui){const hy=o.hid?-22:-41;if(!o.hid){shadow(o.x,o.y+3,18);spr(o.id,o.x,o.y-2,1.15,0,Math.sin(T*3+o.x)>0?-1:0)}ctx.font='bold 7px monospace';ctx.textAlign='center';ctx.fillStyle='#000';ctx.fillText(o.n,o.x+.5,o.y+hy+.5);ctx.fillStyle='#fd3';ctx.fillText(o.n,o.x,o.y+hy);if(o.ui=='quest'&&QS.some(q=>save.st[q.s]>=q.g&&!save.qd[q.id])){ctx.font='bold 12px monospace';ctx.fillStyle='#ff0';ctx.fillText('!',o.x,o.y-50+Math.sin(T*5)*2)}}
  else{const e=o,mvd=Math.hypot(e.x-(e.lx===undefined?e.x:e.lx),e.y-(e.ly===undefined?e.y:e.ly))>.08;e.lx=e.x;e.ly=e.y;if(e.born===undefined)e.born=T;const al=Math.min(1,(T-e.born)/.3),bob=mvd?(Math.sin(T*10+e.ph)>0?-1:0):0,w=18*e.k,wu=(e.ag&&e.atk!='none'&&e.cd<.3&&e.cd>0)?1+(.3-e.cd)*.35:1;shadow(e.x,e.y+3,w);ctx.globalAlpha=al;spr(e.id,e.x,e.y-2,e.k*wu,P.x<e.x,bob,e.hf>0||(e.st>0&&Math.sin(T*30)>0)||e.cs==1,mvd?1+((T*8+e.ph|0)%2):0);ctx.globalAlpha=1;
   if(e.cs==1){ctx.font='bold 10px monospace';ctx.textAlign='center';ctx.fillStyle='#f33';ctx.fillText('!',e.x,e.y-w/2-2)}
   if(e.hp<e.mx*.999||e.boss){const by=e.y+w/2+1,bw=e.boss?30:18;ctx.fillStyle='#000';ctx.fillRect(e.x-bw/2-1,by-1,bw+2,4);ctx.fillStyle='#400';ctx.fillRect(e.x-bw/2,by,bw,2);ctx.fillStyle=e.hp<e.mx*.25?'#e33':'#3d3';ctx.fillRect(e.x-bw/2,by,bw*Math.max(0,e.hp/e.mx),2)}
   if(e.boss){ctx.font='bold 8px monospace';ctx.textAlign='center';ctx.fillStyle='#fd3';ctx.fillText(e.n.toUpperCase(),e.x,e.y-w/2-3)}}});
 for(let i=GH.length-1;i>=0;i--){const g=GH[i];g.t+=.016;if(g.t>.3){GH.splice(i,1);continue}ctx.globalAlpha=1-g.t/.3;spr(g.id,g.x,g.y-2-g.t*18,g.k*(1+g.t*.9),g.fl,0,true);ctx.globalAlpha=1}
 for(let i=TRL.length-1;i>=0;i--){const g=TRL[i];g.t+=.016;if(g.t>.25){TRL.splice(i,1);continue}ctx.globalAlpha=.45*(1-g.t/.25);spr(P.c.id,g.x,g.y-2,1,g.fl,0,false,g.fr);ctx.globalAlpha=1}
 pb.forEach(b=>{ctx.save();ctx.translate(b.x,b.y);ctx.rotate(b.a);const L=b.sz*(b.pi?3.2:2.2),Wd=b.sz*(b.pi?.55:.9);
  ctx.globalAlpha=.28;ctx.fillStyle=b.col;ctx.fillRect(-L*2.6,-Wd*.6,L*1.7,Wd*1.2);ctx.globalAlpha=1;
  ctx.fillStyle='#000';ctx.fillRect(-L-1,-Wd-1,L*2+2,Wd*2+2);ctx.fillStyle=b.col;ctx.fillRect(-L,-Wd,L*2,Wd*2);ctx.fillStyle='#fff';ctx.fillRect(-L*.2,-Wd*.45,L*1.1,Wd*.9);ctx.restore()});
 eb.forEach(b=>{const r=b.sz+.5,pu=1+Math.sin(T*14+b.x*.1)*.12;ctx.fillStyle='#000';ctx.beginPath();ctx.arc(b.x,b.y,(r+1.2)*pu,0,7);ctx.fill();ctx.fillStyle=b.col;ctx.beginPath();ctx.arc(b.x,b.y,r*pu,0,7);ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(b.x-.4,b.y-.4,r*.42,0,7);ctx.fill()});
 pt.forEach(p=>{ctx.globalAlpha=Math.min(1,p.l*3);ctx.fillStyle=p.c;const s=p.s||2;ctx.fillRect(p.x-s/2,p.y-s/2,s,s)});ctx.globalAlpha=1;
 fxr.forEach(f=>{ctx.globalAlpha=Math.min(1,f.l*3);ctx.strokeStyle='#fff';ctx.lineWidth=2;ctx.beginPath();ctx.arc(f.x,f.y,f.r*(1.5-f.l),0,7);ctx.stroke();ctx.lineWidth=1});ctx.globalAlpha=1;
 ctx.textAlign='center';ft.forEach(f=>{ctx.font='bold '+(8+Math.max(0,(f.l-.4)*14)|0)+'px monospace';ctx.fillStyle='#000';ctx.fillText(f.s,f.x+.5,f.y+.5);ctx.fillStyle=f.c;ctx.fillText(f.s,f.x,f.y)});
 if(mode=='nexus')nexusFx();ctx.setTransform(1,0,0,1,0,0);
 const lo=1-P.hp/mhp();if(lo>.7){const g=ctx.createRadialGradient(W/2,H/2,Math.min(W,H)*.3,W/2,H/2,Math.max(W,H)*.7);g.addColorStop(0,'rgba(200,0,0,0)');g.addColorStop(1,'rgba(200,0,0,'+(.25+.2*Math.sin(T*6))*Math.min(1,(lo-.7)*3.3)+')');ctx.fillStyle=g;ctx.fillRect(0,0,W,H)}
 if(hitFl>0){ctx.fillStyle='rgba(255,40,40,'+Math.min(.3,hitFl)+')';ctx.fillRect(0,0,W,H);hitFl-=.016}
 hud()};
