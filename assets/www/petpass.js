// petpass.js: pets level from kills, three new pet quests on the Daily Board, and pets of different species can now be combined.
(function(){
'use strict';
if(typeof save==='undefined'||!save.pets||typeof DQT==='undefined'||typeof fusePet==='undefined')return;
['petkill','pethatch'].forEach(k=>{save.st[k]=save.st[k]||0});
// pets earn xp from kills while they are out
function gain(p,x){if(p.lv>=PR[p.r].cap)return;p.xp+=x;let up=0;while(p.lv<PR[p.r].cap&&p.xp>=pxNeed(p)){p.xp-=pxNeed(p);p.lv++;up++;note(pk(p.t).n+' reached Lv'+p.lv)}if(p.lv>=PR[p.r].cap)p.xp=0;if(up)store()}
const hu0=hurt;hurt=function(e,d){const was=e.dead;hu0(e,d);if(was||!e.dead||!P||scene!=='play'||(mode!=='realm'&&mode!=='dungeon'))return;const a=actPet();if(!a)return;gain(a,e.boss?8:e.tt?30:1);save.st.petkill=(save.st.petkill||0)+1};
// pet quests
DQT.push({k:'petkill',t:'Slay %n monsters with a pet out',n:[80,140,220],f:80},{k:'pethatch',t:'Hatch %n pet eggs',n:[1,2,3],f:90},{k:'petfed',t:'Feed gear to your pets %n times',n:[2,4,6],f:70});
const h0=hatch;hatch=function(i,rush){const p=h0(i,rush);if(p)save.st.pethatch=(save.st.pethatch||0)+1;return p};
// combine two maxed pets of the same rarity, even when they are different species
const fz=fusePet;fusePet=function(p){if(!p||p.lv<PR[p.r].cap||p.r>=3)return fz(p);
 if(save.pets.list.find(q=>q!==p&&q.t==p.t&&q.r==p.r&&q.lv>=PR[q.r].cap))return fz(p);
 const o=save.pets.list.find(q=>q!==p&&q.r==p.r&&q.lv>=PR[q.r].cap);if(!o){note('Need a second maxed '+PR[p.r].n+' pet (any species)');return false}
 const t=Math.random()<.5?p.t:o.t;save.pets.list=save.pets.list.filter(q=>q!==p&&q!==o);const n=newPet(t,p.r+1);if(save.pets.act==p.id||save.pets.act==o.id)save.pets.act=n.id;note('COMBINED: '+PR[n.r].n+' '+pk(n.t).n);store();return true};
globalThis.PETPASS={gain};
})();
