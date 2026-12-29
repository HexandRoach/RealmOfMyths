
const DUN=[
{n:'Goblin Warren',pool:['imp','wolf','harpy','scarab'],f:['#4a5a2a','#44542a','#505f30'],w:['#2a3318','#2a3318','#2a3318'],pots:['x','s'],boss:{id:'orc',n:'Goblin Warlord',hp:2200,spd:34,dmg:22,xp:300,mvt:'chase',atk:'boss',t:2,r:12,k:2.3,boss:1,dun:1,lc:1}},
{n:'Crypt of Bones',pool:['wraith','spider','orc','golem'],f:['#58606a','#525a64','#5e6670'],w:['#262a32','#262a32','#262a32'],pots:['w','m'],boss:{id:'lich',n:'Crypt Lich',hp:3200,spd:30,dmg:26,xp:400,mvt:'chase',atk:'boss2',t:3,r:12,k:2.4,boss:1,dun:1,lc:1}},
{n:'Fire Pit',pool:['imp','demon','griffin','cyclops'],f:['#6a3a2a','#643426','#704030'],w:['#2e1a14','#2e1a14','#2e1a14'],pots:['a','d'],boss:{id:'demon',n:'Pit Lord',hp:4200,spd:34,dmg:30,xp:500,mvt:'chase',atk:'boss',t:3,r:12,k:2.5,boss:1,dun:1,lc:1}},
{n:'Sunken Temple',pool:['golem','cyclops','wraith','lich'],f:['#2a5a6a','#265464','#2e6070'],w:['#12262e','#12262e','#12262e'],pots:['h','l'],boss:{id:'cyclops',n:'Temple Guardian',hp:5000,spd:26,dmg:32,xp:600,mvt:'chase',atk:'boss3',t:3,r:13,k:2.7,boss:1,dun:1,lc:1}}];
function genDungeon(){const g=56,w={},rnd=(a,b)=>a+(Math.random()*(b-a+1)|0);mkW(w,g);const B=w.bio,K=w.blk;let rooms;
 do{rooms=[];B.fill(8);K.fill(1);for(let n=0;n<80&&rooms.length<9;n++){const rw=rnd(6,11),rh=rnd(6,10),x=rnd(2,g-rw-3),y=rnd(2,g-rh-3);if(rooms.some(r=>x<r.x+r.w+2&&x+rw+2>r.x&&y<r.y+r.h+2&&y+rh+2>r.y))continue;rooms.push({x,y,w:rw,h:rh})}}while(rooms.length<5);
 const carve=(x,y)=>{if(x>0&&y>0&&x<g-1&&y<g-1){B[y*g+x]=7;K[y*g+x]=0}},cx=r=>r.x+(r.w>>1),cy=r=>r.y+(r.h>>1);
 rooms.forEach(r=>{for(let y=r.y;y<r.y+r.h;y++)for(let x=r.x;x<r.x+r.w;x++)carve(x,y)});
 for(let i=1;i<rooms.length;i++){const a=rooms[i-1],b=rooms[i];let x=cx(a),y=cy(a);while(x!=cx(b)){carve(x,y);carve(x,y+1);x+=x<cx(b)?1:-1}while(y!=cy(b)){carve(x,y);carve(x+1,y);y+=y<cy(b)?1:-1}}
 const f=rooms[0];B[cy(f)*g+cx(f)]=9;w.SX=cx(f)*TS+8;w.SY=(cy(f)+2)*TS+8;w.rooms=rooms;return w}
function enterDungeon(k){RET={x:P.x,y:P.y};const D=DUN[k];clearAll();const w=genDungeon();DG={d:D,k,sv:[BC[7],BC[8]]};BC[7]=D.f;BC[8]=D.w;useWorld(w);mode='dungeon';P.x=SX;P.y=SY;
 const rnd=(a,b)=>a+(Math.random()*(b-a+1)|0);
 w.rooms.forEach((r,i)=>{if(i==0)return;if(i==w.rooms.length-1){add(Object.assign({},D.boss),(r.x+(r.w>>1))*TS+8,(r.y+(r.h>>1))*TS+8);return}
  const n=rnd(3,5);for(let j=0;j<n;j++){const pid=D.pool[Math.random()*D.pool.length|0],t=EN.find(e=>e.id==pid),px=(r.x+rnd(1,r.w-2))*TS+8,py=(r.y+rnd(1,r.h-2))*TS+8;if(canMove(px,py,5)||t.fl)add(t,px,py)}});
 note(D.n)}
function restoreBC(){if(DG&&DG.sv){BC[7]=DG.sv[0];BC[8]=DG.sv[1];DG.sv=null}}
function exitDungeon(){restoreBC();clearAll();useWorld(R);mode='realm';P.x=RET.x;P.y=RET.y;NP=[];note('Back in the Realm')}
function drawDPort(d){const k=DUN[d.k];ctx.save();ctx.translate(d.x,d.y);ctx.fillStyle='rgba(255,120,60,.35)';ctx.beginPath();ctx.arc(0,0,9,0,7);ctx.fill();
 for(let j=0;j<3;j++){ctx.strokeStyle='rgba(255,200,120,'+(.9-j*.25)+')';ctx.lineWidth=1.5;ctx.beginPath();for(let a=0;a<6.3;a+=.3){const r=(9-j*2.5)*(.4+.6*a/6.3),g=a*1.4+T*(3+j)+j;if(a==0)ctx.moveTo(Math.cos(g)*r,Math.sin(g)*r);else ctx.lineTo(Math.cos(g)*r,Math.sin(g)*r)}ctx.stroke()}
 ctx.restore();ctx.font='bold 6px monospace';ctx.textAlign='center';ctx.fillStyle='#fc8';ctx.fillText(k.n,d.x,d.y-13)}
(function(){NXD.push({dc:'chest',x:26*16+8,y:33*16+8});NX.blk[33*48+26]=1;const dd=drawDeco;drawDeco=function(o){if(o.dc!='chest')return dd(o);const x=o.x,y=o.y;ctx.fillStyle='#000';ctx.fillRect(x-10,y-10,20,16);ctx.fillStyle='#7a4a22';ctx.fillRect(x-9,y-9,18,14);ctx.fillStyle='#9a6a32';ctx.fillRect(x-9,y-9,18,5);ctx.fillStyle='#e8c040';ctx.fillRect(x-9,y-5,18,1);ctx.fillRect(x-2,y-6,4,5);ctx.fillStyle='#000';ctx.fillRect(x-1,y-4,2,2)}})();
