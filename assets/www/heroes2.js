// heroes2.js: free Minotaur and Medusa, grindier hero costs, and four new heroes (Monkey King, Anansi, Obsidian Priest, Naga Queen) with unique abilities and skins.
(function(){
'use strict';
// ---- starting heroes and grind
const FREE=new Set(['goblin','skeleton','minotaur','medusa']);
for(const c of CL){if(FREE.has(c.id)){c.cost=0;c.req=[];continue}c.cost=Math.round(c.cost*2.2/10)*10;c.req=c.req.map(r=>[r[0],Math.min(20,r[1]+3)])}
for(const id of['minotaur','medusa'])if(!save.un.includes(id))save.un.push(id);
try{store()}catch(e){}
// ---- new weapons
WPN.jingu={r:3.4,v:230,n:1,sp:0,sz:5,pi:1,wv:0,wf:1.15};
WPN.webcast={r:5.6,v:220,n:3,sp:.2,sz:3,pi:0,wv:0,wf:.85};
WPN.macuahuitl={r:2.7,v:200,n:4,sp:.4,sz:5,pi:1,wv:0,wf:1.3};
WPN.cobra={r:6.2,v:240,n:2,sp:.14,sz:4,pi:1,wv:0,wf:.95};
Object.assign(WN,{jingu:'Jingu Staff',webcast:'Silk Loom',macuahuitl:'Obsidian Club',cobra:'Fang Staff'});
MELEE.add('jingu');MELEE.add('macuahuitl');
const wl2=wl;
wl=function(t,gc){const a=[],P1=(u,v,c)=>a.push([u,v,c]);
 switch(t){
 case'jingu':for(let u=-3;u<=11;u++)P1(u,0,(u+3)%4==0?'#ffd23a':'#a01818');P1(11,0,'#ffd23a');P1(5,-1,gc);return a;
 case'webcast':[[2,-3],[3,-2],[4,-1],[4,0],[4,1],[3,2],[2,3]].forEach(p=>P1(p[0],p[1],'#e8e8f0'));for(let v=-3;v<=3;v++)P1(1,v,'#c8c8d8');for(let u=2;u<=4;u++)P1(u,0,gc);P1(5,0,'#ffffff');return a;
 case'macuahuitl':for(let u=-1;u<=2;u++)P1(u,0,'#6a3a1a');for(let u=3;u<=10;u++){P1(u,0,'#5a3a1a');P1(u,-1,u%2?'#111118':'#3a3a58');P1(u,1,u%2?'#3a3a58':'#111118')}P1(11,0,'#111118');P1(3,0,gc);return a;
 case'cobra':for(let u=-1;u<=8;u++)P1(u,Math.round(Math.sin(u*.9)*1.2),'#2fb08a');for(let v=-2;v<=2;v++)P1(8,v,'#0f4a3a');P1(9,0,'#2fb08a');P1(9,-1,'#ffd23a');P1(9,1,gc);P1(10,0,'#ffd23a');return a}
 return wl2(t,gc)};
// ---- art helpers
const LN=(px,x0,y0,x1,y1,c)=>{x0=Math.round(x0);y0=Math.round(y0);x1=Math.round(x1);y1=Math.round(y1);const dx=Math.abs(x1-x0),dy=Math.abs(y1-y0),sx=x0<x1?1:-1,sy=y0<y1?1:-1;let e=dx-dy;for(let i=0;i<80;i++){px(x0,y0,typeof c=='function'?c(i):c);if(x0==x1&&y0==y1)break;const e2=2*e;if(e2>-dy){e-=dy;x0+=sx}if(e2<dx){e+=dx;y0+=sy}}};
const EL=(px,cx,cy,rx,ry,f)=>{for(let y=Math.floor(cy-ry);y<=Math.ceil(cy+ry);y++)for(let x=Math.floor(cx-rx);x<=Math.ceil(cx+rx);x++){const d=((x-cx)/rx)**2+((y-cy)/ry)**2;if(d<=1){const c=f(x,y,d);if(c)px(x,y,c)}}};
const WK=o=>(d,px,sy)=>{
 const pl=(pts,mir)=>{let x=pts[0][0],y=pts[0][1];for(let i=1;i<pts.length;i++){const q=pts[i];LN(px,mir?15-x:x,y,mir?15-q[0]:q[0],q[1],j=>(i+j)%3==2?o.p2:o.p1);x=q[0];y=q[1]}const tx=mir?15-x:x;px(tx,y,o.pt);px(tx,y-1,o.pt)};
 if(d=='side'){pl([[6,1],[4,-1],[1,-2],[-1,-5],[-1,-8]],0);pl([[7,0],[6,-3],[4,-6]],0);LN(px,3,13,1,12,o.tail);LN(px,1,12,0,9,o.tail);LN(px,0,9,2,7,o.tail);px(2,6,o.pt);LN(px,3,3,3,15,j=>j%4<2?o.s1:o.s2)}
 else{pl(o.plume,0);pl(o.plume,1);
  if(d=='up'){LN(px,6,3,10,15,j=>j%4<2?o.s1:o.s2);LN(px,7,12,6,14,o.tail);LN(px,6,14,8,15,o.tail)}
  else{LN(px,13,5,13,10,j=>j%4<2?o.s1:o.s2);LN(px,12,14,14,13,o.tail);LN(px,14,13,15,11,o.tail);px(15,10,o.pt)}}
 if(o.more)o.more(d,px,sy)};
const AN=o=>(d,px,sy)=>{
 const leg=(x0,y0,kx,ky,fx,fy,mir)=>{const m=v=>mir?15-v:v;LN(px,m(x0),y0,m(kx),ky,o.leg);LN(px,m(kx),ky,m(fx),fy,o.leg);px(m(kx),ky,o.joint);px(m(fx),fy,o.joint)};
 const L=[[3,9,0,5,-3,9],[3,10,-1,8,-4,13],[3,11,-1,12,-4,15],[4,12,0,15,-2,15]];
 if(d=='side'){for(const l of L)leg(l[0]+1,l[1],l[2]+2,l[3],l[4]+3,l[5],0);EL(px,2.5,12,3.6,3.4,(x,y,dd)=>dd>.7?o.ab2:((x+y)%4==0?o.ab3:o.ab1))}
 else{for(const l of L){leg(l[0],l[1],l[2],l[3],l[4],l[5],0);leg(l[0],l[1],l[2],l[3],l[4],l[5],1)}
  if(d=='up')EL(px,7.5,12.5,4.8,3.6,(x,y,dd)=>dd>.72?o.ab2:((Math.abs(x-7.5)<1.2&&y>10&&y<15)?o.ab3:o.ab1));
  else EL(px,7.5,15,3.5,1.2,()=>o.ab1)}
 if(o.more)o.more(d,px,sy)};
const TZ=o=>(d,px,sy)=>{
 for(let i=0;i<11;i++){const a=-3.1416+.2+i*(3.1416-.4)/10,c=o.fe[i%o.fe.length];LN(px,7.5+Math.cos(a)*6.4,4.2+Math.sin(a)*6.4,7.5+Math.cos(a)*o.len,4.2+Math.sin(a)*o.len,c);px(Math.round(7.5+Math.cos(a)*(o.len+1)),Math.round(4.2+Math.sin(a)*(o.len+1)),o.tip)}
 [[1,9],[0,8],[1,8],[0,7],[-1,7]].forEach(p=>sy(p[0],p[1],o.sh));
 px(4,15,'#c8e8ff');px(5,15,'#ffffff');
 if(o.more)o.more(d,px,sy)};
const NG=o=>(d,px,sy)=>{
 EL(px,7.5,4.5,o.hw,o.hh,(x,y,dd)=>{if(dd<.38)return null;if(x>=3&&x<=12&&y>=3&&y<=9&&dd<.8)return null;if(y>=10&&Math.abs(x-7.5)<=6)return null;return dd>.82?o.rim:((x+y)%4==0?o.h2:o.h1)});
 if(d=='up'){EL(px,4.5,5,1.6,1.8,()=>o.spot);EL(px,10.5,5,1.6,1.8,()=>o.spot);px(4,5,'#000000');px(11,5,'#000000')}
 for(let r=0;r<3;r++)EL(px,7.5,14,7-r*1.4,2.6-r*.5,(x,y)=>Math.floor((x+y*2)/2)%2?o.c1:o.c2);
 EL(px,7.5,13.2,3.2,1.4,()=>o.c3);px(13,12,o.c3);px(14,11,o.c3);px(15,10,o.c3);
 if(o.more)o.more(d,px,sy)};
// ---- the heroes
const NH=[
{id:'wukong',n:'Monkey King',role:'Duelist',o:'Chinese',cost:1000,req:[['kitsune', 19], ['harpy', 17]],wn:'Ruyi Jingu Bang',col:'#ffd23a',ab:{'n': 'Cloud Step', 'mp': 40, 'k': 'cloud'},st:[720, 320, 70, 35, 70, 65, 50, 55],w:'jingu',arm:'leather',abf:'cloak',pal:['#c98a2e', '#5a2e12', '#ffd23a'],head:['........', '.....bbb', '...bbbbb', '..cccccr', '.baaaaaa', 'baaaaaaa', 'baahykhh', 'baaahhhh', '.aaahhkh', '...aaabb'],body:['.ccbcccc', 'ccrrbccc', '.arrrrrr', '..rrccrr', '...bbaab', '..bb.bb.'],f:WK({p1:'#ff4a3a',p2:'#ffffff',pt:'#ffd23a',tail:'#c98a2e',s1:'#ffd23a',s2:'#c02020',plume:[[5,1],[3,-1],[1,-3],[1,-6],[2,-8]]}),skins:[{n:'Equal to Heaven',p:['#d9a441', '#7a1010', '#ffe680'],cs:{h:['.....cc.', '...cccbc', '..ccbbbb', '..cbbbbr', '..cccccc', '.caaaaaa', 'caahykhh', 'caaahhhh', '.aaahhkh', '...aabbc'],b:['cccbbbbb', 'ccbbccbb', '.cbbccbb', '..ccccbb', '.bbbbbbb', '.bb..bbb'],f:(d,px,sy)=>{const G='#ffe680',R='#8a1010',W='#ffffff',cf=k=>k%3==0?G:k%3==1?W:'#ff4a3a';const seg=(pts,m)=>{for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i];LN(px,m?15-a[0]:a[0],a[1],m?15-b[0]:b[0],b[1],j=>cf(i+j));LN(px,(m?15-a[0]:a[0])+(m?-1:1),a[1],(m?15-b[0]:b[0])+(m?-1:1),b[1],j=>cf(i+j+1))}};
 if(d=='side'){seg([[7,3],[4,0],[1,-3],[-1,-7],[0,-10]],0);seg([[6,4],[2,2],[-1,-1],[-3,-4]],0);for(let y=10;y<=15;y++)for(let x=0;x<=4;x++)px(x,y,y==15?G:R)}
 else{seg([[6,3],[3,0],[0,-3],[-2,-7],[-1,-10]],0);seg([[6,3],[3,0],[0,-3],[-2,-7],[-1,-10]],1);seg([[5,4],[1,2],[-2,-1],[-4,-4]],0);seg([[5,4],[1,2],[-2,-1],[-4,-4]],1);
  if(d=='up'){for(let y=10;y<=15;y++)for(let x=3;x<=12;x++)px(x,y,y==15?G:(x+y)%5?R:'#a01818')}else{LN(px,3,10,0,15,R);LN(px,12,10,15,15,R);LN(px,2,10,-1,15,G);LN(px,13,10,16,15,G)}}
 [[1,9],[0,9],[1,10],[0,10],[2,9],[-1,9],[0,8],[1,8]].forEach(p=>sy(p[0],p[1],G));
 for(let x=0;x<=15;x++){px(x,15,x%3?'#fff6d0':'#ffe680');if(x%4<2)px(x,14,'#fff6d0')}}}},{n:'Stone Monkey',p:['#8f9c92', '#3c4a40', '#b6ff7a'],cs:{h:['........', '..bbbbbb', '.bbaaaaa', '.baaaaaa', 'baaaaaaa', 'baabaaaa', 'baaaykaa', 'baaabaaa', '.aaabkbb', '..aabbbb'],b:['aaaaaaaa', 'abkaaaba', 'abaakaaa', '.baaaabb', '.abbbbab', '.bb..bbb'],f:(d,px,sy)=>{const S='#8f9c92',D='#3c4a40',G='#b6ff7a',M='#6aa84a';const rock=(cx,cy,r)=>EL(px,cx,cy,r,r*.85,(x,y,dd)=>dd>.7?D:(x+y)%3==0?'#a8b4aa':S);
 rock(0,9,3);rock(15,9,3);rock(-3,4,2);rock(18,6,2);rock(7,-3,2);
 [[4,10],[5,11],[9,12],[10,13],[6,14]].forEach(p=>px(p[0],p[1],G));LN(px,1,8,2,11,G);LN(px,14,8,13,11,G);
 [[0,8],[1,7],[15,8],[14,7],[7,-4],[8,-2]].forEach(p=>px(p[0],p[1],M));
 if(d=='side'){rock(3,13,2);px(2,12,G)}else if(d=='up'){rock(7,13,2);LN(px,7,11,8,14,G)}}}},{n:'Flame Ape',p:['#2a1a20', '#0a0508', '#ff8a22'],cs:{h:['...c.c..', '..cccc.c', '.cccccbb', '..cbbbbb', '.bbbbbbb', 'baaaaaaa', 'baaayyaa', 'baaabaaa', '.aabbbkb', '..caabbb'],b:['cbbbbbbb', 'cbbcbbbb', '.bbbcbbb', '..bcccbb', '.cbbbbbc', '.cb..bcb'],f:(d,px,sy)=>{const O='#ff8a22',Y='#ffd23a',W='#fff6a0',R='#e0402a';const fl=(x,y,h,w)=>{for(let k=0;k<h;k++){const ww=Math.max(0,Math.round(w*(1-k/h)));for(let i=-ww;i<=ww;i++)px(x+i,y-k,k>h*.7?W:k>h*.4?Y:O)}};
 fl(5,2,6,1);fl(7,0,9,2);fl(10,2,7,1);fl(2,5,5,1);fl(13,5,5,1);
 if(d!='side'){for(let i=0;i<7;i++){LN(px,2,9+i,-2-i%3,6+i*1.3,i%2?O:R);LN(px,13,9+i,17+i%3,6+i*1.3,i%2?O:R)}}else{for(let i=0;i<8;i++)LN(px,3,10+i%4,-3-i,7+i%3,i%2?O:Y)}
 [[-1,13],[16,12],[-2,3],[17,2]].forEach(p=>px(p[0],p[1],W))}}}]},
{id:'anansi',n:'Anansi',role:'Weaver',o:'West African',cost:1100,req:[['shaman', 19], ['revenant', 17]],wn:'Silkcaster Loom',col:'#e8e8f8',ab:{'n': 'Web Snare', 'mp': 45, 'k': 'web'},st:[640, 380, 60, 25, 60, 70, 40, 80],w:'webcast',arm:'robe',abf:'spell',pal:['#c8962e', '#1e1208', '#d83a2a'],head:['........', '.....aaa', '...aaaaa', '..aaaaaa', '..aaayaa', '.aaykaaa', '.aaaaaaa', '..aaaawa', '...aaabb', '....aabb'],body:['.aabbaaa', 'aaabccaa', '.aabcbaa', '..aabbaa', '...aaaba', '..aa.aa.'],f:AN({leg:'#1e1208',joint:'#e8e0c0',ab1:'#c8962e',ab2:'#1e1208',ab3:'#d83a2a'}),skins:[{n:'Kente Weaver',p:['#b87a44', '#1e3a24', '#e8b830'],cs:{h:['........', '....bbbb', '...bbbbb', 'bbbbbbbb', '..aaaaaa', '..aaaaaa', '..aaykaa', '..aaaaaa', '...aaaab', '....aabb'],b:['bcbcbcbc', 'cbcbcbcb', 'bcbcbcbc', 'cbcbcbcb', 'bcbcbcbc', '.bb..bb.'],f:(d,px,sy)=>{const W='#7a4a22',T=['#e8b830','#d83a2a','#ffffff'];
 if(d=='up'){for(let y=4;y<=15;y++){px(3,y,W);px(12,y,W)}for(let x=3;x<=12;x++){px(x,4,W);px(x,15,W)}for(let x=4;x<=11;x++)for(let y=5;y<=14;y++)px(x,y,(x+y)%2?T[x%3]:'#1e3a24')}
 else if(d=='side'){for(let y=2;y<=15;y++){px(2,y,W);px(3,y,W)}for(let y=3;y<=14;y++)px(1,y,T[y%3])}
 else{for(let y=2;y<=9;y++){px(1,y,W);px(14,y,W)}LN(px,1,2,14,2,W);for(let x=2;x<=13;x++)if(x%2)px(x,3,T[x%3])}
 LN(px,13,9,15,13,'#e8e0c0');px(15,13,'#e8b830')}}},{n:'Moon Spinner',p:['#c4d0f4', '#243060', '#fff0a0'],cs:{h:['........', '....aaaa', '...aaaaa', '..aaaaaa', '..aacaaa', '..aaaaaa', '..aaykaa', '..aaaaaa', '...aaabb', '....aabb'],b:['.bbcbbbb', 'bbcbcbbb', 'bbbcbbbb', '.bbbbbbb', '..bbbbbb', '...bbbb.'],f:(d,px,sy)=>{const M='#fff0a0',M2='#e8c860',S='#ffffff',T='#9aa8d8';
 EL(px,7.5,4,9.5,9.5,(x,y,dd)=>{const cut=((x-11)/8.4)**2+((y-3)/8.4)**2;if(cut<1)return null;if(x>=3&&x<=12&&y>=2&&y<=9)return null;if(y>=11)return null;return dd>.8?M:M2});
 [[-4,2],[18,3],[-3,10],[17,11],[7,-6],[1,-5],[14,-4],[-2,6]].forEach(p=>px(p[0],p[1],S));
 if(d=='up'){EL(px,7.5,12.5,5,3,(x,y,dd)=>Math.abs(x-7.5)<.7||Math.abs(y-12.5)<.7||dd>.8?T:null)}
 else{for(let i=0;i<6;i++){LN(px,2+i*2,13,1+i*2.4,15,i%2?T:S)}LN(px,1,10,-3,14,T);LN(px,14,10,18,14,T)}}}},{n:'Gold Widow',p:['#14101c', '#04020a', '#ffc830'],cs:{h:['..c..c..', '..cbbbbb', '.bbbbbbb', '.bbaaaaa', '.baaaaaa', '.baykaaa', '.baaaaaa', '..aaaaaa', '..cwaaaa', '...caabb'],b:['cbbbbbbb', 'bbbcbbbb', 'cbbbcbbb', '.bbbbbbb', '..bbcbbb', '..bb.bb.'],f:(d,px,sy)=>{const G='#ffc830',K='#14101c',V='#6aff6a';
 const blade=(x0,y0,x1,y1,x2,y2,m)=>{const X=v=>m?15-v:v;LN(px,X(x0),y0,X(x1),y1,K);LN(px,X(x1),y1,X(x2),y2,G);px(X(x1),y1,G)};
 if(d=='side'){blade(4,10,0,6,-3,11,0);blade(4,12,-1,10,-4,15,0);blade(5,13,2,15,0,15,0);EL(px,1.5,12,3.4,3.6,(x,y,dd)=>dd>.7?'#04020a':(Math.abs(y-12)<=1&&Math.abs(x-1.5)<=1)?G:K)}
 else{[[3,9,-1,4,-4,9],[3,11,-2,10,-5,14],[4,13,0,15,-2,15]].forEach(l=>{blade(l[0],l[1],l[2],l[3],l[4],l[5],0);blade(l[0],l[1],l[2],l[3],l[4],l[5],1)});
  if(d=='up')EL(px,7.5,12.5,4.6,3.4,(x,y,dd)=>dd>.72?'#04020a':(Math.abs(x-7.5)<1.6&&y>=10&&y<=15)?G:K)}
 px(7,10,V);px(8,10,V);px(7,11,V)}}}]},
{id:'tezcat',n:'Obsidian Priest',role:'Sacrificer',o:'Aztec',cost:1200,req:[['minotaur', 20], ['golem', 18], ['phoenix', 16]],wn:'Smoking Macuahuitl',col:'#3fe0b0',ab:{'n': 'Blood Sun', 'mp': 35, 'k': 'bloodsun'},st:[780, 300, 72, 40, 55, 55, 65, 50],w:'macuahuitl',arm:'heavy',abf:'totem',pal:['#b8582e', '#16161e', '#2fd8b0'],head:['........', '....bbbb', '...bbbbb', '..bcccbb', '..aaaaaa', '..aaaaaa', '.bbbykbb', '.aaaaaaa', '..aaacca', '...aaabb'],body:['ccbbbbbb', 'cabbbccc', '.abbcccc', '..bbbbbb', '..bbaabb', '..bb.bb.'],f:TZ({fe:['#2fd8b0','#18a870','#ffd23a','#d83a2a'],len:10,tip:'#ffffff',sh:'#2fd8b0'}),skins:[{n:'Jaguar Warrior',p:['#dca040', '#2a1a0a', '#fff2c0'],cs:{h:['.bb.....', 'bbbb.bbb', 'bcbbbbbb', 'bbbbbbbb', 'bbwbwbwb', '.baaaaaa', '.baaykaa', '.baaaaaa', 'bbwbwbwb', '.bbbbbbb'],b:['bbaabbaa', 'abbaabba', '.aabbaab', '..bbaabb', '..aabbaa', '..bb.bb.'],f:(d,px,sy)=>{const Y='#ffd23a',B='#2a1a0a',A='#dca040',W='#fff2c0';
 EL(px,1.5,12,3.4,3.4,(x,y,dd)=>dd>.75?B:dd>.5?Y:dd>.25?W:'#c03020');
 if(d=='side'){[[3,12],[2,12],[1,11],[1,10]].forEach((p,i)=>px(p[0],p[1],i%2?B:A))}else if(d=='up'){LN(px,7,11,9,15,A);LN(px,8,11,10,15,B)}
 [[0,13],[-1,14],[15,13],[16,14]].forEach(p=>px(p[0],p[1],Y));[[3,0],[2,1],[3,1],[2,2]].forEach(p=>sy(p[0],p[1],A));[[3,1],[2,2]].forEach(p=>sy(p[0],p[1],B))}}},{n:'Quetzal Lord',p:['#2fbf8a', '#0a3a4a', '#ffe040'],cs:{h:['........', '...ccccc', '..cccbbb', '..cbbbbb', '..bccccc', '..aaaaaa', '.aaaykaa', '.aaaaaaa', '..aacccc', '...aaabb'],b:['ccccbbbb', 'cbccbccb', '.bcbccbc', '..bcbcbc', '..bbbbbb', '..bb.bb.'],f:(d,px,sy)=>{const C=['#2fbf8a','#16a060','#ffe040','#18c8d8'];
 for(let i=0;i<7;i++){const a=-2.55+i*.5,L=9+(i%2)*2;if(d!='side'){LN(px,2,9,2+Math.cos(a)*L-2,9+Math.sin(a)*L,C[i%4]);LN(px,13,9,13-Math.cos(a)*L+2,9+Math.sin(a)*L,C[i%4])}else LN(px,4,9,4+Math.cos(a)*L-3,9+Math.sin(a)*L,C[i%4])}
 for(let i=0;i<3;i++){LN(px,6+i*2,12,5+i*3,15,i%2?'#ffe040':'#2fbf8a')}}}},{n:'Smoking Mirror',p:['#34303c', '#0a0810', '#cfe6ff'],cs:{h:['....bbbb', '...bbbbb', '..bbbbbb', '.bbbbbbb', '.bbbaaaa', '.bbaaaaa', '.bbaykaa', '.bbaaaaa', '..bbaaaa', '...bbaab'],b:['bbbbbbbb', 'bbbbcccc', 'bbbcccca', 'bbbbcccb', '.bbbbbbb', '..bbbbbb'],f:(d,px,sy)=>{const S='#8a8a98',M='#cfe6ff',K='#16141c';
 EL(px,7.5,4.5,8,8,(x,y,dd)=>{if(dd<.5)return null;if(y>=11)return null;if(x>=3&&x<=12&&y>=2&&y<=9)return null;return dd>.82?S:((x+y)%3==0?M:K)});
 for(let i=0;i<4;i++){const x0=3+i*3;for(let k=0;k<7;k++)px(Math.round(x0+Math.sin(k*.9+i)*1.6),-3-k+(i%2),k%2?S:M)}
 px(4,15,M);px(5,15,'#ffffff');[[-1,10],[-2,11],[16,9],[17,10]].forEach(p=>px(p[0],p[1],S))}}}]},
{id:'naga',n:'Naga Queen',role:'Venomancer',o:'Hindu',cost:1300,req:[['medusa', 20], ['selkie', 18], ['dryad', 17]],wn:'Fang of the Deep',col:'#6aff9a',fx:'burn',ab:{'n': 'Serpent Coil', 'mp': 50, 'k': 'coil'},st:[700, 360, 66, 30, 58, 62, 48, 72],w:'cobra',arm:'robe',abf:'tome',pal:['#c8369a', '#3e0e3a', '#ffe27a'],head:['........', '....bbbb', '...bbbaa', '..bbaaaa', '..baaaaa', '..baykaa', '..baaaaa', '..baaaaa', '...baaaw', '....baab'],body:['ccbaaaaa', '.bcaaaaa', '.bacaaaa', '..bcaaaa', '........', '........'],f:NG({hw:8.4,hh:6.6,rim:'#ffe27a',h1:'#c8369a',h2:'#7a1a66',spot:'#ffe27a',c1:'#c8369a',c2:'#7a1a66',c3:'#ffe27a'}),skins:[{n:'Seven-Head Empress',p:['#d0449e', '#3a0a38', '#ffd870'],cs:{h:['...c.c.c', '..cccccc', '.cbbbbbb', '.bcaaaaa', '.bbaaaaa', '..baykaa', '..baaaaa', '..baaaaa', '...baaaw', '....baab'],b:['ccbaaaaa', 'cbcaaaaa', '.bacaaaa', '..bcaaaa', '........', '........'],f:(d,px,sy)=>{const A='#d0449e',B='#8a2272',G='#ffd870';
 const head=(cx,cy)=>{EL(px,cx,cy,2.6,3,(x,y,dd)=>dd>.7?G:B);px(cx-1,cy,'#ffffff');px(cx+1,cy,'#ffffff');px(cx,cy+3,'#ff3a6a')};
 if(d!='side'){LN(px,3,9,-1,7,A);LN(px,-1,7,-3,3,A);head(-3,2);LN(px,12,9,16,7,A);LN(px,16,7,18,3,A);head(18,2);LN(px,4,10,0,12,B);LN(px,0,12,-2,9,B);head(-2,7);LN(px,11,10,15,12,B);LN(px,15,12,17,9,B);head(17,7)}
 else{LN(px,4,9,0,7,A);LN(px,0,7,-2,3,A);head(-2,2);LN(px,4,11,-1,12,B);head(-3,11)}
 for(let r=0;r<3;r++)EL(px,7.5,14,7-r*1.4,2.6-r*.5,(x,y)=>Math.floor((x+y*2)/2)%2?A:B);EL(px,7.5,13.2,3.2,1.4,()=>G);px(13,12,G);px(14,11,G);px(15,10,G)}}},{n:'Ember Basilisk',p:['#e0602a', '#4a1208', '#ffd070'],cs:{h:['c.c.....', 'cc.c....', '.cccbbbb', '..bbbbaa', '.bbaaaaa', '..baaaaa', '..bayyaa', '..baaaaa', '..bbaaaw', '...bbaab'],b:['cbaaaaaa', 'cbbaaaaa', '.bbacaaa', '..bbaaaa', '..bbaaab', '..bb.bb.'],f:(d,px,sy)=>{const O='#ff8a22',Y='#ffd070',R='#8a2a10';
 [[2,-1],[1,-2],[1,-3],[3,-1],[4,-2]].forEach((p,i)=>sy(p[0],p[1],i<3?Y:O));
 for(let i=0;i<5;i++){const y=3+i;px(1-(i%2),y,Y);px(14+(i%2),y,Y)}
 if(d=='up'){for(let y=1;y<=14;y+=2){px(7,y,Y);px(8,y,Y);px(7,y+1,O);px(8,y+1,O)}LN(px,7,13,5,15,R);LN(px,8,13,10,15,R)}
 else if(d=='side'){LN(px,4,12,1,13,R);LN(px,1,13,-3,12,R);LN(px,-3,12,-5,9,R);px(-5,8,Y);px(-6,7,O);for(let i=0;i<5;i++)px(3-i,11,i%2?Y:O)}
 else{LN(px,12,13,15,14,R);px(15,15,Y);[[2,15],[3,15],[12,15],[13,15]].forEach(p=>px(p[0],p[1],O))}
 [[7,-3],[9,-4],[5,-2],[3,-4],[12,-3]].forEach(p=>px(p[0],p[1],O))}}},{n:'Abyssal Leviathan',p:['#2a58c8', '#0a1440', '#70ffe8'],cs:{h:['....c...', '...ccbbb', '..cbbbbb', '.bbbaaaa', '.baaaaaa', '.baykaaa', '.baaaaaa', '..baaaaa', '...baaaw', '....baab'],b:['cbaaaaaa', 'cbaaaaaa', '.cbacaaa', '..bcaaaa', '..bbaaab', '..bb.bb.'],f:(d,px,sy)=>{const C='#70ffe8',B='#2a58c8',D='#102a78',W='#ffffff';
 LN(px,7,2,6,-3,D);LN(px,6,-3,9,-5,D);EL(px,9.5,-6,1.6,1.6,(x,y,dd)=>dd>.4?C:W);
 for(let i=0;i<5;i++){px(-1-(i%2),4+i*2,C);px(16+(i%2),4+i*2,C)}
 if(d!='side'){for(let k=0;k<5;k++){const x0=2+k*3;for(let t=0;t<6;t++)px(Math.round(x0+Math.sin(t*1.1+k)*1.5),10+t,t%2?B:C)}}else{for(let k=0;k<4;k++)for(let t=0;t<7;t++)px(3-t,11+k+Math.round(Math.sin(t*1.1+k)*1.2),t%2?B:C)}
 if(d=='up'){for(let y=0;y<=9;y++){px(7,y-1,C);px(8,y-1,B)}}
 [[5,12],[10,13],[7,14],[12,11],[3,13]].forEach(p=>px(p[0],p[1],C));[[-3,2],[18,5],[-2,9],[17,1],[20,7]].forEach(p=>px(p[0],p[1],W))}}}]},
];
const NEWID=new Set(NH.map(h=>h.id));
const V=(h,b)=>h.length==10&&b.length==6&&h.concat(b).every(r=>r.length==8&&/^[.abchkywr]+$/.test(r));
for(const h of NH){
 if(!V(h.head,h.body)){console.log('bad hero art '+h.id);continue}
 const w=WPN[h.w],c={id:h.id,n:h.n,role:h.role,o:h.o,cost:h.cost,req:h.req,hp:0,spd:1,dmg:0,rate:0,wn:h.wn,sh:{n:1,sp:0,v:200,rg:100,col:h.col,sz:3},ab:h.ab};
 if(h.fx)c.sh.fx=h.fx;
 c.st=h.st;c.wt=h.w;c.wr=1;c.rate=1.5+6.5*.35*h.st[5]/75;
 c.sh=Object.assign({},c.sh,{n:w.n,sp:w.sp,v:w.v,rg:w.r*16,sz:w.sz,pi:w.pi,wv:w.wv});
 c.hp=Math.round(h.st[0]*.3*.8);c.spd=1;
 const rate=(1.5+6.5*c.st[5]/75)*c.wr;c.wd=Math.max(1,Math.round(BAL.tgt(c)/(rate*(.5+c.st[2]/50)*1.98*c.sh.n)));c.dmg=c.wd;
 CL.push(c);HEROW.add(h.id);HWT[h.id]=h.w;ARM[h.id]=h.arm;ABF[h.id]=h.abf;COL[h.id]=h.pal;HEAD[h.id]=h.head;ART[h.id]=mir(h.head.concat(h.body));COSF[h.id]=h.f;
 SKB[h.id]=h.skins.map((s,i)=>({id:h.id+':'+i,n:s.n,p:s.p,x:[],w:0,nb:0,price:SKP[i],kind:'sk'+(i+1),cs:s.cs}))}
const S2=S;
S=function(id,fr,dir,atk){const sp=NEWID.has(id)?skinSpec(id):null;if(!sp||!sp.cs)return S2(id,fr,dir,atk);
 const oa=ART[id],of=COSF[id];ART[id]=mir(sp.cs.h.concat(sp.cs.b));COSF[id]=sp.cs.f;try{return S2(id,fr,dir,atk)}finally{ART[id]=oa;COSF[id]=of}};
for(const k in SP)delete SP[k];for(const k in FL)delete FL[k];
// ---- abilities
const CLOUDS=[],WEBS=[],COILS=[];
NEWAB.cloud=function(){const a=Math.atan2(P.ay,P.ax),D=dmgP()*apP(),x0=P.x,y0=P.y;let d=0;
 for(let s=10;s<=140;s+=10){if(!canMove(x0+Math.cos(a)*s,y0+Math.sin(a)*s,4))break;d=s}
 for(let i=1;i<=3;i++)CLOUDS.push({x:x0+Math.cos(a)*d*i/3,y:y0+Math.sin(a)*d*i/3,t:.35+i*.12,D});
 if(d>0){P.x=x0+Math.cos(a)*d;P.y=y0+Math.sin(a)*d}P.hs=1.2;fxr.push({x:x0,y:y0,r:26,l:.3});burst(x0,y0,'#ffe680',16,80,2)};
NEWAB.web=function(){const a=Math.atan2(P.ay,P.ax);WEBS.push({x:P.x+Math.cos(a)*80,y:P.y+Math.sin(a)*80,r:62,t:6,k:0,D:dmgP()*apP()});fxr.push({x:P.x,y:P.y,r:40,l:.3});burst(P.x,P.y,'#e8e8f0',16,80,2)};
NEWAB.bloodsun=function(){const cost=mhp()*.18;
 if(P.hp<=cost+mhp()*.1){P.mp=Math.min(mmp(),P.mp+Math.round(P.c.ab.mp*(1-.025*P.b.w)));note('Too weak for Blood Sun');return}
 P.hp-=cost;const D=dmgP()*apP()*2.2;for(let i=0;i<24;i++)bul(pb,P.x,P.y,i/24*6.283,230,D,{rg:150,col:i%2?'#ffd23a':'#3fe0b0',sz:4,pi:1});
 P.rg=5;fxr.push({x:P.x,y:P.y,r:120,l:.45});burst(P.x,P.y,'#ffd23a',26,110,3)};
NEWAB.coil=function(){COILS.length=0;const D=dmgP()*apP();for(let i=0;i<4;i++)COILS.push({a:i*1.5708,t:8,D,x:P.x,y:P.y});burst(P.x,P.y,'#6aff9a',18,90,2)};
const ca2=clearAll;clearAll=function(){CLOUDS.length=0;WEBS.length=0;COILS.length=0;return ca2.apply(this,arguments)};
const up2=upd;
upd=function(dt){
 if(P&&scene=='play'){
  for(let i=CLOUDS.length-1;i>=0;i--){const c=CLOUDS[i];c.t-=dt;if(c.t<=0){CLOUDS.splice(i,1);
    for(const e of en)if(!e.dead&&dist(e,c)<52){hurt(e,c.D*2.4);if(!e.boss)e.st=Math.max(e.st||0,1.2)}
    fxr.push({x:c.x,y:c.y,r:52,l:.35});burst(c.x,c.y,'#ffd23a',18,100,2)}}
  for(let i=WEBS.length-1;i>=0;i--){const w=WEBS[i];w.t-=dt;w.k-=dt;if(w.t<=0){WEBS.splice(i,1);continue}
   const tick=w.k<=0;if(tick)w.k=.5;
   for(const e of en){if(e.dead||dist(e,w)>w.r)continue;
    if(e.boss){if(!(e._wt>T)){e.st=Math.max(e.st||0,.3);e._wt=T+1.6}}else e.st=Math.max(e.st||0,.2);
    if(tick)hurt(e,w.D*.3)}}
  for(let i=COILS.length-1;i>=0;i--){const c=COILS[i];c.t-=dt;if(c.t<=0){COILS.splice(i,1);continue}
   c.a+=2.6*dt;c.x=P.x+Math.cos(c.a)*34;c.y=P.y+Math.sin(c.a)*34;
   for(const e of en){if(e.dead||dist(e,c)>(e.r||6)+8||e._cl>T)continue;e._cl=T+.5;hurt(e,c.D*.9);e.bn=3;e.bd=c.D*.25}}}
 up2(dt)};
const dw3=drawWeapon;
drawWeapon=function(){dw3();if(!P||scene!='play')return;
 ctx.save();
 for(const c of CLOUDS){const k=Math.max(0,Math.min(1,c.t/.8));ctx.globalAlpha=.35+.4*(1-k);ctx.fillStyle='#ffe680';for(let j=0;j<5;j++){ctx.beginPath();ctx.arc(c.x+Math.cos(j*1.26+T*3)*8,c.y+Math.sin(j*1.26+T*3)*5,5,0,7);ctx.fill()}ctx.fillStyle='#fff6d0';ctx.beginPath();ctx.arc(c.x,c.y,7,0,7);ctx.fill()}
 for(const w of WEBS){ctx.globalAlpha=Math.min(.7,w.t/2)*(.65+.15*Math.sin(T*6));ctx.strokeStyle='#e8e8f0';ctx.lineWidth=1;for(let j=0;j<8;j++){const a=j*.7854;ctx.beginPath();ctx.moveTo(w.x,w.y);ctx.lineTo(w.x+Math.cos(a)*w.r,w.y+Math.sin(a)*w.r);ctx.stroke()}for(let r=w.r/4;r<=w.r;r+=w.r/4){ctx.beginPath();for(let j=0;j<=8;j++){const a=j*.7854,rr=r*(j%2?.92:1);ctx[j?'lineTo':'moveTo'](w.x+Math.cos(a)*rr,w.y+Math.sin(a)*rr)}ctx.stroke()}}
 for(const c of COILS){for(let j=7;j>=0;j--){const a=c.a-j*.17,x=P.x+Math.cos(a)*34,y=P.y+Math.sin(a)*34;ctx.globalAlpha=1;ctx.fillStyle=j==0?'#ffd23a':j%2?'#2fb08a':'#0f4a3a';ctx.beginPath();ctx.arc(x,y,j==0?4:3.2-j*.15,0,7);ctx.fill()}}
 ctx.restore()};
})();
