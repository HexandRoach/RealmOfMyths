// potions.js v14.1: stat potions no longer drop from regular monsters; only dungeon bosses (1, sometimes 2) and rarely in the Godlands; never for a maxed (10) stat
function pickStat(pool){const open='adshxwlm'.split('').filter(k=>P.b[k]<cap(k));if(!open.length)return null;const pp=(pool||[]).filter(k=>open.includes(k));if(pp.length&&Math.random()<.85)return pp[Math.random()*pp.length|0];return open[Math.random()*open.length|0]}
function dropPots(e){let ch=0,second=0,pool=null;const jit=.6+Math.random()*.8;
 if(mode=='dungeon'&&e.dun){const z=Math.max(0,(DG.d&&DG.d.z)||1);pool=(DG.d&&DG.d.pots)||null;ch=Math.min(.95,(.55+.12*z)*jit);second=.12+.06*z}
 else if(mode=='realm'&&z5(e.x,e.y)>=4){if(e.boss||e.hero){ch=.4*jit;second=.1}else ch=.006*(.7+Math.min(2,(e.xp||0)/120))*jit}
 if(ch<=0||Math.random()>=ch)return;const n=second&&Math.random()<second?2:1;
 for(let i=0;i<n;i++){const s=pickStat(pool);if(!s)break;dr.push({x:e.x+i*10-5,y:e.y+10,t:'pot',s,l:120})}}
const hu15=hurt;
hurt=function(e,d){const was=e.dead,n0=dr.length;hu15(e,d);if(was||!e.dead)return;for(let i=dr.length-1;i>=n0;i--)if(dr[i].t=='pot')dr.splice(i,1);dropPots(e)};
