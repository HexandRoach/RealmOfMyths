// skins5.js: eight more skins for the four new heroes. Every one is its own design with its own head, body and effects (no recolours).
(function(){
'use strict';
if(typeof SKB==='undefined'||typeof PRICE==='undefined')return;
const LN=(px,x0,y0,x1,y1,c)=>{x0=Math.round(x0);y0=Math.round(y0);x1=Math.round(x1);y1=Math.round(y1);const dx=Math.abs(x1-x0),dy=Math.abs(y1-y0),sx=x0<x1?1:-1,sy=y0<y1?1:-1;let e=dx-dy;for(let i=0;i<80;i++){px(x0,y0,typeof c=='function'?c(i):c);if(x0==x1&&y0==y1)break;const e2=2*e;if(e2>-dy){e-=dy;x0+=sx}if(e2<dx){e+=dx;y0+=sy}}};
const EL=(px,cx,cy,rx,ry,f)=>{for(let y=Math.floor(cy-ry);y<=Math.ceil(cy+ry);y++)for(let x=Math.floor(cx-rx);x<=Math.ceil(cx+rx);x++){const d=((x-cx)/rx)**2+((y-cy)/ry)**2;if(d<=1){const c=f(x,y,d);if(c)px(x,y,c)}}};
const NS={
wukong:[
 {n:'Mountain Sage',p:['#c98a2e','#6a4a2a','#e8dcc0'],
  h:['....cc..','..cccccc','.cccccbb','cccccccc','..aaaaaa','.aaaaaaa','.aahykhh','.aaahhhh','..aahhkh','...aabbb'],
  b:['bbbbbbbb','bcbbbbcb','bbccccbb','.bbbbbbb','.bbbbbbb','.bb..bbb'],
  f:(d,px,sy)=>{const G='#6a8a3a',G2='#8aa84a',B='#6a4a2a';
   if(d=='side'){EL(px,2,11,2.4,3.2,(x,y,dd)=>dd>.7?B:(y<10?G2:G));LN(px,5,3,5,15,B);px(5,2,G2)}
   else if(d=='up'){EL(px,7.5,11,3,3.6,(x,y,dd)=>dd>.7?B:G);LN(px,7,7,8,8,B);LN(px,14,2,14,15,B)}
   else{LN(px,14,2,14,15,B);px(14,1,G2);px(15,1,G2);[[4,9],[5,10],[6,10],[7,11],[8,11],[9,10],[10,10],[11,9]].forEach((p,i)=>px(p[0],p[1],i%2?'#e8dcc0':'#c8a040'));EL(px,1,12,1.6,2.2,(x,y,dd)=>dd>.6?B:G)}}},
 {n:'Cloud Rider',p:['#d9a441','#3a4a8a','#9affff'],
  h:['.c.c.c..','.ccccccc','..aaaaaa','bbbbbbbb','bcckcckb','.aaaaaaa','.aahhhhh','.aaahhhh','..aahhkh','...aabbb'],
  b:['bbbbaaaa','bcbbaaab','.bbbbbab','..bbbbbb','..aabbaa','..aa.aa.'],
  f:(d,px,sy)=>{const W='#f4f8ff',S='#9affff',D='#8ab8e8';
   for(const c of[[2,14,4],[7,14,5],[12,14,5],[5,12,3],[10,12,3]])EL(px,c[0],c[1],c[2],2.4,(x,y,dd)=>y>=14?(dd>.5?D:S):W);
   for(let i=0;i<9;i++){const w=Math.round(Math.sin(i*.8)*1.5);if(d=='side')px(3-i,9+w,i%2?S:'#ffffff');else{px(2-i,9+w,i%2?S:'#ffffff');px(13+i,9+w,i%2?S:'#ffffff')}}
   [[-3,6],[17,5],[8,-3],[-2,1],[16,0]].forEach(p=>px(p[0],p[1],'#ffffff'))}}],
anansi:[
 {n:'Masked Dancer',p:['#8a5a2a','#2a1a10','#d83a2a'],
  h:['.bbbbbbb','.bcccccc','.bcykccc','.bcccccc','.bbaaabb','..aaaaaa','..aaaaaa','...aaaaa','...aaabb','....aabb'],
  b:['aaaabbaa','abbcbbaa','.abbbbba','..cccccc','.cccccc.','.c.cc.c.'],
  f:(d,px,sy)=>{const W='#4a2a14',R='#d83a2a',Y='#ffd23a',T='#d8b878';
   for(let y=-6;y<=-1;y++){const w=y<-3?1:2;for(let x=7-w+1;x<=8+w-1;x++)px(x,y,(y%2)?R:W)}
   LN(px,5,-1,2,-4,Y);LN(px,10,-1,13,-4,Y);
   for(let x=3;x<=12;x++){const l=2+((x*7)%3);for(let k=0;k<l;k++)px(x,13+k,k%2?T:'#b89858')}
   if(d!='side')EL(px,13.5,11,2.6,2.2,(x,y,dd)=>dd>.7?W:(y<11?'#e8d8b0':'#8a5a2a'));
   else{EL(px,3,11,2.2,2.2,(x,y,dd)=>dd>.7?W:'#e8d8b0')}}},
 {n:'Elder Storyteller',p:['#a8744a','#e8e8f0','#8a6ab8'],
  h:['........','....aaaa','...aaaaa','..aaaaaa','.baaaaaa','..aaykaa','..aaaaaa','..bbbbbb','..bbbbbb','...bbbbb'],
  b:['ccccaaaa','cccaaaaa','.ccaaaaa','..ccaaaa','..bbbbaa','..aa.aa.'],
  f:(d,px,sy)=>{const P='#f4f0e0',I='#8a6ab8';
   const page=(x,y)=>{for(let i=0;i<3;i++)for(let j=0;j<4;j++)px(x+i,y+j,P);px(x+1,y+1,I);px(x+1,y+3,I)};
   [[-4,2],[17,4],[-3,10],[18,11],[6,-6],[13,-4]].forEach(p=>page(p[0],p[1]));
   const cx=d=='side'?10:14;LN(px,cx,7,cx,15,'#6a4a2a');px(cx,6,'#c8a040');px(cx+1,6,'#c8a040')}}],
tezcat:[
 {n:'Sun Priest',p:['#c8863a','#6a2a1a','#ffd23a'],
  h:['........','........','....aaaa','...aaaaa','.c.cccaa','.caaaaaa','..aaykaa','.caaaaaa','...aaacc','...abbbb'],
  b:['cccccccc','cbbccbbc','.cbccbcc','..cccccc','..bbbbbb','..bb.bb.'],
  f:(d,px,sy)=>{const G='#ffd23a',O='#ff9a2a',Y='#fff4a0';
   EL(px,7.5,3.5,8.5,8.5,(x,y,dd)=>{if(dd<.5)return null;if(x>=3&&x<=12&&y>=0&&y<=9&&dd<.78)return null;return dd>.85?Y:(dd>.7?G:O)});
   for(let i=0;i<12;i++){const a=i/12*6.283;LN(px,7.5+Math.cos(a)*9,3.5+Math.sin(a)*9,7.5+Math.cos(a)*12,3.5+Math.sin(a)*12,i%2?G:O)}
   if(d=='down')EL(px,7.5,11,1.8,1.8,()=>Y)}},
 {n:'Eagle Knight',p:['#8a5a2a','#f0e8d8','#d8a030'],
  h:['...bbbb.','..bbbbbb','.bbaaabb','.baaaaaa','.baykaaa','.bcccaaa','..cccaaa','..ccaaaa','...aaabb','....aabb'],
  b:['bbaabbaa','abbbaabb','.abbbbab','..bbaabb','..aabbaa','..aa.aa.'],
  f:(d,px,sy)=>{const B='#8a5a2a',W='#f0e8d8',G='#d8a030';
   for(let i=0;i<6;i++){const c=i%2?B:W;if(d=='side')LN(px,3,8,0-i,12+i%3,c);else{LN(px,2,9,-3-i,13+(i%2),c);LN(px,13,9,18+i,13+(i%2),c)}}
   if(d=='down'){px(-3,15,G);px(-2,15,G);px(17,15,G);px(18,15,G)}
   if(d=='up')for(let y=10;y<=15;y++)for(let x=4;x<=11;x++)if((x+y)%4==0)px(x,y,G);
   [[7,-1],[8,-1],[6,0],[9,0]].forEach(p=>px(p[0],p[1],W))}}],
naga:[
 {n:'Gem Serpent',p:['#4aa8d8','#102a5a','#ff5ad8'],
  h:['.c..c..c','.cc.cc.c','..ccccc.','.bcaaaaa','.bbaaaaa','..baykaa','..baaaaa','..baaaaa','...baaaw','....baab'],
  b:['bcbaaaaa','.bcacaaa','.bacbaaa','..bcaaaa','........','........'],
  f:(d,px,sy)=>{const G=['#ff5ad8','#7affea','#ffd23a'],B='#4aa8d8';
   const shard=(cx,cy,h,col)=>{for(let k=0;k<h;k++){const w=k<h/2?k:h-k;for(let x=cx-Math.floor(w/2);x<=cx+Math.floor(w/2);x++)px(x,cy-h+k,k==2?'#ffffff':col)}};
   shard(-1,6,7,G[0]);shard(16,7,8,G[1]);shard(-2,14,6,G[2]);shard(17,14,7,G[0]);shard(3,0,5,G[1]);shard(12,0,5,G[2]);
   EL(px,7.5,14,6.5,2.4,(x,y,dd)=>(x+y)%3==0?'#bff0ff':(dd>.7?'#102a5a':B));px(7,12,G[0]);px(8,12,G[0])}},
 {n:'Lotus Queen',p:['#e8a0c8','#7a2a5a','#ffe890'],
  h:['...c.c..','..cccccc','.ccbbbbc','.bcaaaaa','.bbaaaaa','..baykaa','..baaaaa','..baaaaa','...baaaw','....baab'],
  b:['ccbaaaaa','.bcaaaaa','.bacaaaa','..bcaaaa','........','........'],
  f:(d,px,sy)=>{const P1='#ffb0d8',P2='#ff80b8',Y='#ffe890';
   EL(px,7.5,4.5,6.5,5.5,(x,y,dd)=>{if(dd<.5||(x>=3&&x<=12&&y>=2&&y<=9&&dd<.8))return null;return dd>.8?Y:'#e060a8'});
   for(let k=0;k<9;k++){const cx=7.5+(k-4)*1.9,cy=13.2+Math.abs(k-4)*.3;EL(px,cx,cy,2.1,3.2-Math.abs(k-4)*.25,(x,y,dd)=>dd>.75?P2:(y<cy-1?Y:P1))}
   EL(px,7.5,13,2.2,1.4,()=>Y);[[-2,4],[17,4],[-3,9],[18,9]].forEach(p=>px(p[0],p[1],'#ffffff'))}}]};
const V=(h,b)=>h.length==10&&b.length==6&&h.concat(b).every(r=>r.length==8&&/^[.abchkywr]+$/.test(r));
const PR5=[700,900];
for(const id in NS){if(!SKB[id])continue;NS[id].forEach((s,j)=>{if(!V(s.h,s.b)){console.log('bad skin art '+s.n);return}const i=SKB[id].length;SKB[id].push({id:id+':'+i,n:s.n,p:s.p,x:[],w:0,nb:0,price:PR5[j],kind:'sk'+(i+1),cs:{h:s.h,b:s.b,f:s.f}})})}
PRICE.sk4=700;PRICE.sk5=900;save.cos.own.sk4=save.cos.own.sk4||{};save.cos.own.sk5=save.cos.own.sk5||{};
for(const k in SP)delete SP[k];for(const k in FL)delete FL[k];
globalThis.SK5={NS};
})();
