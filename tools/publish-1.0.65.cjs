const fs=require('fs');
const rep=[];const log=(s)=>{rep.push(s);console.log(s)};
function read(f){return fs.existsSync(f)?fs.readFileSync(f,'utf8'):null}
function edit(f,a,b,tag,marker,soft){let t=read(f);if(t===null){log((soft?'WARN ':'')+'MISSING FILE '+f+' ['+tag+']');return}
 if(marker&&t.includes(marker)){log('ALREADY '+f+' ['+tag+']');return}
 const n=t.split(a).length-1;
 if(n===1){fs.writeFileSync(f,t.replace(a,()=>b));log('OK '+f+' ['+tag+']');return}
 log((soft?'WARN skipped: ':'')+(n===0?'NOT FOUND ':'AMBIGUOUS x'+n+' ')+f+' ['+tag+']')}
edit('assets/www/index.html',"<script src='inputmode.js'></script>","<script src='inputmode.js'></script><script src='artfix.js'></script>",'missing monster art fallback',"src='artfix.js'");
{const f='desktop/package.json';let t=read(f);if(t===null)log('MISSING FILE '+f);else{const m=/"version"\s*:\s*"([^"]*)"/.exec(t);if(!m)log('NO VERSION in '+f);else{fs.writeFileSync(f,t.replace(m[0],()=>'"version": "1.0.65"'));JSON.parse(fs.readFileSync(f,'utf8'));log('OK '+f+' [version '+m[1]+' -> 1.0.65]')}}}
fs.writeFileSync('CHANGELOG_1.0.65.md',"# Game 1.0.65\n\n- Fix: 1.0.64 stopped loading the input-mode script because the game already had an INPM object that cannot be written to. Because of that the touch buttons (the blue Mana circle with its letter, and the others) stayed on screen and the error appeared at the bottom of the screen. The script now works alongside the existing object.\n- Fix: Frostwolf, Bog Witch, Wisp and Cinderbat no longer throw a drawing error every frame. Frostwolf and Bog Witch had no art, so they now borrow a similar creature's art in their own colours until proper art is made; Wisp and Cinderbat no longer fail on the hit-flash frame.\n");
log('OK CHANGELOG_1.0.65.md');
fs.writeFileSync('PUBLISH_REPORT.txt',rep.join('\n')+'\n');
