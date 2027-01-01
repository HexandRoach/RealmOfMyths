// weaponart.js (1.0.60): every weapon type gets its own hand-built 16x16 icon. The tier changes the metal, the trim and the ornaments.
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
// each design draws into the grid and returns where the tip and the pommel are (for the tier ornaments)
const D={
sword:t=>{const{P,LN,R}=t;LN(5,10,13,2,'L');LN(6,10,14,2,'M');LN(6,11,14,3,'D');P(14,1,'W');P(15,1,'W');LN(3,9,7,13,'G');LN(2,8,3,9,'G');LN(7,13,8,14,'G');LN(4,12,2,14,'H');P(3,13,'h');P(1,15,'J');P(2,15,'G');return{tip:[14,1],pom:[1,15]}},
dagger:t=>{const{P,LN}=t;LN(7,8,12,3,'L');LN(8,8,13,3,'M');P(13,2,'W');LN(5,7,9,11,'G');LN(6,10,4,12,'H');P(3,13,'J');return{tip:[13,2],pom:[3,13]}},
kris:t=>{const{P,LN}=t;const path=[[5,11],[6,10],[6,9],[7,8],[8,8],[8,7],[9,6],[10,6],[10,5],[11,4],[12,4],[12,3],[13,2]];path.forEach((q,i)=>{P(q[0],q[1],i%2?'L':'M');P(q[0]+1,q[1],'D')});P(14,1,'W');LN(3,10,7,14,'G');LN(4,12,2,14,'H');P(1,15,'J');return{tip:[14,1],pom:[1,15]}},
axe:t=>{const{P,LN,R}=t;LN(3,14,11,6,'H');LN(4,14,12,6,'h');const head=[[9,2],[10,2],[11,2],[12,3],[13,4],[13,5],[12,6],[11,7],[10,7],[9,6],[10,5],[10,4],[10,3],[11,3],[11,4],[11,5],[12,4],[12,5]];head.forEach(q=>P(q[0],q[1],'M'));[[9,2],[10,2],[11,2],[12,3],[13,4],[13,5],[12,6]].forEach(q=>P(q[0],q[1],'L'));P(9,6,'D');P(10,7,'D');P(11,7,'D');P(11,6,'G');P(3,13,'G');P(2,15,'J');return{tip:[13,4],pom:[2,15]}},
bow:t=>{const{P,LN}=t;for(let a=1.6;a<=4.7;a+=.04){const x=11+Math.cos(a)*6,y=8+Math.sin(a)*7.4;P(x,y,'H');P(x+1,y,'h')}P(9,0,'G');P(9,15,'G');LN(10,1,10,14,'S');LN(6,6,6,10,'G');P(6,8,'J');LN(8,8,14,8,'D');P(15,8,'W');P(14,7,'L');P(14,9,'L');P(8,8,'L');return{tip:[15,8],pom:[5,8]}},
huntbow:t=>{const{P,LN}=t;for(let a=1.5;a<=4.8;a+=.04){const x=12+Math.cos(a)*7,y=8+Math.sin(a)*7.8;P(x,y,'M');P(x+1,y,'D')}P(10,0,'G');P(10,15,'G');P(9,1,'F');P(9,14,'F');LN(11,1,11,14,'S');LN(5,6,5,10,'J');LN(7,8,15,8,'L');P(15,8,'W');P(14,7,'M');P(14,9,'M');P(7,8,'M');return{tip:[15,8],pom:[4,8]}},
katana:t=>{const{P,LN}=t;[[6,9],[7,8],[8,7],[9,6],[10,5],[11,4],[12,3],[13,2],[14,1]].forEach((q,i)=>{P(q[0],q[1],'L');P(q[0]+(i<6?1:0),q[1]+(i<6?0:1),'D')});P(15,0,'W');LN(4,9,7,12,'G');P(5,10,'G');LN(4,12,2,14,'P');P(3,13,'h');P(2,14,'h');P(1,15,'J');return{tip:[15,0],pom:[1,15]}},
katana2:t=>{const{P,LN}=t;[[6,10],[7,9],[8,8],[9,7],[10,6],[11,5],[11,4],[12,3],[13,2],[13,1],[14,0]].forEach((q,i)=>{P(q[0],q[1],'M');P(q[0]+1,q[1],i>6?'L':'D')});P(15,0,'W');LN(4,10,8,14,'G');P(5,12,'J');LN(4,13,2,15,'P');P(1,15,'F');P(0,14,'F');P(1,14,'F');return{tip:[15,0],pom:[1,15]}},
star:t=>{const{P,LN,C}=t;LN(8,0,8,4,'L');LN(8,12,8,15,'L');LN(0,8,4,8,'L');LN(12,8,15,8,'L');LN(3,3,5,5,'M');LN(11,3,13,5,'M');LN(3,13,5,11,'M');LN(11,13,13,11,'M');C(8,8,3,'M');C(8,8,2,'D');P(8,8,'J');P(7,7,'W');P(8,3,'W');P(8,13,'D');P(3,8,'W');P(13,8,'D');return{tip:[8,0],pom:[8,15]}},
lute:t=>{const{P,LN,C}=t;C(5,11,3.6,'H');C(5,11,2.6,'h');P(5,11,'K');LN(3,9,7,13,'S');LN(4,9,8,13,'S');LN(7,9,13,3,'H');LN(8,9,14,3,'h');P(13,2,'G');P(14,2,'G');P(14,3,'G');P(12,1,'J');P(15,2,'J');LN(3,13,7,9,'S');return{tip:[14,2],pom:[2,14]}},
skull:t=>{const{P,LN,C}=t;LN(2,15,9,8,'H');LN(3,15,10,8,'h');C(11,4,3.3,'W');C(11,4,2.4,'L');P(10,4,'K');P(12,4,'K');P(10,3,'K');P(12,3,'K');P(11,5,'D');LN(10,7,12,7,'L');P(10,7,'D');P(12,7,'D');P(11,6,'K');P(9,6,'G');P(13,6,'G');P(11,1,'J');return{tip:[11,1],pom:[2,15]}},
staff:t=>{const{P,LN,C}=t;LN(2,15,10,7,'H');LN(3,15,11,7,'h');P(9,8,'G');P(10,8,'G');C(12,4,3.3,'G');C(12,4,2.4,'.');C(12,4,1.4,'J');P(11,3,'W');P(13,6,'M');P(9,4,'M');P(15,4,'M');P(12,0,'M');return{tip:[12,0],pom:[2,15]}},
orb:t=>{const{P,LN,C}=t;LN(2,15,10,7,'H');LN(3,15,11,7,'h');P(9,8,'G');P(10,8,'G');P(10,7,'G');C(12,4,3.2,'G');C(12,4,2.5,'M');C(12,4,1.6,'J');P(11,3,'W');P(12,3,'W');P(11,4,'W');return{tip:[12,1],pom:[2,15]}},
wand:t=>{const{P,LN}=t;LN(3,13,11,5,'H');LN(4,13,12,5,'h');P(4,12,'G');P(5,11,'G');LN(12,1,12,6,'J');LN(10,4,14,4,'J');P(12,4,'W');P(11,3,'M');P(13,3,'M');P(11,5,'M');P(13,5,'M');return{tip:[12,1],pom:[3,13]}},
fan:t=>{const{P,LN}=t;const cx=3,cy=13;for(let r=2;r<=10;r++)for(let a=-1.5;a<=-.2;a+=.015){P(cx+Math.cos(a)*r,cy+Math.sin(a)*r,r>9?'G':'L')}for(const a of[-1.45,-1.2,-.95,-.7,-.45,-.22])LN(cx,cy,cx+Math.cos(a)*10,cy+Math.sin(a)*10,'D');for(let a=-1.45;a<=-.22;a+=.2)P(cx+Math.cos(a)*7,cy+Math.sin(a)*7,'M');LN(3,13,2,15,'H');P(3,13,'J');return{tip:[9,2],pom:[2,15]}},
rattle:t=>{const{P,LN,C}=t;LN(3,14,8,9,'H');LN(4,14,9,9,'h');C(10,6,3.2,'M');C(10,6,2.4,'L');LN(8,5,12,7,'J');LN(8,7,12,5,'J');P(10,6,'W');P(9,2,'F');P(10,1,'F');P(11,2,'F');P(12,3,'F');P(8,3,'F');P(3,13,'G');return{tip:[10,1],pom:[3,14]}},
jingu:t=>{const{P,LN}=t;LN(2,14,13,3,'M');LN(3,14,14,3,'L');LN(2,15,13,4,'D');LN(3,13,5,11,'G');LN(4,14,6,12,'G');LN(11,5,13,3,'G');LN(12,6,14,4,'G');P(14,2,'J');P(15,1,'W');P(1,15,'J');P(8,8,'G');return{tip:[15,1],pom:[1,15]}},
webcast:t=>{const{P,LN,C}=t;LN(2,14,12,4,'H');LN(3,14,13,4,'h');C(9,7,2.6,'S');for(let i=-2;i<=2;i++)LN(7,7+i,11,7-i,'L');P(9,7,'J');LN(13,3,14,1,'G');LN(14,3,15,2,'G');LN(5,11,3,15,'S');P(3,15,'J');P(4,13,'S');return{tip:[14,1],pom:[2,14]}},
macuahuitl:t=>{const{P,LN,R}=t;LN(2,14,11,5,'H');LN(3,14,12,5,'H');LN(4,14,13,5,'h');LN(3,15,12,6,'h');for(let i=0;i<7;i++){const x=6+i,y=10-i;P(x+2,y-2,'K');P(x+1,y-2,'L');P(x-2,y+2,'K');P(x-1,y+2,'D')}P(13,3,'K');P(14,3,'L');P(13,4,'G');P(2,14,'G');P(1,15,'J');return{tip:[14,3],pom:[1,15]}},
cobra:t=>{const{P,LN,C}=t;LN(2,15,10,7,'H');LN(3,15,11,7,'h');P(9,8,'G');C(12,4,3,'M');C(12,4,2,'L');P(12,1,'M');P(11,1,'M');P(13,1,'M');P(11,3,'J');P(13,3,'J');P(12,6,'W');P(12,7,'W');P(11,7,'K');LN(9,4,10,6,'D');LN(15,4,14,6,'D');return{tip:[12,1],pom:[2,15]}}
};
const ALIAS={star2:'star',tachi:'katana2',spear:'staff',harp:'lute'};
function build(wt,k){const name=D[wt]?wt:(D[ALIAS[wt]]?ALIAS[wt]:null);if(!name)return null;const g=mk(),t=tools(g),meta=(D[name]||D[ALIAS[name]])(t);
 // tier ornaments
 const P=t.P,tip=meta.tip,pm=meta.pom;
 if(k>=2)P(pm[0],pm[1],'J');
 if(k>=4){P(tip[0]-1,tip[1]-1,'F');P(tip[0]-2,tip[1]+2,'F')}
 if(k>=5){P(tip[0]+1,Math.max(0,tip[1]-1),'W');P(pm[0]+1,pm[1]-1,'W')}
 if(k>=6){P(0,0,'W');P(15,15,'W')}
 const M=MATS[k],acc=ACC[k],pal={L:M[1],M:M[0],D:shade(M[0],.55),G:k<2?'#8a6a40':k<5?'#d8b040':M[1],J:acc,H:'#7a4a22',h:'#4a2a12',W:'#ffffff',K:'#15101c',S:'#e8dcc0',F:acc,P:'#a83030'};
 const c=document.createElement('canvas');c.width=c.height=16;const x=c.getContext('2d');x.imageSmoothingEnabled=false;
 if(k>=7&&k<=12){x.fillStyle='rgba('+hex(acc).join(',')+',.18)';x.beginPath();x.arc(8,8,8,0,7);x.fill()}
 for(let j=0;j<16;j++)for(let i=0;i<16;i++){const ch=g[j][i];if(ch!=='.'){x.fillStyle=pal[ch]||'#fff';x.fillRect(i,j,1,1)}}
 return c}
const cache={},prev=itemIcon;
itemIcon=function(it){if(!it||it.slot!=='weapon'||!it.wt)return prev.apply(this,arguments);
 const k=Math.max(0,Math.min(12,(it.tier|0)-1)),key=it.wt+'|'+k;let base=cache[key];if(base===undefined){try{base=build(it.wt,k)}catch(e){base=null}cache[key]=base}
 if(!base)return prev.apply(this,arguments);
 if(globalThis.ITEMART&&(it.fam||it.tr||it.uq)){try{const sig=(it.fam||'')+'|'+(it.tr?Object.keys(it.tr).join(','):'')+'|'+(it.uq?1:0),k2='WA|'+key+'|'+sig;return cache[k2]||(cache[k2]=ITEMART.build(it,base,k2))}catch(e){}}
 return base};
globalThis.WEAPONART={types:Object.keys(D),build};
})();
