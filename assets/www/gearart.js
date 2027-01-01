// gearart.js (1.0.61): hand-built icons for every armor type and every ability item type, in three looks per type (early, mid, late tiers), plus bespoke icons for the mythic unique weapons.
(function(){'use strict';
if(typeof itemIcon!=='function')return;
const MATS=[['#8a7a6a','#b0a090'],['#d8d0b8','#f4eedc'],['#4a4060','#8a7ab0'],['#a8c0d8','#e8f4ff'],['#e8dcc0','#fff4e0'],['#5a3a8a','#b088ff'],['#ffb040','#fff0a0'],['#fffbe8','#ffffff'],['#1f9fb0','#9ff8ff'],['#b0308f','#ffb0ec'],['#3fb038','#c4ffb0'],['#b02020','#ffa0a0'],['#d8b030','#fff6c0']];
const ACC=['#c07a3a','#bba070','#a070ff','#7ac0ff','#ff6a40','#d08aff','#ff7a20','#ffe880','#39f0ff','#ff5ad8','#7dff6a','#ff4040','#ffe98a'];
const hex=h=>{const n=parseInt(h.slice(1),16);return[n>>16,n>>8&255,n&255]};
const shade=(h,f)=>{const c=hex(h).map(v=>Math.max(0,Math.min(255,Math.round(v*f))));return'rgb('+c.join(',')+')'};
function mk(){const g=[];for(let y=0;y<16;y++)g.push(new Array(16).fill('.'));return g}
function tools(g){const P=(x,y,c)=>{x=Math.round(x);y=Math.round(y);if(x>=0&&y>=0&&x<16&&y<16)g[y][x]=c};
 const LN=(x0,y0,x1,y1,c)=>{const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0))||1;for(let i=0;i<=n;i++)P(x0+(x1-x0)*i/n,y0+(y1-y0)*i/n,c)};
 const R=(x,y,w,h,c)=>{for(let j=0;j<h;j++)for(let i=0;i<w;i++)P(x+i,y+j,c)};
 const C=(cx,cy,r,c)=>{for(let y=0;y<16;y++)for(let x=0;x<16;x++)if((x-cx)**2+(y-cy)**2<=r*r)P(x,y,c)};
 return{P,LN,R,C}}
// palette letters: M metal/cloth main, L light, D dark, G trim, J gem/accent, H leather brown, h dark brown, W white, K black, S cord, F feather/flame
const ARM={
leather:(t,b)=>{const{P,LN,R}=t;R(4,4,8,9,'H');R(3,3,3,3,'H');R(10,3,3,3,'H');R(6,3,4,1,'.');R(4,10,8,1,'h');R(7,10,2,1,'G');LN(6,4,6,9,'h');LN(9,4,9,9,'h');R(5,13,6,1,'h');
 P(5,5,'S');P(10,5,'S');P(5,7,'S');P(10,7,'S');
 if(b>=1){R(2,2,4,2,'M');R(10,2,4,2,'M');P(3,2,'L');P(11,2,'L');R(6,2,4,2,'D');P(7,3,'.');P(8,3,'.');P(8,10,'J');R(5,11,6,1,'M')}
 if(b>=2){R(1,1,2,3,'L');R(13,1,2,3,'L');P(0,0,'J');P(15,0,'J');LN(4,13,3,15,'D');LN(11,13,12,15,'D');LN(8,13,8,15,'D');P(7,6,'J');P(8,6,'J');P(7,7,'W')}},
heavy:(t,b)=>{const{P,LN,R,C}=t;R(4,4,8,8,'M');C(4,5,2.5,'M');C(12,5,2.5,'M');R(4,4,8,1,'L');R(7,4,2,8,'L');R(4,11,8,1,'G');R(5,12,2,2,'D');R(9,12,2,2,'D');R(6,3,4,1,'D');LN(5,6,10,6,'D');LN(5,8,10,8,'D');
 if(b>=1){R(2,1,2,3,'G');R(12,1,2,3,'G');P(7,1,'G');P(8,1,'G');P(7,0,'F');P(8,0,'F');P(7,6,'J');P(8,6,'J');C(4,5,1,'G');C(12,5,1,'G')}
 if(b>=2){LN(0,5,3,2,'L');LN(0,4,3,1,'L');LN(15,5,12,2,'L');LN(15,4,12,1,'L');P(7,7,'W');P(8,7,'W');P(7,8,'J');P(8,8,'J');LN(6,13,6,15,'G');LN(9,13,9,15,'G')}},
robe:(t,b)=>{const{P,LN,R,C}=t;C(8,4,3,'M');for(let y=6;y<=14;y++){const h=2+(y-6)*.55;R(Math.round(8-h),y,Math.round(h*2),1,'M')}R(7,3,2,3,'D');P(7,4,'K');P(8,4,'K');R(5,9,6,1,'G');R(4,14,8,1,'G');LN(8,6,8,14,'D');
 if(b>=1){R(2,7,3,5,'M');R(11,7,3,5,'M');R(2,11,3,1,'G');R(11,11,3,1,'G');P(8,9,'J');R(6,6,4,1,'G');R(3,15,10,1,'J')}
 if(b>=2){P(8,0,'J');P(7,1,'W');P(8,1,'J');P(9,1,'W');for(const p of[[5,8],[10,10],[6,12],[11,7],[7,13]])P(p[0],p[1],'W');LN(2,15,0,13,'J');LN(13,15,15,13,'J')}}};
const ABL={
cloak:(t,b)=>{const{P,LN,R,C}=t;for(let y=2;y<=14;y++){const h=2+(y-2)*.45;R(Math.round(8-h),y,Math.round(h*2),1,'M')}C(8,3,1.6,'G');R(7,6,2,8,'D');LN(4,14,12,14,'D');
 if(b===0){P(4,13,'.');P(11,14,'.');P(6,14,'.')}
 if(b>=1){R(3,13,10,1,'G');P(8,3,'J');LN(5,9,5,13,'L')}
 if(b>=2){for(const p of[[5,7],[10,9],[6,11],[11,5],[4,10]])P(p[0],p[1],'W');LN(1,14,3,11,'M');LN(15,14,13,11,'M');P(8,3,'W')}},
quiver:(t,b)=>{const{P,LN,R}=t;R(6,5,4,9,'H');R(6,8,4,1,'h');R(6,13,4,1,'h');for(let i=0;i<(b>=1?4:3);i++){const x=i*(b>=1?1.5:2)+6-(b>=1?0:0);LN(x,1,x,5,'S');P(x,0,'M')}
 if(b>=1){LN(10,5,13,13,'G');LN(5,5,3,12,'G');R(7,9,2,2,'J')}
 if(b>=2){R(5,4,6,1,'G');P(7,6,'W');P(8,6,'W');P(7,12,'J');P(8,12,'J');LN(7,0,6,1,'F');LN(9,0,10,1,'F')}},
shield:(t,b)=>{const{P,LN,R}=t;for(let y=1;y<=14;y++){const h=y<8?5:5-(y-8)*.8;R(Math.round(8-h),y,Math.round(h*2),1,'M')}R(7,2,2,11,'G');R(4,5,8,2,'G');R(4,1,8,1,'L');
 if(b>=1){R(7,7,2,2,'J');LN(3,2,3,7,'L');LN(12,2,12,7,'D')}
 if(b>=2){LN(0,3,3,1,'L');LN(0,5,3,3,'L');LN(15,3,12,1,'L');LN(15,5,12,3,'L');P(7,7,'W');P(8,8,'W');P(7,8,'J');P(8,7,'J')}},
spell:(t,b)=>{const{P,LN,R,C}=t;R(3,3,10,10,'M');R(3,3,10,1,'L');R(4,4,1,8,'D');C(8.5,8.5,2,'J');P(8,8,'W');R(12,6,1,3,'G');
 if(b>=1){R(3,12,10,1,'D');P(5,5,'G');P(11,5,'G');P(5,11,'G');P(11,11,'G')}
 if(b>=2){LN(1,2,3,4,'S');LN(15,2,13,4,'S');LN(1,14,3,12,'S');LN(15,14,13,12,'S');P(8,1,'W');P(8,2,'J');P(8,14,'J');P(8,15,'W')}},
tome:(t,b)=>{const{P,LN,R}=t;R(3,2,10,12,'H');R(12,3,1,10,'W');R(4,3,1,10,'h');R(6,6,5,1,'J');R(7,8,3,3,'J');P(8,9,'W');
 if(b>=1){R(3,2,10,1,'G');R(3,13,10,1,'G');P(3,2,'M');P(12,13,'M');LN(9,13,9,15,'S')}
 if(b>=2){LN(6,3,10,3,'L');P(5,5,'W');P(11,5,'W');P(5,11,'W');P(11,11,'W');P(8,0,'J');P(8,1,'W')}},
totem:(t,b)=>{const{P,LN,R}=t;R(6,1,4,14,'H');R(5,2,6,2,'G');P(7,5,'J');P(9,5,'J');R(7,8,3,1,'K');R(6,11,4,1,'J');R(7,0,2,2,'J');R(5,14,6,1,'h');
 if(b>=1){R(6,4,4,1,'h');R(6,9,4,1,'h');LN(4,6,4,9,'F');LN(11,6,11,9,'F')}
 if(b>=2){LN(2,5,4,7,'F');LN(1,7,4,9,'F');LN(13,5,11,7,'F');LN(14,7,11,9,'F');P(8,2,'W');P(7,0,'W');P(8,0,'W')}}};
const UNI={
'Mjolnir Shard':t=>{const{P,LN,R}=t;LN(3,14,10,7,'H');LN(4,14,11,7,'h');R(8,1,7,5,'M');R(8,1,7,1,'L');R(8,5,7,1,'D');R(9,2,1,3,'D');R(13,2,1,3,'D');P(11,3,'J');LN(0,2,3,5,'J');LN(1,3,4,6,'W');return{tip:[14,1],pom:[3,14]}},
"Zeus's Bolt":t=>{const{P,LN}=t;const z=[[11,0],[8,4],[10,4],[6,9],[8,9],[4,15]];for(let i=0;i<z.length-1;i++){LN(z[i][0],z[i][1],z[i+1][0],z[i+1][1],'J');LN(z[i][0]+1,z[i][1],z[i+1][0]+1,z[i+1][1],'L')}P(11,0,'W');P(12,0,'W');P(4,15,'W');P(5,15,'W');P(13,6,'J');P(3,5,'J');return{tip:[11,0],pom:[4,15]}},
'Phoenix Talon':t=>{const{P,LN}=t;LN(3,14,13,2,'M');LN(4,14,14,2,'L');LN(2,13,12,3,'F');LN(6,14,14,6,'F');LN(8,14,13,9,'F');P(14,2,'W');P(15,1,'W');P(2,14,'J');P(5,10,'J');P(9,6,'J');return{tip:[15,1],pom:[2,14]}},
'Gungnir Echo':t=>{const{P,LN}=t;LN(2,15,13,4,'H');LN(3,15,14,4,'h');LN(12,5,13,1,'L');LN(13,5,15,2,'M');LN(12,5,14,3,'L');P(14,1,'W');P(15,0,'W');LN(10,7,12,9,'G');P(9,8,'J');P(2,15,'J');return{tip:[15,0],pom:[2,15]}},
'Bow of Artemis':t=>{const{P,LN}=t;for(let a=1.4;a<=4.9;a+=.04){const x=12+Math.cos(a)*7,y=8+Math.sin(a)*7.8;P(x,y,'L');P(x+1,y,'M')}LN(11,1,11,14,'S');LN(7,8,15,8,'W');P(15,8,'W');P(14,7,'L');P(14,9,'L');P(5,6,'J');P(5,10,'J');P(4,8,'W');P(10,0,'J');P(10,15,'J');return{tip:[15,8],pom:[4,8]}},
'Excalibur Fragment':t=>{const{P,LN,R}=t;LN(8,0,8,10,'L');LN(9,0,9,10,'M');LN(10,1,10,9,'D');P(8,0,'W');P(9,0,'W');P(7,2,'J');P(11,4,'J');LN(5,10,12,10,'G');R(7,11,3,3,'H');P(8,14,'J');R(5,15,7,1,'K');P(4,15,'W');P(12,15,'W');return{tip:[8,0],pom:[8,14]}},
'Heart of the Sun':t=>{const{P,LN,C}=t;for(let i=0;i<8;i++){const a=i*.785,x=8+Math.cos(a)*7,y=8+Math.sin(a)*7;LN(8+Math.cos(a)*4.5,8+Math.sin(a)*4.5,x,y,i%2?'J':'L')}C(8,8,3.6,'G');C(8,8,2.6,'J');C(8,8,1.4,'W');return{tip:[8,0],pom:[8,15]}},
'Hydra Fang':t=>{const{P,LN}=t;for(const [x0,x1] of[[4,9],[7,12],[10,14]]){LN(x0,14,x1,2,'W');LN(x0+1,14,x1,3,'L');P(x1,1,'W')}LN(3,14,12,14,'H');LN(3,15,12,15,'h');P(5,13,'J');P(8,13,'J');P(11,13,'J');return{tip:[12,1],pom:[3,15]}},
"Medusa's Gaze":t=>{const{P,LN,C}=t;C(8,8,6.2,'D');C(8,8,5,'W');C(8,8,3.2,'J');C(8,8,1.6,'K');P(7,7,'W');for(let i=0;i<8;i++){const a=i*.785;P(8+Math.cos(a)*7.6,8+Math.sin(a)*7.6,i%2?'L':'M')}LN(0,8,3,8,'M');LN(13,8,15,8,'M');return{tip:[8,1],pom:[8,15]}},
'Hoarfrost Edge':t=>{const{P,LN}=t;LN(5,10,13,2,'W');LN(6,10,14,2,'L');LN(6,11,14,3,'M');P(14,1,'W');P(15,0,'W');P(9,4,'J');P(11,7,'J');P(7,6,'J');P(12,1,'J');LN(3,9,7,13,'G');LN(4,12,2,14,'H');P(1,15,'J');P(2,15,'G');P(10,9,'W');P(5,3,'W');return{tip:[15,0],pom:[1,15]}}};
function build(kind,key,k){const src=kind==='armor'?ARM:kind==='ability'?ABL:UNI;let fn=src[key];if(!fn)return null;
 const g=mk(),t=tools(g),band=kind==='uniq'?0:(k>=8?2:k>=4?1:0),meta=fn(t,band);
 if(kind==='uniq'&&meta){if(k>=4)t.P(meta.tip[0]-1,Math.max(0,meta.tip[1]+1),'F')}
 const M=MATS[k],acc=ACC[k],cl=kind==='uniq'?{M:M[0],L:M[1]}:{M:M[0],L:M[1]};
 const base=kind==='armor'&&key==='leather'?'#9a6a38':kind==='armor'&&key==='robe'?'#6a4a9a':null;
 const pal={M:base?shade(base,.75+.06*Math.min(k,7)):M[0],L:base?shade(base,1.25+.02*k):M[1],D:shade(base||M[0],.55),G:k<2?'#8a6a40':k<5?'#d8b040':M[1],J:acc,H:'#7a4a22',h:'#4a2a12',W:'#ffffff',K:'#15101c',S:'#e8dcc0',F:acc};
 if(kind==='armor'&&key==='heavy'){pal.M='#9aa5b5';pal.L='#d8e4f4';pal.D='#6a7585';pal.G=k<5?'#8a6a40':MATS[k][0]}
 if(kind==='ability'){if(key==='cloak'){pal.M=shade('#6a2a4a',.8+.05*Math.min(k,7));pal.D=shade('#6a2a4a',.5);pal.L=shade('#6a2a4a',1.4)}else if(key==='shield'){pal.M=k<3?'#8a8a9a':k<6?'#a8b0c8':'#d8d8e8';pal.L='#e8e8f4';pal.D='#5a5a6a'}else if(key==='spell'){pal.M='#4a2a7a';pal.L='#6a4a9a';pal.D='#2a1a4a'}else if(key==='totem'){pal.G='#9a7a3a'}}
 const c=document.createElement('canvas');c.width=c.height=16;const x=c.getContext('2d');x.imageSmoothingEnabled=false;
 if(k>=7&&k<=12){x.fillStyle='rgba('+hex(acc).join(',')+',.18)';x.beginPath();x.arc(8,8,8,0,7);x.fill()}
 for(let j=0;j<16;j++)for(let i=0;i<16;i++){const ch=g[j][i];if(ch!=='.'){x.fillStyle=pal[ch]||'#fff';x.fillRect(i,j,1,1)}}
 return c}
const cache={},prev=itemIcon;
itemIcon=function(it){if(!it)return prev.apply(this,arguments);
 let kind=null,key=null;
 if(it.slot==='weapon'&&it.uq&&UNI[it.nm]){kind='uniq';key=it.nm}
 else if(it.slot==='armor'&&it.at&&ARM[it.at]){kind='armor';key=it.at}
 else if(it.slot==='ability'&&it.ak&&ABL[it.ak]){kind='ability';key=it.ak}
 if(!kind)return prev.apply(this,arguments);
 const k=Math.max(0,Math.min(12,(it.tier|0)-1)),ck=kind+'|'+key+'|'+(kind==='armor'||kind==='ability'?(k>=8?2:k>=4?1:0)+'|'+k:k);let base=cache[ck];
 if(base===undefined){try{base=build(kind,key,k)}catch(e){base=null}cache[ck]=base}
 if(!base)return prev.apply(this,arguments);
 if(globalThis.ITEMART&&(it.fam||it.tr||it.uq)){try{const sig=(it.fam||'')+'|'+(it.tr?Object.keys(it.tr).join(','):'')+'|'+(it.uq?1:0),k2='GA|'+ck+'|'+sig;return cache[k2]||(cache[k2]=ITEMART.build(it,base,k2))}catch(e){}}
 return base};
globalThis.GEARART={ARM:Object.keys(ARM),ABL:Object.keys(ABL),UNI:Object.keys(UNI),build};
})();
