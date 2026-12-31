// itemlook.js: every piece of equipment gets its own look (tier changes the shape and ornaments, not just the colour), plus loot for the new heroes and rigid statues.
(function(){
'use strict';
const MAT=[['#8a7a6a','#b0a090','#5a3a22','#c07a3a'],['#d8d0b8','#f4eedc','#6a5a40','#bba070'],['#2a2438','#7a6a98','#3a2a3a','#a070ff'],['#a8c0d8','#e8f4ff','#4a5a78','#7ac0ff'],['#e8dcc0','#fff4e0','#7a2a2a','#ff6a40'],['#3a1a5a','#a066ff','#1a0a2a','#d08aff'],['#ffb040','#fff0a0','#8a3a10','#ff7a20'],['#fffbe8','#ffffff','#c8a030','#ffe880']];
const cache={};
function mk(){const c=document.createElement('canvas');c.width=c.height=16;const g=c.getContext('2d');g.imageSmoothingEnabled=false;return[c,g]}
const hex=h=>{const n=parseInt(h.slice(1),16);return[n>>16,n>>8&255,n&255]};
const lum=h=>{const c=hex(h);return c[0]*.3+c[1]*.59+c[2]*.11},sat=h=>{const c=hex(h);return Math.max(...c)-Math.min(...c)};
function shade(h,f){const c=hex(h).map(v=>Math.max(0,Math.min(255,Math.round(v*f))));return'rgb('+c.join(',')+')'}
function weapon(it,t){const k=Math.max(0,Math.min(7,it.tier-1)),M=MAT[k],[c,g]=mk(),R=(x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(x,y,w,h)};
 if(k>=7){g.fillStyle='rgba(255,240,170,.35)';g.beginPath();g.arc(8,8,8,0,7);g.fill()}
 else if(k>=5){g.fillStyle='rgba(160,100,255,.22)';g.beginPath();g.arc(8,8,7.5,0,7);g.fill()}
 let loc=[];try{loc=wl(t,M[3])}catch(e){loc=[]}
 const pts=[];for(const q of loc){let col=q[2];const gem=col===M[3];
  if(!gem){if(sat(col)<45&&lum(col)>130)col=((q[0]+q[1])&1)?M[0]:M[1];else if(lum(col)<135)col=M[2];else col=M[3]}
  pts.push([Math.round(2+(q[0]+q[1])*.74),Math.round(13-(q[0]-q[1])*.74),col])}
 for(const p of pts)R(p[0],p[1],1,1,p[2]);
 const xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]),x0=Math.min(...xs,2),y1=Math.max(...ys,13),x1=Math.max(...xs,13),y0=Math.min(...ys,2);
 // pommel by tier
 const px=Math.max(1,x0-1),py=Math.min(14,y1+0);
 if(k==1)R(px,py,1,1,M[2]);else if(k==2){R(px,py,2,1,M[3]);R(px,py-1,1,1,M[3])}else if(k==3){R(px,py,3,1,M[1]);R(px+1,py-1,1,1,M[1]);R(px+1,py+1>15?15:py+1,1,1,M[1])}
 else if(k==4){R(px,py-1,2,2,'#fff4e0');R(px,py-1,1,1,'#222')}else if(k==5){R(px,py-1,2,2,M[1]);R(px,py,1,1,M[3])}else if(k==6){R(px-1<0?0:px-1,py-1,3,3,M[1]);R(px,py,1,1,M[3])}else if(k==7){R(px,py-1,3,3,M[2]);R(px+1,py,1,1,'#fff');R(0,0,1,1,'#fff');R(15,2,1,1,'#fff');R(13,14,1,1,'#fff')}
 // blade effects
 if(k>=4)for(let i=0;i<pts.length;i+=3){const p=pts[i];if(lum(p[2])>120||k>=6){const e=k==4?'#ff7a20':k==5?'#d08aff':k==6?'#ffd23a':'#ffffff';if(p[0]+1<16)R(p[0]+1,p[1]-1,1,1,e)}}
 if(k==2){for(let i=1;i<pts.length;i+=4)R(pts[i][0],pts[i][1],1,1,'#3a2a1a')}
 return c}
function armor(it,t){const k=Math.max(0,Math.min(7,it.tier-1)),M=MAT[k],[c,g]=mk(),R=(x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(x,y,w,h)},C=(x,y,r,col)=>{g.fillStyle=col;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
 const base=t=='leather'?'#9a6a38':t=='heavy'?'#9aa5b5':'#6a4a9a',f=.78+.05*k,b=shade(base,f),d=shade(base,f*.6),l=shade(base,Math.min(1.5,f*1.3));
 if(k>=7){g.fillStyle='rgba(255,240,170,.32)';g.beginPath();g.arc(8,8,8,0,7);g.fill()}
 if(t=='leather'){R(4,3,8,10,b);R(3,3,2,3,b);R(11,3,2,3,b);g.clearRect(7,3,2,1);R(4,10,8,1,d);R(5,12,6,1,d);
  if(k==0){g.clearRect(5,6,1,1);g.clearRect(10,9,1,1);g.clearRect(6,12,1,1)}
  else if(k==1){for(let y=4;y<11;y+=2){R(7,y,1,1,'#f0e8d0');R(8,y+1,1,1,'#f0e8d0')}}
  else if(k==2){for(let y=4;y<12;y+=3)for(let x=5;x<12;x+=3)R(x,y,1,1,M[1])}
  else if(k==3){R(4,2,8,2,'#f4f0e8');R(5,1,6,1,'#e0d8c8')}
  else if(k==4){R(1,3,2,2,M[1]);R(0,2,1,1,M[1]);R(13,3,2,2,M[1]);R(15,2,1,1,M[1]);R(6,4,1,6,d);R(9,4,1,6,d)}
  else if(k==5){for(let y=4;y<12;y++)for(let x=4;x<12;x++)if((x+y)%3==0)R(x,y,1,1,l);R(7,4,2,1,M[3])}
  else if(k==6){C(8,3,3,shade(base,.5));g.clearRect(7,3,2,2);R(7,4,2,1,'#101018');R(4,2,8,1,M[3])}
  else{R(3,2,10,1,M[2]);R(3,13,10,1,M[2]);R(2,4,1,6,M[1]);R(13,4,1,6,M[1]);R(7,6,2,3,'#fff');R(6,7,4,1,M[3])}}
 else if(t=='heavy'){R(4,4,8,8,b);C(4,5,2.5,b);C(12,5,2.5,b);R(4,4,8,1,l);R(7,4,2,8,l);R(4,11,8,1,M[3]);R(5,12,2,2,d);R(9,12,2,2,d);
  if(k==0){g.clearRect(5,7,1,1);R(10,6,2,1,d)}else if(k==1){for(const p of[[5,6],[10,6],[5,9],[10,9]])R(p[0],p[1],1,1,'#e8e8f4')}
  else if(k==2){R(7,1,2,3,M[3]);R(6,3,4,1,M[3])}else if(k==3){R(0,3,3,2,l);R(13,3,3,2,l);R(0,2,1,1,'#fff');R(15,2,1,1,'#fff')}
  else if(k==4){R(3,2,1,3,'#f0e8d0');R(12,2,1,3,'#f0e8d0');R(2,1,1,2,'#f0e8d0');R(13,1,1,2,'#f0e8d0')}
  else if(k==5){for(let x=3;x<14;x+=2){R(x,3,1,1,M[1])}R(2,4,1,1,M[1]);R(13,4,1,1,M[1])}
  else if(k==6){R(7,6,2,4,M[1]);R(6,7,4,1,M[1]);R(7,7,2,1,'#fff')}
  else{g.strokeStyle='#ffe880';g.lineWidth=1;g.beginPath();g.ellipse(8,2.5,4,1.4,0,0,7);g.stroke();R(4,4,8,1,M[2]);R(7,6,2,3,M[3])}}
 else{C(8,4,3,b);for(let y=6;y<=14;y++){const h=2+(y-6)*.55;R(Math.round(8-h),y,Math.round(h*2),1,b)}g.clearRect(7,3,2,2);R(7,4,2,1,'#101018');R(4,14,8,1,M[3]);
  if(k==1)R(5,9,6,1,M[3]);else if(k==2){C(8,3,3.6,d);g.clearRect(7,3,2,2);R(7,4,2,1,'#101018')}
  else if(k==3){for(const p of[[6,8],[9,10],[7,12],[10,7]])R(p[0],p[1],1,1,'#ffe890')}
  else if(k==4){R(4,5,8,2,l);R(3,6,2,3,l);R(11,6,2,3,l)}
  else if(k==5){for(let y=7;y<14;y++){R(6+(y%2),y,1,1,M[3]);R(9-(y%2),y,1,1,M[3])}}
  else if(k==6){R(3,13,10,2,M[2]);R(5,9,6,1,M[1]);R(2,15,12,1,M[3])}
  else{C(8,9,2.2,'#ffe880');R(8,5,1,9,'#fff4c0');R(4,9,9,1,'#fff4c0');R(7,2,2,1,'#fff')}}
 return c}
function ability(it,t){const k=Math.max(0,Math.min(7,it.tier-1)),M=MAT[k],[c,g]=mk(),R=(x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(x,y,w,h)},C=(x,y,r,col)=>{g.fillStyle=col;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
 const tc=M[3];if(k>=7){g.fillStyle='rgba(255,240,170,.32)';g.beginPath();g.arc(8,8,8,0,7);g.fill()}
 if(t=='cloak'){const b=shade('#6a2a4a',.8+.05*k);for(let y=2;y<=14;y++){const h=2+(y-2)*.45;R(Math.round(8-h),y,Math.round(h*2),1,b)}C(8,3,1.5,tc);R(7,6,2,8,shade('#6a2a4a',.55))}
 else if(t=='quiver'){R(6,5,4,9,'#7a4a22');R(6,8,4,1,'#4a2a12');for(let i=0;i<3;i++){R(6+i*2-(i==2?1:0),1,1,5,'#c8b080');R(6+i*2-(i==2?1:0),1,1,2,tc)}}
 else if(t=='shield'){const col=k<3?'#8a8a9a':k<6?'#a8b0c8':'#d8d8e8';for(let y=2;y<=14;y++){const h=y<9?5:5-(y-9)*.9;R(Math.round(8-h),y,Math.round(h*2),1,col)}R(7,3,2,10,tc);R(4,6,8,2,tc);R(4,2,8,1,'#c8c8d8')}
 else if(t=='spell'){R(3,3,10,10,'#4a2a7a');R(3,3,10,1,'#6a4a9a');R(4,4,1,8,'#2a1a4a');C(8.5,8.5,2,tc);R(8,8,1,1,'#fff')}
 else if(t=='tome'){R(3,2,10,12,'#7a3a1a');R(12,3,1,10,'#e8dcc0');R(4,3,1,10,'#4a2210');R(6,6,5,1,tc);R(7,8,3,3,tc);R(8,9,1,1,'#fff')}
 else{R(6,1,4,14,'#7a5a2a');R(5,2,6,2,'#9a7a3a');R(7,5,1,1,tc);R(9,5,1,1,tc);R(7,8,3,1,'#2a1a0a');R(6,11,4,1,tc);R(7,0,2,2,tc)}
 // tier ornaments (different for every tier)
 if(k==1){R(1,1,1,1,tc);R(14,14,1,1,tc)}
 else if(k==2){R(0,7,2,1,tc);R(14,7,2,1,tc)}
 else if(k==3){R(1,1,2,2,tc);R(13,1,2,2,tc);R(1,13,2,2,tc);R(13,13,2,2,tc)}
 else if(k==4){for(let i=0;i<6;i++){R(7,0+(i%2)*0,1,1,'#000');}R(0,2,1,3,tc);R(15,2,1,3,tc);R(0,11,1,3,tc);R(15,11,1,3,tc)}
 else if(k==5){g.strokeStyle=tc;g.lineWidth=1;g.beginPath();g.arc(8,8,7.2,0,7);g.stroke()}
 else if(k==6){for(let a=0;a<8;a++){const x=Math.round(8+Math.cos(a*.785)*7.4),y=Math.round(8+Math.sin(a*.785)*7.4);R(x,y,1,1,'#ffd23a')}}
 else if(k==7){for(let a=0;a<8;a++){const x=Math.round(8+Math.cos(a*.785)*7.4),y=Math.round(8+Math.sin(a*.785)*7.4);R(x,y,1,1,'#fff')}R(7,0,2,1,'#ffe880');R(7,15,2,1,'#ffe880')}
 return c}
const RCOL={vigor:'#e84a4a',focus:'#6a8aff',haste:'#6ff0ff',fury:'#ff9a3a',ward:'#7ab8ff',leech:'#c02a6a',swift:'#ffe066',mender:'#6fe07a',fortune:'#f4d03a',clarity:'#ffffff',purity:'#8fd04a',bulwark:'#9aa5b5'};
const SHP=['diamond','round','square','tri','cross','drop'];
function gem(g,sh,col,cx,cy){g.fillStyle=col;const R=(a,b,w,h)=>g.fillRect(cx+a,cy+b,w,h);
 if(sh=='diamond'){R(-1,-2,2,1);R(-2,-1,4,1);R(-3,0,6,2);R(-2,2,4,1);R(-1,3,2,1)}else if(sh=='round'){R(-2,-1,4,4);R(-3,0,6,2)}else if(sh=='square'){R(-3,-1,6,5)}
 else if(sh=='tri'){R(-1,-2,2,1);R(-2,-1,4,2);R(-3,1,6,2);R(-4,3,8,1)}else if(sh=='cross'){R(-1,-2,2,7);R(-4,0,8,2)}else{R(-1,-2,2,2);R(-2,0,4,2);R(-3,2,6,2)}}
function ring(it){const k=Math.max(0,Math.min(7,it.tier-1)),M=MAT[k],[c,g]=mk(),R=(x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(x,y,w,h)};
 const rt=it.rt||'',idx=Math.abs([...rt].reduce((a,ch)=>a*31+ch.charCodeAt(0),7))%12,col=RCOL[rt]||['#ff7a7a','#7aff9a','#7ab8ff','#ffd24a','#d07aff','#7ae8ff'][idx%6],band=M[1];
 if(k>=7){g.fillStyle='rgba(255,240,170,.32)';g.beginPath();g.arc(8,8,8,0,7);g.fill()}
 g.strokeStyle=band;g.lineWidth=k==0?1:k==2||k==4?2.5:2;g.beginPath();g.arc(8,10,4.6,0,7);g.stroke();
 if(k==1){R(4,10,1,1,M[3]);R(11,10,1,1,M[3])}else if(k==2){g.strokeStyle=M[3];g.lineWidth=1;g.beginPath();g.arc(8,10,4.6,0,7);g.stroke()}
 else if(k==3){g.strokeStyle=M[3];g.lineWidth=1;g.beginPath();g.arc(8,10,6.2,0,7);g.stroke()}
 else if(k==4){for(let a=0;a<7;a++){R(Math.round(8+Math.cos(a*.9)*5.3),Math.round(10+Math.sin(a*.9)*5.3),1,1,'#ff6a40')}}
 else if(k==5){R(3,3,1,3,band);R(12,3,1,3,band);R(5,1,1,2,band);R(10,1,1,2,band)}
 else if(k==6){R(3,14,10,1,M[3]);R(2,13,1,1,M[3]);R(13,13,1,1,M[3])}
 else if(k==7){for(let a=0;a<8;a++)R(Math.round(8+Math.cos(a*.785)*7.2),Math.round(8+Math.sin(a*.785)*7.2),1,1,'#fff')}
 gem(g,SHP[idx%SHP.length],col,8,k>=5?3:4);g.fillStyle='#fff';g.fillRect(7,k>=5?2:3,1,1);
 return c}
const prev=itemIcon;
itemIcon=function(it){if(!it||!it.slot)return prev.apply(this,arguments);
 const t=it.slot=='weapon'?(it.wt||'sword'):it.slot=='armor'?(it.at||'leather'):it.slot=='ability'?(it.ak||'cloak'):(it.rt||'ring'),key=it.slot+'|'+t+'|'+it.tier;
 let base=cache[key];if(!base){try{base=it.slot=='weapon'?weapon(it,t):it.slot=='armor'?armor(it,t):it.slot=='ability'?ability(it,t):ring(it)}catch(e){return prev.apply(this,arguments)}cache[key]=base}
 if(globalThis.ITEMART&&(it.fam||it.tr||it.uq)){try{const sig=(it.fam||'')+'|'+(it.tr?Object.keys(it.tr).join(','):'')+'|'+(it.uq?1:0),k2='L|'+key+'|'+sig;return cache[k2]||(cache[k2]=ITEMART.build(it,base,k2))}catch(e){}}
 return base};
globalThis.ITEMLOOK={weapon,armor,ability,ring};
// loot for the new heroes
if(globalThis.LOOT){const N=LOOT.NOUN;
 N.jingu=['Cloud Rod','Great Jingu','Splitting Staff','Dragon-King Rod','Twin Rods'];N.webcast=['Spindle','Great Loom','Fan Spinner','Long Spinner','Twin Spindles'];
 N.macuahuitl=['Obsidian Club','Great Macuahuitl','Wide Macuahuitl','Sun Club','Twin Clubs'];N.cobra=['Viper Staff','Great Naga Staff','Fan Fang','Long Fang','Twin Fangs'];
 LOOT.UNIQ.push({slot:'weapon',nm:'Cloud-Splitter',tier:8,tr:{pierce:1,quick:1,long:1}},{slot:'weapon',nm:'Anansi Last Thread',tier:7,tr:{shots:2,stun:1}},
  {slot:'weapon',nm:'Heart of the Sun',tier:8,tr:{ember:1,blast:1,quick:1}},{slot:'weapon',nm:'Vasuki Fang',tier:7,tr:{ember:1,pierce:1,shots:1}},
  {slot:'armor',nm:'Jaguar Pelt of Xibalba',tier:8,perk:'swiftstep'},{slot:'armor',nm:'Kente of the Ninth Thread',tier:7,perk:'vital'},
  {slot:'ability',nm:'Golden Cudgel Charm',tier:7,perk:'gift'},{slot:'ring',nm:'Ring of the Serpent Queen',tier:8,rt:'leech'},{slot:'ring',nm:'Obsidian Mirror Band',tier:8,rt:'fury'})}
// statues and other stone props stay perfectly still (no breathing wobble)
const STONE=new Set(['statue','tombstone','tomb2','ruin','obelisk','boulder','rock','chestp','signpost','stump']);
const spr0=spr;spr=function(id){if(typeof id==='string'&&STONE.has(id)){const t=T;T=0;try{return spr0.apply(this,arguments)}finally{T=t}}return spr0.apply(this,arguments)};
})();
