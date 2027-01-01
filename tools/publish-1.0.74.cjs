const fs=require('fs');
const rep=[];const log=(s)=>{rep.push(s);console.log(s)};
function read(f){return fs.existsSync(f)?fs.readFileSync(f,'utf8'):null}
function edit(f,a,b,tag,marker,soft){let t=read(f);if(t===null){log((soft?'WARN ':'')+'MISSING FILE '+f+' ['+tag+']');return}
 if(marker&&t.includes(marker)){log('ALREADY '+f+' ['+tag+']');return}
 const n=t.split(a).length-1;
 if(n===1){fs.writeFileSync(f,t.replace(a,()=>b));log('OK '+f+' ['+tag+']');return}
 log((soft?'WARN skipped: ':'')+(n===0?'NOT FOUND ':'AMBIGUOUS x'+n+' ')+f+' ['+tag+']')}
edit('assets/www/index.html',"<script src='perfstat.js'></script>","<script src='perfstat.js'></script><script src='nexusplus.js'></script>",'register the Nexus update',"src='nexusplus.js'");
{const f='desktop/package.json';let t=read(f);if(t===null)log('MISSING FILE '+f);else{const m=/"version"\s*:\s*"([^"]*)"/.exec(t);if(!m)log('NO VERSION in '+f);else{fs.writeFileSync(f,t.replace(m[0],()=>'"version": "1.0.74"'));JSON.parse(fs.readFileSync(f,'utf8'));log('OK '+f+' [version '+m[1]+' -> 1.0.74]')}}}
fs.writeFileSync('CHANGELOG_1.0.74.md',"# Game 1.0.74\n\n- Nexus reorganised. Vendors are now grouped by use: Board Keeper and Oracle beside the portal, supplies (Nectar Brewer, Forgemaster, Satchelwright, Bazaar Broker) in the west wing, collection and style (Dye Mistress, Pet Keeper, Exalted Scribe, Hall Warden) in the east wing, and Treasurer and Reliquary near the south gate.\n- New Nexus places: the Enchanter (re-roll a gear bonus for Fame, with one free undo), the Loremaster's Bestiary on Monument Hill (tracks kills per monster type, rewards Studied at 25 and Mastered at 100), the Hall of Legends (your living heroes and ten best fallen heroes) and a Fisher at the Harbor dock (timing mini-game for Fame and potions, 40 catches a day).\n- Controller cursor now looks like the mouse cursor: the same crosshair (or an arrow if the crosshair setting is off). While playing with a controller, a small aiming crosshair follows where you are aiming.\n");
log('OK CHANGELOG_1.0.74.md');
fs.writeFileSync('PUBLISH_REPORT.txt',rep.join('\n')+'\n');
