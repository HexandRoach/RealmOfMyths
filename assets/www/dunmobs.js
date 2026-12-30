// Dungeon-only monsters: every dungeon gets its own themed set (the regular world roster is no longer used inside dungeons).
(function(){
'use strict';
const ACC=['horns','crest','halo','crown','hood','flame','antlers'];
const D=[
['#7fbf3a','#3a5a1a','#d33',[['poison',3]],[['Redcap Cutthroat','imp'],['Warren Snapper','wolf'],['Bloodcap Hexer','harpy']]],
['#d8c27a','#6a5a2a','#38c0b0',[['weak',4]],[['Embalmed Guard','mummy'],['Ammit Whelp','wolf'],['Ba Spirit','wraith']]],
['#ff7a2a','#7a2a0a','#ffd24a',[['burn',4]],[['Cinder Smith','imp'],['Slagback Brute','golem'],['Muspel Spark','ember']]],
['#3ab0c8','#145a78','#e8f0a0',[['slow',3]],[['Drowned Hoplite','draugr'],['Siren Wisp','wraith'],['Coral Crab','crab']]],
['#a05a8a','#3a1a3a','#ff4a6a',[['curse',4]],[['Yomi Shikome','wraith'],['Hollow Oni','demon'],['Gaki Crawler','spider']]],
['#8a2a2a','#2a0a0a','#ff9a3a',[['burn',4]],[['Tartarean Fiend','demon'],['Chain Titan','golem'],['Pit Cyclops','cyclops']]],
['#a8d8f0','#3a6a9a','#ffffff',[['slow',4]],[['Rime Wight','draugr'],['Grave Frostwolf','wolf'],['Icebound Giant','golem']]],
['#4a9a5a','#1a3a2a','#e8c24a',[['poison',3]],[['Bat Cult Zealot','bat'],['Jaguar Shade','wolf'],['Obsidian Priest','lich']]],
['#c8a468','#5a3a1a','#e04a3a',[['weak',4]],[['Minotaur Calf','wolf'],['Labyrinth Guard','cyclops'],['Maze Harpy','harpy']]],
['#7a4ab0','#2a1a4a','#7fe8ff',[['curse',4]],[['Torchbearer Shade','wraith'],['Hex Hound','wolf'],['Crossroad Witch','imp']]],
['#e8c25a','#8a6a2a','#4a8ae8',[['weak',4]],[['Riddle Scarab','scarab'],['Sandstone Sentinel','golem'],['Sphinx Cub','cyclops']]],
['#2a7a8a','#0a2a3a','#e84a8a',[['slow',3]],[['Tentacle Spawn','spider'],['Brine Wraith','wraith'],['Maw Crab','crab']]],
['#9a9aa8','#3a3a48','#e8e8ff',[['weak',4]],[['Fenrir Cub','wolf'],['Draugr Huscarl','draugr'],['Oathbreaker Giant','golem']]],
['#6a8a3a','#2a3a1a','#ffb04a',[['poison',4]],[['Hut Spiderling','spider'],['Bone Imp','imp'],['Grove Hag','treant']]],
['#c85ab0','#4a1a4a','#ffe04a',[['poison',3]],[['Loom Weaver','spider'],['Silk Scarab','scarab'],['Tale Specter','wraith']]],
['#3ac88a','#0a5a4a','#ff6a3a',[['burn',3]],[['Feathered Skirmisher','harpy'],['Sun Griffin','griffin'],['Obsidian Acolyte','lich']]],
['#c89a4a','#5a3a1a','#7fe8ff',[['burn',4]],[['Bronze Automaton','golem'],['Foundry Spark','ember'],['Talos Sentry','cyclops']]],
['#8a6ab0','#2a1a4a','#ffd24a',[['curse',5]],[['Unmade Knight','draugr'],['Hollow Courtier','wraith'],['Crown Fiend','demon']]],
['#7ab8ff','#2a4a8a','#ffffff',[['drain',3]],[['Spiral Acolyte','wisp'],['Aether Harpy','harpy'],['Sanctum Imp','imp']]],
['#8ad8ff','#3a6a9a','#ffe08a',[['slow',3]],[['Storm Harpy','harpy'],['Cloud Griffin','griffin'],['Bridge Wisp','wisp']]],
['#d8b078','#6a4a28','#e84a4a',[['weak',4]],[['Echo Gladiator','orc'],['Arena Lion','wolf'],['Champion Shade','cyclops']]],
['#9a7aff','#2a1a5a','#7fffd8',[['curse',4]],[['Gatekeeper Wisp','wisp'],['Conclave Warlock','lich'],['Gate Fiend','demon']]],
['#6a9a3a','#2a4a1a','#e8e04a',[['poison',4]],[['Wyrmling','spider'],['Run Raider','orc'],['Scale Hound','mirelurker']]],
['#b8a898','#4a4238','#e84a2a',[['weak',3]],[['Trial Recruit','orc'],['Pit Mauler','wolf'],['Trial Warden','cyclops']]],
['#ff6a3a','#4a1a0a','#ffd24a',[['burn',4]],[['Cinder Waylayer','ashhound'],['Crossroad Wisp','ember'],['Ashen Bat','cinderbat']]],
['#5a6a9a','#0a0a2a','#c8f0ff',[['drain',3]],[['Blind Angler','mirelurker'],['Deep Wraith','wraith'],['Lurker Bat','bat']]],
['#a8b0b8','#3a4048','#ffb04a',[['burn',3]],[['Gear Drone','ember'],['Gantry Colossus','magmagolem'],['Piston Cyclops','cyclops']]]];
const MUL=[{hp:.85,dmg:.95,xp:.9,lc:.8},{hp:1.15,dmg:1.05,xp:1.15,lc:1},{hp:1.6,dmg:1.2,xp:1.6,lc:1.4}];
function accessorize(art,type,ch){const a=art.map(r=>r.split(''));const set=(r,c,v)=>{if(a[r]&&a[r][c]==='.')a[r][c]=v};
 const M=a[0].length,mid=M>>1;
 if(type==='horns'){for(const r of[0,1]){set(r,2,'c');set(r,M-3,'c')}set(0,1,'c');set(0,M-2,'c')}
 else if(type==='crest'){for(const c of[mid-1,mid])set(0,c,'c');for(let c=mid-2;c<=mid+1;c++)set(1,c,'c')}
 else if(type==='halo'){for(let c=mid-3;c<=mid+2;c++)set(0,c,'y')}
 else if(type==='crown'){for(const c of[mid-3,mid-1,mid,mid+2])set(0,c,'y');for(let c=mid-3;c<=mid+2;c++)set(1,c,'y')}
 else if(type==='hood'){for(let c=mid-4;c<=mid+3;c++)set(0,c,'b');for(let c=mid-5;c<=mid+4;c++)set(1,c,'b')}
 else if(type==='flame'){for(const c of[mid-1,mid])set(0,c,'r');for(let c=mid-2;c<=mid+1;c++)set(1,c,'y')}
 else if(type==='antlers'){for(const c of[2,5,M-6,M-3])set(0,c,'c');for(const c of[3,4,M-5,M-4])set(1,c,'c')}
 return a.map(r=>r.join(''))}
const ALIAS={ashhound:'wolf',cinderbat:'bat',magmagolem:'golem',mirelurker:'crab',wisp:'ember',frostwolf:'wolf',frostwisp:'wraith',bogwitch:'imp'};let continue_=0;
const made=[];
function build(){if(typeof ART==='undefined'||typeof EN==='undefined'||typeof DUN==='undefined'||typeof COL==='undefined')return;
 D.forEach((d,di)=>{if(!DUN[di])return;const ids=[];
  d[4].forEach((m,mi)=>{const id='dm'+di+'_'+mi;if(EN.some(e=>e.id===id)){ids.push(id);return}
   let base=EN.find(e=>e.id===m[1])||EN.find(e=>e.id==='wraith');const bid=ALIAS[base.id]&&!ART[base.id]?ALIAS[base.id]:base.id;
   const mu=MUL[mi],acc=ACC[(di*2+mi*3)%ACC.length];
   ART[id]=accessorize(ART[bid],acc);COL[id]=[d[0],d[1],d[2]];
   EN.push(Object.assign({},base,{id,n:m[0],hp:Math.round(base.hp*mu.hp),dmg:Math.max(4,Math.round(base.dmg*mu.dmg)),xp:Math.round(base.xp*mu.xp),lc:(base.lc||.1)*mu.lc,k:(base.k||1)*(mi===2?1.15:1)}));
   if(globalThis.STATUS&&STATUS.ENEMY)STATUS.ENEMY[id]=d[3];
   ids.push(id);made.push(id)});
  DUN[di].pool=ids});}
build();
globalThis.DUNMOBS={ids:made,build,data:D};
})();
