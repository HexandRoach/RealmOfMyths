const fs=require('fs');
const rep=[];const log=(s)=>{rep.push(s);console.log(s)};
function read(f){return fs.existsSync(f)?fs.readFileSync(f,'utf8'):null}
function edit(f,a,b,tag,marker){let t=read(f);if(t===null){log('MISSING FILE '+f+' ['+tag+']');return}
 if(marker&&t.includes(marker)){log('ALREADY '+f+' ['+tag+']');return}
 const n=t.split(a).length-1;
 if(n===1){fs.writeFileSync(f,t.replace(a,()=>b));log('OK '+f+' ['+tag+']');return}
 log((n===0?'NOT FOUND ':'AMBIGUOUS x'+n+' ')+f+' ['+tag+']')}
edit('assets/www/index.html',"</body>","<script src='tiers13.js'></script></body>",'tiers13.js is loaded last',"src='tiers13.js'");
edit('assets/www/net.js',"bound=!!it.set;","bound=!!(it.set||it.ub);",'soulbound items cannot be offered in a trade','bound=!!(it.set||it.ub)');
edit('server/server.js',".filter(x=>x&&JSON.stringify(x).length<600)",".filter(x=>x&&!x.ub&&!x.set&&JSON.stringify(x).length<600)",'the server drops soulbound items from trade offers','!x.ub&&!x.set');
edit('assets/www/fame.js',"if(save.deaths<=1)add('Ancestor (first death)',20);","{const we=globalThis.T13?T13.legendPct():0,n13=globalThis.T13?T13.count13():0;if(n13)add('Tier 13 gear x'+n13,n13*100);if(we>0){pct+=we;FBn.push(['  Well equipped: +'+we.toFixed(1)+'% of base fame',Math.round(base*we/100)])}}\nif(save.deaths<=1)add('Ancestor (first death)',20);",'Well Equipped Legend bonus','globalThis.T13?T13.legendPct()');
{const f='desktop/package.json';let t=read(f);if(t===null)log('MISSING FILE '+f);else{const m=/"version"\s*:\s*"([^"]*)"/.exec(t);if(!m)log('NO VERSION in '+f);else{fs.writeFileSync(f,t.replace(m[0],()=>'"version": "1.0.59"'));JSON.parse(fs.readFileSync(f,'utf8'));log('OK '+f+' [version '+m[1]+' -> 1.0.59]')}}}
fs.writeFileSync('CHANGELOG_1.0.59.md',"# Game 1.0.59\n\n- Tiers 9 to 13 are here: Astral, Eclipse, Primordial, Ascendant and Apotheosis gear for weapons, armor, abilities and rings, each with its own name colour and a glowing outline on the icon.\n- Tier 9 to 13 gear drops from dungeon bosses (better dungeon grades drop higher tiers) and Titans always drop one.\n- Tier 12 and 13 gear is soulbound and cannot be traded.\n- New Legend bonus: wearing tier 9 to 13 gear adds a percentage of your base fame when the hero dies, up to +4% per item at tier 13, plus 100 for each tier 13 item.\n- New quest: find a Tier 13 item.\n");
log('OK CHANGELOG_1.0.59.md');
fs.writeFileSync('PUBLISH_REPORT.txt',rep.join('\n')+'\n');
