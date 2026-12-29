// sprites.js v11: weapons built into hero sprites (4-direction views, attack frames), volumetric shading, walk frames, props
function rgb(h){const n=parseInt(h.slice(1),16);return[n>>16,n>>8&255,n&255]}
const BODY2={
goblin:['.acccccc','aaccchcc','.aacccbc','..bbbbyy','.....cc.','....bbb.'],
skeleton:['..aaaaaa','.a.cacac','.a..cacb','....bbbb','.....aa.','....aab.'],
minotaur:['aaaaaaaa','aaabaaab','.aaabaab','..cccccc','..bbbbbb','....bbb.'],
medusa:['..ccaaaa','.abbaaaa','.abbbbbb','..bbbcyc','..bbbbbb','.bbbbbbb'],
banshee:['..bcaaaa','.abbaaaa','.abbbbba','.bbbbbbb','bbbbbbbb','b.bb.bb.'],
kitsune:['..ccaaaa','.bbcaaaa','.bbcaaaa','..bbyyyy','..bbbbbb','.bbbbbbb'],
anubis:['cccccccc','.acaaaaa','.aaaaaaa','..cccccc','..bbbbbb','....bbb.'],
shaman:['.ccccccc','cccaaaaa','.cccaaaa','..bbbbyy','.....bb.','....bbb.'],
dryad:['..ccaaaa','.acccccc','.acccbcc','..ccbcbc','.cbcbcbc','.bcbcbcb'],
dragonkin:['ccaaaaaa','ccabbbab','.aabbbab','..bbcccc','.....bb.','...bbbbb']};
for(const id in BODY2){BODY2[id].forEach(r=>{if(r.length!=8)throw new Error('body len '+id+' '+r)});ART[id]=mir(HEAD[id].concat(BODY2[id]))}
const HEROW=new Set(CL.map(c=>c.id)),HWT={goblin:'dagger',skeleton:'bow',minotaur:'axe',medusa:'orb',banshee:'staff',kitsune:'fan',anubis:'sword',shaman:'wand',dryad:'wand',dragonkin:'sword'};
function frameArt(a,f){if(!f)return a;const N=a.length,r=a.slice(),h=a[0].length/2;
 const sh=(row,l,rt)=>{const L=row.slice(0,h).split(''),R=row.slice(h).split(''),mk=(arr,d)=>{const o=arr.map(()=>'.');for(let i=0;i<arr.length;i++){const j=i+d;if(j>=0&&j<arr.length&&arr[i]!='.')o[j]=arr[i]}return o.join('')};return mk(L,l)+mk(R,rt)};
 if(f==1){r[N-1]=sh(a[N-1],-1,1);r[N-2]=sh(a[N-2],0,0)}else{r[N-1]=sh(a[N-1],1,-1);if(N>3)r[N-2]=sh(a[N-2],1,-1)}
 return r}
function dirArt(art,dir){if(dir=='down')return art;const h=art[0].length/2,F='kywr';
 return art.map((s,y)=>{if(y>=10)return s;return s.split('').map((ch,x)=>F.includes(ch)&&(dir=='up'||x<h)?'a':ch).join('')})}
function wl(t,gc){const a=[],P1=(u,v,c)=>a.push([u,v,c]);
 switch(t){
 case'sword':P1(-1,0,'#7a5a2a');P1(0,0,'#7a5a2a');for(let v=-2;v<=2;v++)P1(1,v,'#d8b040');for(let u=2;u<=9;u++){P1(u,0,'#e4eef8');if(u<8)P1(u,-1,'#aab8c8')}P1(10,0,'#ffffff');break;
 case'dagger':P1(-1,0,'#6a4a2a');P1(0,0,'#6a4a2a');for(let v=-1;v<=1;v++)P1(1,v,'#caa040');for(let u=2;u<=6;u++)P1(u,0,'#e4eef8');break;
 case'axe':for(let u=-1;u<=8;u++)P1(u,0,'#7a5a2a');for(let u=5;u<=8;u++)for(let v=-3;v<=3;v++)if(v!=0&&Math.abs(v)<=u-4)P1(u,v,'#9aa5b5');P1(8,-3,'#e8f0f8');P1(8,3,'#e8f0f8');break;
 case'staff':for(let u=-2;u<=9;u++)P1(u,0,'#7a5a2a');for(let u=10;u<=11;u++)for(let v=-1;v<=0;v++)P1(u,v,gc);P1(11,-1,'#ffffff');break;
 case'wand':for(let u=-1;u<=5;u++)P1(u,0,'#d8c8a0');P1(6,0,gc);P1(7,0,gc);P1(6,-1,gc);P1(6,1,gc);break;
 case'orb':for(let u=-2;u<=7;u++)P1(u,0,'#7a5a2a');for(let u=8;u<=10;u++)for(let v=-1;v<=1;v++)P1(u,v,gc);P1(9,0,'#ffffff');break;
 case'bow':[[4,0],[4,1],[4,-1],[3,2],[3,-2],[2,3],[2,-3],[1,4],[1,-4]].forEach(p=>P1(p[0],p[1],'#c08a4a'));for(let v=-3;v<=3;v++)P1(1,v,'#e8e8e8');P1(3,0,'#ffffff');break;
 case'fan':P1(0,0,'#7a5a2a');for(let u=1;u<=6;u++)for(let v=-Math.floor(u*.6);v<=Math.floor(u*.6);v++)P1(u,v,v==0?'#ffffff':'#f5892a');break}
 return a}
function weaponPix(id,dir,atk){const t=HWT[id]||'sword',gc=CL.find(c=>c.id==id).sh.col,loc=wl(t,gc),melee=t=='sword'||t=='dagger'||t=='axe'||t=='fan',th=atk&&melee?-.9:0,sh=atk&&!melee?-1:0,out=[];
 for(const q of loc){let u=q[0]+sh,v=q[1];if(th){const cs=Math.cos(th),sn=Math.sin(th),nu=u*cs-v*sn,nv=u*sn+v*cs;u=Math.round(nu);v=Math.round(nv)}
  let x,y;if(dir=='side'){x=12+u;y=12+v}else if(dir=='down'){x=14+v;y=12-u}else{x=1+v;y=12-u}
  out.push([x,y,(atk&&q[2]==gc)?'#ffffff':q[2]])}
 return out}
function mkSprite(art,cols,extra,pl,pt){const N=art.length,M=art[0].length,Wc=M+2*pl,Hc=N+pt,pal={w:[255,255,255],k:[17,17,17],y:[255,224,51],r:[255,51,51]};
 const cA=rgb(cols[0]),cB=rgb(cols[1]),cC=rgb(cols[2]),g=[],d=[];
 for(let y=0;y<N;y++){g.push([]);d.push([]);for(let x=0;x<M;x++){const ch=art[y][x];g[y].push(ch=='.'?null:ch=='a'?cA:ch=='b'?cB:ch=='c'?cC:pal[ch]||cA.map(v=>Math.min(255,v+70)));d[y].push(ch=='.'?0:99)}}
 const at=(x,y)=>(x<0||y<0||x>=M||y>=N)?null:g[y][x],dd=(x,y)=>(x<0||y<0||x>=M||y>=N)?0:d[y][x];
 for(let y=0;y<N;y++)for(let x=0;x<M;x++)if(d[y][x])d[y][x]=Math.min(d[y][x],dd(x-1,y)+1,dd(x,y-1)+1);
 for(let y=N-1;y>=0;y--)for(let x=M-1;x>=0;x--)if(d[y][x])d[y][x]=Math.min(d[y][x],dd(x+1,y)+1,dd(x,y+1)+1);
 const out=[];for(let y=0;y<Hc;y++)out.push(new Array(Wc).fill(null));
 for(let y=0;y<N;y++)for(let x=0;x<M;x++){const p=g[y][x];if(!p)continue;const ch=art[y][x],solid=ch=='a'||ch=='b'||ch=='c';let f=0;
  if(solid){const gx=dd(x-1,y)-dd(x+1,y),gy=dd(x,y-1)-dd(x,y+1);f=Math.max(-40,Math.min(40,(gx+gy)*13));if(!at(x,y-1))f+=20;if(!at(x,y+1))f-=28;if((x*7+y*13)%5==0)f+=5}
  const rr=f>0?p[0]+f:p[0]*(1+f/150),gg=f>0?p[1]+f*.92:p[1]*(1+f/150),bb=f>0?p[2]+f*.72:p[2]*(1+f/170)-f*.1;
  out[y+pt][x+pl]=[rr,gg,bb].map(v=>Math.max(0,Math.min(255,v))|0)}
 for(const e of extra){const X=e[0]+pl,Y=e[1]+pt;if(X>=0&&Y>=0&&X<Wc&&Y<Hc)out[Y][X]=rgb(e[2])}
 const c=document.createElement('canvas');c.width=Wc+2;c.height=Hc+2;const q=c.getContext('2d'),go=(x,y)=>(x<0||y<0||x>=Wc||y>=Hc)?null:out[y][x];
 for(let y=-1;y<=Hc;y++)for(let x=-1;x<=Wc;x++){const p=go(x,y);
  if(p){q.fillStyle='rgb('+p.join(',')+')';q.fillRect(x+1,y+1,1,1)}
  else{let r=0,gg=0,b=0,n=0;for(let dy=-1;dy<2;dy++)for(let dx=-1;dx<2;dx++){const o=go(x+dx,y+dy);if(o){r+=o[0];gg+=o[1];b+=o[2];n++}}
   if(n){q.fillStyle='rgb('+((r/n*.2+5)|0)+','+((gg/n*.2+5)|0)+','+((b/n*.22+9)|0)+')';q.fillRect(x+1,y+1,1,1)}}}
 c.pt=pt;return c}
function skey(id,fr,dir,atk){return HEROW.has(id)?id+'#'+(fr|0)+(dir||'down')+(atk?1:0):(fr?id+'#'+fr:id)}
S=function(id,fr,dir,atk){fr=fr||0;const hero=HEROW.has(id);dir=hero?(dir||'down'):'';atk=hero&&atk?1:0;const key=skey(id,fr,dir,atk);if(SP[key])return SP[key];
 let art=frameArt(ART[id],fr);if(hero)art=dirArt(art,dir);
 const c=mkSprite(art,COL[id],hero?weaponPix(id,dir,atk):[],hero?8:0,hero?6:0);
 const f2=document.createElement('canvas');f2.width=c.width;f2.height=c.height;const fx=f2.getContext('2d');fx.drawImage(c,0,0);fx.globalCompositeOperation='source-atop';fx.fillStyle='#fff';fx.fillRect(0,0,c.width,c.height);
 FL[key]=f2;return SP[key]=c};
let FA=0;
function pdir(){if(P.shoot)FA=Math.atan2(P.ay,P.ax);else if(P.mv)FA=Math.atan2((keys.s?1:0)-(keys.w?1:0)+P.my,(keys.d?1:0)-(keys.a?1:0)+P.mx);const s=Math.sin(FA);return s<-.65?'up':s>.65?'down':'side'}
spr=function(id,x,y,k,flip,bob,flash,fr,dir,atk){
 if(dir===undefined&&k===1&&scene=='play'&&P&&id==P.c.id){dir=pdir();atk=P.shoot&&P.cd>.55/rateP()?1:0}
 const key=skey(id,fr,dir,atk),br=Math.sin(T*3+x*.13+y*.07)*.025,c=S(id,fr,dir,atk),w=c.width*k,h=c.height*k,ph=(c.height-(c.pt||0))*k;
 ctx.save();ctx.translate(Math.round(x),Math.round(y+(bob||0)+ph/2));if(flip)ctx.scale(-1,1);ctx.scale(1-br,1+br);ctx.drawImage(flash?FL[key]:c,-w/2,-h,w,h);ctx.restore()};
for(const k in SP)delete SP[k];for(const k in FL)delete FL[k];
['tombstone','campfire','stump','boulder','signpost','statue','torchst','banner','tomb2','chestp'].forEach(n=>{OBN[n]=OB.length;OB.push(n)});
[OBN.stump,OBN.signpost,OBN.banner].forEach(i=>NOBLOCK.add(i));
addFull('tombstone',['..aaaa..','.aaaaaa.','aaahaaaa','aaaaaaba','aaabbaba','aaaaaaaa','aaaaaaaa','bbbbbbbb'],['#a8a8b4','#5a5a68','#c8c8d4']);
addFull('campfire',['....y...','...yry..','..yrrry.','...rrr..','cc.rr.cc','.cccccc.','..cbbc..'],['#ff8a2a','#5a3a1a','#7a5028']);
addFull('stump',['..aaaaaa','.aahhhaa','.aahaaaa','..aaaaab','..aaaaab','.aaaabbb','aabbbbbb'],['#8a6a3a','#4a3418','#c8a468']);
addFull('boulder',['........','...aaaaa','..aahhaa','.aaahaaa','aaaaaaab','aaaaabbb','abbbbbbb'],['#8e8a96','#4e4a58','#b8b4c0']);
addFull('signpost',['.aaaaaaa','.abbbbbb','.aaaaaaa','...cc...','...cc...','...cc...','...cc...','..bcbb..'],['#c8a468','#6a4a22','#7a5a30']);
addFull('statue',['...aaaa.','..aaahaa','..aakkaa','...aaaa.','..aaaaaa','.aaaaaab','.aa.aabb','...aaab.','...aaab.','..aaaabb','.bbbbbbb'],['#b4b0bc','#6a6674','#d8d4e0']);
addFull('torchst',['....yy..','...yrry.','...yrry.','....rr..','....cc..','....cc..','....cc..','....cc..','...cbbc.','..bbbbbb'],['#ff9a30','#4a3a2a','#8a6a40']);
addFull('banner',['aaaaaaaa','abbbbbba','abyyyyba','abbyybba','abbyybba','abbbbbba','.abbbba.','..abba..','...aa...'],['#a02a3a','#601622','#e8c040']);
addFull('tomb2',['..aaaaaa','.abbbbbb','abaaaaaa','abahhaaa','abaaaaaa','abaaaaaa','abbbbbbb','aaaaaaaa'],['#9a96a4','#5a566a','#c0bccc']);
addFull('chestp',['..aaaaa.','.abbbbbb','abcccccb','abbbbbbb','abyybbbb','abbbbbbb','aaaaaaaa'],['#9a6a32','#5a3a18','#e8c040']);
DUN[0].props.push('torchst','chestp');DUN[1].props.push('statue','tomb2','torchst');DUN[2].props.push('torchst','boulder');DUN[3].props.push('statue','boulder');DUN[4].props.push('torchst','tomb2','banner');DUN[5].props.push('boulder','torchst');DUN[6].props.push('boulder','statue');DUN[7].props.push('stump','boulder');DUN[8].props.push('statue','banner','torchst','chestp');
(function decor2(){const g=400,o=R.obs,b=R.bio,k=R.blk,sx=R.SX/TS|0,sy=R.SY/TS|0;
 for(let y=0;y<g;y++)for(let x=0;x<g;x++){const i=y*g+x;if(o[i])continue;if(Math.abs(x-sx)<=5&&Math.abs(y-sy)<=5)continue;const h=hash2(x,y,777),bb=b[i],z=R.zone[i];let id=0;
  if(bb==3){if(h<.004)id=OBN.stump;else if(h<.007)id=OBN.boulder;else if(h<.0085&&z>=1)id=OBN.tombstone;else if(h<.0095)id=OBN.signpost}
  else if(bb==4){if(h<.004)id=OBN.stump;else if(h<.006)id=OBN.campfire}
  else if(bb==2){if(h<.004)id=OBN.boulder}
  else if(bb==6){if(h<.006)id=OBN.statue;else if(h<.008)id=OBN.tomb2}
  if(id){o[i]=id;if(!NOBLOCK.has(id))k[i]=1}}})();
