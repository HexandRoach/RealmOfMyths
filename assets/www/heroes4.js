// heroes4.js (1.0.82): full unique skins, class-themed gear names and icons, and legendary items for the five newest heroes (Shaolin Monk, Shieldmaiden, Akuma, Djinn, Centaur). Everything is added after heroes3.js; if a part fails it is simply skipped.
(function(){'use strict';
if(typeof CL==='undefined'||typeof SKB==='undefined'||typeof decorate!=='function'||typeof ARM==='undefined'||typeof ABF==='undefined'||typeof AN==='undefined'||typeof BN==='undefined'||typeof start!=='function')return;
const IDS=['monk','shieldmaiden','akuma','djinn','centaur'];
if(!IDS.every(id=>CL.some(c=>c.id===id)))return;
const LN=(px,x0,y0,x1,y1,c)=>{x0=Math.round(x0);y0=Math.round(y0);x1=Math.round(x1);y1=Math.round(y1);const dx=Math.abs(x1-x0),dy=Math.abs(y1-y0),sx=x0<x1?1:-1,sy=y0<y1?1:-1;let e=dx-dy;for(let i=0;i<80;i++){px(x0,y0,typeof c=='function'?c(i):c);if(x0==x1&&y0==y1)break;const e2=2*e;if(e2>-dy){e-=dy;x0+=sx}if(e2<dx){e+=dx;y0+=sy}}};
const EL=(px,cx,cy,rx,ry,f)=>{for(let y=Math.floor(cy-ry);y<=Math.ceil(cy+ry);y++)for(let x=Math.floor(cx-rx);x<=Math.ceil(cx+rx);x++){const d=((x-cx)/rx)**2+((y-cy)/ry)**2;if(d<=1){const c=f(x,y,d);if(c)px(x,y,c)}}};
// ---------- unique skins: every skin has its own head, body and extras (no recolours)

const M2=(px,cx,cy,rx,ry,fn)=>{EL(px,cx,cy,rx,ry,fn);EL(px,15-cx,cy,rx,ry,fn)};
const SK={
monk:[
 {n:'Iron Fist',p:['#d8a878','#5a5a66','#ffd23a'],
  h:['........','.....aaa','....aaaa','..aaaaaa','.aaaaaaa','.bbbbbbb','.aaaykaa','..aaaaaa','...aaaaa','....aabb'],
  b:['..aabbbb','..aabbcb','..bbbbbb','..bbcccc','..aabbbb','..aa.aa.'],
  f:(d,px,sy)=>{const G='#ffd23a',S='#9a9aa8';
   sy(1,12,S);sy(1,13,S);sy(2,10,S);px(7,11,G);px(8,11,G)}},
 {n:'Wind Master',p:['#f0d0a8','#3a7ab0','#ffffff'],
  h:['.....ccc','...ccccc','..cccccc','..ccaaaa','.aaaaaaa','.aaaaaaa','.aaaykaa','..aaaaaa','...aaaaa','....aabb'],
  b:['..bbaaaa','..cbaaaa','..cbbbbb','..cccccc','..bbbbbb','..bb.bb.'],
  f:(d,px,sy)=>{const W='#ffffff',W2='#d8e8f8',B2='#8ac0e8',B='#3a7ab0';
   if(d=='up'){for(let y=4;y<=13;y++){px(7,y,y%2?W:W2);px(8,y,y%2?W2:W)}px(7,14,W2);px(8,14,W)}
   else{LN(px,12,2,15,3,W);LN(px,15,3,16,6,W2);LN(px,16,6,15,10,W);LN(px,15,10,13,13,W2)}
   LN(px,2,12,-1,10,B2);LN(px,2,13,-2,12,B);LN(px,13,12,16,10,B2);LN(px,13,13,17,12,B)}},
 {n:'Dragon Disciple',p:['#e8b888','#a01818','#ffd23a'],
  h:['....cc..','...bbbcc','..bbbbbb','..bbaaaa','.aaaaaaa','.aaaaaaa','.aaaykaa','..aaaaaa','...aaaaa','....aabb'],
  b:['..bbaaaa','..bcaaaa','..bcbbbb','..bcbcbc','..cbbbbb','..aa.aa.'],
  f:(d,px,sy)=>{const G='#ffd23a',G2='#c8982a',R='#d02020',K='#15101c';
   sy(1,9,G);sy(1,8,G2);sy(0,7,G);px(1,9,K);
   [[12,14],[13,14],[14,13],[15,12],[15,11],[14,10]].forEach((p,i)=>px(p[0],p[1],i%2?G2:G));px(14,9,R)}}
],
shieldmaiden:[
 {n:'Hildr',p:['#f0d0b0','#7a6a5a','#c0c8d0'],
  h:['.c......','.cc.bbbb','..bbbbbb','.bbbbbbb','.bcccccc','.bbaaaaa','.bbaykaa','..baaaaa','...aaaaa','....aabb'],
  b:['ccbbbbbb','cbbbbbbb','.bbbccbb','..cccccc','..bbbbbb','..bb.bb.'],
  f:(d,px,sy)=>{const V='#f2e8c8',V2='#c8b888',G='#ffd23a',BR='#8a5a2a';
   [[2,1],[2,0],[1,-1],[1,-2],[0,-3]].forEach((p,i)=>{sy(p[0],p[1],i%2?V:V2);sy(p[0]+1,p[1],V2)});
   for(let y=5;y<=12;y++)sy(1,y,y%2?BR:'#6a4018');
   if(d!='side')EL(px,-1,12,3.4,3.8,(x,y,dd)=>dd>.7?'#c0c8d0':dd<.14?G:((x+1)*(y-12)>0?'#c03030':'#e8e0c8'));
   else EL(px,2,12,2,3.8,(x,y,dd)=>dd>.6?'#c0c8d0':'#c03030')}},
 {n:'Einherjar',p:['#e8c8a0','#2a3a6a','#ffd23a'],
  h:['........','...cbbbb','..cbbbbb','.bbbbbbb','.bccccbb','.aaaaaaa','.aaaykaa','..aaaaaa','...aaaaa','....aabb'],
  b:['ccbbbbbb','cbbbbbbb','.bbbccbb','..cccccc','..bbbbbb','..bb.bb.'],
  f:(d,px,sy)=>{const G='#ffd23a',G2='#c8982a',W='#ffffff',N='#2a3a6a',N2='#1a2a4a';
   [[1,2],[0,1],[-1,0],[-2,-1],[-3,-2],[1,1],[0,0],[-1,-1],[-2,-2],[-4,-3]].forEach((p,i)=>sy(p[0],p[1],i%2?W:G));
   if(d=='up'){for(let y=10;y<=15;y++)for(let x=2;x<=13;x++)px(x,y,(x+y)%5?N:N2);px(7,12,G);px(8,12,G);px(7,13,G);px(8,13,G)}
   else{for(let y=10;y<=15;y++){sy(-1,y,N);if(y>=12)sy(-2,y,N2)}sy(-1,15,G);sy(-2,15,G2)}}},
 {n:'Rime Maiden',p:['#e8f4ff','#6a8ac8','#ffffff'],
  h:['........','...cbbbb','..cbbbbb','.cbbbbbb','.ccccbbb','.aaaaaaa','.aaaykaa','..aaaaaa','...aaaaa','....aabb'],
  b:['ccbbbbbb','cbbbbbbb','.bbbccbb','..cccccc','..bbbbbb','..bb.bb.'],
  f:(d,px,sy)=>{const I='#bfe6ff',I2='#e8f8ff',I3='#6a8ac8';
   [[3,2],[5,3],[7,4]].forEach(p=>{for(let k=0;k<p[1];k++)sy(p[0],-k,k==p[1]-1?'#ffffff':(k%2?I:I2))});
   for(let dy=-4;dy<=4;dy++)for(let dx=-4;dx<=4;dx++){const m=Math.abs(dx)+Math.abs(dy);if(m<=4)px(dx-1,12+dy,m>3?I3:m>1?I:I2)}
   for(let y=10;y<=15;y++)px(14,y,y%2?I:I2);px(14,9,I2)}}
],
akuma:[
 {n:'Azure Fiend',p:['#3a7ad8','#1a1a30','#ffd23a'],
  h:['........','..bbbbbb','.bbbbbbb','.bbaaaaa','.aaaaaaa','.aaaykaa','.aaaaaaa','..aawaaa','...aaaaa','....aaaa'],
  b:['aaaaaaaa','acaaaaaa','.aacaaaa','..bbcbbb','..bbbbbb','..aa.aa.'],
  f:(d,px,sy)=>{const W='#f0f8ff',W2='#c8e0ff',G='#ffd23a';
   [[3,1],[3,0],[3,-1],[2,-2],[2,-3],[2,-4]].forEach((p,i)=>{sy(p[0],p[1],i%2?W:W2);sy(p[0]+1,p[1],W2)});
   for(let y=3;y<=10;y++){sy(1,y,y%2?W:W2);if(y>6)sy(0,y,W2)}
   [[5,8],[4,9]].forEach(p=>sy(p[0],p[1],'#ffffff'));
   for(let x=4;x<=11;x++){px(x,13,x%2?G:'#15101c');px(x,14,x%2?'#15101c':G)}}},
 {n:'Ashen Fiend',p:['#8a8a94','#2a2a30','#ff6a20'],
  h:['........','..bbbbbb','.bbbbbbb','.bbaaaaa','.aaaaaaa','.aaaykaa','.aaaaaaa','..aawaaa','...aaaaa','....aaaa'],
  b:['aaaacaaa','aacaaaca','.aaacaaa','..bbbbbb','..bbcbcb','..aa.aa.'],
  f:(d,px,sy)=>{const V='#f2e8c8',V2='#c8b888',C='#8a8a94',C2='#5a5a66',O='#ff6a20';
   [[3,1],[3,0],[2,-1]].forEach((p,i)=>{px(p[0],p[1],i%2?V:V2);px(p[0]+1,p[1],V2)});px(1,-2,V2);
   [[12,1],[12,0],[13,-1],[13,-2],[14,-3],[14,-4]].forEach((p,i)=>{px(p[0],p[1],i%2?V:V2);px(p[0]-1,p[1],V2)});
   for(let i=0;i<8;i++){px(3+i,10+Math.floor(i*.5),i%2?C:C2)}
   M2(px,0,12,1.6,2,(x,y,dd)=>dd>.6?C2:C);sy(1,10,O)}},
 {n:'Jade Fiend',p:['#3aa868','#0a2a1a','#c8ff9a'],
  h:['........','..bbbbbb','.bbbbbbb','.bbaaaaa','.aaccaaa','.aaaykaa','.aaaaaaa','..aawaaa','...aaaaa','....aaaa'],
  b:['aaaaaaaa','aaaaaaaa','.accccca','..cbcbcb','..bbbbbb','..aa.aa.'],
  f:(d,px,sy)=>{const V='#e8ffd0',V2='#a8d890',G='#c8ff9a';
   [[3,2],[2,1],[1,1],[0,2],[0,3],[1,4]].forEach((p,i)=>sy(p[0],p[1],i%2?V:V2));
   px(7,3,'#ffd23a');px(8,3,'#ffd23a');
   sy(5,8,'#ffffff');sy(5,9,'#ffffff');sy(4,9,'#e8ffd0');sy(5,10,'#ffffff');
   M2(px,0,11,1.6,2.4,(x,y,dd)=>dd>.6?'#0a2a1a':G)}}
],
djinn:[
 {n:'Fire Djinn',p:['#e8603a','#6a1a10','#ffd23a'],
  h:['...c.c.c','..ccccc.','.ccccccc','..bbbbbb','..bbbcbb','.aaaaaaa','.aaaykaa','..aaaaaa','...aaaaa','....aaaa'],
  b:['.ccaaaaa','ccbaaaaa','.bbbcbbb','..bbbbbb','...bbbbb','....bbbb'],
  f:(d,px,sy)=>{const O='#ff8a20',Y='#ffd23a',R='#e8401a',W='#fff4a0';
   [[3,2],[5,3],[7,2]].forEach(p=>{for(let k=1;k<=p[1];k++)sy(p[0],-k+1,k==p[1]?W:(k%2?O:Y))});
   [[3,15],[2,15],[1,15],[0,14],[-1,13],[-1,12],[-1,11],[0,10]].forEach((p,i)=>{px(p[0],p[1],i%3?O:Y);px(p[0]+1,p[1]+1,i%2?R:O)});px(0,9,W);px(0,8,Y);
   [[12,15],[13,15],[14,14],[14,13]].forEach((p,i)=>{px(p[0],p[1],i%2?Y:O)});
   for(let y=10;y<=12;y++){sy(1,y,Y);sy(0,y,R)}}},
 {n:'Storm Djinn',p:['#a8c8f8','#2a3a7a','#ffee44'],
  h:['.......c','....bbbb','...bbbbb','..bbbbbb','..bbbcbb','.aaaaaaa','.aaaykaa','..aaaaaa','...aaaaa','....aaaa'],
  b:['.ccaaaaa','ccbaaaaa','.bbbcbbb','..bbbbbb','...bbcbb','....bbbb'],
  f:(d,px,sy)=>{const C1='#f4f8ff',C2='#c8d8f0',C3='#8aa0c8',Y='#ffee44';
   EL(px,4,1,2.6,1.8,(x,y,dd)=>dd>.6?C2:C1);EL(px,9,0,2.6,1.6,(x,y,dd)=>dd>.6?C2:C1);
   [[9,-1],[10,-2],[9,-3],[10,-4],[11,-5]].forEach((p,i)=>{px(p[0],p[1],Y);px(p[0]+1,p[1],'#ffffff')});
   [[3,14,3,1.6],[1,13,2.2,1.4],[12,14,3,1.6],[14,13,2,1.3]].forEach(c=>EL(px,c[0],c[1],c[2],c[3],(x,y,dd)=>dd>.6?C3:(y<c[1]?C1:C2)));
   px(0,11,Y);px(-1,12,Y);px(0,12,Y)}},
 {n:'Sand Djinn',p:['#e8c888','#8a5a22','#fff0b0'],
  h:['........','...bbbbb','..bbbbbb','.bbbbbbb','.bbaaaab','.bbaykab','.bbbbbbb','..bbbbbb','...bbbbb','....aaaa'],
  b:['.bbaaaaa','bbbaaaaa','.bcbbbcb','..bbbbbb','...bbcbb','....bbbb'],
  f:(d,px,sy)=>{const S='#e8c888',S2='#c89a52',S3='#fff0b0',B='#8a5a22';
   LN(px,12,7,14,9,B);LN(px,14,9,13,12,'#5a3a12');LN(px,13,12,15,14,B);
   [[3,15],[2,15],[1,15],[0,14],[-1,13],[-1,12],[0,11]].forEach((p,i)=>{px(p[0],p[1],i%2?S:S2);px(p[0]+1,p[1]+1,i%3?S2:S3)});
   [[12,15],[13,15],[14,14],[15,13]].forEach((p,i)=>px(p[0],p[1],i%2?S3:S2));
   for(let y=10;y<=12;y++){sy(1,y,'#c8982a');sy(0,y,y==11?S3:B)}}}
],
centaur:[
 {n:'Chiron',p:['#f0d0b0','#d8d0c0','#ffd23a'],
  h:['........','...bbbbb','..bbbbbb','.bbbbbbb','.bbaaaaa','.aaaaaaa','.aaaykaa','.bbaaaaa','..bbbbbb','...bbbbb'],
  b:['.ccaaaaa','.caaaaaa','bbbbbbbb','bbcccccc','bbbbbbbb','kk.kk.kk'],
  f:(d,px,sy)=>{const G='#ffd23a',L='#4a9a3a',L2='#7acb5a',W='#f4f0e8',M='#8a8a98',Q='#6a4a2a';
   for(let x=3;x<=12;x++)px(x,2+((x%2)?0:1),(x%3)?'#ffd23a':'#e8b020');
   for(let y=4;y<=9;y++){px(2,y,W);px(13,y,W)}px(1,6,M);px(14,6,M);
   if(d=='up'){EL(px,12,9,1.8,2.6,(x,y,dd)=>dd>.6?Q:'#e8dcc0');for(let y=11;y<=15;y++){px(7,y,W);px(8,y,M)}}
   else{LN(px,1,11,0,13,W);LN(px,0,13,-1,15,M);LN(px,14,11,15,13,W);LN(px,15,13,16,15,M);for(let x=4;x<=11;x++)px(x,12,G)}}},
 {n:'Wildmane',p:['#c8a070','#3a2a1a','#8aca4a'],
  h:['........','...bbbbb','..bbbbbb','.bbbbbbb','.bbaaaaa','.aaaaaaa','.aaaykaa','..aaaaaa','...aaaaa','....aaab'],
  b:['.ccaaaaa','.caaaaaa','bbbbbbbb','bbcccccc','bbbbbbbb','kk.kk.kk'],
  f:(d,px,sy)=>{const A='#8a6a3a',A2='#5a3a1a',L='#8aca4a',L2='#5a9a3a';
   LN(px,4,1,3,-1,A);LN(px,3,-1,2,-3,A2);LN(px,3,-1,5,-3,A);LN(px,2,-3,1,-4,A2);LN(px,11,1,12,-1,A);LN(px,12,-1,13,-3,A2);LN(px,12,-1,10,-3,A);LN(px,13,-3,14,-4,A2);
   for(let y=4;y<=10;y++){px(2,y,y%2?L:L2);px(13,y,y%2?L2:L)}px(1,8,L);px(14,8,L);
   for(let x=3;x<=12;x++)px(x,2,(x%3)?L2:L);
   if(d!='up'){LN(px,1,11,0,13,L2);LN(px,0,13,-1,15,L);LN(px,14,11,15,13,L2);LN(px,15,13,16,15,L)}
   else{for(let y=11;y<=15;y++){px(7,y,L2);px(8,y,L)}}}},
 {n:'Starlit',p:['#c8d0f8','#2a3060','#ffe890'],
  h:['........','...bbbbb','..bbbbbb','.bbbbbbb','.bbaaaaa','.aaaaaaa','.aaaykaa','..aaaaaa','...aaaaa','....aaab'],
  b:['.ccaaaaa','.caaaaaa','bcbbbcbb','bbcbbbcb','bbbbcbbb','kk.kk.kk'],
  f:(d,px,sy)=>{const G='#ffe890',W='#ffffff';
   for(let x=4;x<=11;x++)px(x,-2,x%2?G:W);px(3,-1,G);px(12,-1,G);px(3,0,G);px(12,0,G);
   for(let y=4;y<=9;y++){px(2,y,'#4a50a0');px(13,y,'#4a50a0')}
   if(d!='up'){LN(px,14,11,16,12,G);LN(px,16,12,17,14,W);LN(px,17,14,17,15,G);LN(px,1,11,-1,12,G);LN(px,-1,12,-2,14,W);LN(px,-2,14,-2,15,G)}
   else{for(let y=11;y<=15;y++){px(7,y,y%2?G:W);px(8,y,y%2?W:G)}}}}
]};

const V=(h,b)=>h.length==10&&b.length==6&&h.concat(b).every(r=>r.length==8&&/^[.abchkywr]+$/.test(r));
try{for(const id of IDS){if(!SKB[id])continue;SK[id].forEach((s,i)=>{const old=SKB[id][i];if(!old||!V(s.h,s.b))return;SKB[id][i]={id:old.id,n:s.n,p:s.p,x:[],w:0,nb:0,price:old.price,kind:old.kind,cs:{h:s.h,b:s.b,f:s.f}}})}}catch(e){}
try{for(const k in SP)delete SP[k];for(const k in FL)delete FL[k]}catch(e){}
// ---------- class-themed gear: new armor and ability-item types with their own names and icons
Object.assign(ARM,{monk:'monkgi',shieldmaiden:'byrnie',akuma:'ogrehide',djinn:'djinnsilk',centaur:'barding'});
Object.assign(ABF,{monk:'beads',shieldmaiden:'warhorn',akuma:'demonmask',djinn:'seal',centaur:'pipes'});
Object.assign(AN,{monkgi:'Monk Robes',byrnie:'Byrnie',ogrehide:'Ogre Hide',djinnsilk:'Genie Silks',barding:'Barding'});
Object.assign(BN,{beads:'Prayer Beads',warhorn:'War Horn',demonmask:'Demon Mask',seal:'Seal',pipes:'Pan Pipes'});
const TN={
monk:{w:['Cloth Wraps','Hemp Wraps','Bronze Knuckles','Steel Knuckles','Temple Gauntlets','Dragonscale Wraps','Sunfire Fists','Fists of Heaven'],a:['Novice Robe','Acolyte Robe','Disciple Gi','Brother Gi','Master Gi','Abbot Vestments','Sage Raiment','Celestial Gi'],b:['Wooden Beads','Jade Beads','Amber Beads','Silver Beads','Lotus Beads','Dragon Beads','Sun Beads','Enlightenment Beads']},
shieldmaiden:{w:['Ash Spear','Iron Spear','Rune Spear','Steel Lance','Frostforged Spear','Raven Spear','Valhalla Spear','Spear of Asgard'],a:['Linen Kirtle','Hide Byrnie','Ring Byrnie','Scale Byrnie','Rune Byrnie','Raven Mail','Frostsilver Mail','Asgard Aegis'],b:['Bone Horn','Ram Horn','Bronze Horn','Silver Horn','Rune Horn','Raven Horn','Goldrim Horn','Horn of Asgard']},
akuma:{w:['Wooden Club','Studded Club','Spiked Club','Fiend Cudgel','Blackiron Kanabo','Bloodforged Kanabo','Hellfire Kanabo','Demon-King Kanabo'],a:['Tattered Pelt','Boar Hide','Bear Hide','Tiger Hide','Blackiron Plates','Ogre Hide','Demon Hide','Fiend Lord Hide'],b:['Clay Mask','Wooden Mask','Bronze Mask','Lacquer Mask','Fang Mask','Blood Mask','Hellfire Mask','Demon Lord Mask']},
djinn:{w:['Clay Lamp','Tin Lamp','Brass Lamp','Copper Lamp','Silver Lamp','Jeweled Lamp','Golden Lamp','Lamp of Eternity'],a:['Sand Rags','Cotton Silks','Desert Silks','Embroidered Silks','Sapphire Silks','Tempest Silks','Starsilk','Silks of Infinity'],b:['Clay Seal','Copper Seal','Bronze Seal','Silver Seal','Jeweled Seal','Storm Seal','Sultan Seal','Solomon Seal']},
centaur:{w:['Fire-hardened Stick','Bronze Javelin','Hunter Javelin','Steel Javelin','Ashwood Javelin','Olympian Javelin','Starbronze Javelin','Javelin of the Heavens'],a:['Hide Blanket','Leather Barding','Studded Barding','Scale Barding','Bronze Barding','Olympian Barding','Starbronze Barding','Barding of Heroes'],b:['Reed Pipes','Bone Pipes','Bronze Pipes','Silver Pipes','Laurel Pipes','Satyr Pipes','Golden Pipes','Pipes of Pan']}};
const d4=decorate;
decorate=function(it,cid){const r=d4.apply(this,arguments);try{const t=TN[cid];if(t&&it&&!it.uq){const k=Math.max(0,Math.min(7,it.tier-1));if(it.slot==='weapon')it.nm=t.w[k];else if(it.slot==='armor')it.nm=t.a[k];else if(it.slot==='ability')it.nm=t.b[k]}}catch(e){}return r};
const st4=start;
start=function(c){const r=st4.apply(this,arguments);try{const t=TN[c.id];if(t&&P&&P.eq){if(P.eq.armor&&!P.eq.armor.uq)P.eq.armor.nm=t.a[0];if(P.eq.ability&&!P.eq.ability.uq)P.eq.ability.nm=t.b[0]}}catch(e){}return r};
const ICO={
monkgi:(R,C,tc)=>{R(4,3,8,11,'#e0781a');R(2,4,2,7,'#f09a3a');R(12,4,2,7,'#f09a3a');R(2,10,2,1,'#efe6cc');R(12,10,2,1,'#efe6cc');R(6,3,1,4,'#a8480e');R(9,3,1,4,'#a8480e');R(7,6,2,1,'#a8480e');R(4,9,8,1,'#a01818');R(7,10,2,4,'#a01818');R(6,3,4,1,tc)},
byrnie:(R,C,tc)=>{R(4,3,8,9,'#8fa4c8');for(let y=4;y<11;y+=2)for(let x=5;x<11;x+=2)R(x,y,1,1,'#b8c8e8');R(2,3,2,3,'#ffffff');R(12,3,2,3,'#ffffff');R(1,4,1,2,'#e8f4ff');R(14,4,1,2,'#e8f4ff');R(4,9,8,1,tc);R(5,12,6,2,'#6a7a98');R(7,9,2,1,'#ffd23a')},
ogrehide:(R,C,tc)=>{R(4,4,8,9,'#a83030');R(3,3,1,3,'#f2e8c8');R(12,3,1,3,'#f2e8c8');R(2,2,1,2,'#c8b888');R(13,2,1,2,'#c8b888');for(let x=4;x<12;x++)R(x,12,1,1,x%2?'#ffd23a':'#15101c');R(5,6,1,3,'#701818');R(10,6,1,3,'#701818');R(7,4,2,2,tc);R(4,4,8,1,'#d04444')},
djinnsilk:(R,C,tc)=>{R(4,3,8,9,'#5a3ab0');R(4,3,8,1,'#ffd23a');R(4,3,1,9,'#ffd23a');R(11,3,1,9,'#ffd23a');for(let y=12;y<=14;y++){const h=4-(y-12);R(8-h,y,h*2,1,'#6a4ad8')}R(7,7,2,2,'#8affff');R(7,9,2,1,tc)},
barding:(R,C,tc)=>{R(3,5,10,7,'#3a7a3a');R(3,5,10,1,tc);R(3,11,10,1,tc);R(7,3,2,3,'#8a5a2a');R(7,6,2,5,'#2a5a2a');R(7,7,2,2,'#ffd23a');R(2,6,1,5,'#8a5a2a');R(13,6,1,5,'#8a5a2a')},
beads:(R,C,tc)=>{for(let i=0;i<12;i++){const a=i/12*6.283;R(Math.round(8+Math.cos(a)*5),Math.round(7+Math.sin(a)*5),2,2,i%3?'#8a5a2a':'#c89a52')}R(7,11,2,2,tc);R(7,13,2,2,'#ffd23a');R(7,1,2,1,'#6a4a2a')},
warhorn:(R,C,tc)=>{R(2,11,3,3,'#e8dcc0');R(4,9,3,3,'#e8dcc0');R(6,7,3,3,'#e8dcc0');R(8,5,3,3,'#e8dcc0');R(10,3,4,3,tc);R(10,2,4,1,'#ffd23a');R(2,13,3,1,'#b8a880');R(6,9,1,1,'#b8a880');R(4,10,3,1,'#ffd23a')},
demonmask:(R,C,tc)=>{R(4,3,8,10,'#a01818');R(3,2,2,3,'#f2e8c8');R(11,2,2,3,'#f2e8c8');R(5,6,2,1,'#ffd23a');R(9,6,2,1,'#ffd23a');R(5,10,6,2,'#ffffff');R(6,10,1,2,'#a01818');R(9,10,1,2,'#a01818');R(7,4,2,1,tc);R(4,3,8,1,'#d04444')},
seal:(R,C,tc)=>{C(8,8,6.5,'#c8982a');C(8,8,5,'#4a2aa8');R(7,3,2,10,tc);R(3,7,10,2,tc);R(5,5,1,1,tc);R(10,5,1,1,tc);R(5,10,1,1,tc);R(10,10,1,1,tc);R(7,7,2,2,'#ffffff')},
pipes:(R,C,tc)=>{const H=[10,9,8,7,6];H.forEach((h,i)=>{R(2+i*2,14-h,2,h,i%2?'#c8a060':'#d8b878');R(2+i*2,14-h,2,1,'#8a6a30')});R(2,9,10,1,tc);R(2,5,10,1,'#6a4a2a')}};
const icache={},i4=itemIcon;
itemIcon=function(it){try{const t=it&&(it.slot==='armor'?it.at:it.slot==='ability'?it.ak:null);if(t&&ICO[t]&&typeof cv2==='function'){const k=it.slot+t+it.tier+(it.hc||'');if(icache[k])return icache[k];
 const tc=(typeof TI!=='undefined'&&TI[Math.max(0,Math.min(7,it.tier-1))])||'#ffffff';
 const c=cv2(16,16,g=>{const R=(x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(x,y,w,h)},C=(x,y,r,col)=>{g.fillStyle=col;g.beginPath();g.arc(x,y,r,0,7);g.fill()};ICO[t](R,C,tc)});
 const G=globalThis.GEARCLASS&&GEARCLASS.G&&GEARCLASS.G[it.hc];
 if(G&&c&&typeof c.getContext==='function'){const x=c.getContext('2d'),ox=10,oy=10;x.fillStyle='rgba(0,0,0,.85)';G[1].forEach((row,j)=>{for(let i=0;i<5;i++)if(row[i]==='#'){x.fillRect(ox+i+1,oy+j+1,1,1);x.fillRect(ox+i-1,oy+j,1,1)}});x.fillStyle=G[0];G[1].forEach((row,j)=>{for(let i=0;i<5;i++)if(row[i]==='#')x.fillRect(ox+i,oy+j,1,1)})}
 return icache[k]=c}}catch(e){}return i4.apply(this,arguments)};
// ---------- legendary items (class-exclusive, dropped by bosses)
const UQ={
monkW:{h:'monk',s:'weapon',nm:'Fists of a Thousand Palms',d:'Counter Palm lasts 4.2 seconds',perk:{pt:4.2},bon:{a:4,x:4}},
monkA:{h:'monk',s:'armor',nm:'Sash of Still Water',d:'Heal 5% of max health each second during Counter Palm',perk:{pheal:.05},bon:{h:4,d:3}},
monkB:{h:'monk',s:'ability',nm:'Abbot Prayer Beads',d:'Reflected bullets hit 2.4x as hard',perk:{rm:2.4},bon:{w:4,l:30}},
shW:{h:'shieldmaiden',s:'weapon',nm:'Spear of Sigrdrifa',d:'Rain of Spears drops 20 spears',perk:{spn:20},bon:{a:4,x:3}},
shA:{h:'shieldmaiden',s:'armor',nm:'Raven-Feather Aegis',d:'12% less damage taken while above 60% health',perk:{drhi:.12},bon:{d:4,h:3}},
shB:{h:'shieldmaiden',s:'ability',nm:'Horn of the Fallen',d:'Each spear that lands heals 1% of max health',perk:{spheal:.01},bon:{w:4,m:25}},
akW:{h:'akuma',s:'weapon',nm:'Kanabo of Ten Thousand Regrets',d:'Branded enemies take 50% more damage',perk:{bmk:1.5},bon:{a:5,h:3}},
akA:{h:'akuma',s:'armor',nm:'Hide of the Red Ogre',d:'Heal 12% of the damage you deal to branded enemies',perk:{bheal:.12},bon:{d:4,l:36}},
akB:{h:'akuma',s:'ability',nm:'Mask of the Demon Lord',d:'Brand of Ruin lasts 11 seconds',perk:{bdur:11},bon:{w:3,a:3}},
djW:{h:'djinn',s:'weapon',nm:'Lamp of a Thousand Nights',d:"Genie's Vortex lasts 4.5 seconds and explodes for 30% more",perk:{vt:4.5,vx:1.3},bon:{a:3,w:4}},
djA:{h:'djinn',s:'armor',nm:'Silks of the Endless Sands',d:'Regenerate 2.5 mana per second',perk:{mreg:2.5},bon:{w:4,m:30}},
djB:{h:'djinn',s:'ability',nm:'Sultan Seal',d:'Enemies inside the vortex take 25% more damage',perk:{vamp:1.25},bon:{a:3,x:3}},
ceW:{h:'centaur',s:'weapon',nm:'Javelin of Atalanta',d:'Lance Charge hits 50% harder and lasts longer',perk:{cdm:1.5,cdur:.4},bon:{a:4,s:3}},
ceA:{h:'centaur',s:'armor',nm:'Mantle of the Nemean Lion',d:'Take no damage while charging',perk:{cinv:1},bon:{d:4,s:3}},
ceB:{h:'centaur',s:'ability',nm:'Pipes of Pan',d:'Lance Charge stuns enemies it hits for 1.5 seconds',perk:{cstun:1.5},bon:{w:3,x:4}}};
const PK=['pt','rm','spn','spheal','bdur','vt','vx','cdur','cdm','cstun','bmk','bheal','vamp','pheal','drhi','mreg','cinv'];
function legend(key){const u=UQ[key],it={slot:u.s,tier:8,uq:key,ub:1};decorate(it,u.h);it.nm=u.nm;it.hc=u.h;it.uq=key;it.ub=1;it.bon=Object.assign({},u.bon);return it}
const u4=upd;
upd=function(dt){try{if(P&&scene==='play'&&P.eq){const pk={};for(const s of SLOT){const it=P.eq[s];if(it&&it.uq&&UQ[it.uq]&&P.c&&it.hc===P.c.id)Object.assign(pk,UQ[it.uq].perk)}
 for(const k of PK)P[k]=pk[k];if(P.pheal&&P.parry>0)P.hp=Math.min(mhp(),P.hp+mhp()*P.pheal*dt);if(P.mreg)P.mp=Math.min(mmp(),P.mp+P.mreg*dt)}}catch(e){}return u4.apply(this,arguments)};
if(typeof hitP==='function'){const hp4=hitP;hitP=function(d){try{if(P&&scene==='play'){if(P.cinv&&P.chg>0)d*=0;else if(P.drhi&&P.hp>mhp()*.6)d*=1-P.drhi}}catch(e){}return hp4.call(this,d)}}
if(typeof bossDeath==='function'&&typeof dr!=='undefined'&&typeof note==='function'){const bd4=bossDeath;bossDeath=function(e){const r=bd4.apply(this,arguments);
 try{if(P&&P.c&&e&&Math.random()<.05){const ks=Object.keys(UQ).filter(k=>UQ[k].h===P.c.id);if(ks.length){const it=legend(ks[Math.random()*ks.length|0]);dr.push({x:e.x+10,y:e.y+12,t:'bag',items:[it],col:'white',l:240});note('LEGENDARY: '+it.nm)}}}catch(x){}return r}}
if(globalThis.LOOT&&typeof LOOT.lines==='function'){const l0=LOOT.lines;LOOT.lines=function(it){const o=l0.apply(this,arguments)||[];if(it&&it.uq&&UQ[it.uq]){o.push(['LEGENDARY: '+UQ[it.uq].d,'#ffb040'])}return o}}
globalThis.HEROES4={UQ,TN,legend,skins:SK,ids:IDS};
})();
