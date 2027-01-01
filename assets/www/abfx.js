// abfx.js (1.0.60): every ability gets its own visual, and the look changes with your equipment (element from weapon traits, ability item, or its tier).
(function(){'use strict';
if(typeof ability!=='function'||typeof drawWeapon!=='function'||typeof upd!=='function')return;
const TL=16;
const EL={flame:['#ff7a30','#ffd23a'],frost:['#8fe8ff','#ffffff'],storm:['#fff27a','#8ef'],void:['#b050ff','#3a1a5a'],holy:['#ffe08a','#ffffff'],nature:['#6fe07a','#c8ff9a'],blood:['#ff4a6a','#7a1020'],arcane:['#7ab8ff','#d8e8ff'],cosmic:['#ffffff','#ffe98a']};
const TCOL=['#39f0ff','#ff5ad8','#7dff6a','#ff4040','#ffe98a'];
const FAMEL={potent:'holy',frugal:'arcane',lingering:'frost',surge:'storm',efficient:'arcane',enduring:'frost',balanced:'nature'},PERKEL={cheap:'arcane',lasting:'frost',gift:'nature'};
const BYTIER=['nature','nature','frost','frost','storm','flame','void','holy'];
function style(){const a=P.eq.ability,w=P.eq.weapon;let el=null;
 if(a&&a.set&&globalThis.SETS2&&SETS2.elOf)el=SETS2.elOf(a.set);
 if(!el&&w&&w.tr){if(w.tr.ember||w.tr.blast)el='flame';else if(w.tr.storm)el='storm';else if(w.tr.stun)el='holy';else if(w.tr.pierce)el='arcane'}
 if(!el&&a&&a.fam&&FAMEL[a.fam])el=FAMEL[a.fam];
 if(!el&&a&&a.perk&&PERKEL[a.perk])el=PERKEL[a.perk];
 const t=a?Math.max(1,a.tier|0):1;
 if(!el)el=t>=9?'cosmic':BYTIER[Math.min(7,t-1)];
 const c=EL[el].slice();if(t>=9){c[0]=TCOL[Math.min(13,t)-9]}
 return{el,c0:c[0],c1:c[1],t,big:1+Math.min(12,t)*.03}}
const FXL=[];
const rnd=i=>{const s=Math.sin(i*12.9898+78.233)*43758.5453;return s-Math.floor(s)};
function glyph(g,x,y,s,st,a,i){g.globalAlpha=Math.max(0,Math.min(1,a));x=Math.round(x);y=Math.round(y);
 switch(st.el){
  case'flame':g.fillStyle=st.c0;g.fillRect(x,y,s,s+1);g.fillStyle=st.c1;g.fillRect(x,y+1,Math.max(1,s-1),1);break;
  case'frost':g.fillStyle=st.c0;g.beginPath();g.moveTo(x,y-s-1);g.lineTo(x+s,y);g.lineTo(x,y+s+1);g.lineTo(x-s,y);g.closePath();g.fill();g.fillStyle='#fff';g.fillRect(x,y,1,1);break;
  case'storm':g.strokeStyle=st.c0;g.lineWidth=1.5;g.beginPath();g.moveTo(x-s,y-s);g.lineTo(x,y-1);g.lineTo(x-1,y+1);g.lineTo(x+s,y+s+1);g.stroke();break;
  case'void':g.fillStyle=st.c1;g.fillRect(x-1,y-1,s+2,s+2);g.fillStyle=st.c0;g.fillRect(x,y,s,s);break;
  case'holy':g.fillStyle=st.c0;g.fillRect(x-s,y,s*2+1,1);g.fillRect(x,y-s,1,s*2+1);g.fillStyle=st.c1;g.fillRect(x,y,1,1);break;
  case'nature':g.fillStyle=st.c0;g.fillRect(x,y,s+1,s);g.fillStyle=st.c1;g.fillRect(x,y,1,1);break;
  case'blood':g.fillStyle=st.c0;g.fillRect(x,y,s,s+2);g.fillStyle=st.c1;g.fillRect(x,y+s+1,s,1);break;
  case'arcane':g.strokeStyle=st.c0;g.lineWidth=1;g.beginPath();g.arc(x,y,s+1,0,7);g.stroke();g.fillStyle=st.c1;g.fillRect(x,y,1,1);break;
  default:g.fillStyle=st.c0;g.fillRect(x-s,y,s*2+1,1);g.fillRect(x,y-s,1,s*2+1);g.fillStyle='#fff';g.fillRect(x,y,1,1)}
 g.globalAlpha=1}
function ringAt(g,x,y,r,st,a,dash){g.globalAlpha=Math.max(0,Math.min(1,a));g.strokeStyle=st.c0;g.lineWidth=2;if(dash)g.setLineDash([4,3]);g.beginPath();g.arc(x,y,r,0,7);g.stroke();g.setLineDash([]);g.lineWidth=1;g.strokeStyle=st.c1;g.globalAlpha*=.6;g.beginPath();g.arc(x,y,r*.82,0,7);g.stroke();g.globalAlpha=1}
// per-ability shapes; p = progress 0..1
const SH={
 cloak:(g,f,p,st)=>{for(let i=0;i<14;i++){const a=i/14*6.28+p*5,r=6+p*16+rnd(i)*4;glyph(g,f.x+Math.cos(a)*r,f.y-2+Math.sin(a)*r*.6-p*10,1+(i%2),st,1-p,i)}ringAt(g,f.x,f.y-2,10+p*12,st,(1-p)*.6,true)},
 quiver:(g,f,p,st)=>{const x=f.x+(f.x2-f.x)*Math.min(1,p*2.2),y=f.y+(f.y2-f.y)*Math.min(1,p*2.2);g.globalAlpha=1-p;g.strokeStyle=st.c0;g.lineWidth=2.5;g.beginPath();g.moveTo(f.x,f.y);g.lineTo(x,y);g.stroke();g.strokeStyle='#fff';g.lineWidth=1;g.beginPath();g.moveTo(f.x,f.y);g.lineTo(x,y);g.stroke();g.globalAlpha=1;for(let i=0;i<8;i++){const q=i/8*Math.min(1,p*2.2);glyph(g,f.x+(f.x2-f.x)*q,f.y+(f.y2-f.y)*q+(rnd(i)-.5)*6,1,st,1-p,i)}if(p>.4)ringAt(g,f.x2,f.y2,(p-.4)*50,st,1-p)},
 bloodlust:(g,f,p,st)=>{for(let i=0;i<16;i++){const a=i/16*6.28,r=8+rnd(i)*8;glyph(g,f.x+Math.cos(a)*r,f.y+6-((p*40+i*7)%30),1+(i%2),st,1-p*.7,i)}ringAt(g,f.x,f.y,12+Math.sin(p*20)*3+p*16,st,.7*(1-p))},
 stasis:(g,f,p,st)=>{const R=f.r;ringAt(g,f.x,f.y,R*Math.min(1,p*3),st,1-p*.6);for(let i=0;i<10;i++){const a=i/10*6.28;glyph(g,f.x+Math.cos(a)*R*.8,f.y+Math.sin(a)*R*.8,2+(i%2),st,Math.min(1,p*4)*(1-p))}g.globalAlpha=.16*(1-p);g.fillStyle=st.c0;g.beginPath();g.arc(f.x,f.y,R,0,7);g.fill();g.globalAlpha=1},
 spellbomb:(g,f,p,st)=>{if(p<.3){const q=p/.3;glyph(g,f.x+(f.x2-f.x)*q,f.y+(f.y2-f.y)*q-Math.sin(q*3.14)*14,3,st,1,0)}else{const q=(p-.3)/.7;ringAt(g,f.x2,f.y2,q*f.r,st,1-q);for(let i=0;i<20;i++){const a=i/20*6.28;glyph(g,f.x2+Math.cos(a)*q*f.r,f.y2+Math.sin(a)*q*f.r,1,st,1-q,i)}}},
 prism:(g,f,p,st)=>{g.globalAlpha=(1-p)*.8;g.strokeStyle=st.c0;g.lineWidth=5;g.beginPath();g.moveTo(f.x,f.y);g.lineTo(f.x2,f.y2);g.stroke();g.strokeStyle='#fff';g.lineWidth=2;g.beginPath();g.moveTo(f.x,f.y);g.lineTo(f.x2,f.y2);g.stroke();g.globalAlpha=1;ringAt(g,f.x,f.y,p*f.r,st,1-p);glyph(g,f.x,f.y,4,st,1-p);glyph(g,f.x2,f.y2,4,st,1-p)},
 seal:(g,f,p,st)=>{for(let i=0;i<3;i++){const q=(p+i*.2)%1;ringAt(g,f.x,f.y+2,10+q*26,st,(1-q)*.7)}for(let i=0;i<8;i++){const a=i/8*6.28+p*3;glyph(g,f.x+Math.cos(a)*14,f.y-p*22+Math.sin(a)*4,2,st,1-p,i)}},
 tome:(g,f,p,st)=>{for(let i=0;i<12;i++){const a=i/12*6.28+p*6,r=8+p*f.r*.6;glyph(g,f.x+Math.cos(a)*r,f.y-p*18+Math.sin(a)*r*.4,2,st,1-p,i)}ringAt(g,f.x,f.y+3,p*f.r,st,(1-p)*.7)},
 shield:(g,f,p,st)=>{g.globalAlpha=(1-p)*.5;g.fillStyle=st.c0;g.beginPath();for(let i=0;i<6;i++){const a=i*1.047+.5,r=f.r*Math.min(1,p*3+.3);i?g.lineTo(f.x+Math.cos(a)*r,f.y+Math.sin(a)*r):g.moveTo(f.x+Math.cos(a)*r,f.y+Math.sin(a)*r)}g.closePath();g.fill();g.globalAlpha=1;ringAt(g,f.x,f.y,f.r*Math.min(1,p*3+.3),st,1-p)},
 venom:(g,f,p,st)=>{for(let i=0;i<10;i++){const a=i/10*6.28,r=rnd(i)*f.r*.8;const s=3+Math.sin(p*9+i)*1.5;g.globalAlpha=(1-p)*.55;g.fillStyle=st.c0;g.beginPath();g.arc(f.x+Math.cos(a)*r,f.y+Math.sin(a)*r-p*6,s,0,7);g.fill()}g.globalAlpha=1;for(let i=0;i<6;i++)glyph(g,f.x+(rnd(i+9)-.5)*f.r,f.y-p*20-rnd(i)*6,1,st,1-p,i)},
 trap2:(g,f,p,st)=>{const R=f.r*Math.min(1,p*1.4);ringAt(g,f.x,f.y,Math.max(4,R),st,.8*(1-p*.3),true);for(let i=0;i<6;i++){const a=i/6*6.28+p*8;glyph(g,f.x+Math.cos(a)*R*.6,f.y+Math.sin(a)*R*.6,2,st,1)}},
 wakizashi:(g,f,p,st)=>{g.globalAlpha=1-p;for(let i=-1;i<=1;i++){g.strokeStyle=i?st.c0:'#fff';g.lineWidth=i?1.5:2;g.beginPath();g.moveTo(f.x+i*3,f.y+i*3-2);g.lineTo(f.x2+i*3,f.y2+i*3-2);g.stroke()}g.globalAlpha=1;ringAt(g,f.x2,f.y2,p*24,st,1-p)},
 ninja:(g,f,p,st)=>{for(let i=-2;i<=2;i++){const a=f.a+i*.16,d=p*f.r;glyph(g,f.x+Math.cos(a)*d,f.y+Math.sin(a)*d,2,st,1-p*.6,i)}ringAt(g,f.x,f.y,p*20,st,1-p)},
 skull2:(g,f,p,st)=>{for(let i=0;i<10;i++){const a=i/10*6.28,r=f.r*(1-p);glyph(g,f.x+Math.cos(a+p*3)*r,f.y+Math.sin(a+p*3)*r,2,st,Math.min(1,p*3)*(1-p*.3),i)}ringAt(g,f.x,f.y,f.r*(1-p),st,.5)},
 lute:(g,f,p,st)=>{for(let i=0;i<7;i++){const q=(p+i*.13)%1;g.globalAlpha=1-q;g.fillStyle=st.c0;const x=f.x+Math.sin(q*6+i)*12,y=f.y-q*30;g.fillRect(Math.round(x),Math.round(y),2,2);g.fillRect(Math.round(x)+1,Math.round(y)-4,1,4)}g.globalAlpha=1;ringAt(g,f.x,f.y,10+p*20,st,(1-p)*.6)},
 scepter:(g,f,p,st)=>{ringAt(g,f.x,f.y,8+p*16,st,1-p);for(let i=0;i<6;i++){const a=f.a+(i-2.5)*.3;glyph(g,f.x+Math.cos(a)*(12+p*40),f.y+Math.sin(a)*(12+p*40),1,st,1-p,i)}},
 dflt:(g,f,p,st)=>{ringAt(g,f.x,f.y,6+p*(f.r||36),st,1-p);for(let i=0;i<12;i++){const a=i/12*6.28+p*2,r=p*(f.r||36);glyph(g,f.x+Math.cos(a)*r,f.y+Math.sin(a)*r,1+(i%2),st,1-p,i)}}};
const MAP={bloodlust:'bloodlust',cloak:'cloak',quiver:'quiver',stasis:'stasis',spellbomb:'spellbomb',prism:'prism',seal:'seal',tome:'tome',shield:'shield',venom:'venom',trap2:'trap2',wakizashi:'wakizashi',ninja:'ninja',skull2:'skull2',lute:'lute',scepter:'scepter'};
function spawn(k,x0,y0,a,ab){const info=(globalThis.ROTMG&&(ROTMG.AI[P.c.id]||ROTMG.INFO[P.c.id]))||{rng:0,rad:3},rng=(info.rng||0)*TL,rad=Math.max(16,(info.rad||3)*TL),st=style(),f={k,st,x:x0,y:y0,a,x2:x0+Math.cos(a)*rng,y2:y0+Math.sin(a)*rng,r:rad*st.big,t:0,dur:k==='trap2'?.9:k==='lute'?1.6:k==='cloak'||k==='bloodlust'?1.3:.8};
 if(k==='prism'||k==='wakizashi'){f.x2=P.x;f.y2=P.y}
 if(['stasis','venom','trap2'].includes(k)){f.x=f.x2;f.y=f.y2}
 if(k==='spellbomb'){f.r=rad}
 if(!rng&&k!=='cloak'&&k!=='quiver'){f.x2=x0;f.y2=y0}
 if(FXL.length<12)FXL.push(f)}
const ab0=ability;
ability=function(){if(!P||mode==='nexus')return ab0.apply(this,arguments);const m0=P.mp,x0=P.x,y0=P.y,a=Math.atan2(P.ay,P.ax),key=P.c.ab&&P.c.ab.k,r=ab0.apply(this,arguments);
 try{if(P.mp<m0-.5&&key)spawn(MAP[key]||'dflt',x0,y0,a)}catch(e){}return r};
const u0=upd;upd=function(dt){u0.apply(this,arguments);for(let i=FXL.length-1;i>=0;i--){FXL[i].t+=dt;if(FXL[i].t>=FXL[i].dur)FXL.splice(i,1)}};
const dw0=drawWeapon;drawWeapon=function(){dw0.apply(this,arguments);if(!P||scene!=='play'||!FXL.length)return;ctx.save();ctx.imageSmoothingEnabled=false;
 for(const f of FXL){if(Math.abs(f.x-P.x)>W/Z/2+80&&Math.abs(f.x2-P.x)>W/Z/2+80)continue;try{(SH[f.k]||SH.dflt)(ctx,f,Math.min(1,f.t/f.dur),f.st)}catch(e){}}
 ctx.restore()};
globalThis.ABFX={style,SH,EL,spawn,FXL,glyph,ringAt};
})();
