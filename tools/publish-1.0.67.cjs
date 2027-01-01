const fs=require('fs');
const rep=[];const log=(s)=>{rep.push(s);console.log(s)};
function read(f){return fs.existsSync(f)?fs.readFileSync(f,'utf8'):null}
function edit(f,a,b,tag,marker,soft){let t=read(f);if(t===null){log((soft?'WARN ':'')+'MISSING FILE '+f+' ['+tag+']');return}
 if(marker&&t.includes(marker)){log('ALREADY '+f+' ['+tag+']');return}
 const n=t.split(a).length-1;
 if(n===1){fs.writeFileSync(f,t.replace(a,()=>b));log('OK '+f+' ['+tag+']');return}
 log((soft?'WARN skipped: ':'')+(n===0?'NOT FOUND ':'AMBIGUOUS x'+n+' ')+f+' ['+tag+']')}
edit('assets/www/index.html',"<script src='artfix.js'></script>","<script src='artfix.js'></script><script src='syncfix.js'></script><script src='padfocus.js'></script><script src='spirit.js'></script>",'sync helper, controller cursor focus, Spirit naming',"src='spirit.js'");
edit('assets/www/invlayout.js',"ctx.imageSmoothingEnabled=false;flask(ctx,rx+16,yy+13,k);ctx.restore();","ctx.restore();",'no bottle pictures in the potion tray',"rw-8-10-84");
edit('assets/www/invlayout.js',"const lab2=fit((k==='hp'?'Health':'Mana')+'  '+cnt+'/6',rw-8-26-84,10);txt(lab2,rx+28,yy+14,","const lab2=fit((k==='hp'?'Health':'Spirit')+'  '+cnt+'/6',rw-8-10-84,10);txt(lab2,rx+10,yy+14,",'tray text without the bottle',"rw-8-10-84");
{const f='desktop/package.json';let t=read(f);if(t===null)log('MISSING FILE '+f);else{const m=/"version"\s*:\s*"([^"]*)"/.exec(t);if(!m)log('NO VERSION in '+f);else{fs.writeFileSync(f,t.replace(m[0],()=>'"version": "1.0.67"'));JSON.parse(fs.readFileSync(f,'utf8'));log('OK '+f+' [version '+m[1]+' -> 1.0.67]')}}}
fs.writeFileSync('CHANGELOG_1.0.67.md',"# Game 1.0.67\n\n- Mana is now called Spirit everywhere (MP is SP). The bottle pictures are gone from the inventory potion tray, so Health and Spirit potions show as text, like the right-side buttons.\n- Controller: opening a shop, a person's window or the inventory puts the selection cursor inside the box on the first option, and it stays there until you back out with B.\n- Shared monsters: a monster the server sends that your game has no definition for is no longer skipped; it gets a simple stand-in so everyone sees it. Monsters that exist only on one player's game, or definitions that are missing, are written to the ERROR LOG as 'SYNC:' lines so they can be tracked down.\n");
log('OK CHANGELOG_1.0.67.md');
fs.writeFileSync('PUBLISH_REPORT.txt',rep.join('\n')+'\n');
