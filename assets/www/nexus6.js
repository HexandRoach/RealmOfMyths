// nexus6.js (1.0.81): real-world seasons in the Nexus. The Nexus follows the calendar where you are: winter with snow and a frozen fountain, spring with blossoms and showers, summer with sun and butterflies, autumn with falling leaves and pumpkins. Seasons change on the equinox and solstice dates (flipped in the southern hemisphere, guessed from your time zone). Drawing and decoration only. If a part fails it quietly stops.
(function(){'use strict';
if(typeof drawTile!=='function'||typeof NX==='undefined'||typeof ctx==='undefined'||typeof hash2!=='function'||typeof nexusFx!=='function'||typeof enterNexus!=='function'||typeof NXD==='undefined'||typeof NXL==='undefined'||typeof drawDeco!=='function')return;
const NAMES={winter:'Winter',spring:'Spring',summer:'Summer',autumn:'Autumn'};
const SOUTH=/^(Australia\/|Pacific\/(Auckland|Fiji|Chatham|Tongatapu|Apia|Noumea)|America\/(Sao_Paulo|Argentina\/|Santiago|Montevideo|Asuncion|La_Paz|Lima)|Africa\/(Johannesburg|Maputo|Harare|Lusaka|Windhoek|Gaborone)|Antarctica\/)/;
const FLIP={winter:'summer',summer:'winter',spring:'autumn',autumn:'spring'};
function south(){try{return SOUTH.test(Intl.DateTimeFormat().resolvedOptions().timeZone||'')}catch(e){return false}}
function seasonFor(d,s){const md=(d.getMonth()+1)*100+d.getDate();const b=(md>=1221||md<320)?'winter':md<621?'spring':md<922?'summer':'autumn';return s?FLIP[b]:b}
function current(){try{const o=typeof save!=='undefined'&&save.season;if(o&&NAMES[o])return o}catch(e){}return seasonFor(new Date(),south())}
let SEAS=current(),chk=0,bad=0,announced=false;
function refresh(){const n=Date.now();if(n-chk<30000)return;chk=n;const s=current();if(s!==SEAS){SEAS=s;placeDecor()}}
// ---------- ground and walls
const LEAF=['#d9531e','#e8a02a','#a8322a','#c87a22'],FLO=['#ffffff','#ff9ac8','#ffe040','#c8a0ff'];
function tilefx(tx,ty,i){const b=bio[i],x=tx*TS,y=ty*TS,G=GW,grass=b===3||b===4,floor=b===7||b===13||b===10,h=hash2(tx,ty,81),h2=hash2(tx,ty,82);
 switch(SEAS){
 case'winter':
  if(grass){ctx.fillStyle='rgba(240,247,255,'+(.6+.22*h).toFixed(2)+')';ctx.fillRect(x,y,TS,TS);if(((tx*11+ty*7+(T*3|0))%37)===0){ctx.fillStyle='rgba(255,255,255,.95)';ctx.fillRect(x+6,y+6,2,2)}}
  else if(floor){ctx.fillStyle='rgba(190,215,255,.09)';ctx.fillRect(x,y,TS,TS);if(h<.3){ctx.fillStyle='rgba(245,250,255,.6)';ctx.fillRect(x+((h*97)%6|0),y+((h*53)%6|0),7+((h*31)%5|0),5+((h*17)%4|0))}
   if(bio[i-G]===8){ctx.fillStyle='rgba(245,250,255,.7)';ctx.fillRect(x,y,TS,4)}if(bio[i-1]===8){ctx.fillStyle='rgba(245,250,255,.6)';ctx.fillRect(x,y,3,TS)}}
  else if(b===11){ctx.fillStyle='rgba(205,235,255,.66)';ctx.fillRect(x,y,TS,TS);if(h2<.45){ctx.fillStyle='rgba(255,255,255,.7)';ctx.fillRect(x+2,y+6,11,1);ctx.fillRect(x+7,y+3,1,9)}}
  else if(b===8&&bio[i-G]!==8){ctx.fillStyle='rgba(250,252,255,.92)';ctx.fillRect(x,y,TS,3);ctx.fillRect(x+((h*13)%8|0),y+3,3,2)}
  break;
 case'autumn':
  if(grass){ctx.fillStyle='rgba(210,120,30,.27)';ctx.fillRect(x,y,TS,TS);if(h2<.24){ctx.fillStyle=LEAF[(h*40|0)%4];ctx.fillRect(x+((h*91)%11|0),y+((h*57)%12|0),3,2)}}
  else if(floor){ctx.fillStyle='rgba(200,110,30,.05)';ctx.fillRect(x,y,TS,TS);if(h<.14){ctx.fillStyle=LEAF[(h2*40|0)%4];const a=(h2*97)%10|0,c=(h2*57)%10|0;ctx.fillRect(x+a,y+c,3,2);ctx.fillRect(x+a+1,y+c+2,1,1)}}
  else if(b===11){if(h<.06){ctx.fillStyle=LEAF[(h2*40|0)%4];ctx.fillRect(x+4,y+6,3,2)}}
  else if(b===8&&h<.1){ctx.fillStyle='rgba(205,95,30,.7)';ctx.fillRect(x+3,y+3,3,8);ctx.fillRect(x+6,y+6,2,5)}
  break;
 case'spring':
  if(grass){ctx.fillStyle='rgba(150,235,130,.12)';ctx.fillRect(x,y,TS,TS);if(h2<.11){ctx.fillStyle=FLO[(h*40|0)%4];const a=(h*91)%11|0,c=(h*57)%11|0;ctx.fillRect(x+a,y+c,2,2);ctx.fillStyle='#4a9a38';ctx.fillRect(x+a,y+c+2,1,2)}}
  else if(floor){ctx.fillStyle='rgba(170,240,170,.04)';ctx.fillRect(x,y,TS,TS);if(h<.05){ctx.fillStyle='rgba(120,170,230,.26)';ctx.fillRect(x+2,y+6,10,4);ctx.fillStyle='rgba(255,255,255,.3)';ctx.fillRect(x+4,y+7,4,1)}}
  else if(b===8&&h<.14){ctx.fillStyle='rgba(70,140,60,.75)';ctx.fillRect(x+3,y+2,3,9);ctx.fillRect(x+6,y+5,2,6);ctx.fillStyle='#ff9ac8';ctx.fillRect(x+4,y+4,1,1);ctx.fillRect(x+7,y+7,1,1)}
  break;
 case'summer':
  if(grass){ctx.fillStyle='rgba(255,225,80,.1)';ctx.fillRect(x,y,TS,TS);if(h2<.09){ctx.fillStyle='rgba(240,220,90,.7)';ctx.fillRect(x+((h*91)%13|0),y+((h*57)%10|0),1,3)}}
  else if(floor){ctx.fillStyle='rgba(255,225,160,.07)';ctx.fillRect(x,y,TS,TS);if(((tx+ty+(T*2|0))%9)===0){ctx.fillStyle='rgba(255,255,255,.06)';ctx.fillRect(x,y+5,TS,2)}}
  else if(b===11){if(((tx*3+ty*5+(T*4|0))%6)===0){ctx.fillStyle='rgba(255,255,255,.3)';ctx.fillRect(x+3,y+7,8,1)}}
  else if(b===8&&h<.11){ctx.fillStyle='rgba(60,130,50,.7)';ctx.fillRect(x+3,y+3,3,8);ctx.fillRect(x+6,y+6,2,5)}
  break}}
const dt0=drawTile;
drawTile=function(tx,ty,i,list){dt0.apply(this,arguments);if(bad>20||world!==NX)return;try{tilefx(tx,ty,i)}catch(e){bad++}};
// ---------- weather and light
const GARD=[[34.5,38.5],[60.5,38.5],[34.5,56.5],[60.5,56.5]].map(c=>[(c[0]+.5)*16,(c[1]+.5)*16]);
function fall(n,cols,spd,drift,sz,shape){const mod=(a,m)=>((a%m)+m)%m;
 for(let i=0;i<n;i++){const k=i%3,px=mod((i*.6180339%1)*W+Math.sin(T*.6+i)*drift*Z-P.x*Z*(.3+k*.15),W),py=mod((i*.7548776%1)*H+T*(spd+(i%6)*spd*.3)*Z-P.y*Z*(.3+k*.15),H),s=Math.max(2,Z*sz*(1+k*.35));
  ctx.fillStyle=cols[i%cols.length];if(shape==='leaf'){const f=Math.sin(T*3+i);ctx.fillRect(px,py,s*(1.6+f*.5),s*(1+f*.3))}else ctx.fillRect(px,py,s,s)}}
function fx(){ctx.save();try{ctx.setTransform(1,0,0,1,0,0);ctx.globalCompositeOperation='source-over';
 const sx=x=>W/2+(x-P.x)*Z,sy=y=>H/2+(y-P.y)*Z;
 if(SEAS==='winter'){ctx.fillStyle='rgba(170,200,255,.07)';ctx.fillRect(0,0,W,H);fall(90,['rgba(255,255,255,.9)','rgba(235,245,255,.8)'],9,14,.5)}
 else if(SEAS==='autumn'){ctx.fillStyle='rgba(255,150,50,.05)';ctx.fillRect(0,0,W,H);fall(44,LEAF,7,30,.55,'leaf')}
 else if(SEAS==='spring'){ctx.fillStyle='rgba(150,255,170,.03)';ctx.fillRect(0,0,W,H);fall(38,['rgba(255,190,215,.9)','rgba(255,255,240,.9)'],6,24,.5);
  const cyc=(Date.now()/1000)%240;if(cyc<45){const a=Math.min(1,cyc/4,(45-cyc)/4);ctx.fillStyle='rgba(50,80,130,'+(.11*a).toFixed(3)+')';ctx.fillRect(0,0,W,H);ctx.strokeStyle='rgba(175,205,255,'+(.5*a).toFixed(3)+')';ctx.lineWidth=1;ctx.beginPath();
   for(let i=0;i<150;i++){const px=((i*.6180339%1)*W+T*30*Z)%W,py=((i*.7548776%1)*H+T*260*Z*(.8+(i%4)*.1))%H;ctx.moveTo(px,py);ctx.lineTo(px-3*Z*.4,py+10*Z*.4)}ctx.stroke()}}
 else{ctx.fillStyle='rgba(255,220,120,.04)';ctx.fillRect(0,0,W,H);ctx.globalCompositeOperation='lighter';const g=ctx.createRadialGradient(W*.88,H*.06,0,W*.88,H*.06,H*.75);g.addColorStop(0,'rgba(255,245,200,.24)');g.addColorStop(1,'rgba(255,245,200,0)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);ctx.globalCompositeOperation='source-over';
  for(let i=0;i<12;i++){const c=GARD[i%4],a=T*.7+i*1.7,bx=sx(c[0]+Math.cos(a)*(26+i%3*8)),by=sy(c[1]+Math.sin(a*1.3)*(16+i%2*8)-8),f=Math.sin(T*14+i)*.5+.5,s=Math.max(2,Z*.9);
   ctx.fillStyle=['#ff9a40','#7ac8ff','#ffe860','#ff8ac8'][i%4];ctx.fillRect(bx-s*(1+f),by,s*(1+f),s);ctx.fillRect(bx+1,by,s*(1+f),s)}}
 }finally{ctx.restore()}}
const nf0=nexusFx;
nexusFx=function(){nf0.apply(this,arguments);if(bad>20||!P||world!==NX)return;try{refresh();fx()}catch(e){bad++}};
// ---------- seasonal decoration
const C2=(x,y,r,c)=>{ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill()};
function sxDraw(o){const x=o.x,y=o.y;ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.ellipse(x,y,7,2.4,0,0,7);ctx.fill();
 switch(o.k){
 case'snowman':C2(x,y-5,5,'#f4f8ff');C2(x,y-12,3.7,'#ffffff');C2(x,y-17.5,2.9,'#ffffff');ctx.fillStyle='#15101c';ctx.fillRect(x-1.5,y-18.5,1,1);ctx.fillRect(x+.6,y-18.5,1,1);ctx.fillRect(x-1,y-12,1,1);ctx.fillRect(x,y-5,1,1);ctx.fillStyle='#ff8a20';ctx.fillRect(x,y-17,3,1);ctx.fillStyle='#d03030';ctx.fillRect(x-3,y-15,6,1.6);ctx.fillRect(x+1.5,y-14,1.6,4);ctx.fillStyle='#2a2a36';ctx.fillRect(x-3,y-21.5,6,1.4);ctx.fillRect(x-2,y-25,4,3.6);break;
 case'pumpkin':ctx.fillStyle='#e86a10';ctx.beginPath();ctx.ellipse(x,y-4,5.4,4.2,0,0,7);ctx.fill();ctx.strokeStyle='#a84408';ctx.lineWidth=.8;for(let i=-1;i<=1;i++){ctx.beginPath();ctx.ellipse(x+i*2.2,y-4,1.6,4.1,0,0,7);ctx.stroke()}ctx.fillStyle='#4a7a2a';ctx.fillRect(x-.8,y-9,1.8,2.4);ctx.fillStyle='#ffd23a';ctx.fillRect(x-2.6,y-5.4,1.6,1.6);ctx.fillRect(x+1,y-5.4,1.6,1.6);ctx.fillRect(x-2,y-2.6,4,1);break;
 case'planter':ctx.fillStyle='#6a4426';ctx.fillRect(x-7,y-5,14,5);ctx.fillStyle='#8a6038';ctx.fillRect(x-7,y-5,14,1.4);ctx.fillStyle='#3a7a2c';ctx.fillRect(x-6,y-8,12,3);for(let i=0;i<6;i++){ctx.fillStyle=['#ff6a8a','#ffe040','#ffffff','#c8a0ff','#ff9ac8','#7ac8ff'][i];ctx.fillRect(x-6+i*2.2,y-10-(i%2)*1.6,2,2)}break;
 case'parasol':ctx.fillStyle='#e8e0d0';ctx.fillRect(x-.6,y-17,1.4,17);for(let i=0;i<6;i++){ctx.fillStyle=i%2?'#ffffff':'#e84a4a';ctx.beginPath();ctx.moveTo(x,y-19);ctx.arc(x,y-17,9,Math.PI+i*Math.PI/6,Math.PI+(i+1)*Math.PI/6);ctx.closePath();ctx.fill()}ctx.fillStyle='#ffd23a';ctx.fillRect(x-.8,y-21,1.6,2);break}}
const dd0=drawDeco;
drawDeco=function(o){if(o&&o.dc==='sx'){if(bad<=20){try{sxDraw(o)}catch(e){bad++}}return}return dd0.apply(this,arguments)};
const KIND={winter:'snowman',autumn:'pumpkin',spring:'planter',summer:'parasol'};
let SPOTS=null;
function spots(){const g=NX.GW,B=NX.bio,K=NX.blk,out=[],stalls=NXD.filter(d=>d.dc==='stall'),C=47.5;
 for(const R of[10.5,14,17.5])for(let k=0;k<16;k++){const a=(k+.5*(R>11))*Math.PI/8+(R>12?.2:0),tx=Math.round(C+Math.cos(a)*R),ty=Math.round(C+Math.sin(a)*R);
  if(tx<27||tx>68||ty<30||ty>66)continue;const i=ty*g+tx,b=B[i];if(b!==7&&b!==13)continue;if(tx>=45&&tx<=50)continue;if(ty>=45&&ty<=50)continue;
  if(K[i]||K[i-1]||K[i+1]||K[i-g])continue;
  let bad=0;for(const s of stalls){const sx=Math.round((s.x-8)/16),sy=Math.round((s.y-16)/16);if(Math.abs(tx-sx)<=4&&ty-sy>=-4&&ty-sy<=2){bad=1;break}}
  if(bad)continue;if(out.some(q=>Math.hypot(q[0]-tx,q[1]-ty)<5))continue;out.push([tx,ty])}
 return out}
function placeDecor(){try{for(let i=NXD.length-1;i>=0;i--)if(NXD[i]._sx)NXD.splice(i,1);for(let i=NXL.length-1;i>=0;i--)if(NXL[i]._sx)NXL.splice(i,1);
 if(!(globalThis.NEXUS4&&NEXUS4.ok()))return;if(!SPOTS)SPOTS=spots();const k=KIND[SEAS];
 SPOTS.slice(0,8).forEach(p=>{NXD.push({dc:'sx',k,x:p[0]*16+8,y:p[1]*16+14,_sx:1});if(SEAS==='autumn')NXL.push({x:p[0]*16+8,y:p[1]*16+8,r:34,c:'255,150,40',_sx:1})})}catch(e){bad++}}
const en0=enterNexus;
enterNexus=function(){en0.apply(this,arguments);try{chk=0;SEAS=current();SPOTS=null;placeDecor();if(!announced&&typeof note==='function'){announced=true;note(NAMES[SEAS]+' has come to the Nexus')}}catch(e){bad++}};
globalThis.NEXUS6={season:()=>SEAS,seasonFor,set:s=>{if(s==='auto'||NAMES[s]){try{save.season=s==='auto'?undefined:s;store()}catch(e){}chk=0;SEAS=current();placeDecor();return SEAS}},bad:()=>bad,spots:()=>SPOTS};
})();
