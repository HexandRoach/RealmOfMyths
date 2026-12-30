// Distinct item art: every style, trait and unique gets its own silhouette instead of a recolor.
(function(){
'use strict';
const cache={};
const RT_COL=['#ff7a7a','#7aff9a','#7ab8ff','#ffd24a','#d07aff','#7ae8ff','#ffa04a','#c8ff7a','#ff7ad0','#a8a8ff','#ffe8a0','#9affd8'];
const SH=['diamond','round','square','tri','cross','drop'];
function mk(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');g.imageSmoothingEnabled=false;return[c,g]}
function glyph(g,k,x,y){const R=(a,b,w,h,c)=>{g.fillStyle=c;g.fillRect(x+a,y+b,w,h)};R(-1,-1,7,7,'rgba(0,0,0,.65)');
 if(k==='shots'){R(0,1,1,1,'#fff');R(2,3,1,1,'#fff');R(4,1,1,1,'#fff');R(2,0,1,1,'#fff');R(0,4,1,1,'#fff');R(4,4,1,1,'#fff')}
 else if(k==='pierce'){R(0,2,5,1,'#fff');R(3,1,1,3,'#fff');R(4,2,1,1,'#ff6')}
 else if(k==='long'){R(0,2,5,1,'#9cf');R(0,1,1,3,'#9cf');R(4,1,1,3,'#9cf')}
 else if(k==='quick'){R(0,0,1,1,'#9f9');R(1,1,1,1,'#9f9');R(2,2,1,1,'#9f9');R(1,3,1,1,'#9f9');R(0,4,1,1,'#9f9');R(3,0,1,1,'#cfc');R(4,1,1,1,'#cfc');R(5,2,1,1,'#cfc');R(4,3,1,1,'#cfc');R(3,4,1,1,'#cfc')}
 else if(k==='ember'){R(2,0,1,1,'#ff6');R(1,1,3,1,'#fa3');R(1,2,3,2,'#f63');R(2,4,1,1,'#c22')}
 else if(k==='storm'){R(3,0,1,1,'#8ef');R(2,1,1,1,'#8ef');R(1,2,3,1,'#fff');R(2,3,1,1,'#8ef');R(1,4,1,1,'#8ef')}
 else if(k==='blast'){R(2,0,1,5,'#fa3');R(0,2,5,1,'#fa3');R(1,1,3,3,'#f63');R(2,2,1,1,'#ff6')}
 else if(k==='stun'){R(2,0,1,1,'#ff6');R(0,2,1,1,'#ff6');R(4,2,1,1,'#ff6');R(2,4,1,1,'#ff6');R(2,2,1,1,'#fff')}}
function shape(g,sh,col){g.fillStyle=col;const R=(a,b,w,h)=>g.fillRect(a,b,w,h);
 if(sh==='diamond'){R(7,3,2,1);R(6,4,4,1);R(5,5,6,2);R(6,7,4,1);R(7,8,2,1)}
 else if(sh==='round'){R(6,4,4,5);R(5,5,6,3)}
 else if(sh==='square'){R(5,4,6,5)}
 else if(sh==='tri'){R(7,3,2,1);R(6,4,4,2);R(5,6,6,2);R(4,8,8,1)}
 else if(sh==='cross'){R(7,3,2,7);R(4,5,8,2)}
 else{R(7,3,2,2);R(6,5,4,2);R(5,7,6,2)}}
function build(it,base,key){const[c,g]=mk(16,16),f=it.fam,st=(it.slot==='weapon'?f:null);
 const put=(sx,sy,rot,ox,oy,a)=>{g.save();g.globalAlpha=a==null?1:a;g.translate(8+ox,8+oy);g.rotate(rot);g.scale(sx,sy);g.drawImage(base,-8,-8);g.restore()};
 if(it.slot==='weapon'){
  if(f==='rapid'){put(.8,1.12,0,0,0)}
  else if(f==='heavy'){put(1.28,1.2,0,0,1)}
  else if(f==='scatter'){put(.72,.72,-.5,-1,1,.95);put(.72,.72,.5,1,1,.95);put(.8,.8,0,0,0)}
  else if(f==='sniper'){put(.7,1.35,0,0,0)}
  else if(f==='barrage'){put(.7,.7,0,-3,0,.9);put(.7,.7,0,3,0,.9);put(.8,.8,0,0,0)}
  else put(1,1,it.uq?-.2:0,0,0);
  if(it.uq){g.globalCompositeOperation='destination-over';g.fillStyle='rgba(255,224,120,.55)';g.beginPath();g.arc(8,8,8,0,7);g.fill();g.globalCompositeOperation='source-over';g.fillStyle='#fff';g.fillRect(1,1,1,1);g.fillRect(14,3,1,1);g.fillRect(12,13,1,1)}
  if(it.tr){const ks=Object.keys(it.tr);if(ks[0])glyph(g,ks[0],10,0);if(ks[1])glyph(g,ks[1],10,8)}}
 else if(it.slot==='armor'){
  if(f==='agile'){put(.82,1,0,0,0);g.fillStyle='#bff';g.fillRect(1,5,2,1);g.fillRect(0,8,3,1);g.fillRect(1,11,2,1);g.fillRect(13,5,2,1);g.fillRect(13,8,3,1);g.fillRect(13,11,2,1)}
  else if(f==='bulwark'){put(1.3,1.05,0,0,0);g.fillStyle='#e8e8f8';g.fillRect(0,3,3,2);g.fillRect(13,3,3,2)}
  else if(f==='vital'){put(1,1,0,0,0);g.fillStyle='#ff4a5a';g.fillRect(6,7,1,2);g.fillRect(9,7,1,2);g.fillRect(5,8,6,2);g.fillRect(6,10,4,1);g.fillRect(7,11,2,1)}
  else if(f==='arcane'){put(1,1,0,0,0);g.fillStyle='#8cf';g.fillRect(7,6,2,5);g.fillRect(5,8,6,1);g.fillStyle='#fff';g.fillRect(7,8,2,1)}
  else put(1,1,it.uq?-.15:0,0,0);
  if(it.uq){g.globalCompositeOperation='destination-over';g.fillStyle='rgba(255,224,120,.55)';g.beginPath();g.arc(8,8,8,0,7);g.fill();g.globalCompositeOperation='source-over'}}
 else if(it.slot==='ability'){
  put(1,1,0,0,0);
  if(f==='potent'){g.fillStyle='#ffe066';g.fillRect(12,1,1,5);g.fillRect(10,3,5,1);g.fillStyle='#fff';g.fillRect(12,3,1,1)}
  else if(f==='frugal'){g.fillStyle='#ffd24a';g.fillRect(11,1,4,4);g.fillStyle='#a07a10';g.fillRect(12,2,2,2);g.fillStyle='#fff3b0';g.fillRect(11,1,1,1)}
  else if(f==='lingering'){g.fillStyle='#bfe8ff';g.fillRect(11,1,4,1);g.fillRect(11,6,4,1);g.fillRect(12,2,2,1);g.fillRect(13,3,1,1);g.fillRect(12,4,2,1);g.fillRect(11,5,4,1)}
  if(it.uq){g.globalCompositeOperation='destination-over';g.fillStyle='rgba(255,224,120,.55)';g.beginPath();g.arc(8,8,8,0,7);g.fill();g.globalCompositeOperation='source-over'}}
 else{ // ring: gem shape and color depend on the ring type
  const rt=it.rt||'',idx=Math.abs([...rt].reduce((a,ch)=>a*31+ch.charCodeAt(0),7))%12;
  g.strokeStyle=it.uq?'#ffe680':'#d8b040';g.lineWidth=2;g.beginPath();g.arc(8,10,4.5,0,7);g.stroke();
  shape(g,SH[idx%SH.length],RT_COL[idx]);g.fillStyle='#fff';g.fillRect(7,4,1,1);
  if(it.uq){g.fillStyle='#fff';g.fillRect(1,1,1,1);g.fillRect(14,2,1,1);g.fillRect(13,14,1,1)}}
 return c}
const icon0=itemIcon;
itemIcon=function(it){if(!it)return icon0.apply(this,arguments);
 const sig=(it.fam||'')+'|'+(it.tr?Object.keys(it.tr).join(','):'')+'|'+(it.uq?1:0)+'|'+(it.slot==='ring'?(it.rt||''):'');
 if(!it.fam&&!it.tr&&!it.uq&&it.slot!=='ring')return icon0.apply(this,arguments);
 const base=icon0.apply(this,arguments),key=it.slot+'|'+(it.wt||it.at||it.ak||'')+'|'+it.tier+'|'+sig;
 return cache[key]||(cache[key]=build(it,base,key))};
globalThis.ITEMART={cache,build};
})();
