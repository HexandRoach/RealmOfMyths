// heroes3.js (1.0.81): five new heroes to unlock. Shaolin Monk (fist fighter), Shieldmaiden, Akuma, Djinn and Centaur, each with its own weapon, ability, look, three skins and class gear sigil. Everything is added after the other heroes load, and a hero that fails to build is simply left out.
(function(){'use strict';
if(typeof CL==='undefined'||typeof WPN==='undefined'||typeof mir!=='function'||typeof HEROW==='undefined'||typeof COSF==='undefined'||typeof BAL==='undefined'||typeof BAL.tgt!=='function'||typeof NEWAB==='undefined'||typeof wl!=='function'||typeof hurt!=='function'||typeof upd!=='function'||typeof drawWeapon!=='function'||typeof clearAll!=='function')return;
const P1=(a,u,v,c)=>a.push([u,v,c]);
const LN=(px,x0,y0,x1,y1,c)=>{x0=Math.round(x0);y0=Math.round(y0);x1=Math.round(x1);y1=Math.round(y1);const dx=Math.abs(x1-x0),dy=Math.abs(y1-y0),sx=x0<x1?1:-1,sy=y0<y1?1:-1;let e=dx-dy;for(let i=0;i<80;i++){px(x0,y0,typeof c=='function'?c(i):c);if(x0==x1&&y0==y1)break;const e2=2*e;if(e2>-dy){e-=dy;x0+=sx}if(e2<dx){e+=dx;y0+=sy}}};
const EL=(px,cx,cy,rx,ry,f)=>{for(let y=Math.floor(cy-ry);y<=Math.ceil(cy+ry);y++)for(let x=Math.floor(cx-rx);x<=Math.ceil(cx+rx);x++){const d=((x-cx)/rx)**2+((y-cy)/ry)**2;if(d<=1){const c=f(x,y,d);if(c)px(x,y,c)}}};

// ---- weapons
WPN.fist={r:2.6,v:220,n:2,sp:.16,sz:5,pi:1,wv:0,wf:.78};
WPN.valspear={r:6.4,v:270,n:1,sp:0,sz:4,pi:1,wv:0,wf:1.08};
WPN.kanabo={r:2.9,v:200,n:1,sp:0,sz:7,pi:1,wv:0,wf:1.25};
WPN.lamp={r:6,v:225,n:2,sp:.22,sz:4,pi:0,wv:0,wf:.9};
WPN.javelin={r:7.6,v:300,n:1,sp:0,sz:3,pi:1,wv:0,wf:.98};
try{Object.assign(WN,{fist:'Iron Wraps',valspear:'Maiden Spear',kanabo:'Kanabo',lamp:'Lamp',javelin:'Javelin'})}catch(e){}
try{['fist','kanabo'].forEach(t=>MELEE.add(t))}catch(e){}
try{WEAPONFX.PR.punch=function(g,b,age,st,a){const ca=Math.cos(a),sa=Math.sin(a),aim=Math.atan2(P.ay,P.ax),da=Math.atan2(Math.sin(a-aim),Math.cos(a-aim)),side=da>=0?1:-1,sx=P.x-sa*3*side,sy=P.y-3+ca*3*side,dx=b.x-sx,dy=b.y-sy,len=Math.hypot(dx,dy)||1;
 g.save();g.lineCap='round';
 g.globalAlpha=.35;g.strokeStyle='#ffffff';g.lineWidth=1;for(let i=1;i<=3;i++){g.beginPath();g.moveTo(b.x-ca*(5+i*3)-sa*(i-2)*2,b.y-sa*(5+i*3)+ca*(i-2)*2);g.lineTo(b.x-ca*(9+i*4)-sa*(i-2)*2,b.y-sa*(9+i*4)+ca*(i-2)*2);g.stroke()}g.globalAlpha=1;
 g.strokeStyle='#e0781a';g.lineWidth=3.2;g.beginPath();g.moveTo(sx,sy);g.lineTo(sx+dx*.62,sy+dy*.62);g.stroke();
 g.strokeStyle='#efe6cc';g.lineWidth=3.2;g.beginPath();g.moveTo(sx+dx*.62,sy+dy*.62);g.lineTo(b.x-ca*3,b.y-sa*3);g.stroke();
 g.translate(b.x,b.y);g.rotate(a);g.fillStyle='#15101c';g.fillRect(-3,-3.5,7,7);g.fillStyle='#e8b888';g.fillRect(-2,-2.5,5,5);g.fillStyle='#c8946a';g.fillRect(-2,1.5,4,1);g.fillStyle='#ffffff';g.fillRect(2,-2.5,1,5);g.fillStyle='#ffd23a';g.fillRect(3,-1,1,2);
 g.restore()}}catch(e){}
try{const S=WEAPONFX.SHAPE;S.fist='punch';S.valspear='arrow';S.kanabo='spin_axe';S.lamp='orb';S.javelin='arrow'}catch(e){}
const wl3=wl;
wl=function(t,gc){const a=[];
 switch(t){
  case'fist':for(let u=1;u<=4;u++)for(let v=-1;v<=1;v++)P1(a,u,v,(u+v)%2?'#e8e0c8':'#cfc6a8');P1(a,5,0,'#e8e0c8');P1(a,5,-1,gc);P1(a,5,1,gc);P1(a,0,-1,'#a01818');P1(a,0,1,'#a01818');return a;
  case'valspear':for(let u=-3;u<=9;u++)P1(a,u,0,'#c8a060');for(let v=-2;v<=2;v++)P1(a,10,v,Math.abs(v)==2?gc:'#e8f0f8');P1(a,11,0,'#ffffff');P1(a,12,0,'#ffffff');P1(a,13,0,gc);P1(a,1,-1,gc);P1(a,1,1,gc);return a;
  case'kanabo':for(let u=-2;u<=4;u++)P1(a,u,0,'#6a4a2a');for(let u=5;u<=10;u++)for(let v=-2;v<=2;v++)P1(a,u,v,(u+v)%3==0?'#c8c8d0':'#2a2a36');P1(a,10,-2,gc);P1(a,10,2,gc);P1(a,7,0,gc);return a;
  case'lamp':for(let u=1;u<=5;u++)for(let v=-1;v<=1;v++)P1(a,u,v,(u+v)%2?'#ffd23a':'#e8b020');for(let u=6;u<=8;u++)P1(a,u,0,'#ffd23a');P1(a,9,0,gc);P1(a,10,0,'#ffffff');P1(a,10,-1,gc);P1(a,10,1,gc);P1(a,0,2,'#e8b020');P1(a,-1,2,'#e8b020');P1(a,0,3,'#e8b020');return a;
  case'javelin':for(let u=-3;u<=9;u++)P1(a,u,0,'#a0783a');P1(a,-3,-1,gc);P1(a,-3,1,gc);P1(a,-2,-1,gc);P1(a,-2,1,gc);for(let u=10;u<=12;u++)P1(a,u,0,'#e8f0f8');P1(a,10,-1,'#e8f0f8');P1(a,10,1,'#e8f0f8');P1(a,13,0,'#ffffff');return a}
 return wl3(t,gc)};
// ---- heroes
const PTc=(n,c,c2)=>(d,px,sy)=>{try{PT[n](d,px,sy,c,c2)}catch(e){}};
const HER=[
{id:'monk',n:'Shaolin Monk',role:'Martial Artist',o:'Chinese',cost:1000,req:[['kensei',18],['wukong',14]],wn:'Iron Wraps',col:'#ffd23a',ab:{n:'Counter Palm',mp:40,k:'counter'},st:[700,320,68,35,68,74,45,52],w:'fist',arm:'leather',abf:'cloak',pal:['#e8b888','#e0781a','#a01818'],
 head:['........','.....aaa','....aaaa','..aaaaaa','.aaaaaaa','.acccccc','.aaaykaa','..aaaaaa','...aaaaa','....aabb'],body:['.bbaaaaa','.bbaaaaa','.bbbabbb','..cccccc','..bbbbbb','..aa.aa.'],
 f:(d,px,sy)=>{const B='#7a3a1a',G='#ffd23a',R='#d02020',W='#efe6cc',W2='#c8bc98',O='#e0781a',O2='#a8480e',O3='#f09a3a';
 if(d!='up'){px(7,4,R);px(8,4,R);sy(1,7,G);sy(1,8,G);
  // wide sleeves and wrapped fists
  for(let y=10;y<=13;y++){sy(1,y,y%2?O:O3);if(y>=11)sy(0,y,O2)}
  for(let y=13;y<=15;y++){sy(0,y,y==15?W2:W);sy(1,y,W)}
  // crossed lapels and beads
  LN(px,5,9,7,13,O2);LN(px,10,9,8,13,O2);
  [[4,10],[4,11],[5,12],[6,13],[7,13],[8,13],[9,13],[10,12],[11,11],[11,10]].forEach(p=>px(p[0],p[1],B));px(7,14,G);px(8,14,G);px(7,15,G);px(8,15,G)}
 else{for(let y=10;y<=14;y++){sy(1,y,y%2?O:O3);sy(0,y,O2)}for(let y=13;y<=15;y++){sy(0,y,W);sy(1,y,W2)}
  for(let y=9;y<=15;y++){px(7,y,O2);px(8,y,O2)}LN(px,3,10,12,10,B);px(7,9,G);px(8,9,G)}
 if(d=='side'){for(let y=10;y<=14;y++)px(11,y,O2)}},
 skins:[['Iron Fist',['#d8a878','#5a5a66','#ffd23a'],[['scarf','#ffd23a'],['shoulders','#9a9aa8']]],['Wind Master',['#f0d0a8','#3a7ab0','#ffffff'],[['aura','#bfe6ff'],['scarf','#ffffff']]],['Dragon Disciple',['#e8b888','#a01818','#ffd23a'],[['aura','#ff8a30'],['runes','#ffd23a'],['shoulders','#ffd23a']]]],sig:['#ffb040',['..#..','.###.','#.#.#','.###.','#...#']]},
{id:'shieldmaiden',n:'Shieldmaiden',role:'Spearmaiden',o:'Norse',cost:1050,req:[['skald',18],['huntress',16]],wn:'Spear of the Chosen',col:'#bfe6ff',ab:{n:'Rain of Spears',mp:50,k:'spears'},st:[740,300,72,40,60,58,55,55],w:'valspear',arm:'heavy',abf:'shield',pal:['#f0d0b0','#9fb4d8','#ffd23a'],
 head:['........','...bbbbb','..bbbbbb','.bbbbbbb','.bcccccc','.aaaaaaa','.aaaykaa','..aaaaaa','...aaaaa','....aabb'],body:['ccbbbbbb','cbbbbbbb','.bbbccbb','..cccccc','..bbbbbb','..bb.bb.'],
 f:(d,px,sy)=>{const Y='#f2d060',Y2='#c8982a',W='#ffffff',S='#e8f4ff',S2='#b8c8e8',BR='#8a5a2a',BR2='#6a4018',ST='#c0c8d8',G='#ffd23a',BL='#3a5aa8',BL2='#6a8ad8';
 // braids attached to the helm sides
 for(let y=5;y<=13;y++){sy(1,y,(y>>1)%2?Y:Y2);if(y>8)sy(0,y,(y>>1)%2?Y2:Y)}sy(0,14,Y2);sy(1,14,Y);
 // helm wings: feathers fanning out of the helm
 [[1,2,W],[1,1,S],[0,1,W],[0,0,S],[-1,0,W],[-1,-1,S],[-2,-1,W],[-2,-2,S2],[-3,-2,S],[0,2,S2],[-1,1,S2],[-2,0,S2],[-3,-1,S2],[-4,-2,S2]].forEach(p=>sy(p[0],p[1],p[2]));
 if(d=='up'){for(let y=10;y<=15;y++)for(let x=2;x<=13;x++)px(x,y,(x+y)%6?BL:BL2);for(let x=2;x<=13;x+=3)px(x,15,G);
  for(let y=6;y<=12;y++){sy(-1,y,S);sy(-2,y,y%2?W:S2)}}
 else if(d!='side'){EL(px,-1,12,3.4,3.8,(x,y,dd)=>dd>.7?ST:dd<.14?G:((x+y)%4==0?BR2:BR));px(-1,12,G);
  for(let y=9;y<=15;y++)px(2,y,ST);for(let y=8;y<=11;y++){px(14,y,S);px(15,y+(y>9?0:0),S2)}px(16,7,S2)}
 else{EL(px,2,12,2,3.8,(x,y,dd)=>dd>.6?ST:BR);for(let y=4;y<=10;y++)px(12,y,S2)}
 px(7,3,G);px(8,3,G);px(7,2,W);px(8,2,W)},
 skins:[['Hildr',['#f0d0b0','#7a6a5a','#c0c8d0'],[['helm','#c0c8d0','#8a94a4'],['shoulders','#c0c8d0']]],['Einherjar',['#e8c8a0','#2a3a6a','#ffd23a'],[['wingedhelm','#ffd23a','#ffffff'],['cape','#2a3a6a','#1a2a4a']]],['Rime Maiden',['#e8f4ff','#6a8ac8','#ffffff'],[['icicles','#ffffff'],['aura','#bfe6ff'],['wings','#bfe6ff','#ffffff']]]],sig:['#bfe6ff',['#...#','.#.#.','..#..','..#..','.###.']]},
{id:'akuma',n:'Akuma',role:'Brawler',o:'Japanese',cost:1100,req:[['minotaur',18],['shinobi',16]],wn:'Kanabo of Ruin',col:'#ff5a3a',ab:{n:'Brand of Ruin',mp:45,k:'brand'},st:[840,240,70,48,42,48,62,40],w:'kanabo',arm:'heavy',abf:'totem',pal:['#d04444','#2a2a38','#ffd23a'],
 head:['........','..bbbbbb','.bbbbbbb','.bbaaaaa','.aaaaaaa','.aaaykaa','.aaaaaaa','..aawaaa','...aaaaa','....aaaa'],body:['aaaaaaaa','aaaaaaaa','.aaaaaaa','..bbbbbb','..bbbbbb','..aa.aa.'],
 f:(d,px,sy)=>{const V='#f2e8c8',V2='#c8b888',G='#ffd23a',K='#15101c',Y='#ffd23a',H='#1a1a28';
 // big curved horns and hair spikes, all attached to the head
 [[3,1],[3,0],[2,-1],[2,-2],[1,-3],[1,-4],[0,-5]].forEach((p,i)=>{sy(p[0],p[1],i<5?(i%2?V:V2):G);sy(p[0]+1,p[1],V2)});sy(1,-5,G);
 [[4,0],[5,-1],[6,-1],[7,-2],[5,0],[6,0]].forEach(p=>sy(p[0],p[1],H));
 // shoulder spikes
 [[1,9],[0,8],[0,9],[-1,8],[1,10]].forEach((p,i)=>sy(p[0],p[1],i%2?'#c8c8d4':'#8a8a98'));
 if(d!='up'){for(let x=4;x<=11;x++){px(x,13,x%2?Y:K);px(x,14,x%2?K:Y)}
  for(let y=9;y<=12;y++){sy(0,y,y%2?G:'#c8982a')}sy(1,13,G);
  sy(5,8,'#ffffff');sy(4,9,'#ffffff');[[2,5],[3,5]].forEach(p=>sy(p[0],p[1],'#8a1a1a'));
  for(let y=10;y<=12;y++){px(6,y,'#a01818');px(9,y,'#a01818')}}
 else{for(let x=3;x<=12;x++){px(x,13,x%2?Y:K);px(x,14,x%2?K:Y)}for(let y=4;y<=11;y+=2){sy(4,y,H);sy(3,y+1,H)}}},
 skins:[['Azure Fiend',['#3a7ad8','#1a1a30','#ffd23a'],[['oni','#ffffff'],['aura','#7ac0ff']]],['Ashen Fiend',['#8a8a94','#2a2a30','#ff6a20'],[['oni','#ff6a20'],['flames','#ff6a20','#ffd23a']]],['Jade Fiend',['#3aa868','#0a2a1a','#c8ff9a'],[['oni','#e8ffd0'],['runes','#c8ff9a'],['shoulders','#c8ff9a']]]],sig:['#ff6a4a',['#.#.#','.###.','#####','.#.#.','#...#']]},
{id:'djinn',n:'Djinn',role:'Genie',o:'Arabian',cost:1200,req:[['caller',19],['anubis',16]],wn:'Lamp of Wishes',col:'#8a6aff',ab:{n:"Genie's Vortex",mp:55,k:'vortex'},st:[640,420,72,22,62,62,40,78],w:'lamp',arm:'robe',abf:'spell',pal:['#4ab0f0','#4a2aa8','#ffd23a'],
 head:['.......c','....bbbb','...bbbbb','..bbbbbb','..bbbcbb','.aaaaaaa','.aaaykaa','..aaaaaa','...aaaaa','....aaaa'],body:['.ccaaaaa','ccbaaaaa','.bbbcbbb','..bbbbbb','...bbbbb','....bbbb'],
 f:(d,px,sy)=>{const G='#ffd23a',G2='#c8982a',P='#6a4ad8',P2='#4a2aa8',W='#ffffff',C='#8affff',K='#2a1a7a';
 // turban plume
 LN(px,8,0,9,-3,W);LN(px,9,-3,11,-5,'#ffe680');LN(px,9,-2,10,-4,G);px(8,0,G);
 if(d!='up'){[[7,9],[8,9],[7,10],[8,10],[7,11],[5,8],[4,8],[10,8],[11,8]].forEach(p=>px(p[0],p[1],K));sy(2,7,G);sy(2,8,G2);
  for(let y=10;y<=12;y++){sy(1,y,y==11?G2:G);sy(0,y,y==11?G:G2)}
  sy(6,11,G);sy(7,12,C);px(7,12,C);px(8,12,C)}
 else{for(let y=10;y<=12;y++){sy(1,y,G);sy(0,y,G2)}}
 // the smoke tail swoops up one side, joined to the body
 const sm=(x,y,i)=>px(x,y,i%3==0?W:i%3==1?P:P2);
 [[3,15],[2,15],[1,15],[0,14],[-1,13],[-1,12],[-1,11],[0,10]].forEach((p,i)=>{sm(p[0],p[1],i);sm(p[0]+1,p[1]+1,i+1)});px(0,9,C);px(0,8,W);
 [[12,15],[13,15],[14,14],[14,13]].forEach((p,i)=>{sm(p[0],p[1],i);sm(p[0]-1,p[1]+(p[1]<15?1:0),i+1)})},
 skins:[['Fire Djinn',['#e8603a','#6a1a10','#ffd23a'],[['flames','#ff8a20','#ffd23a'],['aura','#ffb060']]],['Storm Djinn',['#a8c8f8','#2a3a7a','#ffee44'],[['aura','#ffee44'],['runes','#ffee44']]],['Sand Djinn',['#e8c888','#8a5a22','#fff0b0'],[['hood','#8a5a22','#5a3a12'],['aura','#fff0b0']]]],sig:['#8a6aff',['.###.','#...#','..##.','.....','..#..']]},
{id:'centaur',n:'Centaur',role:'Lancer',o:'Greek',cost:1150,req:[['huntress',17],['dryad',15]],wn:'Centaur Javelin',col:'#b8e860',ab:{n:'Lance Charge',mp:40,k:'charge'},st:[720,300,66,30,80,66,45,50],w:'javelin',arm:'leather',abf:'totem',pal:['#e8b888','#8a5a2a','#3a7a3a'],
 head:['........','...bbbbb','..bbbbbb','.bbbbbbb','.bbaaaaa','.aaaaaaa','.aaaykaa','..aaaaaa','...aaaaa','....aaab'],body:['.ccaaaaa','.caaaaaa','bbbbbbbb','bbcccccc','bbbbbbbb','kk.kk.kk'],
 f:(d,px,sy)=>{const M='#3a2210',M2='#5a3a1a',G='#ffd23a',L='#4a9a3a',L2='#7acb5a',Q='#6a4a2a',J='#a0783a',T='#e8f0f8';
 for(let x=3;x<=12;x++)px(x,2+((x%2)?0:1),(x%3)?L:L2);px(7,1,L2);px(8,1,L2);
 // mane down the neck
 for(let y=4;y<=9;y++){px(2,y,M2);px(13,y,M2)}px(1,6,M);px(14,6,M);
 if(d=='up'){for(let y=11;y<=15;y++){px(7,y,M);px(8,y,M2);px(6,y,M2);px(9,y,M)}
  EL(px,12,8,1.8,3.6,(x,y,dd)=>dd>.6?M:Q);for(let k=0;k<3;k++){LN(px,4+k,10,3+k,5,J);px(3+k,4,T)}}
 else if(d=='side'){LN(px,3,11,1,13,M);LN(px,1,13,0,15,M2);LN(px,2,13,1,15,M);px(0,15,M)}
 else{LN(px,1,11,0,13,M);LN(px,0,13,-1,15,M2);LN(px,0,12,-1,14,M);LN(px,14,11,15,13,M);LN(px,15,13,16,15,M2);LN(px,15,12,16,14,M);
  for(let x=4;x<=11;x++)px(x,12,G);px(6,11,G);px(9,11,G)}},
 skins:[['Chiron',['#f0d0b0','#d8d0c0','#ffd23a'],[['laurel','#6aaa3a'],['cape','#ffd23a','#c08a20']]],['Wildmane',['#c8a070','#3a2a1a','#8aca4a'],[['leaves','#8aca4a','#5a9a3a'],['antlers','#5a3a1a']]],['Starlit',['#c8d0f8','#2a3060','#ffe890'],[['halo','#ffe890'],['aura','#ffe890'],['cape','#2a3060','#1a2048']]]],sig:['#b8e860',['..#..','.###.','#.#.#','..#..','.#.#.']]}
];
const V=(h,b)=>h.length==10&&b.length==6&&h.concat(b).every(r=>r.length==8&&/^[.abchkywr]+$/.test(r));
const have=new Set(CL.map(c=>c.id));
for(const h of HER){try{
 if(have.has(h.id)||!V(h.head,h.body))continue;
 const w=WPN[h.w],c={id:h.id,n:h.n,role:h.role,o:h.o,cost:h.cost,req:h.req,hp:0,spd:1,dmg:0,rate:0,wn:h.wn,sh:{n:1,sp:0,v:200,rg:100,col:h.col,sz:3},ab:h.ab};
 c.st=h.st;c.wt=h.w;c.wr=1;c.rate=1.5+6.5*.35*h.st[5]/75;
 c.sh=Object.assign({},c.sh,{n:w.n,sp:w.sp,v:w.v,rg:w.r*16,sz:w.sz,pi:w.pi,wv:w.wv});
 c.hp=Math.round(h.st[0]*.3*.8);c.spd=1;
 const rate=(1.5+6.5*c.st[5]/75)*c.wr;c.wd=Math.max(1,Math.round(BAL.tgt(c)/(rate*(.5+c.st[2]/50)*1.98*c.sh.n)));c.dmg=c.wd;
 CL.push(c);HEROW.add(h.id);HWT[h.id]=h.w;ARM[h.id]=h.arm;ABF[h.id]=h.abf;COL[h.id]=h.pal;HEAD[h.id]=h.head;ART[h.id]=mir(h.head.concat(h.body));COSF[h.id]=h.f;
 if(typeof SKB!=='undefined'&&typeof SKP!=='undefined')SKB[h.id]=h.skins.map((s,i)=>({id:h.id+':'+i,n:s[0],p:s[1],x:s[2],w:0,nb:0,price:SKP[i],kind:'sk'+(i+1)}));
 try{if(globalThis.GEARCLASS&&GEARCLASS.G)GEARCLASS.G[h.id]=h.sig}catch(e){}
}catch(e){try{globalThis.SAFE&&SAFE.rec('heroes3 '+h.id,e)}catch(x){}}}
try{for(const k in SP)delete SP[k];for(const k in FL)delete FL[k]}catch(e){}
// ---- abilities (each one works in a way no other hero's ability does)
const SPEARS=[],VORT=[];
NEWAB.counter=function(){P.parry=P.pt||2.6;fxr.push({x:P.x,y:P.y,r:34,l:.3});burst(P.x,P.y,'#ffd23a',14,70,2)};
NEWAB.spears=function(){const a=Math.atan2(P.ay,P.ax),D=dmgP()*apP()*1.7,cx=P.x+Math.cos(a)*110,cy=P.y+Math.sin(a)*110;
 for(let i=0,N=P.spn||12;i<N;i++){const r=Math.sqrt(Math.random())*58,t=Math.random()*6.283;SPEARS.push({x:cx+Math.cos(t)*r,y:cy+Math.sin(t)*r,t:.3+i*.09,t0:.3+i*.09,D})}
 fxr.push({x:cx,y:cy,r:58,l:.4});burst(cx,cy,'#bfe6ff',12,60,2)};
NEWAB.brand=function(){let c=0;const until=T+(P.bdur||7);en.forEach(e=>{if(!e.dead&&dist(e,P)<170){e.mk=until;c++}});fxr.push({x:P.x,y:P.y,r:170,l:.4});burst(P.x,P.y,'#ff3a2a',22,110,2);if(!c)P.mp=Math.min(mmp(),P.mp+Math.round(P.c.ab.mp*.5))};
NEWAB.vortex=function(){const a=Math.atan2(P.ay,P.ax);VORT.push({x:P.x+Math.cos(a)*120,y:P.y+Math.sin(a)*120,t:P.vt||3,k:0,D:dmgP()*apP()*(P.vx||1)});fxr.push({x:P.x,y:P.y,r:30,l:.3});burst(P.x,P.y,'#8a6aff',14,70,2)};
NEWAB.charge=function(){P.chg=P.cdur||.3;P.ca=Math.atan2(P.ay,P.ax);P.cD=dmgP()*apP()*1.6*(P.cdm||1);P.cid=(P.cid||0)+1;burst(P.x,P.y,'#b8e860',14,80,2)};
const hu3=hurt;
hurt=function(e,d){if(e&&P&&d>=1){if(e.mk>T){d*=(P.bmk||1.35);if(P.bheal)P.hp=Math.min(mhp(),P.hp+d*P.bheal)}if(P.vamp&&VORT.length&&VORT.some(v=>dist(e,v)<120))d*=P.vamp}return hu3.call(this,e,d)};
const ca3=clearAll;
clearAll=function(){SPEARS.length=0;VORT.length=0;if(P){P.parry=0;P.chg=0}return ca3.apply(this,arguments)};
const up3=upd;
upd=function(dt){
 if(P&&scene=='play'){
  if(P.parry>0){P.parry-=dt;for(const b of eb){if(b.life>0&&Math.hypot(b.x-P.x,b.y-P.y)<30){bul(pb,b.x,b.y,Math.atan2(-b.vy,-b.vx),230,Math.max((b.d||0)*(P.rm||1.6),dmgP()),{rg:240,col:'#ffd23a',sz:4,pi:0});b.life=0}}}
  if(P.chg>0){P.chg-=dt;const s=320*dt,ca=Math.cos(P.ca),sa=Math.sin(P.ca);mv(P,ca*s,sa*s,4);
   for(const e of en){if(e.dead||e._cg===P.cid||dist(e,P)>24)continue;e._cg=P.cid;hurt(e,P.cD);if(!e.boss){mv(e,ca*22,sa*22,e.r||5);if(P.cstun)e.st=Math.max(e.st||0,P.cstun)}burst(e.x,e.y,'#b8e860',8,60,2)}}
  for(let i=SPEARS.length-1;i>=0;i--){const s=SPEARS[i];s.t-=dt;if(s.t<=0){SPEARS.splice(i,1);for(const e of en)if(!e.dead&&dist(e,s)<22){hurt(e,s.D);if(P.spheal)P.hp=Math.min(mhp(),P.hp+mhp()*P.spheal)}burst(s.x,s.y,'#dff0ff',6,60,2)}}
  for(let i=VORT.length-1;i>=0;i--){const v=VORT[i];v.t-=dt;v.k-=dt;const tick=v.k<=0;if(tick)v.k=.5;
   for(const e of en){if(e.dead||e.boss)continue;const d=dist(e,v);if(d<120&&d>4){const a=Math.atan2(v.y-e.y,v.x-e.x);mv(e,Math.cos(a)*75*dt,Math.sin(a)*75*dt,e.r||5)}if(tick&&d<70)hurt(e,v.D*.25)}
   if(v.t<=0){VORT.splice(i,1);for(const e of en)if(!e.dead&&dist(e,v)<70)hurt(e,v.D*2.6);fxr.push({x:v.x,y:v.y,r:70,l:.4});burst(v.x,v.y,'#c8b0ff',24,110,3)}}}
 up3(dt)};
const dw3=drawWeapon;
drawWeapon=function(){dw3();if(!P||scene!='play')return;ctx.save();
 if(P.parry>0){ctx.strokeStyle='rgba(255,210,58,'+(.55+.3*Math.sin(T*14))+')';ctx.lineWidth=2;ctx.beginPath();ctx.arc(P.x,P.y-2,18,0,7);ctx.stroke();ctx.strokeStyle='rgba(255,240,170,.5)';ctx.lineWidth=1;ctx.beginPath();ctx.arc(P.x,P.y-2,13,0,7);ctx.stroke()}
 for(const s of SPEARS){const p=Math.max(0,s.t),k=1-p/s.t0;ctx.strokeStyle='rgba(255,90,70,'+(.25+.4*k)+')';ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(s.x,s.y,9*k+2,4*k+1,0,0,7);ctx.stroke();ctx.strokeStyle='#e8f4ff';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(s.x,s.y-p*260);ctx.lineTo(s.x,s.y-p*260+12);ctx.stroke();ctx.fillStyle='#ffffff';ctx.fillRect(s.x-1,s.y-p*260+12,2,3)}
 for(const v of VORT){const k=Math.max(0,v.t/3);for(let r=0;r<4;r++){ctx.strokeStyle='rgba(150,110,255,'+(.55-r*.1)+')';ctx.lineWidth=2;ctx.beginPath();ctx.arc(v.x,v.y,14+r*16+(1-k)*4,T*4+r*1.6,T*4+r*1.6+3.4);ctx.stroke()}ctx.fillStyle='rgba(30,10,70,.7)';ctx.beginPath();ctx.arc(v.x,v.y,9,0,7);ctx.fill()}
 for(const e of en){if(e.dead||!(e.mk>T))continue;ctx.strokeStyle='rgba(255,60,40,'+(.6+.3*Math.sin(T*8))+')';ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(e.x,e.y,(e.r||6)+4,0,7);ctx.stroke();ctx.beginPath();ctx.moveTo(e.x-3,e.y-(e.r||6)-9);ctx.lineTo(e.x+3,e.y-(e.r||6)-9);ctx.lineTo(e.x,e.y-(e.r||6)-4);ctx.closePath();ctx.fillStyle='#ff3a2a';ctx.fill()}
 ctx.restore()};
globalThis.HEROES3={ids:HER.map(h=>h.id),added:()=>HER.filter(h=>CL.some(c=>c.id===h.id)).map(h=>h.id)};
})();
