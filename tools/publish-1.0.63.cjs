const fs=require('fs');
const rep=[];const log=(s)=>{rep.push(s);console.log(s)};
function read(f){return fs.existsSync(f)?fs.readFileSync(f,'utf8'):null}
function edit(f,a,b,tag,marker,soft){let t=read(f);if(t===null){log((soft?'WARN ':'')+'MISSING FILE '+f+' ['+tag+']');return}
 if(marker&&t.includes(marker)){log('ALREADY '+f+' ['+tag+']');return}
 const n=t.split(a).length-1;
 if(n===1){fs.writeFileSync(f,t.replace(a,()=>b));log('OK '+f+' ['+tag+']');return}
 log((soft?'WARN skipped: ':'')+(n===0?'NOT FOUND ':'AMBIGUOUS x'+n+' ')+f+' ['+tag+']')}
edit('assets/www/index.html',"<script src='potionslots.js'></script>","<script src='potionslots.js'></script><script src='status2.js'></script><script src='invlayout.js'></script>",'new buffs and debuffs, then the redesigned inventory',"src='invlayout.js'");
edit('assets/www/inventory.js',"globalThis.PACKUI={hotbarSlot,cells,","globalThis.PACKUI={setBox:b=>{panelBox=b},hotbarSlot,cells,",'the drag and drop code lets the new inventory tell it where the panel is',"setBox:b=>{panelBox=b}",true);
edit('assets/www/potionslots.js',"function useMana(){if(!P||scene!=='play')return;","function useMana(){if(!P||scene!=='play')return;if(globalThis.STATUS&&STATUS.has&&STATUS.has('sick')){note('Too sick to drink!');return}",'sickness blocks mana potions too',"Too sick to drink",true);
{const f='desktop/package.json';let t=read(f);if(t===null)log('MISSING FILE '+f);else{const m=/"version"\s*:\s*"([^"]*)"/.exec(t);if(!m)log('NO VERSION in '+f);else{fs.writeFileSync(f,t.replace(m[0],()=>'"version": "1.0.63"'));JSON.parse(fs.readFileSync(f,'utf8'));log('OK '+f+' [version '+m[1]+' -> 1.0.63]')}}}
fs.writeFileSync('CHANGELOG_1.0.63.md',"# Game 1.0.63\n\n- The inventory has a new layout: gear and backpack on the left, and DETAILS, STATS and EFFECTS tabs plus the potion tray on the right. Nothing overlaps, long text wraps and scrolls, and it fits small screens.\n- The inventory menu can be moved: drag its title bar. The position is saved, and CENTER puts it back.\n- 14 new buffs and debuffs. Buffs: Blessed, Barrier, Vigil, Quickcast, Empowered, Fleet, Stoneskin. Debuffs: Bleeding, Exposed, Hexed, Chilled, Silenced, Blinded, Sickened.\n- More enemies inflict debuffs, and bosses now hit you with a random one.\n- Support classes do more: Dryad, Anubis, Skald, Golem, Medusa, Caller and Selkie give new buffs to you and your party when they use their ability, give nearby allies a small aura buff every few seconds, and Anubis, Golem, Medusa, Caller and Selkie weaken enemies near them (curse or slow).\n");
log('OK CHANGELOG_1.0.63.md');
fs.writeFileSync('PUBLISH_REPORT.txt',rep.join('\n')+'\n');
