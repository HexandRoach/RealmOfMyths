// sprites.js v10: volumetric hue-shifted shading, class outfits, walk frames, new props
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
function frameArt(id,f){const a=ART[id];if(!f)return a;const N=a.length,r=a.slice(),h=a[0].length/2;
 const sh=(row,l,rt)=>{const L=row.slice(0,h).split(''),R=row.slice(h).split(''),mk=(arr,d)=>{const o=arr.map(()=>'.');for(let i=0;i<arr.length;i++){const j=i+d;if(j>=0&&j<arr.length&&arr[i]!='.')o[j]=arr[i]}return o.join('')};return mk(L,l)+mk(R,rt)};
 if(f==1){r[N-1]=sh(a[N-1],-1,1);r[N-2]=sh(a[N-2],0,0)}else{r[N-1]=sh(a[N-1],1,-1);if(N>3)r[N-2]=sh(a[N-2],1,-1)}
 return r}
S=function(id,fr){fr=fr||0;const key=fr?id+'#'+fr:id;if(SP[key])return SP[key];
 const art=frameArt(id,fr),cols=COL[id],N=art.length,M=art[0].length,pal={w:[255,255,255],k:[17,17,17],y:[255,224,51],r:[255,51,51]};
 const cA=rgb(cols[0]),cB=rgb(cols[1]),cC=rgb(cols[2]),g=[],d=[];
 for(let y=0;y<N;y++){g.push([]);d.push([]);for(let x=0;x<M;x++){const ch=art[y][x];g[y].push(ch=='.'?null:ch=='a'?cA:ch=='b'?cB:ch=='c'?cC:pal[ch]||cA.map(v=>Math.min(255,v+70)));d[y].push(ch=='.'?0:99)}}
 const at=(x,y)=>(x<0||y<0||x>=M||y>=N)?null:g[y][x],dd=(x,y)=>(x<0||y<0||x>=M||y>=N)?0:d[y][x];
 for(let y=0;y<N;y++)for(let x=0;x<M;x++)if(d[y][x])d[y][x]=Math.min(d[y][x],dd(x-1,y)+1,dd(x,y-1)+1);
 for(let y=N-1;y>=0;y--)for(let x=M-1;x>=0;x--)if(d[y][x])d[y][x]=Math.min(d[y][x],dd(x+1,y)+1,dd(x,y+1)+1);
 const c=document.createElement('canvas');c.width=M+2;c.height=N+2;const q=c.getContext('2d');
 for(let y=-1;y<=N;y++)for(let x=-1;x<=M;x++){const p=at(x,y);
  if(p){const ch=art[y][x],solid=ch=='a'||ch=='b'||ch=='c';let f=0;
   if(solid){const gx=dd(x-1,y)-dd(x+1,y),gy=dd(x,y-1)-dd(x,y+1);f=Math.max(-40,Math.min(40,(gx+gy)*13));if(!at(x,y-1))f+=20;if(!at(x,y+1))f-=28;if((x*7+y*13)%5==0)f+=5}
   const rr=f>0?p[0]+f:p[0]*(1+f/150),gg=f>0?p[1]+f*.92:p[1]*(1+f/150),bb=f>0?p[2]+f*.72:p[2]*(1+f/170)-f*.1;
   q.fillStyle='rgb('+[rr,gg,bb].map(v=>Math.max(0,Math.min(255,v))|0).join(',')+')';q.fillRect(x+1,y+1,1,1)}
  else{let r=0,gg=0,b=0,n=0;for(let dy=-1;dy<2;dy++)for(let dx=-1;dx<2;dx++){const o=at(x+dx,y+dy);if(o){r+=o[0];gg+=o[1];b+=o[2];n++}}
   if(n){q.fillStyle='rgb('+((r/n*.2+5)|0)+','+((gg/n*.2+5)|0)+','+((b/n*.22+9)|0)+')';q.fillRect(x+1,y+1,1,1)}}}
 const f2=document.createElement('canvas');f2.width=c.width;f2.height=c.height;const fx=f2.getContext('2d');fx.drawImage(c,0,0);fx.globalCompositeOperation='source-atop';fx.fillStyle='#fff';fx.fillRect(0,0,c.width,c.height);
 FL[key]=f2;return SP[key]=c};
spr=function(id,x,y,k,flip,bob,flash,fr){const key=fr?id+'#'+fr:id,br=Math.sin(T*3+x*.13+y*.07)*.025,c=S(id,fr),w=c.width*k,h=c.height*k;ctx.save();ctx.translate(Math.round(x),Math.round(y+(bob||0)+h/2));if(flip)ctx.scale(-1,1);ctx.scale(1-br,1+br);ctx.drawImage(flash?FL[key]:c,-w/2,-h,w,h);ctx.restore()};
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
