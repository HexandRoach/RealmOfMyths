const fs=require('fs');
const rep=[];const log=(s)=>{rep.push(s);console.log(s)};
function read(f){return fs.existsSync(f)?fs.readFileSync(f,'utf8'):null}
function edit(f,a,b,tag,marker,soft){let t=read(f);if(t===null){log((soft?'WARN ':'')+'MISSING FILE '+f+' ['+tag+']');return}
 if(marker&&t.includes(marker)){log('ALREADY '+f+' ['+tag+']');return}
 const n=t.split(a).length-1;
 if(n===1){fs.writeFileSync(f,t.replace(a,()=>b));log('OK '+f+' ['+tag+']');return}
 log((soft?'WARN skipped: ':'')+(n===0?'NOT FOUND ':'AMBIGUOUS x'+n+' ')+f+' ['+tag+']')}
edit('assets/www/index.html',"<script src='refresh.js'></script>","<script src='refresh.js'></script><script src='perfstat.js'></script>",'register the performance readout',"src='perfstat.js'");
edit('server/server.js',"try{require('./refresh.js')(()=>C)}catch(e){console.log('refresh scheduler not started:',e.message)}","try{require('./refresh.js')(()=>C)}catch(e){console.log('refresh scheduler not started:',e.message)}\ntry{require('./stats.js')(()=>C)}catch(e){console.log('stats not started:',e.message)}",'start the server health log',"require('./stats.js')");
edit('server/server.js'," function wakeG(R,e){","const GHOSTY=/wraith|ghost|phantom|spectre|specter|spirit|banshee|wisp|shade|haunt|poltergeist|revenant|apparition/i;\n function wstep(R,e,ps,dt,bul){const d=e.def,ox=e.x,oy=e.y;step(R,e,ps,dt,bul);if(e.x===ox&&e.y===oy)return;if(d.ghost||GHOSTY.test((d.id||'')+' '+(d.n||'')))return;\n  const r=(d.r||6)*.6;if(!canMove(R,e.x,e.y,r)){if(!canMove(R,ox,oy,r))return;if(canMove(R,e.x,oy,r))e.y=oy;else if(canMove(R,ox,e.y,r))e.x=ox;else{e.x=ox;e.y=oy}}}\n function wakeG(R,e){",'monsters cannot walk through walls unless ghost-like (helper)',"function wstep(R,e,ps,dt,bul)");
edit('server/server.js',"if(e.ag){step(R,e,ps,dt,bul);return}","if(e.ag){wstep(R,e,ps,dt,bul);return}",'monsters cannot walk through walls (chasing monsters)',"if(e.ag){wstep(R,e,ps,dt,bul);return}");
edit('server/server.js',"else step(R,e,ps,dt,bul)}","else wstep(R,e,ps,dt,bul)}",'monsters cannot walk through walls (bosses)',"else wstep(R,e,ps,dt,bul)}");
{const f='desktop/package.json';let t=read(f);if(t===null)log('MISSING FILE '+f);else{const m=/"version"\s*:\s*"([^"]*)"/.exec(t);if(!m)log('NO VERSION in '+f);else{fs.writeFileSync(f,t.replace(m[0],()=>'"version": "1.0.73"'));JSON.parse(fs.readFileSync(f,'utf8'));log('OK '+f+' [version '+m[1]+' -> 1.0.73]')}}}
fs.writeFileSync('CHANGELOG_1.0.73.md',"# Game 1.0.73\n\n- Monsters in the shared realm can no longer walk through walls unless they are ghost-like (names containing wraith, ghost, phantom, spectre, spirit, banshee, wisp, shade, haunt, poltergeist, revenant or apparition, or flagged as ghosts). A monster that would step into a wall slides along it or stops. (Needs the server update.) Offline monsters are not changed yet.\n- Performance readout for testing: press F3 (or hold Select/View and press the right stick on a controller) to show FPS, frame time, update and draw time, and monster and effect counts. Press F4 for a 10-second summary. Off by default.\n- Server health log: every minute while players are online, one line with players, CPU, timer delay, memory and data sent per second. Read it with: journalctl -u realm-of-myths | grep stats\n");
log('OK CHANGELOG_1.0.73.md');
fs.writeFileSync('PUBLISH_REPORT.txt',rep.join('\n')+'\n');
