// gearclass.js (1.0.62): every hero class gets its own sigil and trim colour on the gear rolled for it, so class gear has its own design.
(function(){'use strict';
if(typeof decorate!=='function'||typeof itemIcon!=='function'||typeof start!=='function')return;
const G={
goblin:['#7dff6a',['..#..','..#..','..#..','.###.','..#..']],skeleton:['#e8e0c8',['.###.','#.#.#','#####','.#.#.','.###.']],minotaur:['#e0703a',['#...#','##.##','.###.','..#..','..#..']],medusa:['#6fe07a',['.##..','#..#.','..#..','.#...','.###.']],banshee:['#a0d0ff',['.###.','#...#','#.#.#','#...#','.###.']],
kitsune:['#ffb040',['#...#','##.##','#####','.###.','..#..']],anubis:['#ffd23a',['.###.','.#.#.','.###.','#####','..#..']],shaman:['#7ab8ff',['...##','..##.','.##..','##...','#....']],dryad:['#8be07a',['.##..','####.','####.','.###.','..#..']],dragonkin:['#ff6a40',['#.#.#','.###.','#####','.###.','..#..']],
nightblade:['#b050ff',['.###.','#....','#....','#....','.###.']],huntress:['#ffe066',['..#..','.###.','#.#.#','..#..','..#..']],ronin:['#d8d8e8',['#####','..#..','.###.','#.#.#','..#..']],shinobi:['#9a9ab8',['..#..','..#..','#####','..#..','..#..']],helwitch:['#c47aff',['#.#.#','.###.','#####','.#.#.','#####']],
skald:['#ffc0e0',['..##.','..#.#','..#..','.##..','.##..']],kensei:['#ff5a5a',['#.#.#','.###.','#####','.###.','#.#.#']],caller:['#40e8ff',['.###.','#...#','#.##.','#.#..','.#...']],golem:['#aab0b8',['#####','#...#','#.#.#','#...#','#####']],phoenix:['#ff8a30',['..#..','.###.','#####','#.#.#','.###.']],
harpy:['#ffe9a0',['#...#','##.##','#####','.#.#.','..#..']],wukong:['#ffd23a',['.##..','####.','.##..','..#..','..#..']],anansi:['#d8a8ff',['#.#.#','.###.','#####','.###.','#.#.#']],tezcat:['#39f0ff',['.###.','#####','#####','.###.','..#..']],naga:['#3fd08a',['.###.','#....','.###.','....#','.###.']],
revenant:['#8aa0ff',['.###.','#####','#.#.#','#####','#.#.#']],selkie:['#7ad8ff',['..#..','.###.','#####','#.#.#','.#.#.']]};
const d0=decorate;decorate=function(it,cid){const r=d0.apply(this,arguments);if(it&&it.slot!=='ring'&&!it.hc&&G[cid])it.hc=cid;return r};
const s0=start;start=function(c){const r=s0.apply(this,arguments);try{if(P&&G[c.id])for(const s of['weapon','ability','armor'])if(P.eq[s]&&!P.eq[s].hc)P.eq[s].hc=c.id}catch(e){}return r};
const cache=new WeakMap(),i0=itemIcon;
itemIcon=function(it){const base=i0.apply(this,arguments);if(!it||!it.hc||!G[it.hc]||!base||typeof base.getContext!=='function')return base;
 let m=cache.get(base);if(!m){m={};cache.set(base,m)}if(m[it.hc])return m[it.hc];
 const g=G[it.hc],c=document.createElement('canvas');c.width=c.height=16;const x=c.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(base,0,0);
 const ox=10,oy=10;x.fillStyle='rgba(0,0,0,.85)';g[1].forEach((row,j)=>{for(let i=0;i<5;i++)if(row[i]==='#'){x.fillRect(ox+i+1,oy+j+1,1,1);x.fillRect(ox+i-1,oy+j,1,1)}});
 x.fillStyle=g[0];g[1].forEach((row,j)=>{for(let i=0;i<5;i++)if(row[i]==='#')x.fillRect(ox+i,oy+j,1,1)});return m[it.hc]=c};
if(globalThis.LOOT&&typeof LOOT.lines==='function'){const l0=LOOT.lines;LOOT.lines=function(it){const o=l0.apply(this,arguments)||[];if(it&&it.hc&&G[it.hc]){let n=it.hc;try{n=CN(it.hc)}catch(e){}o.push(['Class sigil: '+n,G[it.hc][0]])}return o}}
globalThis.GEARCLASS={G};
})();
