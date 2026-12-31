// fx2.js v21: RotMG-style projectile art (per weapon type, spinning, outlined), attack animations (swings, muzzle flashes, enemy wind-ups), ambient world particles and tile detail
(function(){
const lite=(c,k)=>{let h=c.length==4?'#'+c[1]+c[1]+c[2]+c[2]+c[3]+c[3]:c;const r=parseInt(h.slice(1,3),16),g=parseInt(h.slice(3,5),16),b=parseInt(h.slice(5,7),16),m=v=>Math.round(v+(255-v)*k);return 'rgb('+m(r)+','+m(g)+','+m(b)+')'};
const rgb=c=>{let h=c.length==4?'#'+c[1]+c[1]+c[2]+c[2]+c[3]+c[3]:c;return[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)]};
const NF=()=>{const ph=(T/240)%1;return ph>.5&&ph<=.6?(ph-.5)*10:ph>.6&&ph<=.9?1:ph>.9?(1-ph)*10:0};
const PJC={};
function pj(style,col,sz){const key=style+'|'+col+'|'+sz;if(PJC[key])return PJC[key];const S0=2*Math.ceil(sz+7)+1,c=document.createElement('canvas');c.width=c.height=S0;const g=c.getContext('2d'),m=(S0-1)/2;
 const R=(x,y,w,h,q)=>{g.fillStyle=q;g.fillRect(Math.round(m+x),Math.round(m+y),w,h)},L='#0a0610',C=col,W=lite(col,.75),M=lite(col,.35);
 switch(style){
 case'orb':{const r=sz/2+1.6;for(let y=-r-1;y<=r+1;y++)for(let x=-r-1;x<=r+1;x++){const d=Math.hypot(x,y);if(d<=r+1)R(x,y,1,1,d>r?L:d>r*.55?C:M)}R(-r/3,-r/3,1,1,'#fff');break}
 case'bolt':{const l=sz*2+5,t=Math.max(2,sz-1);R(-l/2-1,-t/2-1,l+2,t+2,L);R(-l/2,-t/2,l,t,C);R(-l/2+1,-t/2+1,l-2,Math.max(1,t-2),M);R(-l/2+2,-.5,l-3,1,'#fff');break}
 case'arrow':R(-7,-2,12,3,L);R(-6,-1,10,1,'#c8a060');R(5,-3,3,5,L);R(5,-2,2,3,'#e8e8f0');R(7,-1,2,1,'#fff');R(-7,-3,3,2,L);R(-7,1,3,2,L);R(-6,-2,2,1,W);R(-6,1,2,1,W);break;
 case'dagger':R(-4,-2,2,5,L);R(-3,-1,1,3,'#d8a030');R(-2,-2,10,5,L);R(-2,-1,9,3,'#dfe4ee');R(-1,0,8,1,W);R(7,-1,1,1,C);break;
 case'star':{const P1=[[0,0],[1,0],[-1,0],[0,1],[0,-1],[2,0],[-2,0],[0,2],[0,-2],[1,1],[-1,-1],[1,-1],[-1,1]];P1.forEach(p=>R(p[0]-1,p[1]-1,3,3,L));P1.forEach(p=>R(p[0],p[1],1,1,Math.abs(p[0])+Math.abs(p[1])>1?C:'#fff'));break}
 case'slash':{for(let a=-1.15;a<=1.15;a+=.06){const x=Math.cos(a)*6-3,y=Math.sin(a)*7;R(x-1,y-1,3,3,L)}for(let a=-1.15;a<=1.15;a+=.06){const x=Math.cos(a)*6-3,y=Math.sin(a)*7,e=Math.abs(a)>.8;R(x,y,1,1,e?C:W)}break}
 case'axe':R(-6,-1,9,3,L);R(-5,0,8,1,'#8a6a3a');R(1,-4,5,9,L);R(2,-3,3,7,'#aeb4c0');R(4,-3,1,7,W);break;
 case'note':R(-3,0,5,4,L);R(-2,1,3,2,C);R(1,-5,2,9,L);R(1,-4,1,7,W);R(2,-5,4,2,L);R(2,-5,3,1,C);break;
 case'skull':R(-3,-3,7,7,L);R(-2,-2,5,4,'#e8e0cc');R(-1,-1,1,1,L);R(1,-1,1,1,L);R(-1,2,3,2,'#c8c0ac');R(0,0,1,1,C);break;
 case'ring':{for(let a=0;a<6.3;a+=.12){const x=Math.cos(a)*4.5,y=Math.sin(a)*4.5;R(x-1,y-1,3,3,L)}for(let a=0;a<6.3;a+=.12){const x=Math.cos(a)*4.5,y=Math.sin(a)*4.5;R(x,y,1,1,a<3.1?W:C)}break}
 case'flame':{for(let x=-7;x<=4;x++){const h=x<0?(x+7)/7*2.8:2.8*(1-x/5);for(let y=-h-1;y<=h+1;y++){const d=Math.abs(y);R(x,y,1,1,d>h?L:d>h*.5?C:'#ffe080')}}break}
 case'shard':{for(let x=-5;x<=6;x++){const h=2.2*(1-Math.abs(x-.5)/6.2);for(let y=-h-1;y<=h+1;y++){const d=Math.abs(y);R(x,y,1,1,d>h?L:d>h*.4?C:W)}}break}
 case'spear':R(-7,-1,11,3,L);R(-6,0,10,1,'#8a6a3a');R(4,-3,2,7,L);R(5,-2,5,5,L);R(5,-1,5,3,'#eaf2fa');R(6,0,4,1,'#fff');break;
 default:{R(-2,-2,5,5,L);R(-1,-1,3,3,C);R(0,0,1,1,W)}}
 return PJC[key]=c}
const STY={dagger:['dagger',1],kris:['dagger',1],bow:['arrow',0],huntbow:['arrow',0],sword:['slash',0],katana:['slash',0],katana2:['slash',0],axe:['axe',1],star:['star',1],lute:['note',0],skull:['skull',0],staff:['bolt',0],orb:['orb',0],wand:['bolt',0],fan:['flame',0],rattle:['orb',0],hammer:['axe',1],scythe:['slash',0],chakram:['ring',1],pyre:['flame',0],trident:['spear',0],jingu:['spear',0],webcast:['star',1],macuahuitl:['shard',1],cobra:['flame',0]};
function estyle(col){const q=rgb(col||'#fff'),r=q[0],g=q[1],b=q[2];if(r>190&&g<170&&b<120)return'flame';if(b>170&&r<190)return'shard';if(g>170&&r<200&&b<200)return'orb';if(r>200&&g>200&&b>200)return'dagger';return'orb'}
function drawB(b,en_){let st,spin,col=b.col||'#fff',sz=b.sz||3;if(en_){st=estyle(col);spin=st=='dagger'}else{const w=HWT[b.hero||P.c.id],t=b.pet?['bolt',0]:(STY[w]||['orb',0]);st=t[0];spin=t[1]}
 const c=pj(st,col,Math.min(8,sz)),mv_=Math.atan2(b.vy,b.vx),a=spin?T*16+(b.x+b.y)*.12:(b.vx||b.vy?mv_:(b.a||0));ctx.save();ctx.translate(b.x,b.y);ctx.rotate(a);if(!spin&&st=='orb'&&!en_)ctx.scale(1+.12*Math.sin(T*20+b.x),1);ctx.drawImage(c,-c.width/2,-c.height/2);ctx.restore()}
let RP=null,RE=null;
const d22=draw;
draw=function(){RP=pb;RE=eb;const sv=[];for(const e of en)if(e.atkT>0){sv.push([e,e.k]);e.k=(e.k||1)*(1+.2*Math.sin(Math.min(1,e.atkT/.2)*3.1416))}
 pb=[];eb=[];try{d22()}finally{pb=RP;eb=RE;for(const s of sv)s[0].k=s[1]}};
const FXW=[];
const SWG=new Set(['sword','dagger','axe','fan','kris','katana','katana2','hammer','scythe']);
const fr23=fire;fire=function(){const n=pb.length;fr23();if(pb.length>n&&FXW.length<12){const a=Math.atan2(P.ay,P.ax),w=HWT[P.c.id];FXW.push({x:P.x,y:P.y,a,t:.14,m:.14,sw:SWG.has(w),col:P.c.sh.col,big:(w=='scythe'||w=='hammer')?1.5:1})}};
const ak23=atkE;atkE=function(e,d,a){const n=eb.length;ak23(e,d,a);if(eb.length>n&&!e.tt)e.atkT=.2};
const AMB=[];let AT=0;
const up23=upd;upd=function(dt){if(P&&scene=='play'){for(const e of en)if(e.atkT>0)e.atkT-=dt;for(let i=FXW.length-1;i>=0;i--){FXW[i].t-=dt;if(FXW[i].t<=0)FXW.splice(i,1)}
  if(mode=='realm'){const b=bioAt(P.x,P.y);AT-=dt;const want=b==14?60:b==15?35:b==16?30:b==2?14:(b==3||b==4)?10+Math.round(16*NF()):b==6?24:10;
   if(AT<=0&&AMB.length<want){AT=.06;const hw=W/Z/2+16,hh=H/Z/2+16,x=P.x+(Math.random()*2-1)*hw,y=P.y+(Math.random()*2-1)*hh,bb=bioAt(x,y);
    if(bb==14)AMB.push({k:'snow',x,y:P.y-hh,vx:-8+Math.random()*10,vy:14+Math.random()*14,l:7});
    else if(bb==15)AMB.push({k:'ember',x,y:y+hh*.5,vx:Math.random()*10-5,vy:-14-Math.random()*16,l:3+Math.random()*2});
    else if(bb==16)AMB.push({k:'spore',x,y,vx:Math.random()*6-3,vy:-3-Math.random()*4,l:5+Math.random()*3});
    else if(bb==2)AMB.push({k:'dust',x:P.x-hw,y,vx:22+Math.random()*10,vy:Math.random()*4-2,l:(hw*2)/26});
    else if(bb==6)AMB.push({k:'mote',x,y,vx:Math.random()*8-4,vy:-8-Math.random()*8,l:4});
    else if(bb==3||bb==4){const nt=NF();if(Math.random()<nt)AMB.push({k:'fly',x,y,vx:0,vy:0,l:7+Math.random()*4,ph:Math.random()*9});else if(nt<.5)AMB.push({k:'bfly',x,y,vx:Math.random()*10-5,vy:Math.random()*10-5,l:8,ph:Math.random()*9,c:['#ffb84a','#ff7aa8','#7ac0ff','#fff08a'][Math.random()*4|0]})}}}
  for(let i=AMB.length-1;i>=0;i--){const p=AMB[i];p.l-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.k=='fly'||p.k=='bfly'){p.vx+=(Math.random()-.5)*60*dt;p.vy+=(Math.random()-.5)*60*dt;p.vx*=.97;p.vy*=.97}else if(p.k=='snow')p.vx+=Math.sin(T+p.y*.05)*6*dt;
   if(p.k=='bfly'&&NF()>.6)p.l-=dt*4;if(p.k=='fly'&&NF()<.15)p.l-=dt*4;if(p.l<=0||Math.abs(p.x-P.x)>W/Z/2+60||Math.abs(p.y-P.y)>H/Z/2+60||mode!='realm')AMB.splice(i,1)}}
 up23(dt)};
const dw23=drawWeapon;
drawWeapon=function(){dw23();if(RP)for(const b of RP)drawB(b,false);if(RE)for(const b of RE)drawB(b,true);
 for(const f of FXW){const p=1-f.t/f.m;ctx.save();ctx.translate(f.x,f.y);ctx.rotate(f.a);if(f.sw){ctx.globalAlpha=1-p;ctx.lineCap='round';ctx.strokeStyle='#0a0610';ctx.lineWidth=5*f.big*(1-p*.5);ctx.beginPath();ctx.arc(0,0,15*f.big+p*5,-1.05+p*.5,1.05+p*.15);ctx.stroke();ctx.strokeStyle=f.col;ctx.lineWidth=3*f.big*(1-p*.5);ctx.stroke();ctx.strokeStyle='#fff';ctx.lineWidth=1;ctx.stroke()}
  else{ctx.globalAlpha=1-p;const x=11+p*3,s=3*(1-p)+1;ctx.fillStyle='#fff';ctx.fillRect(x-s,-.5,s*2,1);ctx.fillRect(x-.5,-s,1,s*2);ctx.fillStyle=f.col;ctx.fillRect(x-s*.6,-s*.6,s*1.2,s*1.2)}ctx.restore()}
 if(mode=='realm'){ctx.save();for(const p of AMB){const fade=Math.min(1,p.l*2);ctx.globalAlpha=fade;if(p.k=='snow'){ctx.fillStyle='#fff';ctx.fillRect(Math.round(p.x),Math.round(p.y),1.5,1.5)}else if(p.k=='ember'){ctx.fillStyle=Math.sin(T*20+p.x)>0?'#ff9a30':'#ffd060';ctx.fillRect(p.x,p.y,1.5,1.5)}else if(p.k=='spore'){ctx.fillStyle='rgba(150,255,200,.7)';ctx.fillRect(p.x,p.y,2,2)}else if(p.k=='dust'){ctx.fillStyle='rgba(210,190,130,.5)';ctx.fillRect(p.x,p.y,2,1)}else if(p.k=='mote'){ctx.fillStyle='#c898ff';ctx.fillRect(p.x,p.y,1.5,1.5)}
   else if(p.k=='fly'){const g=.5+.5*Math.sin(T*3+p.ph);ctx.globalAlpha=fade*g;ctx.fillStyle='rgba(255,250,150,.35)';ctx.fillRect(p.x-2,p.y-2,5,5);ctx.fillStyle='#ffffb0';ctx.fillRect(p.x,p.y,1.5,1.5)}
   else if(p.k=='bfly'){const w=Math.sin(T*18+p.ph)>0?2:1;ctx.fillStyle=p.c;ctx.fillRect(p.x-w,p.y,w,2);ctx.fillRect(p.x+1,p.y,w,2);ctx.fillStyle='#222';ctx.fillRect(p.x,p.y,1,2)}}ctx.restore()}};
const dt23=drawTile;
drawTile=function(tx,ty,i,list){dt23(tx,ty,i,list);if(world!==R||PATH[i])return;const b=bio[i];if(b!=3&&b!=4&&b!=2&&b!=14&&b!=16)return;const x=tx*TS,y=ty*TS,h=hash2(tx,ty,77);
 if(b==3||b==4){if(h<.4){const sw=Math.sin(T*2+tx*.7+ty*.4)>.2?1:0,ox=(h*97%10|0)+2,oy=(h*53%8|0)+5;ctx.fillStyle=b==3?'#3f8a30':'#245a2a';ctx.fillRect(x+ox+sw,y+oy,1,3);ctx.fillRect(x+ox-1,y+oy+1,1,2);ctx.fillRect(x+ox+2,y+oy+1,1,2)}else if(h>.96){ctx.fillStyle=['#ffd0f0','#fff2a0','#a0d0ff'][(h*100|0)%3];ctx.fillRect(x+4+(h*31%8|0),y+5+(h*17%6|0),2,2);ctx.fillStyle='#fff';ctx.fillRect(x+5+(h*31%8|0),y+6+(h*17%6|0),1,1)}}
 else if(b==2){const w=j=>bio[j]<2;ctx.fillStyle='rgba(255,255,255,'+(.25+.2*Math.sin(T*2+ty))+')';const o=Math.sin(T*2+tx+ty)*1.2+1;if(w(i-1))ctx.fillRect(x+o,y,1,TS);if(w(i+1))ctx.fillRect(x+TS-1-o,y,1,TS);if(w(i-GW))ctx.fillRect(x,y+o,TS,1);if(w(i+GW))ctx.fillRect(x,y+TS-1-o,TS,1)}
 else if(b==14){if(h<.1){ctx.fillStyle='rgba(180,200,230,.5)';ctx.fillRect(x+3+(h*60%8|0),y+9,5,1)}}
 else if(b==16){if(h<.08){ctx.fillStyle='rgba(120,255,200,.25)';ctx.beginPath();ctx.arc(x+8,y+8,3+Math.sin(T*2+tx)*1,0,7);ctx.fill()}}};
})();
