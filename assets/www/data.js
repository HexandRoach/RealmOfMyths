// ---- data ----
const CL=[
{id:'goblin',n:'Goblin',role:'Rogue',o:'Dungeon',cost:0,req:[],hp:100,spd:1.0,dmg:22,rate:4,wn:'Rusty Shiv',sh:{n:1,sp:0,v:260,rg:190,col:'#8f4',sz:3},ab:{n:'Dash',mp:20,k:'dash'}},
{id:'skeleton',n:'Skeleton',role:'Archer',o:'Dungeon',cost:0,req:[],hp:90,spd:.95,dmg:26,rate:3,wn:'Bone Bow',sh:{n:1,sp:0,v:300,rg:260,col:'#fff',sz:3,pi:1},ab:{n:'Bone Nova',mp:35,k:'nova'}},
{id:'minotaur',n:'Minotaur',role:'Warrior',o:'Greek',cost:30,req:[['goblin',8]],hp:190,spd:.8,dmg:24,rate:2.5,wn:'Stone Axe',sh:{n:3,sp:.3,v:240,rg:110,col:'#fa5',sz:4},ab:{n:'Stomp',mp:30,k:'stomp'}},
{id:'medusa',n:'Medusa',role:'Mystic',o:'Greek',cost:60,req:[['skeleton',8]],hp:100,spd:.95,dmg:18,rate:3.5,wn:'Viper Staff',sh:{n:1,sp:0,v:260,rg:210,col:'#7fa',sz:3,fx:'stun'},ab:{n:'Petrify',mp:40,k:'stun'}},
{id:'banshee',n:'Banshee',role:'Wizard',o:'Irish',cost:90,req:[['medusa',10]],hp:85,spd:1.2,dmg:14,rate:4,wn:'Wail Chime',sh:{n:5,sp:.5,v:200,rg:120,col:'#aef',sz:3},ab:{n:'Wail',mp:35,k:'nova'}},
{id:'kitsune',n:'Kitsune',role:'Trickster',o:'Japanese',cost:120,req:[['banshee',10]],hp:95,spd:1.15,dmg:20,rate:4,wn:'Foxfire Fan',sh:{n:3,sp:.18,v:270,rg:200,col:'#f73',sz:3,fx:'burn'},ab:{n:'Fox Step',mp:25,k:'tp'}},
{id:'anubis',n:'Anubis',role:'Paladin',o:'Egyptian',cost:150,req:[['minotaur',12]],hp:130,spd:1,dmg:34,rate:2.6,wn:'Ankh Staff',sh:{n:1,sp:0,v:330,rg:280,col:'#fd4',sz:3,pi:1},ab:{n:'Judgement',mp:45,k:'bolt'}},
{id:'shaman',n:'Storm Shaman',role:'Sorcerer',o:'Native Am.',cost:180,req:[['kitsune',12]],hp:100,spd:1.1,dmg:30,rate:2.8,wn:'Thunder Totem',sh:{n:1,sp:0,v:320,rg:240,col:'#ff6',sz:3,fx:'chain'},ab:{n:'Storm',mp:50,k:'bolt'}},
{id:'dryad',n:'Dryad',role:'Priest',o:'Greek',cost:250,req:[['anubis',15]],hp:160,spd:.9,dmg:16,rate:5,wn:'Living Branch',sh:{n:3,sp:.35,v:260,rg:200,col:'#7e5',sz:3},ab:{n:'Regrow',mp:45,k:'heal'}},
{id:'dragonkin',n:'Dragonkin',role:'Knight',o:'Dragon-blood',cost:400,req:[['dryad',15],['shaman',15]],hp:230,spd:.9,dmg:60,rate:2,wn:'Ember Blade',sh:{n:1,sp:0,v:240,rg:220,col:'#f52',sz:5,fx:'splash',pi:1},ab:{n:'Fire Breath',mp:40,k:'breath'}}];
const CN=id=>CL.find(c=>c.id==id).n;
// mvt: chase wander keep orbit charge still | atk: none aim shoot3 burst big ring ring2 spiral boss boss2
const EN=[
{id:'slime',n:'Slime',hp:30,spd:30,dmg:8,xp:6,mvt:'wander',atk:'none',t:0,r:6,lc:.05,k:1,pk:[1,3]},
{id:'crab',n:'Sand Crab',hp:45,spd:55,dmg:9,xp:8,mvt:'charge',atk:'none',t:0,r:6,lc:.05,k:1,pk:[3,5]},
{id:'scarab',n:'Scarab',hp:25,spd:70,dmg:10,xp:7,mvt:'chase',atk:'none',t:0,r:5,lc:.04,k:1,pk:[4,6]},
{id:'harpy',n:'Harpy',hp:60,spd:55,dmg:12,xp:16,mvt:'orbit',atk:'aim',t:1,r:6,lc:.1,k:1,fl:1,pk:[2,3]},
{id:'imp',n:'Imp',hp:60,spd:40,dmg:12,xp:14,mvt:'keep',atk:'aim',t:1,r:6,lc:.1,k:1,pk:[1,2]},
{id:'wolf',n:'Dire Wolf',hp:70,spd:60,dmg:14,xp:18,mvt:'charge',atk:'none',t:1,r:7,lc:.1,k:1.1,pk:[3,5]},
{id:'spider',n:'Cave Spider',hp:55,spd:62,dmg:14,xp:16,mvt:'chase',atk:'none',t:2,r:6,lc:.1,k:1,pk:[4,6]},
{id:'orc',n:'Orc Warband',hp:150,spd:45,dmg:15,xp:28,mvt:'keep',atk:'shoot3',t:2,r:7,lc:.14,k:1.1,pk:[2,3]},
{id:'treant',n:'Treant',hp:420,spd:0,dmg:16,xp:60,mvt:'still',atk:'spiral',t:2,r:9,lc:.3,k:1.4,pk:[1,1]},
{id:'wraith',n:'Wraith',hp:220,spd:50,dmg:18,xp:48,mvt:'orbit',atk:'ring',t:2,r:7,lc:.2,k:1.1,fl:1,pk:[1,2]},
{id:'golem',n:'Golem',hp:320,spd:25,dmg:20,xp:40,mvt:'keep',atk:'big',t:2,r:8,lc:.18,k:1.3,pk:[1,1]},
{id:'griffin',n:'Griffin',hp:300,spd:70,dmg:20,xp:70,mvt:'charge',atk:'burst',t:3,r:8,lc:.22,k:1.3,fl:1,pk:[2,3]},
{id:'cyclops',n:'Cyclops',hp:420,spd:35,dmg:28,xp:85,mvt:'keep',atk:'big',t:3,r:9,lc:.25,k:1.4,pk:[1,1]},
{id:'lich',n:'Lich',hp:520,spd:40,dmg:26,xp:120,mvt:'orbit',atk:'ring2',t:3,r:8,lc:.3,k:1.2,pk:[1,1]},
{id:'demon',n:'Demon',hp:480,spd:45,dmg:28,xp:100,mvt:'keep',atk:'ring2',t:3,r:8,lc:.28,k:1.2,pk:[1,2]}];
const BOSSES=[{id:'titan',n:'Titan',hp:3500,spd:30,dmg:30,xp:500,mvt:'chase',atk:'boss',t:3,r:13,k:2.2,boss:1,lc:1},
{id:'treant',n:'Elder Treant',hp:4200,spd:18,dmg:26,xp:550,mvt:'chase',atk:'boss2',t:3,r:14,k:2.6,boss:1,lc:1}];
const SLOT=['weapon','ability','armor','ring'],SL=['W','A','D','R'];
const NM={weapon:['Rusty Fang','Bone Dirk','Obsidian Claw','Moonsteel Talon','Dragonbone Spear','Void Reaver','Sunforged Blade','Godslayer'],
ability:['Charm','Totem','Idol','Relic','Sigil','Rune of Ages','Crown Shard','World Seed'],
armor:['Leather Rags','Hide Vest','Scale Mail','Chain Hauberk','Plate Harness','Dragonscale','Aegis Plate','Titan Mantle'],
ring:['Copper Ring','Silver Ring','Gold Ring','Garnet Ring','Opal Ring','Sapphire Ring','Eternity Ring','Ring of Myths']};
const TC=['#999','#ccc','#7d7','#6af','#c7f','#fa4','#5ef','#fff','#fff'];
const itemName=it=>it.nm||NM[it.slot][it.tier-1];
const itemStat=it=>it.slot=='weapon'?'DMG +'+(it.tier-1)*14+'%':it.slot=='ability'?'PWR +'+(it.tier-1)*12+'%':it.slot=='armor'?'DEF +'+it.tier*3:'HP +'+it.tier*8;
const QS=[
{id:'k50',t:'Slay 50 monsters',s:'kills',g:50,fame:20,gold:150},{id:'k300',t:'Slay 300 monsters',s:'kills',g:300,fame:60,gold:500},
{id:'l5',t:'Reach level 5',s:'maxlv',g:5,fame:15,gold:100},{id:'l10',t:'Reach level 10',s:'maxlv',g:10,fame:40,gold:250},{id:'l20',t:'Reach level 20',s:'maxlv',g:20,fame:120,gold:800},
{id:'b1',t:'Defeat a boss',s:'bosses',g:1,fame:50,gold:300},{id:'b5',t:'Defeat 5 bosses',s:'bosses',g:5,fame:200,gold:1000},
{id:'t5',t:'Find a Tier 5 item',s:'maxtier',g:5,fame:40,gold:200},{id:'t8',t:'Find a Tier 8 item',s:'maxtier',g:8,fame:150,gold:800},
{id:'gl',t:'Reach the Godlands',s:'god',g:1,fame:60,gold:300}];
