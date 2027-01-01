const fs=require('fs');
const rep=[];const log=(s)=>{rep.push(s);console.log(s)};
function read(f){return fs.existsSync(f)?fs.readFileSync(f,'utf8'):null}
function edit(f,a,b,tag,marker){let t=read(f);if(t===null){log('MISSING FILE '+f+' ['+tag+']');return}
 if(marker&&t.includes(marker)){log('ALREADY '+f+' ['+tag+']');return}
 const n=t.split(a).length-1;
 if(n===1){fs.writeFileSync(f,t.replace(a,()=>b));log('OK '+f+' ['+tag+']');return}
 log((n===0?'NOT FOUND ':'AMBIGUOUS x'+n+' ')+f+' ['+tag+']')}
edit('assets/www/index.html',"<script src='tiers13.js'></script>","<script src='weaponart.js'></script><script src='ringfx.js'></script><script src='abfx.js'></script><script src='sets.js'></script><script src='tiers13.js'></script>",'new weapon art, ring effects, ability visuals and dungeon sets load before tiers13.js',"src='weaponart.js'");
{const f='desktop/package.json';let t=read(f);if(t===null)log('MISSING FILE '+f);else{const m=/"version"\s*:\s*"([^"]*)"/.exec(t);if(!m)log('NO VERSION in '+f);else{fs.writeFileSync(f,t.replace(m[0],()=>'"version": "1.0.60"'));JSON.parse(fs.readFileSync(f,'utf8'));log('OK '+f+' [version '+m[1]+' -> 1.0.60]')}}}
fs.writeFileSync('CHANGELOG_1.0.60.md',"# Game 1.0.60\n\n- Every weapon type has its own hand-built icon (swords, daggers, kris, axes, bows, katanas, shuriken, lutes, skull staves, staves, orb staves, wands, war fans, rattles and the new hero weapons). The tier changes the metal, trim and ornaments.\n- Eight new ring types with real effects and visuals: Frostbite (chills), Thunder (lightning), Inferno (burning aura), Gale (dodge), Aegis (blocks a hit), Siphon (mana on kill), Vengeance (nova when hit) and Reaper (more damage to wounded enemies).\n- Every ability now has its own visual, and the look changes with your gear: the element comes from your weapon traits, ability item or its tier, and tier 9 to 13 items give cosmic effects in the tier colour.\n- Dungeon sets: every dungeon boss can drop pieces of a soulbound four-piece Tier 10 set. 2 pieces give +8% damage, 3 pieces give 12% less damage taken, and 4 pieces make your ability release an elemental nova.\n");
log('OK CHANGELOG_1.0.60.md');
fs.writeFileSync('PUBLISH_REPORT.txt',rep.join('\n')+'\n');
