const fs=require('fs');
const rep=[];const log=(s)=>{rep.push(s);console.log(s)};
function read(f){return fs.existsSync(f)?fs.readFileSync(f,'utf8'):null}
function edit(f,a,b,tag,marker,soft){let t=read(f);if(t===null){log((soft?'WARN ':'')+'MISSING FILE '+f+' ['+tag+']');return}
 if(marker&&t.includes(marker)){log('ALREADY '+f+' ['+tag+']');return}
 const n=t.split(a).length-1;
 if(n===1){fs.writeFileSync(f,t.replace(a,()=>b));log('OK '+f+' ['+tag+']');return}
 log((soft?'WARN skipped: ':'')+(n===0?'NOT FOUND ':'AMBIGUOUS x'+n+' ')+f+' ['+tag+']')}
edit('assets/www/index.html',"<script src='spirit.js'></script>","<script src='spirit.js'></script><script src='padcursor.js'></script>",'controller cursor',"src='padcursor.js'");
edit('assets/www/inputmode.js',"if(Math.abs(ry)>Math.max(.3,dz))INVLAYOUT.scrollBy(ry*dt*320)","if(!globalThis.PADCURSOR&&Math.abs(ry)>Math.max(.3,dz))INVLAYOUT.scrollBy(ry*dt*320)",'the right stick is the cursor now, scrolling moves to R3 plus the stick',"!globalThis.PADCURSOR&&Math.abs(ry)",true);
{const f='desktop/package.json';let t=read(f);if(t===null)log('MISSING FILE '+f);else{const m=/"version"\s*:\s*"([^"]*)"/.exec(t);if(!m)log('NO VERSION in '+f);else{fs.writeFileSync(f,t.replace(m[0],()=>'"version": "1.0.69"'));JSON.parse(fs.readFileSync(f,'utf8'));log('OK '+f+' [version '+m[1]+' -> 1.0.69]')}}}
fs.writeFileSync('CHANGELOG_1.0.69.md',"# Game 1.0.69\n\n- Controller: the right stick is now a mouse cursor in menus, shops, the inventory and the title screen. Move it with the right stick and press A to click. Hold R3 (press in the right stick) and move it up or down to scroll. The D-pad and left stick still move the selection box and take over from the cursor. In the game itself the right stick still aims and shoots.\n- No local monsters while you are online. In a shared realm you only see the monsters the server sends, so every player sees the same ones. Monsters made only on your own game are removed as soon as they appear. They come back in offline mode. Dungeons are not affected.\n");
log('OK CHANGELOG_1.0.69.md');
fs.writeFileSync('PUBLISH_REPORT.txt',rep.join('\n')+'\n');
