// sprites.js v9: shaded + outlined sprites, breathing animation, new props
function rgb(h){const n=parseInt(h.slice(1),16);return[n>>16,n>>8&255,n&255]}
S=function(id){if(SP[id])return SP[id];const art=ART[id],cols=COL[id],N=art.length,M=art[0].length,pal={w:[255,255,255],k:[17,17,17],y:[255,224,51],r:[255,51,51]};
 const cA=rgb(cols[0]),cB=rgb(cols[1]),cC=rgb(cols[2]),g=[];
 for(let y=0;y<N;y++){g.push([]);for(let x=0;x<M;x++){const ch=art[y][x];g[y].push(ch=='.'?null:ch=='a'?cA:ch=='b'?cB:ch=='c'?cC:pal[ch]||cA.map(v=>Math.min(255,v+70)))}}
 const at=(x,y)=>(x<0||y<0||x>=M||y>=N)?null:g[y][x];
 const c=document.createElement('canvas');c.width=M+2;c.height=N+2;const q=c.getContext('2d');
 for(let y=-1;y<=N;y++)for(let x=-1;x<=M;x++){const p=at(x,y);
  if(p){const ch=art[y][x],solid=ch=='a'||ch=='b'||ch=='c';let f=0;
   if(solid){if(!at(x,y-1))f+=36;else if(!at(x-1,y)||!at(x,y-2))f+=12;if(!at(x,y+1))f-=52;else if(!at(x+1,y))f-=26;if((x*7+y*13)%5==0)f+=7}
   q.fillStyle='rgb('+p.map(v=>Math.max(0,Math.min(255,f<0?v*(1+f/140):v+f))|0).join(',')+')';q.fillRect(x+1,y+1,1,1)}
  else{let r=0,gg=0,b=0,n=0;for(let dy=-1;dy<2;dy++)for(let dx=-1;dx<2;dx++){const o=at(x+dx,y+dy);if(o){r+=o[0];gg+=o[1];b+=o[2];n++}}
   if(n){q.fillStyle='rgb('+((r/n*.2+5)|0)+','+((gg/n*.2+5)|0)+','+((b/n*.22+9)|0)+')';q.fillRect(x+1,y+1,1,1)}}}
 const f=document.createElement('canvas');f.width=c.width;f.height=c.height;const fx=f.getContext('2d');fx.drawImage(c,0,0);fx.globalCompositeOperation='source-atop';fx.fillStyle='#fff';fx.fillRect(0,0,c.width,c.height);
 FL[id]=f;return SP[id]=c};
spr=function(id,x,y,k,flip,bob,flash){const br=Math.sin(T*3+x*.13+y*.07)*.025,c=S(id),w=c.width*k,h=c.height*k;ctx.save();ctx.translate(Math.round(x),Math.round(y+(bob||0)+h/2));if(flip)ctx.scale(-1,1);ctx.scale(1-br,1+br);ctx.drawImage(flash?FL[id]:c,-w/2,-h,w,h);ctx.restore()};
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
