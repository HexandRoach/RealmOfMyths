// nexus5.js (1.0.80): graphics polish for the Nexus. Worn and mossy cobbles, gold inlay spokes on the paved avenues, soft shadows where the floor meets the wall, sparkling gold rings, a deeper rippling fountain with sparkles and mist, a rune circle and light beam at the portal, and drifting petals over the gardens. Drawing only, nothing about how the game plays changes. If a part fails it quietly stops drawing.
(function(){'use strict';
if(typeof drawTile!=='function'||typeof NX==='undefined'||typeof ctx==='undefined'||typeof hash2!=='function'||typeof nexusFx!=='function')return;
const dt0=drawTile;let bad=0;
function polish(tx,ty,i){const b=bio[i],x=tx*TS,y=ty*TS,GWn=GW;
 if(b===7||b===13){
  const h=hash2(tx,ty,31),h2=hash2(tx,ty,32);
  if(h<.2){ctx.fillStyle='rgba(0,0,0,.09)';ctx.fillRect(x,y,TS,TS)}else if(h>.88){ctx.fillStyle='rgba(255,236,190,.09)';ctx.fillRect(x,y,TS,TS)}
  if(h2<.035){ctx.fillStyle='rgba(70,125,50,.6)';ctx.fillRect(x+1,y+TS-3,3,2);ctx.fillRect(x+3,y+TS-4,2,1);ctx.fillRect(x+TS-5,y+1,2,2)}
  else if(h2>.97){ctx.fillStyle='rgba(0,0,0,.28)';ctx.fillRect(x+4,y+5,1,1);ctx.fillRect(x+5,y+6,1,1);ctx.fillRect(x+6,y+6,1,1);ctx.fillRect(x+7,y+7,1,1)}
  if(tx>0&&bio[i-1]===8){ctx.fillStyle='rgba(0,0,0,.3)';ctx.fillRect(x,y,2,TS);ctx.fillStyle='rgba(0,0,0,.14)';ctx.fillRect(x+2,y,2,TS)}
  if(tx<GWn-1&&bio[i+1]===8){ctx.fillStyle='rgba(0,0,0,.3)';ctx.fillRect(x+TS-2,y,2,TS);ctx.fillStyle='rgba(0,0,0,.14)';ctx.fillRect(x+TS-4,y,2,TS)}
  if(ty>0&&bio[i-GWn]===8){ctx.fillStyle='rgba(0,0,0,.34)';ctx.fillRect(x,y,TS,3);ctx.fillStyle='rgba(0,0,0,.15)';ctx.fillRect(x,y+3,TS,3)}
  if(ty<GWn-1&&bio[i+GWn]===8){ctx.fillStyle='rgba(0,0,0,.22)';ctx.fillRect(x,y+TS-2,TS,2)}
  if(b===13){
   if((tx===47||tx===48)&&ty%3===0){ctx.fillStyle='rgba(232,192,96,.34)';ctx.fillRect(x+(tx===47?10:4),y+3,2,10)}
   if((ty===47||ty===48)&&tx%3===0){ctx.fillStyle='rgba(232,192,96,.34)';ctx.fillRect(x+3,y+(ty===47?10:4),10,2)}
   if(h>.5){ctx.fillStyle='rgba(255,226,150,.32)';ctx.fillRect(x+1,y+1,1,1);ctx.fillRect(x+TS-2,y+TS-2,1,1)}}
 }else if(b===10){
  if(((tx*7+ty*13+(T*4|0))%29)===0){ctx.fillStyle='rgba(255,242,170,.85)';ctx.fillRect(x+6,y+6,2,2);ctx.fillStyle='rgba(255,242,170,.35)';ctx.fillRect(x+5,y+7,4,1);ctx.fillRect(x+7,y+5,1,4)}
 }else if(b===11){
  const d=Math.hypot(tx-47.5,ty-47.5);ctx.fillStyle='rgba(0,30,90,'+(.05+.2*Math.max(0,1-d/3.6)).toFixed(3)+')';ctx.fillRect(x,y,TS,TS);
  const k=(tx*5+ty*3+(T*3|0))%7;if(k===0){ctx.fillStyle='rgba(255,255,255,.3)';ctx.fillRect(x+3,y+5,7,1);ctx.fillRect(x+5,y+6,3,1)}
  else if(k===3){ctx.fillStyle='rgba(190,235,255,.22)';ctx.fillRect(x+6,y+10,6,1)}
 }else if(b===8){
  const h=hash2(tx,ty,33);if(h<.3){ctx.fillStyle='rgba(0,0,0,.14)';ctx.fillRect(x,y,TS,TS)}else if(h>.86){ctx.fillStyle='rgba(255,255,255,.05)';ctx.fillRect(x,y,TS,TS)}
  if(ty<GWn-1&&bio[i+GWn]!==8){ctx.fillStyle='rgba(0,0,0,.4)';ctx.fillRect(x,y+TS-2,TS,2)}
  if(hash2(tx,ty,34)<.05){ctx.fillStyle='rgba(60,110,50,.55)';ctx.fillRect(x+2,y+4,2,6);ctx.fillRect(x+4,y+8,2,4)}
 }else if(b===9){
  ctx.fillStyle='rgba(210,170,255,'+(.1+.08*Math.sin(T*4+tx)).toFixed(3)+')';ctx.fillRect(x,y,TS,TS)}
}
drawTile=function(tx,ty,i,list){dt0.apply(this,arguments);if(bad>20||world!==NX)return;try{polish(tx,ty,i)}catch(e){bad++}};
const GARDENS=[[34.5,38.5],[60.5,38.5],[34.5,56.5],[60.5,56.5]].map(c=>[(c[0]+.5)*16,(c[1]+.5)*16]);
function fx(){
 const sx=x=>W/2+(x-P.x)*Z,sy=y=>H/2+(y-P.y)*Z,vis=(x,y,r)=>{const a=sx(x),b=sy(y);return a>-r&&a<W+r&&b>-r&&b<H+r};
 ctx.save();try{ctx.setTransform(1,0,0,1,0,0);ctx.globalCompositeOperation='lighter';
  // portal: light beam and rune circle
  if(vis(768,530,220)){
   const pulse=.75+.25*Math.sin(T*2.2),bx=sx(768),by=sy(520),bh=150*Z,gr=ctx.createLinearGradient(0,by-bh,0,by);gr.addColorStop(0,'rgba(190,140,255,0)');gr.addColorStop(1,'rgba(190,140,255,'+(.2*pulse).toFixed(3)+')');
   ctx.fillStyle=gr;ctx.fillRect(bx-16*Z,by-bh,32*Z,bh);
   for(let k=0;k<12;k++){const a=T*.7+k*.5236,rx=46*Z,ry=15*Z,px=sx(768)+Math.cos(a)*rx,py=sy(546)+Math.sin(a)*ry,s=Math.max(2,Z*1.4);ctx.fillStyle='rgba(215,170,255,'+(.55+.4*Math.sin(T*3+k)).toFixed(3)+')';ctx.fillRect(px-s/2,py-s/2,s,s)}
   ctx.strokeStyle='rgba(190,140,255,'+(.3*pulse).toFixed(3)+')';ctx.lineWidth=Math.max(1,Z*.6);ctx.beginPath();ctx.ellipse(sx(768),sy(546),46*Z,15*Z,0,0,7);ctx.stroke()}
  // fountain: mist and sparkles
  if(vis(768,768,160)){
   const fx0=sx(768),fy0=sy(768),r=78*Z,mg=ctx.createRadialGradient(fx0,fy0,0,fx0,fy0,r);mg.addColorStop(0,'rgba(170,220,255,'+(.10+.04*Math.sin(T*1.6)).toFixed(3)+')');mg.addColorStop(1,'rgba(170,220,255,0)');ctx.fillStyle=mg;ctx.fillRect(fx0-r,fy0-r,r*2,r*2);
   for(let k=0;k<18;k++){const a=k*2.4+T*.45,rr=8+((k*37)%46),al=Math.sin(T*3+k*1.7);if(al<.5)continue;const px=sx(768+Math.cos(a)*rr),py=sy(768+Math.sin(a)*rr*.85),s=Math.max(2,Z*1.2);ctx.fillStyle='rgba(255,255,255,'+(al*.8).toFixed(3)+')';ctx.fillRect(px-s/2,py-s/2,s,s);ctx.fillRect(px-s*1.5,py-s*.2,s*3,s*.4)}}
  // drifting petals over the gardens
  ctx.globalCompositeOperation='source-over';
  for(let g=0;g<GARDENS.length;g++){const c=GARDENS[g];if(!vis(c[0],c[1],120))continue;
   for(let k=0;k<7;k++){const p=((T*.12+k*.143+g*.31)%1),px=sx(c[0]+Math.sin(p*7+k*2+g)*30+(p-.5)*34),py=sy(c[1]-34+p*72),al=Math.sin(p*3.1416),s=Math.max(2,Z*1.1);
    ctx.fillStyle=(k%3===0?'rgba(255,190,215,':k%3===1?'rgba(255,255,235,':'rgba(255,220,130,')+(al*.85).toFixed(3)+')';ctx.fillRect(px,py,s*1.4,s)}}
 }finally{ctx.restore()}}
const nf0=nexusFx;
nexusFx=function(){nf0.apply(this,arguments);if(bad>20||!P||world!==NX)return;try{fx()}catch(e){bad++}};
globalThis.NEXUS5={bad:()=>bad};
})();
